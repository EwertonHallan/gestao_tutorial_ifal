# Patrimônio Móvel — Levantamento Patrimonial (Lançamento da Localização do Bem)

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-08`
- **Módulo SIPAC:** Patrimônio Móvel
- **Submódulo:** Levantamento Patrimonial
- **Perfil Exigido:** Membro de Comissão de Inventário Designado, Agente Setorial de Patrimônio ou Chefia da Unidade (Servidor Ativo ou Colaborador Externo autorizado)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar a execução da conferência física *in loco* (sala a sala) no SIPAC, realizando o lançamento dos números de tombamento encontrados fisicamente, a atualização do estado de conservação e a **associação direta da localização física real (localidade/sala)** a cada bem permanente.

---

## 3. Pré-requisitos
- Comissão de Inventário previamente cadastrada e ativa no sistema ([TUT-PAT-07](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-07-comissao-inventario.md)).
- Localidades (salas, laboratórios, auditórios, blocos) previamente cadastradas no SIPAC (`Patrimônio Móvel > Localidades > Cadastrar Localidade`).
- Leitor de código de barras USB/sem fio ou listagem para conferência manual.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Presença Física na Sala]) --> B[Acessar: Levantamento Patrimonial > Cadastrar Levantamento]
    B --> C[Selecionar a Localidade / Sala Específica]
    C --> D[Preencher Descrição: Portaria e Servidores da Equipe]
    D --> E[Bipar / Digitar Tombamento - 10 Dígitos]
    E --> F{O bem possui plaqueta legível?}
    F -- Sim --> G[Validar Denominação e Atualizar Estado de Conservação]
    G --> H[Clicar em Adicionar Bem à Sala]
    F -- Não --> I[Acessar: Relatar Bens Sem Tombamento e Capturar Nº de Série]
    H --> J{Ainda há itens na sala?}
    I --> J
    J -- Sim --> E
    J -- Não --> K[Autenticação Digital com Senha]
    K --> L[Finalizar Levantamento da Localidade]
    L --> M([Fim: Sala Pronta para Processamento])
```

---

## 5. Caminhos no Sistema
| Funcionalidade | Caminho Oficial no SIPAC |
| :--- | :--- |
| **Lançar Levantamento na Sala** | `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Cadastrar Levantamento` |
| **Continuar Levantamento em Aberto** | `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Alterar Levantamento` |
| **Relatar Bens Sem Plaqueta** | `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Relatar Bens Sem Tombamento` |

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Seleção da Localidade
1. Acesse: `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Cadastrar Levantamento`.
2. O sistema listará a tabela **Locais com Pendências de Levantamento da Unidade**.
3. Selecione a sala que está sendo vistoriada e clique no ícone **[Iniciar Levantamento / Cadastrar]**.
4. Preencha os campos de controle:
   - **Finalidade:** Selecione *Inventário*.
   - **Descrição:** Número da Portaria de designação da equipe.
   - **Observação:** Data e nomes dos membros presentes na contagem física.
5. Clique em **[Continuar]**.

---

### Passo 2 — Bipagem e Lançamento dos Bens da Sala
1. Posicione o cursor no campo **Tombamento**.
2. **Regra Obrigatória:** O SIPAC exige sequencial numérico de **10 DÍGITOS** (complete com zeros à esquerda se a plaqueta impressa tiver menos dígitos, ex.: `0000085412`).
3. O sistema carregará a denominação do bem cadastrado no banco.
4. Selecione o **Estado de Conservação Real** observado:
   - *BOM*: Em perfeito estado e funcionamento.
   - *OCIOSO*: Em bom estado, porém sem utilização pelo setor.
   - *RECUPERÁVEL*: Apresenta avaria passível de manutenção viável.
   - *ANTIECONÔMICO*: Custo de reparo superior a 50% do valor de um bem novo.
   - *IRRECUPERÁVEL*: Inservível, quebrado sem reparo ou sucata.
5. Clique no botão **[Adicionar Bem]**.
6. O bem será listado na tabela inferior **Bens Encontrados na Localidade**.

> [!TIP]
> **Prevenção de Timeout:** Se houver muitos itens na sala, clique periodicamente em **[Salvar e Continuar Depois]**. O levantamento poderá ser retomado a qualquer momento em `Levantamento Patrimonial > Alterar Levantamento`.

---

### Passo 3 — Lançamento de Bens Sem Tombamento (Sem Plaqueta)
Caso encontre no ambiente um equipamento pertencente ao IFAL sem plaqueta ou com código raspado:

1. Acesse: `Patrimônio Móvel > Levantamento Patrimonial > Relatar Bens Sem Tombamento`.
2. Selecione a **Localidade** em que o item está.
3. Preencha os dados de caracterização:
   - Denominação e Grupo no Catálogo.
   - Marca e Modelo.
   - **Número de Série de Fábrica (S/N):** Campo obrigatório para que a Coordenação de Patrimônio rastreie a nota fiscal original.
4. Clique em **[Adicionar Item]**.

---

### Passo 4 — Fechamento da Localidade e Autenticação
1. Ao bipar todos os itens da sala, confira o totalizador geral.
2. Clique no botão **[Finalizar Levantamento da Localidade]**.
3. Leia a declaração de conferência e digite a **Senha de Usuário do SIPAC**.
4. Clique em **[Confirmar Finalização]**.
5. O sistema gerará o **Comprovante de Levantamento Patrimonial em PDF** daquela localidade.

---

## 7. Mapeamento no Banco de Dados (PostgreSQL)
| Tabela | Coluna Física | Descrição |
| :--- | :--- | :--- |
| `patrimonio.levantamento_patrimonial` | `id_levantamento` | **Chave Primária (PK)** do levantamento |
| `patrimonio.levantamento_patrimonial` | `id_local` | **FK** para `local_bem` (sala física) |
| `patrimonio.levantamento_patrimonial` | `id_usuario` | **FK** para o servidor que realizou a coleta |
| `patrimonio.levantamento_patrimonial` | `data_cadastro` | Data e hora do lançamento |
| `patrimonio.item_levantamento` | `id_item_levantamento` | **PK** de cada item adicionado na sala |
| `patrimonio.item_levantamento` | `num_tombamento` | Número de 10 dígitos do tombo bipado |
| `patrimonio.item_levantamento` | `id_estado_conservacao` | Estado de conservação atualizado |
| `patrimonio.item_levantamento` | `divergencia` | Flag que indica se o bem é de outro setor |

---

## 8. Legislação Vinculada
- **Lei Federal nº 4.320/1964 (Art. 94 a 96):** Escrituração e conciliação analítica de bens.
- **Instrução Normativa SEDAP/PR nº 205/1988:** Procedimentos para contagem física in loco.

