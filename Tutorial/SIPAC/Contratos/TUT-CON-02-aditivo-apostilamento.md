# Contratos — Registro de Termo Aditivo e Apostilamento

## 1. Identificação da Rotina
- **Código:** `TUT-CON-02`
- **Módulo SIPAC:** Contratos
- **Menu de Acesso:** `SIPAC → Módulos → Contratos → Aditivos / Apostilamento → Cadastrar Termo Aditivo` (ou `Cadastrar Apostilamento`)
- **Perfil Exigido:** Gestor de Contratos / Equipe da PROAD / Ordenador de Despesas
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar a Coordenadoria de Gestão de Contratos do Instituto Federal de Alagoas (IFAL) no registro e formalização das alterações contratuais no SIPAC, distinguindo adequadamente as duas modalidades legais:
1. **Termo Aditivo (TA):** Modificações substanciais bilaterais que exigem parecer prévio da Procuradoria Federal / AGU e publicação oficial:
   - Prorrogação de vigência contratual (serviços contínuos);
   - Acréscimo ou supressão de objeto (até o limite legal de 25% ou 50% para reformas);
   - Reequilíbrio econômico-financeiro (revisão de preços por fatos imprevisíveis).
2. **Apostilamento:** Ato unilateral simples da Administração que não altera a essência do contrato e dispensa parecer jurídico:
   - Reajuste anual de preços por índice pactuado no edital (IPCA, INPC, etc.);
   - Repactuação de preços decorrente de nova Convenção Coletiva de Trabalho (CCT);
   - Atualização de dotação orçamentária para o novo exercício financeiro.

> [!IMPORTANT]
> O Termo Aditivo de prorrogação de vigência deve obrigatoriamente ser formalizado e publicado antes do término do contrato original. Contratos com vigência expirada não podem ser aditados sob pena de nulidade insanável.

---

## 3. Pré-requisitos
1. Contrato administrativo ativo e dentro do período de vigência no SIPAC (`TUT-CON-01`).
2. Para Termo Aditivo: Processo autuado no Protocolo (`TUT-PRO-01`), Parecer Jurídico favorável da Procuradoria Federal e aprovação do Ordenador de Despesas.
3. Para Apostilamento de Reajuste: Planilha de cálculo demonstrando a aplicação do índice oficial ou CCT registrada no Ministério do Trabalho e Emprego.
4. Saldo orçamentário suficiente na unidade para absorver o impacto financeiro do acréscimo ou reajuste (`TUT-ORC-01`).

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Demanda de Alteração Contratual]) --> B{Qual o tipo de alteração requerida?}
    
    %% Ramo 1: Termo Aditivo
    B -- Prorrogação ou Acréscimo/Supressão --> C[Acessar: Contratos > Aditivos > Cadastrar Termo Aditivo]
    C --> D[Selecionar Contrato e Informar Número do TA ex: 1º TA ao Contrato 14/2026]
    D --> E[Lançar Nova Vigência Final ou Percentual de Acréscimo até 25%]
    E --> F[Anexar Parecer da AGU e Justificativa de Vantajosidade]
    F --> G[Confirmar e Publicar Extrato no PNCP / DOU]
    G --> H([Fim: Contrato Atualizado no SIPAC])
    
    %% Ramo 2: Apostilamento
    B -- Reajuste por Índice ou Dotação --> I[Acessar: Contratos > Apostilamento > Cadastrar]
    I --> J[Informar Tipo: Reajuste de Índice IPCA ou Mudança Orçamentária]
    J --> K[Digitar Novo Valor Unitário e Percentual Aplicado]
    K --> L[Anexar Planilha de Cálculo de Reajuste]
    L --> M[Gravar Apostilamento: Atualização Automática de Valores]
    M --> H
```

---

## 5. Caminhos no Sistema
- **Cadastrar Termo Aditivo:** `SIPAC → Módulos → Contratos → Aditivos / Apostilamento → Cadastrar Termo Aditivo`
- **Cadastrar Apostilamento:** `SIPAC → Módulos → Contratos → Aditivos / Apostilamento → Cadastrar Termo de Apostilamento`
- **Histórico Contratual Completo:** `SIPAC → Módulos → Contratos → Consultas → Histórico de Alterações do Contrato`

---

## 6. Passo a Passo Detalhado

### Opção A: Cadastramento de Termo Aditivo (TA)
1. Acesse o menu de cadastro de termo aditivo.
2. Localize o **Contrato** pelo número ou razão social da contratada.
3. Preencha os campos da alteração bilateral:
   - **Número do Aditivo:** Ex: `1º TERMO ADITIVO AO CONTRATO Nº 14/2026`.
   - **Objeto do Aditivo:** Marque as opções cabíveis (`PRORROGAÇÃO DE VIGÊNCIA`, `ACRÉSCIMO DE 15% DE POSTOS DE SERVIÇO`, `REEQUILÍBRIO ECONÔMICO`).
   - **Nova Data Fim de Vigência:** Informe a data prorrogada (ex: prorrogado de `01/12/2027` para `01/12/2028`).
   - **Valor do Aditivo (R$):** Valor correspondente ao acréscimo de despesa no período.
   - **Novo Valor Global Atualizado:** O sistema calcula o valor total acumulado do contrato.
4. Anexe os comprovantes:
   - Parecer Conclusivo da Procuradoria Federal (AGU);
   - Declaração de interesse mútuo na prorrogação;
   - Pesquisa de preços atestando que os preços continuam vantajosos para a administração;
   - Endosso da apólice de seguro-garantia com o prazo estendido.
5. Clique em **Gravar e Publicar Termo Aditivo**.

### Opção B: Cadastramento de Apostilamento
1. Acesse o menu `Contratos → Aditivos / Apostilamento → Cadastrar Termo de Apostilamento`.
2. Selecione o contrato ativo.
3. Selecione o **Tipo de Apostilamento:**
   - `REAJUSTE DE PREÇOS (APLICAÇÃO DE ÍNDICE CONTRATUAL)`: Ex: IPCA acumulado de 4,2%.
   - `REPACTUAÇÃO POR CCT`: Reajuste salarial e benefícios de terceirizados.
   - `ALTERAÇÃO DE DOTAÇÃO ORÇAMENTÁRIA`: Atualização de empenho para o novo ano financeiro.
4. Digite a **Data de Produção de Efeitos Financeiros** (data-base).
5. O sistema recalcula o valor das faturas vincendas e gera a folha de apostilamento com a numeração sequencial (ex: `Apostilamento nº 01/2026`).

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `contratos`)
```mermaid
erDiagram
    CONTRATO ||--o{ TERMO_ADITIVO : "aditado por"
    CONTRATO ||--o{ APOSTILAMENTO : "apostilado por"
    TERMO_ADITIVO }|--|| TIPO_ALTERACAO_CONTRATUAL : "classifica"

    TERMO_ADITIVO {
        int id_termo_aditivo PK
        int id_contrato FK
        int numero_aditivo "1"
        int ano "2026"
        int id_tipo_alteracao "Prorrogacao, Acrescimo, Supressao"
        date nova_data_fim_vigencia
        numeric valor_aditivo "460000.00"
        numeric percentual_acrescimo "15.0"
        timestamp data_assinatura
        int status "1-Vigente, 2-Cancelado"
    }

    APOSTILAMENTO {
        int id_apostilamento PK
        int id_contrato FK
        int numero_apostilamento "1"
        int tipo_apostilamento "1-Reajuste, 2-Repactuacao, 3-Dotacao"
        varchar indice_aplicado "IPCA - 4.2%"
        date data_efeitos_financeiros
        numeric valor_ajuste "18400.00"
        timestamp data_registro
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: O sistema bloqueou o acréscimo de valor informando 'Limite de 25% Ultrapassado'. O que ocorreu?**  
> **R:** Conforme o art. 125 da Lei nº 14.133/2021, o contratado fica obrigado a aceitar, nas mesmas condições contratuais, os acréscimos ou supressões de até 25% do valor inicial atualizado do contrato (ou 50% em casos de reformas de edifícios). Acréscimos que ultrapassem esse teto são vedados pelo sistema.

> [!NOTE]
> **P: O reajuste anual por índice contratual exige parecer da AGU?**  
> **R:** Não. O reajuste em sentido estrito (aplicação do índice previsto na minuta original do edital) é direito subjetivo da contratada e decorre de cláusula expressa, sendo formalizado por simples **Apostilamento**, sem necessidade de termo aditivo nem de parecer da Procuradoria Jurídica.

