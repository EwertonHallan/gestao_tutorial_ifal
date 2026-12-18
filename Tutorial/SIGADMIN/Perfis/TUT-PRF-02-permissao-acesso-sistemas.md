# SIGAdmin — Permissão de Acesso dos Usuários aos Sistemas (Concessão e Bloqueio Global / GRANT & REVOKE)

> **Sistema:** `SIGADMIN` (Sistema Integrado de Gestão da Administração e Comunicação)  
> **Módulo:** `Permissões e Perfis de Acesso` (`sigadmin_perfis`)  
> **Perfil Alvo:** `Administrador do SIGAdmin / Equipe de Suporte Técnico DTI`  
> **Código:** `TUT-PRF-02`  
> **URL do Sistema:** [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf)  
> **Caminho no SIGAdmin:**  
> **SIGAdmin** > **Portal da Administração** > **Suporte Técnico** > **Usuários** > **Permissão de Acesso ao Sistema**

---

## 1. Objetivo & Visão Geral

Orientar a equipe de **Suporte Técnico da DTI** e administradores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no gerenciamento da **permissão de acesso global dos usuários aos sistemas informatizados** (**SIPAC**, **SIGRH**, **SIGAA**, **SIGAdmin** ou a **TODOS** os sistemas simultaneamente).

Enquanto os *papéis operacionais* (gerenciados em `Usuários > Consultar Usuário`) definem *o que* o servidor pode fazer dentro de um módulo (ex.: cadastrar tombos ou autorizar empenhos), a **Permissão de Acesso aos Sistemas** funciona como o *gatekeeper* central de autenticação e liberação de entrada:
- **`GRANT` (Conceder Acesso):** Libera a autenticação e o uso do sistema especificado pelo usuário.
- **`REVOKE` / `DENY` (Bloquear / Revogar Acesso):** Bloqueia sumariamente a entrada do usuário no sistema selecionado, impedindo o acesso ao portal mesmo que a conta esteja ativa ou possua papéis associados.

Essa funcionalidade é fundamental para:
- Ativação de novos colaboradores ou terceirizados em sistemas específicos;
- Bloqueio preventivo de acesso a sistemas críticos durante apurações, desligamentos ou férias/afastamentos;
- Concessão global simplificada (`TODOS` + `GRANT`) para servidores recém-empossados.

---

## 2. Pré-requisitos & Permissões

- **Perfil de Acesso:** Usuário autenticado com perfil de **Administrador Geral** ou **Suporte Técnico de Sistemas** no SIGAdmin.
- **Conta Cadastrada:** O usuário deve possuir login cadastrado na base institucional (`comum.usuario`).
- **Demanda de Suporte:** Abertura de chamado na Central de Serviços / GLPI solicitando a liberação ou revogação de acesso ao sistema correspondente.

---

## 3. Passo a Passo Operacional

### Passo 1: Localizar o Usuário na Busca de Permissão aos Sistemas
1. Acesse o portal institucional do **SIGAdmin** pelo link [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf).
2. No menu horizontal superior, passe o mouse sobre **Suporte Técnico** > selecione **Usuários** > clique em **Permissão de acesso ao sistema**.
3. Na tela **PORTAL DA ADMINISTRAÇÃO > PERMISSÃO DE ACESSO DOS USUÁRIOS AOS SISTEMAS**, o painel **BUSCA DE USUÁRIOS** apresenta os filtros de consulta:
   - Marque a caixa de seleção do filtro desejado:
     - `[x] Nome:` Digite o nome ou parte do nome do servidor (ex.: `suelton` ou `SUELTON ESDERLON SILVA DE CARVALHO`).
     - `[ ] Login:` Digite o login de rede institucional.
     - `[ ] CPF:` Digite o documento do usuário.
     - `[ ] Unidade:` Filtre pela sigla da lotação do usuário (ex.: `PIR-CSUP`).
   - *(Opcional)* Marque `Buscar somente usuários ativos`.
4. Clique no botão **Buscar**.
5. Na tabela de **USUÁRIOS ENCONTRADOS**, localize o servidor desejado:
   - Exemplo: `SUELTON ESDERLON SILVA DE CARVALHO` | Ramal: `6770` | E-mail: `desenv@esig.com.br` | Unidade: `PIR-CSUP`.
6. Na coluna de ações à direita, clique no ícone de seleção (**🟢 : Selecionar Usuário**).

### Passo 2: Definir o Sistema e o Tipo de Permissão (GRANT ou REVOKE)
O sistema abrirá a tela com o painel **CADASTRO DE PERMISSÕES**:

1. Caso o usuário ainda não possua permissões cadastradas, o sistema exibirá o aviso em vermelho:  
   *"Não há permissões cadastradas para o usuário selecionado."*
2. Configure os campos de permissão:
   - **Sistema:** Selecione no menu suspenso o sistema que deseja autorizar ou bloquear:
     - `TODOS` (Aplica a regra a todos os sistemas integrados simultaneamente)
     - `SIPAC` (Sistema de Patrimônio, Administração e Contratos)
     - `SIGRH` (Sistema de Gestão de Recursos Humanos)
     - `SIGAA` (Sistema Integrado de Gestão de Atividades Acadêmicas)
     - `SIGADMIN` (Administração dos Sistemas)
   - **Permissão:** Selecione a diretiva de controle de acesso:
     - `GRANT` (Permitir acesso / Liberar logon)
     - `REVOKE` (Revogar permissão / Bloquear logon no sistema)
3. Clique no botão **Cadastrar**.

> [!TIP]
> **Permissão por Sistema Específico:** Recomenda-se selecionar individualmente cada sistema quando o usuário for terceirizado, estagiário ou contratado temporário que deva ter acesso exclusivamente ao SIPAC, bloqueando os demais sistemas institucionais.

### Passo 3: Conferência e Efetivação
1. Após clicar em **Cadastrar**, o sistema inclui a diretiva na tabela de permissões do usuário, exibindo a lista consolidada com:
   - `Sistema`
   - `Tipo de Permissão (GRANT / REVOKE)`
   - `Data de Cadastro`
   - `Usuário que Cadastrou`
2. O sistema exibe a notificação de confirmação:  
   *"Permissão aos sistemas cadastrada com sucesso!"*

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

No banco relacional PostgreSQL do ecossistema SIG (schemas `comum` e `admin`):

| Tabela PostgreSQL | Coluna Chave | Descrição Técnica do Campo |
| :--- | :--- | :--- |
| `comum.usuario` | `id_usuario` | Identificador único do usuário institucional. |
| `comum.usuario` | `login` | Login institucional utilizado na autenticação. |
| `comum.usuario` | `nome` | Nome completo do servidor. |
| `comum.sistema` | `id_sistema` | Identificador único do sistema (ex.: SIPAC, SIGRH). |
| `comum.sistema` | `sigla` | Sigla estruturada do sistema institucional. |
| `admin.permissao_usuario_sistema` | `id_permissao_usuario_sistema` | Chave primária da permissão de acesso ao sistema. |
| `admin.permissao_usuario_sistema` | `id_usuario` | FK do usuário que recebeu a diretiva. |
| `admin.permissao_usuario_sistema` | `id_sistema` | FK do sistema afetado (nulo para `TODOS`). |
| `admin.permissao_usuario_sistema` | `tipo_permissao` | Diretiva de acesso (`GRANT` ou `REVOKE`). |
| `admin.permissao_usuario_sistema` | `id_usuario_cadastro` | FK do técnico do suporte que realizou o cadastro. |
| `admin.permissao_usuario_sistema` | `data_cadastro` | Data e hora do registro de auditoria. |

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: O que acontece se um usuário tiver papéis ativos no SIPAC, mas a permissão de acesso ao sistema for definida como 'REVOKE'?**  
> **R:** A diretiva de sistema tem precedência absoluta sobre os papéis. Se a permissão no SIPAC for `REVOKE`, o usuário será impedido de fazer login no portal do SIPAC, sendo exibida a mensagem de "Acesso não autorizado ao sistema", independentemente dos papéis cadastrados em seu perfil.

> [!WARNING]
> **P: Qual a melhor prática ao cadastrar um novo servidor efetivo no IFAL?**  
> **R:** Para servidores efetivos que necessitam interagir com vida funcional, ponto eletrônico e processos, selecione **Sistema: TODOS** e **Permissão: GRANT**. Em seguida, configure os papéis operacionais específicos no módulo de Usuários.

> [!CAUTION]
> **P: Como bloquear emergencialmente o acesso de um usuário a todos os sistemas sem deletar sua conta?**  
> **R:** Acesse `Suporte Técnico > Usuários > Permissão de acesso ao sistema`, selecione o usuário, escolha **Sistema: TODOS**, marque **Permissão: REVOKE** e clique em **Cadastrar**. Todas as tentativas de login nos portais do IFAL serão imediatamente negadas.

