# Almoxarifado — Requisição de Material de Consumo

## 1. Identificação da Rotina
- **Código:** `TUT-ALM-01`
- **Módulo SIPAC:** Portal Administrativo / Almoxarifado
- **Perfil Exigido:** Requisitor de Material / Servidor da Unidade Requisitante
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os servidores lotados nos setores e campi do IFAL sobre o procedimento de elaboração e envio de **Requisição de Material de Consumo** diretamente ao Almoxarifado Central ou Setorial, permitindo solicitar itens em estoque para manutenção das atividades administrativas, acadêmicas e operacionais.

---

## 3. Pré-requisitos
1. Servidor com acesso ao Portal Administrativo do SIPAC.
2. Unidade de aplicação dos materiais devidamente cadastrada no organograma institucional.
3. Existência dos itens solicitados no catálogo oficial e vinculados ao almoxarifado de atendimento da sua unidade.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Portal Administrativo]) --> B[Acessar Requisições > Material > Almoxarifado > Cadastrar Requisição]
    B --> C[Definir Unidade Requisitante e Almoxarifado de Destino]
    C --> D[Pesquisar Itens de Consumo em Estoque]
    D --> E[Informar Quantidade Solicitada do Item]
    E --> F[Inserir Item na Cesta da Requisição]
    F --> G{Adicionar mais materiais?}
    G -- Sim --> D
    G -- Não --> H[Informar Justificativa de Uso dos Materiais]
    H --> I[Revisar Quantidades e Destino]
    I --> J[Gravar / Enviar Requisição ao Almoxarifado]
    J --> K([Fim: Requisição Enviada para Atendimento])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Portal Administrativo** > **Requisições** > **Material** > **Almoxarifado** > **Cadastrar Requisição**  
> *(Ou via módulo)*: **SIPAC** > **Módulos** > **Almoxarifado** > **Requisições** > **Cadastrar Requisição**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Identificação da Unidade e Seleção do Almoxarifado
1. Acesse o caminho indicado no menu.
2. Na tela de abertura:
   - **Unidade Requisitante:** O sistema traz pré-selecionada a sua unidade de lotação (caso tenha autorização para mais de um setor, escolha o destino correto).
   - **Almoxarifado Atendente:** Selecione o almoxarifado que atende ao seu campus (ex.: *Almoxarifado Central Reitoria* ou *Almoxarifado Campus Maceió*).
3. Clique em **[Continuar]**.

---

### Passo 2 — Pesquisa e Inclusão dos Materiais na Cesta
A tela **Seleção de Materiais** exibirá o catálogo de itens de consumo disponíveis para atendimento:

1. **Buscar Material:** Digite o nome do item (ex.: *Grampo para Grampeador*, *Pilha Alcalina AA*, *Papel Toalha*) ou o código do material.
2. O sistema exibirá a tabela com os resultados:
   - Código e Denominação;
   - Unidade de Medida (Caixa, Pacote, Unidade);
   - Saldo Disponível em Estoque no Almoxarifado.
3. No campo **Quantidade**, digite a quantidade que seu setor necessita.
4. Clique no botão **[Incluir Item]** (ícone verde de adição).
5. O item será transferido para a tabela **Materiais Adicionados**.
6. Repita para todos os itens necessários para o suprimento do setor.

> [!TIP]
> O SIPAC informa o saldo físico disponível em estoque. Caso a quantidade solicitada seja superior ao estoque disponível, o sistema alertará o requisitor e limitará o pedido ao quantitativo em prateleira.

---

### Passo 3 — Justificativa e Finalização
1. No campo **Justificativa**, descreva a destinação dos materiais solicitados (ex.: *Suprimento de material de expediente para as rotinas administrativas do primeiro semestre da Coordenação de Registro Escolar*).
2. Se necessário, informe o **Local Exato de Entrega** no campus (Bloco e Sala).
3. Clique no botão **[Gravar / Enviar]**.
4. O sistema gerará o número de protocolo oficial da requisição (ex.: `REQ-ALM-2026/0129`).
5. A requisição assumirá o status **ENVIADA**, entrando na fila de separação do almoxarifado.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: Posso alterar ou cancelar a requisição após o envio?**  
> **R:** Enquanto a requisição estiver com status *ENVIADA* (antes de iniciar o atendimento pelo almoxarife), você pode cancelá-la em `Portal Administrativo > Requisições > Minhas Requisições > Cancelar`. Após o início da separação (status *EM ATENDIMENTO*), o cancelamento só pode ser feito pelo gestor do almoxarifado.

> [!WARNING]
> **P: Por que determinado item que sempre existiu não aparece na busca?**  
> **R:** O item pode estar com estoque zerado no almoxarifado ou em processo de reposição/licitação. Nesse caso, entre em contato com a equipe de compras para verificar a previsão de nova compra pública.

---

## 8. Legislação & Normativas Vinculadas
- **Instrução Normativa SEDAP nº 205/1988:** Racionalização e consumo consciente de materiais de uso corrente na Administração Pública.
- **Regulamento Interno de Almoxarifado e Suprimentos do IFAL.**

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
- **Tabela Central da Requisição:** `almoxarifado.requisicao_material`
- **Tabela de Itens:** `almoxarifado.item_requisicao`
- **Tabelas de Apoio:** `almoxarifado.almoxarifado`, `almoxarifado.estoque`, `catalogo.material`.

