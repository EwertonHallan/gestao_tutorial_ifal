# SIGAdmin — Concessão e Gestão de Permissões e Papéis de Acesso a Usuários

> **Sistema:** `SIGADMIN` (Sistema Integrado de Gestão da Administração e Comunicação)  
> **Módulo:** `Permissões e Perfis de Acesso` (`sigadmin_perfis`)  
> **Perfil Alvo:** `Administrador do SIGAdmin / Gestor de Segurança e Acessos`  
> **Código:** `TUT-PRF-01`  
> **URL do Sistema:** [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf)  
> **Caminho no SIGAdmin:**  
> **SIGAdmin** > **Portal da Administração** > **Usuários** > **Consultar Usuário** > **Adicionar Permissões ao Usuário**

---

## 1. Objetivo & Visão Geral

Orientar os administradores e analistas de segurança da informação do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no procedimento de **localização de contas de usuários/servidores e concessão, alteração ou revogação de permissões e papéis de acesso** aos sistemas integrados institucionais (**SIPAC**, **SIGRH**, **SIGAA** e **SIGAdmin**).

No ecossistema SIG, o acesso a menus, formulários operacionais e dados sensíveis é governado pelo modelo RBAC (*Role-Based Access Control*). Um usuário ativo só consegue desempenhar rotinas especializadas (como gerenciar almoxarifado, homologar certames, cadastrar materiais no CATMAT, despachar processos ou fiscalizar contratos) se tiver o papel operacional explicitamente atribuído e autorizado em sua conta.

---

## 2. Pré-requisitos & Permissões

- **Perfil de Acesso:** Usuário autenticado com privilégios de **Administrador Geral** ou **Gestor de Usuários e Perfis** no SIGAdmin.
- **Conta Ativa:** O servidor ou colaborador terceirizado deve possuir conta de usuário previamente cadastrada no SIGAdmin (`comum.usuario`).
- **Chamado ou Justificativa Formal:** É obrigatório o registro do motivo institucional (número de chamado GLPI, demanda Trello ou memorando de autorização da chefia).

---

## 3. Passo a Passo Operacional

### Passo 1: Localizar a Conta do Usuário no SIGAdmin
1. Acesse o **SIGAdmin** no link [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf).
2. No menu principal, passe o mouse sobre **Usuários** > clique em **Consultar Usuário**.
3. Na tela **PORTAL DA ADMINISTRAÇÃO > CONSULTAR USUÁRIOS**, o painel **BUSCA DE USUÁRIOS** disponibiliza múltiplos filtros combináveis:
   - Marque a caixa de seleção do critério desejado:
     - `[x] Nome:` Digite o nome civil ou social do servidor (ex.: `SUELTON ESDERLON SILVA DE CARVALHO`).
     - `[x] Login:` Digite o identificador de rede institucional (ex.: `suelton.carvalho`).
     - `[ ] CPF:` Digite o CPF do usuário (apenas dígitos ou formatado).
     - `[ ] Unidade:` Filtre pela sigla da coordenação ou campus de lotação.
   - *(Opcional)* Marque **Buscar somente usuários ativos**.
4. Clique no botão **Buscar**.
5. Na lista de resultados encontrados, localize o registro do servidor e clique no ícone de permissões / gerenciar papéis (**🔑 : Permissões do Usuário**).

### Passo 2: Especificar e Atribuir a Nova Permissão / Papel
O sistema exibirá a tela **PORTAL DA ADMINISTRAÇÃO > ADICIONAR PERMISSÕES AO USUÁRIO**:
- O topo exibe os dados cadastrais do servidor:
  - **Nome:** `SUELTON ESDERLON SILVA DE CARVALHO`
  - **Lotação:** `COORDENAÇÃO DE SUPRIMENTOS/CPIR (11.07.03.03)`

1. No painel **PAPÉIS**, preencha os campos da atribuição:
   - **Motivo: \*** Informe a justificativa formal e o rastreamento da solicitação.  
     *Exemplo:* `Demanda Chamado / Tarefa Trello: Concessão de acesso aos módulos de Almoxarifado, Catálogo e Patrimônio para apoio à Gestão de Materiais do Campus Piranhas`.
   - **Grupo de Papéis:** Mantenha como `Nenhum` ou selecione um pacote pré-definido caso utilize perfis padronizados por cargo.
   - **Papel: \*** Selecione a hierarquia da permissão nos 3 níveis suspensos:
     1. **Selecione um Sistema:** Escolha o sistema alvo (ex.: `SIPAC`).
     2. **Selecione um SubSistema:** Escolha o módulo correspondente (ex.: `Almoxarifado`, `Catálogo de Materiais`, `Patrimônio Móvel`, `Transporte`, etc.).
     3. **Selecione o Papel Específico:** Escolha a atribuição necessária:
        - Ex.: `GESTOR DE ALMOXARIFADO`
        - Ex.: `GESTOR CADASTRO MATERIAL`
        - Ex.: `GESTOR PATRIMONIO MOVIMENTAÇÃO TEMPORÁRIA GESTORA`
   - *(Se aplicável)* **Unidade de Atuação:** Para papéis de escopo local (setorial), vincule a unidade correspondente. Para papéis globais sistêmicos, o campo permanece desabilitado ou em branco.
2. Clique no botão **Atribuir Papéis**.
3. O papel selecionado será imediatamente inserido na lista do painel inferior **PAPÉIS DO USUÁRIO**, com status inicial `Autorizada`.

> [!TIP]
> **Atribuição em Lote:** O administrador pode permanecer na mesma tela e selecionar novos subsistemas e papéis (por exemplo, adicionando sequencialmente Almoxarifado, Catálogo e Patrimônio) clicando em **Atribuir Papéis** para cada um antes de sair.

### Passo 3: Consultar, Editar ou Revogar Papéis Ativos
Na seção inferior **PAPÉIS DO USUÁRIO**, os papéis concedidos são organizados por abas de sistema (`SIPAC`, `SIGRH`, `SIGAA`, `SIGAdmin`) e agrupados por subsistema:
- **Colunas exibidas:**
  - `Papel` (Nome da prerrogativa)
  - `Atribuidor` (Login do gestor que concedeu o acesso)
  - `Unidade` (Setor de abrangência da permissão, quando aplicável)
  - `Data de Cadastro` (Data e hora do registro)
  - `Expiração` (Data limite de vigência)
  - `Chamado/Motivo` (Justificativa e rastreio da portaria/chamado)
  - `Status` (`Autorizada`, `Pendente`, `Expirada`)
- **Ações disponíveis:**
  - `📝 : Editar permissão`: Permite alterar a data de expiração, a unidade de restrição ou atualizar o chamado de autorização.
  - `🗑️ : Remover permissão`: Revoga imediatamente a prerrogativa, bloqueando o acesso do usuário no próximo ciclo de requisições.

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

No banco relacional PostgreSQL do ecossistema SIG (schemas `comum` e `admin`):

| Tabela PostgreSQL | Coluna Chave | Descrição Técnica do Campo |
| :--- | :--- | :--- |
| `comum.usuario` | `id_usuario` | Identificador único da conta de usuário. |
| `comum.usuario` | `login` | Login institucional utilizado no acesso ao portal. |
| `comum.usuario` | `nome` | Nome completo do servidor ou colaborador. |
| `comum.sistema` | `id_sistema` | Identificador do sistema (ex.: SIPAC, SIGRH). |
| `comum.papel` | `id_papel` | Chave primária do papel/perfil cadastrado. |
| `comum.papel` | `nome` | Nome descritivo do papel (ex.: `GESTOR DE ALMOXARIFADO`). |
| `comum.papel` | `id_subsistema` | FK do subsistema/módulo a que o papel pertence. |
| `comum.permissao` | `id_permissao` | Identificador único da relação usuário-papel. |
| `comum.permissao` | `id_usuario` | FK referenciando a conta de usuário beneficiada. |
| `comum.permissao` | `id_papel` | FK referenciando o papel concedido. |
| `comum.permissao` | `id_unidade` | FK da unidade restrita de atuação (nulo se global). |
| `comum.permissao` | `id_usuario_atribuidor` | FK do administrador que registrou a concessão. |
| `comum.permissao` | `data_cadastro` | Timestamp de registro para trilha de auditoria. |
| `comum.permissao` | `data_expiracao` | Timestamp de encerramento automático da permissão. |
| `comum.permissao` | `motivo` | Justificativa institucional e número de chamado. |
| `comum.permissao` | `ativo` | Flag booleana indicando status ativo da permissão. |

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Qual a diferença entre um Papel com Unidade vinculada e um Papel sem Unidade (Global)?**  
> **R:** Papéis setoriais (ex.: `AGENTE DE PATRIMÔNIO SETORIAL`, `REQUISITANTE DE ALMOXARIFADO`) exigem a vinculação de uma unidade específica, limitando a atuação do servidor aos bens ou pedidos daquele campus ou departamento. Papéis gestores ou globais (ex.: `GESTOR DE ALMOXARIFADO`, `AUDITOR`) possuem escopo institucional em todo o IFAL e não recebem restrição de unidade.

> [!WARNING]
> **P: O papel foi atribuído com sucesso no SIGAdmin, mas o servidor relata que os menus continuam inacessíveis no SIPAC.**  
> **R:** As permissões são carregadas na memória de sessão do usuário no momento da autenticação. Para que as novas permissões passem a valer, o servidor deve obrigatoriamente efetuar **Logout (Sair)** de todos os sistemas SIG e realizar um novo login.

> [!CAUTION]
> **P: Como proceder quando um servidor terceirizado ou estagiário é desligado do IFAL?**  
> **R:** O administrador deve acessar `Usuários > Consultar Usuário`, abrir as permissões do usuário e revogar todos os papéis ativos através do ícone de lixeira (🗑️ **Remover permissão**). Em seguida, acesse a edição da conta do usuário e desmarque a opção **Usuário Ativo** para bloquear qualquer nova autenticação.

