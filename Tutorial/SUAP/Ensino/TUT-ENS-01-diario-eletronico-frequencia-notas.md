# SUAP Ensino — Diário Eletrônico: Registro de Aulas, Frequência e Lançamento de Notas

> **Sistema:** `SUAP` (Sistema Unificado de Administração Pública)  
> **Módulo:** `Ensino` (`suap_ensino`)  
> **Perfil Alvo:** `Professor / Docente do IFAL`  
> **Código:** `TUT-ENS-01`  
> **URL do Sistema:** [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/)  
> **Caminho no SUAP:**  
> **SUAP** > **Ensino** > **Turmas e Diários** > **Meus Diários**

---

## 1. Objetivo & Visão Geral

Orientar o corpo docente do Instituto Federal de Alagoas (IFAL) no uso do **Diário Eletrônico no SUAP**, abrangendo o registro dos conteúdos ministrados nas aulas, lançamento diário ou periódico da frequência dos estudantes e registro das avaliações e notas/conceitos parciais e finais.

O Diário Eletrônico do SUAP substitui os antigos diários físicos e integra diretamente o histórico acadêmico discente, os índices de evasão/retenção e os dados transmitidos ao Ministério da Educação via Censo da Educação Superior (CENSUP), EDUCACENSO e Sistema Nacional de Informações da Educação Profissional e Tecnológica (SISTEC).

---

## 2. Pré-requisitos & Permissões

- **Vínculo Docente:** Servidor ativo com perfil de Docente ou Professor Substituto no SUAP.
- **Atribuição de Turma:** A Diretoria de Ensino ou Coordenação de Curso deve ter vinculado o professor ao componente curricular e à turma no período letivo vigente.
- **Calendário Letivo:** O período letivo deve estar aberto para lançamentos.

---

## 3. Passo a Passo Operacional

### Passo 1: Localizar e Acessar o Diário da Turma
1. Acesse o **SUAP** pelo link [https://suap-treinamento.ifal.edu.br/](https://suap-treinamento.ifal.edu.br/).
2. Autentique-se com sua matrícula institucional e senha de rede.
3. No menu lateral ou superior esquerdo, clique em **Ensino** > **Turmas e Diários** > **Meus Diários**.
4. O sistema lista todas as turmas atribuídas ao professor no semestre letivo.
5. Clique sobre a turma desejada para abrir a página principal do diário eletrônico.

### Passo 2: Registrar Conteúdo Ministrado e Aulas
1. Na página da turma, acesse a aba **Aulas** e clique no botão **Adicionar Aula**.
2. Preencha os campos obrigatórios:
   - **Data da Aula:** Informe a data de realização (ou selecione no calendário).
   - **Quantidade de Aulas:** Quantidade de períodos de aula lecionados no dia (ex.: `2`).
   - **Conteúdo Ministrado:** Descrição detalhada do tópico, habilidades trabalhadas e referências.
3. Clique em **Salvar**.

### Passo 3: Registrar Frequência dos Estudantes
1. Ao lado da aula cadastrada (ou na aba **Frequências**), clique no botão **Registrar Frequência**.
2. O sistema exibe a lista nominal dos estudantes matriculados com a opção padrão de presença marcada.
3. Marque a ausência (Falta) para os estudantes ausentes no dia.
4. Clique em **Salvar Frequências**.

### Passo 4: Cadastrar Avaliações e Lançamento de Notas
1. Acesse a aba **Avaliações / Notas**.
2. Para criar uma nova avaliação, clique em **Adicionar Avaliação**:
   - Defina o nome (ex.: `Prova Teórica 1`, `Seminário`, `Projeto Prático`), a data e o peso/nota máxima.
3. Na grade de notas, informe os valores obtidos por cada estudante.
4. Ao final da etapa/semestre, clique em **Salvar Notas**.
5. Concluídas todas as avaliações e aulas previstas, clique em **Finalizar Diário** para consolidar as médias e enviar para homologação da Diretoria Acadêmica.

---

## 4. Mapeamento de Tabelas do Banco de Dados (DER)

> [!NOTE]
> **Status da Base de Dados:** `[PENDENTE NO BACKLOG - AGUARDANDO DTI]`  
> A modelagem física e o esquema relacional do banco de dados PostgreSQL do SUAP (tabelas acadêmicas de turmas, matrículas, diários, frequências e notas) estão em fase de levantamento junto à Diretoria de Tecnologia da Informação (DTI/IFAL) e serão integrados assim que fornecidos os dicionários de dados.

---

## 5. Perguntas Frequentes & Resolução de Erros

> [!NOTE]
> **P: O diário não aparece na lista 'Meus Diários' do professor. O que fazer?**  
> **R:** Entre em contato com a Coordenação de Curso ou Registro Acadêmico para verificar se a distribuição de carga horária e a vinculação do docente à turma no SUAP foram formalizadas no sistema.

> [!WARNING]
> **P: Como retificar uma nota de aluno após a finalização do diário?**  
> **R:** Após a finalização do diário eletrônico, qualquer alteração exige a solicitação formal de reabertura de diário à Diretoria de Ensino do Campus, acompanhada de justificativa pedagógica.

