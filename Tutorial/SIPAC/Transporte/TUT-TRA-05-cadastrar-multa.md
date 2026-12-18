# Transporte — Registro e Gestão de Multas de Trânsito

## 1. Identificação da Rotina
- **Código:** `TUT-TRA-05`
- **Módulo SIPAC:** Transportes
- **Perfil Exigido:** Gestor de Transportes / Fiscal de Infrações
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os gestores de transportes do IFAL no cadastramento de **Notificações de Autuação** e **Notificações de Penalidade (Multas)** recebidas dos órgãos de trânsito (DETRAN, PRF, DNIT, SMTT), com a identificação formal do condutor infrator com base na escala de viagens registrada no SIPAC, emissão de termos para defesa prévia e controle do ressarcimento ao erário.

---

## 3. Pré-requisitos
1. Usuário com perfil de **Gestor de Transportes**.
2. Notificação física ou eletrônica emitida pelo órgão autuador de trânsito (contendo placa, auto de infração, enquadramento, data, hora e local da infração).
3. Histórico de deslocamentos do veículo cadastrado no SIPAC para cruzamento de dados com a data/hora do cometimento.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Recebimento da Notificação de Trânsito]) --> B[Acessar Transportes > Multas > Multa > Cadastrar Multa]
    B --> C{Tipo de Notificação Recebida}
    C -- Notificação de Autuação --> D[Cadastrar Notificação de Autuação sem Valor]
    C -- Notificação de Penalidade --> E[Cadastrar Notificação de Penalidade com Boleto/Valor]
    D --> F[Cruzar Placa, Data e Hora com Escala do SIPAC]
    E --> F
    F --> G[Identificar Motorista / Condutor Infrator]
    G --> H[Notificar Servidor/Condutor Formalmente para Defesa]
    H --> I{Houve Recurso / Deferimento?}
    I -- Sim: Cancelada --> J[Registrar Cancelamento/Extinção da Multa]
    I -- Não: Mantida --> K[Emitir GRU / Registrar Pagamento pelo Condutor]
    K --> L([Fim: Quitação Registrada no SIPAC])
    J --> L
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Transportes** > **Multas** > **Multa** > **Cadastrar Multa**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Escolha da Modalidade da Notificação
Acesse o menu. O SIPAC apresentará duas opções de cadastro:
- **Cadastrar Notificação de Autuação:** Usada quando o órgão autuador apenas informa o cometimento da infração para fins de indicação do condutor infrator, sem valor pecuniário definitivo.
- **Cadastrar Notificação de Penalidade (Multa com Cobrança):** Usada quando a autuação já se converteu em penalidade com valor monetário e código de barras / boleto.

Clique na opção correspondente.

---

### Passo 2 — Identificação do Veículo e Local da Infração
Preencha as informações da ocorrência:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Veículo** | Sim | Digite a placa do veículo oficial. O sistema carregará automaticamente Marca, Modelo, Cor e Unidade Proprietária. |
| **Número do Auto de Infração** | Sim | Código alfanumérico impresso na notificação do órgão de trânsito. |
| **Órgão Autuador** | Sim | Selecione: *PRF*, *DNIT*, *DETRAN-AL*, *SMTT Maceió*, etc. |
| **Data e Hora da Infração** | Sim | Data e horário exatos registrados no radar/notificação. |
| **CEP / Local da Infração** | Sim | Informe o CEP da via onde ocorreu o fato. O sistema carrega Município, Estado e Bairro. |
| **Código do Enquadramento (Infração)** | Sim | Selecione o tipo de infração conforme o Código de Trânsito Brasileiro (ex.: *Excesso de Velocidade*, *Avanço de Sinal*, *Estacionamento Proibido*). |

---

### Passo 3 — Identificação e Vinculação do Condutor Infrator
1. Ao informar a placa, data e horário, utilize o botão **[Localizar Reserva no SIPAC]**.
2. O sistema verifica automaticamente qual servidor ou motorista estava com o veículo liberado naquela data e horário no módulo de Deslocamento.
3. Se confirmado, selecione o condutor:
   - Digite o CPF e selecione o servidor.
   - O sistema puxará o número da CNH e categoria do motorista cadastrado.

---

### Passo 4 — Valores, Vencimentos e Registro da Penalidade
Caso seja **Notificação de Penalidade**:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Valor da Multa (R$)** | Sim | Valor nominal em reais. |
| **Valor com Desconto (R$)** | Não | Valor a pagar caso recolhida até a data com 20% de desconto. |
| **Data de Vencimento do Boleto** | Sim | Data limite para pagamento sem juros. |
| **Situação Inicial da Multa** | Sim | *Aguardando Notificação ao Infrator*, *Em Fase de Recurso (JARI)* ou *Pendente de Pagamento*. |

Clique em **[Cadastrar Multa]**. O sistema confirmará o registro e gerará o Termo de Ciência e Notificação de Infração.

---

### Passo 5 — Acompanhamento do Pagamento / Recurso
- **Defesa Prévia / JARI:** Caso o condutor apresente recurso perante o órgão de trânsito, o gestor atualiza a situação para *Em Recurso*.
- **Ressarcimento ao Erário:** Conforme determinação legal, multas de trânsito decorrentes de imprudência ou imperícia são de **responsabilidade pessoal do condutor infrator**. O condutor deve efetuar o recolhimento e anexar o comprovante de pagamento no SIPAC. O gestor acessa `Multas > Alterar Multa` e registra a quitação.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!IMPORTANT]
> **P: O que acontece se o condutor não for identificado dentro do prazo legal da notificação?**  
> **R:** Conforme o art. 257 do CTB, quando o proprietário for pessoa jurídica e não identificar o condutor no prazo, será lavrada nova multa por **Não Indicação do Condutor (NIC)** com valor duplicado. O gestor de transportes deve dar prioridade máxima à abertura do processo de notificação interna.

> [!WARNING]
> **P: E se o condutor se recusar a pagar a multa com comprovante de trânsito em julgado?**  
> **R:** O processo deve ser encaminhado à Procuradoria Federal / Gestão de Pessoas para abertura de processo administrativo de ressarcimento ou desconto em folha de pagamento, com base na Lei nº 8.112/1990.

---

## 8. Legislação & Normativas Vinculadas
- **Lei nº 9.503/1997 (CTB):** Art. 257, §§ 7º e 8º (Identificação do condutor infrator e multa NIC para pessoas jurídicas).
- **Resolução CONTRAN nº 918/2022:** Procedimentos para autuação, notificação e aplicação de penalidades.
- **Lei nº 8.112/1990:** Responsabilidade civil e administrativa de servidores públicos por danos ao patrimônio.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Central:** `transporte.multa`
- **Tabelas Relacionadas:** `transporte.infracao`, `transporte.orgao_autuador`, `transporte.recurso_multa`, `transporte.veiculo`, `transporte.motorista`.

