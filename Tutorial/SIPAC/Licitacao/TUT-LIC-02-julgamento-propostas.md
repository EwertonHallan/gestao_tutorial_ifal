# Licitação — Cadastro e Julgamento de Propostas

## 1. Identificação da Rotina
- **Código:** `TUT-LIC-02`
- **Módulo SIPAC:** Licitação
- **Menu de Acesso:** `SIPAC → Módulos → Licitação → Julgamento de Propostas → Cadastrar / Julgar Propostas`
- **Perfil Exigido:** Pregoeiro / Agente de Contratação / Membro da Equipe de Apoio
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os pregoeiros, agentes de contratação e membros da comissão de licitação do Instituto Federal de Alagoas (IFAL) no registro do resultado da sessão pública do certame, abrangendo:
1. **Lançamento das Propostas Finais dos Licitantes:** Registro dos valores vencedores obtidos na disputa no Compras.gov.br;
2. **Habilitação Jurídica, Fiscal e Técnica:** Validação documental dos fornecedores vencedores (SICAF, certidões e atestados de capacidade técnica);
3. **Adjudicação e Homologação:** Envio do processo instruído com o Relatório Final do Pregoeiro para homologação do Reitor ou autoridade delegada.

> [!IMPORTANT]
> A conclusão do julgamento e homologação da licitação no SIPAC é o gatilho que permite a criação automática da Ata de Registro de Preços (`TUT-ARP-01`) ou a lavratura do Contrato Administrativo (`TUT-CON-01`).

---

## 3. Pré-requisitos
1. Licitação formalizada e com sessão pública encerrada no Compras.gov.br (`TUT-LIC-01`).
2. Ata da Sessão Pública assinada pelo pregoeiro e equipe de apoio com indicação das propostas vencedoras e eventuais desclassificações.
3. Propostas comerciais finais e documentos de habilitação técnica conferidos e aprovados.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Sessão do Compras.gov.br Concluída]) --> B[Acessar: Licitação > Julgamento de Propostas]
    B --> C[Localizar a Licitação pelo Número ex: Pregão 90014/2026]
    C --> D[Selecionar Item ou Lote e Inserir Empresa Vencedora]
    D --> E[Digitar CNPJ, Marca/Modelo Homologado e Preço Unitário Final]
    E --> F[Verificar Habilitação no SICAF e Atestados Técnicos]
    F --> G[Registrar Adjudicação do Objeto pelo Pregoeiro]
    G --> H[Emitir Relatório Conclusivo e Parecer Final da Licitação]
    H --> I[Encaminhar para Homologação do Ordenador de Despesas]
    I --> J([Fim: Licitação Homologada Pronta para Contrato ou Ata])
```

---

## 5. Caminhos no Sistema
- **Julgar Propostas:** `SIPAC → Módulos → Licitação → Julgamento de Propostas → Cadastrar / Julgar Propostas`
- **Adjudicar / Homologar:** `SIPAC → Módulos → Licitação → Processos Licitatórios → Homologar Licitação`
- **Relatório da Sessão:** `SIPAC → Módulos → Licitação → Relatórios → Ata e Mapa Comparativo de Preços`

---

## 6. Passo a Passo Detalhado

### Passo 1: Localização do Certame e Abertura do Mapa
1. Acesse o menu de julgamento de propostas.
2. Busque pela licitação (ex: `PREGÃO ELETRÔNICO Nº 90014/2026`).
3. O sistema exibirá o mapa de itens com os valores máximos estimados pelo edital.

### Passo 2: Lançamento da Empresa Vencedora por Item/Lote
1. Selecione o item pretendido e clique em **Registrar Proposta Vencedora**.
2. Preencha os dados da proposta homologada:
   - **Fornecedor Vencedor:** Digite o CNPJ ou razão social da empresa arrematante (ex: `12.345.678/0001-90 — ALAGOAS CLIMATIZAÇÃO E COMÉRCIO LTDA`).
   - **Marca e Modelo:** Ex: `SPLIT INVERTER ELGIN ECO PLUS II`.
   - **Preço Unitário Homologado (R$):** Valor obtido após a fase de lances e negociação (ex: `R$ 3.250,00`).
   - **Economia Gerada:** O sistema calcula a porcentagem de desconto alcançada em relação ao preço máximo editalício (ex: `- 15,58%`).
3. Repita o procedimento para todos os itens do pregão.

### Passo 3: Adjudicação, Parecer e Homologação
1. Clique em **Adjudicar Itens**. O pregoeiro declara os itens formalmente adjudicados aos vencedores.
2. Anexe o arquivo da **Ata da Sessão Pública do Compras.gov.br** e o **Termo de Julgamento**.
3. Redija o despacho conclusivo: *"Submeto o certame devidamente adjudicado à deliberação superior para fins de homologação do resultado"*.
4. Clique em **Enviar para Homologação**.
5. O dirigente máximo do IFAL (ou Pró-Reitor de Administração) acessa o sistema e clica em **Homologar Certame**, liberando os itens para contratação.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `licitacao`)
```mermaid
erDiagram
    ITEM_LICITACAO ||--o| PROPOSTA_VENCEDORA : "adjudicada a"
    PROPOSTA_VENCEDORA }|--|| FORNECEDOR : "pertence a"
    LICITACAO ||--o| HOMOLOGACAO_LICITACAO : "recebe"

    PROPOSTA_VENCEDORA {
        int id_proposta PK
        int id_item_licitacao FK
        int id_fornecedor FK
        varchar marca_ofertada
        varchar modelo_ofertado
        numeric valor_unitario_final "3250.00"
        numeric valor_total_item "455000.00"
        int status_proposta "1-Classificada, 2-Adjudicada, 3-Homologada"
    }

    HOMOLOGACAO_LICITACAO {
        int id_homologacao PK
        int id_licitacao FK
        int id_autoridade_homologadora FK
        timestamp data_homologacao
        text despacho_homologacao
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: A primeira colocada foi inabilitada na conferência de documentos técnicos. Como convocar a segunda colocada no SIPAC?**  
> **R:** No menu de julgamento do item, clique em **Inabilitar / Desclassificar Proposta**, informe o motivo fundamentado constante da ata e proceda com o registro da convocação da empresa subsequente na ordem de classificação.

> [!NOTE]
> **P: O que acontece com os itens em que nenhuma empresa apresentou proposta ou todas foram desclassificadas?**  
> **R:** O pregoeiro deve declarar o item com status **Deserto** (sem participantes) ou **Fracassado** (todas as propostas desclassificadas/inabilitadas). Esses itens não avançarão para homologação e poderão ser reabertos em novo edital simplificado.

