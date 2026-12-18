# Almoxarifado — Atendimento de Requisições e Baixa de Estoque

## 1. Identificação da Rotina
- **Código:** `TUT-ALM-02`
- **Módulo SIPAC:** Almoxarifado
- **Perfil Exigido:** Almoxarife / Gestor de Almoxarifado
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores responsáveis pela gestão de almoxarifados do IFAL na triagem, conferência de estoque, separação física, atendimento total ou parcial e entrega com emissão do **Termo de Recebimento de Materiais**, garantindo a conciliação automática do estoque contábil e físico da instituição.

---

## 3. Pré-requisitos
1. Usuário com perfil de **Almoxarife** habilitado no SIPAC.
2. Existência de requisições de material enviadas pelas unidades vinculadas.
3. Estoque físico disponível nas prateleiras compatível com a quantidade solicitada.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Módulo Almoxarifado]) --> B[Acessar Requisições > Atender Requisições]
    B --> C[Consultar Requisições com Status 'ENVIADA']
    C --> D[Selecionar Requisição para Triagem]
    D --> E[Conferir Saldo de Estoque e Posição na Prateleira]
    E --> F{Atendimento Total ou Parcial?}
    F -- Total --> G[Confirmar Quantidades Atendidas Iguais às Solicitadas]
    F -- Parcial / Falta --> H[Ajustar Quantidades Atendidas e Inserir Motivo]
    G --> I[Gerar Ordem de Separação / Guia de Entrega]
    H --> I
    I --> J[Efetuar Entrega Física dos Materiais ao Requisitante]
    J --> K[Colher Assinatura no Termo de Recebimento]
    K --> L[Efetivar Baixa no SIPAC: Baixa Imediata no Estoque]
    L --> M([Fim: Requisição ATENDIDA / Finalizada])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Almoxarifado** > **Requisições** > **Atender Requisições**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Consulta de Requisições Pendentes
1. Acesse o menu `Almoxarifado > Requisições > Atender Requisições`.
2. Filtre por:
   - **Almoxarifado:** Selecione o almoxarifado sob sua gestão;
   - **Status:** *Enviada*;
   - **Período da Solicitação:** Opcional.
3. Clique em **[Buscar]**. O sistema apresentará a lista cronológica das requisições aguardando despacho.
4. Clique no ícone **Atender** (ícone de prancheta verde) da requisição desejada.

---

### Passo 2 — Separação e Definição das Quantidades Atendidas
O sistema exibirá a relação dos itens requeridos pela unidade:

| Coluna | Descrição |
| :--- | :--- |
| **Material** | Código e descrição padronizada do produto. |
| **Qtd. Solicitada** | Quantidade pedida pelo requisitante. |
| **Saldo em Estoque** | Quantidade real disponível no almoxarifado. |
| **Qtd. a Atender** | Campo editável onde o almoxarife informa o montante liberado. |

1. **Atendimento Total:** Se houver estoque suficiente e a quantidade estiver condizente com a política de consumo, mantenha a quantidade solicitada.
2. **Atendimento Parcial:** Se o estoque estiver reduzido ou necessitar de fracionamento para rateio com outras unidades, altere para a quantidade disponível.
3. **Item Não Atendido (Qtd = 0):** Se o item estiver esgotado ou avariado, informe `0` e preencha a justificativa no campo de observação.

Clique em **[Gravar Separação / Atendimento]**.

---

### Passo 3 — Emissão da Guia e Entrega Física dos Materiais
1. Clique no botão **[Imprimir Guia de Fornecimento / Termo de Recebimento]**.
2. A guia lista todos os itens, quantidades atendidas, valor contábil de saída e os campos para identificação do recebedor.
3. Separe fisicamente os itens nas prateleiras do depósito.
4. Quando o portador da unidade comparecer para a retirada:
   - Confira visualmente cada item junto com o servidor;
   - Colha a assinatura física ou solicite a confirmação eletrônica via SIPAC no **Termo de Recebimento**.

---

### Passo 4 — Confirmação e Baixa Contábil no Estoque
Após a entrega física:
1. No SIPAC, clique em **[Finalizar Atendimento / Efetivar Baixa]**.
2. O sistema:
   - Debita imediatamente as quantidades do saldo de estoque do almoxarifado (`almoxarifado.estoque`);
   - Gera os registros de movimentação de saída por requisição (`almoxarifado.movimento_estoque`);
   - Altera o status da requisição para **ATENDIDA**.

> [!IMPORTANT]
> A finalização do atendimento gera a movimentação contábil automática na conta contábil de almoxarifado no Relatório Mensal de Almoxarifado (RMA), debitando o saldo contábil da instituição e apropriando a despesa ao centro de custos da unidade.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: O que acontece com a quantidade que não foi atendida em um pedido parcial?**  
> **R:** O saldo não atendido é cancelado automaticamente pelo SIPAC, não gerando pendência de entrega futura (backorder). Caso a unidade ainda necessite do material quando houver reposição de estoque, ela deverá emitir uma nova requisição.

> [!WARNING]
> **P: O requisitante não compareceu para retirar o material após a separação. Como proceder?**  
> **R:** Se os materiais não forem retirados no prazo regulamentar do IFAL (geralmente 5 dias úteis), o almoxarife deve utilizar a ação **Cancelar Separação / Estornar**, devolvendo os itens ao saldo disponível das prateleiras.

---

## 8. Legislação & Normativas Vinculadas
- **Manual de Contabilidade Aplicada ao Setor Público (MCASP):** Normas de reconhecimento e baixa de estoques públicos.
- **Instrução Normativa SEDAP nº 205/1988:** Organização e procedimentos operacionais de almoxarifados federais.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela de Atendimento:** `almoxarifado.requisicao_material` (atualização de status)
- **Itens Atendidos:** `almoxarifado.item_requisicao` (campo `quantidade_atendida`)
- **Tabela de Movimentação Contábil:** `almoxarifado.movimento_estoque`
- **Saldo Atualizado:** `almoxarifado.estoque` (campo `quantidade_atual`).

