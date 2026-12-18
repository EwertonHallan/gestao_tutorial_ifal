# Patrimônio Móvel — Tombamento Manual de Bens Móveis (Outros Tipos de Entrada)

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-01`
- **Módulo SIPAC:** Patrimônio Móvel
- **Perfil Exigido:** Agente de Patrimônio / Gestor Setorial de Patrimônio (Servidor Ativo ou Colaborador Externo formalmente autorizado)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar o procedimento de cadastramento e tombamento manual de bens móveis permanentes incorporados ao patrimônio oficial do Instituto Federal de Alagoas (IFAL) que não decorram de compras diretas com nota fiscal ordinária emitida via almoxarifado/compras, tais como: **doações, cessões, convênios, permutas, incorporações, fabricação própria, decisões judiciais ou restituições de bens por servidores**.

O tombamento atribui um número patrimonial único (tombo/plaqueta), associa o item a um responsável e gera o Termo de Responsabilidade com validade jurídica.

---

## 3. Pré-requisitos
1. Servidor ativo com perfil de **Gestor de Patrimônio** ou colaborador externo expressamente credenciado e autorizado pela chefia da unidade.
2. Número do Processo Administrativo autuado no Protocolo SIPAC que autoriza a incorporação ou doação do bem.
3. Dados físicos e fiscais do bem (descrição técnica, valor avaliado/contábil, estado de conservação, número de série/modelo e unidade de destino).

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Acessar Menu de Tombamento]) --> B[Informar Dados da Entrada: Tipo, Processo, Data]
    B --> C[Inserir Dados do Bem: Grupo, Denominação, Valor, Local]
    C --> D{Inserir mais bens?}
    D -- Sim --> C
    D -- Não --> E[Definir Descritores do Bem se houver]
    E --> F[Vincular Unidade e Responsável]
    F --> G[Revisar Dados e Inserir Observações]
    G --> H[Confirmar Tombamento]
    H --> I[Emitir Termo de Responsabilidade]
    I --> J[Imprimir Etiquetas Patrimoniais]
    J --> K([Fim: Afixar Etiqueta no Bem])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Tombar Bens** > **Outros Tipos de Entrada**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Identificação das Informações da Entrada
Acesse o caminho no menu. Na tela **Informações da Entrada**, preencha os dados de origem do bem:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Tipo de Entrada** | Sim | Selecione a modalidade: *Doação*, *Cessão*, *Incorporação*, *Avaliação*, *Devolução* ou *Restituição*. |
| **Processo** | Sim | Digite o número do processo formal no SIPAC que autorizou a entrada (ex.: `23041.XXXXXX/2026-XX`). |
| **Fornecedor / Doador** | Sim | Digite o CPF/CNPJ ou Razão Social do doador ou órgão cedente e selecione na lista suspensa. |
| **Data da Entrada** | Sim | Data física de recebimento do bem na instituição (padrão `DD/MM/AAAA`). |
| **Valor Total da Entrada** | Sim | Valor monetário de avaliação ou constante no termo de doação/cessão. |
| **Observações da Entrada** | Não | Detalhes adicionais, número de contrato, projeto de pesquisa ou convênio associado. |

Após o preenchimento, clique no botão **[Continuar]**.

---

### Passo 2 — Cadastro dos Dados do Bem e Inserção na Lista
Na página seguinte, insira as características técnicas de cada item a ser tombado:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Grupo de Material** | Sim | Selecione a classificação contábil (ex.: *Aparelhos de Medição*, *Mobiliário em Geral*, *Equipamentos de Informática*). |
| **Denominação do Bem** | Sim | Descrição do item conforme catálogo oficial (CATMAT). |
| **Estado de Conservação** | Sim | Selecione: *Novo*, *Bom*, *Ocioso*, *Recuperável*, *Antieconômico* ou *Irrecuperável*. |
| **Valor do Bem** | Sim | Valor unitário em reais. |
| **Quantidade** | Sim | Quantidade de itens idênticos a tombar nesta operação. |
| **Marca / Modelo** | Sim | Fabricante e modelo exato do bem. |
| **Número de Série** | Não | Número de série de fábrica (se quantidade for 1). |
| **Unidade de Alocação** | Sim | Setor/Campus onde o bem ficará fisicamente localizado. |

> [!TIP]
> Caso esteja tombando múltiplos itens idênticos (ex.: 10 cadeiras de escritório), informe a quantidade total. O SIPAC gerará automaticamente números patrimoniais consecutivos para cada uma delas.

1. Clique no botão **[Inserir Bem]**.
2. O item será adicionado à tabela **Bens Adicionados**.
3. Se houver outros itens diferentes no mesmo processo, repita o preenchimento e clique novamente em **[Inserir Bem]**.
4. Após listar todos os itens, clique em **[Continuar]**.

---

### Passo 3 — Definição dos Descritores do Bem (Opcional / Conforme o Grupo)
Para grupos de materiais que possuem especificações complementares (como processador, memória RAM, capacidade de armazenamento em informática, ou dimensões em mobiliário):

1. Clique na opção **[Definir Descritores]**.
2. Preencha as propriedades específicas solicitadas pelo formulário.
3. Clique em **[Salvar Descritores]** para confirmar.

---

### Passo 4 — Conferência do Termo de Responsabilidade e Confirmação
O sistema exibirá a minuta do **Termo de Responsabilidade** vinculado à chefia da unidade recebedora:

1. Confira atentamente a **Unidade de Destino**, o nome do **Servidor Responsável** pelo setor e os números de tombo gerados.
2. No campo **Observações**, registre informações relevantes sobre garantias, manuais ou condições especiais de guarda.
3. Clique no botão **[Confirmar]** para finalizar a operação.

> [!IMPORTANT]
> A operação de tombamento gera impacto contábil imediato no Balanço Patrimonial e no Relatório Mensal de Bens (RMB) do IFAL. Certifique-se de que o valor registrado reflete o laudo de avaliação ou a nota fiscal de doação.

---

### Passo 5 — Emissão de Etiquetas e Termo de Responsabilidade
Após a mensagem de sucesso: *"Operação realizada com sucesso"*, estarão disponíveis as opções de encerramento:

1. **[Imprimir Etiquetas]:**
   - Gera o arquivo de etiquetas com o código de barras, número do tombo e sigla institucional (`IFAL`).
   - Imprima na impressora térmica ou padrão de etiquetas patrimoniais e afixe imediatamente no equipamento.
2. **[Termo de Responsabilidade]:**
   - Clique para visualizar a via em PDF/HTML.
   - O documento deve ser colhido para assinatura eletrônica do servidor titular da unidade via SIPAC/Protocolo.
3. **[Continuar Tombamento]:** Retorna ao início caso haja novo lote a cadastrar.

---

## 7. Perguntas Frequentes & Resolução de Problemas

> [!NOTE]
> **P: O que fazer se a unidade de destino não tiver chefia cadastrada no SIPAC?**  
> **R:** O SIPAC não permite a emissão de Termo de Responsabilidade sem um titular designado. Solicite ao setor de Gestão de Pessoas (DGP/DTI) a atualização da portaria de chefia da unidade antes de concluir o tombamento.

> [!WARNING]
> **P: Errei o valor ou a descrição após clicar em [Confirmar]. Posso alterar?**  
> **R:** Após a confirmação, o bem já está tombado. Alterações de denominação ou descritores podem ser feitas em: `Patrimônio Móvel > Bens > Alterar Bem`. Caso tenha havido erro de quantidade ou entrada indevida, deve ser formalizado processo de estorno ou anulação junto à Coordenação de Patrimônio.

> [!TIP]
> **P: Como localizar esse bem após o tombamento?**  
> **R:** Acesse `SIPAC > Módulos > Patrimônio Móvel > Consultas > Bens > Consulta Geral`, filtre pelo número do tombo gerado e confira o histórico completo e a localização do bem.

---

## 8. Legislação & Normativas Vinculadas
- **Lei nº 14.133/2021:** Princípios de controle patrimonial e planejamento.
- **Decreto Federal nº 9.373/2018:** Dispõe sobre a gestão, alienação, cessão, transferência, destinação e disposição final de bens móveis no âmbito da administração pública federal.
- **Portaria / Instrução Normativa Institucional do IFAL:** Normas internas de controle e responsabilidade sobre bens permanentes e patrimônio móvel.

---

## 9. Modelo de Dados & Tabelas do Banco (SIPAC)
Para desenvolvedores, DBAs e auditores de sistemas, o mapeamento relacional completo de tabelas e campos desta rotina está documentado em:
- [TUT-PAT-01-modelo-dados-relacionamentos.md](file:///c:/IFAL/Reitoria/SIPAC/Banco/TUT-PAT-01-modelo-dados-relacionamentos.md)
- **Tabela Central:** `patrimonio.bem`
- **Tabelas Relacionadas:** `tipo_entrada_bem`, `termo_responsabilidade`, `local_bem`, `doador`, `movimentacao_bem`.


