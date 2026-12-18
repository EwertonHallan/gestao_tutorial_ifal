# Transporte — Atendimento e Autorização de Reserva de Veículos

## 1. Identificação da Rotina
- **Código:** `TUT-TRA-03`
- **Módulo SIPAC:** Transportes
- **Perfil Exigido:** Gestor de Transportes / Autorizador de Frota
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar o gestor do Setor de Transportes no procedimento de avaliação, deferimento com alocação de veículo e motorista oficial, ou indeferimento justificado das solicitações de reserva de veículos submetidas pelas unidades do IFAL.

---

## 3. Pré-requisitos
1. Usuário com perfil de **Gestor de Transportes**.
2. Existência de requisições pendentes de análise enviadas no SIPAC.
3. Disponibilidade de frota compatível com a capacidade solicitada e motoristas habilitados com escala livre.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Módulo Transportes]) --> B[Acessar Deslocamento > Reserva de Veículos para Deslocamento]
    B --> C[Consultar Requisições com Status 'SOLICITADA']
    C --> D[Selecionar Requisição para Análise]
    D --> E{Há Veículo e Condutor Disponíveis?}
    E -- Sim: Autorizar --> F[Alocar Veículo Oficial na Escala]
    F --> G[Designar Motorista Oficial Habilitado]
    G --> H[Registrar Parecer Favorável e Confirmar Atendimento]
    H --> I([Fim: Requisição AUTORIZADA e Veículo Reservado])
    E -- Não: Negar --> J[Inserir Justificativa Obrigatória da Negativa]
    J --> K[Confirmar Negativa da Reserva]
    K --> L([Fim: Requisição NEGADA - Irreversível])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Transportes** > **Deslocamento** > **Reserva de Veículos para Deslocamento**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Consulta de Solicitações Pendentes
Acesse o menu. O sistema exibirá os filtros de busca para as requisições de transporte:
1. Filtre por **Status:** *Solicitada*.
2. É possível filtrar também por período de viagem ou unidade requisitante.
3. Clique em **[Buscar]**. O SIPAC listará todas as requisições pendentes na tabela de resultados.
4. Para analisar uma solicitação, clique no ícone **Atender Requisição** (lápis com prancheta).

---

### Passo 2 — Análise da Solicitação e Decisão do Gestor
A tela apresentará os detalhes completos do pedido: dados do requisitante, período pretendido, itinerário, justificativa e quantidade de passageiros.

O gestor escolherá entre duas ações definitivas:

#### Opção A: Deferir e Atender a Solicitação
1. Marque a opção **Autorizar / Atender**.
2. **Selecionar Veículo:** Escolha o veículo oficial disponível na lista (o sistema filtra apenas veículos ativos e compatíveis com a lotação necessária).
3. **Selecionar Motorista:** Escolha o condutor com CNH válida na categoria requerida.
4. **Odômetro Atual:** O sistema exibirá o último odômetro registrado do veículo.
5. **Observações do Atendimento:** Recomendações de itinerário, abastecimento ou horário de apresentação.
6. Clique em **[Confirmar Atendimento]**.

#### Opção B: Negar a Solicitação
1. Marque a opção **Negar Requisição**.
2. **Motivo do Indeferimento (Obrigatório):** Digite a justificativa técnica ou administrativa (ex.: *Indisponibilidade de veículos no período solicitado por motivo de manutenção preventiva; conflito de escala de motoristas*).
3. Clique em **[Confirmar Negativa]**.

> [!CAUTION]
> **ATENÇÃO CRÍTICA DO SISTEMA:**  
> Uma vez **NEGADA** a requisição de reserva, ela **não poderá ser aberta novamente** em nenhuma hipótese. Caso a viagem seja autorizada em nova data ou com ajustes, o usuário requisitante deverá cadastrar obrigatoriamente uma nova requisição no SIPAC.

---

### Passo 3 — Notificação e Encerramento
- Se autorizada: A requisição passa para o status **AUTORIZADA**, o veículo fica bloqueado na agenda do período e o condutor recebe a escala.
- O requisitante recebe notificação automática por e-mail informando o veículo, placa e motorista escalados.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: O que fazer se o veículo quebrar antes da viagem já autorizada?**  
> **R:** Acesse `Deslocamento > Reserva de Veículos para Deslocamento`, localize a requisição autorizada e utilize a ação **Substituir Veículo / Motorista** para alocar outro veículo sem cancelar a viagem do requisitante.

> [!WARNING]
> **P: O gestor pode autorizar uma requisição para condutor que não seja motorista oficial (ex.: servidor dirigindo o próprio veículo oficial)?**  
> **R:** Sim, desde que haja portaria ou termo de autorização para condução de veículos oficiais por servidor, devidamente registrado no cadastro de condutores do SIPAC com termo assinado.

---

## 8. Legislação & Normativas Vinculadas
- **Lei nº 9.503/1997 (CTB):** Condução de veículos por servidores devidamente credenciados.
- **Portaria Normativa IFAL:** Critérios de prioridade no atendimento de transportes institucionais.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela de Atendimento:** `transporte.atendimento_reserva`
- **Tabela de Escala / Alocação:** `transporte.escala_veiculo`, `transporte.escala_motorista`
- **Status da Reserva:** Atualização de campo `status` em `transporte.requisicao_transporte`.

