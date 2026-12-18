# Licitação — Formalização de Processo Licitatório e Edital

## 1. Identificação da Rotina
- **Código:** `TUT-LIC-01`
- **Módulo SIPAC:** Licitação
- **Menu de Acesso:** `SIPAC → Módulos → Licitação → Processos Licitatórios → Cadastrar Processo Licitatório`
- **Perfil Exigido:** Agente de Contratação / Coordenador de Licitações / Pregoeiro
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os agentes de contratação, pregoeiros e a equipe de licitações do Instituto Federal de Alagoas (IFAL) na autuação e formalização do processo licitatório no SIPAC, cobrindo:
1. **Vinculação do Processo de Compra Consolidado:** Importação dos lotes e itens gerados em `TUT-CMP-02`;
2. **Definição da Modalidade e Critério de Julgamento:** Pregão Eletrônico, Concorrência ou Dispensa com critério de Menor Preço ou Maior Desconto, segundo a Lei nº 14.133/2021;
3. **Publicação do Edital e Minuta do Contrato:** Registro dos prazos legais de publicidade oficial no Portal Nacional de Contratações Públicas (PNCP) e Diário Oficial da União (DOU).

> [!IMPORTANT]
> O cadastramento do processo licitatório no SIPAC é integrado à geração do NUP no Protocolo e ampara a publicação oficial no Compras.gov.br e no PNCP.

---

## 3. Pré-requisitos
1. Processo de compra consolidado ou requisições aprovadas pela Pró-Reitoria de Administração (`TUT-CMP-02`).
2. Termo de Referência (TR) e Estudo Técnico Preliminar (ETP) aprovados pela autoridade competente.
3. Parecer Jurídico da Procuradoria Federal junto ao IFAL aprovando a minuta do edital e anexos.
4. Designação formal da comissão de contratação ou pregoeiro por portaria do Reitor.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Processo de Compra e TR Aprovados]) --> B[Acessar: Licitação > Processos Licitatórios > Cadastrar]
    B --> C[Importar Processo de Compra Consolidado]
    C --> D[Selecionar Modalidade: Pregão Eletrônico, Concorrência ou Dispensa]
    D --> E[Definir Critério de Julgamento: Menor Preço por Item ou Lote Global]
    E --> F[Informar Número da Licitação ex: Pregão Eletrônico 90014/2026]
    F --> G[Anexar Edital, Parecer da AGU e Portaria do Agente de Contratação]
    G --> H[Registrar Prazos: Abertura da Sessão Pública e Impugnações]
    H --> I[Confirmar Abertura: Licitação Pronta para Sessão de Lances]
    I --> J([Fim: Processo Disponível para Julgamento de Propostas])
```

---

## 5. Caminhos no Sistema
- **Cadastrar Licitação:** `SIPAC → Módulos → Licitação → Processos Licitatórios → Cadastrar Processo Licitatório`
- **Consultar / Alterar Licitação:** `SIPAC → Módulos → Licitação → Processos Licitatórios → Listar / Alterar`
- **Publicação e Imprensa:** `SIPAC → Módulos → Licitação → Publicações → Gerar Extrato para DOU e PNCP`

---

## 6. Passo a Passo Detalhado

### Passo 1: Vinculação e Dados Gerais do Certame
1. Acesse o menu de cadastro de processo licitatório.
2. Selecione o **Processo de Compra** de origem. O sistema carrega automaticamente os itens, quantidades e valores de referência.
3. Preencha os campos regulamentares:
   - **Modalidade da Licitação:** Selecione `PREGÃO ELETRÔNICO`, `CONCORRÊNCIA ELETRÔNICA` ou `DISPENSA ELETRÔNICA (LEI 14.133/2021)`.
   - **Forma do Certame:** `SISTEMA DE REGISTRO DE PREÇOS (SRP)` ou `CONTRATAÇÃO DIRETA / CONVENCIONAL`.
   - **Número do Edital / UASG:** Ex: `PREGÃO ELETRÔNICO Nº 90014/2026 — UASG 158148 (IFAL)`.
   - **Critério de Julgamento:** `MENOR PREÇO POR ITEM` ou `MENOR PREÇO POR GRUPO / LOTE`.
   - **Modo de Disputa:** `ABERTO` ou `ABERTO E FECHADO`.

### Passo 2: Configuração dos Lotes e Participação ME/EPP
1. Revise os itens importados da compra.
2. Defina o tratamento diferenciado conforme a Lei Complementar nº 123/2006:
   - **Cota Reservada:** Marque `COTA DE ATÉ 25% EXCLUSIVA PARA ME/EPP` para itens divisíveis.
   - **Itens Exclusivos:** Itens com valor estimado de até R$ 80.000,00 com participação restrita a micro e pequenas empresas.
3. Confira a planilha de formação de preços referenciais calculada pela média ou mediana das cotações.

### Passo 3: Cronograma, Publicação e Conclusão
1. Informe a **Data e Hora de Abertura da Sessão Pública** (ex: `25/11/2026 às 09:00h`).
2. Anexe os documentos oficiais obrigatórios:
   - Arquivo do Edital consolidado (PDF);
   - Parecer Jurídico da Procuradoria Federal (AGU);
   - Portaria de designação do Agente de Contratação / Pregoeiro.
3. Clique em **Confirmar e Formalizar Licitação**.
4. O processo licitatório é gravado no SIPAC e fica apto para a etapa de disputa e julgamento (`TUT-LIC-02`).

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `licitacao`)
```mermaid
erDiagram
    LICITACAO ||--|{ LOTE_LICITACAO : "composta por"
    LOTE_LICITACAO ||--|{ ITEM_LICITACAO : "possui"
    LICITACAO }|--|| PROCESSO_COMPRA : "origina de"

    LICITACAO {
        int id_licitacao PK
        int numero_licitacao "90014"
        int ano "2026"
        int id_modalidade FK
        int id_forma_contratacao "SRP ou Tradicional"
        int id_pregoeiro_agente FK
        numeric valor_total_estimado
        timestamp data_abertura_sessao
        int status_licitacao "1-Cadastrada, 2-Publicada, 3-Julgada, 4-Homologada"
    }

    LOTE_LICITACAO {
        int id_lote PK
        int id_licitacao FK
        int numero_lote "1"
        varchar descricao_lote "Equipamentos de Climatizacao"
        int criterio_julgamento "Menor Preco"
        boolean exclusivo_me_epp
    }

    ITEM_LICITACAO {
        int id_item_licitacao PK
        int id_lote FK
        int id_material FK
        numeric quantidade
        numeric valor_unitario_maximo
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: O edital sofreu alteração com acolhimento de impugnação de licitante. Como atualizar no SIPAC?**  
> **R:** Acesse `Licitação → Processos Licitatórios → Alterar Licitação`. Caso a modificação afete a formulação de propostas, altere a data da sessão pública reabrindo o prazo legal mínimo do edital nos termos da Lei nº 14.133/2021.

> [!NOTE]
> **P: Como integrar a numeração da licitação do SIPAC com o Compras.gov.br?**  
> **R:** Ao cadastrar o número do pregão no SIPAC, utilize exatamente o mesmo sequencial numérico registrado no módulo Divulgação de Compras do Governo Federal (ex: 90014/2026), facilitando o espelhamento do julgamento das propostas.

