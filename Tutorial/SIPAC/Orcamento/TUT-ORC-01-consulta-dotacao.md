# Orçamento — Consulta de Dotação e Execução Orçamentária

## 1. Identificação da Rotina
- **Código:** `TUT-ORC-01`
- **Módulo SIPAC:** Orçamento
- **Menu de Acesso:** `SIPAC → Portal Administrativo → Consultas → Orçamento → Saldo por Unidade` (ou `Módulos → Orçamento → Consultas / Relatórios`)
- **Perfil Exigido:** Gestor de Unidade / Ordenador de Despesa / Servidor Geral
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Capacitar gestores de centros de custos, diretores de campus, pró-reitores e servidores do Instituto Federal de Alagoas (IFAL) no acompanhamento tempestivo da execução orçamentária de sua unidade de exercício, permitindo consultar:
1. **Dotação Inicial e Atualizada:** Créditos autorizados na Lei Orçamentária Anual (LOA) e créditos adicionais;
2. **Saldos Disponíveis para Empenho:** Limites orçamentários livres para novas requisições de compras, diárias ou contratações;
3. **Valores Pré-Empenhados, Empenhados, Liquidados e Pagos:** Rastreamento completo da cadeia da despesa pública.

> [!IMPORTANT]
> Nenhuma requisição de material, contratação de serviço ou diária no SIPAC pode avançar para autorização sem a existência de saldo orçamentário positivo na Célula Orçamentária vinculada (PTRES e Natureza de Despesa).

---

## 3. Pré-requisitos
1. Servidor com perfil de acesso com permissão de consulta orçamentária na unidade.
2. Exercício financeiro correspondente (ano corrente).
3. Conhecimento prévio da Unidade Orçamentária ou Código do Centro de Custo do setor/campus.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: SIPAC > Portal Administrativo > Orçamento]) --> B[Selecionar: Saldo por Unidade ou Extrato Orçamentário]
    B --> C[Informar Exercício Financeiro ex: 2026 e Unidade]
    C --> D[Filtrar por Fonte de Recursos, PTRES ou Elemento de Despesa]
    D --> E[Visualizar Demonstrativo Analítico / Gráfico de Despesas]
    E --> F{Identificar Saldo Disponível}
    F -- Saldo Positivo Suficiente --> G[Instruir Requisições de Compra ou Diárias]
    F -- Saldo Insuficiente / Zerado --> H[Solicitar Remanejamento de Crédito à PROAD/DPO]
    G --> I([Fim: Execução Orçamentária Monitorada])
    H --> I
```

---

## 5. Caminhos no Sistema
- **Via Portal Administrativo:** `SIPAC → Portal Administrativo → Consultas → Orçamento → Saldo por Unidade`
- **Via Módulo de Orçamento:** `SIPAC → Módulos → Orçamento → Consultas / Relatórios → Saldo Resumido por Unidade`
- **Extrato Mensal:** `SIPAC → Portal Administrativo → Consultas → Orçamento → Movimentação Orçamentária da Unidade`

---

## 6. Passo a Passo Detalhado

### Passo 1: Definição dos Parâmetros de Pesquisa
1. Acesse o caminho indicado no menu.
2. Preencha os filtros de consulta:
   - **Exercício Orçamentário:** Selecione o ano financeiro corrente (ex: `2026`).
   - **Unidade de Exercício:** O sistema preenche automaticamente com a unidade do usuário logado (ex: `11.01.24 - CAMPUS ARAPIRACA - DIRETORIA GERAL`), podendo ser alterada por gestores centrais da PROAD.
   - **Fonte de Recursos:** Filtre por fonte específica (ex: `1000 - RECURSOS ORDINÁRIOS DO TESOURO`, `1050 - RECURSOS PRÓPRIOS / CONVÊNIOS`) ou deixe em branco para visão consolidada.
   - **Esfera / Grupo de Despesa:** `3.3.90.30 - Material de Consumo`, `3.3.90.39 - Outros Serviços de Terceiros PJ`, `4.4.90.52 - Equipamentos e Material Permanente`.
3. Clique em **Consultar Saldos**.

### Passo 2: Análise da Matriz Orçamentária
O sistema exibirá a tabela analítica contendo as seguintes colunas essenciais:
- **Dotação Autorizada (R$):** Valor total distribuído pelo plano anual da Reitoria para a unidade.
- **Provisão Recebida / Concedida:** Créditos recebidos via remanejamento ou descentralização interna.
- **Pré-Empenhado (R$):** Recursos retidos temporariamente por requisições de compras ou diárias em tramitação que aguardam autorização final.
- **Empenhado (R$):** Valor oficial comprometido com Notas de Empenho emitidas no SIAFI.
- **Liquidado a Pagar (R$):** Serviços atestados ou materiais entregues no almoxarifado já conferidos aguardando repasse financeiro.
- **Saldo Disponível (R$):** Valor líquido livre que a unidade ainda pode gastar.

### Passo 3: Exportação e Acompanhamento
- Clique no ícone de lupa ao lado de qualquer célula para ver o **Extrato Detalhado de Lançamentos** (detalhando requisição por requisição).
- Para anexar aos relatórios de gestão do campus ou conselho superior, clique em **Exportar Planilha (XLS)** ou **Imprimir Demonstrativo (PDF)**.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `orcamento`)
```mermaid
erDiagram
    UNIDADE ||--|{ DOTACAO_ORCAMENTARIA : "possui"
    DOTACAO_ORCAMENTARIA ||--|{ LANCAMENTO_ORCAMENTARIO : "movimenta"
    LANCAMENTO_ORCAMENTARIO }|--|| NATUREZA_DESPESA : "classifica"

    DOTACAO_ORCAMENTARIA {
        int id_dotacao PK
        int ano_exercicio "2026"
        int id_unidade FK
        int ptres "Programa de Trabalho Resumido"
        int fonte_recursos "1000"
        int id_natureza_despesa FK
        numeric valor_autorizado "1500000.00"
        numeric valor_pre_empenhado
        numeric valor_empenhado
        numeric valor_liquidado
        numeric valor_pago
    }

    LANCAMENTO_ORCAMENTARIO {
        int id_lancamento PK
        int id_dotacao FK
        int tipo_operacao "1-Credito, 2-Pre-Empenho, 3-Estorno"
        numeric valor
        timestamp data_lancamento
        varchar numero_documento "NE ou Req"
        text justificativa
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: O sistema bloqueou a criação de uma requisição de material informando 'Saldo Orçamentário Insuficiente'. O que ocorreu?**  
> **R:** O somatório das requisições já cadastradas (pré-empenhos) mais os empenhos emitidos atingiu o teto da dotação da sua unidade no elemento de despesa solicitado. Para prosseguir, a chefia deve cancelar requisições ociosas ou solicitar remanejamento de crédito à Diretoria de Planejamento e Orçamento (DPO).

> [!NOTE]
> **P: Por que o saldo do SIPAC pode apresentar pequena divergência momentânea em relação ao SIAFI Web?**  
> **R:** O SIPAC computa os pré-empenhos e requisições internas em tempo real, enquanto o SIAFI registra apenas os empenhos que já foram transmitidos e confirmados pelo Serpro. A conciliação contábil entre SIPAC e SIAFI ocorre por rotinas de integração eletrônica periódicas.

