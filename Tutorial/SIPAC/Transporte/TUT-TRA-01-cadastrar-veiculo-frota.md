# Transporte — Gestão de Veículos da Frota (Cadastrar, Alterar e Alterar Km)

## 1. Identificação da Rotina
- **Código:** `TUT-TRA-01`
- **Módulo SIPAC:** Transportes
- **Menu de Acesso:** `Frota → Veículo`
- **Perfil Exigido:** Gestor de Transportes / Administrador da Frota
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os gestores de transportes do Instituto Federal de Alagoas (IFAL) na gestão completa do ciclo de vida dos veículos oficiais da frota institucional por meio do menu **Frota → Veículo**, compreendendo as três operações essenciais:
1. **Cadastrar Veículo:** Inclusão de novos veículos próprios, locados ou cedidos à frota ativa;
2. **Listar / Alterar Veículo:** Consulta, atualização cadastral, remanejamento entre campi e inativação de automóveis;
3. **Alterar Km (Hodômetro):** Retificação fundamentada e auditável da quilometragem registrada no sistema (substituição de painel, acertos pós-manutenção ou correção de erros de digitação).

> [!IMPORTANT]
> No SIPAC, uma reserva de viagem só pode ser autorizada se o veículo estiver com a situação **Ativo** e com o hodômetro em dia no banco de dados.

---

## 3. Pré-requisitos
1. Servidor com perfil de **Gestor de Transportes** habilitado pela Pró-Reitoria de Administração / DTI.
2. Documento oficial do veículo (CRLV atualizado, número de chassi, RENAVAM, número da placa padrão Mercosul ou três letras/quatro dígitos).
3. Cadastros prévios de apoio existentes no sistema (Marca, Modelo, Cor e Gênero de Veículo cadastrados em `Transportes > Frota > Cadastros`).
4. Para a opção **Alterar Km**: Laudo técnico da oficina, nota fiscal de troca de velocímetro ou justificativa formal do gestor setorial de transportes.

---

## 4. Diagrama de Fluxo das Opções (Mermaid)
```mermaid
flowchart TD
    A([Início: SIPAC > Transportes > Frota > Veículo]) --> B{Qual operação deseja realizar?}
    
    %% Fluxo 1: Cadastrar
    B -- 1. Cadastrar --> C[Tela 1: Informar Placa, RENAVAM, Chassi, Marca/Modelo, Cor]
    C --> D[Tela 2: Informar Lotação, Combustível, Km Inicial e Unidade]
    D --> E[Confirmar Cadastro: Veículo Ativo na Frota]
    E --> F([Fim: Veículo Disponível para Escala])

    %% Fluxo 2: Alterar
    B -- 2. Listar / Alterar --> G[Consultar por Placa, Modelo ou Campus]
    G --> H[Selecionar Veículo e Clicar em Alterar]
    H --> I[Modificar Dados: Unidade, Situação, Cor, Seguro]
    I --> J[Gravar Alterações Cadastrais]
    J --> F

    %% Fluxo 3: Alterar Km
    B -- 3. Alterar Km --> K[Buscar Veículo pela Placa]
    K --> L[Visualizar Hodômetro Atual Registrado no SIPAC]
    L --> M[Digitar Novo Hodômetro em Km e Justificativa Obrigatória]
    M --> N[Confirmar Atualização de Quilometragem]
    N --> O[Gravar Registro no Histórico de Hodômetros]
    O --> F
```

---

## 5. Caminhos no Sistema
> - **Opção 1 (Cadastrar):** `SIPAC > Módulos > Transportes > Frota > Veículo > Cadastrar`  
> - **Opção 2 (Alterar):** `SIPAC > Módulos > Transportes > Frota > Veículo > Listar/Alterar`  
> - **Opção 3 (Alterar Km):** `SIPAC > Módulos > Transportes > Frota > Veículo > Alterar Km` *(ou Alterar Hodômetro)*

---

## 6. Passo a Passo Ilustrado

---

### OPÇÃO 1 — Cadastrar Novo Veículo na Frota

#### Etapa 1.1: Dados Preliminares de Identificação
Acesse `Transportes > Frota > Veículo > Cadastrar`. Na primeira tela, informe os identificadores oficiais do CRLV:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Placa** | Sim | Padrão Mercosul (ex.: `BRA2E19`) ou padrão anterior (`ABC-1234`). O sistema valida a unicidade. |
| **Código RENAVAM** | Sim | Registro Nacional de Veículos Automotores (código numérico de 11 dígitos). |
| **Número do Chassi** | Sim | Sequência alfanumérica de 17 caracteres gravada no veículo. |
| **Tipo de Propriedade** | Sim | Selecione: *Próprio*, *Locado / Terceirizado* ou *Cedido por Outro Órgão*. |
| **Marca / Modelo** | Sim | Selecione na lista pré-cadastrada (ex.: *CHEVROLET ONIX 1.0*, *FIAT DUCATO 16L*). |
| **Cor Predominante** | Sim | Selecione a cor constante no documento CRLV. |
| **Ano Fabricação / Modelo** | Sim | Informe o ano correspondente (ex.: `2024 / 2025`). |

Clique no botão **[Continuar]**.

#### Etapa 1.2: Especificações Técnicas e Lotação Institucional
Na segunda tela, complete as características operacionais:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Gênero do Veículo** | Sim | Categoria de aplicação: *Passeio*, *SUV*, *Van*, *Micro-ônibus*, *Ônibus*, *Caminhonete*. |
| **Espécie / Tipo** | Sim | *Passageiro*, *Carga* ou *Misto*. |
| **Capacidade de Passageiros** | Sim | Lotação máxima permitida (incluindo o motorista). |
| **Tipo de Combustível** | Sim | *Flex (Álcool/Gasolina)*, *Diesel*, *Gasolina* ou *Elétrico/Híbrido*. |
| **Hodômetro Inicial (Km)** | Sim | Quilometragem real marcada no painel no momento do ingresso na frota do IFAL. |
| **Unidade de Alocação** | Sim | Campus ou Diretoria detentora da carga e uso do veículo. |
| **Situação** | Sim | Selecione *Ativo*. |
| **Observações** | Não | Número da apólice de seguro institucional, contrato de locação ou convênio. |

Clique em **[Cadastrar Veículo]**. O sistema exibirá: *"Veículo cadastrado com sucesso!"*.

---

### OPÇÃO 2 — Listar e Alterar Dados do Veículo

Utilize esta opção para remanejar o veículo para outro campus, alterar a situação para manutenção/inativo ou atualizar dados cadastrais.

1. Acesse `Transportes > Frota > Veículo > Listar/Alterar`.
2. **Filtros de Busca:**
   - Digite a **Placa**, selecione o **Modelo**, a **Unidade de Alocação** ou a **Situação** (*Ativo*, *Em Manutenção*, *Inativo*).
   - Clique em **[Buscar]**.
3. Na lista de veículos encontrados, localize o registro desejado e clique no ícone **Alterar** (lápis com folha).
4. **Campos Editáveis na Alteração:**
   - **Unidade de Alocação:** Altere para transferir o veículo para outro Campus do IFAL;
   - **Cor Predominante:** Atualize caso o veículo tenha passado por repintura oficial;
   - **Situação:** Modifique para *Em Manutenção* (bloqueia temporariamente para novas reservas) ou *Inativo / Devolvido* (ao término de contrato de locação);
   - **Observações / Seguro:** Atualize a vigência da apólice de seguro contra sinistros e terceiros.
5. Clique em **[Atualizar / Gravar]** para salvar as modificações.

> [!WARNING]
> Nunca altere o número da placa ou chassi de um veículo existente se ele já possuir histórico de viagens registradas. Caso tenha havido erro de digitação na inclusão inicial sem viagens vinculadas, retifique antes de autorizar qualquer deslocamento.

---

### OPÇÃO 3 — Alterar Km (Hodômetro / Odômetro)

Esta operação é específica para **correção, ajuste ou retificação auditada do hodômetro** do veículo, sem necessidade de simular uma saída ou retorno de viagem.

#### Casos de Uso Típicos:
- **Substituição física do painel de instrumentos / velocímetro** por quebra técnica ou recall;
- **Erro de digitação** cometido pelo operador ou portaria no registro de saída/retorno anterior;
- **Acerto de odômetro** após manutenção corretiva em concessionária onde o veículo rodou em teste.

#### Passo a Passo:
1. Acesse `Transportes > Frota > Veículo > Alterar Km` *(ou Alterar Hodômetro)*.
2. No campo **Placa**, digite a placa do automóvel e clique em **[Buscar]**.
3. O sistema carregará a tela com as informações atuais:
   - **Placa / Modelo:** Identificação do veículo;
   - **Hodômetro Atual no SIPAC:** Quilometragem gravada atualmente (ex.: `15.420 Km`);
   - **Data da Última Atualização:** Momento em que o último retorno foi registrado.
4. Preencha os campos de retificação:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Novo Hodômetro (Km)** | Sim | Digite a quilometragem física real observada no painel do automóvel. |
| **Data da Leitura** | Sim | Data em que a quilometragem física foi aferida (`DD/MM/AAAA`). |
| **Motivo da Alteração** | Sim | Justificativa técnica circunstanciada (mínimo de 15 caracteres). |
| **Documento Comprobatório (Opcional)** | Não | Número da OS de oficina ou processo SIPAC que autorizou a troca do velocímetro. |

5. Clique no botão **[Confirmar Alteração de Km]**.
6. Uma caixa de diálogo de segurança será exibida:  
   *"Confirma a alteração do hodômetro do veículo [PLACA] de [Km Anterior] para [Novo Km]? Esta ação será gravada no log de auditoria."*
7. Clique em **[OK / Confirmar]**.
8. O SIPAC atualiza imediatamente o campo `odometro_atual` do veículo e gera uma entrada no histórico de alterações de hodômetro.

> [!CAUTION]
> A alteração manual de hodômetro é monitorada pela auditoria interna e pelos órgãos de controle (CGU/TCU). Nunca altere a quilometragem para encobrir deslocamentos não autorizados.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: O sistema bloqueia se o novo hodômetro for MENOR do que o hodômetro atual?**  
> **R:** Na tela de **Alterar Km**, se o hodômetro novo for menor (por exemplo, quando um painel novo é instalado marcando `0 Km`), o SIPAC exibirá um aviso de confirmação especial exigindo justificativa expressa de troca de velocímetro para autorizar o lançamento.

> [!TIP]
> **P: O que fazer se um veículo locado for devolvido à locadora?**  
> **R:** Acesse `Frota > Veículo > Listar/Alterar`, localize o veículo e altere a **Situação** para *Inativo / Devolvido à Locadora*. O veículo deixará de aparecer para novas reservas, mas todo o histórico de viagens e multas permanecerá preservado para prestação de contas.

> [!WARNING]
> **P: Quem tem permissão para alterar o hodômetro no SIPAC?**  
> **R:** Apenas servidores designados com o perfil de **Gestor de Transportes** ou **Administrador da Frota**. Fiscais de portaria e requisitantes não possuem acesso a esta funcionalidade.

---

## 8. Legislação & Normativas Vinculadas
- **Instrução Normativa SLTI/MP nº 03/2008:** Dispõe sobre a classificação, utilização, controle e administração de veículos oficiais no âmbito da Administração Pública Federal.
- **Decreto nº 9.287/2018:** Utilização e conservação de veículos oficiais do Poder Executivo Federal.
- **Normas de Controle Interno do IFAL:** Rastreabilidade e conferência periódica de odômetro e consumo médio da frota.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Central do Veículo:** `transporte.veiculo` (`id_veiculo`, `placa`, `renavam`, `chassi`, `odometro_atual`, `id_unidade_alocada`, `ativo`).
- **Histórico de Hodômetros:** `transporte.historico_odometro` (`id_historico`, `id_veiculo`, `odometro_anterior`, `odometro_novo`, `data_alteracao`, `id_usuario`, `motivo`).
- **Tabelas de Apoio:** `transporte.modelo_veiculo`, `transporte.marca_veiculo`, `transporte.cor_veiculo`, `transporte.genero_veiculo`.
- Detalhamento relacional: [TUT-TRA-01-modelo-dados-relacionamentos.md](file:///c:/IFAL/Reitoria/SIPAC/Banco/TUT-TRA-01-modelo-dados-relacionamentos.md).

