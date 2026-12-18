# Transporte — Gestão de Abastecimento de Veículos da Frota

## 1. Identificação da Rotina
- **Código:** `TUT-TRA-06`
- **Módulo SIPAC:** Transportes
- **Menu de Acesso:** `Frota → Abastecimento`
- **Perfil Exigido:** Gestor de Transportes / Fiscal de Abastecimento / Motorista
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os gestores e fiscais de frota do Instituto Federal de Alagoas (IFAL) no registro, controle e conciliação dos **Abastecimentos de Combustíveis** (Gasolina, Etanol, Diesel S-10, GNV) realizados nos veículos oficiais, seja mediante lançamento individual de cupom fiscal com cartão corporativo, seja por importação de arquivos de fatura das gerenciadoras de frotas (Ticket Log, Prime, Good Card, CTF), calculando a média de consumo por quilômetro (Km/L) e prevenindo desvios operacionais.

---

## 3. Pré-requisitos
1. Usuário com perfil de **Gestor de Transportes** ou **Fiscal de Abastecimento**.
2. Veículo oficial cadastrado com status **Ativo** na frota institucional.
3. Cupom fiscal / DANFE emitido pelo posto de combustível credenciado contendo: data, hora, tipo de combustível, preço unitário do litro, quantidade de litros e placa do veículo.
4. Leitura do odômetro no momento exato do abastecimento.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Módulo Transportes]) --> B[Acessar Frota > Abastecimento > Cadastrar Abastecimento]
    B --> C[Identificar Veículo pela Placa e Motorista Responsável]
    C --> D[Informar Odômetro no Ato do Abastecimento]
    D --> E[Informar Dados do Posto e Número do Cupom Fiscal / NFC-e]
    E --> F[Selecionar Tipo de Combustível, Litragem e Valor Unitário]
    F --> G[Informar Número do Cartão Corporativo ou Empenho]
    G --> H[Sistema Valida Odômetro e Calcula Média Km/L]
    H --> I{Consumo compatível com o padrão do veículo?}
    I -- Sim --> J[Confirmar e Gravar Abastecimento]
    I -- Alerta de Anomalia --> K[Exibir Aviso de Consumo Fora da Faixa Esperada]
    K --> J
    J --> L([Fim: Abastecimento Registrado e Custo Integrado])
```

---

## 5. Caminhos no Sistema
> - **Cadastrar Abastecimento Individual:** `SIPAC > Módulos > Transportes > Frota > Abastecimento > Cadastrar`  
> - **Listar / Alterar Abastecimentos:** `SIPAC > Módulos > Transportes > Frota > Abastecimento > Listar/Alterar`  
> - **Importar Arquivo da Gerenciadora:** `SIPAC > Módulos > Transportes > Frota > Abastecimento > Importar Arquivo`  
> - **Relatório de Consumo Médio (Km/L):** `SIPAC > Módulos > Transportes > Relatórios > Abastecimento > Consumo Médio por Veículo`

---

## 6. Passo a Passo Ilustrado

### Etapa 1 — Cadastramento Individual de Abastecimento

Acesse `Transportes > Frota > Abastecimento > Cadastrar`. O formulário é dividido em três blocos operacionais:

#### Bloco A: Identificação do Veículo e Condutor
| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Veículo / Placa** | Sim | Digite a placa do veículo oficial. O sistema carrega Modelo, Combustível padrão e Campus alocado. |
| **Motorista / Condutor** | Sim | Selecione o motorista que realizou a operação no posto credenciado. |
| **Odômetro no Abastecimento (Km)** | Sim | Quilometragem registrada no painel no exato momento da parada na bomba. |

> [!IMPORTANT]
> O odômetro informado deve ser estritamente superior ao odômetro do abastecimento imediatamente anterior. O SIPAC verifica automaticamente a coerência cronológica da quilometragem.

#### Bloco B: Dados Fiscais e do Posto Fornecedor
| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Posto de Combustível / CNPJ** | Sim | Selecione o posto credenciado na rede conveniada da instituição. |
| **Número do Cupom Fiscal / NFC-e** | Sim | Número do documento fiscal emitido pela impressora fiscal da bomba. |
| **Data e Hora do Abastecimento** | Sim | Momento do abastecimento constante no cupom (`DD/MM/AAAA HH:MM`). |
| **Tipo de Cartão / Pagamento** | Sim | Selecione: *Cartão Corporativo de Combustível* ou *Empenho Direto*. |
| **Número do Cartão Utilizado** | Não | Últimos 4 dígitos do cartão corporativo vinculado àquele veículo. |

#### Bloco C: Combustível, Litragem e Valores
| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Tipo de Combustível** | Sim | *Gasolina Comum*, *Etanol*, *Diesel S-10* ou *GNV*. |
| **Quantidade de Litros** | Sim | Volume abastecido em litros com até 3 casas decimais (ex.: `45,820 L`). |
| **Valor Unitário por Litro (R$)** | Sim | Preço por litro cobrado na bomba (ex.: `R$ 5,89`). |
| **Valor Total Pago (R$)** | Sim | Calculado automaticamente (`Litros × Preço/L`) ou ajustado conforme cupom. |
| **Tipo de Tanque** | Sim | Marque *Tanque Cheio* ou *Abastecimento Parcial* (essencial para cálculo de média). |

Clique no botão **[Cadastrar Abastecimento]**.

---

### Etapa 2 — Cálculo Automático de Rendimento (Km/L)

Quando o gestor marca a opção **Tanque Cheio**, o SIPAC executa o cálculo de eficiência energética:

$$\text{Média (Km/L)} = \frac{\text{Odômetro Atual} - \text{Odômetro Anterior}}{\text{Litros do Abastecimento Atual}}$$

- **Faixa Normal:** O sistema grava o consumo normalmente no histórico do veículo.
- **Alerta de Inconsistência:** Caso a média fique abaixo de 5 Km/L (em carros leves) ou acima de 25 Km/L, o sistema emite uma mensagem em amarelo: *"Atenção: A média calculada diverge do padrão técnico homologado para este modelo. Verifique a digitação do odômetro ou litragem."*

---

### Etapa 3 — Importação Eletrônica de Faturas de Gerenciadora de Frota

Para instituições que utilizam contratos com empresas gerenciadoras de combustível via cartão magnético (ex.: Ticket Log / Prime / CTF):

1. Acesse `Transportes > Frota > Abastecimento > Importar Arquivo`.
2. Selecione o **Layout da Empresa Gerenciadora**.
3. Selecione o arquivo em formato CSV/TXT fornecido mensalmente pela contratada.
4. Clique em **[Processar Arquivo]**.
5. O SIPAC fará o cruzamento automático por placa, confrontando os abastecimentos com as saídas e retornos do módulo de Deslocamento, gerando o relatório de conciliação para liquidação da despesa.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!WARNING]
> **P: O motorista abasteceu em viagem de emergência com dinheiro próprio. Como registrar?**  
> **R:** Lance o abastecimento normalmente no SIPAC anexando a foto do cupom fiscal e indicando a modalidade *Ressarcimento de Despesa / Suprimento de Fundos*. O processo deve ser encaminhado ao setor financeiro para ressarcimento ao servidor.

> [!CAUTION]
> **P: O cupom fiscal foi lançado com a litragem ou placa errada. Posso excluir?**  
> **R:** Enquanto o lote de abastecimento não tiver sido conciliado com a fatura mensal, o gestor pode acessar `Frota > Abastecimento > Listar/Alterar`, localizar o lançamento e clicar em **[Alterar]** ou **[Remover]**. Após a conciliação financeira, a exclusão é bloqueada.

---

## 8. Legislação & Normativas Vinculadas
- **Instrução Normativa SLTI/MP nº 03/2008:** Controle rigoroso de abastecimento, consumo médio de combustível e proibição de uso em veículos particulares.
- **Decreto nº 9.287/2018:** Gestão e fiscalização de contratos de abastecimento da frota pública federal.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Mestra:** `transporte.abastecimento` (`id_abastecimento`, `id_veiculo`, `id_motorista`, `odometro`, `litros`, `valor_unitario`, `valor_total`, `tipo_combustivel`, `cupom_fiscal`, `tanque_cheio`, `km_por_litro`).
- **Tabelas Relacionadas:** `transporte.veiculo`, `transporte.posto_combustivel`, `transporte.cartao_combustivel`.

