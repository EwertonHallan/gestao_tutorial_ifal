# Compras — Consolidação do Plano de Compras e Agrupamento de Demandas

## 1. Identificação da Rotina
- **Código:** `TUT-CMP-02`
- **Módulo SIPAC:** Compras de Materiais
- **Menu de Acesso:** `SIPAC → Módulos → Compras → Plano de Compras → Consolidar Requisições de Compras`
- **Perfil Exigido:** Gestor do Setor de Compras / Coordenador de Aquisições / Agente de Contratação
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Capacitar a equipe da Coordenadoria de Compras da Pró-Reitoria de Administração (PROAD/IFAL) no agrupamento e consolidação das requisições de compras avulsas enviadas pelos diversos campi e pró-reitorias, permitindo:
1. **Ganho de Escala Econômica:** Agrupar itens homogêneos de múltiplos campi em um único certame licitatório ou registro de preços;
2. **Elaboração do Termo de Referência Consolidado:** Gerar a matriz unificada de quantitativos e estimativas financeiras;
3. **Conversão da Demanda em Processo Licitatório:** Transformar as requisições aprovadas em processo de compra formal autuado no Protocolo.

> [!IMPORTANT]
> A consolidação impede o fracionamento indevido de despesa, prática expressamente vedada pela Lei nº 14.133/2021 e reiteradamente fiscalizada pelos órgãos de controle federal (CGU e TCU).

---

## 3. Pré-requisitos
1. Requisições de compras de materiais ou serviços devidamente autorizadas pelas respectivas chefias de unidade (`TUT-CMP-01`).
2. Perfil de acesso de **Gestor de Compras** habilitado pela PROAD.
3. Definição do cronograma do calendário de compras da instituição (período de abertura e fechamento de janelas de pedidos).

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Requisições Autorizadas pelos Campi]) --> B[Acessar: Compras > Plano de Compras > Consolidar]
    B --> C[Filtrar Requisições por Grupo de Material ex: Ar Condicionado, TI, Papelaria]
    C --> D[Selecionar Requisições Aprovadas no Período]
    D --> E[Visualizar Matriz Consolidada: Itens x Quantidades Totais x Campi]
    E --> F[Aplicar Ajustes Técnicos ou Padronizações se Necessário]
    F --> G[Definir Modalidade Prevista: Pregão SRP ou Dispensa Eletrônica]
    G --> H[Gerar Processo de Compra e Encaminhar para Coordenadoria de Licitação]
    H --> I([Fim: Demanda Consolidada Pronta para Instrução do Edital])
```

---

## 5. Caminhos no Sistema
- **Consolidar Requisições:** `SIPAC → Módulos → Compras → Plano de Compras → Consolidar Requisições de Compras`
- **Consultar Grupos de Compras:** `SIPAC → Módulos → Compras → Plano de Compras → Consultar Consolidações`
- **Relatório do Plano de Contratações (PCA):** `SIPAC → Módulos → Compras → Relatórios → Demonstrativo do PCA`

---

## 6. Passo a Passo Detalhado

### Passo 1: Filtro e Seleção das Requisições
1. Acesse o menu de consolidação.
2. Selecione os filtros de agrupamento:
   - **Ano de Execução:** `2026`.
   - **Grupo de Material / Objeto:** Selecione a categoria (ex: `EQUIPAMENTOS DE CLIMATIZAÇÃO`, `MOBILIÁRIO ESCOLAR`, `MATERIAL DIDÁTICO`).
   - **Situação da Requisição:** `AUTORIZADA PELA CHEFIA`.
3. Clique em **Buscar Requisições**. O sistema listará todos os pedidos pendentes de consolidação de todos os campi do IFAL.

### Passo 2: Seleção e Matriz Consolidada
1. Marque as caixas de seleção correspondentes às requisições que participarão deste certame.
2. Clique em **Avançar para Consolidação**.
3. O sistema calcula a soma automática dos quantitativos por item, detalhando a cota destinada a cada campus na aba de rateio.
4. Confira o valor total estimado da contratação global (ex: `R$ 485.000,00`).

### Passo 3: Geração do Processo de Compra
1. Informe o **Título do Processo de Compra** (ex: *"Aquisição centralizada de aparelhos de ar-condicionado para atendimento às unidades do IFAL - Exercício 2026"*).
2. Selecione a **Modalidade de Contratação Prevista:** `PREGÃO ELETRÔNICO (SISTEMA DE REGISTRO DE PREÇOS)` ou `DISPENSA DE LICITAÇÃO POR VALOR`.
3. Clique em **Finalizar Consolidação**.
4. As requisições individuais mudam de status para `CONSOLIDADA`, e o sistema gera o número do **Processo de Compra Consolidado** (ex: `PROC-CMP-2026/00028`), que segue automaticamente para a Coordenadoria de Licitação (`TUT-LIC-01`).

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `compras`)
```mermaid
erDiagram
    CONSOLIDACAO_COMPRAS ||--|{ REQUISICAO_COMPRA : "agrupa"
    CONSOLIDACAO_COMPRAS ||--|{ ITEM_CONSOLIDADO : "soma"
    ITEM_CONSOLIDADO }|--|| MATERIAL_CATALOGO : "identifica"

    CONSOLIDACAO_COMPRAS {
        int id_consolidacao PK
        int numero_consolidacao UK "CONSOL-2026/00028"
        int ano_exercicio "2026"
        int id_grupo_material FK
        numeric valor_total_estimado "485000.00"
        timestamp data_consolidacao
        int id_gestor_compras FK
        int status "1-Consolidado, 2-Em Licitacao, 3-Concluido"
    }

    ITEM_CONSOLIDADO {
        int id_item_consolidado PK
        int id_consolidacao FK
        int id_material FK
        numeric quantidade_total "140.00"
        numeric valor_estimado_unitario
        numeric valor_total_item
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: Um campus solicitou a exclusão de um item após a consolidação ter sido gerada. É possível reverter?**  
> **R:** Enquanto o processo de compra estiver no setor de compras e ainda não tiver sido autuado como edital de licitação, o gestor de compras pode acessar `Compras → Plano de Compras → Alterar Consolidação`, desmarcar a requisição desejada e recalcular a matriz. A requisição desvinculada retorna ao status de `Autorizada`.

> [!NOTE]
> **P: Como garantir que itens de custeio e itens de capital não se misturem na mesma consolidação?**  
> **R:** O SIPAC possui filtro de validação nativa que alerta se houver tentativa de agrupar materiais de consumo (natureza 33.90.30) e equipamentos permanentes (natureza 44.90.52) no mesmo grupo de compra, exigindo lotes ou processos segregados para facilitar a liquidação financeira.

