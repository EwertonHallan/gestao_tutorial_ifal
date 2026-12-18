# Orçamento — Descentralização e Remanejamento Orçamentário

## 1. Identificação da Rotina
- **Código:** `TUT-ORC-02`
- **Módulo SIPAC:** Orçamento
- **Menu de Acesso:** `SIPAC → Módulos → Orçamento → Movimentação Orçamentária → Remanejamento / Provisão Orçamentária`
- **Perfil Exigido:** Gestor da DPO / Pró-Reitor de Administração / Ordenador de Despesas
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os operadores da Diretoria de Planejamento e Orçamento (DPO) e gestores orçamentários do Instituto Federal de Alagoas (IFAL) nos processos de:
1. **Remanejamento Interno de Recursos:** Transferência de créditos orçamentários entre diferentes unidades acadêmicas/administrativas ou entre diferentes elementos de despesa de um mesmo campus;
2. **Descentralização Orçamentária (Termo de Execução Descentralizada - TED):** Créditos repassados por Ministérios ou outros órgãos federais conveniados para execução de projetos específicos de pesquisa, extensão ou infraestrutura no IFAL.

> [!IMPORTANT]
> Todo remanejamento orçamentário exige amparo em processo administrativo formal autuado no SIPAC, instruído com justificativa de conveniência e oportunidade aprovada pela autoridade competente.

---

## 3. Pré-requisitos
1. Processo de remanejamento formalmente tramitado para a unidade orçamentária central (DPO/PROAD).
2. Existência de saldo livre na unidade e célula de origem (cedente do recurso).
3. Compatibilidade legal com a LOA e a vinculação da fonte de recursos (não é permitido remanejar recursos de capital para custeio sem autorização legislativa).

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Processo de Remanejamento Recebido na DPO]) --> B[Acessar: Orçamento > Movimentação > Cadastrar Remanejamento]
    B --> C[Informar Número do Processo no SIPAC e Exercício]
    C --> D[Selecionar Unidade de Origem Cedente e Célula Orçamentária]
    D --> E[Conferir Saldo Livre na Origem e Indicar Valor da Transferência]
    E --> F[Selecionar Unidade de Destino Favorecida e Elemento de Despesa]
    F --> G[Registrar Justificativa Técnica Fundamentada]
    G --> H[Confirmar Operação e Emitir Nota de Movimentação Orçamentária - NMO]
    H --> I([Fim: Crédito Disponível no Destino para Empenho])
```

---

## 5. Caminhos no Sistema
- **Remanejamento Interno:** `SIPAC → Módulos → Orçamento → Movimentação Orçamentária → Cadastrar Remanejamento`
- **Provisão Externa / TED:** `SIPAC → Módulos → Orçamento → Movimentação Orçamentária → Receber Provisão / TED`
- **Relatório de Movimentações:** `SIPAC → Módulos → Orçamento → Relatórios → Histórico de Remanejamentos`

---

## 6. Passo a Passo Detalhado

### Passo 1: Informações do Processo e Exercício
1. Acesse o menu de remanejamento orçamentário.
2. Informe o **Número do Processo SIPAC** que formalizou o pedido (ex: `23041.018920/2026-44`).
3. Selecione o **Tipo de Operação:**
   - `REMANEJAMENTO ENTRE UNIDADES`: Transfere de um campus para outro.
   - `REMANEJAMENTO INTERNO DE CÉLULA`: Transfere entre elementos de despesa dentro do mesmo campus (ex: de diárias para material de consumo).
   - `DESTAQUE DE CRÉDITO (TED)`: Entrada de recursos externos de outros órgãos federais.

### Passo 2: Célula de Origem (Débito)
- **Unidade Cedente:** Selecione o setor que abrirá mão do saldo (ex: `11.01.01 - REITORIA - GABINETE`).
- **Programa de Trabalho Resumido (PTRES):** Selecione o programa de ação orçamentária.
- **Fonte de Recursos:** Confirme a fonte correspondente (ex: `1000 - TESOURO`).
- **Natureza da Despesa:** Indique o elemento orçamentário a ser deduzido (ex: `33.90.39`).
- **Valor a Deduzir (R$):** Digite a quantia (o sistema valida se é menor ou igual ao saldo livre).

### Passo 3: Célula de Destino (Crédito)
- **Unidade Favorecida:** Selecione o campus ou pró-reitoria receptora (ex: `11.01.27 - CAMPUS VIÇOSA`).
- **Natureza de Despesa de Destino:** Selecione o elemento receptor (ex: `33.90.30 - MATERIAL DE CONSUMO`).
- **Justificativa Legal / Observações:** Descreva o motivo conforme o processo (ex: *"Reforço de dotação para atendimento às demandas de suprimento do refeitório estudantil"*).
- Clique em **Gravar e Confirmar Movimentação**.
- O sistema gera a **Nota de Movimentação Orçamentária (NMO)** com número único de protocolo e atualiza imediatamente os saldos das duas unidades.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `orcamento`)
```mermaid
erDiagram
    MOVIMENTACAO_CREDITO }|--|| PROCESSO : "amparada por"
    MOVIMENTACAO_CREDITO ||--|| DOTACAO_ORCAMENTARIA : "debita origem"
    MOVIMENTACAO_CREDITO ||--|| DOTACAO_ORCAMENTARIA : "credita destino"

    MOVIMENTACAO_CREDITO {
        int id_movimentacao PK
        int numero_nmo UK "NMO 2026/00084"
        int id_processo FK
        int ano_exercicio "2026"
        int id_dotacao_origem FK
        int id_dotacao_destino FK
        numeric valor_movimentado "75000.00"
        timestamp data_operacao
        int id_operador FK
        text justificativa
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: É possível estornar um remanejamento orçamentário lançado com valor ou célula errada?**  
> **R:** Sim, desde que a unidade receptora ainda não tenha comprometido os recursos com requisições ou pré-empenhos. A operação de estorno é realizada em `Orçamento → Movimentação Orçamentária → Estornar Remanejamento`, registrando a certidão de cancelamento no processo original.

> [!NOTE]
> **P: É permitido remanejar recursos de despesas de capital (obras/equipamentos) para custeio corrente?**  
> **R:** Não por decisão interna isolada. A legislação financeira federal (Lei nº 4.320/1964 e LDO) proíbe a transposição de créditos de capital para despesas correntes sem autorização em lei específica. O sistema travará a operação informando incompatibilidade de grupo de natureza de despesa (GND).

