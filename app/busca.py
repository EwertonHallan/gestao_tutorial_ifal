# -*- coding: utf-8 -*-
"""
Sistema de Busca Ágil e Rastreabilidade Relacional de Tutoriais (SIPAC / Sistemas IFAL)
Localização: app/busca.py

Arquivos de Dados Normalizados e Independentes:
- app/sistemas.json: catálogo de sistemas institucionais
- app/modulos.json: catálogo de módulos com vínculo a sistema_id
- app/tutoriais.json: índice atômico de tutoriais com vínculo a modulo_id
"""

import os
import re
import sys
import json
import unicodedata
from pathlib import Path

# Determinar raiz do projeto em relação a app/
DIRETORIO_APP = Path(__file__).resolve().parent
RAIZ_PROJETO = DIRETORIO_APP.parent
DIRETORIO_TUTORIAL = RAIZ_PROJETO / "Tutorial"

ARQ_SISTEMAS_JSON = DIRETORIO_APP / "sistemas.json"
ARQ_MODULOS_JSON = DIRETORIO_APP / "modulos.json"
ARQ_TUTORIAIS_JSON = DIRETORIO_APP / "tutoriais.json"
ARQ_INDICE_ANTIGO = DIRETORIO_APP / "indice_tutoriais.json"
ARQ_SISTEMAS_JS = DIRETORIO_APP / "sistemas.js"

def remover_acentos(texto):
    if not texto:
        return ""
    return ''.join(c for c in unicodedata.normalize('NFD', texto) if unicodedata.category(c) != 'Mn').lower()

def carregar_sistemas():
    """Carrega os sistemas a partir de app/sistemas.json."""
    if not ARQ_SISTEMAS_JSON.exists():
        return []
    with open(ARQ_SISTEMAS_JSON, 'r', encoding='utf-8') as f:
        dados = json.load(f)
    return dados.get("sistemas", dados if isinstance(dados, list) else [])

def carregar_modulos():
    """Carrega os módulos a partir de app/modulos.json."""
    if not ARQ_MODULOS_JSON.exists():
        return []
    with open(ARQ_MODULOS_JSON, 'r', encoding='utf-8') as f:
        dados = json.load(f)
    return dados.get("modulos", dados if isinstance(dados, list) else [])

def construir_mapas_resolucao(sistemas, modulos):
    """Cria mapas de busca rápida e mapeamento por caminho de pasta."""
    mapa_sistemas = {s["id"]: s for s in sistemas}
    mapa_modulos = {m["id"]: m for m in modulos}

    # Mapeamento: (sistema_dir, modulo_dir) -> modulo_id
    mapa_pasta_modulo = {}
    for m in modulos:
        sis_id = m.get("sistema_id")
        mod_dir = m.get("caminho_relativo", "").strip("/\\").lower()
        mapa_pasta_modulo[(sis_id.lower(), mod_dir)] = m["id"]

    return mapa_sistemas, mapa_modulos, mapa_pasta_modulo

def extrair_metadados_markdown(caminho_arquivo, sistema_dir, modulo_dir, mapa_pasta_modulo):
    with open(caminho_arquivo, 'r', encoding='utf-8') as f:
        conteudo = f.read()

    match_titulo = re.search(r'^#\s+(.+)$', conteudo, re.MULTILINE)
    titulo = match_titulo.group(1).strip() if match_titulo else caminho_arquivo.name

    match_codigo = re.search(r'(?:[-*>]|\*\*)\s*\*\*Código:\*\*\s*`?([A-Z0-9-]+)`?', conteudo)
    if not match_codigo:
        match_codigo = re.search(r'\*\*Código:\*\*\s*`?([A-Z0-9-]+)`?', conteudo)

    if match_codigo:
        codigo = match_codigo.group(1).strip()
    else:
        partes_stem = caminho_arquivo.stem.split("-")
        if len(partes_stem) >= 3 and partes_stem[0] == "TUT":
            codigo = f"{partes_stem[0]}-{partes_stem[1]}-{partes_stem[2]}"
        else:
            codigo = partes_stem[0]

    caminhos = re.findall(r'>\s+\*\*(?:SIPAC|SIGAdmin|SIGADMIN|SUAP|SIGRH)\*\*\s*>\s*(.+)$', conteudo, re.MULTILINE | re.IGNORECASE)
    caminho_sipac = caminhos[0].strip() if caminhos else ""

    secao_faq = ""
    match_faq = re.search(r'##\s+\d+\.\s+Perguntas Frequentes.*?\n(.*?)(?=\n##|\Z)', conteudo, re.DOTALL | re.IGNORECASE)
    if match_faq:
        secao_faq = match_faq.group(1).strip()

    match_obj = re.search(r'##\s+\d+\.\s+Objetivo.*?\n(.*?)(?=\n##|\Z)', conteudo, re.DOTALL | re.IGNORECASE)
    objetivo = match_obj.group(1).strip() if match_obj else ""

    # Determinar modulo_id
    chave_busca = (sistema_dir.lower(), modulo_dir.lower())
    modulo_id = mapa_pasta_modulo.get(chave_busca)
    if not modulo_id:
        for (s, m), mid in mapa_pasta_modulo.items():
            if s == sistema_dir.lower() and (m in modulo_dir.lower() or modulo_dir.lower() in m):
                modulo_id = mid
                break
    if not modulo_id:
        modulo_id = modulo_dir.lower()

    erros = []
    if secao_faq:
        perguntas = re.findall(r'>\s*\[!(?:NOTE|WARNING|CAUTION|TIP)\]\s*\n>\s*\*\*P:\s*(.*?)\*\*\s*\n>\s*\*\*R:\s*(.*?)(?=\n\n|\Z)', secao_faq, re.DOTALL)
        for p, r in perguntas:
            p_limpa = p.replace("\n>", " ").strip()
            r_limpa = r.replace("\n>", " ").strip()
            erros.append(f"{p_limpa} {r_limpa}")

    resumo = objetivo[:280] + ("..." if len(objetivo) > 280 else "")

    return {
        "codigo": codigo,
        "modulo_id": modulo_id,
        "arquivo": caminho_arquivo.name,
        "titulo": titulo,
        "caminho_sipac": caminho_sipac,
        "tags": [codigo.lower(), sistema_dir.lower(), modulo_dir.lower()],
        "erros": erros[:2],
        "resumo": resumo,
        "faq": secao_faq,
        "conteudo_completo": conteudo
    }

def escanear_tutoriais(mapa_pasta_modulo):
    tutoriais = []
    if DIRETORIO_TUTORIAL.exists():
        for arq in DIRETORIO_TUTORIAL.glob("**/*.md"):
            if arq.name.startswith("TUT-"):
                try:
                    rel = arq.relative_to(DIRETORIO_TUTORIAL)
                    partes = rel.parts
                    sistema_dir = partes[0] if len(partes) > 1 else "SIPAC"
                    modulo_dir = partes[1] if len(partes) > 2 else "Geral"

                    meta = extrair_metadados_markdown(arq, sistema_dir, modulo_dir, mapa_pasta_modulo)
                    tutoriais.append(meta)
                except Exception as e:
                    print(f"Erro ao ler {arq}: {e}", file=sys.stderr)
    return tutoriais

def resolver_caminhos_tutorial(tut, mapa_sistemas, mapa_modulos):
    """Composição: sistema.caminho_relativo + modulo.caminho_relativo + tut.arquivo"""
    mod = mapa_modulos.get(tut["modulo_id"])
    sis_id = mod.get("sistema_id", "SIPAC") if mod else "SIPAC"
    sis = mapa_sistemas.get(sis_id)

    sis_path = sis.get("caminho_relativo", "Tutorial/SIPAC/") if sis else "Tutorial/SIPAC/"
    mod_path = mod.get("caminho_relativo", "") if mod else ""
    arquivo_nome = tut.get("arquivo", "")

    caminho_relativo = f"{sis_path}{mod_path}{arquivo_nome}"
    caminho_do_app = f"../{caminho_relativo}"
    caminho_absoluto = RAIZ_PROJETO / caminho_relativo

    return {
        "sistema_id": sis_id,
        "sistema_nome": sis.get("nome", sis_id) if sis else sis_id,
        "modulo_nome": mod.get("nome", tut["modulo_id"]) if mod else tut["modulo_id"],
        "caminho_relativo": caminho_relativo,
        "caminho_do_app": caminho_do_app,
        "caminho_absoluto": str(caminho_absoluto)
    }

def calcular_relevancia(tut, termos_busca, texto_original):
    score = 0
    texto_norm = remover_acentos(tut.get("conteudo_completo", ""))
    titulo_norm = remover_acentos(tut.get("titulo", ""))
    faq_norm = remover_acentos(tut.get("faq", ""))
    resumo_norm = remover_acentos(tut.get("resumo", ""))
    cod_norm = remover_acentos(tut.get("codigo", ""))
    consulta_norm = remover_acentos(texto_original)

    if consulta_norm in titulo_norm:
        score += 150
    if consulta_norm in faq_norm:
        score += 120
    if consulta_norm in texto_norm:
        score += 80

    for t in termos_busca:
        if len(t) < 3:
            continue
        if t in cod_norm:
            score += 100
        if t in titulo_norm:
            score += 40
        if t in faq_norm:
            score += 35
        if t in resumo_norm:
            score += 20
        if t in remover_acentos(tut.get("caminho_sipac", "")):
            score += 25
        contagem = texto_norm.count(t)
        score += min(contagem * 2, 20)

    palavras_chave_especiais = {
        "erro": ["faq", "problemas", "cancelar", "estornar", "divergencia"],
        "tombamento": ["tombo", "plaqueta", "tombamento", "tombado"],
        "transferencia": ["enviar", "transferir", "recolhimento", "receber"],
        "inventario": ["levantamento", "localidade", "conferencia", "rmb"],
        "veiculo": ["carro", "frota", "motorista", "reserva", "odometro"],
        "multa": ["infracao", "radar", "ctb", "autuacao"],
        "material": ["consumo", "almoxarifado", "requisicao", "catmat", "estoque"]
    }

    for chave, sinonimos in palavras_chave_especiais.items():
        if chave in consulta_norm:
            for s in sinonimos:
                if s in titulo_norm or s in faq_norm:
                    score += 25

    return score

def buscar(consulta, limite=5):
    sistemas = carregar_sistemas()
    modulos = carregar_modulos()
    mapa_sistemas, mapa_modulos, mapa_pasta_modulo = construir_mapas_resolucao(sistemas, modulos)
    tutoriais = escanear_tutoriais(mapa_pasta_modulo)

    termos = remover_acentos(consulta).split()
    resultados = []

    for tut in tutoriais:
        score = calcular_relevancia(tut, termos, consulta)
        if score > 0:
            caminhos = resolver_caminhos_tutorial(tut, mapa_sistemas, mapa_modulos)
            snippet = tut.get("resumo", "")
            if tut.get("faq"):
                linhas_faq = [l.strip() for l in tut["faq"].splitlines() if l.strip()]
                for l in linhas_faq:
                    if any(t in remover_acentos(l) for t in termos if len(t) > 3):
                        snippet = l.replace("**", "").replace("> ", "")
                        break

            resultados.append({
                "score": score,
                "codigo": tut["codigo"],
                "titulo": tut["titulo"],
                "sistema": caminhos["sistema_id"],
                "modulo": caminhos["modulo_nome"],
                "caminho_sipac": tut.get("caminho_sipac", ""),
                "caminho_relativo": caminhos["caminho_relativo"],
                "caminho_do_app": caminhos["caminho_do_app"],
                "arquivo": tut["arquivo"],
                "snippet": snippet
            })

    resultados.sort(key=lambda x: x["score"], reverse=True)
    return resultados[:limite]

def atualizar_arquivos_json():
    """Gera tutoriais.json e sincroniza sistemas.js, removendo o legado indice_tutoriais.json."""
    sistemas = carregar_sistemas()
    modulos = carregar_modulos()
    mapa_sistemas, mapa_modulos, mapa_pasta_modulo = construir_mapas_resolucao(sistemas, modulos)

    tutoriais = escanear_tutoriais(mapa_pasta_modulo)

    tutoriais_limpos = []
    for tut in tutoriais:
        tutoriais_limpos.append({
            "codigo": tut["codigo"],
            "modulo_id": tut["modulo_id"],
            "arquivo": tut["arquivo"],
            "titulo": tut["titulo"],
            "caminho_sipac": tut.get("caminho_sipac", ""),
            "tags": tut.get("tags", []),
            "erros": tut.get("erros", []),
            "resumo": tut.get("resumo", "")
        })

    # 1. Salvar app/tutoriais.json
    dados_tutoriais = {"tutoriais": tutoriais_limpos}
    with open(ARQ_TUTORIAIS_JSON, 'w', encoding='utf-8') as f:
        json.dump(dados_tutoriais, f, ensure_ascii=False, indent=2)
    print(f"Arquivo de tutoriais gerado: {ARQ_TUTORIAIS_JSON} ({len(tutoriais_limpos)} tutoriais)")

    # 2. Remover indice_tutoriais.json (substituído por tutoriais.json)
    if ARQ_INDICE_ANTIGO.exists():
        try:
            ARQ_INDICE_ANTIGO.unlink()
            print(f"Arquivo legado removido com sucesso: {ARQ_INDICE_ANTIGO}")
        except Exception as e:
            print(f"Aviso ao remover arquivo legado: {e}")

    # 3. Sincronizar sistemas.js para suporte offline 100% via file://
    catalogo_consolidado = {
        "sistemas": sistemas,
        "modulos": modulos,
        "tutoriais": tutoriais_limpos
    }
    try:
        with open(ARQ_SISTEMAS_JS, 'w', encoding='utf-8') as f_js:
            f_js.write("// Sincronizado automaticamente a partir de sistemas.json, modulos.json e tutoriais.json\n")
            f_js.write("window.CONFIG_SISTEMAS = " + json.dumps(sistemas, ensure_ascii=False, indent=2) + ";\n")
            f_js.write("window.CONFIG_MODULOS = " + json.dumps(modulos, ensure_ascii=False, indent=2) + ";\n")
            f_js.write("window.CONFIG_TUTORIAIS = " + json.dumps(tutoriais_limpos, ensure_ascii=False, indent=2) + ";\n")
            f_js.write("window.CONFIG_CATALOGO = " + json.dumps(catalogo_consolidado, ensure_ascii=False, indent=2) + ";\n")
        print(f"Script de compatibilidade offline sincronizado: {ARQ_SISTEMAS_JS}")
    except Exception as e:
        print(f"Erro ao sincronizar sistemas.js: {e}", file=sys.stderr)

if __name__ == "__main__":
    atualizar_arquivos_json()

    termo = " ".join(sys.argv[1:]) if len(sys.argv) > 1 else "como cadastrar veículo e motorista"
    print(f"\n=======================================================")
    print(f"🔍 BUSCA DE TUTORIAIS SIPAC: '{termo}'")
    print(f"=======================================================\n")

    res = buscar(termo)
    if not res:
        print("Nenhum tutorial encontrado para esta consulta.")
    else:
        for i, r in enumerate(res, 1):
            print(f"[{i}] {r['codigo']} — {r['titulo']}")
            print(f"    🖥️ Sistema: {r['sistema']} | 📂 Módulo: {r['modulo']} | Relevância: {r['score']} pts")
            if r['caminho_sipac']:
                print(f"    📍 Caminho no SIPAC: {r['caminho_sipac']}")
            print(f"    💡 Resumo / Dica: {r['snippet']}")
            print(f"    📄 Caminho Composto: {r['caminho_relativo']} (Arquivo: {r['arquivo']})")
            print("-" * 55)
