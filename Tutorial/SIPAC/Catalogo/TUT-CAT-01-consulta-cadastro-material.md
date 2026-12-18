# Catálogo de Materiais — Consulta e Solicitação de Cadastro de Material (CATMAT)

## 1. Identificação da Rotina
- **Código:** `TUT-CAT-01`
- **Módulo SIPAC:** Catálogo de Materiais
- **Perfil Exigido:** Requisitor de Material / Gestor do Catálogo (Administrador do Catálogo)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores do IFAL na pesquisa e consulta de materiais permanentes e de consumo no Catálogo Geral do SIPAC (alinhado ao CATMAT/SIASG do Governo Federal) e, caso o item desejado não exista ou exija especificações técnicas novas, instruir a abertura formal de **Solicitação de Cadastro de Material** para validação e homologação pelo gestor do catálogo.

> [!NOTE]
> O Catálogo de Materiais é a espinha dorsal de todo o SIPAC: nenhuma compra, licitação, requisição de almoxarifado ou tombamento de patrimônio pode ocorrer sem que o material esteja previamente cadastrado e ativo no catálogo institucional.

---

## 3. Pré-requisitos
1. Acesso com login institucional ao SIPAC.
2. Descrição técnica precisa do item (denominação genérica, características físico-químicas ou construtivas, unidade de fornecimento e elemento de despesa / grupo contábil).
3. Verificação prévia para evitar duplicidade de itens sinônimos.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Consulta no Catálogo]) --> B[Acessar Catálogo de Materiais > Material > Consultar]
    B --> C[Buscar por Palavra-Chave, Grupo ou Código CATMAT]
    C --> D{O material desejado foi encontrado?}
    D -- Sim: Cadastrado e Ativo --> E[Copiar Código do Material para Uso em Requisição/Compra]
    E --> F([Fim: Item Pronto para Utilização])
    D -- Não: Inexistente ou Inadequado --> G[Acessar Solicitação de Cadastro de Material > Solicitar]
    G --> H[Preencher Tipo: Consumo ou Permanente]
    H --> I[Definir Grupo / Subgrupo Contábil]
    I --> J[Informar Descrição Detalhada e Justificativa de Uso]
    J --> K[Enviar para Análise do Gestor do Catálogo]
    K --> L{Análise Técnica do Gestor}
    L -- Aprovada --> M[Material Homologado e Código Gerado no SIPAC]
    M --> F
    L -- Retornada/Negada --> N[Ajustar Especificação ou Usar Item Indicado]
```

---

## 5. Caminho no Sistema
> **Consulta:** **SIPAC** > **Módulos** > **Catálogo de Materiais** > **Material** > **Consultar**  
> **Solicitação de Cadastro:** **SIPAC** > **Portal Administrativo** > **Requisições** > **Material** > **Solicitação de Cadastro de Material**  
> *(Ou via módulo)*: **SIPAC** > **Módulos** > **Catálogo de Materiais** > **Solicitação de Cadastro de Material** > **Cadastrar**

---

## 6. Passo a Passo Ilustrado

### Etapa 1 — Consulta no Catálogo Geral de Materiais
Antes de solicitar um novo cadastro, verifique se o item já existe com sinônimos:

1. Acesse `Catálogo de Materiais > Material > Consultar`.
2. No campo **Descrição**, digite parte do nome do produto (utilize termos genéricos, ex.: *Papel Sulfite A4*, *Caneta Esferográfica*, *Notebook*).
3. Selecione o **Tipo de Material**:
   - *Material de Consumo:* Itens descartáveis, perecíveis ou com vida útil curta (alimenta o Almoxarifado).
   - *Material Permanente:* Bens com durabilidade superior a 2 anos (alimenta o Patrimônio).
4. Clique em **[Buscar]**.
5. Se o item estiver listado e atender à sua demanda, anote o **Código do Material**.

---

### Etapa 2 — Solicitação de Inclusão de Novo Material
Se a busca não retornar itens adequados, abra a solicitação:

1. Acesse `Portal Administrativo > Requisições > Material > Solicitação de Cadastro de Material`.
2. A tela **Dados do Material** será carregada:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Tipo de Material** | Sim | *Consumo* ou *Permanente*. |
| **Grupo de Material** | Sim | Conta contábil padrão (ex.: *30.16 - Material de Expediente*, *52.35 - Equipamentos de TIC*). |
| **Subgrupo de Material** | Não | Detalhamento da categoria contábil. |
| **Denominação Proposta** | Sim | Nome claro e objetivo do material (sem marcas comerciais, salvo exceções justificadas). |
| **Unidade de Fornecimento** | Sim | Unidade de medida: *Caixa*, *Pacote*, *Unidade*, *Frasco*, *Resma*, *Quilograma*. |
| **Especificação Técnica Detalhada** | Sim | Descreva minuciosamente peso, dimensões, voltagem, normas ABNT/INMETRO e características obrigatórias. |
| **Código CATMAT / SIASG (se houver)** | Não | Código oficial da tabela do Governo Federal se localizado no Comprasnet. |
| **Justificativa da Solicitação** | Sim | Motivo da necessidade institucional e destinação de uso no campus. |

3. Clique no botão **[Cadastrar Solicitação]**.
4. O SIPAC gerará o número do protocolo de solicitação e enviará para a fila de triagem da equipe técnica do Catálogo.

---

### Etapa 3 — Homologação e Autorização Técnica (Gestor do Catálogo)
O administrador do catálogo:
1. Analisa a especificação para evitar direcionamento de marca (conforme Lei nº 14.133/2021).
2. Valida o alinhamento com a tabela CATMAT federal.
3. Se deferido, o material é inserido na base com status **ATIVO**, ficando imediatamente visível para requisições de compras e almoxarifado em todo o IFAL.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!WARNING]
> **P: Posso colocar o nome de uma marca específica na denominação do material?**  
> **R:** Conforme a legislação federal de licitações, é terminantemente proibido indicar marcas na especificação padrão, salvo se houver padronização formal prévia aprovada pelo Conselho Superior ou laudo técnico de incompatibilidade devidamente fundamentado.

> [!NOTE]
> **P: O que fazer se meu pedido de cadastro for devolvido com pendência de especificação?**  
> **R:** Acesse `Portal Administrativo > Requisições > Material > Acompanhar Minhas Solicitações`, abra a solicitação, leia o despacho técnico do gestor, complemente os detalhes técnicos exigidos e clique em **[Reenviar para Análise]**.

---

## 8. Legislação & Normativas Vinculadas
- **Lei nº 14.133/2021 (Lei de Licitações e Contratos):** Princípio da padronização e regras de especificação de objetos.
- **Catálogo Unificado de Materiais do Governo Federal (CATMAT/SIASG - Ministério da Gestão e da Inovação em Serviços Públicos).**

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Mestra:** `catalogo.material`
- **Tabelas de Categorização:** `catalogo.grupo_material`, `catalogo.subgrupo_material`, `catalogo.unidade_medida`.
- **Tabela de Requisições:** `catalogo.solicitacao_cadastro_material`.

