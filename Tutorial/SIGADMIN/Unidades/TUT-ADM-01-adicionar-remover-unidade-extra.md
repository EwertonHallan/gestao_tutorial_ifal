# SIGAdmin — Adicionar e Remover Unidades Extras ao Usuário / Servidor

> **Sistema:** `SIGADMIN` (Sistema Integrado de Gestão da Administração e Comunicação)  
> **Módulo:** `Gestão de Unidades e Chefias` (`sigadmin_unidades`)  
> **Perfil Alvo:** `Administrador do SIGAdmin / Gestor de Segurança e Acesso`  
> **Código:** `TUT-ADM-01`  
> **URL do Sistema:** [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf)  
> **Caminho no SIGAdmin:**  
> **SIGAdmin** > **Portal da Administração** > **Gestão de Unidades** > **Responsável por Unidade** > **Adicionar/Remover Unidade Extra**

---

## 1. Objetivo & Visão Geral

Orientar os administradores e gestores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no procedimento de vinculação e desvinculação de **Unidades Extras** a usuários e servidores da instituição.

A atribuição de uma ou mais **Unidades Extras** permite que um servidor (docente ou técnico-administrativo) desempenhe funções e realize operações administrativas nos demais sistemas integrados do IFAL (**SIPAC**, **SIGRH** e **SIGAA**) em nome de setores diferentes da sua lotação de exercício original. Essa configuração é essencial para:
- Fiscais de contratos, fiscais de obras e gestores atuando em obras ou projetos de campi descentralizados (ex.: obras e comissões especiais);
- Servidores que realizam requisições de almoxarifado, compras ou reservas de veículos para setores ou campi avançados temporariamente;
- Chefias e coordenadores substitutos ou adjuntos vinculados a múltiplos setores simultaneamente.

---

## 2. Pré-requisitos & Permissões

- **Perfil de Acesso:** Usuário autenticado no SIGAdmin com papel de **Administrador Geral** ou **Gestor de Unidades**.
- **Servidor Ativo:** O servidor alvo deve possuir cadastro funcional ativo no SIGRH e conta de usuário criada no SIGAdmin.
- **Unidade Cadastrada:** A unidade a ser adicionada deve estar previamente cadastrada e ativa na estrutura organizacional do IFAL (`comum.unidade`).

---

## 3. Passo a Passo Operacional

### Passo 1: Localizar o Servidor / Usuário no SIGAdmin
1. Acesse o **SIGAdmin** através do link institucional [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf).
2. No menu superior horizontal, passe o mouse sobre **Gestão de Unidades** > selecione **Responsável por Unidade** > clique em **Adicionar/Remover Unidade Extra**.
3. Na tela de busca, informe os dados de identificação do servidor:
   - **Nome do Servidor** ou **CPF** ou **Login de Usuário**.
4. Clique em **Buscar** e, na listagem de resultados, clique no ícone de seleção (**Selecionar Usuário**) para abrir o painel de gerenciamento de unidades extras.

### Passo 2: Selecionar e Adicionar as Unidades Extras
1. O sistema exibirá o topo com os dados do usuário selecionado (exemplo: `EWERTON HALLAN DE LIMA SILVA - COORD DE DESENV DE SISTEMAS DE INF/PRDI (11.01.06.04.03)`).
2. No painel **SELECIONE AS UNIDADES**, localize o campo obrigatório:
   - **Unidade: \***: Digite parte do nome, da sigla ou do código da unidade (o sistema autocompleta automaticamente).  
     *Exemplo:* `COORDENACAO DE SUPRIMENTOS/CPIR (11.07.03.03)`.
3. Clique no botão **Adicionar**.
4. A unidade selecionada será inserida imediatamente na lista do painel inferior **UNIDADES EXTRAS ASSOCIADAS AO USUÁRIO**.
5. Repita o procedimento caso necessite vincular mais de uma unidade extra ao mesmo servidor.

> [!TIP]
> **Remoção de Unidade:** Se desejar revogar o vínculo de uma unidade extra já existente, basta clicar no ícone de lixeira (🗑️ **Remover Unidade**) na linha da unidade correspondente.

### Passo 3: Confirmar e Gravar as Alterações
1. Revise a lista de **UNIDADES EXTRAS ASSOCIADAS AO USUÁRIO**. Exemplo de unidades associadas:
   - `OBRA DO CAMPUS PIRANHAS/PRDI (11.01.06.06.05.03)` 🗑️
   - `COORDENACAO DE INFRAESTRUTURA, MANUTENCAO E TRANSPORTES/CPIR (11.07.03.01)` 🗑️
   - `COORDENACAO DE SUPRIMENTOS/CPIR (11.07.03.03)` 🗑️
   - `COORDENACAO DE MATERIAIS/CPIR (11.07.03.03.01)` 🗑️
2. Clique no botão **Confirmar** para efetivar as gravações no banco de dados.
3. O sistema exibirá a notificação de sucesso:  
   *"Operação realizada com sucesso! Unidades extras associadas ao usuário com êxito."*

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

No banco de dados relacional unificado PostgreSQL (schemas `comum` e `admin`), a vinculação de unidades extras reflete nas seguintes entidades:

| Tabela PostgreSQL | Coluna Chave | Descrição Técnica do Campo |
| :--- | :--- | :--- |
| `comum.usuario` | `id_usuario` | Identificador único do usuário no ecossistema SIG. |
| `comum.usuario` | `login` | Login institucional utilizado no acesso ao portal. |
| `comum.usuario` | `id_servidor` | Chave estrangeira que vincula o usuário ao cadastro funcional em `rh.servidor`. |
| `comum.unidade` | `id_unidade` | Chave primária da unidade organizacional do IFAL. |
| `comum.unidade` | `codigo_unidade` | Código hierárquico estruturado da unidade (ex.: `11.07.03.03`). |
| `comum.unidade` | `nome` | Nome oficial do setor ou coordenação. |
| `comum.unidade` | `sigla` | Sigla da unidade (ex.: `CPIR`, `PRDI`, `DTI`). |
| `admin.usuario_unidade_extra` | `id_usuario` | FK do usuário que recebeu a permissão de unidade extra. |
| `admin.usuario_unidade_extra` | `id_unidade` | FK da unidade extra vinculada ao usuário. |
| `admin.usuario_unidade_extra` | `data_cadastro` | Timestamp de auditoria do registro pelo administrador. |

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Qual a diferença entre Unidade de Lotação, Unidade de Exercício e Unidade Extra?**  
> **R:** A **Lotação** é a unidade de vínculo permanente do cargo do servidor (SIGRH). O **Exercício** é onde o servidor efetivamente desempenha suas atividades no dia a dia. A **Unidade Extra** é uma permissão administrativa delegada no SIGAdmin para que o servidor possa selecionar e operar sistemas em nome de outras unidades (como fiscalizar compras, emitir requisições de almoxarifado ou cadastrar processos no SIPAC).

> [!WARNING]
> **P: A unidade extra foi adicionada no SIGAdmin, mas o servidor relata que ela ainda não aparece no SIPAC. O que fazer?**  
> **R:** A sessão ativa do usuário armazena os vínculos em cache no momento do login. O servidor deve efetuar **Logout (Sair)** de todos os sistemas SIG e realizar um novo login. Se a unidade ainda não aparecer nas listas suspensas de unidades do SIPAC, verifique se o usuário possui os papéis operacionais necessários vinculados ao seu perfil.

> [!CAUTION]
> **P: Ao digitar o nome da unidade no campo 'Unidade', o sistema não exibe nenhuma sugestão de autocompletar.**  
> **R:** Verifique se a unidade procurada está ativa na árvore hierárquica do IFAL. Unidades desativadas ou extintas não são listadas para novas associações de unidades extras.

