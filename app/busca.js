/**
 * Central de Busca de Tutoriais & Dúvidas — SIPAC / Sistemas IFAL
 * Arquivo: app/busca.js
 */

let DADOS_CATALOGO = null;
let MAPA_SISTEMAS = new Map();
let MAPA_MODULOS = new Map();
let TUTORIAIS_ENRIQUECIDOS = [];
let LISTA_SISTEMAS_ATIVOS = [];

const EXEMPLOS_POR_MODULO = {
  "Patrimônio Móvel": [
    { termo: "comissao de inventario", rotulo: "Comissão de inventário" },
    { termo: "processar levantamento patrimonial", rotulo: "Processar levantamento" },
    { termo: "relatorio pendencias bens nao encontrados", rotulo: "Relatório de pendências" },
    { termo: "cancelar tombo", rotulo: "Cancelar tombo" },
    { termo: "reativar tombo", rotulo: "Reativar tombo" },
    { termo: "transferir bem para outra sala", rotulo: "Transferir sala" },
    { termo: "acautelamento notebook", rotulo: "Acautelar notebook" },
    { termo: "RMB analitico sintetico", rotulo: "RMB Contábil" },
    { termo: "responsavel localidade vigencia", rotulo: "Responsável por Localidade" },
    { termo: "alterar grupo de material bem", rotulo: "Alterar Grupo de Material" }
  ],
  "Transporte": [
    { termo: "cadastrar frota", rotulo: "Cadastrar frota" },
    { termo: "cadastrar motorista", rotulo: "Cadastrar motorista" },
    { termo: "solicitar reserva de veiculo", rotulo: "Solicitar reserva" },
    { termo: "atender reserva veiculo", rotulo: "Atender reserva" },
    { termo: "registrar saida e retorno", rotulo: "Saída e Retorno" },
    { termo: "cadastrar multa", rotulo: "Cadastrar multa" }
  ],
  "Almoxarifado": [
    { termo: "requisicao de material", rotulo: "Requisição de material" },
    { termo: "atender requisicao", rotulo: "Atendimento" },
    { termo: "saldo de estoque", rotulo: "Saldo em estoque" },
    { termo: "devolucao material", rotulo: "Devolução" }
  ],
  "Catálogo de Materiais": [
    { termo: "buscar item CATMAT", rotulo: "Consultar CATMAT" },
    { termo: "solicitar inclusao material", rotulo: "Novo material" },
    { termo: "conta contabil grupo", rotulo: "Conta contábil" }
  ],
  "Compras de Materiais": [
    { termo: "solicitacao de compra", rotulo: "Pedido de compra" },
    { termo: "pesquisa de precos", rotulo: "Pesquisa de preços" },
    { termo: "termo de referencia", rotulo: "Termo de referência" }
  ],
  "Licitação": [
    { termo: "abertura certame", rotulo: "Abertura de certame" },
    { termo: "mapa de lances", rotulo: "Lances do pregão" },
    { termo: "homologacao pregao", rotulo: "Homologação" }
  ],
  "Registro de Preço": [
    { termo: "ata de registro de preco", rotulo: "Ata de registro" },
    { termo: "adesao carona", rotulo: "Adesão a ata (Carona)" }
  ],
  "Contratos": [
    { termo: "cadastrar contrato", rotulo: "Cadastrar contrato" },
    { termo: "termo aditivo vigencia valor", rotulo: "Termo aditivo" },
    { termo: "designar fiscal contrato", rotulo: "Fiscal do contrato" },
    { termo: "apostilamento", rotulo: "Apostilamento" }
  ],
  "Liquidação de Despesa": [
    { termo: "liquidar nota fiscal", rotulo: "Liquidação de NF" },
    { termo: "atesto de recebimento", rotulo: "Atesto de serviços" },
    { termo: "retencao tributos", rotulo: "Retenção tributária" }
  ],
  "Orçamento": [
    { termo: "emissao de empenho", rotulo: "Emitir empenho" },
    { termo: "dotacao orcamentaria", rotulo: "Dotação orçamentária" },
    { termo: "credito orcamentario", rotulo: "Descentralização" }
  ],
  "Protocolo": [
    { termo: "autuar processo eletronico", rotulo: "Autuar processo" },
    { termo: "tramitar processo", rotulo: "Tramitação" },
    { termo: "juntada de documentos", rotulo: "Juntada de peças" },
    { termo: "despacho parecer", rotulo: "Despacho" }
  ],
  "Férias": [
    { termo: "marcar ferias", rotulo: "Programar férias" },
    { termo: "alterar periodo ferias", rotulo: "Alterar período" },
    { termo: "adiantamento gratificacao natalina", rotulo: "Adiantamento 13º" }
  ],
  "Frequência e Ponto Eletrônico": [
    { termo: "espelho de ponto", rotulo: "Espelho de ponto" },
    { termo: "justificar ausencia", rotulo: "Abono / Justificativa" },
    { termo: "banco de horas", rotulo: "Banco de horas" }
  ],
  "Permissões e Perfis de Acesso": [
    { termo: "atribuir perfil gestor", rotulo: "Conceder perfil" },
    { termo: "cadastrar usuario externo", rotulo: "Acesso externo" },
    { termo: "revogar permissao", rotulo: "Revogar acesso" }
  ],
  "Gestão de Unidades e Chefias": [
    { termo: "unidade extra", rotulo: "Unidade extra" },
    { termo: "adicionar unidade extra", rotulo: "Adicionar unidade" },
    { termo: "responsavel por unidade", rotulo: "Responsável por unidade" },
    { termo: "remover unidade", rotulo: "Remover unidade" }
  ],
  "Gestão de Pessoas": [
    { termo: "progressao funcional por desempenho", rotulo: "Progressão por Desempenho" },
    { termo: "requerimento 0813", rotulo: "Requerimento → Processo CGP" },
    { termo: "IACT IADE IADF", rotulo: "Anexar Avaliações (gov.br)" },
    { termo: "ponto eletronico", rotulo: "Ponto Eletrônico" }
  ]
};

function normalizar(texto) {
  if (!texto) return "";
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/**
 * Obtém os dados do catálogo consolidado de forma síncrona ou assíncrona.
 */
async function obterCatalogo() {
  // 1. Tentar ler dinamicamente os 3 arquivos JSON se estiver rodando via HTTP
  if (location.protocol.startsWith("http")) {
    try {
      const t = Date.now();
      const [resSis, resMod, resTut] = await Promise.all([
        fetch('sistemas.json?t=' + t),
        fetch('modulos.json?t=' + t),
        fetch('tutoriais.json?t=' + t)
      ]);

      if (resSis.ok && resMod.ok && resTut.ok) {
        const dataSis = await resSis.json();
        const dataMod = await resMod.json();
        const dataTut = await resTut.json();

        const sistemas = dataSis.sistemas || (Array.isArray(dataSis) ? dataSis : []);
        const modulos = dataMod.modulos || (Array.isArray(dataMod) ? dataMod : []);
        const tutoriais = dataTut.tutoriais || (Array.isArray(dataTut) ? dataTut : []);

        if (sistemas.length > 0 && modulos.length > 0 && tutoriais.length > 0) {
          return { sistemas, modulos, tutoriais };
        }
      }
    } catch (e) {
      // Falha de rede ou CORS: prosseguir com os dados injetados via script
    }
  }

  // 2. Dados síncronos injetados por sistemas.js (garantia 100% offline para protocolo file://)
  if (window.CONFIG_CATALOGO && Array.isArray(window.CONFIG_CATALOGO.sistemas)) {
    return window.CONFIG_CATALOGO;
  }
  if (window.CONFIG_SISTEMAS && window.CONFIG_MODULOS && window.CONFIG_TUTORIAIS) {
    return {
      sistemas: window.CONFIG_SISTEMAS,
      modulos: window.CONFIG_MODULOS,
      tutoriais: window.CONFIG_TUTORIAIS
    };
  }

  return { sistemas: [], modulos: [], tutoriais: [] };
}

function processarCatalogo(catalogo) {
  DADOS_CATALOGO = catalogo;
  MAPA_SISTEMAS = new Map((catalogo.sistemas || []).map(s => [s.id, s]));
  MAPA_MODULOS = new Map((catalogo.modulos || []).map(m => [m.id, m]));

  // REGRA: Filtrar rigorosamente apenas os sistemas com ativo !== false
  LISTA_SISTEMAS_ATIVOS = (catalogo.sistemas || []).filter(s => s.ativo !== false);

  // Desnormalização relacional em memória com resolução limpa de caminhos
  TUTORIAIS_ENRIQUECIDOS = (catalogo.tutoriais || []).map(tut => {
    const mod = MAPA_MODULOS.get(tut.modulo_id);
    const sis = mod ? MAPA_SISTEMAS.get(mod.sistema_id) : null;

    const sisId = sis ? sis.id : "SIPAC";
    const modNome = mod ? mod.nome : tut.modulo_id;

    // Resolução: sistema.caminho_relativo + modulo.caminho_relativo + tut.arquivo
    const sisPath = sis && sis.caminho_relativo ? sis.caminho_relativo : "Tutorial/SIPAC/";
    const modPath = mod && mod.caminho_relativo ? mod.caminho_relativo : "";
    const caminhoArquivo = `../${sisPath}${modPath}${tut.arquivo}`;

    return {
      codigo: tut.codigo,
      modulo_id: tut.modulo_id,
      sistema_id: sisId,
      sistema: sisId,
      modulo: modNome,
      arquivo: tut.arquivo,
      caminho_arquivo: caminhoArquivo,
      titulo: tut.titulo,
      caminho: tut.caminho_sipac || "",
      tags: tut.tags || [],
      erros: tut.erros || [],
      resumo: tut.resumo || ""
    };
  });
}

function popularFiltros() {
  const selSistema = document.getElementById("selectSistema");
  if (!selSistema) return;

  selSistema.innerHTML = `<option value="TODOS">Todos os Sistemas</option>`;

  LISTA_SISTEMAS_ATIVOS.forEach(sis => {
    selSistema.innerHTML += `<option value="${sis.id}">${sis.nome}</option>`;
  });

  // Se o SIPAC estiver ativo, seleciona por padrão; senão seleciona o primeiro ativo
  const temSipac = LISTA_SISTEMAS_ATIVOS.some(s => s.id === "SIPAC");
  if (temSipac) {
    selSistema.value = "SIPAC";
  } else if (LISTA_SISTEMAS_ATIVOS.length > 0) {
    selSistema.value = LISTA_SISTEMAS_ATIVOS[0].id;
  } else {
    selSistema.value = "TODOS";
  }

  aoMudarSistema();
}

function renderizarExemplosRapidos(moduloNome, sistemaId) {
  const container = document.getElementById("quickTagsContainer");
  const labelEl = document.getElementById("quickTagsLabel");
  if (!container || !labelEl) return;
  
  let itens = [];
  let label = "Exemplos rápidos:";

  if (moduloNome !== "TODOS" && EXEMPLOS_POR_MODULO[moduloNome]) {
    label = `Exemplos rápidos em ${moduloNome}:`;
    itens = EXEMPLOS_POR_MODULO[moduloNome];
  } else if (sistemaId === "SIPAC") {
    label = "Exemplos rápidos no SIPAC:";
    itens = [
      { termo: "tombamento manual de bens", rotulo: "Tombamento Manual" },
      { termo: "cadastrar frota de veiculos", rotulo: "Frota & Motoristas" },
      { termo: "solicitar reserva de veiculo", rotulo: "Reserva de Veículo" },
      { termo: "requisicao de material de consumo", rotulo: "Requisição Almoxarifado" },
      { termo: "consultar item no catalogo CATMAT", rotulo: "Consulta CATMAT" },
      { termo: "processar levantamento patrimonial", rotulo: "Processar Levantamento" },
      { termo: "relatorio de pendencias inventario", rotulo: "Pendências de Bens" },
      { termo: "RMB analitico sintetico SIAFI", rotulo: "RMB Contábil" }
    ];
  } else if (sistemaId === "SIGADMIN") {
    label = "Exemplos rápidos no SIGADMIN:";
    itens = [
      { termo: "unidade extra", rotulo: "Unidade extra" },
      { termo: "adicionar unidade extra", rotulo: "Adicionar unidade" },
      { termo: "responsavel por unidade", rotulo: "Responsável por unidade" },
      { termo: "gestao de unidades", rotulo: "Gestão de Unidades" }
    ];
  } else if (sistemaId === "SUAP") {
    label = "Exemplos rápidos no SUAP:";
    itens = [
      { termo: "progressao funcional por desempenho", rotulo: "Progressão por Desempenho" },
      { termo: "anexacao de processo", rotulo: "Anexação de Processo" },
      { termo: "apensamento de processo", rotulo: "Apensamento de Processo" },
      { termo: "processo eletronico", rotulo: "Processos Digitais" },
      { termo: "diario eletronico", rotulo: "Diário Eletrônico" },
      { termo: "ponto eletronico", rotulo: "Ponto Eletrônico" },
      { termo: "frequencia de alunos", rotulo: "Frequência de Aulas" },
      { termo: "lancar notas", rotulo: "Lançamento de Notas" }
    ];
  } else {
    label = "Exemplos mais consultados:";
    itens = [
      { termo: "tombamento manual", rotulo: "Tombamento" },
      { termo: "transferencia de bens", rotulo: "Transferência" },
      { termo: "reserva de veiculo", rotulo: "Transporte" },
      { termo: "requisicao de material", rotulo: "Almoxarifado" },
      { termo: "catalogo CATMAT", rotulo: "Catálogo" },
      { termo: "relatorio de pendencias", rotulo: "Inventário" }
    ];
  }

  labelEl.textContent = label;
  container.innerHTML = "";
  itens.forEach(ex => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quick-tag";
    btn.textContent = ex.rotulo;
    btn.onclick = () => pesquisar(ex.termo);
    container.appendChild(btn);
  });
}

function aoMudarSistema() {
  const selSistema = document.getElementById("selectSistema");
  const selModulo = document.getElementById("selectModulo");
  const inputSearch = document.getElementById("searchInput");
  if (!selSistema || !selModulo) return;

  const sistemaId = selSistema.value;
  selModulo.innerHTML = `<option value="TODOS">Todos os Módulos</option>`;

  // Filtrar módulos que pertencem ao sistema selecionado
  const modulosDisponiveis = (DADOS_CATALOGO.modulos || []).filter(m => {
    if (sistemaId === "TODOS") {
      const sis = MAPA_SISTEMAS.get(m.sistema_id);
      return sis && sis.ativo !== false;
    }
    return m.sistema_id === sistemaId;
  });

  modulosDisponiveis.forEach(mod => {
    selModulo.innerHTML += `<option value="${mod.id}">${mod.nome}</option>`;
  });

  if (inputSearch) {
    if (sistemaId === "TODOS") {
      inputSearch.placeholder = "Buscar em todos os sistemas e módulos institucionais...";
    } else {
      const sis = MAPA_SISTEMAS.get(sistemaId);
      inputSearch.placeholder = `Buscar tutoriais no ${sis ? sis.sigla : sistemaId} (ex: preenchimento de campos, erros frequentes)...`;
    }
  }

  renderizarExemplosRapidos("TODOS", sistemaId);
  executarBusca();
}

function aoMudarModulo() {
  const selSistema = document.getElementById("selectSistema");
  const selModulo = document.getElementById("selectModulo");
  const inputSearch = document.getElementById("searchInput");
  if (!selSistema || !selModulo) return;

  const sistemaId = selSistema.value;
  const moduloId = selModulo.value;

  const mod = MAPA_MODULOS.get(moduloId);
  const moduloNome = mod ? mod.nome : (moduloId === "TODOS" ? "Todos os Módulos" : moduloId);

  if (inputSearch) {
    if (moduloId !== "TODOS") {
      inputSearch.placeholder = `Buscar dúvidas em ${sistemaId} > ${moduloNome}...`;
    } else if (sistemaId !== "TODOS") {
      inputSearch.placeholder = `Buscar tutoriais no ${sistemaId} (todos os módulos)...`;
    } else {
      inputSearch.placeholder = "Buscar em todos os sistemas e módulos institucionais...";
    }
  }

  renderizarExemplosRapidos(moduloNome, sistemaId);
  executarBusca();
}

function calcularScore(tut, termos, queryOriginal) {
  let score = 0;
  const qNorm = normalizar(queryOriginal);
  const titNorm = normalizar(tut.titulo);
  const tagNorm = normalizar((tut.tags || []).join(" "));
  const resNorm = normalizar(tut.resumo || "");
  const camNorm = normalizar(tut.caminho || "");
  const errNorm = normalizar((tut.erros || []).join(" "));
  const codNorm = normalizar(tut.codigo || "");

  if (titNorm.includes(qNorm)) score += 140;
  if (errNorm.includes(qNorm)) score += 110;
  if (tagNorm.includes(qNorm)) score += 90;
  if (codNorm.includes(qNorm)) score += 120;

  termos.forEach(t => {
    if (t.length < 3) return;
    if (codNorm.includes(t)) score += 40;
    if (titNorm.includes(t)) score += 35;
    if (tagNorm.includes(t)) score += 30;
    if (errNorm.includes(t)) score += 35;
    if (resNorm.includes(t)) score += 15;
    if (camNorm.includes(t)) score += 15;
  });

  return score;
}

function criarQueryContexto(codigo, sistema, modulo, termo) {
  const qp = new URLSearchParams();
  qp.set("tut", codigo);
  if (sistema && sistema !== "TODOS") qp.set("sistema", sistema);
  if (modulo && modulo !== "TODOS") qp.set("modulo", modulo);
  if (termo) qp.set("q", termo);
  return qp.toString();
}

function salvarEstadoBusca(sistema, modulo, termo) {
  try {
    sessionStorage.setItem("busca_estado", JSON.stringify({
      sistema: sistema || "SIPAC",
      modulo: modulo || "TODOS",
      q: termo || ""
    }));
  } catch (e) {}
}

function renderizar(resultados, termoBusca, filtroSistema, filtroModuloId, modLabel) {
  const container = document.getElementById("resultsList");
  const countEl = document.getElementById("resultsCount");
  const activeFilterEl = document.getElementById("activeFilter");
  if (!container || !countEl || !activeFilterEl) return;

  const sisLabel = filtroSistema === "TODOS" ? "Todos os Sistemas" : filtroSistema;
  activeFilterEl.innerHTML = `🎯 Escopo Hierárquico: <b>${sisLabel}</b> &rsaquo; <b>${modLabel}</b> ${termoBusca ? `(Buscando por: <i>"${termoBusca}"</i>)` : ''}`;
  
  if (resultados.length === 0) {
    countEl.textContent = "Nenhum resultado encontrado";
    
    if (filtroSistema !== "TODOS" && filtroSistema !== "SIPAC") {
      container.innerHTML = `
        <div class="empty-state">
          <div class="icon">📋</div>
          <h3>Módulo em Planejamento (${filtroSistema} &rsaquo; ${modLabel})</h3>
          <p>Os procedimentos do sistema <b>${filtroSistema}</b> (${modLabel}) estão registrados no planejamento institucional e serão mapeados nas próximas fases do projeto.</p>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="empty-state">
          <div class="icon">🔍</div>
          <h3>Nenhum tutorial encontrado em ${sisLabel} &rsaquo; ${modLabel}</h3>
          <p>Não encontramos procedimentos para <b>"${termoBusca || 'sua seleção'}"</b> neste módulo. Experimente selecionar <b>"Todos os Módulos"</b> ou usar termos mais amplos (ex: <i>"tombamento"</i>, <i>"veículo"</i>, <i>"material"</i>, <i>"relatório"</i>).</p>
        </div>
      `;
    }
    return;
  }

  countEl.textContent = `${resultados.length} tutorial(is) encontrado(s)`;
  
  let html = "";
  resultados.forEach(r => {
    const tut = r.item;
    
    let erroDestaque = "";
    if (termoBusca) {
      const termos = normalizar(termoBusca).split(" ").filter(t => t.length > 2);
      for (const e of tut.erros) {
        if (termos.some(t => normalizar(e).includes(t))) {
          erroDestaque = e;
          break;
        }
      }
    }
    if (!erroDestaque && tut.erros.length > 0) {
      erroDestaque = tut.erros[0];
    }

    html += `
      <div class="card">
        <div class="card-header">
          <div style="display:flex; gap:6px; align-items:center;">
            <span class="system-badge">${tut.sistema}</span>
            <span class="code-badge">${tut.codigo}</span>
          </div>
          <span class="module-badge">${tut.modulo}</span>
        </div>
        <h2 class="card-title">${tut.titulo}</h2>
        
        <div class="system-path">
          <span>📍</span> <span>${tut.caminho}</span>
        </div>

        <p class="card-snippet">
          <b>Visão Geral:</b> ${tut.resumo}
        </p>

        ${erroDestaque ? `
          <div class="solution-box">
            <b>💡 Resolução Rápida de Erro / Dúvida:</b><br>${erroDestaque}
          </div>
        ` : ''}

        <div class="card-footer">
          <span style="color:#78909c; font-family:monospace;">${tut.sistema} • ${tut.codigo}</span>
          <div class="action-links">
            <a class="action-btn btn-manual" style="background:#0d47a1; color:#fff; border-color:#0d47a1;" href="manual.html?${criarQueryContexto(tut.codigo, filtroSistema, filtroModuloId, termoBusca)}">
              📖 Manual (Roteiro Oficial)
            </a>
            <a class="action-btn btn-tela" href="tutorial.html?${criarQueryContexto(tut.codigo, filtroSistema, filtroModuloId, termoBusca)}&modo=tela">
              🖥️ Telas do ${tut.sistema_id || tut.sistema}
            </a>
            ${(tut.sistema_id !== "SUAP" && tut.sistema !== "SUAP") ? `
              <a class="action-btn btn-banco" href="tutorial.html?${criarQueryContexto(tut.codigo, filtroSistema, filtroModuloId, termoBusca)}&modo=banco">
                🗄️ Tabelas do Banco (DER)
              </a>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function executarBusca() {
  const inputSearch = document.getElementById("searchInput");
  const selSistema = document.getElementById("selectSistema");
  const selModulo = document.getElementById("selectModulo");
  if (!inputSearch || !selSistema || !selModulo) return;

  const query = inputSearch.value.trim();
  const filtroSistema = selSistema.value;
  const filtroModuloId = selModulo.value;

  const baseFiltrada = TUTORIAIS_ENRIQUECIDOS.filter(tut => {
    const bateSistema = filtroSistema === "TODOS" || tut.sistema_id === filtroSistema;
    const bateModulo = filtroModuloId === "TODOS" || tut.modulo_id === filtroModuloId;
    return bateSistema && bateModulo;
  });

  const mod = MAPA_MODULOS.get(filtroModuloId);
  const modLabel = mod ? mod.nome : (filtroModuloId === "TODOS" ? "Todos os Módulos" : filtroModuloId);

  salvarEstadoBusca(filtroSistema, filtroModuloId, query);

  if (!query) {
    renderizar(baseFiltrada.map(t => ({ item: t, score: 0 })), "", filtroSistema, filtroModuloId, modLabel);
    return;
  }

  const termos = normalizar(query).split(" ").filter(t => t.length > 0);
  
  const pontuados = baseFiltrada.map(tut => {
    return {
      item: tut,
      score: calcularScore(tut, termos, query)
    };
  })
  .filter(r => r.score > 0)
  .sort((a, b) => b.score - a.score);

  renderizar(pontuados, query, filtroSistema, filtroModuloId, modLabel);
}

function pesquisar(texto) {
  const input = document.getElementById("searchInput");
  if (input) {
    input.value = texto;
    executarBusca();
  }
}

// Inicialização segura quando o DOM e os scripts estiverem prontos
async function inicializarApp() {
  const catalogo = await obterCatalogo();
  processarCatalogo(catalogo);
  popularFiltros();

  const inputSearch = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearBtn");
  const selSistema = document.getElementById("selectSistema");
  const selModulo = document.getElementById("selectModulo");

  if (inputSearch) {
    inputSearch.addEventListener("input", executarBusca);
  }
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      if (inputSearch) {
        inputSearch.value = "";
        executarBusca();
        inputSearch.focus();
      }
    });
  }

  // Verificar se há parâmetros de retorno na URL (?sistema=...&modulo=...&q=...)
  const urlParams = new URLSearchParams(window.location.search);
  let paramSis = urlParams.get("sistema");
  let paramMod = urlParams.get("modulo");
  let paramQ = urlParams.get("q") || urlParams.get("busca");

  // Se não houver na URL, tentar recuperar a última busca salva no sessionStorage
  if (!paramSis && !paramMod && paramQ === null) {
    try {
      const salvo = JSON.parse(sessionStorage.getItem("busca_estado") || "{}");
      if (salvo.sistema) paramSis = salvo.sistema;
      if (salvo.modulo) paramMod = salvo.modulo;
      if (salvo.q !== undefined && salvo.q !== null) paramQ = salvo.q;
    } catch (e) {}
  }

  let restaurouEstado = false;

  // Restaurar Sistema
  if (paramSis && LISTA_SISTEMAS_ATIVOS.some(s => s.id === paramSis)) {
    if (selSistema) {
      selSistema.value = paramSis;
      aoMudarSistema();
      restaurouEstado = true;
    }
  }

  // Restaurar Módulo
  if (paramMod && selModulo) {
    const optExiste = Array.from(selModulo.options).some(o => o.value === paramMod);
    if (optExiste) {
      selModulo.value = paramMod;
      aoMudarModulo();
      restaurouEstado = true;
    }
  }

  // Restaurar Termo de Busca
  if (paramQ !== null && paramQ !== undefined) {
    if (inputSearch) {
      inputSearch.value = paramQ;
      executarBusca();
      restaurouEstado = true;
    }
  }

  // Se nenhum estado prévio existia, carrega a busca padrão pedagógica
  if (!restaurouEstado) {
    pesquisar("comissao de inventario");
  }
}

if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", inicializarApp);
} else {
  inicializarApp();
}

