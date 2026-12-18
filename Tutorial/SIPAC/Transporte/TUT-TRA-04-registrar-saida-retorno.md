# Transporte — Registro de Saída e Retorno de Veículos Oficiais

## 1. Identificação da Rotina
- **Código:** `TUT-TRA-04`
- **Módulo SIPAC:** Transportes
- **Perfil Exigido:** Fiscal de Transportes / Portaria / Gestor de Frota
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os fiscais de transportes, agentes de portaria e gestores de frota no controle operacional de liberação e recolhimento de veículos oficiais do IFAL, registrando o odômetro inicial/final, nível de combustível, checagem de integridade do veículo e conferência da lista real de passageiros transportados.

---

## 3. Pré-requisitos
1. Requisição de transporte previamente aprovada com status **AUTORIZADA**.
2. Presença física do condutor no momento da liberação/recolhimento das chaves.
3. Leitura visual do painel do veículo (marcação do odômetro em quilômetros e nível do tanque).

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Saída do Veículo]) --> B[Acessar Deslocamento > Registrar Saída/Retorno de Minhas Reservas]
    B --> C[Localizar a Reserva Autorizada daquele Veículo]
    C --> D[Clicar em Registrar Saída]
    D --> E[Conferir Odômetro Inicial e Nível de Combustível]
    E --> F[Conferir Passageiros Efetivos e Finalidade]
    F --> G[Confirmar Saída: Veículo em Trânsito]
    G --> H([Viagem em Andamento])
    H --> I([Fim da Viagem: Retorno do Veículo à Garagem])
    I --> J[Acessar Registrar Retorno no SIPAC]
    J --> K[Informar Odômetro Final e Nível de Retorno]
    K --> L[Calcular Km Percorrido Automaticamente]
    L --> M[Registrar Ocorrências / Avarias se houver]
    M --> N[Confirmar Retorno: Reserva Finalizada]
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Transportes** > **Deslocamento** > **Registrar Saída/Retorno de Minhas Reservas**

---

## 6. Passo a Passo Ilustrado

### Etapa 1 — Registro da Saída do Veículo

1. Acesse o caminho indicado no menu.
2. Na tela de busca, consulte a reserva pela placa do veículo, nome do condutor ou código da requisição.
3. Na lista de resultados, localize a viagem e clique no ícone **[Registrar Saída]** (ícone de seta verde saindo do veículo).
4. O sistema exibirá a tela **Dados da Saída**:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Odômetro de Saída (Km)** | Sim | Quilometragem registrada no painel no exato momento da partida. |
| **Nível de Combustível** | Sim | Selecione: *Reserva*, *1/4*, *1/2*, *3/4* ou *Cheio*. |
| **Data e Hora Efetiva da Saída** | Sim | Data e horário real de liberação do veículo. |
| **Finalidade do Deslocamento** | Sim | Confirme o tipo de serviço (ex.: *Serviço Administrativo*). |
| **Observações da Saída** | Não | Registro prévio de pequenos riscos, limpeza ou avarias preexistentes. |

5. **Conferência de Passageiros:** Confira os ocupantes que estão efetivamente embarcando. É possível adicionar ou remover passageiros nesta etapa.
6. Clique no botão **[Cadastrar Saída]**.
7. O sistema exibe mensagem de sucesso e altera o status da reserva para **EM DESLOCAMENTO**.

---

### Etapa 2 — Registro do Retorno do Veículo

Quando o veículo regressar à garagem oficial do IFAL:

1. Acesse o mesmo menu: `Transportes > Deslocamento > Registrar Saída/Retorno de Minhas Reservas`.
2. Busque pela reserva (o sistema listará na aba de veículos em trânsito ou reservas a retornar).
3. Clique no ícone **[Registrar Retorno]** (ícone de seta azul voltando).
4. O formulário **Dados do Retorno** será exibido:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Odômetro de Retorno (Km)** | Sim | Quilometragem final marcada no painel ao estacionar o veículo. |
| **Nível de Combustível no Retorno** | Sim | Selecione a marcação do ponteiro no momento da devolução. |
| **Data e Hora Efetiva do Retorno** | Sim | Data e horário de entrega das chaves e do veículo na portaria. |
| **Houve Ocorrências / Avarias?** | Sim | Marque *Não* ou *Sim*. Em caso positivo, descreva a avaria ou sinistro no campo de texto. |

> [!IMPORTANT]
> O SIPAC valida automaticamente se o **Odômetro de Retorno** é maior ou igual ao **Odômetro de Saída**. Se o valor for inferior, o sistema emitirá um erro impeditivo de digitação.

5. O sistema calculará automaticamente o total de **Quilômetros Rodados na Viagem** (`Km Retorno - Km Saída`).
6. Clique em **[Finalizar Retorno]**.
7. A requisição passará para o status **FINALIZADA / ATENDIDA**, liberando o veículo e o condutor para novas escalas no sistema.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: O motorista precisou abastecer durante o trajeto. Como registrar o combustível?**  
> **R:** O abastecimento com cartão institucional de combustível deve ser lançado no submenu `Transportes > Frota > Abastecimento > Registrar Abastecimento`, informando a quantidade de litros e o valor do cupom fiscal.

> [!CAUTION]
> **P: O veículo retornou fora do horário de expediente da frota. Quem deve registrar?**  
> **R:** A guarda/portaria do campus deve anotar no livro físico de ocorrências o odômetro e horário exato. No primeiro dia útil seguinte, o operador de transportes deve efetuar o lançamento retroativo com a data/hora real de devolução.

---

## 8. Legislação & Normativas Vinculadas
- **Instrução Normativa SLTI/MP nº 03/2008:** Controle de circulação, guarda e recolhimento de veículos da frota pública em fins de semana e feriados.
- **Instruções Internas de Portaria e Segurança do IFAL.**

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Central:** `transporte.deslocamento` / `transporte.saida_retorno`
- **Campos Fundamentais:** `id_deslocamento`, `id_requisicao`, `odometro_saida`, `data_saida`, `odometro_retorno`, `data_retorno`, `km_percorrido`, `avarias`.

