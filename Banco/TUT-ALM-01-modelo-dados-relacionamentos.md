# Modelo de Dados & Relacionamentos — Almoxarifado e Catálogo de Materiais (SIPAC)

Este documento estabelece o mapeamento formal de engenharia reversa entre os fluxos de Almoxarifado e Catálogo ([TUT-CAT-01](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Catalogo/TUT-CAT-01-consulta-cadastro-material.md) e [TUT-ALM-01](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Almoxarifado/TUT-ALM-01-requisicao-material.md) a [TUT-ALM-03](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Almoxarifado/TUT-ALM-03-entrada-materiais-estoque.md)) e as tabelas relacionais dos esquemas `catalogo` e `almoxarifado`, com base no diagrama [diagrama almoxarifado.png](file:///c:/IFAL/Reitoria/SIPAC/Banco/diagrama%20almoxarifado.png).

---

## 1. Visão Geral da Arquitetura Relacional

O módulo de Catálogo padroniza as especificações e grupos contábeis de materiais permanentes e de consumo. O módulo de Almoxarifado opera o fluxo de suprimentos, gerenciando as entradas por notas fiscais, o saldo físico por prateleira e as baixas decorrentes de requisições atendidas.

```mermaid
erDiagram
    GRUPO_MATERIAL ||--o{ SUBGRUPO_MATERIAL : "agrupa (1:N)"
    SUBGRUPO_MATERIAL ||--o{ MATERIAL : "classifica (1:N)"
    UNIDADE_MEDIDA ||--o{ MATERIAL : "unidade: cx, un, pct (1:N)"
    
    MATERIAL ||--o{ ESTOQUE : "posicao em deposito (1:N)"
    ALMOXARIFADO ||--o{ ESTOQUE : "armazena (1:N)"
    
    ALMOXARIFADO ||--o{ REQUISICAO_MATERIAL : "atende (1:N)"
    REQUISICAO_MATERIAL ||--o{ ITEM_REQUISICAO : "contem itens (1:N)"
    MATERIAL ||--o{ ITEM_REQUISICAO : "item pedido (1:N)"
    
    ENTRADA_MATERIAL ||--o{ ITEM_ENTRADA_MATERIAL : "itens da NF (1:N)"
    MATERIAL ||--o{ ITEM_ENTRADA_MATERIAL : "item faturado (1:N)"
    ALMOXARIFADO ||--o{ ENTRADA_MATERIAL : "recebe a carga (1:N)"
    
    ESTOQUE ||--o{ MOVIMENTO_ESTOQUE : "historico contabil e fisico (1:N)"

    MATERIAL {
        bigint id_material PK "Identificador único do material"
        int codigo "Código sequencial no catálogo"
        varchar denominacao "Nome genérico do produto"
        text especificacao "Detalhamento técnico do item"
        bigint id_subgrupo FK "Subgrupo contábil"
        bigint id_unidade_medida FK "Caixa, Frasco, Pacote, Unidade"
        varchar tipo_material "CONSUMO ou PERMANENTE"
        boolean ativo "Status de disponibilidade"
        int codigo_catmat "Código Federal SIASG/CATMAT"
    }

    ESTOQUE {
        bigint id_estoque PK "Identificador do saldo no almoxarifado"
        bigint id_almoxarifado FK "Almoxarifado depositário"
        bigint id_material FK "Material em estoque"
        numeric quantidade_atual "Saldo físico disponível em estoque"
        numeric quantidade_minima "Ponto de reposição de estoque"
        numeric valor_unitario_medio "Custo Médio Ponderado contábil"
        varchar localizacao_fisica "Prateleira / Bloco / Corredor"
    }

    REQUISICAO_MATERIAL {
        bigint id_requisicao PK "Identificador da requisição"
        int numero "Número sequencial anual"
        int ano "Ano corrente"
        bigint id_unidade_requisitante FK "Unidade que solicitou"
        bigint id_usuario_requisitante FK "Servidor solicitante"
        bigint id_almoxarifado FK "Almoxarifado responsável"
        date data_requisicao "Data de submissão"
        varchar status "ENVIADA, EM_ATENDIMENTO, ATENDIDA, NEGADA"
        text justificativa "Finalidade do uso do material"
        date data_atendimento "Data efetiva da liberação"
        bigint id_servidor_recebedor FK "Quem retirou os itens"
    }

    ITEM_REQUISICAO {
        bigint id_item PK "Identificador do item requisitado"
        bigint id_requisicao FK "Requisição pai"
        bigint id_material FK "Item do catálogo"
        numeric quantidade_solicitada "Montante pedido pelo setor"
        numeric quantidade_atendida "Montante liberado pelo almoxarife"
        numeric valor_unitario "Valor do custo médio na baixa"
        text observacao "Motivo de corte ou atendimento parcial"
    }

    ENTRADA_MATERIAL {
        bigint id_entrada PK "Identificador da entrada no estoque"
        bigint id_almoxarifado FK "Almoxarifado recebedor"
        varchar numero_nota_fiscal "Número da NF-e"
        varchar serie_nota_fiscal "Série da NF-e"
        varchar chave_acesso_nfe "Chave de 44 dígitos"
        varchar numero_empenho "Nota de Empenho vinculada"
        date data_emissao "Data do documento fiscal"
        date data_recebimento "Data do ingresso físico"
        numeric valor_total "Valor total da nota fiscal"
        bigint id_fornecedor FK "Fornecedor contratado"
    }

    MOVIMENTO_ESTOQUE {
        bigint id_movimento PK "Identificador da movimentação"
        bigint id_estoque FK "Item no almoxarifado"
        varchar tipo_movimento "ENTRADA_NF, SAIDA_REQUISICAO, AJUSTE_INVENTARIO"
        numeric quantidade "Volume movimentado (+ ou -)"
        numeric saldo_anterior "Saldo antes da operação"
        numeric saldo_posterior "Saldo após a operação"
        timestamp data_hora "Momento exato da transação"
        bigint id_usuario FK "Operador do sistema"
    }
```

---

## 2. Dicionário das Tabelas Principais do Módulo

### 2.1 Tabela `catalogo.material`
Entidade central compartilhada por todo o ecossistema SIPAC. Classifica se o item é de consumo imediato (Almoxarifado) ou permanente com plaqueta (Patrimônio).

### 2.2 Tabela `almoxarifado.estoque`
Mantém a quantidade física real em cada depósito e calcula em tempo real o **Custo Médio Ponderado Móvel**, alimentando o Relatório Mensal de Almoxarifado (RMA).

### 2.3 Tabela `almoxarifado.movimento_estoque`
Log de auditoria transacional imutável: cada baixa por requisição, entrada por nota fiscal ou ajuste de conferência física gera uma linha contábil que permite recompor o histórico do almoxarifado em qualquer data retroativa.

