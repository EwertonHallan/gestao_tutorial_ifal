# Registro de Preços — Controle de Saldos e Empenhos de Ata

## 1. Identificação da Rotina
- **Código:** `TUT-ARP-02`
- **Módulo SIPAC:** Registro de Preço
- **Menu de Acesso:** `SIPAC → Módulos → Registro de Preços → Gestão de Atas → Controlar Saldos / Gerar Pedido de Empenho`
- **Perfil Exigido:** Gestor da Ata de Registro de Preços / Setor de Compras / Fiscal de Contrato
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os gestores e fiscais de Atas de Registro de Preços do Instituto Federal de Alagoas (IFAL) no monitoramento rigoroso dos quantitativos registrados, contemplando:
1. **Controle de Saldos Físicos e Financeiros:** Acompanhamento do saldo remanescente disponível de cada item registrado (seja ata própria do IFAL ou ata aderida via carona);
2. **Rateio entre Unidades Participantes (Campi do IFAL):** Garantia de que cada campus consuma exclusivamente a cota que lhe foi designada no plano de compras;
3. **Emissão de Pedidos de Fornecimento / Autorizações de Compra:** Disparo para emissão da Nota de Empenho sem risco de sobreconsumo ou esgotamento indevido.

> [!IMPORTANT]
> A emissão de ordens de fornecimento ou empenhos que superem o quantitativo homologado na Ata de Registro de Preços é estritamente proibida por lei, acarretando nulidade do ato e responsabilização administrativa do gestor.

---

## 3. Pré-requisitos
1. Ata de Registro de Preços devidamente homologada (`TUT-LIC-02`) ou adesão autorizada (`TUT-ARP-01`) em vigor no SIPAC.
2. Unidade solicitante com dotação orçamentária suficiente na célula orçamentária do exercício (`TUT-ORC-01`).
3. Fornecedor sem registros de impedimento ou suspensão no SICAF.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Demanda de Compra por Ata Vigente]) --> B[Acessar: Registro de Preços > Gestão de Atas > Consultar Saldos]
    B --> C[Localizar a Ata pelo Número ex: Ata 14/2026 IFAL]
    C --> D[Visualizar Extrato de Saldos: Quantidade Registrada x Consumida x Saldo Livre]
    D --> E[Selecionar Item e Indicar Unidade Requisitante / Campus]
    E --> F[Digitar Quantidade a Ser Empenhada na Parcela Atual]
    F --> G[O Sistema Deduz o Saldo da Cota da Unidade e da Cota Global]
    G --> H[Gerar Autorização de Fornecimento e Enviar para Contabilidade/SIAFI]
    H --> I([Fim: Empenho Emitido e Saldo da Ata Atualizado])
```

---

## 5. Caminhos no Sistema
- **Consultar Saldos da Ata:** `SIPAC → Módulos → Registro de Preços → Gestão de Atas → Consultar Saldos de Ata`
- **Gerar Pedido de Empenho:** `SIPAC → Módulos → Registro de Preços → Gestão de Atas → Gerar Pedido de Fornecimento`
- **Relatório de Consumo por Campus:** `SIPAC → Módulos → Registro de Preços → Relatórios → Demonstrativo de Execução de Atas`

---

## 6. Passo a Passo Detalhado

### Passo 1: Consulta da Ata e Extrato de Saldos
1. Acesse o menu de gestão de atas.
2. Localize a ata desejada pelo **Número da Ata**, **Número do Pregão** ou **CNPJ do Fornecedor**.
3. O sistema exibirá o painel analítico da ata com:
   - Data de Início e Término da Vigência;
   - Fornecedor Beneficiário e Contatos;
   - Valor Total Registrado vs. Valor Total Já Executado;
   - Tabela de Itens com as colunas: `Item`, `Descrição`, `Unidade`, `Preço Unitário Registrado`, `Qtd. Registrada`, `Qtd. Já Empenhada`, `Saldo Disponível`.

### Passo 2: Geração do Pedido de Fornecimento
1. Clique no botão **Gerar Pedido de Fornecimento** ao lado do item pretendido.
2. Selecione a **Unidade Requisitante / Campus** que está realizando o pedido (ex: `CAMPUS SATUBA`).
3. Digite a **Quantidade a Fornecer**: o sistema valida se a quantidade pretendida cabe no saldo da cota setorial do campus e no saldo total da ata.
4. O sistema calcula automaticamente o valor total do pedido.
5. Indique o **Local Físico de Entrega** e o prazo contratual estipulado no edital (ex: 15 dias corridos).

### Passo 3: Bloqueio do Saldo e Envio para Empenho
1. Revise a minuta da **Autorização de Fornecimento de Material (AFM)**.
2. Clique em **Confirmar Pedido e Bloquear Saldo**.
3. O saldo do item na ata é deduzido instantaneamente no banco de dados, e o pedido é encaminhado para a Coordenadoria de Execução Orçamentária emitir a correspondente Nota de Empenho (NE) no SIAFI.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `registro_preco`)
```mermaid
erDiagram
    ATA_REGISTRO_PRECO ||--|{ ITEM_ATA : "contem"
    ITEM_ATA ||--|{ COTA_UNIDADE_ATA : "distribui"
    ITEM_ATA ||--|{ PEDIDO_FORNECIMENTO_ATA : "consome"

    ATA_REGISTRO_PRECO {
        int id_ata PK
        int numero_ata "14"
        int ano "2026"
        int id_licitacao FK
        date data_vigencia_inicio
        date data_vigencia_fim
        int id_fornecedor FK
        int status_ata "1-Vigente, 2-Expirada, 3-Cancelada"
    }

    ITEM_ATA {
        int id_item_ata PK
        int id_ata FK
        int id_material FK
        numeric preco_unitario_registrado "3250.00"
        numeric quantidade_total_registrada "140.00"
        numeric quantidade_consumida "45.00"
        numeric saldo_disponivel "95.00"
    }

    PEDIDO_FORNECIMENTO_ATA {
        int id_pedido PK
        int id_item_ata FK
        int id_unidade_solicitante FK
        numeric quantidade_solicitada "10.00"
        numeric valor_total_pedido "32500.00"
        timestamp data_pedido
        varchar numero_empenho "2026NE000318"
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: A ata de registro de preços do IFAL permite remanejamento de cotas entre campi?**  
> **R:** Sim. Se um campus não for utilizar a integralidade da sua cota prevista e outro campus estiver com demanda represada, o gestor da ata pode acessar `Registro de Preços → Gestão de Atas → Remanejar Cotas entre Unidades`, transferindo saldo de um campus para o outro sem alterar o saldo global da ata.

> [!NOTE]
> **P: Um fornecedor registrado solicitou reequilíbrio econômico-financeiro (reajuste de preço) da ata. Como registrar no SIPAC?**  
> **R:** Acesse `Registro de Preços → Gestão de Atas → Registrar Revisão de Preço Registrado`. Anexe o processo com as planilhas de custos e a comprovação do fato superveniente imprevisível. Caso deferido pela PROAD, o novo valor unitário passa a vigorar para os próximos pedidos de empenho.

