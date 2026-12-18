# SUAP Gestão de Pessoas — Registro e Acompanhamento do Ponto Eletrônico

> **Sistema:** `SUAP` (Sistema Unificado de Administração Pública)  
> **Módulo:** `Gestão de Pessoas` (`suap_rh`)  
> **Perfil Alvo:** `Servidor Técnico-Administrativo / Docente com Carga Administrativa`  
> **Código:** `TUT-RH-01`  
> **URL do Sistema:** [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/)  
> **Caminho no SUAP:**  
> **SUAP** > **Gestão de Pessoas** > **Ponto Eletrônico** > **Meu Ponto**

---

## 1. Objetivo & Visão Geral

Orientar os servidores do Instituto Federal de Alagoas (IFAL) no registro diário de entradas e saídas, acompanhamento do espelho mensal de frequência, envio de justificativas de ausência e solicitação de abonos ou compensação de banco de horas no **Ponto Eletrônico do SUAP**.

O módulo assegura a transparência da assiduidade e pontualidade do servidor público federal, em conformidade com as diretrizes do Ministério da Gestão e da Inovação em Serviços Públicos (MGI) e com o regulamento interno de frequência do IFAL.

---

## 2. Pré-requisitos & Permissões

- **Vínculo Funcional Ativo:** Servidor cadastrado e enquadrado em regime de controle de frequência biométrico, web ou terminal.
- **Horário Homologado:** Jornada e escala semanal de trabalho devidamente cadastradas pela chefia imediata no SUAP.

---

## 3. Passo a Passo Operacional

### Passo 1: Acessar a Tela 'Meu Ponto'
1. Acesse o **SUAP** pelo link [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/).
2. No menu lateral, acesse **Gestão de Pessoas** > **Ponto Eletrônico** > **Meu Ponto**.
3. O sistema exibe o espelho do mês corrente, contendo:
   - Resumo da carga horária semanal e mensal;
   - Saldo de banco de horas (positivo ou negativo);
   - Grade diária com os registros de entrada, saída para almoço, retorno e saída final.

### Passo 2: Registrar Frequência Web (Quando Habilitado)
1. Para servidores autorizados a realizar a marcação web (ou em terminais de ponto do campus), clique no botão **Registrar Frequência**.
2. O sistema captura o horário de rede sincronizado com o servidor NTP oficial e a geolocalização/IP da conexão.
3. Clique em **Confirmar Registro**. A marcação é gravada e o espelho atualizado.

### Passo 3: Inserir Justificativas e Solicitar Abonos
1. Caso tenha ocorrido esquecimento de marcação, consulta médica ou serviço externo:
   - Localize o dia correspondente no espelho mensal.
   - Na coluna de ações da data, clique em **Inserir Justificativa / Ocorrência**.
2. Preencha o tipo de ocorrência:
   - **Tipo:** Selecione entre `Atestado Médico`, `Serviço Externo`, `Esquecimento de Marcação`, `Problema Técnico no Ponto`.
   - **Horário / Período:** Indique o intervalo a ser abonado ou justificado.
   - **Anexo:** Faça o upload do atestado ou comprovante em PDF ou imagem.
   - **Justificativa:** Texto explicativo formal.
3. Clique em **Enviar para Chefia Imediata**.
4. O registro permanecerá com status `Pendente de Homologação` até a validação da chefia do setor.

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

> [!NOTE]
> **Status da Base de Dados:** `[PENDENTE NO BACKLOG - AGUARDANDO DTI]`  
> As tabelas físicas e os esquemas relacionais do módulo de Ponto Eletrônico do SUAP no banco PostgreSQL (entidades de marcações, batidas, ocorrências, escalas de trabalho e banco de horas) encontram-se em aberto no backlog do projeto, aguardando fornecimento do modelo de dados pela DTI/IFAL.

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: Qual o prazo para envio de atestado médico pelo SUAP?**  
> **R:** Conforme a legislação federal e a regulamentação do IFAL, atestados de saúde devem ser submetidos no sistema no prazo máximo de até 5 (cinco) dias úteis a contar do início do afastamento.

> [!WARNING]
> **P: O que fazer se a chefia imediata rejeitar uma justificativa de ponto?**  
> **R:** O servidor receberá notificação pelo SUAP informando o motivo da recusa. O servidor poderá retificar as informações ou anexar documentação complementar e submeter novamente para apreciação.

