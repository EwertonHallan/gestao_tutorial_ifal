# Transporte — Gestão de Gastos e Manutenção da Frota

## 1. Identificação da Rotina
- **Código:** `TUT-TRA-07`
- **Módulo SIPAC:** Transportes
- **Menu de Acesso:** `Frota → Gasto / Manutenção`
- **Perfil Exigido:** Gestor de Transportes / Fiscal de Contrato de Frota
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os gestores e fiscais de transportes do Instituto Federal de Alagoas (IFAL) no controle das rotinas de **Manutenção Preventiva e Corretiva** e no lançamento de **Gastos com Veículos** (aquisição de peças de reposição, serviços mecânicos, elétricos, troca de pneus, alinhamento/balanceamento, revisões de garantia, lavagem e reboque/guincho), vinculando cada despesa ao contrato vigente e à oficina credenciada, emitindo a Ordem de Serviço (OS) e instruindo o processo para liquidação e pagamento.

---

## 3. Pré-requisitos
1. Servidor com perfil de **Gestor de Transportes** ou **Fiscal de Contrato**.
2. Veículo oficial cadastrado na frota com registro de odômetro atualizado.
3. Contrato de Manutenção e Fornecimento de Peças vigente cadastrado no módulo de Contratos do SIPAC.
4. Orçamento prévio aprovado pela autoridade competente e Nota de Empenho vinculada.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Constatação de Necessidade de Manutenção]) --> B[Acessar Frota > Gasto/Manutenção > Cadastrar OS]
    B --> C[Identificar Veículo, Quilometragem Atual e Tipo: Preventiva ou Corretiva]
    C --> D[Descrever Sintomas, Defeitos Relatados e Serviços Solicitados]
    D --> E[Emitir Ordem de Serviço e Encaminhar à Oficina Credenciada]
    E --> F[Oficina Apresenta Orçamento Detalhado: Peças e Mão de Obra]
    F --> G[Acessar Lançar Gastos da OS no SIPAC]
    G --> H[Inserir Itens de Peças: Tabela de Referência / Desconto do Contrato]
    H --> I[Inserir Horas de Mão de Obra / Serviços Especializados]
    I --> J[Conferir Valor Total com o Limite do Empenho]
    J --> K[Fiscal Efetua o Atesto Técnico dos Serviços Realizados]
    K --> L[Concluir OS e Encaminhar para Liquidação Financeira]
    L --> M([Fim: Veículo Liberado e Histórico de Custo Registrado])
```

---

## 5. Caminhos no Sistema
> - **Abrir Ordem de Serviço de Manutenção:** `SIPAC > Módulos > Transportes > Frota > Gasto / Manutenção > Cadastrar OS`  
> - **Registrar / Detalhar Gastos de Manutenção:** `SIPAC > Módulos > Transportes > Frota > Gasto / Manutenção > Gastos > Cadastrar Gasto`  
> - **Consultar e Alterar OS de Manutenção:** `SIPAC > Módulos > Transportes > Frota > Gasto / Manutenção > Listar/Alterar OS`  
> - **Atestar e Finalizar Serviço:** `SIPAC > Módulos > Transportes > Frota > Gasto / Manutenção > Atestar Manutenção`

---

## 6. Passo a Passo Ilustrado

### Etapa 1 — Abertura da Ordem de Serviço (OS)

Acesse `Transportes > Frota > Gasto / Manutenção > Cadastrar OS`. Preencha os campos preliminares:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Veículo / Placa** | Sim | Digite a placa do veículo a receber manutenção. O sistema carrega modelo, ano e unidade. |
| **Odômetro no Envio à Oficina (Km)** | Sim | Quilometragem registrada no momento da entrada no serviço mecânico. |
| **Tipo de Manutenção** | Sim | Selecione: *Preventiva (Revisão Periódica por Km)* ou *Corretiva (Reparo de Avaria/Defeito)*. |
| **Oficina Credenciada / Contratada** | Sim | Selecione a empresa contratada homologada no contrato vigente. |
| **Contrato de Manutenção Vinculado** | Sim | Selecione o número do contrato no SIPAC (ex.: *Contrato nº 14/2025 - Serviços Automotivos*). |
| **Descrição do Defeito / Escopo** | Sim | Relate minuciosamente os ruídos, falhas, folgas ou o plano de revisão (ex.: *Troca de correia dentada, pastilhas de freio, filtros e óleo motor aos 60.000 Km*). |

Clique em **[Gerar Ordem de Serviço]**. O sistema gerará o número da OS (ex.: `OS-TRA-2026/0038`) e permitirá imprimir a via para entrega junto com o veículo na oficina.

---

### Etapa 2 — Lançamento dos Gastos (Peças e Serviços)

Após o envio do orçamento discriminado pela oficina contratada:

1. Acesse `Frota > Gasto / Manutenção > Gastos > Cadastrar Gasto`.
2. Localize a Ordem de Serviço em aberto pela placa ou número da OS.
3. Clique em **[Inserir Itens de Gasto]**:

#### Bloco A: Peças e Insumos Substituídos
- **Descrição da Peça:** Selecione ou digite a denominação (ex.: *Pastilha de Freio Dianteira*, *Filtro de Combustível*, *Amortecedor Dianteiro*);
- **Código na Tabela de Referência (ex.: Audatex / Tabela de Fabricante):** Se exigido pelo contrato;
- **Quantidade:** Número de unidades;
- **Valor Unitário com Desconto Contratual (R$):** Valor líquido após aplicação do percentual de desconto contratado no pregão.

#### Bloco B: Serviços e Mão de Obra
- **Tipo de Serviço:** *Mecânica Geral*, *Autoelétrica*, *Alinhamento/Balanceamento*, *Funilaria/Pintura*, *Tapeçaria*, *Guincho*;
- **Horas Trabalhadas ou Valor Fixo:** Conforme a tabela de tempo padrão (tabela de tempos do fabricante);
- **Valor Total do Serviço (R$):** Valor correspondente.

4. Anexe o arquivo PDF do orçamento e laudo fotográfico das peças substituídas.
5. Clique em **[Salvar Gastos da OS]**.

---

### Etapa 3 — Atesto do Fiscal e Fechamento da Manutenção

Quando o veículo estiver pronto e for retirado da oficina:

1. O fiscal técnico do contrato deve inspecionar fisicamente o veículo, conferir o funcionamento das peças novas e a retenção das peças avariadas substituídas para descarte regular.
2. Acesse `Frota > Gasto / Manutenção > Atestar Manutenção`.
3. Confira os valores lançados com a **Nota Fiscal de Serviços** e a **Nota Fiscal de Peças** emitidas pela oficina.
4. No campo **Parecer do Fiscal / Atesto**, registre:  
   *"Serviços mecânicos e elétricos devidamente executados conforme contrato e tabela de preços vigentes. Veículo testado e aprovado para retorno à frota ativa."*
5. Clique em **[Atestar e Concluir OS]**.
6. O veículo retorna automaticamente para a situação **ATIVO** e a despesa é encaminhada com a OS atestada para a Coordenadoria de Contabilidade e Finanças para liquidação.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: O valor do orçamento superou o valor estimado inicial da OS. O que fazer?**  
> **R:** Se durante a desmontagem forem identificados novos defeitos ocultos, a oficina deve paralisar o serviço e emitir orçamento complementar. O gestor deve formalizar a autorização aditiva de despesa antes que as novas peças sejam instaladas.

> [!CAUTION]
> **P: Como gerenciar a garantia de peças e serviços de manutenção?**  
> **R:** O SIPAC armazena a data e a quilometragem em que cada peça foi instalada. Caso a mesma peça apresente defeito prematuro dentro do prazo legal de garantia (mínimo de 90 dias pelo CDC ou prazo do contrato), o sistema alerta o gestor para exigir o reparo em garantia sem custo para o erário.

---

## 8. Legislação & Normativas Vinculadas
- **Lei nº 14.133/2021:** Fiscalização e execução de contratos de prestação de serviços continuados de manutenção automotiva.
- **Instrução Normativa SLTI/MP nº 03/2008:** Controle de custos de manutenção e critérios de antieconomicidade para desativação/leilão de veículos antigos.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Central de OS:** `transporte.manutencao_veiculo` (`id_manutencao`, `id_veiculo`, `numero_os`, `tipo_manutencao`, `id_oficina`, `id_contrato`, `odometro`, `data_inicio`, `data_conclusao`, `valor_total`, `status`).
- **Tabela de Itens e Gastos:** `transporte.item_manutencao` (`id_item`, `id_manutencao`, `tipo_item`, `descricao`, `quantidade`, `valor_unitario`, `valor_total`).
- **Tabelas de Apoio:** `transporte.oficina`, `transporte.veiculo`, `contratos.contrato`.

