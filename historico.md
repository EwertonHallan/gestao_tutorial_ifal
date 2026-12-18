# Histórico Geral de Decisões e Atividades — SIPAC IFAL

Este documento registra cronologicamente todas as decisões de arquitetura, marcos de escopo, definições operacionais e benchmarks adotados ao longo do projeto de documentação e tutoriais do SIPAC.

---

### [2026-12-17] — Módulo SIPAC Patrimônio Móvel: Ajuste de Responsável pela Localidade no Inventário (TUT-PAT-12)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para criar tutorial referente ao **Ajuste de Responsável pela Localidade (Local)** no módulo **Patrimônio Móvel (Inventário)** do **SIPAC**, com base nas telas do Levantamento Patrimonial `Nº 337/2026` (`BPRI-T-16 - ARQUIVO CTI`, Unidade `COORD DE TECNOLOGIA DA INFORMACAO/CMAC - 11.02.08.06.05`, responsável `LEONARDO GEORGE SANTOS XAVIER - Mat. 2410506` com vigência expirada em `26/11/2026`).
- **Implementação Realizada:**
  1. **Tutorial Markdown ([Tutorial/SIPAC/Patrimonio/TUT-PAT-12-ajuste-responsavel-localidade.md](file:///c:/xampp/htdocs/gestao_tutorial_ifal/Tutorial/SIPAC/Patrimonio/TUT-PAT-12-ajuste-responsavel-localidade.md)):**
     - Fluxo em 4 passos cobrindo a identificação da localidade no Levantamento Patrimonial, acesso via `Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar`, busca da localidade e ação **Alterar Responsável da Localidade**, e atualização da **Data Final de Vigência** para data futura ou inclusão de novo responsável.
  2. **Simulador, Manual e Busca ([app/dados_tutoriais.js](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/dados_tutoriais.js), [app/manual.html](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/manual.html), [app/tutorial.html](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/tutorial.html), [app/busca.js](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/busca.js)):**
     - Inclusão de `TUT-PAT-12` em `FLUXOS` (com `colBanco`), `MANUAIS`, seletores `<option>` e atalho rápido em `Patrimônio Móvel`, além de incremento de versão anti-cache (`?v=20261217b`).
  3. **Catálogo, Backlog e Testes ([app/tutoriais.json](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/tutoriais.json), [app/sistemas.js](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/sistemas.js), [05_tarefas_backlog.mb](file:///c:/xampp/htdocs/gestao_tutorial_ifal/05_tarefas_backlog.mb), [app/tests/test_sistema.py](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/tests/test_sistema.py)):**
     - Base atualizada para **47 tutoriais** e adicionado o cenário `test_09_cenario_sipac_tut_pat_12_responsavel_localidade`.

---

### [2026-12-17] — Módulo SUAP Gestão de Pessoas: Progressão Funcional por Desempenho TAE (TUT-RH-02)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para criar o tutorial de **Progressão Funcional por Desempenho (TAE)** associado ao **SUAP** (`suap_rh`), utilizando como exemplo real o **Requerimento `#0813`** e o **Processo Eletrônico `23041.037482/2026-10`** (`/processo_eletronico/processo/416065/`), evidenciando ao servidor que o requerimento gera um processo eletrônico e que esse processo é tramitado para a **CGP** (ou `CDP/REIT` na Reitoria) adotar as devidas providências.
- **Implementação Realizada:**
  1. **Tutorial Markdown Completo ([Tutorial/SUAP/GestaoPessoas/TUT-RH-02-progressao-funcional-desempenho.md](file:///c:/xampp/htdocs/gestao_tutorial_ifal/Tutorial/SUAP/GestaoPessoas/TUT-RH-02-progressao-funcional-desempenho.md)):**
     - Fluxo completo em 4 passos baseado nas telas reais do SUAP: criação do requerimento (`PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)`), upload dos documentos externos de `avaliacao.ifal.edu.br` (`IACT.pdf`, `IADE.pdf`, `IADF-I.pdf`, `IADF-II.pdf`) assinados via `gov.br` (incluindo assinatura da chefia imediata), geração do processo eletrônico com definição do setor de destino (**CGP** / `CDP/REIT`) e confirmação do processo criado (`23041.037482/2026-10`, status `Em trâmite`).
  2. **Simulador Interativo e Manual Oficial ([app/dados_tutoriais.js](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/dados_tutoriais.js)):**
     - Inclusão de `TUT-RH-02` em `FLUXOS` e `MANUAIS` sem colunas de banco (`colBanco`), seguindo a diretriz de omissão de DER do SUAP.
  3. **Navegação, Seletores e Busca ([app/manual.html](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/manual.html), [app/tutorial.html](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/tutorial.html), [app/busca.js](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/busca.js), [app/tutoriais.json](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/tutoriais.json) e [app/sistemas.js](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/sistemas.js)):**
     - Adicionado `TUT-RH-02` no grupo `SUAP — Gestão de Pessoas`, tags rápidas de busca e base offline sincronizada (46 tutoriais).
  4. **Backlog e Testes ([05_tarefas_backlog.mb](file:///c:/xampp/htdocs/gestao_tutorial_ifal/05_tarefas_backlog.mb) e [app/tests/test_sistema.py](file:///c:/xampp/htdocs/gestao_tutorial_ifal/app/tests/test_sistema.py)):**
     - Atualizado backlog de `Gestão de Pessoas` e adicionado o cenário `test_08_cenario_suap_tut_rh_02_progressao_funcional_desempenho`.

---

---

### [2026-11-10] — Mapeamento Estrutural e Início da Base de Tutoriais do SUAP (IFAL)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para acessar o ambiente de treinamento do **SUAP** (`https://suap-treinamento.ifal.edu.br/`), mapear cada grupo de menu principal como um módulo e cada submenu como tutorial, mantendo as informações de base de dados (DER) explicitamente em aberto no backlog.
- **Inspeção Realizada via Navegador (Chrome DevTools):**
  - Mapeadas as **10 Macro-Áreas de Menu do SUAP** que compõem os módulos oficiais:
    1. `suap_ensino` (Ensino): Gestão acadêmica integral, diários eletrônicos, PIT/RIT, PPC e diplomas.
    2. `suap_institucional` (Gestão Institucional): Processos e documentos eletrônicos, central de serviços, PDI e eleições.
    3. `suap_rh` (Gestão de Pessoas): Ponto eletrônico, PGD, férias e capacitação.
    4. `suap_admin` (Administração): Almoxarifado, patrimônio, frota/viagens, compras, contratos e orçamento.
    5. `suap_pesquisa` (Pesquisa e Inovação): Projetos de pesquisa, CNPq/Lattes, laboratórios, editora e patentes.
    6. `suap_extensao` (Extensão): Projetos de extensão, estágios, convênios e egressos.
    7. `suap_social` (Serviço Social): Programas sociais, assistência estudantil e restaurante universitário.
    8. `suap_saude` (Saúde e Qualidade de Vida): Prontuário clínico eletrônico, atestados e exames.
    9. `suap_comunicacao` (Comunicação Social): Eventos institucionais, inscrições e certificados.
    10. `suap_ti` (Tecnologia da Informação): Catálogo de serviços de TI, chamados e Wi-Fi institucional.
- **Implementação Realizada:**
  1. **Atualização do Catálogo de Módulos ([app/modulos.json](file:///c:/IFAL/Reitoria/SIPAC/app/modulos.json)):** Registrados os 10 módulos oficiais vinculados ao sistema `SUAP`.
  2. **Elaboração dos Tutoriais Prioritários do SUAP:**
     - [`TUT-ENS-01`: Diário Eletrônico: Registro de Aulas, Frequência e Lançamento de Notas](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SUAP/Ensino/TUT-ENS-01-diario-eletronico-frequencia-notas.md)
     - [`TUT-DOC-01`: Processos Eletrônicos: Autuação, Adição de Documentos e Tramitação](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SUAP/GestaoInstitucional/TUT-DOC-01-processo-eletronico-suap.md)
     - [`TUT-RH-01`: Ponto Eletrônico: Registro de Frequência, Justificativas e Ocorrências](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SUAP/GestaoPessoas/TUT-RH-01-ponto-eletronico-frequencia.md)
     - Todas as seções de modelagem de banco de dados (`DER`) marcadas como `[PENDENTE NO BACKLOG - AGUARDANDO DTI]`.
  3. **Catálogo Geral e Indexação ([app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) & [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js)):** Base institucional ampliada para **43 tutoriais** indexados.
  4. **Simulador Interativo e Manual Oficial ([app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js)):** 43 objetos `FLUXOS` e 43 objetos `MANUAIS`.
  5. **Navegação e Seletores ([app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) & [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html)):** Adicionados prefixos `ENS`, `DOC` e `RH` e os grupos `<optgroup label="SUAP — ...">`.
  6. **Tags Rápidas ([app/busca.js](file:///c:/IFAL/Reitoria/SIPAC/app/busca.js)):** Adicionados atalhos contextuais para o SUAP ("Diário Eletrônico", "Processos Digitais", "Ponto Eletrônico", etc.).
  7. **Controle de Qualidade ([app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py)):** Suíte executada com **16 testes automatizados (100% aprovados)**.

---

### [2026-11-10] — Rotina SIGAdmin: Permissão de Acesso aos Sistemas / GRANT & REVOKE (TUT-PRF-02)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para criar o tutorial do sistema **SIGAdmin** referente à rotina: `Suporte Técnico -> Usuários -> Permissão de acesso ao sistema`, para concessão (`GRANT`) ou bloqueio (`REVOKE`) de acesso global a sistemas do ecossistema SIG (SIPAC, SIGRH, SIGAA, SIGAdmin ou TODOS).
- **Implementação Realizada:**
  1. **Tutorial Markdown Detalhado ([Tutorial/SIGADMIN/Perfis/TUT-PRF-02-permissao-acesso-sistemas.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIGADMIN/Perfis/TUT-PRF-02-permissao-acesso-sistemas.md)):**
     - Mapeamento das duas telas reais fornecidas: busca por usuário (`suelton` - `SUELTON ESDERLON SILVA DE CARVALHO - PIR-CSUP`), seleção na seta verde (`🟢`), definição do sistema alvo (`TODOS`, `SIPAC`, `SIGRH`, `SIGAA`) e da diretiva de acesso (`GRANT` para liberação / `REVOKE` para bloqueio de login).
     - Relação de precedência do *gatekeeper* de sistema sobre papéis operacionais.
     - Mapeamento no PostgreSQL (`admin.permissao_usuario_sistema`, `comum.sistema`, `comum.usuario`).
  2. **Catálogo Geral e Indexação ([app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) & [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js)):**
     - Sincronização automática elevando a base institucional para **40 tutoriais**.
  3. **Simulador Interativo e Manual Oficial ([app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js)):**
     - Injeção de `TUT-PRF-02` nos objetos `FLUXOS` e `MANUAIS`, reproduzindo os formulários e tabelas oficiais.
  4. **Navegação e Seletores ([app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) & [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html)):**
     - Inclusão de `TUT-PRF-02` no `<optgroup label="SIGAdmin — Permissões e Perfis de Acesso">`.
  5. **Controle de Qualidade ([app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py)):**
     - Suíte executada com **16 testes automatizados (100% aprovados)** cobrindo todos os 40 tutoriais.

---

### [2026-11-10] — Rotina SIGAdmin: Concessão e Gestão de Permissões e Papéis de Acesso (TUT-PRF-01)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para criar o tutorial do sistema **SIGAdmin** referente à rotina: `Usuários -> Consultar Usuário`, com localização do servidor e especificação das permissões/papéis operacionais a serem atribuídos ou revogados nos sistemas integrados (SIPAC, SIGRH, SIGAA).
- **Implementação Realizada:**
  1. **Tutorial Markdown Detalhado ([Tutorial/SIGADMIN/Perfis/TUT-PRF-01-conceder-permissoes-papeis-usuario.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIGADMIN/Perfis/TUT-PRF-01-conceder-permissoes-papeis-usuario.md)):**
     - Mapeamento fiel das duas telas reais fornecidas: busca por usuário (`SUELTON ESDERLON SILVA DE CARVALHO - Login: suelton.carvalho`), abertura do gerenciador de permissões (`🔑`), preenchimento da justificativa formal/chamado, seleção hierárquica de Sistema (`SIPAC`), SubSistema (`Almoxarifado`, `Catálogo`, `Patrimônio`) e Papel (`GESTOR DE ALMOXARIFADO`, `GESTOR CADASTRO MATERIAL`, `GESTOR PATRIMONIO MOV TEMPORÁRIA`).
     - Tabela de papéis do usuário com ações de edição (`📝`) e revogação (`🗑️`).
     - Mapeamento relacional no PostgreSQL (`comum.permissao`, `comum.papel`, `comum.usuario`).
  2. **Catálogo Geral e Indexação ([app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) & [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js)):**
     - Sincronização automática elevando a base institucional para **39 tutoriais**.
  3. **Simulador Interativo e Manual Oficial ([app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js)):**
     - Injeção de `TUT-PRF-01` nos objetos `FLUXOS` e `MANUAIS`, reproduzindo os campos da tela e a tabela de subsistemas.
  4. **Navegação e Seletores ([app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) & [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html)):**
     - Mapeamento do prefixo `PRF` no `MAPA_PREFIXO_MODULO` (`sistema: "SIGADMIN", modulo: "sigadmin_perfis"`).
     - Inclusão do `<optgroup label="SIGAdmin — Permissões e Perfis de Acesso">` em ambas as páginas.
  5. **Controle de Qualidade ([app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py)):**
     - Suíte executada com **16 testes automatizados (100% aprovados)** cobrindo todos os 39 tutoriais.

---

### [2026-11-10] — Rotina SIGAdmin: Cadastro e Designação de Responsável por Unidade (TUT-ADM-02)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para criar o tutorial do sistema **SIGAdmin** referente à rotina: `Gestão de Unidades -> Responsável por Unidade -> Listar/Alterar`, onde o servidor é designado como responsável formal (Chefe/Diretor ou Vice) pela unidade administrativa ou acadêmica.
- **Implementação Realizada:**
  1. **Tutorial Markdown Detalhado ([Tutorial/SIGADMIN/Unidades/TUT-ADM-02-cadastrar-responsavel-unidade.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIGADMIN/Unidades/TUT-ADM-02-cadastrar-responsavel-unidade.md)):**
     - Mapeamento completo dos 3 passos operacionais a partir das duas imagens reais do portal de homologação: busca da unidade (`CIMT - 11010506 - COORDENAÇÃO DE INFRAESTRUTURA, MANUTENÇÃO E TRANSPORTES/PROAD`), clique no ícone `👥 : Cadastrar Responsáveis`, preenchimento dos dados do servidor (`SERGIO CIRIACO DE FREITAS - 1106408`), período de mandato (Início `14/10/2024`), nível de responsabilidade (`Chefe/Diretor` - Nível C) e observação da portaria.
     - Gestão do histórico de mandatos com ações de encerramento (`🔴 Finalizar Responsabilidade`) e correção (`🗑️ Remover Responsável`).
     - Mapeamento de tabelas no PostgreSQL (`comum.responsavel_unidade`, `comum.unidade`, `rh.servidor`).
  2. **Catálogo Geral e Indexação ([app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) & [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js)):**
     - Sincronização automática elevando a base institucional para **38 tutoriais**.
  3. **Simulador Interativo e Manual Oficial ([app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js)):**
     - Injeção de `TUT-ADM-02` nos objetos `FLUXOS` e `MANUAIS`, reproduzindo fielmente as duas telas do print oficial.
  4. **Navegação e Seletores ([app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) & [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html)):**
     - Atualização do `<optgroup label="SIGAdmin — Gestão de Unidades">` com inclusão de `TUT-ADM-02`.
  5. **Controle de Qualidade ([app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py)):**
     - Suíte executada com **16 testes automatizados (100% aprovados)** cobrindo todos os 38 tutoriais.

---

### [2026-11-10] — Expansão Multissistema: Criação do Tutorial SIGAdmin de Unidades Extras (TUT-ADM-01)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para criar o tutorial do sistema **SIGAdmin** referente à rotina: `Gestão de Unidades -> Responsável por Unidade -> Adicionar/remover Unidade Extra`, com base na tela do portal institucional (`https://homologacao.ifal.edu.br/admin/portal/index.jsf`).
- **Implementação Realizada:**
  1. **Tutorial Markdown Detalhado ([Tutorial/SIGADMIN/Unidades/TUT-ADM-01-adicionar-remover-unidade-extra.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIGADMIN/Unidades/TUT-ADM-01-adicionar-remover-unidade-extra.md)):**
     - Mapeamento completo dos 3 passos operacionais: busca do servidor (`EWERTON HALLAN DE LIMA SILVA`), inclusão da unidade no campo de autocompletar (`COORDENACAO DE SUPRIMENTOS/CPIR`), gestão da lista de unidades associadas com suporte a remoção via lixeira (`🗑️`) e confirmação com notificação de sucesso.
     - Mapeamento técnico com o banco relacional PostgreSQL (`comum.usuario`, `comum.unidade`, `admin.usuario_unidade_extra`, `rh.servidor`).
     - Seções de Pré-requisitos, Resolução Rápida de Dúvidas/Erros e Dicas de Sessão/Cache.
  2. **Indexação Dinâmica e Suporte Multissistema ([app/busca.py](file:///c:/IFAL/Reitoria/SIPAC/app/busca.py)):**
     - Atualização do parser de caminhos e códigos de tutoriais para reconhecer múltiplos sistemas (`SIPAC`, `SIGAdmin`, `SIGRH`, `SUAP`).
     - Sincronização automática gerando **37 tutoriais** em [app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) e [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js).
  3. **Simulador e Roteiro Oficial ([app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js)):**
     - Injeção de `TUT-ADM-01` nos objetos `FLUXOS` e `MANUAIS`, reproduzindo os campos da tela e a tabela com as 4 unidades exibidas no print oficial.
  4. **Navegação e Seletores ([app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html), [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html) & [app/busca.js](file:///c:/IFAL/Reitoria/SIPAC/app/busca.js)):**
     - Adicionado prefixo `ADM` no `MAPA_PREFIXO_MODULO` (`sistema: "SIGADMIN", modulo: "sigadmin_unidades"`).
     - Adicionado `<optgroup label="SIGAdmin — Gestão de Unidades">` nos selects de ambas as páginas.
     - Adicionadas tags rápidas no SIGADMIN em `busca.js` ("Unidade extra", "Adicionar unidade", "Responsável por unidade", "Gestão de Unidades").
  5. **Garantia de Qualidade ([app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py)):**
     - Suíte expandida com o teste `test_04_cenario_sigadmin_unidade_extra`.
     - **16 testes automatizados (100% aprovados)**.

---

### [2026-11-10] — Conclusão Integral do Backlog: 36 de 36 Tutoriais do SIPAC (100% de Cobertura)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para concluir todos os tutoriais restantes do backlog do SIPAC na sequência de negócio mais adequada, cobrindo integralmente as 36 rotinas mapeadas no projeto.
- **Sequência de Elaboração Realizada (14 novos tutoriais):**
  1. **Protocolo:**
     - `TUT-PRO-01`: Autuação e Cadastro de Processo Administrativo Eletrônico (`NUP`)
     - `TUT-PRO-02`: Tramitação, Juntada de Documentos e Despachos de Processos
  2. **Orçamento:**
     - `TUT-ORC-01`: Consulta de Dotação Orçamentária e Execução da Despesa
     - `TUT-ORC-02`: Descentralização de Crédito e Remanejamento Orçamentário
  3. **Liquidação de Despesa:**
     - `TUT-LIQ-01`: Atesto de Nota Fiscal / Fatura e Conformidade Documental
     - `TUT-LIQ-02`: Liquidação de Despesa e Vinculação à Ordem Bancária (OB)
  4. **Compras de Materiais:**
     - `TUT-CMP-01`: Cadastro de Requisição de Compra no Catálogo
     - `TUT-CMP-02`: Consolidação de Compras e Montagem de Pacotes / Itens
  5. **Licitação:**
     - `TUT-LIC-01`: Formalização de Processo Licitatório / TR (Lei 14.133/2021)
     - `TUT-LIC-02`: Julgamento de Propostas, Habilitação e Homologação
  6. **Registro de Preço:**
     - `TUT-ARP-01`: Adesão à Ata de Registro de Preços ("Carona" / Participante)
     - `TUT-ARP-02`: Controle de Saldos, Aditivos e Remanejamento de Ata
  7. **Contratos:**
     - `TUT-CON-01`: Cadastro e Formalização de Contrato Administrativo
     - `TUT-CON-02`: Registro de Termo Aditivo e Apostilamento Contratual
- **Integração Sistêmica Completa:**
  - Arquivos Markdown criados com estrutura operacional rica (Passo a Passo, Telas, Colunas do Banco PostgreSQL, Dicas e Resolução de Erros).
  - Execução de `app/busca.py`: [app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) e [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js) atualizados com **36 tutoriais**.
  - Injeção completa de dados visuais e formulários em [app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js) (36 objetos `FLUXOS` e 36 objetos `MANUAIS`).
  - Atualização dos `<select>` e do `MAPA_PREFIXO_MODULO` em [app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) e [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html) para abranger os 11 módulos e 11 prefixos (`PAT`, `TRA`, `CAT`, `ALM`, `PRO`, `ORC`, `LIQ`, `CMP`, `LIC`, `ARP`, `CON`).
  - [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb) atualizado com status **Concluído** em 100% das 36 rotinas.
- **Validação Automatizada de Qualidade:**
  - Suíte [app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py) executada com **15 testes aprovados (100% OK)** cobrindo todos os 36 tutoriais e validações cruzadas de integridade e navegação.

---


---

### [2026-11-10] — Preservação de Estado e Contexto no Botão "Voltar para a Busca" (Deep Linking Bidirecional)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para que o botão `← Voltar para a Busca`, presente nas páginas [app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) e [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html), preserve integralmente os filtros ativos da pesquisa original (Sistema, Módulo e Termo de Busca), restaurando a tela inicial exatamente no estado em que o usuário estava.
- **Implementação Realizada:**
  1. **Propagação de Contexto pelos Cards ([app/busca.js](file:///c:/IFAL/Reitoria/SIPAC/app/busca.js)):**
     - A função `criarQueryContexto()` anexa à URL dos botões de ação os parâmetros da pesquisa ativa (`sistema`, `modulo`, `q`).
     - Exemplo: `manual.html?tut=TUT-TRA-02&sistema=SIPAC&modulo=transporte&q=cadastrar+motorista`.
  2. **Persistência em SessionStorage:**
     - A cada pesquisa ou mudança de filtro em `index.html`, o estado é salvo em `sessionStorage("busca_estado")`, fornecendo dupla redundância caso o usuário use o botão "Voltar" (Back) do próprio navegador.
  3. **Botão de Retorno Dinâmico ([app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) & [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html)):**
     - O botão `#btnVoltarBusca` agora gera o link de retorno com os parâmetros preservados: `index.html?sistema=SIPAC&modulo=transporte&q=cadastrar+motorista`.
     - Caso o usuário acesse a página diretamente sem parâmetros de busca, a função `atualizarContextoNavegacao()` infere automaticamente o sistema e módulo pelo prefixo do tutorial (`PAT`, `TRA`, `CAT`, `ALM`).
  4. **Restauração Transparente na Página Inicial ([app/busca.js](file:///c:/IFAL/Reitoria/SIPAC/app/busca.js)):**
     - Na função `inicializarApp()`, a presença dos parâmetros `sistema`, `modulo` e `q` (ou a recuperação do `sessionStorage`) restaura os seletores e o campo de texto, disparando a filtragem contextualizada imediata.
  5. **Cobertura de Testes ([app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py)):**
     - Adicionados os testes `test_06_botao_voltar_presente_com_id` e `test_03_botao_voltar_preserva_contexto_busca`.
     - Suíte ampliada para **15 testes automatizados (100% aprovados)**.
  6. **Homologação E2E via Navegador Real (Chrome DevTools):**
     - O subagente de browser validou o ciclo completo: `manual.html` ➔ clique em `#btnVoltarBusca` ➔ retorno a `index.html` com `selectSistema="SIPAC"`, `selectModulo="transporte"` e `searchInput="cadastrar motorista"` com **0 erros** no console.

---


---

### [2026-11-10] — Correção Crítica: Sincronização de Manuais/Telas e Criação de Suíte de Testes Automatizados Pré-Produção
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** O usuário reportou que, ao pesquisar por *"cadastrar motorista"* no sistema **SIPAC**, módulo **Transporte** (`TUT-TRA-02`), e clicar no botão `📖 Manual (Roteiro Oficial)`, o sistema exibia o manual de **Patrimônio** em vez do manual de Transporte. Foi solicitada a correção e a criação de uma suíte de testes para validação prévia antes de qualquer deploy em produção.
- **Diagnóstico e Causa Raiz:**
  1. As páginas [app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) e [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html) possuíam cópias legadas inline e estáticas dos objetos `MANUAIS` e `FLUXOS` contendo apenas os 11 tutoriais de Patrimônio Móvel (`TUT-PAT-01` a `TUT-PAT-11`), sem carregar a base unificada [app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js).
  2. Ao receber parâmetros de outros módulos na URL (ex: `?tut=TUT-TRA-02`), a chave não era encontrada no objeto local restrito, forçando a página a reverter para o valor inicial padrão `TUT-PAT-01` (Tombamento Manual de Patrimônio).
  3. O rodapé do manual oficial possuía a string estática `"Módulo de Patrimônio Móvel"`.
- **Ações e Correções Implementadas:**
  1. **Eliminação de Código Redundante e Unificação de Dados:**
     - Remoção dos blocos inline legados (+1.000 linhas de redundância eliminadas de `manual.html` e `tutorial.html`).
     - Inclusão da importação externa `<script src="dados_tutoriais.js"></script>` em ambas as páginas, unificando a fonte de dados para todos os 22 tutoriais (Patrimônio, Transporte, Catálogo e Almoxarifado).
  2. **Sincronização Dinâmica de Seletores e Abas:**
     - O dropdown `<select>` é sincronizado automaticamente com o código recebido via `?tut=...`.
     - Os links das abas superiores (`btnModoTela`, `btnModoBanco`, `btnModoManual`) agora preservam dinamicamente o código do tutorial ativo.
     - O rodapé do manual oficial agora exibe dinamicamente o título do módulo correspondente (`${dados.tituloDoc}`).
  3. **Criação da Suíte de Testes Automatizados ([app/tests/test_sistema.py](file:///c:/IFAL/Reitoria/SIPAC/app/tests/test_sistema.py)):**
     - Criada suíte completa em Python/Node.js com **13 testes automatizados**:
       - `test_01_sistemas_e_modulos_validos`: IDs únicos e ativos em `sistemas.json` e `modulos.json`.
       - `test_02_integridade_referencial_modulo_sistema`: Validação de FK relacional `modulo.sistema_id`.
       - `test_03_integridade_referencial_tutorial_modulo`: Validação de FK relacional `tutorial.modulo_id`.
       - `test_04_existencia_dos_arquivos_markdown`: Checagem física de existência de todos os arquivos `.md` no disco.
       - `test_05_completude_fluxos_e_manuais_js`: Garantia de 100% de cobertura dos 22 tutoriais em `FLUXOS` e `MANUAIS`.
       - `test_06_sintaxe_javascript`: Compilação Node.js sem erros de sintaxe em todos os arquivos `.js`.
       - `test_01_script_dados_tutoriais_importado`: Checagem de tag `<script src="dados_tutoriais.js">`.
       - `test_02_ausencia_de_manuais_duplicados_inline`: Prevenção de regressão por cópias locais.
       - `test_03_todos_tutoriais_presentes_nos_selects`: Validação dos 22 `<option>` em cada `<select>`.
       - `test_04` e `test_05`: Validação da sincronização de parâmetros de URL.
       - `test_01_cenario_usuario_transporte_nao_abre_patrimonio`: Validação estrita do caso de uso de Transporte.
       - `test_02_todos_os_22_tutoriais_carregam_seus_proprios_manuais`: Teste em lote com os 22 tutoriais garantindo que nenhum reverte para patrimônio.
     - Resultado: **13/13 testes aprovados (100% OK)**.
  4. **Auditoria em Navegador Real (Chrome DevTools):**
     - O subagente de browser navegou em `manual.html?tut=TUT-TRA-02` e `tutorial.html?tut=TUT-TRA-02&modo=tela`, confirmando a exibição fiel do Módulo de Transportes e **0 erros** no console.

---


---

### [2026-11-10] — Módulo Transporte: Tutoriais de Multas (TUT-TRA-05), Abastecimento (TUT-TRA-06) e Gasto/Manutenção (TUT-TRA-07)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para elaborar no módulo de Transportes tutoriais completos para **Abastecimento**, **Gasto / Manutenção** e **Multas**, integrando-os aos manuais interativos e à base relacional de busca.
- **Entregas Realizadas:**
  1. **Tutorial de Multas de Trânsito ([TUT-TRA-05-cadastrar-multa.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-05-cadastrar-multa.md)):**
     - Roteiro operacional abrangendo Notificação de Autuação, Notificação de Penalidade (com código de barras e desconto legal de 20%), Identificação do Condutor Infrator por cruzamento com os deslocamentos do SIPAC, prazos para Recurso/Defesa e Ressarcimento ao Erário.
  2. **Tutorial de Abastecimento da Frota ([TUT-TRA-06-abastecimento-veiculos.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-06-abastecimento-veiculos.md)):**
     - Roteiro operacional em 2 etapas: (1) Identificação do veículo, motorista, odômetro na bomba, posto credenciado e NFC-e; (2) Tipo de combustível, volume, valor unitário, valor total pago e cálculo automatizado de rendimento energético ($Km/L$).
  3. **Tutorial de Gastos e Manutenção da Frota ([TUT-TRA-07-gastos-manutencao-veiculos.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-07-gastos-manutencao-veiculos.md)):**
     - Roteiro operacional de Ordem de Serviço (OS) preventiva, corretiva e emergencial: abertura com bloqueio automático do veículo na frota, lançamento de peças e mão de obra com desconto contratual da licitação, atesto técnico do fiscal e liberação para liquidação contábil.
  4. **Simulador Interativo e Manual Apostilado ([app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js)):**
     - Inclusão dos objetos `FLUXOS` e `MANUAIS` para `TUT-TRA-06` e `TUT-TRA-07`, com sintaxe validada e auditada no Node.js (`node -c`).
  5. **Atualização dos Seletores e Telas ([app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html) & [app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html)):**
     - Adicionados os itens `TUT-TRA-06` e `TUT-TRA-07` no menu de seleção rápida de Transporte.
  6. **Reindexação e Sincronização Relacional ([app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) & [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js)):**
     - Reindexado com sucesso via [app/busca.py](file:///c:/IFAL/Reitoria/SIPAC/app/busca.py), totalizando **22 tutoriais** em produção.

---


---

### [2026-11-10] — Módulo Transporte: Tutorial de Gestão de Veículos da Frota com 3 Opções (Cadastrar, Alterar e Alterar Km)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para criar/reestruturar o tutorial de veículo sob o menu `Frota → Veículo` do módulo de Transportes, contemplando integralmente as três operações: **Cadastrar**, **Alterar** e **Alterar Km (Hodômetro)**.
- **Entregas Realizadas:**
  1. **Tutorial Markdown Especializado ([TUT-TRA-01-cadastrar-veiculo-frota.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-01-cadastrar-veiculo-frota.md)):**
     - **Opção 1 (Cadastrar Veículo):** Formulário em duas etapas (dados do CRLV: placa, RENAVAM, chassi, marca/modelo, cor, e dados operacionais: capacidade, combustível, hodômetro inicial e unidade de alocação/campus).
     - **Opção 2 (Listar / Alterar Veículo):** Consulta com filtros de placa/modelo/situação, remanejamento de veículos entre campi e bloqueio operacional (*Em Manutenção* e *Inativo / Devolvido*).
     - **Opção 3 (Alterar Km / Hodômetro):** Retificação fundamentada e auditada da quilometragem física do velocímetro (troca de painel, erros de digitação e acertos pós-oficina), com justificativa obrigatória e validações de integridade.
  2. **Modelagem de Dados e Banco DER ([Banco/TUT-TRA-01-modelo-dados-relacionamentos.md](file:///c:/IFAL/Reitoria/SIPAC/Banco/TUT-TRA-01-modelo-dados-relacionamentos.md)):**
     - Adicionada a entidade `transporte.historico_odometro` e o diagrama Mermaid mapeando o log de auditoria de alterações de Km.
  3. **Simulador Interativo e Manual Apostilado ([app/dados_tutoriais.js](file:///c:/IFAL/Reitoria/SIPAC/app/dados_tutoriais.js)):**
     - Atualizados os objetos `FLUXOS["TUT-TRA-01"]` e `MANUAIS["TUT-TRA-01"]` com os 3 passos guiados das operações de Veículo.
  4. **Indexação e Busca ([app/tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/tutoriais.json) & [app/busca.py](file:///c:/IFAL/Reitoria/SIPAC/app/busca.py)):**
     - Reindexado com sucesso pelo `busca.py`, sincronizando `app/sistemas.js` e a busca no aplicativo web.

---


---

### [2026-11-10] — Desacoplamento Total de Estilos e Scripts: `estilo.css`, `busca.js` e Validação no Chrome DevTools
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação do usuário para extrair todos os estilos CSS de dentro do HTML e modularizar a aplicação, tornando o [app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html) enxuto, semântico e com responsabilidades bem definidas, além de diagnosticar e sanar o problema reportado na busca.
- **Entregas & Correções Realizadas:**
  1. **Extração e Centralização de Estilos ([app/estilo.css](file:///c:/IFAL/Reitoria/SIPAC/app/estilo.css)):**
     - Remoção de todo o bloco `<style>` interno do HTML.
     - Criação do arquivo [app/estilo.css](file:///c:/IFAL/Reitoria/SIPAC/app/estilo.css) (7.6 KB), importado via `<link rel="stylesheet" href="estilo.css">`.
     - Padronização das classes de tags rápidas (`.quick-tags-wrapper`, `.quick-tags-label`, `.quick-tag`).
  2. **Modularização da Lógica de Negócio ([app/busca.js](file:///c:/IFAL/Reitoria/SIPAC/app/busca.js)):**
     - Todo o código JavaScript da interface foi extraído para [app/busca.js](file:///c:/IFAL/Reitoria/SIPAC/app/busca.js) (14 KB) e carregado com atributo `defer`.
     - Diagnóstico e correção do erro de referência: o elemento `#quickTagsLabel` estava ausente no HTML, interrompendo a renderização antes do `executarBusca()`.
     - Correção do fluxo assíncrono na inicialização: `inicializarApp()` carrega o catálogo e renderiza a lista de tutoriais de forma síncrona/imediata com fallback offline de [app/sistemas.js](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.js).
  3. **Limpeza Radical do [app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html):**
     - O arquivo HTML foi reduzido para apenas **65 linhas** de marcação semântica pura, livre de CSS embutido e de scripts monolíticos.
  4. **Auditoria e Homologação Automatizada via Navegador Real (Chrome DevTools):**
     - Executado teste fim a fim com o subagente web na URL local `file:///c:/IFAL/Reitoria/SIPAC/app/index.html`.
     - Validados: carregamento dos 20 tutoriais, busca por termos parciais e compostos (*"tombamento"*, *"veiculo"*), alternância hierárquica de Sistemas (SIPAC vs SIGADMIN) e Módulos (Patrimônio, Transporte, Almoxarifado), e console 100% limpo com **0 erros**.

---


---

### [2026-11-10] — Conclusão Integral dos Módulos de Transporte e Almoxarifado & Catálogo
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Elaboração de todas as rotinas prioritárias dos módulos de Transporte (5 tutoriais) e Almoxarifado & Catálogo de Materiais (4 tutoriais), totalizando 9 novos tutoriais completos integrados à base do SIPAC (acumulando 20 tutoriais indexados).
- **Entregas Realizadas:**
  1. **Tutoriais Oficiais do Módulo de Transporte (`Tutorial/SIPAC/Transporte/`):**
     - [TUT-TRA-01-cadastrar-frota-motorista.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-01-cadastrar-frota-motorista.md): Cadastramento da frota institucional (veículos próprios, locados ou cedidos) e habilitação de condutores com CNH válida.
     - [TUT-TRA-02-solicitar-reserva-veiculo.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-02-solicitar-reserva-veiculo.md): Solicitação formal no Portal Administrativo com itinerário, cronograma, relação de passageiros e justificativa pública.
     - [TUT-TRA-03-atender-reserva-veiculo.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-03-atender-reserva-veiculo.md): Triagem, deferimento com alocação de veículo/motorista ou indeferimento justificado (com a trava crítica de bloqueio definitivo de reabertura).
     - [TUT-TRA-04-registrar-saida-retorno.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-04-registrar-saida-retorno.md): Controle de portaria, registro de odômetro de saída/retorno, combustível, avarias e cálculo automático da quilometragem percorrida.
     - [TUT-TRA-05-cadastrar-multa.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-05-cadastrar-multa.md): Notificações de autuação e penalidade, cruzamento com escalas para identificação do condutor infrator e ressarcimento ao erário.
  2. **Tutoriais de Catálogo & Almoxarifado (`Tutorial/SIPAC/Catalogo/` e `Tutorial/SIPAC/Almoxarifado/`):**
     - [TUT-CAT-01-consulta-cadastro-material.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Catalogo/TUT-CAT-01-consulta-cadastro-material.md): Consulta geral no catálogo padronizado e solicitação formal de inclusão de novos materiais alinhados ao CATMAT federal.
     - [TUT-ALM-01-requisicao-material.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Almoxarifado/TUT-ALM-01-requisicao-material.md): Pedido de materiais de consumo estocados no almoxarifado pelo Portal Administrativo com consulta de saldos físicos.
     - [TUT-ALM-02-atendimento-requisicao.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Almoxarifado/TUT-ALM-02-atendimento-requisicao.md): Triagem, definição de quantidades atendidas, Guia de Fornecimento com termo de recebimento e baixa contábil e física no estoque.
     - [TUT-ALM-03-entrada-materiais-estoque.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Almoxarifado/TUT-ALM-03-entrada-materiais-estoque.md): Entrada de mercadorias por NF-e vinculada a Nota de Empenho, atesto de recebimento definitivo e atualização contábil do RMA.
  3. **Mapeamento Relacional e Engenharia Reversa de Banco (`Banco/`):**
     - [TUT-TRA-01-modelo-dados-relacionamentos.md](file:///c:/IFAL/Reitoria/SIPAC/Banco/TUT-TRA-01-modelo-dados-relacionamentos.md): Diagrama ER Mermaid e dicionário das tabelas do esquema `transporte`.
     - [TUT-ALM-01-modelo-dados-relacionamentos.md](file:///c:/IFAL/Reitoria/SIPAC/Banco/TUT-ALM-01-modelo-dados-relacionamentos.md): Diagrama ER Mermaid e dicionário das tabelas dos esquemas `catalogo` e `almoxarifado`.
  4. **Integração no App Interativo:**
     - `app/dados_tutoriais.js`: Inclusão dos 9 objetos nos dicionários `FLUXOS` (simulador interativo de telas) e `MANUAIS` (roteiro oficial apostilado em formato institucional).
     - `app/index.html`: Inclusão das 9 rotinas no array `TUTORIAIS` com tags de busca, caminhos e regras de erros comuns.
     - `app/tutorial.html` e `app/manual.html`: Inclusão dos grupos de opções (`<optgroup>`) no seletor suspenso da barra superior unificada para navegação entre todos os 20 tutoriais.
     - `app/busca.py`: Reindexação automática gerando `app/indice_tutoriais.json` com 20 tutoriais completos e sincronizando `app/sistemas.js`.
     - `05_tarefas_backlog.mb`: Atualização do painel de controle (20 rotinas concluídas de 34 mapeadas).

---


---

### [2026-11-10] — Auditoria e Remoção do Arquivo Legado `Tutorial/indice_busca.json`
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Verificação solicitada pelo usuário sobre a utilidade do arquivo `Tutorial/indice_busca.json`.
- **Diagnóstico & Ação:**
  - Identificado que o arquivo era um resquício preliminar (gerado antes da criação da pasta `app/` e do desmembramento dos 11 tutoriais atômicos), contendo apenas 6 tutoriais desatualizados e rotas antigas.
  - O sistema oficial de indexação utiliza e atualiza ativamente o [app/indice_tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/indice_tutoriais.json) (11 tutoriais, com metadados de sistema e módulos).
  - Como nenhum script, página ou rotina dependia de `Tutorial/indice_busca.json`, o arquivo legado foi removido definitivamente para evitar redundâncias e ambiguidades no repositório.

---


---

### [2026-11-10] — Exemplos Rápidos Dinâmicos Vinculados a Cada Módulo
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação para que os atalhos de "Exemplos rápidos:" sejam trocados e atualizados dinamicamente de acordo com o módulo selecionado no filtro hierárquico.
- **Entregas Realizadas:**
  1. Criação do mapa `EXEMPLOS_POR_MODULO` com listas de termos e dúvidas frequentes especializadas para cada módulo dos sistemas (Patrimônio Móvel, Transporte, Almoxarifado, Catálogo, Compras, Licitação, Contratos, Orçamento, Protocolo, Férias, Ponto, etc.).
  2. Implementação da função reativa `renderizarExemplosRapidos(moduloNome, sistemaId)` em [app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html):
     - Ao alternar o módulo no dropdown, os botões de atalho da seção "Exemplos rápidos em [Módulo]:" se transformam imediatamente com os termos típicos daquele tema.
     - Se nenhum módulo for selecionado ("Todos os Módulos"), exibe os atalhos gerais do sistema institucional ativo.
     - O clique em qualquer tag preenche o campo de texto e executa a busca de forma estritamente restrita ao escopo do sistema e módulo ativo.

---


---

### [2026-11-10] — Disposição Hierárquica Unificada da Busca (Sistema ➔ Módulo ➔ Termo)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação para consolidar os filtros de Sistema e Módulo dentro do mesmo card da caixa de busca (`.search-box`), posicionados no topo, aplicando uma filtragem estritamente hierárquica (Nível 1: Sistema ➔ Nível 2: Módulos do Sistema ➔ Nível 3: Termo de Busca restrito ao escopo selecionado).
- **Entregas Realizadas:**
  1. **Disposição dos Campos na Interface ([app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html)):**
     - Inclusão dos seletores hierárquicos no topo interno da `div.search-box`:
       - `🖥️ 1. Sistema Institucional`
       - `📂 2. Módulo do Sistema`
     - Campo de texto de busca posicionado logo abaixo dos seletores, seguido pelas tags de atalhos rápidos.
  2. **Comportamento Hierárquico Estrito:**
     - A escolha do Sistema carrega imediatamente e apenas os módulos associados a ele.
     - A digitação no campo de busca pesquisa unicamente dentro do universo de tutoriais do Sistema e do Módulo selecionados.
     - Atualização dinâmica do placeholder do campo de texto com orientações contextualizadas do escopo ativo.
     - Painel explicativo `🎯 Escopo Hierárquico: [Sistema] › [Módulo] (Buscando: [termo])`.
     - *Empty-state* contextual com orientações de ampliação do escopo.

---


---

### [2026-11-10] — Arquitetura Multissistemas (SIPAC, SIGRH, SIGADMIN, SUAP) & Filtros Conectados
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação para consolidar o padrão visual e de design para implementações futuras, reorganizar a pasta de tutoriais em subpastas por sistema e adicionar filtros por Sistema e Módulo na tela inicial de busca com configuração extensível em JSON.
- **Entregas Realizadas:**
  1. **Governança & Padrão Visual:**
     - Atualização do [02_padrao_visual_telas.mb](file:///c:/IFAL/Reitoria/SIPAC/02_padrao_visual_telas.mb) documentando formalmente:
       - O Padrão da Barra Superior Unificada (Segmented Control em pílula com os 3 modos: Manual, Telas e Banco);
       - O Padrão do Manual Apostilado Oficial (Folha A4, cabeçalho governamental IFAL, telas reais emuladas, minuta de termo de responsabilidade e código de barras);
       - O Padrão da Central de Busca Multissistemas com filtros dinâmicos.
     - Atualização do [04_rotinas_publicacao.mb](file:///c:/IFAL/Reitoria/SIPAC/04_rotinas_publicacao.mb) fixando a hierarquia de diretórios por sistema.
  2. **Reorganização de Diretórios de Tutoriais:**
     - Criada a estrutura de pastas por sistema:
       - `Tutorial/SIPAC/` (alocando os 11 módulos do SIPAC: Patrimônio, Transporte, Almoxarifado, etc.);
       - `Tutorial/SIGRH/` (preparado para vida funcional, férias, ponto);
       - `Tutorial/SIGADMIN/` (preparado para permissões, unidades, auditoria);
       - `Tutorial/SUAP/` (preparado para ensino, pesquisa, extensão e apoio).
  3. **Configuração Extensível em JSON ([app/sistemas.json](file:///c:/IFAL/Reitoria/SIPAC/app/sistemas.json)):**
     - Mapeamento completo dos sistemas e de seus módulos associados, permitindo inclusão de novos sistemas de forma declarativa sem alterar o código-fonte principal.
  4. **Filtros Dinâmicos na Central de Busca ([app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html)):**
     - Inclusão dos seletores interativos conectados de **Sistema** e **Módulo**:
       - Ao trocar de sistema, a lista de módulos é populada automaticamente em tempo real;
       - A busca por texto se integra harmonicamente com os filtros de sistema e módulo;
       - Identificação visual nos cards com a tag do sistema (`SIPAC`) e a tag do módulo (`Patrimônio Móvel`);
       - Tratamento de *empty-state* para sistemas/módulos ainda no backlog institucional.
  5. **Atualização do Indexador Python ([app/busca.py](file:///c:/IFAL/Reitoria/SIPAC/app/busca.py)):**
     - Suporte nativo à varredura recursiva em `Tutorial/<SISTEMA>/<MODULO>/...` com extração do sistema e exportação para [app/indice_tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/indice_tutoriais.json).

---


---

### [2026-11-10] — Padronização Universal dos 3 Modos de Visualização e Navegação
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação de uniformização das opções e estilos dos botões de alternância de visualização entre o Manual Oficial, o Simulador de Telas e o Banco de Dados.
- **Entregas Realizadas:**
  1. Criação de um padrão visual e funcional idêntico (barra superior com segmented control em pílula) adotado em todas as interfaces:
     - **`📖 Manual (Roteiro Oficial)`**: Visualização em formato de apostila oficial diagramada (estilo UFRN/IFAL) pronta para leitura e PDF.
     - **`🖥️ Telas do SIPAC`**: Formulários interativos fiéis com navegação por passos guiados e preenchimento didático.
     - **`🗄️ Tabelas do Banco (DER)`**: Estrutura física das tabelas PostgreSQL, PKs/FKs e matriz De-Para.
  2. Implementação em [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html) e [app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) com sincronização em tempo real do tutorial selecionado no dropdown e atualização dinâmica dos links de transição.
  3. Atualização dos cards de busca em [app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html) para usarem estritamente os mesmos 3 rótulos padronizados.

---


---

### [2026-11-10] — Remoção de Links para Arquivos Brutos `.mb` / `.md` nas Interfaces
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação para não exibir links nem direcionar o usuário final para arquivos de texto bruto em Markdown/MB, concentrando toda a experiência visual nos Manuais Oficiais Apostilados e nas Telas Simuladas.
- **Ajustes Realizados:**
  1. Remoção de todos os botões e tags com links diretos para arquivos `.mb` e `.md` em [app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html).
  2. Substituição do link de DDL `.md` na visualização do banco de [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html) pelo link direto para a imagem gráfica do diagrama de dados ([Banco/diagrama - patrimonio.png](file:///c:/IFAL/Reitoria/SIPAC/Banco/diagrama%20-%20patrimonio.png)).
  3. A experiência do usuário agora opera exclusivamente através de:
     - **📖 Roteiro Oficial (Manual / Apostila):** Guia diagramado pronto para leitura e impressão PDF.
     - **🖥️ Telas Simuladas:** Formulários do SIPAC interativos com passos guiados.
     - **🗄️ Banco de Dados (DER):** Cards estruturais das tabelas físicas e matriz De-Para.

---


---

### [2026-11-10] — Lançamento do Manual Oficial Diagramado (Apostila SIPAC) & Enriquecimento do Simulador
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação para substituir a visualização de código markdown bruto por um manual completo diagramado no estilo do roteiro oficial do SIPAC (`Material de Terceiro/patrimonio/SIPAC.Modulo.Patrimonio.Roteiro-Tombamento-Manual.pdf`), além de enriquecer os fluxos simulados dos tutoriais de inventário e contabilidade.
- **Entregas Realizadas:**
  1. **Criação do [app/manual.html](file:///c:/IFAL/Reitoria/SIPAC/app/manual.html) (Manual Apostilado Oficial):**
     - Layout estilo A4 idêntico aos roteiros oficiais da UFRN/IFAL:
       - Cabeçalho formal do IFAL com brasão institucional, pró-reitoria e versão do sistema.
       - Seção destacada de **Descrição da Rotina** e **Acesso no SIPAC** com trilha de breadcrumbs.
       - **Passo a passo com telas fiéis do SIPAC embutidas**: degradê azul característico, tabelas de formulário com dados pré-preenchidos do IFAL, botões de ação e tabelas de itens adicionados.
       - Balões chamativos de **Dica / Atenção**, ícones e notas operacionais de botões (como alterar/excluir item e imprimir plaqueta).
       - **Documentos de Saída Gerados:** Visualização da minuta do **Termo de Responsabilidade** com cabeçalho da República, dados do servidor, relação de bens e linhas de assinatura formal, além do modelo de **Etiqueta Patrimonial** com código de barras visual.
       - Recurso de **Impressão / PDF (`window.print()`)** configurado via `@media print` para papel A4 com quebra de página controlada (`page-break-inside: avoid`).
  2. **Enriquecimento do Simulador Interativo ([app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html)):**
     - Cobertura completa de todos os 11 tutoriais de Patrimônio Móvel no seletor e no script.
     - Telas simuladas específicas com múltiplos passos para:
       - `TUT-PAT-07`: Cadastro da Portaria de Vigência e designação de membros/presidente da comissão.
       - `TUT-PAT-08`: Abertura de sala, bipagem de tombos com 10 dígitos e relato de bens sem plaqueta.
       - `TUT-PAT-09`: Painel de status das salas e consolidação automática de localização no banco de dados.
       - `TUT-PAT-10`: Emissão de relatórios conclusivos (Faltas, Sobras, Sem Tombo).
       - `TUT-PAT-11`: Balanço contábil do RMB Sintético e conciliação com o SIAFI.
     - Botão integrado no cabeçalho: `📖 Roteiro Oficial (Manual)` sincronizado com o tutorial selecionado.
  3. **Atualização da Central de Busca ([app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html)):**
     - O botão de ação de cada card agora direciona prioritariamente para o **Roteiro Oficial Apostilado** (`📖 Roteiro Oficial (Manual)`), permitindo também acesso direto ao simulador (`🖥️ Telas Simuladas`), ao banco (`🗄️ Banco (DER)`) e ao código fonte bruto (`📄 .md`).

---


---

### [2026-11-10] — Divisão do TUT-PAT-04 em Dois Tutoriais Atômicos (Cancelamento e Reativação)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação de divisão do tutorial 04 para tratar Cancelamento e Reativação de Tombamento como procedimentos autônomos.
- **Entregas Realizadas:**
  1. Criação do [TUT-PAT-04-cancelar-tombamento.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-04-cancelar-tombamento.md) (foco exclusivo em anulação de tombo, justificativa técnica e estorno financeiro no RMB).
  2. Criação do [TUT-PAT-05-reativar-tombamento.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-05-reativar-tombamento.md) (foco exclusivo em reincorporação ao acervo ativo, reatribuição de localidade/responsável e novo Termo).
  3. Renumeração dos tutoriais subsequentes:
     - `TUT-PAT-06`: Acautelamento de Bens (Uso Externo).
     - `TUT-PAT-07`: Guia Prático de Implantação e Levantamento Patrimonial.
     - `TUT-PAT-08`: Relatório Mensal de Bens (RMB Contábil).
  4. Sincronização da aplicação web ([app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html) e [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html)), do indexador [app/busca.py](file:///c:/IFAL/Reitoria/SIPAC/app/busca.py) e do quadro [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb) (8 de 8 rotinas concluídas em Patrimônio Móvel).

---


---

### [2026-11-10] — Mapeamento do Modelo Relacional do Banco para o TUT-PAT-01
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Engenharia reversa estrutural das tabelas e relacionamentos do módulo de patrimônio a partir do diagrama oficial em imagem fornecido em `Banco/diagrama - patrimonio.png`.
- **Entregas Realizadas:**
  1. Criação do arquivo técnico [Banco/TUT-PAT-01-modelo-dados-relacionamentos.md](file:///c:/IFAL/Reitoria/SIPAC/Banco/TUT-PAT-01-modelo-dados-relacionamentos.md).
  2. Mapeamento detalhado da entidade central `bem` e suas chaves estrangeiras:
     - `tipo_entrada_bem` (classificação da modalidade de entrada).
     - `termo_responsabilidade` (vinculação de carga e chefia).
     - `local_bem` (endereçamento físico por sala/bloco).
     - `doador` (pessoa física/jurídica cedente).
     - `movimentacao_bem` (histórico de auditoria inicial).
  3. Diagrama Entidade-Relacionamento (ERD) em Mermaid demonstrando a cardinalidade das chaves primárias e estrangeiras.
  4. Matriz De-Para relacionando cada campo visual das telas do tutorial com a respectiva coluna física no banco de dados do SIPAC.
  5. Vinculação cruzada no tutorial [TUT-PAT-01-tombamento-manual.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-01-tombamento-manual.md).

---


---

### [2026-11-10] — Inclusão de Recurso de Exportação em PDF & Diretrizes de Design
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação de aprimoramento visual e possibilidade de exportação de manuais/tutoriais em PDF para o usuário final.
- **Entregas Realizadas:**
  1. Adicionado o botão **"🖨️ Gerar PDF"** no [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html) com estilização `@media print` específica para conversão direta em PDF no navegador (com cabeçalhos limpos, remoção de botões de controle e paginação sem quebras abruptas).
  2. Atualização de [04_rotinas_publicacao.mb](file:///c:/IFAL/Reitoria/SIPAC/04_rotinas_publicacao.mb) com a seção de diretrizes visuais e padrões de exportação em PDF.

---


---

### [2026-11-10] — Criação do Simulador de Telas Interativo do SIPAC (`app/tutorial.html`)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Evolução da interface de usuário com visualização simplificada das telas reais do SIPAC e simulação de preenchimento de campos com valores possíveis.
- **Entregas Realizadas:**
  1. Criação do arquivo [app/tutorial.html](file:///c:/IFAL/Reitoria/SIPAC/app/tutorial.html):
     - Interface fiel ao layout institucional do SIPAC (paleta clássica azul/cinza, breadcrumbs de navegação, tabelas zebradas de formulário, botões de ação e campos com asterisco de obrigatoriedade).
     - Stepper de passos interativo (`Passo 1 ➔ Passo 2 ➔ Passo 3`) com botões de avanço e retorno.
     - Simulação de valores reais preenchidos (processos, tombos de 10 dígitos, fornecedores, grupos CATMAT e justificativas).
     - Painel lateral didático com explicações campo a campo em linguagem simplificada e alertas de erros comuns.
     - Suporte dinâmico aos tutoriais de Patrimônio Móvel (`TUT-PAT-01`, `TUT-PAT-02`, `TUT-PAT-04`, `TUT-PAT-05`, `TUT-PAT-06`).
  2. Atualização de [app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html):
     - Inclusão do botão de acesso direto **"🖥️ Ver Telas Simuladas"** em cada cartão de resultado da busca.

---


---

### [2026-11-10] — Centralização da Aplicação de Busca na Pasta `/app`
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Organização da arquitetura do repositório, isolando os componentes da aplicação web e do indexador na pasta dedicada `/app`.
- **Entregas Realizadas:**
  1. Criação da pasta [app/](file:///c:/IFAL/Reitoria/SIPAC/app).
  2. Implementação de [app/index.html](file:///c:/IFAL/Reitoria/SIPAC/app/index.html) com caminhos relativos aos tutoriais (`../Tutorial/...`) e interface responsiva otimizada.
  3. Movimentação e ajuste do script [app/busca.py](file:///c:/IFAL/Reitoria/SIPAC/app/busca.py) e geração automática de [app/indice_tutoriais.json](file:///c:/IFAL/Reitoria/SIPAC/app/indice_tutoriais.json).
  4. Criação do facilitador [iniciar_busca.bat](file:///c:/IFAL/Reitoria/SIPAC/iniciar_busca.bat) na raiz para inicialização instantânea no navegador.
  5. Atualização da estrutura oficial no [projeto.mb](file:///c:/IFAL/Reitoria/SIPAC/projeto.mb).

---


---

### [2026-11-10] — Implementação do Sistema de Busca Ágil de Tutoriais (CLI & Web)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Criação de um mecanismo ágil para consulta em linguagem natural e localização instantânea de procedimentos e soluções de erros no SIPAC.
- **Entregas Realizadas:**
  1. Criação do script [busca.py](file:///c:/IFAL/Reitoria/SIPAC/busca.py):
     - Mecanismo em Python com normalização de acentos, tokenização e cálculo ponderado de relevância (BM25/TF-IDF simplificado com foco em títulos, caminhos, FAQs e tags).
     - Exportação automática do índice estruturado em [Tutorial/indice_busca.json](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/indice_busca.json).
     - Busca via linha de comando (ex.: `python busca.py "estou com erro no tombamento de um bem"`).
  2. Criação do painel visual [busca.html](file:///c:/IFAL/Reitoria/SIPAC/busca.html):
     - Interface web moderna, leve e responsiva (design institucional IFAL).
     - Busca em tempo real conforme a digitação, botões de atalhos rápidos ("Erro no tombamento", "Tombo inválido 10 dígitos", "Transferir para outra sala", "RMB divergente"), caminhos no SIPAC e resolução imediata de dúvidas.
  3. Validação do caso de uso teste: *"estou com erro no tombamento de um bem"*, retornando com máxima relevância os tutoriais `TUT-PAT-04` (Cancelar/Reativar Tombo), `TUT-PAT-01` (Tombamento Manual) e `TUT-PAT-03` (Formato 10 dígitos).

---


---

### [2026-11-10] — Conclusão do Bloco de Patrimônio Móvel & Pausa Planejada
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Finalização com 100% de cobertura do ciclo de vida de Patrimônio Móvel (7 tutoriais) e consolidação da infraestrutura `.mb`.
- **Decisões Registradas:**
  1. O módulo de **Patrimônio Móvel** foi integralmente documentado, cobrindo tombamento manual, transferências, inventário físico, cancelamento/reativação, acautelamento, guia anti-erros de levantamento patrimonial e RMB contábil.
  2. Demais módulos (Transporte, Almoxarifado, Protocolo, Compras, Licitação, Contratos, Orçamento, etc.) permanecem mapeados no [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb) para execução nas próximas sessões.

---


---

### [2026-11-10] — Conclusão do Tutorial: TUT-PAT-07 (RMB Sintético/Analítico e Fluxo de Influência Contábil)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Elaboração do manual contábil e mapa de rastreabilidade para conciliação do patrimônio com o SIAFI.
- **Entregas Realizadas:**
  1. Criação do arquivo [TUT-PAT-07-rmb-sintetico-analitico-fluxo-contabil.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-07-rmb-sintetico-analitico-fluxo-contabil.md) na pasta `Tutorial/Patrimonio/`.
  2. Mapeamento completo:
     - Emissão técnica do RMB Sintético (visão por conta contábil) e RMB Analítico (visão item a item).
     - Diagrama visual Mermaid correlacionando cada rotina operacional do SIPAC (entradas, saídas, baixas, depreciação) com as colunas do RMB.
     - Tabela Guia de Rastreabilidade e Correções: diagnóstico de divergências e localização exata no menu SIPAC para estorno ou ajuste contábil.
     - Ordem cronológica recomendada para o fechamento mensal com o SIAFI.
  3. Atualização do [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb): 7 rotinas de Patrimônio Móvel mapeadas e 100% concluídas, totalizando 7 de 31 rotinas globais concluídas.

---


---

### [2026-11-10] — Conclusão do Tutorial: TUT-PAT-06 (Guia Prático de Implantação e Levantamento Patrimonial)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Elaboração de guia aprofundado para mitigar os gargalos críticos relatados na implantação e execução do levantamento patrimonial.
- **Entregas Realizadas:**
  1. Criação do arquivo [TUT-PAT-06-guia-implantacao-levantamento-patrimonial.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-06-guia-implantacao-levantamento-patrimonial.md) na pasta `Tutorial/Patrimonio/`.
  2. Cobertura completa de pontos críticos de travamento:
     - Cadastro mandatório prévio de localidades físicas por sala/laboratório.
     - Padrão sequencial de 10 dígitos numéricos para tombos (zeros à esquerda).
     - Mecanismo anti-perda de dados: salvamento periódico com "Salvar e Continuar Depois" e "Alterar Levantamento".
     - Tratamento de divergências: bens encontrados que pertencem a outra unidade.
     - Captura obrigatória de número de série para bens sem plaqueta em "Relatar Bens Sem Tombamento".
     - Fechamento seguro, autenticação com senha do gestor e matriz de tratamento de erros frequentes.
  3. Atualização do [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb): 6 rotinas de Patrimônio Móvel mapeadas e 100% concluídas, totalizando 6 de 30 rotinas globais concluídas.

---


---

### [2026-11-10] — Conclusão do Tutorial: TUT-PAT-05 (Termo de Acautelamento)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação e inclusão no escopo do procedimento regular para uso exclusivo e retirada externa de bens do IFAL.
- **Entregas Realizadas:**
  1. Criação do arquivo [TUT-PAT-05-acautelamento-bens.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-05-acautelamento-bens.md) na pasta `Tutorial/Patrimonio/`.
  2. Cobertura completa das 3 etapas:
     - **Abertura do Termo (Chefia / Gestor Local):** Seleção de servidor detentor, prazos de entrega e devolução prevista, alocação de itens com número de série e finalidade formal.
     - **Aceite da Cautela (Servidor Detentor):** Conferência física de acessórios e assinatura digital/chancela de responsabilidade.
     - **Devolução e Encerramento:** Teste de funcionamento físico pelo gestor, registro de estado conservação e baixa com comprovante de quitação patrimonial.
     - Protocolos para extravio, furto ou roubo (Boletim de Ocorrência, PAD/Sindicância).
  3. Atualização do [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb): 5 rotinas de Patrimônio Móvel mapeadas e concluídas (100%), totalizando 5 de 29 rotinas globais concluídas.

---


---

### [2026-11-10] — Conclusão do Tutorial: TUT-PAT-04 (Cancelar e Reativar Tombamento)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Solicitação e inclusão no escopo de duas rotinas operacionais críticas de retificação e reversão patrimonial.
- **Entregas Realizadas:**
  1. Criação do arquivo [TUT-PAT-04-cancelar-reativar-tombamento.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-04-cancelar-reativar-tombamento.md) na pasta `Tutorial/Patrimonio/`.
  2. Cobertura detalhada de:
     - **Cancelar Tombamento:** anulação de tombo cadastrado indevidamente, duplicidades, desfazimento com impacto contábil no RMB e validação obrigatória de processo e justificativa.
     - **Reativar Tombamento:** reintegração de bens baixados/cancelados por erro ou localizados por inventário, reatribuição de localidade/responsável, atualização do estado de conservação e novo Termo de Responsabilidade.
     - Regras de negócio quanto à perpétua unicidade do número patrimonial no banco do SIPAC e tratamento de bens com transferências anteriores.
  3. Atualização do [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb): 4 rotinas de Patrimônio Móvel mapeadas e concluídas (100%), totalizando 4 de 28 rotinas globais concluídas.

---


---

### [2026-11-10] — Conclusão do Tutorial: TUT-PAT-03 (Inventário e Levantamento Patrimonial)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Finalização do conjunto essencial de tutoriais do Módulo de Patrimônio Móvel.
- **Entregas Realizadas:**
  1. Criação do arquivo [TUT-PAT-03-inventario-bens.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-03-inventario-bens.md) na pasta `Tutorial/Patrimonio/`.
  2. Cobertura completa de:
     - Consulta Geral e histórico de bens com filtros avançados.
     - Emissão do Relatório Oficial de Inventário em formato PDF e Planilha.
     - Cadastro de Localidades Físicas (salas, laboratórios, blocos e responsáveis locais).
     - Execução do Levantamento Patrimonial in loco com bipagem de leitor de código de barras ou digitação de tombo de 10 dígitos.
     - Procedimento de registro em "Relatar Bens Sem Tombamento" com número de série para saneamento pela CPAT.
  3. Atualização do [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb): **100% das rotinas essenciais de Patrimônio Móvel concluídas** (3 de 3) e 3 de 27 rotinas gerais concluídas.

---


---

### [2026-11-10] — Conclusão do Tutorial: TUT-PAT-02 (Transferência e Movimentação de Bens)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Elaboração da rotina de movimentação patrimonial e alteração de carga/guarda.
- **Entregas Realizadas:**
  1. Criação do arquivo [TUT-PAT-02-transferencia-bens.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-02-transferencia-bens.md) na pasta `Tutorial/Patrimonio/`.
  2. Cobertura completa de:
     - Transferência definitiva entre unidades/campi distintos.
     - Transferência interna entre localidades da mesma unidade.
     - Envio de bens para recolhimento (inservíveis/depósito).
     - Rito de recebimento e aceite físico pela unidade destinatária.
     - Estorno de movimentação enviada com erro.
     - Emissão de Guia de Movimentação e novo Termo de Responsabilidade.
  3. Atualização dos indicadores no [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb) (2 de 27 rotinas concluídas).

---


---

### [2026-11-10] — Conclusão do Primeiro Tutorial Oficial: TUT-PAT-01 (Tombamento Manual)
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Elaboração do primeiro manual piloto do Módulo de Patrimônio Móvel.
- **Entregas Realizadas:**
  1. Criação do arquivo [TUT-PAT-01-tombamento-manual.md](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-01-tombamento-manual.md) na pasta `Tutorial/Patrimonio/`.
  2. Cobertura completa das rotinas de Outros Tipos de Entrada (doação, cessão, incorporação, restituição), definição de descritores, cadastro em lote, minuta do Termo de Responsabilidade e impressão de etiquetas patrimoniais.
  3. Atualização dos indicadores de progresso no [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb) (1 de 27 rotinas concluídas).

---


---

### [2026-11-10] — Definição do Público-Alvo e Autorização de Colaboradores Externos
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Definição do perfil operacional dos usuários finais do sistema (Item 5).
- **Decisões Registradas:**
  1. Definido que o executor de qualquer rotina no SIPAC será **sempre um servidor ativo** ou um **colaborador externo expressamente autorizado por um servidor ativo** (ex.: estagiários, bolsistas, apoio administrativo).
  2. Atualizados os arquivos [01_regras_negocio.mb](file:///c:/IFAL/Reitoria/SIPAC/01_regras_negocio.mb) e [03_seguranca_permissoes.mb](file:///c:/IFAL/Reitoria/SIPAC/03_seguranca_permissoes.mb) para estabelecer a corresponsabilidade legal do servidor ativo e a estrutura de delegação de acesso para colaboradores externos.

---


---

### [2026-11-10] — Estruturação Completa dos Arquivos de Governança `.mb`
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Aprovação da divisão modular de arquivos `.mb` na raiz do repositório.
- **Entregas Realizadas:**
  1. Criação de [01_regras_negocio.mb](file:///c:/IFAL/Reitoria/SIPAC/01_regras_negocio.mb): Mapeamento de regras transversais e regras operacionais dos 11 módulos SIPAC.
  2. Criação de [02_padrao_visual_telas.mb](file:///c:/IFAL/Reitoria/SIPAC/02_padrao_visual_telas.mb): Padrão de sintaxe, alertas Markdown, diagramas Mermaid e diretrizes de LGPD.
  3. Criação de [03_seguranca_permissoes.mb](file:///c:/IFAL/Reitoria/SIPAC/03_seguranca_permissoes.mb): Matriz de papéis de usuários e níveis de sigilo.
  4. Criação de [04_rotinas_publicacao.mb](file:///c:/IFAL/Reitoria/SIPAC/04_rotinas_publicacao.mb): Nomenclatura oficial (`TUT-<SIGLA>-<NUM>`), template obrigatório e critérios de aceite.
  5. Criação de [05_tarefas_backlog.mb](file:///c:/IFAL/Reitoria/SIPAC/05_tarefas_backlog.mb): Mapeamento preliminar de 27 rotinas prioritárias e diretórios de tutoriais.

---


---

### [2026-11-10] — Marco Inicial & Definição do Escopo de Módulos
- **Responsável:** Equipe de Projeto / Antigravity AI
- **Contexto:** Inicialização do repositório de documentação e estruturação das bases de conhecimento (`.mb`).
- **Decisões Registradas:**
  1. Aprovado o escopo de 11 módulos prioritários no [projeto.mb](file:///c:/IFAL/Reitoria/SIPAC/projeto.mb).
  2. Adotada a divisão padrão de arquivos de governança em `.mb` (`00` a `05`).
  3. Mapeada a existência de materiais de terceiros em PDF nas pastas `materiais`, `orcamento`, `patrimonio` e `transporte`.
