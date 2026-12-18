# Registro de Preços — Adesão a Ata de Registro de Preços ("Carona")

## 1. Identificação da Rotina
- **Código:** `TUT-ARP-01`
- **Módulo SIPAC:** Registro de Preço
- **Menu de Acesso:** `SIPAC → Módulos → Registro de Preços → Adesão à Ata → Cadastrar Solicitação de Adesão (Carona)`
- **Perfil Exigido:** Gestor de Atas / Equipe de Compras / Ordenador de Despesas
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os gestores de compras e coordenadores de planejamento do Instituto Federal de Alagoas (IFAL) no processo de solicitação e cadastramento de **Adesão a Ata de Registro de Preços gerenciada por outro órgão da Administração Pública Federal (Órgão Não Participante / "Carona")**, em estrita observância ao art. 86 da Lei nº 14.133/2021 e ao Decreto nº 11.462/2023.

> [!IMPORTANT]
> A adesão ("carona") exige prévia e comprovada vantagem econômica e vantajosidade em relação a uma nova licitação, além de expressa anuência formal do órgão gerenciador e do fornecedor beneficiário da ata, respeitados os limites legais de 50% por órgão não participante e 2x o quantitativo total registrado.

---

## 3. Pré-requisitos
1. Processo administrativo autuado no Protocolo (`TUT-PRO-01`) contendo o Estudo Técnico Preliminar (ETP) comprovando a vantajosidade da adesão.
2. Cópia da Ata de Registro de Preços do órgão gerenciador (ex: UFRN, UFPE, Ministério da Gestão - MGI) e do edital de origem com previsão expressa da possibilidade de adesão por órgãos não participantes.
3. Ofício formal de concordância do órgão gerenciador e declaração expressa de anuência do fornecedor contratado.
4. Saldo orçamentário suficiente na unidade demandante (`TUT-ORC-01`).

---

## 4. Diagrama de Fluxo Operacional (Mermaid)
```mermaid
flowchart TD
    A([Início: Demanda por Adesão / Carona]) --> B[Acessar: Registro de Preços > Adesão à Ata > Cadastrar]
    B --> C[Informar Órgão Gerenciador, Número da Ata e Vigência]
    C --> D[Selecionar Itens Pretendidos e Conectar aos Materiais do Catálogo IFAL]
    D --> E[Lançar Quantitativos Respeitando o Limite Legal de 50%]
    E --> F[Anexar Anuência do Órgão Gerenciador e do Fornecedor]
    F --> G[Anexar Pesquisa Mercadológica de Vantajosidade]
    G --> H[Confirmar Cadastro e Gerar Processo de Adesão no SIPAC]
    H --> I([Fim: Ata Disponível para Empenho e Emissão de Contrato])
```

---

## 5. Caminhos no Sistema
- **Cadastrar Adesão:** `SIPAC → Módulos → Registro de Preços → Adesão à Ata → Cadastrar Solicitação de Adesão`
- **Consultar Adesões:** `SIPAC → Módulos → Registro de Preços → Adesão à Ata → Listar / Consultar Adesões`
- **Autorização do Ordenador:** `SIPAC → Módulos → Registro de Preços → Adesão à Ata → Autorizar Solicitação de Adesão`

---

## 6. Passo a Passo Detalhado

### Passo 1: Identificação do Órgão Gerenciador e da Ata
1. Acesse o menu de cadastramento de adesão à ata.
2. Preencha os dados do certame de origem:
   - **Órgão Gerenciador:** Digite a UASG ou razão social (ex: `UASG 153166 - UNIVERSIDADE FEDERAL DO RIO GRANDE DO NORTE - UFRN`).
   - **Número da Ata de Registro de Preços:** Ex: `ATA SRP Nº 42/2026`.
   - **Número do Pregão de Origem:** Ex: `PREGÃO ELETRÔNICO Nº 90022/2026`.
   - **Vigência da Ata:** Data final de validade (máximo 1 ano prorrogável nos termos da Lei 14.133/2021).
   - **Fornecedor Registrado:** Razão Social e CNPJ da empresa vencedora.

### Passo 2: Seleção de Itens e Vínculo ao Catálogo
1. Para cada item da ata externa que o IFAL deseja adquirir:
   - Digite a **Descrição do Item na Ata de Origem**;
   - Vincule ao **Item Correspondente no Catálogo do IFAL (CATMAT/CATSER)**;
   - Informe o **Preço Unitário Registrado na Ata** (ex: `R$ 215,00`);
   - Informe a **Quantidade Total Registrada na Ata de Origem** (ex: `1.000 unidades`);
   - Informe a **Quantidade Pretendida pelo IFAL** (o sistema valida se não ultrapassa 50% do total registrado, ou seja, máximo 500 unidades).
2. Clique em **Adicionar Item de Adesão**.

### Passo 3: Instrução Documental e Confirmação
1. Anexe os documentos probatórios obrigatórios:
   - Termo de Anuência Formal do Órgão Gerenciador (PDF assinado);
   - Carta de Anuência do Fornecedor confirmando que tem capacidade de fornecer sem prejuízo ao órgão gerenciador;
   - Mapa comparativo de preços provando que o preço da ata é vantajoso frente aos preços de mercado.
2. Clique em **Gravar e Submeter à Autorização Superior**.
3. O Ordenador de Despesas autoriza a adesão no sistema, liberando a ata para emissão dos empenhos imediatos (`TUT-ARP-02`).

---

## 7. Modelagem e Estrutura de Banco de Dados

### Tabelas Principais do PostgreSQL (Esquema `registro_preco`)
```mermaid
erDiagram
    ADESAO_ATA ||--|{ ITEM_ADESAO_ATA : "contem"
    ADESAO_ATA }|--|| FORNECEDOR : "beneficia"
    ITEM_ADESAO_ATA }|--|| MATERIAL_CATALOGO : "vincula"

    ADESAO_ATA {
        int id_adesao PK
        varchar numero_processo_adesao UK "23041.019482/2026-88"
        varchar uasg_gerenciador "153166"
        varchar orgao_gerenciador "UFRN"
        varchar numero_ata_origem "ATA 42/2026"
        date data_fim_vigencia
        int id_fornecedor FK
        numeric valor_total_adesao "107500.00"
        int status_adesao "1-Cadastrada, 2-Autorizada, 3-Concluida"
    }

    ITEM_ADESAO_ATA {
        int id_item_adesao PK
        int id_adesao FK
        int id_material FK
        numeric quantidade_autorizada "500.00"
        numeric saldo_remanescente "500.00"
        numeric valor_unitario "215.00"
    }
```

---

## 8. Resolução Rápida de Erros e Dúvidas Frequentes (FAQ)

> [!NOTE]
> **P: O sistema bloqueou a quantidade solicitada informando 'Limite Legal de 50% Ultrapassado'. Por que?**  
> **R:** Conforme o art. 86, § 4º da Lei nº 14.133/2021, as aquisições ou contratações adicionais por órgãos não participantes não podem exceder, por órgão ou entidade, a 50% dos quantitativos dos itens do instrumento convocatório e registrados na ata. O sistema impede tecnicamente lançamentos superiores a esse teto legal.

> [!NOTE]
> **P: A ata do órgão gerenciador venceu após o pedido de adesão ter sido autorizado. Posso ainda empenhar?**  
> **R:** Desde que o empenho ou o contrato administrativo tenha sido formalizado dentro do prazo de vigência da ata, a entrega do material e o pagamento podem ocorrer após o término da vigência da ata de registro de preços.

