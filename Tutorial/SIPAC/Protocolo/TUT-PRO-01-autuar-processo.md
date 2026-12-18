# Protocolo — Autuação e Cadastro de Processo Eletrônico

## 1. Identificação da Rotina
- **Código:** `TUT-PRO-01`
- **Módulo SIPAC:** Protocolo
- **Menu de Acesso:** `SIPAC → Módulos → Protocolo → Processos → Cadastrar Processo` (ou `Mesa Virtual → Processos → Cadastrar Processo`)
- **Perfil Exigido:** Servidor Geral / Protocolista Setorial
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores, docentes, técnicos administrativos e agentes de protocolo do Instituto Federal de Alagoas (IFAL) na abertura, cadastramento e autuação formal de processos administrativos eletrônicos no SIPAC, gerando o Número Único de Protocolo (NUP) institucional em conformidade com o Decreto nº 8.539/2015 e a Portaria Interministerial nº 1.677/2015.

> [!IMPORTANT]
> Um processo recém-cadastrado só se torna juridicamente ativo na instituição após a conclusão de sua primeira tramitação ou despacho para a unidade de destino. Enquanto estiver em elaboração na unidade geradora, suas informações e peças podem ser retificadas livremente.

---

## 3. Pré-requisitos
1. Servidor devidamente autenticado com usuário e senha institucional no SIPAC.
2. Definição do Tipo de Processo conforme a Tabela de Temporalidade e Assuntos do IFAL (ex: Aquisição de Bens, Progressão por Mérito, Pagamento de Fornecedor, Concessão de Afastamento).
3. Documento inicial comprobatório (ofício, requerimento, termo de referência, formulário padrão) em formato digital (PDF nato-digital ou digitalizado conforme o Decreto nº 10.278/2020).
4. Identificação formal dos interessados (servidor, discente, setor institucional ou pessoa física/jurídica externa com CPF/CNPJ).

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: SIPAC > Protocolo > Processos > Cadastrar]) --> B[Etapa 1: Dados Gerais do Processo]
    B --> C[Informar Tipo de Processo, Assunto Detalhado e Natureza: Ostensivo/Restrito]
    C --> D[Etapa 2: Cadastro de Interessados: Servidor, Aluno, Empresa ou Setor]
    D --> E[Etapa 3: Inclusão do Documento Inicial / Peça 01 em PDF]
    E --> F[Definir Tipo de Conferência: Original, Cópia Simples ou Autenticada]
    F --> G[Coleta de Assinatura Eletrônica dos Responsáveis]
    G --> H[Etapa 4: Seleção da Unidade de Destino Inicial e Despacho]
    H --> I[Confirmar Autuação: Geração do NUP 23041.XXXXXX/2026-XX]
    I --> J([Fim: Processo Autuado e Disponível na Mesa Virtual])
```

---

## 5. Caminho no Sistema
- **Via Portal Administrativo:** `SIPAC → Portal Administrativo → Protocolo → Processos → Cadastrar Processo`
- **Via Módulo de Protocolo:** `SIPAC → Módulos → Protocolo → Processos → Cadastrar Processo`
- **Via Mesa Virtual:** `Mesa Virtual → Menu Processos → Abrir Novo Processo`

---

## 6. Passo a Passo Detalhado

### Passo 1: Informações Gerais do Processo
Acesse o menu indicado. Na tela de abertura, preencha os dados de classificação arquivística e administrativa:
- **Origem do Processo:** Selecione se o processo teve origem na própria instituição (`PROCESSO INTERNO`) ou foi encaminhado por órgão externo (`PROCESSO EXTERNO`).
- **Tipo de Processo / Assunto Administrativo:** Selecione o código de classificação (ex: `024.11 - AQUISIÇÃO DE MATERIAIS`, `023.1 - CONCESSÃO DE DIÁRIAS E PASSAGENS`, `022.3 - PROGRESSÃO FUNCIONAL`).
- **Natureza do Processo:**
  - `OSTENSIVO (PÚBLICO)`: Acesso franqueado a qualquer cidadão nos termos da Lei de Acesso à Informação (LAI).
  - `RESTRITO`: Selecione quando o processo envolver dados pessoais, bancários, informações fiscais ou sigilo preparatório legal (exige enquadramento legal obrigatório).
- **Assunto Detalhado / Descrição:** Digite uma síntese objetiva da demanda (ex: *"Solicitação de aquisição de insumos laboratoriais para as aulas práticas do Curso Técnico de Agropecuária - Campus Piranhas"*).

> [!TIP]
> Um assunto detalhado bem redigido agiliza a localização do processo no portal de busca e na Mesa Virtual da reitoria e dos campi.

### Passo 2: Vinculação de Interessados
Nesta etapa, indique as partes diretamente afetadas pelo processo:
- **Tipo de Interessado:** Escolha entre `SERVIDOR`, `UNIDADE DO IFAL`, `DISCENTE`, `CREDOR / FORNECEDOR EXTERNO` ou `OUTROS`.
- **Identificação:** Digite a matrícula SIAPE, CPF, CNPJ ou nome para autocompletar.
- Clique em **Inserir Interessado**. É possível cadastrar múltiplos interessados quando a matéria envolver grupos ou comissões.

### Passo 3: Inserção do Documento Inicial (Peça 01)
Todo processo formal exige uma peça inaugural devidamente assinada:
- **Tipo de Documento:** Selecione a tipologia (ex: `OFÍCIO`, `REQUERIMENTO`, `MEMORANDO`, `DESPACHO INAUGURAL`).
- **Forma do Documento:**
  - `DOCUMENTO NATO-DIGITAL GERADO NO SIPAC`: Utilize o editor de texto integrado para redigir o termo diretamente no sistema.
  - `ARQUIVO EXTERNO (UPLOAD DE PDF)`: Anexe o arquivo digitalizado correspondente (máximo 25 MB por arquivo).
- **Tipo de Conferência:**
  - `Documento Original`: Criado digitalmente e assinado pelo interessado.
  - `Cópia Autenticada Administrativamente`: Digitalizado de documento físico por servidor com fé pública.
  - `Cópia Simples`: Documento enviado sem certificação de fé pública.
- **Assinatura Eletrônica:** Assine com sua senha de rede institucional ou indique outros assinantes obrigatórios.

### Passo 4: Destino Inicial e Confirmação da Autuação
- **Unidade de Destino:** Selecione o setor para o qual o processo deve ser encaminhado inicialmente para análise ou deferimento (ex: `PROAD - PRÓ-REITORIA DE ADMINISTRAÇÃO`, `DGP - DIRETORIA DE GESTÃO PATRIMONIAL`).
- **Despacho Inicial de Encaminhamento:** Redija o despacho padrão (ex: *"Encaminho para análise de viabilidade orçamentária e deliberação superior"*).
- Clique no botão **Concluir e Autuar Processo**.
- O SIPAC exibirá o recibo oficial de protocolo com o **NUP**, a **Folha de Rosto / Capa do Processo** para download e o comprovante de autuação.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `protocolo`)
```mermaid
erDiagram
    PROCESSO ||--o{ DOCUMENTO : "contem pecas"
    PROCESSO ||--|{ INTERESSADO_PROCESSO : "possui"
    PROCESSO ||--|{ MOVIMENTACAO_PROCESSO : "tramita por"
    DOCUMENTO ||--|{ ASSINATURA_DOCUMENTO : "assinado por"

    PROCESSO {
        int id_processo PK
        varchar numero_nup UK "23041.015482/2026-11"
        int ano "2026"
        int id_classificacao_conarq FK
        varchar assunto_detalhado "TEXT"
        int id_unidade_origem FK
        int id_natureza "Ostensivo ou Restrito"
        timestamp data_cadastro
        int status "1-Aberto, 2-Ativo, 3-Arquivado"
    }

    DOCUMENTO {
        int id_documento PK
        int id_processo FK
        int ordem_juntada "Ordem sequencial da folha"
        int id_tipo_documento FK "Oficio, Despacho, Laudo"
        int id_tipo_conferencia "1-Original, 2-Copia Autenticada"
        varchar nome_arquivo "peca_01.pdf"
        bytea hash_sha256 "Integridade do arquivo"
        timestamp data_juntada
    }

    INTERESSADO_PROCESSO {
        int id_interessado PK
        int id_processo FK
        int id_servidor FK "Opcional"
        varchar cpf_cnpj "Opcional"
        varchar nome_interessado
        boolean principal
    }

    MOVIMENTACAO_PROCESSO {
        int id_movimentacao PK
        int id_processo FK
        int id_unidade_origem FK
        int id_unidade_destino FK
        text despacho
        timestamp data_envio
        timestamp data_recebimento
        int status_movimentacao "1-Enviado, 2-Recebido"
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: Posso alterar o assunto ou os interessados de um processo após a autuação?**  
> **R:** Sim. Enquanto o processo estiver na posse da sua unidade, é possível retificar dados cadastrais pelo menu `Protocolo → Processos → Alterar Dados do Processo`. Após a tramitação e recebimento pelo destino, alterações estruturais exigem solicitação formal à unidade protocolizadora central.

> [!NOTE]
> **P: O que fazer se anexei um arquivo PDF incorreto ou em duplicidade no processo?**  
> **R:** Utilize a funcionalidade oficial de **Desentranhamento de Peças** em `Protocolo → Processos → Desentranhar Documento`. Informe obrigatoriamente a justificativa administrativa. O sistema registrará na certidão de trâmite a exclusão motivada da folha, mantendo a numeração e a auditoria legal.

> [!NOTE]
> **P: O que acontece se o processo não for tramitado logo após o cadastro?**  
> **R:** Ele permanece na situação **Em Elaboração** na Mesa Virtual do seu setor. Processos em elaboração não são visíveis para os demais setores nem aparecem na consulta pública até que a primeira movimentação seja formalizada.

