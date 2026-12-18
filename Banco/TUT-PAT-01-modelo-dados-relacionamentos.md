# Modelo de Dados & Relacionamentos — TUT-PAT-01 (Tombamento Manual de Bens)

Este documento estabelece o mapeamento formal de engenharia reversa entre os campos de tela do tutorial [TUT-PAT-01](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-01-tombamento-manual.md) e o modelo relacional do módulo de patrimônio do SIPAC, extraído a partir do diagrama [diagrama - patrimonio.png](file:///c:/IFAL/Reitoria/SIPAC/Banco/diagrama%20-%20patrimonio.png).

---

## 1. Visão Geral da Arquitetura de Dados
No ato do **Tombamento Manual (Outros Tipos de Entrada)**, o SIPAC realiza uma transação atômica que popula a entidade central `bem` e estabelece vínculos com tabelas de domínio, classificação de entrada e responsabilização de carga.

```mermaid
erDiagram
    TIPO_ENTRADA_BEM ||--o{ BEM : "classifica a origem (1:N)"
    TIPO_DOCUMENTO_TOMBAMENTO ||--o{ BEM : "tipo de processo (1:N)"
    DOADOR ||--o{ BEM : "origem da doacao/cessao (1:N)"
    TERMO_RESPONSABILIDADE ||--o{ BEM : "vincula a carga inicial (1:N)"
    LOCAL_BEM ||--o{ BEM : "localizacao fisica (1:N)"
    BEM ||--o{ MOVIMENTACAO_BEM : "registra primeiro historico (1:N)"

    BEM {
        bigint id_bem PK "Identificador único do bem"
        varchar num_tombamento "Número de tombamento (10 dígitos)"
        varchar denominacao "Nome padronizado do item"
        text especificacao "Descrição detalhada técnica"
        numeric valor "Valor monetário de avaliação/entrada"
        numeric valor_atual "Valor contábil atualizado"
        date data_tombamento "Data efetiva do tombamento"
        bigint id_tipo_entrada FK "Origem: Doação, Cessão, etc."
        bigint id_termo_responsabilidade FK "Termo de responsabilidade gerado"
        bigint id_local FK "Sala / Localidade física"
        bigint id_unidade_resp_atual FK "Unidade detentora da carga"
        varchar numero_serie "Número de série de fábrica"
        bigint id_estado_conservacao FK "Novo, Bom, Ocioso, etc."
        bigint id_status_bem FK "Status patrimonial: Ativo"
        varchar identificacao_etiqueta "Código de barras da etiqueta"
    }

    TIPO_ENTRADA_BEM {
        bigint id_tipo_entrada PK "Identificador"
        varchar denominacao "Doação, Cessão, Incorporação, Permuta"
        boolean ativo "Flag de disponibilidade"
    }

    TERMO_RESPONSABILIDADE {
        bigint id_termo_responsabilidade PK "Identificador do termo"
        int numero "Número sequencial anual"
        int ano "Ano de emissão (ex: 2026)"
        bigint id_unidade_responsavel "Unidade da chefia detentora"
        date data_cadastro "Data de criação"
        bigint id_servidor_responsavel "Chefia imediata responsável"
        bigint id_tipo_tombamento "Tipo de emissão"
    }

    LOCAL_BEM {
        bigint id_local PK "Identificador da localidade"
        varchar codigo "Código da sala/bloco"
        varchar denominacao "Nome da sala (ex: Laboratório 102)"
        bigint id_unidade "Unidade à qual pertence a sala"
    }

    DOADOR {
        bigint id_doador PK "Identificador do doador"
        varchar nome "Razão Social ou Nome Físico"
        varchar cpf_cnpj "Documento do doador"
        varchar email "Contato"
    }
```

---

## 2. Dicionário das Tabelas Principais do TUT-PAT-01

### 2.1 Tabela Central: `bem`
É a entidade mestra do patrimônio móvel. Cada registro representa um bem permanente individualizado com plaqueta.

| Coluna | Tipo | Restrição | Descrição / Papel no Tutorial |
| :--- | :---: | :---: | :--- |
| `id_bem` | `BIGINT` | **PK** | Chave primária gerada por sequência sistêmica. |
| `num_tombamento` | `VARCHAR(20)` | **UNIQUE / NOT NULL** | Número da plaqueta (sequencial de 10 dígitos, ex.: `0000085412`). |
| `denominacao` | `VARCHAR` | **NOT NULL** | Denominação do item no Catálogo (Passo 2 do TUT-PAT-01). |
| `especificacao` | `TEXT` | Opcional | Descrição técnica complementar e características do bem. |
| `valor` | `NUMERIC(15,2)` | **NOT NULL** | Valor de avaliação contábil do item (alimenta o RMB). |
| `valor_atual` | `NUMERIC(15,2)` | **NOT NULL** | Valor contábil líquido inicial (igual ao valor original na entrada). |
| `data_tombamento` | `DATE` | **NOT NULL** | Data em que a operação foi homologada no SIPAC. |
| `data_cadastro` | `TIMESTAMP` | **NOT NULL** | Data e hora exata do registro no banco para auditoria. |
| `id_tipo_entrada` | `BIGINT` | **FK (`tipo_entrada_bem`)** | Vincula a modalidade selecionada no Passo 1 (*Doação, Cessão, etc.*). |
| `id_termo_responsabilidade`| `BIGINT` | **FK (`termo_responsabilidade`)** | Termo oficial gerado e atribuído à chefia no Passo 3. |
| `id_unidade_resp_atual` | `BIGINT` | **FK (`comum.unidade`)** | Setor que detém a responsabilidade jurídica sobre o bem. |
| `id_local` | `BIGINT` | **FK (`local_bem`)** | Sala/Laboratório onde o bem ficará fisicamente alocado. |
| `numero_serie` | `VARCHAR` | Opcional | Número de série de fábrica informado no formulário. |
| `identificacao_etiqueta` | `VARCHAR` | Opcional | Código impresso na etiqueta térmica de código de barras. |
| `id_estado_conservacao` | `BIGINT` | **FK** | Classificação física: *Novo*, *Bom*, *Ocioso*, etc. |
| `id_status_bem` | `BIGINT` | **FK** | Status patrimonial ativo inicial (ex.: `1 - Ativo / Em Uso`). |

---

### 2.2 Tabela: `tipo_entrada_bem`
Tabela de domínio que parametriza as regras de entrada permitidas no sistema.

| Coluna | Tipo | Restrição | Valores Possíveis no TUT-PAT-01 |
| :--- | :---: | :---: | :--- |
| `id_tipo_entrada` | `BIGINT` | **PK** | Identificador da modalidade. |
| `denominacao` | `VARCHAR` | **NOT NULL** | *Doação*, *Cessão*, *Incorporação*, *Permuta*, *Restituição*. |
| `ativo` | `BOOLEAN` | **NOT NULL** | `true` para modalidades habilitadas na tela. |

---

### 2.3 Tabela: `termo_responsabilidade`
Formaliza a custódia da carga patrimonial na unidade recebedora.

| Coluna | Tipo | Restrição | Descrição / Papel no Tutorial |
| :--- | :---: | :---: | :--- |
| `id_termo_responsabilidade`| `BIGINT` | **PK** | Chave primária do termo. |
| `numero` | `INTEGER` | **NOT NULL** | Sequencial numérico do termo no ano corrente. |
| `ano` | `INTEGER` | **NOT NULL** | Exercício fiscal do termo (ex.: `2026`). |
| `id_unidade_responsavel` | `BIGINT` | **FK** | Setor do IFAL que recebeu os bens tombados. |
| `id_servidor_responsavel` | `BIGINT` | **FK** | Matrícula/ID do servidor ativo titular da chefia. |
| `data_cadastro` | `TIMESTAMP` | **NOT NULL** | Data/hora de gravação da minuta do termo. |

---

### 2.4 Tabela: `local_bem`
Define a granularidade física da instalação do bem (sala, laboratório, bloco).

| Coluna | Tipo | Restrição | Descrição / Papel no Tutorial |
| :--- | :---: | :---: | :--- |
| `id_local` | `BIGINT` | **PK** | Identificador da localidade. |
| `codigo` | `VARCHAR` | Opcional | Código identificador (ex.: `SL-102`). |
| `denominacao` | `VARCHAR` | **NOT NULL** | Nome da placa da sala (ex.: *Laboratório de TIC*). |
| `id_unidade` | `BIGINT` | **FK** | Unidade organizacional detentora daquele espaço físico. |

---

## 3. Matriz De-Para: Telas do TUT-PAT-01 ➔ Colunas do Banco de Dados

Esta matriz cruza os campos que o usuário vê e preenche na tela do tutorial com os respectivos campos do banco:

| Etapa do Tutorial | Campo Visual na Tela | Tabela de Destino | Coluna no Banco de Dados | Tipo de Dado |
| :--- | :--- | :--- | :--- | :--- |
| **Passo 1 (Informações da Entrada)** | **Tipo de Entrada** | `patrimonio.bem` / `tipo_entrada_bem` | `id_tipo_entrada` | `BIGINT (FK)` |
| | **Processo Administrativo** | `patrimonio.bem` | `ano_doc_discarv` / `processo` | `VARCHAR` |
| | **Fornecedor / Doador** | `patrimonio.bem` / `doador` | `id_fornecedor` / `id_doador` | `BIGINT (FK)` |
| | **Data da Entrada** | `patrimonio.bem` | `data_tombamento` | `DATE` |
| | **Valor Total da Entrada** | `patrimonio.bem` | `valor` | `NUMERIC(15,2)` |
| **Passo 2 (Dados do Bem)** | **Grupo de Material** | `patrimonio.bem` | `id_material` / grupo CATMAT | `BIGINT (FK)` |
| | **Denominação do Bem** | `patrimonio.bem` | `denominacao` | `VARCHAR` |
| | **Estado de Conservação** | `patrimonio.bem` | `id_estado_conservacao` | `BIGINT (FK)` |
| | **Número de Série** | `patrimonio.bem` | `numero_serie` | `VARCHAR` |
| | **Valor Unitário** | `patrimonio.bem` | `valor` e `valor_atual` | `NUMERIC(15,2)` |
| **Passo 3 (Termo & Confirmação)** | **Unidade de Alocação** | `patrimonio.termo_responsabilidade` | `id_unidade_responsavel` | `BIGINT (FK)` |
| | **Localidade (Sala)** | `patrimonio.bem` | `id_local` | `BIGINT (FK)` |
| | **Servidor Responsável** | `patrimonio.termo_responsabilidade` | `id_servidor_responsavel` | `BIGINT (FK)` |
| | **Número do Tombo Gerado** | `patrimonio.bem` | `num_tombamento` | `VARCHAR(20)` |

---

## 4. Regras de Integridade Referencial no Tombamento Manual
1. **Unicidade do Tombamento:** A coluna `num_tombamento` possui constraint de índice único (`UNIQUE`). O sistema impede duplicidade de placas no banco.
2. **Obrigatoriedade de Termo:** Todo registro criado em `bem` durante o tombamento manual exige a criação prévia ou concomitante de um registro em `termo_responsabilidade` (`NOT NULL` na relação da carga).
3. **Registro Automático de Histórico:** A confirmação do tombamento dispara a criação de um registro na tabela `movimentacao_bem` com `id_tipo_movimentacao` correspondente a "Tombamento Inicial", garantindo a rastreabilidade perpétua daquele bem.

