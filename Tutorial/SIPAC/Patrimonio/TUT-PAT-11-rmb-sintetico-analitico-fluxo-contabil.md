# Patrimônio Móvel — Relatório Mensal de Bens (RMB Sintético e Analítico) & Fluxo de Influência Contábil

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-11`
- **Módulo SIPAC:** Patrimônio Móvel
- **Submódulo Específico:** Relatórios Contábeis & Conciliação Patrimonial
- **Perfil Exigido:** Gestor Geral de Patrimônio, Contador / Equipe Contábil da PROAD e Diretores de Administração dos Campi (Servidor Ativo ou Colaborador Externo autorizado)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo & Importância Estratégica
O **Relatório Mensal de Bens (RMB)** é o documento oficial mais importante da contabilidade patrimonial do IFAL. Ele consolida toda a movimentação financeira dos bens móveis permanentes ocorrida durante o mês de referência e constitui a base obrigatória para a **conciliação mensal com o SIAFI** (Conta Contábil `1.2.3.1.1.XX.XX — Bens Móveis` e Conta `1.2.3.8.1.XX.XX — Depreciação Acumulada`).

---

## 3. As Duas Vistas do RMB: Sintético vs. Analítico

| Característica | RMB Sintético | RMB Analítico |
| :--- | :--- | :--- |
| **Nível de Detalhe** | Visão agregada por Grupo de Material / Conta Contábil. | Visão item a item, listando cada número de tombamento. |
| **Finalidade** | Confronto de saldos com o Balancete Mensal do SIAFI. | Rastreamento pormenorizado, auditoria e identificação de erros de lançamentos. |
| **Estrutura** | Saldo Anterior, Entradas, Saídas, Depreciação e Saldo Atual. | Tombo, Denominação, NF, Empenho, Tipo de Entrada/Saída e Valor Unitário. |

---

## 4. Diagrama do Fluxo de Influência Contábil no RMB (Mermaid)

```mermaid
flowchart TD
    subgraph ENTRADAS["COLUNA: ENTRADAS (+)"]
        E1[Entrada por Compra / Nota Fiscal: Almoxarifado / Liquidação] --> RMB_ENT
        E2[Tombamento Manual: Doação, Cessão, Permuta TUT-PAT-01] --> RMB_ENT
        E3[Reativação de Tombamento Cancelado TUT-PAT-05] --> RMB_ENT
        RMB_ENT[Total de Entradas do Mês no RMB]
    end

    subgraph SAIDAS["COLUNA: SAÍDAS (-)"]
        S1[Cancelamento de Tombamento TUT-PAT-04] --> RMB_SAI
        S2[Baixa Definitiva: Leilão, Inutilização, Desfazimento] --> RMB_SAI
        RMB_SAI[Total de Saídas do Mês no RMB]
    end

    subgraph DEPRECIACAO["COLUNA: DEPRECIAÇÃO"]
        D1[Rotina Automática de Cálculo Mensal de Depreciação] --> RMB_DEP
        RMB_DEP[Depreciação do Exercício e Acumulada]
    end

    subgraph RELATORIO["RELATÓRIO MENSAL DE BENS (RMB)"]
        SA[Saldo Anterior] --> RESULTADO
        RMB_ENT --> RESULTADO
        RMB_SAI --> RESULTADO
        RMB_DEP --> RESULTADO
        RESULTADO[SALDO ATUAL LÍQUIDO DO PATRIMÔNIO]
    end

    RESULTADO -.->|Confronto Mensal| SIAFI[Balancete Contábil SIAFI / Conta 1.2.3.1.1]
```

---

## 5. Caminhos no Sistema
| Relatório | Caminho no SIPAC |
| :--- | :--- |
| **RMB Sintético** | `SIPAC > Módulos > Patrimônio Móvel > Relatórios > Bens > RMB Sintético` |
| **RMB Analítico** | `SIPAC > Módulos > Patrimônio Móvel > Relatórios > Bens > RMB Analítico` |
| **Consulta Geral de Bens** | `SIPAC > Módulos > Patrimônio Móvel > Consultas > Bens > Consulta Geral` |

---

## 6. Passo a Passo de Emissão

### 6.1 Emissão do RMB Sintético (Para Conciliação com SIAFI)
1. Acesse: `Patrimônio Móvel > Relatórios > Bens > RMB Sintético`.
2. Informe Mês, Ano e Unidade Gestora (UG).
3. Clique em **[Gerar Relatório]**.

### 6.2 Emissão do RMB Analítico (Para Auditoria de Divergências)
1. Acesse: `Patrimônio Móvel > Relatórios > Bens > RMB Analítico`.
2. Selecione o mês, ano e o Grupo de Material divergente.
3. Clique em **[Gerar Relatório]**.

---

## 7. Guia de Rastreabilidade & Correção de Divergências no RMB

| Inconsistência Detectada no RMB | Causa Provável no SIPAC | Onde Acessar no SIPAC para Corrigir? |
| :--- | :--- | :--- |
| **Entrada a maior em determinado Grupo Contábil** | Bem cadastrado no Grupo de Material incorreto. | `Patrimônio Móvel > Bens > Alterar Bem > Grupo de Material / Denominação` |
| **Entrada de Nota Fiscal não apareceu no mês** | Tombamento dos bens não foi concluído no mês. | `Patrimônio Móvel > Bens > Tombamento > Entrada por Nota Fiscal / Empenho` |
| **Valor de Entrada duplicado no mês** | Bem tombado por Nota Fiscal e por tombamento manual. | `Patrimônio Móvel > Bens > Tombamento > Cancelar Tombamento (TUT-PAT-04)` |
| **Saída indevida de item ativo** | Baixa registrada erroneamente ou tombo cancelado por engano. | `Patrimônio Móvel > Bens > Tombamento > Reativar Tombamento (TUT-PAT-05)` |

---

## 8. Legislação & Normativas Vinculadas
- **Portaria STN nº 548/2015:** Plano de Contas Aplicado ao Setor Público (PCASP).
- **Macrofunção SIAFI 020330:** Depreciação de Bens Móveis no Governo Federal.

