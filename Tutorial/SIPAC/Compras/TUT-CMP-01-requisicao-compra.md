# Compras — Cadastro de Requisição de Compra e DFD

## 1. Identificação da Rotina
- **Código:** `TUT-CMP-01`
- **Módulo SIPAC:** Compras de Materiais
- **Menu de Acesso:** `SIPAC → Portal Administrativo → Requisições → Compra → Cadastrar Requisição`
- **Perfil Exigido:** Servidor Geral / Requisitante Setorial / Chefe de Unidade
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores dos setores acadêmicos e administrativos do Instituto Federal de Alagoas (IFAL) no cadastramento da **Requisição de Compra**, incorporando as diretrizes da Lei nº 14.133/2021 (Nova Lei de Licitações) relativas à formalização do **Documento de Formalização de Demanda (DFD)**, indicação de itens padronizados do Catálogo (CATMAT/CATSER), estimativa preliminar de quantitativos e justificativa da contratação.

> [!IMPORTANT]
> Uma requisição de compra não gera a aquisição direta do bem pelo setor requisitante. Ela constitui o ato inaugural de planejamento que integrará o Plano de Contratações Anual (PCA) ou a instrução de um certame licitatório / dispensa de licitação centralizado pela Pró-Reitoria de Administração (PROAD).

---

## 3. Pré-requisitos
1. Servidor autenticado no SIPAC com vínculo ativo e autorização da chefia imediata da unidade.
2. Itens pretendidos previamente ativos no **Catálogo de Materiais do IFAL** (`TUT-CAT-01`).
3. Justificativa da necessidade pública detalhada demonstrando o alinhamento com o Plano de Desenvolvimento Institucional (PDI).
4. Estimativa técnica preliminar de quantitativos para suprir a demanda por 12 meses.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Demanda do Setor]) --> B[Acessar: Portal Administrativo > Requisições > Compra > Cadastrar]
    B --> C[Etapa 1: Dados Gerais da Demanda e Justificativa de Aquisição]
    C --> D[Etapa 2: Pesquisa e Inclusão de Itens do Catálogo CATMAT/CATSER]
    D --> E[Informar Quantidade Solicitada e Valor Unitário Estimado]
    E --> F[Etapa 3: Definição da Unidade de Entrega / Campus Favorecido]
    F --> G[Revisar Lista de Itens da Requisição]
    G --> H[Enviar Requisição para Autorização da Chefia da Unidade]
    H --> I([Fim: Requisição Encaminhada para Consolidação na PROAD])
```

---

## 5. Caminhos no Sistema
- **Cadastrar Requisição:** `SIPAC → Portal Administrativo → Requisições → Compra → Cadastrar Requisição`
- **Acompanhar Minhas Requisições:** `SIPAC → Portal Administrativo → Requisições → Minhas Requisições → Consultar`
- **Autorizar Requisição (Chefia):** `SIPAC → Portal Administrativo → Chefia → Autorizações → Autorizar Requisições de Compra`

---

## 6. Passo a Passo Detalhado

### Passo 1: Dados Gerais e Justificativa da Demanda
1. Acesse o menu de cadastro de requisição de compra.
2. Preencha os metadados do pedido:
   - **Unidade Requisitante:** Selecione a sua unidade ou departamento.
   - **Tipo da Requisição:** `COMPRA DIRETA`, `INCLUSÃO NO PLANO ANUAL DE CONTRATAÇÕES (PCA)` ou `LICITAÇÃO / REGISTRO DE PREÇOS`.
   - **Justificativa da Contratação (DFD):** Descreva fundamentadamente a necessidade institucional (ex: *"Aquisição de condicionadores de ar tipo split inverter 18.000 BTUs para equipar 6 salas de aula do Bloco Pedagógico B do Campus Murici, garantindo conforto térmico aos discentes e docentes"*).

### Passo 2: Seleção e Inclusão de Itens
1. Utilize o campo de busca para pesquisar itens no catálogo do IFAL por código ou nome do material.
2. Selecione o item correto conforme a especificação técnica pretendida.
3. Informe os parâmetros do item:
   - **Quantidade Solicitada:** Digite o número de unidades (ex: `12`).
   - **Unidade de Medida:** Padrão do catálogo (ex: `UNIDADE`, `KIT`, `METRO`).
   - **Valor Estimado Unitário (R$):** Valor obtido em pesquisa preliminar de mercado (ex: `R$ 3.850,00`).
4. Clique em **Inserir Item**.
5. Repita a operação para adicionar todos os itens pertinentes à mesma linha de suprimento.

### Passo 3: Local de Entrega e Envio
1. Indique a **Unidade de Entrega Física** (ex: `ALMOXARIFADO DO CAMPUS MURICI`).
2. Indique a **Previsão de Necessidade (Mês/Ano de Entrega)**.
3. Clique em **Gravar e Enviar para Autorização**.
4. O sistema gera o comprovante com o **Número da Requisição de Compra** (ex: `REQ-CMP-2026/00148`), aguardando o deferimento da chefia imediata no Portal Administrativo.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `compras`)
```mermaid
erDiagram
    REQUISICAO_COMPRA ||--|{ ITEM_REQUISICAO_COMPRA : "contem"
    ITEM_REQUISICAO_COMPRA }|--|| MATERIAL_CATALOGO : "especifica"
    REQUISICAO_COMPRA }|--|| UNIDADE : "pertence a"

    REQUISICAO_COMPRA {
        int id_requisicao_compra PK
        int numero_requisicao UK "REQ 2026/00148"
        int ano_exercicio "2026"
        int id_unidade_requisitante FK
        text justificativa_demanda
        int id_tipo_requisicao
        timestamp data_cadastro
        int status_requisicao "1-Cadastrada, 2-Autorizada, 3-Consolidada"
    }

    ITEM_REQUISICAO_COMPRA {
        int id_item_requisicao PK
        int id_requisicao_compra FK
        int id_material FK
        numeric quantidade_solicitada "12.00"
        numeric valor_estimado_unitario "3850.00"
        numeric valor_total_item "46200.00"
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: O material pretendido não aparece na lista de busca da requisição. O que fazer?**  
> **R:** Se o item não for encontrado, ele não está cadastrado ou está inativo no catálogo institucional. Acesse o módulo de Catálogo de Materiais (`TUT-CAT-01`) e solicite à equipe central do Catálogo a inclusão do código CATMAT/CATSER do Compras.gov.br antes de abrir a requisição de compra.

> [!NOTE]
> **P: A chefia pode alterar quantitativos da requisição antes de autorizar?**  
> **R:** Sim. No momento da autorização pelo Portal Administrativo, o dirigente do setor pode reajustar quantitativos para compatibilizá-los com o orçamento setorial ou devolver a requisição com ressalvas para correção do requisitante.

