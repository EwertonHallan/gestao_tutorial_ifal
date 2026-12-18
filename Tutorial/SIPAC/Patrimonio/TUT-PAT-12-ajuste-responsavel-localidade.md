# Patrimônio Móvel — Ajuste de Responsável pela Localidade (Local) no Inventário

> **Sistema:** `SIPAC` (Sistema Integrado de Patrimônio, Administração e Contratos)  
> **Módulo:** `Patrimônio Móvel`  
> **Submódulo:** `Cadastros > Localidade` / `Levantamento Patrimonial (Inventário)`  
> **Perfil Alvo:** `Gestor de Patrimônio / Presidente ou Membro da Comissão de Inventário / Agente Setorial`  
> **Código:** `TUT-PAT-12`  
> **Caminho no SIPAC:**  
> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Cadastros** > **Localidade** > **Listar/Alterar**

---

## 1. Objetivo & Contexto do Problema no Inventário

Orientar os gestores patrimoniais e comissões de inventário do Instituto Federal de Alagoas (IFAL) sobre como **identificar e ajustar o Responsável pela Localidade (Local)** quando, durante o **Levantamento Patrimonial (Inventário)**, a localidade aparece sem responsável ativo ou com a **Data Final de Vigência expirada**.

No SIPAC, o bem pertence a uma **Unidade** e fica associado a uma **Localidade**:
1. **Unidade Responsável:** setor detentor da carga patrimonial (ex.: `COORD DE TECNOLOGIA DA INFORMACAO/CMAC (11.02.08.06.05)`, cujo chefe é `LEONARDO GEORGE SANTOS XAVIER — Mat. 2410506`).
2. **Localidade Vinculada à Unidade:** sala ou espaço físico onde os bens estão alocados (ex.: `BPRI-T-16 - ARQUIVO CTI (11.02.08.06.05.02)`).

> [!WARNING]
> **Por que o problema ocorre mesmo com a Unidade tendo chefe ativo?**  
> Mesmo quando a Unidade já possui um responsável vigente, cada **Localidade** vinculada mantém o seu próprio registro de **Responsável pela Localidade** com **Data Inicial de Vigência** e **Data Final de Vigência**. Quando a **Data Final de Vigência** expira (ex.: vencida em `26/11/2026`), as colunas **Responsável** e **Início/Término da Vigência** ficam vazias (`-`) na listagem de localidades, gerando divergência de responsabilidade no inventário dos bens daquela sala.

```mermaid
flowchart TD
    A["1. Levantamento Patrimonial / Inventário\nUnidade COORD DE TECNOLOGIA DA INFORMACAO/CMAC (11.02.08.06.05)\nLocalidade BPRI-T-16 - ARQUIVO CTI (11.02.08.06.05.02)"] --> B["2. Acessar: Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar"]
    B --> C["3. Pesquisar a Localidade pelo Nome\n(ex.: BPRI-T-16 - ARQUIVO CTI) e clicar em [Buscar]"]
    C --> D["4. Em LOCALIDADES ENCONTRADAS, clicar no 2º ícone\n[Alterar Responsável da Localidade]"]
    D --> E{"Responsável já existe com\nData Final Vigência expirada?"}
    E -- "Sim (ex.: 26/11/2026)" --> F["Clicar no ícone [Alterar Responsável]\ne alterar para uma nova data futura"]
    E -- "Incluir novo responsável" --> G["Preencher 'DADOS DO NOVO RESPONSÁVEL'\n(Responsável, Vigência, Observação, Arquivo) e confirmar"]
    F --> H["Repetir o mesmo procedimento para as demais localidades"]
    G --> H
```

---

## 2. Pré-requisitos

- Acesso ao módulo **Patrimônio Móvel** no **SIPAC** (`Módulos > Patrimônio Móvel`).
- Permissão administrativa para alterar dados de localidades e responsáveis (Gestor de Patrimônio / Agente autorizado).
- Identificação do nome ou código da localidade com pendência no inventário (ex.: `11.02.08.06.05.02 - BPRI-T-16 - ARQUIVO CTI`).

---

## 3. Passo a Passo Operacional (com Telas Reais do SIPAC IFAL)

### Passo 1 — Identificar a Unidade, a Localidade e seus Bens no Levantamento Patrimonial
No **Levantamento Patrimonial** (`PATRIMÔNIO MÓVEL > LEVANTAMENTO PATRIMONIAL`, ex.: Formulário `Nº 337/2026`), verifique que o bem pertence à unidade `COORD DE TECNOLOGIA DA INFORMACAO/CMAC (11.02.08.06.05)` (chefe `LEONARDO GEORGE SANTOS XAVIER — Mat. 2410506`), mas está alocado na localidade `BPRI-T-16 - ARQUIVO CTI (11.02.08.06.05.02)`:

![Tela real do SIPAC — Dados Gerais do Formulário de Levantamento Patrimonial Nº 337/2026](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo01_levantamento.png)

Abaixo, na grade **BENS INFORMADOS**, são listados os diversos bens vinculados a essa localidade (computadores, tablets, armários, monitores, etc.):

![Tela real do SIPAC — Grade Bens Informados na localidade BPRI-T-16 - ARQUIVO CTI](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo02_bens_informados.png)

---

### Passo 2 — Conferir a Localidade no Inventário Patrimonial
Na tela `PATRIMÔNIO MÓVEL > INVENTÁRIO PATRIMONIAL`, é possível consultar os bens da sala filtrando por **Unidade Gestora Patrimonial** (ex.: `C-MACEIO`) e **Localidade** (`11.02.08.06.05.02 - BPRI-T-16 - ARQUIVO CTI`):

![Tela real do SIPAC — Critérios de consulta do Inventário Patrimonial por Localidade](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo03_inventario_criterios.png)

---

### Passo 3 — Acessar o Cadastro de Localidade (`Cadastros > Localidade > Listar/Alterar`)
1. No menu principal do **Módulo de Patrimônio Móvel**, clique na aba **Cadastros**.
2. Na coluna da direita, localize o grupo **Localidade** e clique em **Listar/Alterar** (conforme indicado pela seta vermelha):

> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Cadastros** > **Localidade** > **Listar/Alterar**

![Tela real do SIPAC — Menu Módulo de Patrimônio Móvel, aba Cadastros, Localidade > Listar/Alterar](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo04_menu_cadastros_localidade.png)

---

### Passo 4 — Pesquisar a Localidade a ser Ajustada
Na tela **PATRIMÔNIO MÓVEL > LISTAR/ALTERAR LOCALIDADE DE BEM**:
1. Em **CRITÉRIOS DA BUSCA**, marque a caixa **Nome** e informe o nome da localidade (ex.: `BPRI-T-16 - ARQUIVO CTI`).
2. Mantenha **FORMATO SAÍDA** em **Tela**.
3. Clique no botão **[Buscar]** (indicado pela seta vermelha).

| Filtro de Busca | Exemplo Utilizado | Observação |
| :--- | :--- | :--- |
| **Nome** | `BPRI-T-16 - ARQUIVO CTI` | Marque o checkbox ao lado de **Nome** |
| **Código** | `11.02.08.06.05.02` | Opcional: busca direta pelo código hierárquico |
| **Unidade Responsável** | `COORD DE TECNOLOGIA DA INFORMACAO/CMAC` | Lista todas as salas vinculadas ao setor |
| **Localidades com Divergência de Responsabilidade** | *(Opcional — checkbox)* | Útil durante o inventário para localizar todas as salas com pendência |
| **FORMATO SAÍDA** | `Tela` | Mantido em **Tela** para habilitar os ícones de ação |

![Tela real do SIPAC — Critérios da Busca em Listar/Alterar Localidade de Bem e resultado encontrado](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo05_pesquisar_localidade.png)

---

### Passo 5 — Clicar em `Alterar Responsável da Localidade`
Na tabela **LOCALIDADES ENCONTRADAS (1)**, observe que a coluna **Responsável** está vazia e **Término da Vigência** exibe `-`.
Na coluna de ações à direita da linha, clique no **2º ícone** (**Alterar Responsável da Localidade**, indicado pela seta vermelha):
- *Legenda da tela:* `Alterar Localidade` (1º ícone) | **`Alterar Responsável da Localidade`** (2º ícone) | `Histórico Responsáveis da Localidade` (3º ícone / lupa).

![Tela real do SIPAC — Destaque para o ícone Alterar Responsável da Localidade na tabela Localidades Encontradas](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo06_alterar_responsavel_icone.png)

---

### Passo 6 — Verificar a Vigência Expirada e Atualizar Data Final ou Incluir Novo Responsável
Na tela **PATRIMÔNIO MÓVEL > ALTERAR DADOS DE RESPONSÁVEIS DE LOCALIDADE**, observe que o responsável já existe em **RESPONSÁVEIS ENCONTRADOS (1)** (`LEONARDO GEORGE SANTOS XAVIER (2410506)`), porém o problema é a **Data Final Vigência** que já expirou (`26/11/2026`, destacada em amarelo):

![Tela real do SIPAC — Responsáveis Encontrados exibindo Data Final Vigência expirada em 26/11/2026](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo07_vigencia_expirada.png)

Neste caso, você poderá **alterar esta data para uma nova data futura** (clicando no ícone **Alterar Responsável** à direita da linha) ou **incluir um novo responsável** no formulário **DADOS DO NOVO RESPONSÁVEL**:

![Tela real do SIPAC — Formulário Dados do Novo Responsável em Alterar Dados de Responsáveis de Localidade](../imagens/tut_pat_12/patrimonio_responsavel_localidade_passo08_dados_novo_responsavel.png)

| Campo | Obrigatório? | Instrução de Preenchimento |
| :--- | :---: | :--- |
| **Responsável** | Sim (`*`) | Digite o nome ou matrícula SIAPE do servidor responsável pela sala e selecione na lista |
| **Data Inicial de Vigência** | Sim (`*`) | Informe a data de início da responsabilidade (`DD/MM/AAAA`) |
| **Data Final de Vigência** | Não | Informe uma **nova data futura** válida para o término da responsabilidade |
| **Observação** | Não | Justificativa do ajuste ou referência de portaria (até 1000 caracteres) |
| **Arquivo** | Não | Clique em **[Procurar...]** para anexar portaria ou termo comprobatório, se houver |

Clique em **[Alterar Responsável]** para confirmar. Desta forma o problema estará resolvido; **faça este mesmo procedimento para as demais localidades** que apresentarem pendência.

---

## 4. Mapeamento no Banco de Dados (PostgreSQL)

| Tabela (`patrimonio` / `comum`) | Coluna Física | Descrição / Relação |
| :--- | :--- | :--- |
| `patrimonio.local_bem` | `id_local` | **PK** da localidade física vinculada aos bens |
| `patrimonio.local_bem` | `codigo` | Código hierárquico da sala (ex.: `11.02.08.06.05.02`) |
| `patrimonio.local_bem` | `denominacao` | Nome da localidade (ex.: `BPRI-T-16 - ARQUIVO CTI`) |
| `patrimonio.local_bem` | `id_unidade` | **FK** para `comum.unidade` (Unidade Responsável) |
| `patrimonio.levantamento_patrimonial` | `id_local` | **FK** para `patrimonio.local_bem` usada no inventário |
| `patrimonio.bem` | `id_local` | **FK** que associa cada bem tombado à localidade física |

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: A Unidade já possui um chefe cadastrado e ativo, mas a sala aparece vazia na coluna Responsável. Por quê?**  
> **R:** O SIPAC controla o **Responsável pela Unidade** separadamente do **Responsável pela Localidade**. Se a **Data Final Vigência** do responsável da localidade expirou (como `26/11/2026` no exemplo `BPRI-T-16 - ARQUIVO CTI`), a listagem deixa de exibir um responsável ativo. Basta abrir **Alterar Dados de Responsáveis de Localidade** e atualizar a data final para uma data futura ou incluir um novo responsável.

> [!TIP]
> **P: Como encontrar rapidamente todas as salas da minha unidade/campus que estão com esse problema durante o inventário?**  
> **R:** Na tela `Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar`, marque o filtro **Unidade Responsável** (ou **Unidade Gestora**) junto com a opção **`Localidades com Divergência de Responsabilidade`** e clique em **[Buscar]**. Em seguida, ajuste cada localidade listada usando o ícone **Alterar Responsável da Localidade**.
