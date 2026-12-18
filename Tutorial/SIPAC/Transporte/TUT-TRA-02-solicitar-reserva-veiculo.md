# Transporte — Solicitação de Reserva de Veículo Institucional

## 1. Identificação da Rotina
- **Código:** `TUT-TRA-02`
- **Módulo SIPAC:** Portal Administrativo / Transportes
- **Perfil Exigido:** Requisitor de Transporte / Servidor da Unidade
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores e requisitores de unidades do IFAL no cadastramento de solicitação de reserva de veículos oficiais para realização de deslocamentos e viagens a serviço (visitas técnicas, eventos institucionais, reuniões administrativas, fiscalização de obras ou apoio a projetos de ensino, pesquisa e extensão).

---

## 3. Pré-requisitos
1. Servidor com acesso ao **Portal Administrativo** do SIPAC.
2. Planejamento prévio da viagem: data/hora de saída prevista, data/hora de retorno, itinerário completo (cidades/locais) e relação de passageiros com documentos.
3. Justificativa formal da necessidade do deslocamento oficial.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Portal Administrativo]) --> B[Acessar Requisições > Veículo/Transporte > Cadastrar]
    B --> C[Selecionar Finalidade da Reserva: Serviço, Evento, Campo]
    C --> D[Definir Período: Data/Hora de Saída e Retorno Previstos]
    D --> E[Informar Roteiro / Destino e Justificativa]
    E --> F[Inserir Passageiros: Servidores, Alunos ou Convidados]
    F --> G[Revisar Dados da Requisição]
    G --> H[Confirmar e Gravar Reserva]
    H --> I([Fim: Aguardando Autorização do Gestor de Transportes])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Portal Administrativo** > **Requisições** > **Veículo/Transporte** > **Cadastrar Requisição**  
> *(Ou via módulo)*: **SIPAC** > **Módulos** > **Transportes** > **Deslocamento** > **Reserva de Veículos** > **Cadastrar**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Definição da Finalidade e Unidade Requisitante
Ao acessar o menu, selecione a unidade pagadora/requisitante e o objetivo da viagem:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Unidade Requisitante** | Sim | Unidade de lotação do servidor requisitante. |
| **Finalidade da Reserva** | Sim | Selecione: *Serviço Administrativo*, *Atividade de Ensino/Pesquisa/Extensão*, *Visita Técnica / Campo*, *Transporte de Cargas/Materiais*. |
| **Tipo de Veículo Pretendido** | Sim | Categoria recomendada conforme o número de passageiros (Passeio, Van, Caminhonete, Ônibus). |

Clique em **[Avançar]**.

---

### Passo 2 — Dados do Período, Destino e Justificativa
Nesta etapa, informe o cronograma do deslocamento e a motivação do uso de bem público:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Data e Hora da Saída** | Sim | Previsão de início da viagem (`DD/MM/AAAA HH:MM`). |
| **Data e Hora do Retorno** | Sim | Previsão de chegada ao campus de origem (`DD/MM/AAAA HH:MM`). |
| **Local de Saída** | Sim | Ponto de partida do veículo (ex.: *Campus Maceió - Bloco Central*). |
| **Destino Previsto** | Sim | Cidades e instituições a serem visitadas (ex.: *Arapiraca / Penedo*). |
| **Justificativa da Viagem** | Sim | Motivação detalhada do deslocamento e benefício institucional decorrente. |

---

### Passo 3 — Inserção da Lista de Passageiros
A lista de ocupantes do veículo é obrigatória por motivos de segurança e cobertura securitária:

1. No campo **Passageiro**, digite o CPF ou nome do servidor e clique em **[Adicionar]**.
2. Caso seja aluno ou colaborador externo, selecione a opção *Externo / Discente*, informe o nome completo e o documento de identidade (RG/CPF).
3. Repita o procedimento para todos os passageiros.
4. O sistema exibirá uma tabela dinâmica com os nomes inseridos.

---

### Passo 4 — Confirmação e Envio da Requisição
1. Revise o resumo de dados da requisição.
2. Clique no botão **[Cadastrar / Enviar]**.
3. O sistema gerará o **Número da Requisição de Transporte** (ex.: `REQ-TRA-2026-0042`) e emitirá a mensagem: *"Solicitação de Reserva cadastrada com sucesso!"*.
4. A solicitação ficará no status **SOLICITADA**, aguardando análise e despacho pelo Setor de Transportes.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: Com quanta antecedência devo cadastrar a solicitação de reserva?**  
> **R:** Conforme a regulamentação interna do IFAL, requisições de veículos de passeio devem ser submetidas com no mínimo 5 (cinco) dias úteis de antecedência. Para vans e ônibus, o prazo recomendado é de 10 a 15 dias úteis para planejamento da escala de motoristas.

> [!WARNING]
> **P: Posso alterar o itinerário ou adicionar novos passageiros após o envio?**  
> **R:** Enquanto a solicitação estiver com status *SOLICITADA*, o requisitor pode acessar `Portal Administrativo > Requisições > Minhas Requisições > Alterar`. Após o atendimento/autorização pelo gestor, qualquer alteração exige cancelamento ou autorização expressa do Setor de Transportes.

---

## 8. Legislação & Normativas Vinculadas
- **Instrução Normativa SLTI/MP nº 03/2008:** Controle de viagens, requisição formal e vedação de uso particular de veículos oficiais.
- **Decreto nº 9.287/2018:** Utilização de veículos oficiais pela administração pública federal direta, autárquica e fundacional.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Central:** `transporte.requisicao_transporte` (ou `transporte.reserva_veiculo`)
- **Tabelas Vinculadas:** `transporte.passageiro_reserva`, `comum.unidade`, `comum.usuario`.

