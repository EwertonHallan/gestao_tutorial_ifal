# SIGAdmin — Designação e Cadastro de Responsável por Unidade (Chefia e Direção)

> **Sistema:** `SIGADMIN` (Sistema Integrado de Gestão da Administração e Comunicação)  
> **Módulo:** `Gestão de Unidades e Chefias` (`sigadmin_unidades`)  
> **Perfil Alvo:** `Administrador do SIGAdmin / Gestor de Estrutura Organizacional e Pessoas`  
> **Código:** `TUT-ADM-02`  
> **URL do Sistema:** [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf)  
> **Caminho no SIGAdmin:**  
> **SIGAdmin** > **Portal da Administração** > **Gestão de Unidades** > **Responsável por Unidade** > **Listar/Alterar**

---

## 1. Objetivo & Visão Geral

Orientar os gestores e administradores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no processo de **localização de unidades administrativas/acadêmicas e cadastramento de responsáveis formais (Chefes, Diretores, Coordenadores e Vices/Substitutos)**.

A designação de chefia e responsabilidade no SIGAdmin é um procedimento estruturante para todos os sistemas institucionais do IFAL:
- **Assinatura Eletrônica e Despachos no SIPAC:** Habilita o servidor a despachar processos, aprovar relatórios de inventário patrimonial, autorizar requisições de material e homologar reservas de veículos como autoridade da unidade.
- **Portarias e Férias no SIGRH:** O responsável cadastrado passa a figurar automaticamente como a chefia imediata na homologação de frequência, férias e concessões dos servidores lotados no setor.
- **Delegação e Histórico:** Mantém a rastreabilidade cronológica dos mandatos (Início, Fim, Nível C/V e Portarias de nomeação).

---

## 2. Pré-requisitos & Permissões

- **Perfil de Acesso:** Usuário autenticado no SIGAdmin com papel de **Administrador Geral** ou **Gestor de Unidades**.
- **Servidor Ativo:** O servidor a ser designado deve estar ativo no cadastro funcional do SIGRH (`rh.servidor`).
- **Unidade Existente:** A unidade deve estar devidamente cadastrada na árvore hierárquica do IFAL.
- **Ato Normativo:** Recomenda-se ter em mãos o número da Portaria de Nomeação/Designação do servidor e o período de vigência do mandato.

---

## 3. Passo a Passo Operacional

### Passo 1: Consultar a Unidade Administrativa
1. Acesse o **SIGAdmin** pelo endereço institucional [https://homologacao.ifal.edu.br/admin/portal/index.jsf](https://homologacao.ifal.edu.br/admin/portal/index.jsf).
2. No menu principal, passe o mouse em **Gestão de Unidades** > selecione **Responsável por Unidade** > clique em **Listar/Alterar**.
3. Na tela **PORTAL DA ADMINISTRAÇÃO > LISTAR/ALTERAR DE UNIDADES**, informe os critérios de pesquisa no painel **Opções para Consulta**:
   - Selecione a opção **Nome** (ou informe o **Código** / **SIAPECAD** da unidade).
   - Digite o nome ou sigla da unidade (ex.: `CIMT` ou `COORDENAÇÃO DE INFRAESTRUTURA, MANUTENÇÃO E TRANSPORTES`).
   - *(Opcional)* Filtre por tipo de permissão (`Organizacional`, `Orçamentária`, `Patrimonial` ou `Protocolizadora`).
4. Clique no botão **Buscar**.
5. Na tabela de **UNIDADES ENCONTRADAS**, localize a unidade desejada (ex.: `COORDENAÇÃO DE INFRAESTRUTURA, MANUTENÇÃO E TRANSPORTES/PROAD - Código 11010506`).
6. Na coluna de ações à direita, clique no ícone **Cadastrar Responsáveis** (ícone laranja de usuários 👥).

### Passo 2: Preencher os Dados do Responsável
O sistema abrirá a tela **PORTAL DA ADMINISTRAÇÃO > CADASTRAR/REMOVER RESPONSÁVEL POR UNIDADE ADMINISTRATIVA/ACADÊMICA**.

1. No painel **DADOS DO RESPONSÁVEL POR UNIDADE**, a unidade selecionada será indicada no topo.
2. Preencha os campos obrigatórios e complementares:
   - **Servidor: \***: Digite o nome, CPF ou matrícula SIAPE do servidor. Selecione o servidor na lista suspensa do autocompletar.
   - **Período Inicial do Mandato: \***: Informe a data de início da vigência da chefia (formato `DD/MM/AAAA` ou via ícone de calendário 📅).
   - **Período Final do Mandato:** Informe a data de término (deixe em branco caso a designação seja por prazo indeterminado).
   - **Nível de Responsabilidade: \***: Selecione o nível adequado no menu suspenso:
     - `Chefe/Diretor` (Nível `C` - Titular da unidade)
     - `Vice/Substituto` (Nível `V` - Responsável substituto legal)
   - **Deseja adicionar esta unidade para operação do usuário?:** Marque **Sim** (recomendado para que o servidor tenha acesso operacional direto a menus da unidade nos módulos do SIPAC/SIGRH).
   - **Observação:** Campo opcional para registrar o número da portaria, e-mail de solicitação ou motivo da designação (ex.: `Portaria GR/IFAL nº 1.234/2026 - Habilitação para despachos e assinaturas`).
3. Clique no botão **Adicionar**.

> [!TIP]
> **Adição Imediata ao Histórico:** Ao clicar em **Adicionar**, o novo responsável é imediatamente inserido na tabela **RESPONSÁVEIS PELA UNIDADE**, passando a vigorar na data estipulada.

### Passo 3: Gestão do Histórico de Responsáveis (Finalizar ou Remover)
Na tabela inferior **RESPONSÁVEIS PELA UNIDADE**, o administrador pode gerenciar todo o histórico de mandatos anteriores e vigentes:
- **Finalizar Responsabilidade (Ícone Círculo Vermelho 🔴):** Encerra formalmente o mandato do responsável na data corrente ou definida, preenchendo a coluna **Fim** e preservando o histórico para fins de auditoria.
- **Remover Responsável (Ícone Lixeira 🗑️):** Remove completamente o registro de responsabilidade (utilizado apenas para correção de cadastros inseridos por engano).

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

No banco de dados relacional PostgreSQL do ecossistema SIG (schemas `comum`, `admin` e `rh`):

| Tabela PostgreSQL | Coluna Chave | Descrição Técnica do Campo |
| :--- | :--- | :--- |
| `comum.unidade` | `id_unidade` | Chave primária da unidade organizacional do IFAL. |
| `comum.unidade` | `codigo` / `codigo_unidade` | Código numérico estruturado (ex.: `11010506`). |
| `comum.unidade` | `nome` | Nome oficial por extenso da coordenação ou diretoria. |
| `comum.unidade` | `sigla` | Sigla da unidade (ex.: `PROAD-CIMT`). |
| `comum.responsavel_unidade` | `id_responsavel_unidade` | Identificador único do registro de chefia/mandato. |
| `comum.responsavel_unidade` | `id_unidade` | FK referenciando a unidade em `comum.unidade`. |
| `comum.responsavel_unidade` | `id_servidor` | FK do servidor designado em `rh.servidor`. |
| `comum.responsavel_unidade` | `data_inicio` | Data de início de vigência da designação. |
| `comum.responsavel_unidade` | `data_fim` | Data de término do mandato (nula se em vigência aberta). |
| `comum.responsavel_unidade` | `nivel_responsabilidade` | Caractere identificador (`C` = Chefe Titular, `V` = Vice/Substituto). |
| `comum.responsavel_unidade` | `adiciona_unidade_operacao` | Booleano indicando se vincula automaticamente a unidade extra. |
| `comum.responsavel_unidade` | `observacao` | Texto livre com número de portaria ou justificativa. |

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Qual a diferença prática entre Nível de Responsabilidade 'Chefe/Diretor' (C) e 'Vice' (V)?**  
> **R:** O titular (**Nível C**) é o destinatário principal dos despachos, pedidos de férias e relatórios de conformidade contábil/patrimonial da unidade. O substituto (**Nível V**) herda as mesmas prerrogativas de assinatura e aprovação, especialmente durante afastamentos, licenças ou férias do titular.

> [!WARNING]
> **P: O chefe foi cadastrado no SIGAdmin, mas os servidores da unidade continuam sem conseguir enviar solicitações para ele no SIPAC/SIGRH.**  
> **R:** Verifique se a **Data Inicial do Mandato** informada é igual ou anterior à data atual. Se a data de início for futura, o sistema só ativará a chefia quando atingir o dia programado. Além disso, o servidor designado deve realizar novo login para carregar os papéis de chefia em sua sessão.

> [!CAUTION]
> **P: Devo usar 'Remover' (🗑️) ou 'Finalizar Responsabilidade' (🔴) ao trocar o coordenador de uma unidade?**  
> **R:** Sempre use **Finalizar Responsabilidade (🔴)** ao encerrar um mandato legítimo. A remoção (🗑️) apaga o vínculo do banco de dados e destrói o registro histórico de quem respondia formalmente pelo setor naquele período, prejudicando auditorias e relatórios de prestação de contas.

