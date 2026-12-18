# Contratos — Cadastro de Contrato e Portaria de Fiscalização

## 1. Identificação da Rotina
- **Código:** `TUT-CON-01`
- **Módulo SIPAC:** Contratos
- **Menu de Acesso:** `SIPAC → Módulos → Contratos → Contrato → Cadastrar Contrato`
- **Perfil Exigido:** Gestor de Contratos / Equipe da PROAD / Fiscal de Contrato
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores da Coordenadoria de Contratos da Pró-Reitoria de Administração (PROAD/IFAL) no cadastramento formal do **Contrato Administrativo** no SIPAC, cobrindo:
1. **Vinculação à Licitação ou Dispensa de Origem:** Importação dos dados da homologação (`TUT-LIC-02`) e do fornecedor vencedor;
2. **Registro das Cláusulas Contratuais:** Vigência inicial, valor global, cronograma físico-financeiro, garantia contratual e regras de reajuste;
3. **Designação da Equipe de Fiscalização:** Cadastro formal do Gestor do Contrato, Fiscal Técnico, Fiscal Administrativo e Fiscal Setorial com vinculação à Portaria de Designação.

> [!IMPORTANT]
> Todo contrato no SIPAC deve ter sua equipe de fiscalização formalmente cadastrada e associada. Sem o fiscal técnico registrado no contrato, o sistema bloqueia a emissão de atesto de faturas no módulo de Liquidação (`TUT-LIQ-01`).

---

## 3. Pré-requisitos
1. Licitação homologada no SIPAC (`TUT-LIC-02`) ou processo de contratação direta (dispensa/inexigibilidade) concluído.
2. Minuta do Contrato assinada pelo Reitor e pelo representante legal da empresa contratada.
3. Portaria de designação dos fiscais (técnico, administrativo e substituto) publicada no boletim de serviço ou DOU.
4. Comprovante da prestação de garantia contratual (caução em dinheiro, seguro-garantia ou fiança bancária), quando exigida no edital.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Contrato Assinado pelas Partes]) --> B[Acessar: Contratos > Contrato > Cadastrar Contrato]
    B --> C[Vincular ao Processo Licitatório Homologado ou Dispensa]
    C --> D[Preencher Número do Contrato ex: Contrato 14/2026 IFAL]
    D --> E[Lançar Vigência: Data Inicial e Data Final]
    E --> F[Informar Valor Global Contratado e Notas de Empenho Iniciais]
    F --> G[Cadastrar Equipe de Fiscalização: Fiscal Técnico e Administrativo]
    G --> H[Anexar Portaria de Fiscalização e Apólice de Seguro-Garantia]
    H --> I[Confirmar Cadastro e Publicar no PNCP]
    I --> J([Fim: Contrato Ativo e Liberado para Execução e Faturas])
```

---

## 5. Caminhos no Sistema
- **Cadastrar Contrato:** `SIPAC → Módulos → Contratos → Contrato → Cadastrar Contrato`
- **Consultar / Alterar Contrato:** `SIPAC → Módulos → Contratos → Contrato → Consultar / Alterar`
- **Designar Fiscais:** `SIPAC → Módulos → Contratos → Fiscalização → Designar Fiscal de Contrato`

---

## 6. Passo a Passo Detalhado

### Passo 1: Vinculação e Dados Gerais do Contrato
1. Acesse o menu de cadastro de contrato.
2. Selecione a **Origem da Contratação:** `LICITAÇÃO (PREGÃO/CONCORRÊNCIA)`, `DISPENSA DE LICITAÇÃO`, `INEXIGIBILIDADE` ou `ADESÃO À ATA DE REGISTRO DE PREÇOS`.
3. Selecione o certame homologado. O SIPAC preenche automaticamente o credor, CNPJ, itens e valores adjudicados.
4. Preencha os campos contratuais:
   - **Número do Contrato:** Ex: `CONTRATO Nº 14/2026 — IFAL`.
   - **Objeto Contratual:** Síntese do serviço ou fornecimento contínuo (ex: *"Prestação de serviços contínuos de vigilância armada e desarmada para as unidades do IFAL"*).
   - **Vigência Inicial:** Data de início (ex: `01/12/2026`) e data de término (ex: `01/12/2027`).
   - **Valor Global Anual (R$):** Ex: `R$ 1.840.000,00`.
   - **Garantia Contratual:** Selecione a modalidade (`SEGURO-GARANTIA - 5% DO VALOR GLOBAL`) e informe o valor da apólice.

### Passo 2: Cadastro da Equipe de Fiscalização e Gestão
Conforme a Instrução Normativa SEGES/ME nº 5/2017 e a Lei nº 14.133/2021, a fiscalização deve ser segregada:
1. **Gestor do Contrato:** Servidor responsável pela coordenação administrativa e penalidades (informe o SIAPE).
2. **Fiscal Técnico:** Servidor titular que avaliará a qualidade e a medição do serviço prestado (informe o SIAPE).
3. **Fiscal Administrativo:** Servidor responsável pela conferência de encargos trabalhistas, previdenciários e FGTS da terceirizada.
4. **Fiscais Setoriais dos Campi:** Indique os servidores locais de cada campus onde o contrato será executado.
5. **Número da Portaria de Designação:** Digite o número da portaria oficial emitida pelo Reitor (ex: `PORTARIA Nº 412/2026 - GR/IFAL`).

### Passo 3: Anexos Obrigatórios e Conclusão
1. Faça o upload dos documentos comprobatórios em PDF:
   - Instrumento Contratual assinado;
   - Portaria de Fiscalização;
   - Certidões negativas de débito do credor;
   - Comprovante da garantia contratual.
2. Clique em **Gravar e Ativar Contrato**.
3. O contrato passa para a situação `VIGENTE / ATIVO`, liberando a emissão das faturas mensais e dos atestos de fiscalização (`TUT-LIQ-01`).

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `contratos`)
```mermaid
erDiagram
    CONTRATO ||--|{ FISCAL_CONTRATO : "fiscalizado por"
    CONTRATO }|--|| FORNECEDOR : "contrata"
    CONTRATO }|--|| LICITACAO : "decorre de"

    CONTRATO {
        int id_contrato PK
        varchar numero_contrato UK "CONTRATO 14/2026"
        int ano "2026"
        int id_fornecedor FK
        int id_licitacao FK
        text objeto_contrato
        numeric valor_global "1840000.00"
        date data_inicio_vigencia
        date data_fim_vigencia
        int status_contrato "1-Vigente, 2-Suspenso, 3-Encerrado, 4-Rescindido"
    }

    FISCAL_CONTRATO {
        int id_fiscal_contrato PK
        int id_contrato FK
        int id_servidor FK
        int tipo_fiscal "1-Gestor, 2-Tecnico, 3-Administrativo, 4-Setorial"
        varchar portaria_designacao "PORTARIA 412/2026 - GR"
        date data_inicio
        date data_fim
        boolean titular "true=Titular, false=Substituto"
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: O fiscal técnico do contrato entrou de licença ou foi removido para outro campus. Como substituir?**  
> **R:** Acesse `Contratos → Fiscalização → Substituir Fiscal de Contrato`. Informe a nova portaria de designação e a data de início da vigência do novo fiscal. O sistema preserva o histórico de todos os fiscais anteriores para fins de auditoria e prestação de contas.

> [!NOTE]
> **P: Como cadastrar contratos com dedicação exclusiva de mão de obra (serviços terceirizados)?**  
> **R:** Ao cadastrar o contrato, marque a opção `Contrato com Dedicação Exclusiva de Mão de Obra (DEMO)`. Essa marcação habilita no sistema as abas obrigatórias de monitoramento da Conta-Depósito Vinculada (bloqueada para férias, 13º e rescisões) e controle da folha de pagamento dos terceirizados.

