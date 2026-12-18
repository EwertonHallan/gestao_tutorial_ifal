# Protocolo — Tramitação, Despacho e Juntada de Documentos

## 1. Identificação da Rotina
- **Código:** `TUT-PRO-02`
- **Módulo SIPAC:** Protocolo
- **Menu de Acesso:** `SIPAC → Módulos → Protocolo → Processos → Movimentação → Enviar Processo` (ou `Mesa Virtual → Processos na Unidade → Ações`)
- **Perfil Exigido:** Servidor Geral / Chefe de Unidade / Protocolista
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores e gestores do Instituto Federal de Alagoas (IFAL) nos procedimentos rotineiros de gestão de processos eletrônicos em curso na sua unidade:
1. **Recebimento de Processos:** Aceite formal e carga do processo na caixa postal do setor;
2. **Juntada de Documentos e Despachos:** Inserção de novas peças, pareceres técnicos, certidões ou formulários ao corpo do processo existente com assinatura eletrônica;
3. **Tramitação Eletrônica (Envio):** Encaminhamento oficial para outra unidade acadêmica ou administrativa com registro de despacho e emissão de Guia de Movimentação.

> [!IMPORTANT]
> A juntada de despachos e documentos deve sempre respeitar a ordem cronológica estrita dos fatos, garantindo a integridade dos autos e a rastreabilidade perante os órgãos de controle interno e externo (CGU e TCU).

---

## 3. Pré-requisitos
1. O processo deve estar formalmente autuado e sob a posse (guarda eletrônica) da unidade de lotação do servidor.
2. Caso o processo esteja recém-enviado por outro setor, a unidade deve realizar primeiro o **Recebimento** do trâmite na Mesa Virtual.
3. Peça a ser juntada pronta em texto ou arquivo PDF padronizado com até 25 MB.
4. Perfil de usuário com permissão para assinar ou despachar na unidade.

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Processo na Mesa Virtual do Setor]) --> B{Qual ação operacional realizar?}
    
    %% Fluxo 1: Receber
    B -- 1. Receber Trâmite --> C[Processos Recebidos / Caixa de Entrada]
    C --> D[Conferir Peças Anteriores e Dar Carga no Setor]
    D --> E([Processo Disponível para Instrução])
    
    %% Fluxo 2: Juntar Peça / Despacho
    B -- 2. Juntar Documento/Despacho --> F[Acessar: Processo > Adicionar Documento]
    F --> G[Selecionar Tipo: Despacho, Parecer, Nota Técnica, Comprovante]
    G --> H[Digitar Conteúdo no Editor SIPAC ou Fazer Upload de PDF]
    H --> I[Assinar Eletronicamente com Senha ou Certificado]
    I --> J[Peça Incorporada aos Autos com Número Sequencial]
    J --> E
    
    %% Fluxo 3: Enviar / Tramitar
    B -- 3. Tramitar para Outro Setor --> K[Acessar: Processo > Movimentação > Enviar]
    K --> L[Selecionar Unidade Destinatária do IFAL]
    L --> M[Preencher Despacho de Encaminhamento e Grau de Urgência]
    M --> N[Confirmar Envio: Geração da Guia de Trâmite Eletrônico]
    N --> O([Fim: Processo Transferido para o Destino])
```

---

## 5. Caminhos no Sistema
- **Via Mesa Virtual:** `Mesa Virtual → Processos da Unidade → [Ações do Processo] → Adicionar Documento / Enviar Processo`
- **Via Portal Administrativo:** `SIPAC → Portal Administrativo → Protocolo → Processos → Movimentação → Enviar Processo`
- **Via Módulo de Protocolo:** `SIPAC → Módulos → Protocolo → Processos → Documentos do Processo → Adicionar Documento`

---

## 6. Passo a Passo Detalhado

### Passo 1: Recebimento do Processo na Caixa de Entrada
1. Acesse a **Mesa Virtual** do SIPAC.
2. Na aba **Processos Recebidos**, localize os processos que foram enviados por outras unidades para o seu setor.
3. Clique no ícone **Receber Processo**.
4. O sistema registrará automaticamente a data, hora e o servidor que efetuou a leitura inicial, passando a carga processual oficial para sua unidade.

### Passo 2: Juntada de Documentos ou Pareceres (Nova Peça)
1. Localize o processo na aba **Processos na Unidade** e clique no ícone **Menu de Ações** (engrenagem ou lápis) ➔ **Adicionar Documento**.
2. Escolha o método de inclusão:
   - `Adicionar Novo Documento`: Para juntada individual de um parecer ou relatório;
   - `Adicionar Documentos em Lote`: Para anexar até 10 comprovantes ou formulários de uma só vez.
3. Preencha os metadados da peça:
   - **Tipo do Documento:** Selecione `DESPACHO`, `PARECER TÉCNICO`, `TERMO DE REFERÊNCIA`, `DECLARAÇÃO`, etc.
   - **Natureza:** `OSTENSIVO` ou `RESTRITO`.
   - **Texto do Documento:** Digite o conteúdo ou selecione um modelo institucional padrão cadastrado no setor.
4. Selecione os assinantes (`Minha Assinatura`, `Chefia Imediata` ou comissão).
5. Clique em **Inserir e Assinar**. A nova peça receberá uma numeração sequencial de juntada e o código verificador de integridade.

### Passo 3: Tramitação e Despacho de Envio
1. No menu de ações do processo, clique em **Enviar Processo / Tramitar**.
2. **Definição do Destino:**
   - Selecione a **Unidade de Destino** pelo código ou nome (ex: `CAMPUS MACEIÓ - DIRETORIA GERAL`, `PROAD - COORDENADORIA DE LICITAÇÃO`).
3. **Parâmetros da Tramitação:**
   - **Urgência:** `NORMAL`, `URGENTE` ou `MUITO URGENTE` (com prazos regulamentares diferenciados).
   - **Despacho de Trâmite:** Digite a motivação do envio (ex: *"Encaminho o presente processo instruído com as cotações mercadológicas para abertura da fase orçamentária"*).
4. Clique em **Confirmar Envio**.
5. O sistema emite a **Guia de Tramitação Eletrônica** com código de autenticidade, e o processo sai imediatamente da carga ativa da sua unidade, aguardando o recebimento pelo setor de destino.

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `protocolo`)
```mermaid
erDiagram
    PROCESSO ||--|{ GUIA_MOVIMENTACAO : "gera"
    GUIA_MOVIMENTACAO ||--|{ MOVIMENTACAO_PROCESSO : "agrupa"
    MOVIMENTACAO_PROCESSO ||--o| DESPACHO_PROCESSO : "contem"
    PROCESSO ||--o{ HISTORICO_TRAMITACAO : "registra"

    GUIA_MOVIMENTACAO {
        int id_guia PK
        int numero_guia UK "Guia 2026/00142"
        int ano "2026"
        int id_unidade_origem FK
        int id_unidade_destino FK
        timestamp data_envio
        int id_usuario_envio FK
    }

    MOVIMENTACAO_PROCESSO {
        int id_movimentacao PK
        int id_guia FK
        int id_processo FK
        int status_tramite "1-Enviado, 2-Recebido, 3-Recusado"
        timestamp data_recebimento
        int id_usuario_recebimento FK
    }

    DESPACHO_PROCESSO {
        int id_despacho PK
        int id_movimentacao FK
        text texto_despacho
        int id_tipo_despacho "1-Encaminhamento, 2-Conclusivo, 3-Saneamento"
        timestamp data_assinatura
        varchar assinante_siape
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: Enviei o processo para uma unidade errada por engano. Como cancelar a tramitação?**  
> **R:** Enquanto a unidade destinatária **ainda não tiver clicado em Receber**, o setor remetente pode cancelar o envio imediatamente pelo menu `Protocolo → Processos → Movimentação → Cancelar Envio de Processo` ou diretamente na Mesa Virtual. O processo retorna de imediato à sua unidade.

> [!NOTE]
> **P: A unidade destinatária pode recusar o recebimento de um processo?**  
> **R:** Sim. Se um processo for encaminhado sem a instrução processual necessária ou para setor incompetente, o destinatário pode selecionar a opção **Recusar Trâmite**, registrando obrigatoriamente a justificativa. O processo volta com status de recusa para a unidade de origem saneá-lo.

> [!NOTE]
> **P: Como dar ciência de um processo a outro setor sem transferir a posse da carga?**  
> **R:** Na Mesa Virtual, utilize a opção **Solicitar Ciência** em vez de enviar o processo. Isso permite que outros setores leiam e assinem documentos no processo sem perder a guarda do trâmite na sua unidade.

