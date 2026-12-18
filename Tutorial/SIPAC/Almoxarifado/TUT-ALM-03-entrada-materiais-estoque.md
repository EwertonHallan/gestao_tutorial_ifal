# Almoxarifado — Entrada de Materiais por Nota Fiscal e Regularização de Estoque

## 1. Identificação da Rotina
- **Código:** `TUT-ALM-03`
- **Módulo SIPAC:** Almoxarifado
- **Perfil Exigido:** Almoxarife / Fiscal de Contrato / Gestor de Almoxarifado
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os gestores de almoxarifado do IFAL no procedimento de **Entrada de Materiais de Consumo** decorrentes de entrega por fornecedores mediante Nota Fiscal Eletrônica (NF-e) vinculada a Empenho/Contrato, bem como a realização de **Ajustes de Regularização e Inventário** de estoque físico, garantindo a correspondência fidedigna entre os registros contábeis do SIAFI e o saldo das prateleiras.

---

## 3. Pré-requisitos
1. Usuário com perfil de **Almoxarife**.
2. Nota Fiscal Eletrônica (DANFE) emitida pelo fornecedor com respectiva chave de acesso de 44 dígitos.
3. Nota de Empenho emitida no SIPAC/SIAFI correspondente à despesa de compra dos materiais.
4. Termo de Recebimento Provisório emitido no momento da conferência física dos volumes.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Recebimento da Carga e NF-e]) --> B[Acessar Almoxarifado > Entradas > Cadastrar Entrada por Nota Fiscal]
    B --> C[Informar Chave de Acesso / Dados da NF-e e Fornecedor]
    C --> D[Vincular Número da Nota de Empenho]
    D --> E[Conferir Itens Faturados vs Itens Entregues]
    E --> F{Houve divergência quantitativa ou avaria?}
    F -- Sim --> G[Registrar Recebimento Parcial e Notificar Fornecedor]
    F -- Não --> H[Atestar Recebimento Definitivo na NF]
    G --> I[Informar Lote, Validade e Valor Unitário dos Itens Aceitos]
    H --> I
    I --> J[Confirmar Entrada no Sistema]
    J --> K[Estoque das Prateleiras Atualizado Automaticamente]
    K --> L[Lançamento Contábil no RMA / Liquidação no SIPAC]
    L --> M([Fim: Materiais Disponíveis para Requisição])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Almoxarifado** > **Entradas** > **Cadastrar Entrada por Nota Fiscal**  
> *(Para Ajustes/Inventário)*: **SIPAC** > **Módulos** > **Almoxarifado** > **Estoque** > **Ajuste de Estoque**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Identificação da Nota Fiscal e Empenho
Acesse `Almoxarifado > Entradas > Cadastrar Entrada por Nota Fiscal`.

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Almoxarifado de Entrada** | Sim | Selecione o almoxarifado físico onde os produtos foram estocados. |
| **Chave de Acesso da NF-e** | Sim | Chave de 44 dígitos impressa no DANFE (permite importação automática do XML). |
| **Número e Série da NF** | Sim | Identificação da nota fiscal emitida pela empresa. |
| **Data de Emissão da NF** | Sim | Data registrada pelo fornecedor (`DD/MM/AAAA`). |
| **CNPJ do Fornecedor** | Sim | Carregado automaticamente pela chave ou digitado manualmente. |
| **Número do Empenho** | Sim | Número do empenho orçamentário vinculado à compra (ex.: `2026NE000142`). |

Clique no botão **[Continuar]**.

---

### Passo 2 — Associação dos Itens da NF ao Catálogo e Estoque
O SIPAC exibirá a relação dos itens constantes no empenho para conciliação com os itens faturados:

1. **Conferência Física:** Verifique se as marcas, especificações e quantidades entregues pelo caminhão correspondem rigorosamente ao contratado.
2. Para cada item recebido com sucesso:
   - Informe a **Quantidade Recebida**;
   - Se aplicável (ex.: reagentes químicos, gêneros alimentícios, medicamentos veterinários), informe o **Número do Lote** e a **Data de Validade**;
   - Confira o **Valor Unitário Líquido** e o valor total do item.
3. Se algum item foi rejeitado na inspeção física:
   - Marque o item como *Rejeitado / Pendente*;
   - Descreva a não conformidade no campo de observação da ocorrência.

---

### Passo 3 — Finalização da Entrada e Emissão do Termo de Recebimento Definitivo
1. Confira o valor total da entrada com o valor total da Nota Fiscal.
2. Anexe o arquivo PDF da nota fiscal e o atesto assinado pela comissão de recebimento ou fiscal do contrato.
3. Clique em **[Confirmar Entrada de Materiais]**.
4. O sistema emitirá a mensagem de sucesso com o **Comprovante de Entrada no Almoxarifado**.
5. O saldo de cada produto é acrescido imediatamente na tabela `almoxarifado.estoque`, com recalculo do Custo Médio Ponderado.
6. A nota é liberada no SIPAC para a Coordenadoria de Contabilidade e Finanças realizar a fase de **Liquidação da Despesa**.

---

### Passo 4 — Ajustes de Estoque e Inventário (Rotina Periódica)
Quando a comissão de inventário do almoxarifado constatar divergências físicas:
1. Acesse `Almoxarifado > Estoque > Ajuste de Estoque`.
2. Selecione o motivo do ajuste: *Avaria/Quebra*, *Prazo de Validade Vencido*, *Ajuste de Sobra por Contagem Física* ou *Ajuste de Falta por Contagem*.
3. Justifique formalmente o processo administrativo de apuração.
4. Salve a regularização para harmonizar o saldo físico e contábil.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!CAUTION]
> **P: O que fazer se o valor unitário da nota fiscal divergir em centavos do valor do empenho?**  
> **R:** O sistema SIPAC possui trava de conciliação fiscal com o SIAFI. Diferenças de centavos por arredondamento devem ser informadas no campo de *Ajuste de Arredondamento* do formulário para que o valor total bata rigorosamente com o documento fiscal.

> [!NOTE]
> **P: Um material permanente foi entregue junto com materiais de consumo na mesma nota. Como registrar?**  
> **R:** A nota deve ter seus itens desmembrados: os itens de consumo dão entrada pelo módulo de Almoxarifado (`TUT-ALM-03`), enquanto os itens permanentes dão entrada pelo módulo de Patrimônio Móvel (`TUT-PAT-01`).

---

## 8. Legislação & Normativas Vinculadas
- **Lei nº 14.133/2021:** Art. 140 (Recebimento provisório e definitivo de compras e obras públicas).
- **Manual SIAFI / MCASP:** Lançamento de ingressos orçamentários e extraorçamentários de materiais em depósito.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela de Entrada:** `almoxarifado.entrada_material`
- **Itens da Entrada:** `almoxarifado.item_entrada_material`
- **Movimentação do Depósito:** `almoxarifado.movimento_estoque`
- **Saldo Atual:** `almoxarifado.estoque`.

