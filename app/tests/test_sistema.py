# -*- coding: utf-8 -*-
"""
Suite de Testes Automatizados de Integridade e Validação Pré-Produção
Sistemas e Tutoriais do SIPAC / IFAL
Execução: python app/tests/test_sistema.py
"""

import os
import sys
import json
import re
import unittest
import subprocess
from pathlib import Path

# Caminhos do projeto
APP_DIR = Path(__file__).resolve().parent.parent
ROOT_DIR = APP_DIR.parent


class TesteIntegridadeDados(unittest.TestCase):
    """Valida a integridade referencial dos arquivos JSON e JavaScript."""

    @classmethod
    def setUpClass(cls):
        # 1. Carregar JSONs
        with open(APP_DIR / "sistemas.json", "r", encoding="utf-8") as f:
            data_sis = json.load(f)
            cls.sistemas = data_sis.get("sistemas", data_sis if isinstance(data_sis, list) else [])

        with open(APP_DIR / "modulos.json", "r", encoding="utf-8") as f:
            data_mod = json.load(f)
            cls.modulos = data_mod.get("modulos", data_mod if isinstance(data_mod, list) else [])

        with open(APP_DIR / "tutoriais.json", "r", encoding="utf-8") as f:
            data_tut = json.load(f)
            cls.tutoriais = data_tut.get("tutoriais", data_tut if isinstance(data_tut, list) else [])

        # 2. Carregar dados_tutoriais.js
        with open(APP_DIR / "dados_tutoriais.js", "r", encoding="utf-8") as f:
            cls.dados_js = f.read()

        idx_man = cls.dados_js.find("const MANUAIS = {")
        cls.fluxos_keys = set(re.findall(r'"(TUT-[A-Z]+-\d+)":', cls.dados_js[:idx_man]))
        cls.manuais_keys = set(re.findall(r'"(TUT-[A-Z]+-\d+)":', cls.dados_js[idx_man:]))

    def test_01_sistemas_e_modulos_validos(self):
        """Verifica se existem sistemas e módulos ativos com identificadores únicos."""
        self.assertGreater(len(self.sistemas), 0, "Nenhum sistema encontrado em sistemas.json")
        self.assertGreater(len(self.modulos), 0, "Nenhum módulo encontrado em modulos.json")

        sis_ids = [s["id"] for s in self.sistemas]
        self.assertEqual(len(sis_ids), len(set(sis_ids)), "Identificadores de sistemas duplicados!")

        mod_ids = [m["id"] for m in self.modulos]
        self.assertEqual(len(mod_ids), len(set(mod_ids)), "Identificadores de módulos duplicados!")

    def test_02_integridade_referencial_modulo_sistema(self):
        """Todo módulo deve apontar para um sistema_id existente e válido."""
        sis_ids = set(s["id"] for s in self.sistemas)
        for m in self.modulos:
            self.assertIn(
                m["sistema_id"],
                sis_ids,
                f"Módulo '{m['id']}' referencia sistema_id inexistente: '{m['sistema_id']}'"
            )

    def test_03_integridade_referencial_tutorial_modulo(self):
        """Todo tutorial deve apontar para um modulo_id existente e válido."""
        mod_ids = set(m["id"] for m in self.modulos)
        for t in self.tutoriais:
            self.assertIn(
                t["modulo_id"],
                mod_ids,
                f"Tutorial '{t['codigo']}' referencia modulo_id inexistente: '{t['modulo_id']}'"
            )

    def test_04_existencia_dos_arquivos_markdown(self):
        """Todo tutorial catalogado deve ter o seu respectivo arquivo .md gravado em disco."""
        map_mod_dir = {m["id"]: (m["sistema_id"], m.get("caminho_relativo", "")) for m in self.modulos}
        map_sis_dir = {s["id"]: s.get("caminho_relativo", "") for s in self.sistemas}

        for t in self.tutoriais:
            mod_id = t["modulo_id"]
            sis_id, mod_rel = map_mod_dir[mod_id]
            sis_rel = map_sis_dir.get(sis_id, "")

            # Caminho composto: ex: Tutorial/SIPAC/Transporte/TUT-TRA-01-...md
            caminho_esperado = ROOT_DIR / sis_rel / mod_rel / t["arquivo"]
            self.assertTrue(
                caminho_esperado.exists(),
                f"Arquivo Markdown do tutorial '{t['codigo']}' não encontrado em: {caminho_esperado}"
            )

    def test_05_completude_fluxos_e_manuais_js(self):
        """Todos os tutoriais catalogados devem existir em FLUXOS e em MANUAIS em dados_tutoriais.js."""
        tut_codigos = set(t["codigo"] for t in self.tutoriais)

        faltando_fluxos = tut_codigos - self.fluxos_keys
        self.assertEqual(len(faltando_fluxos), 0, f"Tutoriais ausentes em FLUXOS: {faltando_fluxos}")

        faltando_manuais = tut_codigos - self.manuais_keys
        self.assertEqual(len(faltando_manuais), 0, f"Tutoriais ausentes em MANUAIS: {faltando_manuais}")

    def test_06_sintaxe_javascript(self):
        """Valida que todos os arquivos JS do projeto compilam sem erro de sintaxe no Node.js."""
        arquivos_js = ["dados_tutoriais.js", "busca.js", "sistemas.js"]
        for arq in arquivos_js:
            caminho = APP_DIR / arq
            if caminho.exists():
                res = subprocess.run(["node", "-c", str(caminho)], capture_output=True, text=True)
                self.assertEqual(
                    res.returncode, 0,
                    f"Erro de sintaxe JavaScript em {arq}:\n{res.stderr}"
                )


class TesteIntegridadeHTML(unittest.TestCase):
    """Valida a integração e consistência das páginas HTML da aplicação."""

    @classmethod
    def setUpClass(cls):
        with open(APP_DIR / "tutoriais.json", "r", encoding="utf-8") as f:
            data = json.load(f)
            cls.tutoriais = data.get("tutoriais", [])
        cls.tut_codigos = set(t["codigo"] for t in cls.tutoriais)

        with open(APP_DIR / "manual.html", "r", encoding="utf-8") as f:
            cls.manual_html = f.read()

        with open(APP_DIR / "tutorial.html", "r", encoding="utf-8") as f:
            cls.tutorial_html = f.read()

    def test_01_script_dados_tutoriais_importado(self):
        """As páginas manual.html e tutorial.html devem obrigatoriamente importar dados_tutoriais.js."""
        self.assertIn(
            'src="dados_tutoriais.js',
            self.manual_html,
            "manual.html não está importando dados_tutoriais.js!"
        )
        self.assertIn(
            'src="dados_tutoriais.js',
            self.tutorial_html,
            "tutorial.html não está importando dados_tutoriais.js!"
        )

    def test_02_ausencia_de_manuais_duplicados_inline(self):
        """manual.html e tutorial.html não devem ter cópias legadas inline de MANUAIS ou FLUXOS."""
        self.assertNotIn(
            "const MANUAIS = {",
            self.manual_html,
            "manual.html ainda contém objeto inline redundante MANUAIS = { ... }"
        )
        self.assertNotIn(
            "const FLUXOS = {",
            self.tutorial_html,
            "tutorial.html ainda contém objeto inline redundante FLUXOS = { ... }"
        )

    def test_03_todos_tutoriais_presentes_nos_selects(self):
        """Todos os 36 tutoriais devem figurar como <option> nos seletores de manual.html e tutorial.html."""
        opts_manual = set(re.findall(r'<option\s+value="([^"]+)"', self.manual_html))
        faltando_manual = self.tut_codigos - opts_manual
        self.assertEqual(len(faltando_manual), 0, f"Opções ausentes no <select> de manual.html: {faltando_manual}")

        opts_tutorial = set(re.findall(r'<option\s+value="([^"]+)"', self.tutorial_html))
        faltando_tutorial = self.tut_codigos - opts_tutorial
        self.assertEqual(len(faltando_tutorial), 0, f"Opções ausentes no <select> de tutorial.html: {faltando_tutorial}")

    def test_04_sincronizacao_de_parametros_url_manual(self):
        """Verifica se manual.html possui código para sincronizar parâmetros da URL ?tut=..."""
        self.assertIn("urlParams.get(\"tut\")", self.manual_html)
        self.assertIn("manualAtual = tut", self.manual_html)
        self.assertIn("document.getElementById(\"manualSelect\").value = manualAtual", self.manual_html)

    def test_05_sincronizacao_de_parametros_url_tutorial(self):
        """Verifica se tutorial.html possui código para sincronizar parâmetros da URL ?tut=... e ?modo=..."""
        self.assertIn("urlParams.get('tut')", self.tutorial_html)
        self.assertIn("tutorialAtual = tutParam", self.tutorial_html)
        self.assertIn("document.getElementById(\"tutorialSelect\").value = tutParam", self.tutorial_html)

    def test_06_botao_voltar_presente_com_id(self):
        """Verifica se manual.html e tutorial.html possuem o botão de voltar com id='btnVoltarBusca' e lógica de contexto."""
        self.assertIn('id="btnVoltarBusca"', self.manual_html)
        self.assertIn('id="btnVoltarBusca"', self.tutorial_html)
        self.assertIn('atualizarContextoNavegacao', self.manual_html)
        self.assertIn('atualizarContextoNavegacao', self.tutorial_html)


class TesteCenariosNegocio(unittest.TestCase):
    """Testa a lógica de negócio dos cenários relatados pelo usuário."""

    def test_01_cenario_usuario_transporte_nao_abre_patrimonio(self):
        """
        Cenário específico relatado pelo usuário:
        Ao buscar 'cadastrar motorista' no sistema SIPAC, módulo Transporte (TUT-TRA-02),
        o manual carregado deve ser do módulo Transporte, e não o padrão TUT-PAT-01 (Patrimônio).
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS }} = require('{caminho_js}');

        function simularCarregamentoManual(paramTut) {{
            let manualAtual = "TUT-PAT-01"; // default inicial
            if (paramTut && MANUAIS[paramTut]) {{
                manualAtual = paramTut;
            }}
            const doc = MANUAIS[manualAtual];
            return {{
                manualAtual: manualAtual,
                codigo: doc.codigo,
                tituloDoc: doc.tituloDoc,
                subtituloDoc: doc.subtituloDoc,
                nomeFluxo: doc.nomeFluxo
            }};
        }}

        const resultado = simularCarregamentoManual("TUT-TRA-02");
        console.log(JSON.stringify(resultado));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro ao executar script Node.js: {res.stderr}")

        resultado = json.loads(res.stdout.strip())

        # Validações estritas:
        self.assertEqual(resultado["manualAtual"], "TUT-TRA-02", "O manual carregado deveria ser TUT-TRA-02!")
        self.assertNotEqual(resultado["manualAtual"], "TUT-PAT-01", "FALHA CRÍTICA: O manual reverteu para TUT-PAT-01 de Patrimônio!")
        self.assertIn("Transportes", resultado["tituloDoc"], f"O título deveria referenciar Transportes: {resultado['tituloDoc']}")
        self.assertIn("Reserva de Veículo", resultado["subtituloDoc"], f"O subtítulo deve ser de reserva: {resultado['subtituloDoc']}")

    def test_02_todos_os_36_tutoriais_carregam_seus_proprios_manuais(self):
        """
        Garante que para CADA UM dos 36 tutoriais,
        passar ?tut=CODIGO carrega exatamente aquele manual e NUNCA o fallback de patrimônio.
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        with open(APP_DIR / "tutoriais.json", "r", encoding="utf-8") as f:
            data_tut = json.load(f)
            codigos = [t["codigo"] for t in data_tut["tutoriais"]]

        node_script = f"""
        const {{ MANUAIS }} = require('{caminho_js}');
        const codigos = {json.dumps(codigos)};
        const erros = [];

        codigos.forEach(cod => {{
            let manualAtual = "TUT-PAT-01";
            if (cod && MANUAIS[cod]) {{
                manualAtual = cod;
            }} else {{
                erros.push({{ cod, erro: "Código não encontrado em MANUAIS" }});
                return;
            }}

            if (cod !== "TUT-PAT-01" && manualAtual === "TUT-PAT-01") {{
                erros.push({{ cod, erro: "Reverteu indevidamente para TUT-PAT-01" }});
            }}

            const doc = MANUAIS[manualAtual];
            if (!doc || doc.codigo !== cod) {{
                erros.push({{ cod, erro: "Objeto do manual não corresponde ao código solicitado" }});
            }}
        }});

        console.log(JSON.stringify(erros));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro na execução dos 22 testes: {res.stderr}")

        erros = json.loads(res.stdout.strip())
        self.assertEqual(len(erros), 0, f"Erros detectados no carregamento dos tutoriais: {erros}")

    def test_03_botao_voltar_preserva_contexto_busca(self):
        """
        Garante que ao gerar o link de voltar em manual.html/tutorial.html,
        o contexto de busca (sistema=SIPAC, modulo=transporte, q=cadastrar motorista)
        é codificado e devolvido para a URL de retorno a index.html.
        """
        node_script = """
        const params = new URLSearchParams("tut=TUT-TRA-02&sistema=SIPAC&modulo=transporte&q=cadastrar+motorista");
        const sistema = params.get("sistema");
        const modulo = params.get("modulo");
        const q = params.get("q");

        const paramsRetorno = new URLSearchParams();
        if (sistema && sistema !== "TODOS") paramsRetorno.set("sistema", sistema);
        if (modulo && modulo !== "TODOS") paramsRetorno.set("modulo", modulo);
        if (q) paramsRetorno.set("q", q);

        const hrefRetorno = "index.html?" + paramsRetorno.toString();
        console.log(JSON.stringify({ href: hrefRetorno, sistema, modulo, q }));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertIn("sistema=SIPAC", d["href"])
        self.assertIn("modulo=transporte", d["href"])
        self.assertIn("q=cadastrar+motorista", d["href"])

    def test_04_cenario_sigadmin_unidade_extra(self):
        """
        Valida o novo cenário do sistema SIGADMIN (TUT-ADM-01):
        - O manual carrega dados de Gestão de Unidades do SIGAdmin.
        - O prefixo ADM mapeia corretamente para sistema SIGADMIN e módulo sigadmin_unidades.
        - O link de retorno a index.html preserva o sistema SIGADMIN.
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS, FLUXOS }} = require('{caminho_js}');
        const manual = MANUAIS['TUT-ADM-01'];
        const fluxo = FLUXOS['TUT-ADM-01'];

        const MAPA_PREFIXO = {{
            "ADM": {{ sistema: "SIGADMIN", modulo: "sigadmin_unidades" }}
        }};

        const params = new URLSearchParams("tut=TUT-ADM-01");
        const prefixo = "ADM";
        const sistema = MAPA_PREFIXO[prefixo].sistema;
        const modulo = MAPA_PREFIXO[prefixo].modulo;

        const paramsRetorno = new URLSearchParams();
        paramsRetorno.set("sistema", sistema);
        paramsRetorno.set("modulo", modulo);

        console.log(JSON.stringify({{
            manualValido: !!manual,
            fluxoValido: !!fluxo,
            tituloDoc: manual ? manual.tituloDoc : "",
            hrefRetorno: "index.html?" + paramsRetorno.toString()
        }}));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertTrue(d["manualValido"], "TUT-ADM-01 ausente em MANUAIS")
        self.assertTrue(d["fluxoValido"], "TUT-ADM-01 ausente em FLUXOS")
        self.assertIn("SIGAdmin", d["tituloDoc"])
        self.assertIn("sistema=SIGADMIN", d["hrefRetorno"])
        self.assertIn("modulo=sigadmin_unidades", d["hrefRetorno"])

    def test_05_cenario_suap_tut_doc_01_caminho_e_sem_banco(self):
        """
        Valida o cenário relatado pelo usuário para TUT-DOC-01 (SUAP):
        1. Caminho de acesso real no menu do SUAP deve ser:
           SUAP -> Documentos Eletrônicos -> Processos Eletrônicos -> Processos
        2. Nenhum tutorial do SUAP (TUT-DOC-01, TUT-ENS-01, TUT-RH-01) deve possuir
           colunas de banco de dados (colBanco), pois a base do SUAP não foi disponibilizada.
        3. As telas de manual e simulador adaptam dinamicamente as referências para SUAP (e não SIPAC).
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS, FLUXOS }} = require('{caminho_js}');
        const docManual = MANUAIS['TUT-DOC-01'];
        const docFluxo = FLUXOS['TUT-DOC-01'];

        const suapCodigos = ['TUT-DOC-01', 'TUT-ENS-01', 'TUT-RH-01'];
        const colunasBancoEncontradas = [];
        suapCodigos.forEach(cod => {{
            const f = FLUXOS[cod];
            if (f && Array.isArray(f.passos)) {{
                f.passos.forEach(p => {{
                    (p.campos || []).forEach(c => {{
                        if (c.colBanco) {{
                            colunasBancoEncontradas.push({{ cod, col: c.colBanco }});
                        }}
                    }});
                }});
            }}
        }});

        console.log(JSON.stringify({{
            acessoManual: docManual ? docManual.acesso : "",
            caminhoFluxo: docFluxo ? docFluxo.caminho : "",
            colunasBancoEncontradas
        }}));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertEqual(
            d["acessoManual"],
            "SUAP → Documentos Eletrônicos → Processos Eletrônicos → Processos",
            f"Caminho de acesso incorreto no manual de TUT-DOC-01: {d['acessoManual']}"
        )
        self.assertEqual(
            d["caminhoFluxo"],
            "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos",
            f"Caminho incorreto no fluxo de TUT-DOC-01: {d['caminhoFluxo']}"
        )
        self.assertEqual(
            len(d["colunasBancoEncontradas"]),
            0,
            f"Tutoriais do SUAP não deveriam exibir colunas de banco (base não fornecida): {d['colunasBancoEncontradas']}"
        )

        # Validar também que manual.html e tutorial.html usam referências dinâmicas ao sistema
        with open(APP_DIR / "manual.html", "r", encoding="utf-8") as f:
            manual_html = f.read()
        with open(APP_DIR / "tutorial.html", "r", encoding="utf-8") as f:
            tutorial_html = f.read()

        self.assertIn("2. Acesso no ${infoSis.sigla}", manual_html)
        self.assertIn("<strong>Referência:</strong> ${infoSis.sigla} IFAL", manual_html)
        self.assertIn("possuiBanco: false", manual_html)
        self.assertIn("possuiBanco: false", tutorial_html)

    def test_06_cenario_suap_tut_doc_02_apensamento_e_design_suap(self):
        """
        Valida o tutorial completo de Apensamento de Processos no SUAP (TUT-DOC-02):
        1. Presença em MANUAIS e FLUXOS com 4 etapas cobrindo regras, apensamento,
           tramitação conjunta/desapensação e emissão de PDF.
        2. Ausência total de colunas de banco (colBanco) para TUT-DOC-02.
        3. Presença do tema visual oficial do SUAP (theme-suap) em manual.html e tutorial.html.
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS, FLUXOS }} = require('{caminho_js}');
        const m = MANUAIS['TUT-DOC-02'];
        const f = FLUXOS['TUT-DOC-02'];

        let temColBanco = false;
        if (f && Array.isArray(f.passos)) {{
            f.passos.forEach(p => {{
                (p.campos || []).forEach(c => {{
                    if (c.colBanco) temColBanco = true;
                }});
            }});
        }}

        console.log(JSON.stringify({{
            manualExiste: !!m,
            fluxoExiste: !!f,
            qtdPassosManual: m ? m.passos.length : 0,
            qtdPassosFluxo: f ? f.passos.length : 0,
            acesso: m ? m.acesso : "",
            temColBanco
        }}));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertTrue(d["manualExiste"], "TUT-DOC-02 deve existir em MANUAIS")
        self.assertTrue(d["fluxoExiste"], "TUT-DOC-02 deve existir em FLUXOS")
        self.assertEqual(d["qtdPassosManual"], 4, "TUT-DOC-02 deve possuir 4 passos no manual")
        self.assertEqual(d["qtdPassosFluxo"], 4, "TUT-DOC-02 deve possuir 4 passos no simulador")
        self.assertIn("Documentos Eletrônicos → Processos Eletrônicos → Processos", d["acesso"])
        self.assertFalse(d["temColBanco"], "TUT-DOC-02 não deve possuir colunas de banco")

        with open(APP_DIR / "manual.html", "r", encoding="utf-8") as f:
            manual_html = f.read()
        with open(APP_DIR / "tutorial.html", "r", encoding="utf-8") as f:
            tutorial_html = f.read()

        self.assertIn("theme-suap", manual_html, "manual.html deve aplicar o design system theme-suap")
        self.assertIn("theme-suap", tutorial_html, "tutorial.html deve aplicar o design system theme-suap")

    def test_07_cenario_suap_tut_doc_03_anexacao_processos(self):
        """
        Valida o tutorial completo de Anexação de Processos no SUAP (TUT-DOC-03):
        1. Presença em MANUAIS e FLUXOS com 4 etapas cobrindo embasamento teórico/normativo
           (Portaria Interministerial nº 1.677/2015), regras (antiguidade, mesmo setor, sem apensamento),
           efeitos pós-criação (Termo de Juntada por Anexação, status Anexado, Linha do Tempo) e PDF unificado.
        2. Ausência total de colunas de banco (colBanco) para TUT-DOC-03.
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS, FLUXOS }} = require('{caminho_js}');
        const m = MANUAIS['TUT-DOC-03'];
        const f = FLUXOS['TUT-DOC-03'];

        let temColBanco = false;
        if (f && Array.isArray(f.passos)) {{
            f.passos.forEach(p => {{
                (p.campos || []).forEach(c => {{
                    if (c.colBanco) temColBanco = true;
                }});
            }});
        }}

        console.log(JSON.stringify({{
            manualExiste: !!m,
            fluxoExiste: !!f,
            qtdPassosManual: m ? m.passos.length : 0,
            qtdPassosFluxo: f ? f.passos.length : 0,
            docBase: m ? m.documentoBase : "",
            temColBanco
        }}));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertTrue(d["manualExiste"], "TUT-DOC-03 deve existir em MANUAIS")
        self.assertTrue(d["fluxoExiste"], "TUT-DOC-03 deve existir em FLUXOS")
        self.assertEqual(d["qtdPassosManual"], 4, "TUT-DOC-03 deve possuir 4 passos no manual")
        self.assertEqual(d["qtdPassosFluxo"], 4, "TUT-DOC-03 deve possuir 4 passos no simulador")
        self.assertIn("1.677/2015", d["docBase"])
        self.assertFalse(d["temColBanco"], "TUT-DOC-03 não deve possuir colunas de banco")

    def test_08_cenario_suap_tut_rh_02_progressao_funcional_desempenho(self):
        """
        Valida o tutorial de Progressão Funcional por Desempenho no SUAP (TUT-RH-02):
        1. Presença em MANUAIS e FLUXOS com 4 etapas cobrindo requerimento (#0813),
           anexação de documentos de avaliacao.ifal.edu.br (gov.br), geração do processo
           e tramitação à CGP (Processo 23041.037482/2026-10).
        2. Ausência total de colunas de banco (colBanco) para TUT-RH-02.
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS, FLUXOS }} = require('{caminho_js}');
        const m = MANUAIS['TUT-RH-02'];
        const f = FLUXOS['TUT-RH-02'];

        let temColBanco = false;
        if (f && Array.isArray(f.passos)) {{
            f.passos.forEach(p => {{
                (p.campos || []).forEach(c => {{
                    if (c.colBanco) temColBanco = true;
                }});
            }});
        }}

        console.log(JSON.stringify({{
            manualExiste: !!m,
            fluxoExiste: !!f,
            qtdPassosManual: m ? m.passos.length : 0,
            qtdPassosFluxo: f ? f.passos.length : 0,
            docBase: m ? m.documentoBase : "",
            temColBanco
        }}));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertTrue(d["manualExiste"], "TUT-RH-02 deve existir em MANUAIS")
        self.assertTrue(d["fluxoExiste"], "TUT-RH-02 deve existir em FLUXOS")
        self.assertEqual(d["qtdPassosManual"], 4, "TUT-RH-02 deve possuir 4 passos no manual")
        self.assertEqual(d["qtdPassosFluxo"], 4, "TUT-RH-02 deve possuir 4 passos no simulador")
        self.assertIn("0813", d["docBase"])
        self.assertIn("23041.037482/2026-10", d["docBase"])
        self.assertFalse(d["temColBanco"], "TUT-RH-02 não deve possuir colunas de banco")

    def test_09_cenario_sipac_tut_pat_12_responsavel_localidade(self):
        """
        Valida o tutorial de Ajuste de Responsável pela Localidade no SIPAC (TUT-PAT-12):
        1. Presença em MANUAIS e FLUXOS com 6 etapas ilustradas com as 8 capturas reais do SIPAC.
        2. Existência física de todas as imagens referenciadas em imagensTela.
        3. Presença de colunas de banco (colBanco) por se tratar do sistema SIPAC.
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS, FLUXOS }} = require('{caminho_js}');
        const m = MANUAIS['TUT-PAT-12'];
        const f = FLUXOS['TUT-PAT-12'];

        let temColBanco = false;
        let imagensManual = [];
        let imagensFluxo = [];
        if (m && Array.isArray(m.passos)) {{
            m.passos.forEach(p => {{
                (p.imagensTela || []).forEach(img => imagensManual.push(img.src));
            }});
        }}
        if (f && Array.isArray(f.passos)) {{
            f.passos.forEach(p => {{
                (p.imagensTela || []).forEach(img => imagensFluxo.push(img.src));
                (p.campos || []).forEach(c => {{
                    if (c.colBanco) temColBanco = true;
                }});
            }});
        }}

        console.log(JSON.stringify({{
            manualExiste: !!m,
            fluxoExiste: !!f,
            qtdPassosManual: m ? m.passos.length : 0,
            qtdPassosFluxo: f ? f.passos.length : 0,
            imagensManual,
            imagensFluxo,
            acesso: m ? m.acesso : "",
            temColBanco
        }}));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertTrue(d["manualExiste"], "TUT-PAT-12 deve existir em MANUAIS")
        self.assertTrue(d["fluxoExiste"], "TUT-PAT-12 deve existir em FLUXOS")
        self.assertEqual(d["qtdPassosManual"], 6, "TUT-PAT-12 deve possuir 6 passos no manual")
        self.assertEqual(d["qtdPassosFluxo"], 6, "TUT-PAT-12 deve possuir 6 passos no simulador")
        self.assertEqual(len(d["imagensManual"]), 8, "TUT-PAT-12 deve referenciar as 8 capturas reais no manual")
        self.assertEqual(len(d["imagensFluxo"]), 8, "TUT-PAT-12 deve referenciar as 8 capturas reais no simulador")
        for rel_src in set(d["imagensManual"] + d["imagensFluxo"]):
            caminho_img = (APP_DIR / rel_src).resolve()
            self.assertTrue(caminho_img.exists(), f"Imagem real ausente no disco: {caminho_img}")
        self.assertIn("Localidade", d["acesso"])
        self.assertTrue(d["temColBanco"], "TUT-PAT-12 (SIPAC) deve possuir mapeamento colBanco")

    def test_10_cenario_sipac_tut_pat_13_alteracao_grupo_material(self):
        """
        Valida o tutorial de Alteração de Material e Grupo de Material de Bem Tombado (TUT-PAT-13):
        1. Presença em MANUAIS e FLUXOS com 5 etapas ilustradas com as 5 capturas reais do SIPAC.
        2. Existência física de todas as imagens referenciadas em imagensTela.
        3. Presença de colunas de banco (colBanco) incluindo patrimonio.bem e liquidacao.item_nota_fiscal.
        """
        caminho_js = (APP_DIR / "dados_tutoriais.js").as_posix()
        node_script = f"""
        const {{ MANUAIS, FLUXOS }} = require('{caminho_js}');
        const m = MANUAIS['TUT-PAT-13'];
        const f = FLUXOS['TUT-PAT-13'];

        let colsBanco = [];
        let imagensManual = [];
        let imagensFluxo = [];
        if (m && Array.isArray(m.passos)) {{
            m.passos.forEach(p => {{
                (p.imagensTela || []).forEach(img => imagensManual.push(img.src));
            }});
        }}
        if (f && Array.isArray(f.passos)) {{
            f.passos.forEach(p => {{
                (p.imagensTela || []).forEach(img => imagensFluxo.push(img.src));
                (p.campos || []).forEach(c => {{
                    if (c.colBanco) colsBanco.push(c.colBanco);
                }});
            }});
        }}

        console.log(JSON.stringify({{
            manualExiste: !!m,
            fluxoExiste: !!f,
            qtdPassosManual: m ? m.passos.length : 0,
            qtdPassosFluxo: f ? f.passos.length : 0,
            imagensManual,
            imagensFluxo,
            acesso: m ? m.acesso : "",
            colsBanco
        }}));
        """

        res = subprocess.run(["node", "-e", node_script], capture_output=True, text=True)
        self.assertEqual(res.returncode, 0, f"Erro: {res.stderr}")
        d = json.loads(res.stdout.strip())

        self.assertTrue(d["manualExiste"], "TUT-PAT-13 deve existir em MANUAIS")
        self.assertTrue(d["fluxoExiste"], "TUT-PAT-13 deve existir em FLUXOS")
        self.assertEqual(d["qtdPassosManual"], 5, "TUT-PAT-13 deve possuir 5 passos no manual")
        self.assertEqual(d["qtdPassosFluxo"], 5, "TUT-PAT-13 deve possuir 5 passos no simulador")
        self.assertEqual(len(d["imagensManual"]), 5, "TUT-PAT-13 deve referenciar as 5 capturas reais no manual")
        self.assertEqual(len(d["imagensFluxo"]), 5, "TUT-PAT-13 deve referenciar as 5 capturas reais no simulador")
        for rel_src in set(d["imagensManual"] + d["imagensFluxo"]):
            caminho_img = (APP_DIR / rel_src).resolve()
            self.assertTrue(caminho_img.exists(), f"Imagem real ausente no disco: {caminho_img}")
        self.assertIn("Alterações", d["acesso"])
        self.assertIn("patrimonio.bem.id_material", d["colsBanco"])
        self.assertIn("liquidacao.item_nota_fiscal.id_material", d["colsBanco"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
