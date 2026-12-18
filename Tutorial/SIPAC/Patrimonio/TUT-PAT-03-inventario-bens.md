# Patrimônio Móvel — Consulta Geral, Inventário da Unidade & Levantamento Patrimonial

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-03`
- **Módulo SIPAC:** Patrimônio Móvel
- **Perfil Exigido:** Membro de Comissão de Inventário, Chefia de Unidade, Agente Setorial de Patrimônio ou Servidor Ativo responsável por carga (e Colaborador Externo formalmente autorizado)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar os procedimentos de consulta ao histórico de bens, extração do relatório oficial de inventário da unidade e execução do levantamento patrimonial físico (*in loco*) no SIPAC, permitindo a conciliação entre o acervo sistêmico e a realidade física dos bens permanentes alocados nos setores e campi do IFAL.

Esta rotina assegura:
1. A localização exata de cada item por sala/localidade.
2. A identificação de bens danificados, extraviados ou em desuso.
3. O saneamento e regularização de bens que perderam a plaqueta de tombamento.
4. O cumprimento das exigências dos órgãos de controle (TCU, CGU) quanto ao inventário anual de bens públicos.

---

## 3. Pré-requisitos
- Designação formal de comissão de inventário (portaria) ou titularidade/delegação de carga setorial ativa.
- Dispositivo com leitor de código de barras (opcional, para acelerar a conferência física) ou acesso ao número de tombamento (10 dígitos).
- Conhecimento da estrutura física da unidade (nomes oficiais de salas, laboratórios e blocos).

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Planejamento do Inventário]) --> B[Extrair Relatório de Inventário da Unidade no SIPAC]
    B --> C{As salas/localidades estão cadastradas?}
    C -- Não --> D[Cadastrar Localidades da Unidade: Bloco, Sala, Laboratório]
    C -- Sim --> E[Iniciar Levantamento Patrimonial por Localidade]
    D --> E
    E --> F[Conferência Física In Loco: Bipar/Digitar Tombos de 10 dígitos]
    F --> G{O bem possui plaqueta legível?}
    G -- Sim --> H[Confirmar Tombo e Atualizar Estado de Conservação]
    G -- Não --> I[Registrar em: 'Relatar Bens Sem Tombamento']
    H --> J[Finalizar Levantamento da Localidade]
    I --> J
    J --> K{Existem mais salas na unidade?}
    K -- Sim --> E
    K -- Não --> L[Emitir Relatório Final de Levantamento e Conciliação]
    L --> M([Fim: Envio à Coordenação de Patrimônio])
```

---

## 5. Caminhos no Sistema
| Operação | Caminho no SIPAC |
| :--- | :--- |
| **Consulta Geral de Bens** | `SIPAC > Módulos > Patrimônio Móvel > Consultas > Bens > Consulta Geral` |
| **Relatório de Inventário** | `SIPAC > Módulos > Patrimônio Móvel > Relatórios > Bens > Inventário` |
| **Cadastrar Localidade** | `SIPAC > Módulos > Patrimônio Móvel > Localidades > Cadastrar Localidade` |
| **Levantamento Patrimonial** | `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Cadastrar Levantamento` |
| **Relatar Bens Sem Tombamento** | `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Relatar Bens Sem Tombamento` |

---

## 6. Passo a Passo Ilustrado

### Etapa 1 — Consulta Geral de Bens e Rastreabilidade
Para consultar o histórico completo, termos gerados e dados contábeis de qualquer item:

1. Acesse: `Patrimônio Móvel > Consultas > Bens > Consulta Geral`.
2. Utilize os filtros de busca combinados:
   - **Tombamento:** Número da plaqueta (ou selecione a opção *Faixa de Tombamento*).
   - **Unidade Responsável:** Código ou nome do setor/campus.
   - **Localidade:** Sala onde o item deveria estar alocado.
   - **Empenho / Processo / Nota Fiscal:** Para rastrear a origem da aquisição.
3. Clique em **[Buscar]**.
4. Na listagem de resultados:
   - Clique no **Número do Tombamento** para abrir a ficha completa do bem (valor de aquisição, taxa de depreciação acumulada e descritores técnicos).
   - Clique no ícone de **Histórico** para visualizar todas as movimentações de transferência ocorridas desde o tombamento.

---

### Etapa 2 — Emissão do Relatório de Inventário da Unidade (Base para Auditoria)
Antes de ir a campo inspecionar as salas, extraia a lista completa de bens sob responsabilidade do setor:

1. Acesse: `Patrimônio Móvel > Relatórios > Bens > Inventário`.
2. Preencha os critérios:
   - **Unidade:** Setor a inventariar (padrão do usuário logado).
   - **Período:** Intervalo de aquisição ou deixe em branco para carga total.
   - **Ordenar por:** Escolha *Denominação*, *Número de Tombamento* ou *Localidade*.
3. Selecione o formato de exportação:
   - **PDF:** Documento oficial formatado com cabeçalho institucional para assinaturas.
   - **Planilha (Excel/CSV):** Arquivo tabular ideal para conferência dinâmica e filtros durante o inventário físico.
4. Clique no botão **[Gerar Relatório]**.

---

### Etapa 3 — Cadastramento de Localidades Físicas (Salas e Laboratórios)
A localidade é o endereço físico exato onde os bens são utilizados. Se uma sala não constar no sistema:

1. Acesse: `Patrimônio Móvel > Localidades > Cadastrar Localidade`.
2. Preencha os campos:
   - **Nome:** Nome da placa da sala ou denominação mais utilizada (ex.: *Laboratório de Redes*, *Gabinete da Direção Geral*, *Copa 1º Andar*).
   - **Observações:** Detalhamento do prédio, bloco e andar para fácil localização.
   - **Responsável:** Servidor ativo responsável direto pelo ambiente (ex.: coordenador do curso ou docente do laboratório).
3. Clique em **[Gravar]**.

---

### Etapa 4 — Cadastramento do Levantamento Patrimonial In Loco
Com a lista física e as localidades cadastradas, registre a presença física dos bens no SIPAC:

1. Acesse: `Patrimônio Móvel > Levantamento Patrimonial > Cadastrar Levantamento`.
2. Selecione a **Localidade** a ser inspecionada.
3. Preencha os dados do levantamento:
   - **Finalidade:** Selecione *Inventário Anual* ou *Regularização*.
   - **Descrição:** Número da Portaria de designação da comissão ou número do processo SIPAC.
   - **Observação:** Data da vistoria física e servidores presentes.
4. Na tela de inserção de bens:
   - Utilize um **leitor de código de barras** na plaqueta do bem ou digite o tombamento (sequencial numérico de 10 dígitos).
   - O sistema buscará o item e solicitará a validação do **Estado de Conservação** (*Bom*, *Ocioso*, *Recuperável*, *Antieconômico* ou *Irrecuperável*).
   - Clique em **[Inserir Bem no Levantamento]**.
5. Repita para todos os itens presentes fisicamente na sala.

---

### Etapa 5 — Relatar Bens Sem Tombamento (Perda de Plaqueta / Desconhecido)
Caso encontre na unidade um bem patrimonial sem plaqueta de tombamento ou com etiqueta danificada e ilegível:

1. Acesse: `Patrimônio Móvel > Levantamento Patrimonial > Relatar Bens Sem Tombamento`.
2. Selecione a **Localidade** onde o item foi encontrado.
3. Preencha os campos com as características físicas observadas:
   - **Denominação / Grupo:** Selecione o material no catálogo oficial (ex.: *Projetor Multimídia*, *Ar Condicionado*).
   - **Marca / Modelo:** Fabricante e modelo impressos na carcaça.
   - **Número de Série:** **Campo Crítico!** O número de série de fábrica é a chave para o Patrimônio cruzar notas fiscais e identificar o tombo original.
   - **Quantidade e Estado de Conservação.**
4. Clique em **[Adicionar Item]**.
5. Ao concluir a listagem de itens sem etiqueta da sala, clique em **[Finalizar Registro]**.
6. Uma base de dados de pendências será enviada à Coordenação de Patrimônio para emissão de nova etiqueta ou retombamento.

---

## 7. Perguntas Frequentes & Erros Comuns

> [!NOTE]
> **P: O sistema recusa o número de tombamento informado alegando formato inválido. Por quê?**  
> **R:** O SIPAC adota o padrão de **10 dígitos** numéricos para os tombos. Se a plaqueta tiver menos dígitos na impressão física, preencha com zeros à esquerda (ex.: a plaqueta impressa `54321` deve ser digitada como `0000054321`).

> [!WARNING]
> **P: Encontrei na minha sala um bem pertencente a outro setor. Devo bipar no meu levantamento?**  
> **R:** Sim, informe a presença dele. O SIPAC apontará a divergência de unidade de origem. Em seguida, solicite à chefia do setor de origem a formalização da transferência no sistema via `TUT-PAT-02`.

> [!IMPORTANT]
> **P: Após clicar em [Finalizar Levantamento], posso alterar itens da localidade?**  
> **R:** Não. Uma vez finalizado o levantamento da localidade, os dados são consolidados no processo de inventário. Caso haja itens pendentes não registrados, será necessário abrir um levantamento complementar ou registrar termo aditivo de inventário.

---

## 8. Legislação & Normativas Vinculadas
- **Lei Federal nº 4.320/1964 (Art. 94 a 96):** Obrigatoriedade do controle analítico e inventário periódico dos bens permanentes da Administração Pública.
- **Instrução Normativa SEDAP/PR nº 205/1988:** Racionalização e procedimentos de controle de bens móveis nos órgãos federais.
- **Decreto Federal nº 9.373/2018:** Classificação de bens quanto à servibilidade (ocioso, recuperável, antieconômico, irrecuperável).

