# Liquidação de Despesas — Atesto de Nota Fiscal / Fatura

## 1. Identificação da Rotina
- **Código:** `TUT-LIQ-01`
- **Módulo SIPAC:** Liquidação de Despesa
- **Menu de Acesso:** `SIPAC → Módulos → Liquidação de Despesas → Liquidação de Despesas → Nota Fiscal → Cadastrar`
- **Perfil Exigido:** Fiscal Técnico de Contrato / Gestor do Contrato / Requisitante Recebedor
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar fiscais de contratos, comissões de recebimento e servidores do Instituto Federal de Alagoas (IFAL) no cadastramento das Notas Fiscais (NF-e, NFS-e) ou faturas apresentadas por fornecedores e prestadores de serviços, emitindo o **Termo de Atesto Formal da Despesa** em conformidade com o art. 63 da Lei nº 4.320/1964 e as regras da Lei nº 14.133/2021.

> [!IMPORTANT]
> O atesto constitui a certificação solene de que os materiais foram entregues a contento ou os serviços foram efetivamente executados segundo as especificações do contrato ou edital, servindo de suporte legal inafastável para o pagamento ao credor.

---

## 3. Pré-requisitos
1. Nota de Empenho emitida previamente no SIAFI/SIPAC com saldo suficiente.
2. Arquivo eletrônico da Nota Fiscal (DANFE em PDF e/ou arquivo XML) e chave de acesso de 44 dígitos (para mercadorias).
3. Relatório de medição de serviços, folha de ponto de terceirizados ou guia de remessa de mercadorias assinado pelo fiscal.
4. Consulta prévia da regularidade fiscal do fornecedor (SICAF atualizado).

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Fornecedor entrega NF / Fatura]) --> B[Acessar: Liquidação > Nota Fiscal > Cadastrar]
    B --> C[Digitar Chave de Acesso da NF-e ou Dados da NFS-e]
    C --> D[Selecionar Contrato e Nota de Empenho - NE Vinculada]
    D --> E[Informar Valor Bruto da Fatura e Competência de Faturamento]
    E --> F[Conferir Regularidade Fiscal do Credor no SICAF]
    F --> G[Emitir Parecer do Fiscal: Serviços Conformes / Aprovados]
    G --> H[Assinar Termo de Atesto Eletrônico no SIPAC]
    H --> I([Fim: Nota Fiscal Atestada e Liberada para Liquidação])
```

---

## 5. Caminhos no Sistema
- **Cadastrar NF e Atestar:** `SIPAC → Módulos → Liquidação de Despesas → Liquidação de Despesas → Nota Fiscal → Cadastrar`
- **Associar Empenho:** `SIPAC → Módulos → Liquidação de Despesas → Liquidação de Despesas → Associar Nota Fiscal à Nota do Sistema`
- **Consultar / Listar NFs:** `SIPAC → Módulos → Liquidação de Despesas → Liquidação de Despesas → Nota Fiscal → Listar / Alterar`

---

## 6. Passo a Passo Detalhado

### Passo 1: Identificação Fiscal da Fatura
1. Acesse o menu `Liquidação de Despesas → Nota Fiscal → Cadastrar`.
2. Preencha os dados do documento fiscal:
   - **Tipo de Documento Fiscal:** Selecione `NOTA FISCAL ELETRÔNICA (NF-e)`, `NOTA FISCAL DE SERVIÇOS (NFS-e)` ou `FATURA COMERCIAL`.
   - **Chave de Acesso (44 dígitos):** Digite ou escaneie o código de barras para preenchimento automático via webservice da SEFAZ.
   - **Número e Série:** Ex: `NF 000.089.412 — Série 1`.
   - **Data de Emissão da Nota:** Data impressa no documento fiscal.
   - **CNPJ / Razão Social do Credor:** Digite o CNPJ para validar o favorecido.
   - **Valor Bruto da Nota (R$):** Valor total faturado (ex: `R$ 18.450,00`).

### Passo 2: Vinculação ao Contrato e Empenho
- **Número do Contrato Administrativo:** Selecione o contrato ao qual o faturamento se refere (ex: `CONTRATO Nº 08/2025 - SERVIÇOS DE LIMPEZA E CONSERVAÇÃO`).
- **Nota de Empenho (NE):** Selecione a NE correspondente (ex: `2026NE000214`).
- O sistema exibirá o saldo restante da Nota de Empenho e validará se o valor da fatura cabe dentro do saldo empenhado disponível.

### Passo 3: Emissão do Atesto do Fiscal
- **Situação do Recebimento:**
  - `RECEBIMENTO PROVISÓRIO`: Para análise preliminar de conformidade.
  - `RECEBIMENTO DEFINITIVO (ATESTO INTEGRAL)`: Materiais ou serviços 100% conferidos e aprovados.
  - `ATESTO COM RESSALVA / GLOSA`: Caso tenha havido descumprimento parcial ou aplicação de glosa na planilha de medição.
- **Relatório do Fiscal / Parecer de Execução:** Transcreva a declaração formal (ex: *"Certifico que os serviços contratados foram prestados a contento no mês de referência, conforme planilha de medição anexa aos autos, estando apto ao pagamento"*).
- Clique em **Gravar e Assinar Atesto**. O sistema gera a folha de atesto eletrônica com chave pública de validação.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `liquidacao`)
```mermaid
erDiagram
    NOTA_FISCAL }|--|| NOTA_EMPENHO : "vinculada a"
    NOTA_FISCAL ||--o| ATESTO_FISCAL : "recebe"
    NOTA_FISCAL ||--o{ ITEM_NOTA_FISCAL : "detalha"

    NOTA_FISCAL {
        int id_nota_fiscal PK
        varchar chave_acesso_nfe UK "44 digitos"
        varchar numero_nota "89412"
        varchar serie "1"
        int id_credor_fornecedor FK
        int id_contrato FK
        numeric valor_bruto "18450.00"
        date data_emissao
        timestamp data_cadastro
        int status_nota "1-Cadastrada, 2-Atestada, 3-Liquidada"
    }

    ATESTO_FISCAL {
        int id_atesto PK
        int id_nota_fiscal FK
        int id_servidor_fiscal FK
        int tipo_atesto "1-Definitivo, 2-Com Glosa"
        numeric valor_atestado "18450.00"
        numeric valor_glosado "0.00"
        text parecer_tecnico
        timestamp data_atesto
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: O valor da nota fiscal ultrapassou o saldo disponível na Nota de Empenho vinculada. Como proceder?**  
> **R:** O SIPAC não permite atestar nota fiscal com valor superior ao saldo da NE. O gestor do contrato deve primeiro solicitar um reforço de empenho junto à Coordenadoria de Orçamento e Contabilidade, emitindo uma NE de reforço para cobrir a diferença antes do atesto.

> [!NOTE]
> **P: O que fazer se a nota fiscal contiver erros de CNPJ, endereço ou cálculo de retenções tributárias?**  
> **R:** Não ateste o documento. Registre a **Recusa Formal da Nota** no sistema e notifique a empresa contratada por ofício/e-mail para emissão de Carta de Correção Eletrônica (CC-e) ou substituição da NF no prazo contratual.

