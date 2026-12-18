# SUAP Documentos Eletrônicos — Apensamento de Processos Eletrônicos: Regras, Tramitação Conjunta, Desapensação e Emissão de PDF

> **Sistema:** `SUAP` (Sistema Unificado de Administração Pública)  
> **Módulo:** `Documentos e Processos Eletrônicos` (`suap_institucional`)  
> **Perfil Alvo:** `Servidor Geral / Técnico-Administrativo / Docente / Setor de Protocolo`  
> **Código:** `TUT-DOC-02`  
> **URL do Sistema:** [https://suap-treinamento.ifal.edu.br/admin/processo_eletronico/processo/?opcao=1](https://suap-treinamento.ifal.edu.br/admin/processo_eletronico/processo/?opcao=1)  
> **Caminho no SUAP:**  
> **SUAP** > **Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** > **Visualizar Processo** > **Aba Processos Relacionados, Anexados e Apensados**

---

## 1. Objetivo & Visão Geral

Orientar de forma completa os servidores do Instituto Federal de Alagoas (IFAL) sobre o **Apensamento de Processos Eletrônicos no SUAP**, abrangendo:
1. O conceito arquivístico e jurídico de **Apensação** versus **Anexação** e **Relacionamento**;
2. Todas as **regras de validação e pré-requisitos** exigidos pelo SUAP para apensar processos;
3. O passo a passo completo para **realizar o apensamento** na tela do processo principal;
4. **Como proceder após a criação do apensamento** (tramitação conjunta, consulta às peças dos processos apensados e como **desapensar**);
5. **Regras e procedimentos para Emissão do PDF (Download / Impressão)** dos processos principal e apensados.

```mermaid
flowchart TD
    A["Acessar SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos"] --> B["Abrir o Processo Principal (Cabeça) na Lupa de Visualização"]
    B --> C["Acessar a Aba 'Processos Relacionados, Anexados e Apensados'"]
    C --> D["No quadro 'Processos Apensados', clicar em [Apensar Processo]"]
    D --> E{"Atende às Regras?\n(Mesmo setor, Em trâmite,\nmesmo nível de acesso)"}
    E -- "Não" --> F["Receber/Tramitar o processo acessório para o mesmo setor ou regularizar pendências"]
    F --> D
    E -- "Sim" --> G["Selecionar Processo(s) a apensar + Informar Justificativa + Clicar em [Salvar]"]
    G --> H["Termo de Apensamento gerado!\nProcessos passam a tramitar juntos pelo Processo Principal"]
    H --> I["Emissão de PDF:\n• PDF do Principal: botão [Imprimir / Fazer Download do Processo]\n• PDF de cada Apensado: abrir link do processo apensado na aba e emitir seu PDF"]
```

---

## 2. Conceitos Fundamentais: Apensar vs. Anexar vs. Relacionar

No SUAP, a aba **Processos Relacionados, Anexados e Apensados** oferece três modalidades distintas de vínculo entre processos:

| Modalidade no SUAP | Natureza do Vínculo | Tramitação | Reversibilidade | Impacto na Emissão de PDF |
| :--- | :--- | :--- | :--- | :--- |
| **1. Apensamento (`Apensar Processo`)** | **União Provisória / Temporária** de processos autônomos que possuem dependência ou conexão temática. | **Conjunta:** O Processo Principal conduz o trâmite e os apensados o acompanham automaticamente. | **Reversível:** Pode ser desfeito a qualquer momento via **[Desapensar Processo]**. | Cada processo mantém sua autonomia: o PDF do processo principal traz apenas suas próprias peças + o Termo de Apensamento. Os PDFs dos apensados são emitidos acessando cada processo apensado. |
| **2. Anexação (`Anexar Processo`)** | **União Definitiva e Permanente** (juntada por anexação) de processos com mesmo interessado e assunto. | **Única:** O processo anexado é encerrado/incorporado (`Status: Anexado`) e passa a compor o processo principal. | **Irreversível** pelo usuário comum após confirmação. | As peças do processo anexado passam a integrar definitivamente a árvore documental do processo principal. |
| **3. Relacionamento (`Relacionar Processo`)** | **Apenas Referência Cruzada (Link)** informativa entre processos correlatos. | **Independente:** Cada processo continua tramitando separadamente em seus setores. | **Reversível:** Basta remover a referência. | Nenhuma alteração; cada processo emite seu próprio PDF isoladamente. |

---

## 3. Regras e Pré-requisitos Obrigatórios para Apensar no SUAP

> [!IMPORTANT]
> O SUAP executa validações automáticas antes de permitir o apensamento. Para que um processo apareça na busca e possa ser apensado ao Processo Principal, **todas as regras abaixo devem ser atendidas**:

1. **Posse no Mesmo Setor Atual:** Tanto o **Processo Principal** quanto o(s) **Processo(s) a ser(em) apensado(s)** devem estar localizados fisicamente no **mesmo setor** (a unidade atual do servidor logado) e **já recebidos** (sem trâmite pendente de recebimento na caixa de entrada).
2. **Situação `Em trâmite`:** Ambos os processos devem estar com status ativo **`Em trâmite`**. Processos com status *Finalizado*, *Anexado* ou *Aguardando recebimento* não podem ser apensados.
3. **Compatibilidade de Nível de Acesso (Sigilo):** O processo a ser apensado deve possuir o **mesmo nível de acesso** (*Público*, *Restrito* ou *Sigiloso*) do processo principal.
4. **Ausência de Solicitações Pendentes:** Nenhum dos processos envolvidos pode ter solicitações abertas pendentes de conclusão (como *Solicitação de Juntada de Documento* ou *Solicitação de Despacho* não assinada).
5. **Hierarquia Única de Apensamento:** Um processo que já possui outros processos apensados a ele (ou seja, que já é "pai") não pode ser apensado como "filho" de outro processo sem antes desapensar seus acessórios.

---

## 4. Passo a Passo Operacional Completo

### Passo 1: Localizar e Abrir o Processo Principal (Cabeça)
1. Acesse o **SUAP** em [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/).
2. No menu lateral esquerdo (fundo escuro), clique em **Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** (`/admin/processo_eletronico/processo/?opcao=1`).
3. Utilize os filtros (*No Meu Setor*, *Meus Processos* ou *Busca por Número*) para localizar o **Processo Principal** (aquele que conduzirá a tramitação conjunta, ex.: `23041.034043/2026-55`).
4. Clique no ícone de lupa (**Visualizar**) na primeira coluna da tabela ou diretamente sobre o número do processo.

### Passo 2: Acessar a Aba de Vínculos e Iniciar o Apensamento
1. Na tela de visualização do **Processo Principal**, role até a barra de abas horizontais localizada abaixo dos *Dados Gerais do Processo*:
   - *Documentos e Despachos*
   - *Movimentações / Trâmites*
   - ***Processos Relacionados, Anexados e Apensados***
   - *Solicitações*
   - *Registro de Ações*
2. Clique na aba ***Processos Relacionados, Anexados e Apensados***.
3. Localize a caixa (box) intitulada **Processos Apensados** e clique no botão verde em formato pílula **[Apensar Processo]** (no canto superior direito da caixa).

### Passo 3: Selecionar os Processos Acessórios e Registrar a Justificativa
1. Na tela/modal **Apensar Processos ao Processo Principal**:
   - **Processo(s) a ser(em) apensado(s) `*`:** Digite o número do processo acessório (ex.: `23041.025166/2026-03` e/ou `23041.023350/2026-19`) no campo de busca autocompletar e selecione-o na lista. É possível selecionar um ou mais processos de uma só vez.
   - **Justificativa `*`:** Descreva de forma clara e motivada a razão técnica ou administrativa da tramitação conjunta (ex.: *"Apensamento para análise conjunta de processos correlatos da mesma unidade demandante"*).
2. Clique no botão verde **[Salvar]**.
3. O sistema exibirá a mensagem de confirmação: *"Processo(s) apensado(s) com sucesso."*

### Passo 4: Como Proceder Após o Apensamento (Tramitação, Consulta e Desapensação)
Após a conclusão do apensamento, observe os seguintes comportamentos operacionais no SUAP:

1. **Termo Automático de Apensamento:** O SUAP registra automaticamente o evento de apensação com data, hora, servidor responsável e justificativa na aba *Registro de Ações* e na tabela de *Processos Apensados*.
2. **Tramitação Conjunta Automática:**
   - Para enviar o conjunto para outro setor, realize o trâmite (**[Encaminhar Sem Despacho]** ou **[Encaminhar Com Despacho]**) **sempre a partir do Processo Principal**.
   - Todos os processos apensados acompanharão automaticamente o Processo Principal para o setor de destino.
   - Se você abrir diretamente um processo apensado (filho), verá uma faixa de aviso no topo informando: *"Este processo encontra-se apensado ao processo Nº 23041.034043/2026-55"* e os botões de tramitação individual estarão bloqueados.
3. **Como Desapensar um Processo (Quando Necessário):**
   - Com o Processo Principal recebido no seu setor, vá até a aba ***Processos Relacionados, Anexados e Apensados*** > caixa **Processos Apensados**.
   - Na linha do processo que deseja desvincular, clique no botão vermelho **[Desapensar Processo]** (ou **[Desapensar Todos os Processos]** no topo da caixa).
   - Informe a **Justificativa para Desapensamento** e clique em **[Salvar]**. O processo volta imediatamente a ter tramitação independente.

### Passo 5: Emissão do PDF dos Processos (Principal e Apensados)

> [!WARNING]
> **Atenção Crítica sobre a Emissão de PDF em Processos Apensados:**  
> Como o **Apensamento** é uma união **provisória** em que cada processo preserva sua autonomia e numeração própria, ao clicar em **[Imprimir / Fazer Download do Processo (PDF)]** no Processo Principal, **o SUAP gera o PDF apenas com os documentos do próprio Processo Principal** (não mesclando os documentos dos processos apensados dentro do mesmo arquivo PDF).

Para emitir e baixar corretamente os PDFs de todo o conjunto apensado, siga o procedimento abaixo:

1. **Emitir o PDF do Processo Principal:**
   - Na barra superior direita da tela do Processo Principal, clique no botão azul/padrão **[Imprimir ▾]** (ou **[Fazer Download do Processo]**).
   - Selecione a opção desejada:
     - **Imprimir Processo Completo (PDF):** Gera o caderno processual completo em PDF com capa, documentos internos/externos, assinaturas eletrônicas e despachos do processo principal.
     - **Imprimir Capa do Processo:** Emite apenas a folha de rosto oficial com código de barras/QR Code.
     - **Imprimir Despachos:** Emite apenas a relação sequencial de despachos.
2. **Emitir o PDF de cada Processo Apensado:**
   - Na aba ***Processos Relacionados, Anexados e Apensados*** do Processo Principal, localize a tabela **Processos Apensados**.
   - Clique no **número do processo apensado** (ex.: `23041.025166/2026-03`) ou no ícone de lupa (**Visualizar**) ao lado dele (dica: abra em nova guia com `Ctrl + Clique`).
   - Na tela do processo apensado que se abrirá, clique no botão superior **[Imprimir ▾]** > **Imprimir Processo Completo (PDF)**.
   - Repita para os demais processos apensados caso deseje salvar todos os arquivos PDF em uma pasta para envio externo ou arquivamento.

---

## 5. Mapeamento de Tabelas do Banco de Dados (DER)

> [!NOTE]
> **Base de Dados Não Disponibilizada:**  
> A base de dados do sistema **SUAP** não foi disponibilizada para mapeamento nesta etapa. Por esse motivo, nenhuma tabela ou coluna relacional é exibida para este tutorial.

---

## 6. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Apensei dois processos ao processo principal, mas ao gerar o PDF do processo principal os documentos dos processos apensados não saíram juntos no mesmo PDF. Isso é um erro do SUAP?**  
> **R:** Não é erro. No SUAP, o **Apensamento** mantém a independência física e documental de cada processo (união temporária apenas para tramitarem juntos). Por isso, o PDF gerado no processo principal contém apenas as peças dele mesmo. Para baixar o PDF dos processos apensados, clique sobre o número de cada processo apensado na aba *Processos Relacionados, Anexados e Apensados* e clique em **Imprimir Processo Completo (PDF)** em cada um deles. Se o objetivo for fundir definitivamente as peças em um único processo de forma irreversível, o procedimento arquivístico correto é a **Anexação** (*Anexar Processo*).

> [!WARNING]
> **P: Ao tentar pesquisar o número do processo para apensar, ele não aparece na lista ou exibe erro de validação. O que verificar?**  
> **R:** Verifique os 4 requisitos obrigatórios do SUAP: (1) O processo que você quer apensar já foi **recebido** no mesmo setor em que se encontra o processo principal? (2) Ambos estão com status **Em trâmite**? (3) Ambos possuem o mesmo **Nível de Acesso** (ex.: ambos Públicos ou ambos Restritos)? (4) Existe alguma solicitação de juntada ou despacho pendente de assinatura em algum deles? Regularize o item pendente e tente novamente.

