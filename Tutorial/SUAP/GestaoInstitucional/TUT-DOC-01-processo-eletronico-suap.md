# SUAP Documentos Eletrônicos — Processos Eletrônicos: Abertura, Adição de Documentos e Tramitação

> **Sistema:** `SUAP` (Sistema Unificado de Administração Pública)  
> **Módulo:** `Documentos e Processos Eletrônicos` (`suap_institucional`)  
> **Perfil Alvo:** `Servidor Geral / Técnico-Administrativo / Docente`  
> **Código:** `TUT-DOC-01`  
> **URL do Sistema:** [https://suap-treinamento.ifal.edu.br/admin/processo_eletronico/processo/?opcao=1](https://suap-treinamento.ifal.edu.br/admin/processo_eletronico/processo/?opcao=1)  
> **Caminho no SUAP:**  
> **SUAP** > **Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos**

---

## 1. Objetivo & Visão Geral

Orientar os servidores do Instituto Federal de Alagoas (IFAL) na consulta, autuação (abertura), instrução documental e tramitação de **Processos Eletrônicos no SUAP**, acessando o menu real do sistema (`Documentos Eletrônicos` > `Processos Eletrônicos` > `Processos`).

O módulo de Processos Eletrônicos do SUAP possibilita a tramitação 100% digital de requerimentos administrativos, solicitações institucionais, processos de pessoal, compras e contratos, eliminando o uso de papel e garantindo rastreabilidade, assinatura eletrônica e conformidade com as diretrizes do Processo Eletrônico Nacional (PEN).

---

## 2. Pré-requisitos & Permissões

- **Conta de Servidor Ativa:** Usuário ativo no SUAP com perfil funcional de servidor do IFAL.
- **Documentos Eletrônicos Prontos:** Documentos internos elaborados no SUAP (e assinados eletronicamente) ou arquivos externos em formato PDF para upload.

---

## 3. Passo a Passo Operacional

### Passo 1: Acessar a Listagem de Processos e Iniciar Autuação
1. Acesse o **SUAP** no link [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/).
2. No menu lateral esquerdo, clique em **Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** (URL: `/admin/processo_eletronico/processo/?opcao=1`).
3. Na tela de listagem e filtros de **Processos** (abas *Todos*, *Meus Processos*, *No Meu Setor*, etc.), clique no botão verde **Adicionar Processo Eletrônico** no canto superior direito.
4. Preencha os dados de autuação do processo:
   - **Interessado(s):** Selecione o servidor, aluno, pessoa externa ou setor interessado na demanda.
   - **Tipo de Processo:** Escolha a classificação padronizada conforme a tabela de temporalidade/assunto (ex.: `Pessoal: Progressão Funcional`, `Administração: Solicitação Diversa`).
   - **Assunto:** Detalhe de forma clara e objetiva o objeto do processo.
   - **Nível de Acesso:** Defina entre `Público`, `Restrito` (indicando a hipótese legal) ou `Sigiloso`.
   - **Setor de Criação:** Selecione a unidade organizacional pela qual está autuando o processo.
5. Clique em **Salvar**. O SUAP gerará automaticamente o Número Único de Protocolo (NUP).

### Passo 2: Adicionar Documentos Internos ou Externos ao Processo
1. Na página de visualização do processo recém-autuado, localize a seção de **Documentos do Processo**.
2. Utilize os botões de ação conforme a origem da peça:
   - **Adicionar Documento Interno:** Seleciona um documento eletrônico já redigido e assinado dentro do módulo *Documentos Eletrônicos > Documentos* do SUAP (como memorandos, requerimentos, despachos ou portarias).
   - **Adicionar Documento Externo (Upload):** Faz o envio de arquivos PDF digitalizados ou nato-digitais externos (ex.: certificados, comprovantes, notas fiscais), informando o tipo de documento, data, nível de acesso e conferência com o original, seguido da assinatura eletrônica.

### Passo 3: Tramitar (Encaminhar) o Processo Eletrônico
1. Com os documentos devidamente incluídos e assinados no processo, clique no botão **Encaminhar** (ou **Encaminhar com Despacho**) na barra superior do processo.
2. Na tela de tramitação:
   - **Unidade/Setor de Destino:** Selecione o campus/setor destinatário que deverá analisar ou dar andamento ao processo.
   - **Despacho (corpo do encaminhamento):** Caso utilize encaminhamento com despacho, preencha o texto de movimentação e assine com sua senha institucional ou token ICP-Brasil.
3. Clique em **Salvar / Enviar**. O processo sairá da caixa do seu setor e passará a aguardar recebimento na unidade de destino.

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

> [!NOTE]
> **Base de Dados Não Disponibilizada:**  
> A base de dados do sistema **SUAP** não foi disponibilizada para mapeamento nesta etapa. Por esse motivo, nenhuma tabela ou coluna relacional é exibida para este tutorial.

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Onde localizo a tela principal de Processos Eletrônicos no menu do SUAP?**  
> **R:** No menu esquerdo do SUAP, expanda a opção **Documentos Eletrônicos**, clique no submenu **Processos Eletrônicos** e em seguida em **Processos** (`/admin/processo_eletronico/processo/?opcao=1`).

> [!WARNING]
> **P: Por que não consigo encaminhar o processo após adicionar uma minuta?**  
> **R:** O SUAP bloqueia o trâmite de processos que possuam documentos internos pendentes de assinatura ou em modo rascunho. Certifique-se de que todos os documentos anexados estejam finalizados e assinados antes de clicar em **Encaminhar**.
