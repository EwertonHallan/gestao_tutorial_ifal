# SUAP Gestão de Pessoas — Progressão Funcional por Desempenho (TAE): Criação de Requerimento, Anexação de Avaliações e Tramitação do Processo para a CGP

> **Sistema:** `SUAP` (Sistema Unificado de Administração Pública)  
> **Módulo:** `Gestão de Pessoas` (`suap_rh`)  
> **Perfil Alvo:** `Servidor Técnico-Administrativo em Educação (TAE)`  
> **Código:** `TUT-RH-02`  
> **URL do Sistema:** [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/)  
> **Processo Exemplo de Referência:** `Requerimento #0813` ➔ `Processo 23041.037482/2026-10` (`/processo_eletronico/processo/416065/`)  
> **Caminho no SUAP:**  
> **SUAP** > **Início** > **Requerimentos** > **Adicionar Requerimento** > **Gerar Processo Eletrônico** > **Tramitação para CGP / CDP**

---

## 1. Objetivo & Visão Geral

Orientar os servidores Técnico-Administrativos em Educação (TAE) do Instituto Federal de Alagoas (IFAL) sobre o procedimento completo de solicitação da **Progressão Funcional por Desempenho** no **SUAP**, utilizando como referência prática os dados do **Requerimento `#0813`** e do **Processo Eletrônico `23041.037482/2026-10`** (`/processo_eletronico/processo/416065/`).

> [!IMPORTANT]
> **Entendimento Essencial do Fluxo (Requerimento ➔ Processo ➔ CGP):**  
> O **Requerimento** no SUAP é apenas a etapa preparatória de cadastro e anexação dos formulários de avaliação. **O requerimento NÃO tramita sozinho:** ao clicar em **[Gerar Processo Eletrônico]** e finalizar o envio, o SUAP **cria automaticamente um Processo Eletrônico** com número de protocolo (NUP) e **tramita esse Processo Eletrônico para a CGP** do seu Campus (Coordenação de Gestão de Pessoas — ou `CDP/REIT` no caso de servidores lotados na Reitoria) para que o setor de gestão de pessoas adote as devidas providências.

```mermaid
flowchart TD
    A["1. Sistema de Avaliação (avaliacao.ifal.edu.br)\nBaixar IACT.pdf, IADE.pdf, IADF-I.pdf e IADF-II.pdf"] --> B["2. Assinaturas Obrigatórias (gov.br)\nServidor assina seus formulários;\nChefia imediata assina a sua avaliação"]
    B --> C["3. SUAP > Requerimentos > Adicionar Requerimento\nTipo: PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)\n(Ex.: Requerimento #0813)"]
    C --> D["4. Upload de Documento Externo\nAnexar os 4 PDFs assinados (IACT, IADE, IADF-I, IADF-II)"]
    D --> E["5. Clicar em [Gerar Processo Eletrônico]\nInformar Senha, Perfil e Setor de Destino (CGP / CDP/REIT)"]
    E --> F["6. Processo Eletrônico Criado e Tramitado\n(Ex.: Processo 23041.037482/2026-10 — Em trâmite)\nSetor Atual: CGP do Campus ou CDP/REIT"]
```

---

## 2. Pré-requisitos Obrigatórios (Sistema de Avaliação e Assinaturas)

Antes de abrir o requerimento no SUAP, o servidor TAE deve providenciar a documentação avaliativa no sistema institucional de avaliação:

1. **Extrair os 4 arquivos de avaliação em `avaliacao.ifal.edu.br`:**
   - **`IACT.pdf`**: Avaliação de Desempenho Institucional — Condições de Trabalho (`IACT`);
   - **`IADE.pdf`**: Avaliação de Desempenho (`IADE`);
   - **`IADF-I.pdf`**: Avaliação de Desempenho Funcional — Parte I (`IADF-I`);
   - **`IADF-II.pdf`**: Avaliação de Desempenho Funcional — Parte II (`IADF-II`).
2. **Assinatura Eletrônica via `gov.br`:**
   - Todos os 4 arquivos PDF devem estar **devidamente assinados através do `gov.br`** antes de serem anexados ao requerimento.
   - **Atenção à avaliação da chefia:** o arquivo referente à avaliação realizada pelo **chefe imediato** deve conter obrigatoriamente a **assinatura eletrônica do próprio chefe imediato** (via `gov.br`).

---

## 3. Passo a Passo Operacional (Exemplo Real: Requerimento `#0813` ➔ Processo `23041.037482/2026-10`)

### Passo 1: Criar o Requerimento (`Adicionar Requerimento`)
1. Acesse o **SUAP** em [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/).
2. Acesse **Início** > **Requerimentos** > **Adicionar Requerimento**.
3. Preencha os campos da tela **Adicionar Requerimento**:

| Campo | Obrigatório? | Exemplo Real (`Req. #0813`) / Instrução |
| :--- | :---: | :--- |
| **Tipo de Processo** | Sim (`*`) | Clique em **[Buscar]** e selecione `PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)` |
| **Nível de Acesso Padrão** | Automático | `Público` (preenchido automaticamente pelo tipo de processo) |
| **Hipótese Legal** | Não | `--------` (desabilitado quando o nível é Público) |
| **Assunto** | Sim (`*`) | `Progressao por Desempenho 12.2026` (mês e ano de referência) |
| **Descrição** | Sim (`*`) | `Solicitar minha progressao por desempenho referente ao ano de 2026.` *(essa informação será exibida no requerimento que dará origem ao processo)* |

4. Clique no botão verde **[Salvar]**.
5. O requerimento será criado com o status inicial amarelo **`Iniciado em <Data/Hora>`** (ex.: `Requerimento #0813`).

---

### Passo 2: Incluir os Documentos Externos de Avaliação (`Upload de Documento Externo`)
Na tela do requerimento criado (**`Requerimento #0813`**), na seção **Documentos**, você verá o aviso *"Nenhum documento associado ao requerimento"* e os botões **[Adicionar Documento Interno]** e **[Upload de Documento Externo]**.

1. Clique no botão verde **[Upload de Documento Externo]**.
2. Na tela **Adicionar Documento Externo ao Requerimento**, preencha os dados para o primeiro arquivo (`IACT.pdf`):

| Campo | Obrigatório? | Exemplo Real (`IACT.pdf`) / Instrução |
| :--- | :---: | :--- |
| **Arquivo** | Sim (`*`) | Clique em **[Escolher arquivo]** e selecione `IACT.pdf` *(limite máximo: 10,0 MiB)* |
| **Tipo** | Sim (`*`) | Clique em **[Buscar]** e selecione `AVALIAÇÃO DE DESEMPENHO INSTITUCIONAL CONDIÇÕES DE TRABALHO-IACT (TAES)` |
| **Assunto** | Sim (`*`) | `Avaliação do Local de Trabalho` |
| **Nível de Acesso** | Sim (`*`) | `Público` |
| **Hipótese Legal** | Não | `--------` |
| **Número** | Não | `1` *(numeração sequencial do documento anexado)* |
| **Ano** | Não | `2026` |
| **Sigla do Setor** | Não | Sigla do seu setor de lotação/exercício (ex.: `CDSI`) |
| **Sigla do Tipo de Documento** | Não | `IACT` |
| **Compartilhamento com pessoas** | Não | Opcional (`Escolha uma ou mais opções`) |

3. Clique no botão verde **[Salvar]**.
4. **Repita este procedimento** clicando novamente em **[Upload de Documento Externo]** para anexar todos os demais arquivos de avaliação devidamente assinados via `gov.br`:
   - `IADE.pdf`
   - `IADF-I.pdf` (incluindo a avaliação assinada pelo chefe imediato)
   - `IADF-II.pdf`
5. Confira na aba **Documentos** do requerimento se todos os arquivos aparecem listados com o selo `Digitalizado` e `Nível de Acesso: Público`.

---

### Passo 3: Gerar o Processo Eletrônico e Tramitar para a CGP (`Gerar Processo Eletrônico`)

> [!IMPORTANT]
> **Criação do Processo a partir do Requerimento:**  
> Ao clicar em **[Gerar Processo Eletrônico]**, o SUAP alerta: *"Ao finalizar este requerimento será criado um Processo Eletrônico a partir destes dados."* É este processo gerado que será enviado para a caixa de entrada da **CGP** (ou `CDP/REIT` na Reitoria).

1. No topo direito da tela do **`Requerimento #0813`**, clique no botão verde **[Gerar Processo Eletrônico]**.
2. Na tela **Finalizar Requerimento**, preencha os campos da seção **Finalização**:
   - **Senha para confirmação `*`:** Digite sua senha institucional de login no SUAP.
   - **Perfil `*`:** Selecione seu cargo/função no SUAP (ex.: `TEC DE TECNOLOGIA DA INFORMACAO`).
   - **Destino do primeiro trâmite `*`:** Marque `Buscar usando o Autocompletar` (ou `Buscar usando a Árvore`).
   - **Setor de Destino:** Selecione a **CGP** do seu Campus (Coordenação de Gestão de Pessoas) — ou **`CDP/REIT`** quando se tratar de servidor lotado na Reitoria.
   - **Despacho:** Informe o despacho inicial de encaminhamento (ex.: *"Venho por meio deste requerimento solicitar minha progressão por desempenho referente ao ano de 2026."*).
3. Clique no botão verde **[Enviar]**.

---

### Passo 4: Confirmar o Processo Criado e o Trâmite para a CGP
Imediatamente após clicar em **[Enviar]**, o requerimento `#0813` gera e abre o **Processo Eletrônico** correspondente (no exemplo real: **`Processo 23041.037482/2026-10`**, acessível em `/processo_eletronico/processo/416065/`), com os seguintes dados visíveis em tela:

| Campo em *Dados gerais* | Valor no Exemplo Real (`Req. #0813` ➔ `Proc. 23041.037482/2026-10`) | Significado para o Servidor |
| :--- | :--- | :--- |
| **Situação (Badge Superior)** | `Em trâmite` (verde) | Processo autuado com sucesso e ativo no fluxo eletrônico |
| **Tipo** | `PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)` | Classificação automática herdada do requerimento |
| **Nível de acesso** | `Público` | Visibilidade do processo |
| **Assunto** | `Progressao por Desempenho 12.2026` | Assunto definido na criação do requerimento |
| **Setor de origem** | `REIT/REIT - CDSI/PRDI` | Unidade onde o servidor iniciou o requerimento |
| **Setor atual** | `REIT/REIT - CDP/REIT` *(ou **CGP** do Campus)* | Confirma que **o processo já foi tramitado à Gestão de Pessoas (CGP/CDP)** para análise e providências |
| **Interessados** | `1. Ewerton Hallan` *(Servidor solicitante)* | Titular do direito à progressão |
| **Número Protocolo Antigo (NUP 17)** | `23041.037482/2026-10` | Número oficial do processo para acompanhamento |
| **Abas do Processo** | `Documentos` \| `Processos Apensados, Anexados e Relacionados` \| `Minutas` \| `Comentários` \| `Solicitações` | Permite acompanhar todas as peças, pareceres e portarias juntadas pela CGP |

> [!TIP]
> **Download e Acompanhamento:**  
> Você pode acompanhar o andamento do processo pelo próprio NUP (`23041.037482/2026-10`) em **Documentos Eletrônicos > Processos Eletrônicos > Processos** ou clicar em **[Visualizar/Baixar processo]** no topo direito da tela para gerar o PDF completo dos autos.

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

> [!NOTE]
> **Base de Dados Não Disponibilizada:**  
> A base de dados do sistema **SUAP** não foi disponibilizada para mapeamento nesta etapa. Por esse motivo, nenhuma tabela ou coluna relacional é exibida para este tutorial.

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Criei e salvei o Requerimento `#0813` e anexei os 4 PDFs, mas ainda não aparece nenhum número de processo. A CGP já consegue ver meu pedido?**  
> **R:** **Ainda não.** Enquanto o requerimento estiver apenas salvo com o status amarelo *Iniciado*, ele permanece em rascunho apenas com o servidor. É obrigatório clicar no botão verde **[Gerar Processo Eletrônico]**, informar sua senha, escolher a **CGP** do Campus (ou `CDP/REIT` na Reitoria) como **Setor de Destino** e clicar em **[Enviar]**. Só então o **Processo Eletrônico** (ex.: `23041.037482/2026-10`) é criado e efetivamente enviado à CGP.

> [!WARNING]
> **P: Posso anexar as fichas de `avaliacao.ifal.edu.br` sem assinatura ou assinadas apenas por mim?**  
> **R:** **Não.** Todos os 4 arquivos (`IACT.pdf`, `IADE.pdf`, `IADF-I.pdf` e `IADF-II.pdf`) devem estar assinados via **gov.br**. Em especial, a avaliação de desempenho feita pela **chefia imediata** precisa obrigatoriamente estar assinada eletronicamente pelo próprio chefe imediato para ter validade na análise da CGP.

> [!TIP]
> **P: Como confirmo se o processo realmente chegou à CGP / CDP após finalizar o requerimento?**  
> **R:** Abra o processo gerado (ex.: `23041.037482/2026-10` — `/processo_eletronico/processo/416065/`) e verifique o campo **Setor atual** no bloco **Dados gerais**. Se constar a sigla da **CGP** do seu Campus (ou `CDP/REIT`), o processo já foi tramitado corretamente para o setor responsável tomar as devidas providências.
