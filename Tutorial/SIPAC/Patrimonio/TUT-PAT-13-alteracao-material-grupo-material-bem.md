# Patrimônio Móvel — Alteração de Material e Grupo de Material de Bem Tombado

> **Sistema:** `SIPAC` (Sistema Integrado de Patrimônio, Administração e Contratos)  
> **Módulo:** `Patrimônio Móvel`  
> **Submódulo:** `Gerência > Alterações > Bem` / `Cadastros > Material > Consultar Material` / `Liquidação (Nota Fiscal)`  
> **Perfil Alvo:** `Gestor de Patrimônio / Agente Patrimonial / Suporte Técnico (DTI / ESIG)`  
> **Código:** `TUT-PAT-13`  
> **Caminho no SIPAC:**  
> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Gerência** > **Alterações** > **Bem**

---

## 1. Objetivo & Regra de Negócio no SIPAC

Orientar os gestores patrimoniais e a equipe técnica (DTI) do Instituto Federal de Alagoas (IFAL) sobre como **alterar o Material e, consequentemente, o Grupo de Material** associado a bens patrimoniais já tombados (ex.: solicitação do Campus Viçosa para ajuste do grupo de material dos bens `0000210315`, `0000210316` e `0000210317` para o material `5210000000137 — TABULEIRO`, Grupo `5210 — APARELHOS E EQUIP. PARA ESPORTES E DIVERSOES`).

> [!IMPORTANT]
> **O Grupo de Material NÃO é alterado isoladamente no bem:**  
> No SIPAC, o **Grupo de Material** (conta contábil patrimonial, ex.: `5210`) é herdado automaticamente do **Material** (`patrimonio.bem.id_material`) vinculado ao bem. Portanto, para trocar o Grupo de Material de um bem, é obrigatório trocar o **Material** associado a ele por um material cadastrado no grupo de destino correto.

> [!WARNING]
> **Regra Crítica — Quando é possível alterar pela Tela vs. Quando exige Script SQL (DTI/ESIG):**
> 1. **Bens tombados via `OUTROS TIPOS DE ENTRADA`** *(sem vínculo travado em Nota Fiscal de Empenho)*: o campo **Material** aparece **editável** na tela `Gerência > Alterações > Bem`, permitindo alterar diretamente pela interface (exceto se houver registro correspondente na Liquidação que também precise ser sincronizado).
> 2. **Bens tombados via `EMPENHO` / vinculados a Nota Fiscal liquidada (`liquidacao.item_nota_fiscal`)**: o campo **Material** aparece **bloqueado (somente leitura)** na tela `Alterar Bem`. Para preservar a integridade contábil entre Patrimônio e Liquidação, é necessário **anular o tombamento** (quando permitido pelo fechamento contábil) ou **abrir chamado técnico à DTI / ESIG** para execução de script SQL sincronizado em `patrimonio.bem` e `liquidacao.item_nota_fiscal`.

```mermaid
flowchart TD
    A["Solicitação de alteração de Grupo de Material\n(Ex.: Tombos 0000210315, 0000210316, 0000210317)"] --> B["1. Consultar o código do Material correto no Catálogo\nCadastros > Material > Consultar Material\n(Ex.: 5210000000137 - Grupo 5210)"]
    B --> C["2. Acessar: Patrimônio Móvel > Gerência > Alterações > Bem\ne buscar pela faixa de tombamento"]
    C --> D{"Campo 'Material' está editável\nna tela Alterar Bem?"}
    D -- "Sim (OUTROS TIPOS DE ENTRADA\nsem vínculo em NF)" --> E["Digitar o código/nome do novo Material,\nconferir Grupo/Descritores e confirmar"]
    D -- "Não (EMPENHO / Bloqueado)\nou possui NF na Liquidação" --> F{"É possível anular\no tombamento?"}
    F -- "Sim (mês aberto)" --> G["Bens > Tombamento > Anular Tombamento\ne retomar com o Material correto"]
    F -- "Não (NF liquidada / mês fechado)" --> H["Abrir chamado DTI / ESIG com:\n- Tombamentos\n- Código do novo Material\n- Script SQL em patrimonio.bem +\n  liquidacao.item_nota_fiscal + Backup"]
```

---

## 2. Pré-requisitos

- Acesso ao módulo **Patrimônio Móvel** no **SIPAC** (`Módulos > Patrimônio Móvel`).
- Permissão de **Gestor de Patrimônio** para acessar `Gerência > Alterações > Bem`.
- Número(s) de tombamento do(s) bem(ns) a ajustar (ex.: `0000210315`, `0000210316`, `0000210317`).
- Código do **Material de destino** já cadastrado no **Grupo de Material** correto (ex.: `5210000000137`).

---

## 3. Passo a Passo Operacional (com Telas Reais do SIPAC IFAL)

### Passo 1 — Conferir o Material e o Grupo de Material de Destino no Catálogo
Antes de alterar o bem ou abrir chamado técnico, confirme no catálogo do SIPAC o código exato do material que pertence ao **Grupo de Material** desejado:
1. Acesse **Patrimônio Móvel** > aba **Cadastros** > **Tombamento > Material > Consultar Material**.
2. Pesquise pelo código ou denominação (ex.: `5210000000137` — `TABULEIRO`) e verifique o campo **Grupo de Material** (`5210 - APARELHOS E EQUIP. PARA ESPORTES E DIVERSOES`).

![Tela real do SIPAC — Detalhes do Material 5210000000137 no Catálogo exibindo Grupo de Material 5210](../imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo05_consultar_material_catalogo.png)

---

### Passo 2 — Acessar `Gerência > Alterações > Bem`
1. No menu principal do **Módulo de Patrimônio Móvel**, clique na aba **Gerência**.
2. Na coluna da esquerda, em **Alterações**, clique em **Bem**.

> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Gerência** > **Alterações** > **Bem**

![Tela real do SIPAC — Módulo de Patrimônio Móvel, aba Gerência, seção Alterações > Bem](../imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo01_menu_gerencia_alterar_bem.png)

---

### Passo 3 — Localizar os Bens pela Faixa de Tombamento
1. Na tela de consulta de **Alterar Bem**, informe a **Faixa de Tombamento** (ex.: `210315` a `210317`) e clique em **[Buscar]**.
2. Confira na listagem a **Unidade Responsável** (`COOR DE SUPRIMENTOS/CVIC`), o **Grupo de Material** atual (`5210`) e clique no ícone **Alterar Bem** (à direita da linha).

![Tela real do SIPAC — Resultado da busca por faixa de tombamento 210315 a 210317 em Alterar Bem](../imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo02_consultar_bem_faixa.png)

---

### Passo 4 — Cenário A: Alterar o Material pela Tela (Tipo de Aquisição `OUTROS TIPOS DE ENTRADA`)
Quando o bem foi tombado como **`OUTROS TIPOS DE ENTRADA`** (sem travamento de Empenho/NF), o campo **Material** aparece como caixa de texto com *autocomplete*:
1. Apague o valor antigo no campo **Material** e digite o código ou nome do material correto (ex.: `5210000000137` — `TABULEIRO (5210000000137)`).
2. Selecione o item sugerido na lista suspensa. Ao sair do campo, o SIPAC atualizará automaticamente o **Grupo de Material** e os **Descritores** correspondentes.
3. Revise **Denominação**, **Especificação** e **Descritores** e clique em **[Continuar >>]** para confirmar a alteração.

![Tela real do SIPAC — Edição do bem 0000210315 (OUTROS TIPOS DE ENTRADA) com o campo Material editável](../imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo03_alterar_bem_editavel.png)

---

### Passo 5 — Cenário B: Campo `Material` Bloqueado (Tipo de Aquisição `EMPENHO` / Nota Fiscal)
Quando o bem foi tombado a partir de **`EMPENHO`** (vinculado a Nota Fiscal liquidada — exibindo **Data Emissão Nota Fiscal** e **Data Atesto Nota Fiscal**), o SIPAC **bloqueia o campo `Material` como somente leitura** para impedir divergência contábil entre Patrimônio e Liquidação:

![Tela real do SIPAC — Edição do bem 0000209002 (EMPENHO) mostrando o campo Material bloqueado somente leitura](../imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo04_alterar_bem_empenho_bloqueado.png)

Nessa situação (ou quando o bem possui item correspondente em `liquidacao.item_nota_fiscal` que também precisa ser corrigido):
1. **Alternativa operacional (mês aberto):** avaliar com a Contabilidade/Patrimônio se é possível executar `Bens > Tombamento > Anular Tombamento` e refazer o tombamento com o material correto.
2. **Alternativa via Chamado Técnico (DTI / ESIG):** abrir chamado informando:
   - Números de tombamento dos bens (ex.: `0000210315`, `0000210316`, `0000210317`);
   - Unidade/Campus solicitante (ex.: `Campus Viçosa`);
   - Código do material de destino correto (ex.: `5210000000137`);
   - Indicação de que a alteração deve refletir também nos itens das **Notas Fiscais** vinculadas na Liquidação.

---

## 4. Procedimento Técnico em Banco de Dados (Referência DTI / ESIG)

> [!CAUTION]
> **Uso exclusivo da DTI / DBA / Equipe ESIG:**  
> Alterações diretas no PostgreSQL devem ser executadas somente mediante chamado formal, validação em homologação e geração prévia de **script de backup (rollback)** contendo o `id_material` original.

Quando a alteração exige sincronismo entre o **Patrimônio Móvel** e a **Liquidação (Notas Fiscais)**, o ajuste é feito nas tabelas `patrimonio.bem` e `liquidacao.item_nota_fiscal`, conforme exemplo real aplicado ao chamado do Campus Viçosa (troca do `id_material` antigo `1653829648` para o novo `1653636614` — código `5210000000137`):

```sql
-- =====================================================================
-- 1. SCRIPT DE EXECUÇÃO (Atualização sincronizada: Bem + Item de NF)
-- =====================================================================
BEGIN;

UPDATE patrimonio.bem SET id_material = 1653636614 WHERE id = 691683; -- Tombo 0000210315
UPDATE patrimonio.bem SET id_material = 1653636614 WHERE id = 691684; -- Tombo 0000210316
UPDATE patrimonio.bem SET id_material = 1653636614 WHERE id = 691685; -- Tombo 0000210317

UPDATE liquidacao.item_nota_fiscal SET id_material = 1653636614 WHERE id = 65669;
UPDATE liquidacao.item_nota_fiscal SET id_material = 1653636614 WHERE id = 65670;
UPDATE liquidacao.item_nota_fiscal SET id_material = 1653636614 WHERE id = 66088;

COMMIT;

-- =====================================================================
-- 2. SCRIPT DE BACKUP / ROLLBACK (Restauração do id_material anterior)
-- =====================================================================
BEGIN;

UPDATE patrimonio.bem SET id_material = 1653829648 WHERE id = 691683;
UPDATE patrimonio.bem SET id_material = 1653829648 WHERE id = 691684;
UPDATE patrimonio.bem SET id_material = 1653829648 WHERE id = 691685;

UPDATE liquidacao.item_nota_fiscal SET id_material = 1653829648 WHERE id = 65669;
UPDATE liquidacao.item_nota_fiscal SET id_material = 1653829648 WHERE id = 65670;
UPDATE liquidacao.item_nota_fiscal SET id_material = 1653829648 WHERE id = 66088;

COMMIT;
```

---

## 5. Mapeamento no Banco de Dados (PostgreSQL)

| Tabela (`patrimonio` / `liquidacao` / `comum`) | Coluna Física | Descrição / Relação |
| :--- | :--- | :--- |
| `patrimonio.bem` | `id` | **PK** do bem patrimonial (ex.: `691683`, `691684`, `691685`) |
| `patrimonio.bem` | `num_tombamento` | Número de tombamento (ex.: `210315`, `210316`, `210317`) |
| `patrimonio.bem` | `id_material` | **FK** para `comum.material(id_material)` — define o Material e o Grupo de Material do bem |
| `liquidacao.item_nota_fiscal` | `id` | **PK** do item na Nota Fiscal liquidada (ex.: `65669`, `65670`, `66088`) |
| `liquidacao.item_nota_fiscal` | `id_material` | **FK** para `comum.material(id_material)` — deve permanecer sincronizado com `patrimonio.bem` |
| `comum.material` | `codigo` / `id_material` | Código do catálogo (ex.: `5210000000137`, ID `1653636614`) vinculado ao `id_grupo_material` (`5210`) |

---

## 6. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Existe um campo "Grupo de Material" para trocar diretamente no bem?**  
> **R:** Não. O Grupo de Material é determinado automaticamente pelo **Material** associado ao bem. Para corrigir o grupo, altera-se o **Material** do bem para um item do catálogo pertencente ao grupo desejado.

> [!WARNING]
> **P: Por que em alguns bens o campo `Material` aparece editável e em outros aparece bloqueado?**  
> **R:** Depende do **Tipo de Aquisição**. Bens tombados por `OUTROS TIPOS DE ENTRADA` permitem edição do campo `Material` na tela `Gerência > Alterações > Bem`. Já bens tombados via `EMPENHO` (com Nota Fiscal liquidada) bloqueiam o campo na interface para evitar inconsistência contábil, exigindo anulação do tombamento ou ajuste técnico sincronizado em `patrimonio.bem` e `liquidacao.item_nota_fiscal`.

> [!TIP]
> **P: Se o ajuste for feito via chamado técnico (SQL), por que é obrigatório atualizar também `liquidacao.item_nota_fiscal`?**  
> **R:** Porque o Relatório de Movimentação de Bens (**RMB**) e a conciliação contábil cruzam os bens tombados com os itens das notas fiscais liquidadas. Atualizar apenas `patrimonio.bem` deixaria a Nota Fiscal apontando para o grupo de material antigo.
