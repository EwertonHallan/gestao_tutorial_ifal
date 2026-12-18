# SUAP Documentos Eletrônicos — Anexação de Processos Eletrônicos (Juntada por Anexação): Embasamento Teórico, Regras, Efeitos e Emissão de PDF Unificado

> **Sistema:** `SUAP` (Sistema Unificado de Administração Pública)  
> **Módulo:** `Documentos e Processos Eletrônicos` (`suap_institucional`)  
> **Perfil Alvo:** `Servidor Geral / Técnico-Administrativo / Docente / Setor de Protocolo`  
> **Código:** `TUT-DOC-03`  
> **URL do Sistema:** [https://suap-treinamento.ifal.edu.br/admin/processo_eletronico/processo/?opcao=1](https://suap-treinamento.ifal.edu.br/admin/processo_eletronico/processo/?opcao=1)  
> **Caminho no SUAP:**  
> **SUAP** > **Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** > **Visualizar Processo** > **Aba Processos Apensados, Anexados e Relacionados** > **Processos Anexados**

---

## 1. Objetivo & Visão Geral

Orientar de forma completa os servidores do Instituto Federal de Alagoas (IFAL) na realização da **Anexação de Processos Eletrônicos (Juntada por Anexação) no SUAP**, detalhando:
1. O **embasamento teórico, arquivístico e jurídico** que rege a juntada definitiva de processos na Administração Pública Federal;
2. A **diferença crítica entre Anexação (definitiva/irreversível) e Apensamento (provisório/reversível)**;
3. Todas as **regras e pré-requisitos de validação do SUAP** (incluindo a regra da antiguidade e o desapensamento prévio);
4. O **passo a passo operacional** com assinatura eletrônica do *Termo de Juntada por Anexação*;
5. **Como proceder após a criação** (mudança de status para `Anexado`, redirecionamento automático e incorporação na `Linha do Tempo`);
6. **Emissão do PDF Unificado** contendo todas as peças do processo principal e dos processos anexados em um único arquivo.

```mermaid
flowchart TD
    A["Acessar SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos"] --> B["Abrir o Processo Principal (MAIS ANTIGO) na Lupa de Visualização"]
    B --> C["Clicar na Aba 'Processos Apensados, Anexados e Relacionados'"]
    C --> D{"O processo mais recente\nestá Apensado?"}
    D -- "Sim" --> E["Primeiro clicar em [Desapensar Processo]\nJustificativa: 'A ser anexado por continuidade'"]
    E --> F["Expandir o acordeão 'Processos Anexados' e clicar em [Anexar Processo]"]
    D -- "Não" --> F
    F --> G{"Validação SUAP:\n1. Mesmo setor e Em trâmite?\n2. Principal é mais antigo?\n3. Compatível em Nível de Acesso?"}
    G -- "Sim" --> H["Selecionar Processo(s) + Informar Justificativa + Assinar com Senha SUAP"]
    H --> I["Efeitos Imediatos (IRREVERSÍVEL):\n• Gera 'Termo de Juntada por Anexação' assinado\n• Processo acessório muda para status 'Anexado'\n• Documentos são incorporados à Linha do Tempo do Principal"]
    I --> J["Emissão de PDF:\nClicar em [Visualizar / Baixar Processo (PDF)] no Processo Principal\n(Gera PDF único com todas as peças unificadas!)"]
```

---

## 2. Embasamento Teórico, Arquivístico e Normativo

A **Anexação de Processos** no SUAP implementa estritamente o instituto arquivístico da **Juntada por Anexação** previsto na legislação federal de gestão documental:

1. **Portaria Interministerial MJ/MPDG nº 1.677, de 7 de outubro de 2015** (*Procedimentos Gerais para o Desenvolvimento de Atividades de Protocolo nos Órgãos e Entidades da Administração Pública Federal*, item 2.9 — *Juntada de Processos*):
   - Define a **Juntada por Anexação** como a **"união definitiva e irreversível de um ou mais processos a um outro processo (considerado principal), desde que pertencentes a um mesmo interessado e que contenham o mesmo assunto"**.
   - Determina como regra geral que **o processo mais recente seja anexado ao processo mais antigo**, passando ambos a compor um **único corpo processual** sob o número de protocolo (NUP) do processo principal (mais antigo).
2. **Decreto Federal nº 8.539, de 8 de outubro de 2015** (*Processo Eletrônico Nacional — PEN*):
   - Estabelece a validade jurídica dos atos processuais praticados em meio eletrônico, exigindo que termos de juntada sejam formalizados com assinatura eletrônica identificada do servidor responsável.
3. **CONARQ (*Dicionário Brasileiro de Terminologia Arquivística* e *e-ARQ Brasil*):**
   - Distingue a **Juntada por Anexação** (caráter definitivo e permanente, onde o processo acessório perde sua autonomia e numeração ativa) da **Juntada por Apensação** (caráter temporário/subsidiário para estudo ou instrução conjunta, onde cada processo mantém sua autonomia e independência).

### Quadro Comparativo: Anexação vs. Apensamento no SUAP

| Critério | Anexação (`Anexar Processo` — `TUT-DOC-03`) | Apensamento (`Apensar Processo` — `TUT-DOC-02`) |
| :--- | :--- | :--- |
| **Natureza Jurídica/Arquivística** | **União Definitiva e Permanente** (continuidade de assunto e interessado). | **União Provisória / Temporária** (apoio técnico ou conexão temática). |
| **Reversibilidade no SUAP** | **IRREVERSÍVEL** (Não existe botão *"Desanexar"* após confirmação). | **Reversível** a qualquer momento pelo botão **[Desapensar Processo]**. |
| **Status do Processo Acessório** | Muda definitivamente para **`Anexado`** (`status=5`). | Permanece **`Em trâmite`** (`status=1`), acompanhando o principal. |
| **Árvore de Documentos (`Linha do Tempo`)** | Todos os documentos do processo anexado são **incorporados diretamente na Linha do Tempo do Processo Principal**, precedidos pelo *Termo de Juntada por Anexação*. | Cada processo mantém sua própria árvore de documentos separada. |
| **Emissão de PDF (`Baixar Processo`)** | **PDF Único Consolidado:** Ao baixar o PDF do Processo Principal, todos os documentos do processo anexado saem juntos no mesmo arquivo PDF. | **PDFs Separados:** O PDF do principal traz apenas suas próprias peças; é preciso abrir cada apensado para baixar seu PDF. |

---

## 3. Regras e Pré-requisitos Obrigatórios no SUAP

> [!CAUTION]
> **Atenção — Operação Definitiva e Irreversível:**  
> Antes de confirmar a anexação, confira cuidadosamente os números dos processos. Após assinar o *Termo de Juntada por Anexação*, **não há como desanexar o processo no SUAP**.

Para que o SUAP permita anexar um processo a outro no endpoint `/processo_eletronico/anexar_processos/<id>/`, **todas as regras abaixo são validadas pelo sistema**:

1. **Posse no Mesmo Setor e Situação `Em trâmite`:** O servidor deve possuir permissão na caixa de processos do setor atual, e **ambos os processos (principal e a ser anexado) devem estar recebidos no mesmo setor atual** e com situação **`Em trâmite`**.
2. **Regra de Antiguidade (Principal = Mais Antigo | Anexado = Mais Recente):** O **Processo Principal** (onde você clica em *Anexar Processo*) deve ter data de criação **mais antiga** do que o processo que será anexado (mais recente).
3. **Mesmo Interessado, Mesmo Assunto e Nível de Acesso Compatível:** Devem tratar de continuidade administrativa do mesmo objeto/interessado e possuir nível de sigilo compatível (não é permitido anexar processo restrito/sigiloso a um processo público sem compatibilizar o nível de acesso).
4. **Proibição de Processo Apensado ou com Pendências:**
   - O processo que será anexado **NÃO pode estar apensado** a nenhum processo, nem possuir outros processos apensados a ele, tampouco solicitações de juntada/ciência abertas.
   - **Caso o processo esteja Apensado:** Você deve **primeiro clicar em `[Desapensar Processo]`** (informando na justificativa: *"A ser anexado ao presente processo, por se tratar de continuidade"*) e, imediatamente após desapensar, realizar a **Anexação**.

---

## 4. Passo a Passo Operacional Completo

### Passo 1: Abrir o Processo Principal (Mais Antigo) e Acessar a Aba de Vínculos
1. Acesse o **SUAP** em [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/).
2. No menu lateral esquerdo, navegue até **Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** (`/admin/processo_eletronico/processo/?opcao=1`).
3. Localize o **Processo Principal (mais antigo)** (ex.: `23041.022488/2026-92`) e clique no ícone de lupa (**Visualizar**) ou sobre o número do protocolo.
4. Na parte inferior da tela do processo, clique na aba ***Processos Apensados, Anexados e Relacionados*** (`?tab=relacionados`).
5. Expanda o acordeão (seção) **Processos Anexados** e clique no botão **[Anexar Processo]**.

### Passo 2: Selecionar o Processo Mais Recente, Justificar e Assinar o Termo
1. Na tela **Anexar Processos ao Processo Principal** (`/processo_eletronico/anexar_processos/<id>/`), observe o alerta de irreversibilidade exibido pelo sistema.
2. Preencha os campos obrigatórios:
   - **Processo(s) a Ser(em) Anexado(s) `*`:** Digite o número do processo mais recente que está no mesmo setor (ex.: `23041.030417/2026-63`) e selecione-o no campo autocompletar.
   - **Justificativa `*`:** Informe a motivação formal que constará no corpo do *Termo de Juntada por Anexação* (ex.: *"Anexação definitiva ao processo principal por tratar-se de continuidade de objeto e mesmo interessado, nos termos da Portaria Interministerial nº 1.677/2015"*).
   - **Assinatura Eletrônica (Cargo/Função e Senha) `*`:** Selecione seu perfil/função e digite sua senha institucional do SUAP para assinar eletronicamente o **Termo de Juntada por Anexação**.
3. Clique no botão verde **[Salvar]**.

### Passo 3: Como Proceder Após a Criação da Anexação (Efeitos no SUAP)
Imediatamente após salvar e assinar a anexação, o SUAP executa automaticamente 4 transformações definitivas:

1. **Geração e Assinatura do `Termo de Juntada por Anexação`:** O SUAP cria e insere na árvore de documentos do Processo Principal o documento oficial **Termo de Juntada por Anexação** (ex.: *Termo de Juntada por Anexação 1/2026 - CSUP/DADM/CPIR*), contendo a justificativa e o bloco de assinatura eletrônica com QR Code e código verificador.
2. **Incorporação de Todos os Documentos na `Linha do Tempo` do Principal:**
   - Na aba ***Linha do Tempo*** do Processo Principal, logo abaixo do *Termo de Juntada por Anexação*, o SUAP cria o divisor:
     > **`Documentos anexados pelo Processo 23041.030417/2026-63 em 21 de Outubro de 2026 às 19:45`**
   - Todos os documentos internos e externos do processo anexado passam a ser exibidos indentados diretamente dentro da Linha do Tempo do Processo Principal.
3. **Mudança de Situação para `Anexado` e Redirecionamento Automático:**
   - O processo acessório (`23041.030417/2026-63`) deixa de estar *Em trâmite* e assume definitivamente o status **`Anexado`** (`status=5`).
   - Na consulta geral de processos, ele passa a aparecer como `23041.030417/2026-63 (Anexado ao processo 23041.022488/2026-92)`.
   - Qualquer tentativa de abrir o processo anexado redireciona automaticamente o usuário para a tela do **Processo Principal**, pois toda nova juntada de documento ou despacho deve ocorrer exclusivamente no Processo Principal.

### Passo 4: Emissão do PDF do Processo Unificado

> [!TIP]
> **Diferencial da Anexação na Emissão do PDF:**  
> Como a **Anexação** incorpora fisicamente os documentos do processo anexado à Linha do Tempo do Processo Principal, **um único download de PDF no Processo Principal já traz todos os documentos de ambos os processos unificados!**

1. Na barra superior direita da tela do **Processo Principal** (`23041.022488/2026-92`), clique no botão **[Visualizar / Baixar Processo]** ou **[Imprimir ▾]** > **Imprimir Processo Completo (PDF)**.
2. O SUAP gerará um **arquivo PDF único e consolidado** contendo, na ordem cronológica:
   - Capa e todos os documentos originais do **Processo Principal**;
   - O **Termo de Juntada por Anexação** assinado eletronicamente;
   - **Todos os documentos internos e externos oriundos do(s) Processo(s) Anexado(s)**.

---

## 5. Mapeamento de Tabelas do Banco de Dados (DER)

> [!NOTE]
> **Base de Dados Não Disponibilizada:**  
> A base de dados do sistema **SUAP** não foi disponibilizada para mapeamento nesta etapa. Por esse motivo, nenhuma tabela ou coluna relacional é exibida para este tutorial.

---

## 6. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: O processo que preciso anexar já estava apensado ao processo principal e não aparece na busca de Anexação. Como resolver?**  
> **R:** O SUAP impede anexar um processo enquanto ele estiver com vínculo de apensamento ativo. Acesse a aba *Processos Apensados, Anexados e Relacionados* > acordeão **Processos Apensados**, clique primeiro no botão vermelho **[Desapensar Processo]** informando na justificativa *"A ser anexado ao presente processo por se tratar de continuidade"*. Assim que ele for desapensado, expanda o acordeão **Processos Anexados**, clique em **[Anexar Processo]** e selecione-o normalmente.

> [!WARNING]
> **P: Anexei um processo por engano em vez de apensar. Como faço para desanexar no SUAP?**  
> **R:** Por determinação normativa federal (Portaria Interministerial nº 1.677/2015), a Juntada por Anexação é **definitiva e irreversível**, não existindo botão de *"Desanexar"* para os usuários na interface do SUAP. Caso tenha ocorrido erro material grave devidamente justificado pela chefia do setor, deve-se abrir chamado técnico junto ao suporte do SUAP / DTI informando os números de ambos os processos e anexando despacho formal de solicitação.

