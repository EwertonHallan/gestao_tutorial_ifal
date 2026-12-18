# Patrimônio Móvel — Cancelamento de Tombamento de Bens Móveis

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-04`
- **Módulo SIPAC:** Patrimônio Móvel
- **Perfil Exigido:** Agente de Patrimônio / Gestor de Patrimônio da Reitoria ou Campus (Servidor Ativo ou Colaborador Externo formalmente autorizado pela autoridade patrimonial)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os procedimentos operacionais para a anulação definitiva de tombamento de bens cadastrados indevidamente no sistema.

### Casos Típicos de Aplicação:
1. **Cadastro em Duplicidade:** O mesmo lote ou bem foi tombado duas vezes (ex.: tombamento por nota fiscal e por tombamento manual).
2. **Erro de Classificação Contábil:** Insumos com características de material de consumo que foram lançados por equívoco como permanente.
3. **Incorreções Fiscais Graves:** Nota fiscal lançada com dados irreconciliáveis ou processo de doação/cessão cancelado antes da entrega física.

---

## 3. Pré-requisitos
- Perfil específico de **Gestor de Patrimônio** habilitado no SIPAC.
- Processo Administrativo formal autuado no Protocolo com justificativa técnica e autorização da chefia do setor patrimonial.
- O bem **não pode possuir movimentações posteriores ativas** (deve-se estornar transferências pendentes antes).

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Identificar Bem Cadastrado com Erro]) --> B[Verificar se há movimentações posteriores]
    B --> C{O bem possui transferências?}
    C -- Sim --> D[Acessar: Movimentações > Estornar Movimentação]
    D --> E[Reverter transferências até o estado inicial]
    C -- Não --> E
    E --> F[Acessar: Bens > Tombamento > Cancelar Tombamento]
    F --> G[Buscar por Tombo, Processo ou Nota Fiscal]
    G --> H[Conferir dados do bem e marcar item]
    H --> I[Preencher Processo Administrativo e Justificativa Detalhada]
    I --> J[Informar Senha de Confirmação]
    J --> K[Confirmar Cancelamento]
    K --> L[Tombo Desativado e Saldo Estornado no RMB]
    L --> M([Fim: Emitir Comprovante de Cancelamento])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Cancelar Tombamento**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Localização do Bem a Cancelar
1. Acesse: `SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Cancelar Tombamento`.
2. Preencha um dos filtros de busca:
   - **Tombamento:** Sequencial numérico de 10 dígitos (ex.: `0000078120`).
   - **Processo:** Número do processo de compra ou doação.
   - **Nota Fiscal:** Número da nota fiscal que originou a entrada.
3. Clique em **[Buscar]**.

### Passo 2 — Conferência e Seleção
1. Na lista de resultados encontrados, confira atentamente:
   - Número de Tombamento e Denominação do item.
   - Unidade Atual e Responsável.
   - Valor Contábil de Aquisição.
2. Marque a caixa de seleção ao lado do item a ser cancelado.
3. Clique no botão **[Continuar]**.

### Passo 3 — Justificativa e Autenticação Obrigatória
1. O sistema exibirá os dados consolidados do tombamento.
2. Preencha os campos mandatórios:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Processo Administrativo** | Sim | Digite o número do processo SIPAC que autoriza a anulação (ex.: `23041.XXXXXX/2026-XX`). |
| **Motivo do Cancelamento** | Sim | Justificativa minuciosa para auditoria (ex.: *Cadastro em duplicidade com o tombo 0000078119 decorrente da Nota Fiscal 1245*). |
| **Senha do Usuário** | Sim | Senha institucional de acesso para homologação no log de auditoria. |

3. Clique no botão **[Confirmar Cancelamento]**.

> [!CAUTION]
> O cancelamento de tombamento estorna o valor financeiro do Relatório Mensal de Bens (RMB) e retira imediatamente o item da carga patrimonial. O número de tombo cancelado **não pode ser reutilizado** para outro bem para manter a rastreabilidade da auditoria.

4. Imprima o **Comprovante de Cancelamento de Tombamento** e junte aos autos do processo.

---

## 7. Perguntas Frequentes & Erros Comuns

> [!WARNING]
> **P: O sistema impede o cancelamento informando: "O bem possui movimentações registradas". O que fazer?**  
> **R:** Acesse `Patrimônio Móvel > Movimentações > Bens > Estornar Movimentação` e cancele as transferências intermediárias até que o bem retorne à unidade original de tombamento.

> [!NOTE]
> **P: O que acontece com o saldo financeiro do bem cancelado?**  
> **R:** O valor contábil original é lançado automaticamente na coluna de estornos/saídas do RMB do mês corrente.

---

## 8. Legislação & Normativas Vinculadas
- **Lei Federal nº 4.320/1964 (Art. 85):** Normas de escrituração contábil e controle patrimonial.
- **Decreto nº 9.373/2018:** Responsabilidade pela gestão de bens móveis permanentes.
- **Portaria STN nº 548/2015:** Ajustes e conciliação de saldos patrimoniais com o SIAFI.

