# Patrimônio Móvel — Comissão de Inventário (Cadastro e Listagem)

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-07`
- **Módulo SIPAC:** Patrimônio Móvel
- **Submódulo:** Levantamento Patrimonial / Comissão de Inventário
- **Perfil Exigido:** Gestor Geral de Patrimônio da Reitoria / Campus ou Administrador do Sistema (Servidor Ativo com alçada designada)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Normatizar o cadastramento institucional e o gerenciamento das **Comissões de Inventário Anual ou Especial** no SIPAC. 

O cadastro formal da comissão no sistema é o **marco zero** e pré-requisito indispensável para:
1. Habilitar os servidores designados a abrirem e alimentarem os levantamentos das salas.
2. Associar a Portaria formal emitida pela Reitoria ou Direção-Geral aos registros de auditoria.
3. Delimitar o período de vigência (datas de abertura e fechamento) e o campus/unidade sob responsabilidade da equipe.

---

## 3. Pré-requisitos
- Portaria institucional de designação formal dos membros publicada no Boletim de Serviço ou no SIPAC/Protocolo.
- Servidores membros com cadastro ativo e regular no quadro institucional do IFAL.
- Definição do Presidente da Comissão e dos integrantes setoriais.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Publicação da Portaria de Inventário]) --> B[Acessar: Levantamento Patrimonial > Comissão de Inventário > Cadastrar]
    B --> C[Informar Exercício, Número da Portaria e Campus]
    C --> D[Selecionar Servidor Presidente da Comissão]
    D --> E[Adicionar Integrantes da Comissão]
    E --> F[Definir Datas de Abertura e Previsão de Fechamento]
    F --> G[Confirmar Cadastro da Comissão]
    G --> H[Consultar / Listar Comissões Ativas]
    H --> I([Fim: Servidores habilitados para o Levantamento])
```

---

## 5. Caminhos no Sistema
| Funcionalidade | Caminho Oficial no SIPAC |
| :--- | :--- |
| **Cadastrar Comissão de Inventário** | `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Comissão de Inventário > Cadastrar` |
| **Listar Comissões de Inventário** | `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Comissão de Inventário > Listar / Consultar` |

---

## 6. Passo a Passo Ilustrado

### PARTE A — Cadastrar Comissão de Inventário

#### Passo 1 — Identificação da Portaria e Unidade Gestora
1. Acesse: `Patrimônio Móvel > Levantamento Patrimonial > Comissão de Inventário > Cadastrar`.
2. Preencha os campos estruturais da comissão:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Ano / Exercício** | Sim | Ano de referência do inventário (ex.: `2026`). |
| **Número da Portaria** | Sim | Número formal da portaria de designação (ex.: `Portaria nº 145/2026-GR`). |
| **Campus / Unidade Gestora** | Sim | Selecione a Reitoria ou o Campus abrangido pela comissão. |
| **Data de Abertura** | Sim | Data oficial de início dos trabalhos de campo. |
| **Data Prevista de Fechamento** | Sim | Data limite para conclusão do relatório final de conciliação. |

3. Clique em **[Continuar]**.

#### Passo 2 — Composição dos Membros (Presidente e Integrantes)
1. **Presidente da Comissão:**
   - Digite o nome ou matrícula SIAPE do servidor ativo designado como presidente.
   - Selecione o servidor na lista suspensa retornada pelo SIPAC.
2. **Adicionar Integrantes:**
   - Digite o nome do servidor membro.
   - Clique em **[Adicionar Integrante]**.
   - Repita para todos os servidores da portaria.
   - O sistema exibirá a tabela com a listagem dos integrantes vinculados.

#### Passo 3 — Gravação e Homologação
1. Revise a lista de membros e o período de vigência.
2. Clique no botão **[Cadastrar Comissão]**.
3. O sistema exibirá a mensagem: *"Comissão de Inventário cadastrada com sucesso"*.

---

### PARTE B — Listar e Gerenciar Comissões de Inventário

Para acompanhar o status das comissões vigentes, prorrogar prazos ou emitir certificados:

1. Acesse: `Patrimônio Móvel > Levantamento Patrimonial > Comissão de Inventário > Listar / Consultar`.
2. Filtre por **Ano** ou **Campus**.
3. Clique em **[Buscar]**.
4. A tabela listará:
   - *Número da Portaria*, *Presidente*, *Campus*, *Período de Vigência* e *Status (Aberta / Fechada)*.
5. Ações disponíveis nos ícones laterais:
   - 🔍 **Visualizar:** Detalha todos os membros e histórico de alterações.
   - ✏️ **Alterar:** Permite prorrogar a data de fechamento ou substituir membros mediante publicação de nova portaria aditiva.
   - 🔒 **Encerrar / Fechar:** Finaliza formalmente os trabalhos da comissão após o processamento de todos os levantamentos.

---

## 7. Mapeamento no Banco de Dados (PostgreSQL)
Com base no diagrama `Banco/diagrama - patrimonio.png`:

| Tabela | Coluna Física | Papel / Restrição |
| :--- | :--- | :--- |
| `patrimonio.comissao_inventario` | `id_comissao_inventario` | **Chave Primária (PK)** |
| `patrimonio.comissao_inventario` | `numero` e `ano` | Número e ano da portaria |
| `patrimonio.comissao_inventario` | `id_presidente` | **FK** para `rh.servidor` (Presidente) |
| `patrimonio.comissao_inventario` | `id_campus` | **FK** para `comum.campus` / unidade |
| `patrimonio.comissao_inventario` | `data_abertura` e `data_fechamento` | Vigência da comissão |
| `patrimonio.integrante_comissao` | `id_integrante` | **FK** para cada servidor membro |
| `patrimonio.integrante_comissao` | `id_comissao_inventario` | **FK** para a comissão correspondente |

---

## 8. Perguntas Frequentes & Erros Comuns

> [!WARNING]
> **P: O servidor membro tenta abrir um levantamento patrimonial e recebe "Acesso Negado". Por quê?**  
> **R:** Verifique se o servidor foi devidamente adicionado na comissão do campus e se a `Data de Abertura` já iniciou. Se a data de abertura for futura ou a data de fechamento estiver expirada, o SIPAC bloqueia o acesso aos formulários de levantamento.

> [!NOTE]
> **P: Um membro precisou ser substituído durante o inventário. O que fazer?**  
> **R:** Acesse `Comissão de Inventário > Listar`, clique em *Alterar*, remova o integrante antigo e insira o novo servidor, citando nas observações a Portaria de alteração.

---

## 9. Legislação & Normativas Vinculadas
- **Lei Federal nº 4.320/1964 (Art. 94):** Obrigatoriedade da verificação periódica de bens permanentes.
- **Instrução Normativa SEDAP/PR nº 205/1988:** Normatização de comissões de inventário físico.

