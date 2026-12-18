# Liquidação de Despesas — Liquidação e Envio para Pagamento

## 1. Identificação da Rotina
- **Código:** `TUT-LIQ-02`
- **Módulo SIPAC:** Liquidação de Despesa
- **Menu de Acesso:** `SIPAC → Módulos → Liquidação de Despesas → Liquidação de Despesas → Liquidar / Enviar para Pagamento`
- **Perfil Exigido:** Contador / Agente Financeiro / Ordenador de Despesas
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores da Coordenadoria de Contabilidade e Finanças (CCF) do Instituto Federal de Alagoas (IFAL) no processamento contábil da liquidação da despesa pública, compreendendo:
1. **Conferência Documental Obrigatória:** Atesto do fiscal, certidões negativas de débito do credor (SICAF, FGTS, CND Trabalhista e Federal) e validade da nota fiscal;
2. **Cálculo e Apuração de Retenções Tributárias:** INSS, IRRF, CSLL, PIS e COFINS conforme a Instrução Normativa RFB nº 1.234/2012 e legislação municipal de ISS;
3. **Registro da Nota de Liquidação (NL):** Geração do espelho para transmissão ao SIAFI e emissão da Ordem Bancária (OB).

> [!IMPORTANT]
> A liquidação é o estágio da despesa pública no qual se verifica o direito adquirido pelo credor, tendo por base os títulos e documentos comprobatórios do crédito, apurando-se a origem, o objeto do que se deve pagar, a importância exata a pagar e a quem se deve pagar para extinguir a obrigação.

---

## 3. Pré-requisitos
1. Nota Fiscal com Atesto Definitivo emitido pelo fiscal em conformidade com o `TUT-LIQ-01`.
2. Nota de Empenho (NE) ativa com saldo orçamentário líquido suficiente.
3. Certidões de regularidade do credor em vigor no SICAF (Receita Federal, PGFN, FGTS e CNDT).
4. Dados bancários do credor cadastrados e validados no SIAFI / Banco Central.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: NF Atestada pela Fiscalização]) --> B[Acessar: Liquidação > Liquidar Despesa]
    B --> C[Localizar Nota Fiscal Atestada e Confronte com a NE]
    C --> D[Verificar Regularidade do Credor no SICAF Online]
    D --> E[Lançar Retenções Tributárias: IRRF, INSS, ISS, PIS/COFINS]
    E --> F[Calcular Valor Líquido a Pagar ao Fornecedor]
    F --> G[Gerar Espelho da Nota de Liquidação - NL no SIAFI]
    G --> H[Assinatura do Contador e Ordenador de Despesas]
    H --> I([Fim: Despesa Liquidada e Encaminhada para Emissão de Ordem Bancária])
```

---

## 5. Caminhos no Sistema
- **Liquidar Despesa:** `SIPAC → Módulos → Liquidação de Despesas → Liquidação de Despesas → Liquidar / Enviar para Pagamento`
- **Protocolo de Empenhos:** `SIPAC → Módulos → Liquidação de Despesas → Liquidação de Despesas → Emitir Protocolo de Empenhos`
- **Relatório de Retenções:** `SIPAC → Módulos → Liquidação de Despesas → Relatórios → Demonstrativo de Retenções Fiscais`

---

## 6. Passo a Passo Detalhado

### Passo 1: Localização e Conferência dos Documentos
1. Acesse o menu de liquidação.
2. Busque pela **Nota Fiscal** (por número ou chave de acesso) ou pelo **Número da Nota de Empenho**.
3. O sistema exibirá os dados do contrato, do atesto eletrônico e o comprovante de entrega do material/serviço.
4. Verifique a certidão do **SICAF**: o sistema exibe em verde as certidões ativas e em vermelho eventuais certidões vencidas.

### Passo 2: Lançamento de Retenções Tributárias
1. Clique na aba **Tributos e Retenções**.
2. O SIPAC sugere a tabela de alíquotas com base no código de serviço e enquadramento tributário da empresa:
   - **IRRF (Imposto de Renda Retido na Fonte):** Alíquotas conforme IN RFB nº 1.234/2012 (ex: 1,2% para mercadorias, 4,8% para serviços em geral).
   - **Contribuições Sociais (CSLL/COFINS/PIS):** Alíquota de 4,65% para serviços gerais.
   - **INSS Retenção Previdenciária:** 11% sobre a mão de obra de cessão de mão de obra.
   - **ISS Municipal:** Conforme alíquota e legislação do município de prestação (ex: Maceió 5%).
3. O sistema calcula automaticamente:
   - **Valor Bruto da NF:** Ex: `R$ 18.450,00`
   - **Total de Retenções (GPS/DARF):** Ex: `- R$ 1.741,68`
   - **Valor Líquido a Pagar ao Fornecedor:** Ex: `R$ 16.708,32`

### Passo 3: Geração da Nota de Liquidação (NL) e Envio
1. Selecione a **Conta Bancária Favorecida** do fornecedor registrada no SIAFI.
2. Registre as contas contábeis patrimoniais debitadas (variação patrimonial diminutiva - VPD) e creditadas (fornecedores a pagar).
3. Clique em **Confirmar Liquidação**.
4. O sistema gera o protocolo da **Nota de Liquidação (NL)** e transmite as informações para integração automática com o SIAFI, gerando a minuta da Ordem Bancária (OB) para o Ordenador de Despesas autorizar a transferência.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `liquidacao`)
```mermaid
erDiagram
    NOTA_FISCAL ||--|| LIQUIDACAO_DESPESA : "origina"
    LIQUIDACAO_DESPESA ||--|{ RETENCAO_TRIBUTARIA : "possui"
    LIQUIDACAO_DESPESA ||--|| ORDEM_BANCARIA : "gera"

    LIQUIDACAO_DESPESA {
        int id_liquidacao PK
        varchar numero_nl UK "2026NL000185"
        int id_nota_fiscal FK
        int id_empenho FK
        int ano_exercicio "2026"
        numeric valor_bruto
        numeric total_retencoes
        numeric valor_liquido_pago
        timestamp data_liquidacao
        int id_contador FK
        int status_liquidacao "1-Liquidada, 2-Paga, 3-Anulada"
    }

    RETENCAO_TRIBUTARIA {
        int id_retencao PK
        int id_liquidacao FK
        varchar sigla_tributo "IRRF, INSS, ISS, PIS/COFINS"
        numeric aliquota "4.8"
        numeric valor_tributo "885.60"
        varchar codigo_receita_darf "6147"
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: A empresa contratada é optante pelo Simples Nacional. Devo reter IRRF e contribuições?**  
> **R:** Não. Empresas optantes pelo Simples Nacional devidamente comprovadas com a Declaração de Opção pelo Simples Nacional não sofrem retenção na fonte de IRPJ, CSLL, PIS e COFINS, nos termos do art. 4º, XI da IN RFB nº 1.234/2012. No SIPAC, marque a opção `Empresa Optante pelo Simples Nacional` para isentar a retenção automática.

> [!NOTE]
> **P: A certidão do FGTS do credor venceu entre a emissão da NF e a liquidação. Posso liquidar a despesa?**  
> **R:** Conforme a jurisprudência do STJ e pareceres da AGU, a Administração não pode reter o pagamento por serviço já prestado, sob pena de enriquecimento ilícito do Estado. A despesa deve ser liquidada e paga, devendo o setor financeiro notificar a empresa com prazo para regularização cadastral sob pena de rescisão contratual e penalidade.

