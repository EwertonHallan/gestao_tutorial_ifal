# Patrimônio Móvel — Processar Levantamento Patrimonial (Conciliação e Efetivação)

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-09`
- **Módulo SIPAC:** Patrimônio Móvel
- **Submódulo:** Levantamento Patrimonial / Processamento
- **Perfil Exigido:** Presidente da Comissão de Inventário ou Gestor Geral de Patrimônio da Unidade (Servidor Ativo formalmente designado)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Orientar o processamento sistêmico e a **efetivação da conciliação patrimonial** após a conclusão das coletas físicas sala a sala.

A rotina de **Processar Levantamento Patrimonial** é o comando central do SIPAC que:
1. **Atualiza em Lote o Banco de Dados:** Grava a nova localidade física (`id_local`) e o estado de conservação atualizado diretamente no cadastro mestre de cada bem (`patrimonio.bem`).
2. **Cruza a Carga Teórica x Carga Física:** Identifica com precisão matemática:
   - Os bens confirmados no setor.
   - As divergências de unidade (bens encontrados que pertencem a outro campus/setor).
   - As pendências de bens não localizados (faltas na carga).
3. **Consolida a Base para os Relatórios de Auditoria:** Alimenta os relatórios formais para prestação de contas aos órgãos de controle (TCU/CGU).

---

## 3. Pré-requisitos
- Todas as localidades (salas) da unidade devem estar com status **Finalizado** no levantamento ([TUT-PAT-08](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-08-levantamento-patrimonial-lancamento.md)). Não é possível processar unidades com salas em status "Em Aberto" ou "Pendente".
- Portaria da Comissão de Inventário vigente ([TUT-PAT-07](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-07-comissao-inventario.md)).
- Senha do Presidente da Comissão ou Gestor de Patrimônio para homologação.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Todas as Salas da Unidade Finalizadas]) --> B[Acessar: Levantamento Patrimonial > Processar Levantamento]
    B --> C[Selecionar Unidade Gestora / Campus e Unidade a Processar]
    C --> D[O sistema valida se há salas pendentes de finalização]
    D --> E{Existem salas pendentes?}
    E -- Sim --> F[Bloqueio: Concluir e finalizar as salas em aberto antes]
    E -- Não --> G[Exibir Resumo Estatístico: Total Bipado x Carga Teórica]
    G --> H[Confirmar Processamento com Senha]
    H --> I[SIPAC atualiza id_local e estado_conservacao na tabela BEM]
    I --> J[Geração Automática das Listas de Divergências]
    J --> K([Fim: Levantamento Processado com Sucesso])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Levantamento Patrimonial** > **Processar Levantamento Patrimonial**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Acesso e Seleção da Unidade
1. Acesse: `Patrimônio Móvel > Levantamento Patrimonial > Processar Levantamento Patrimonial`.
2. O sistema exibirá a tela de seleção:
   - **Ano do Levantamento:** Selecione o ano corrente (ex.: `2026`).
   - **Unidade:** Digite o código ou nome do setor cujo levantamento físico foi totalmente concluído.
3. Clique no botão **[Continuar]**.

---

### Passo 2 — Validação Prévia de Inconsistências e Status das Salas
O SIPAC executará uma verificação de integridade no banco de dados:

1. **Se houver salas ainda não finalizadas:**
   - O sistema emitirá um alerta vermelho: *"A unidade possui locais com levantamento em aberto. Finalize todos os locais antes de processar."*
   - O operador deve retornar a `Levantamento Patrimonial > Cadastrar Levantamento` e finalizar as salas pendentes.
2. **Se todas as salas estiverem concluídas:**
   - O sistema exibirá o quadro consolidado com os seguintes quantitativos:
     * **Total de Bens na Carga Teórica da Unidade:** Quantidade de bens cadastrados no sistema sob a responsabilidade do setor.
     * **Total de Bens Encontrados e Bipados:** Quantidade física confirmada nas salas.
     * **Bens Encontrados Pertencentes a Outras Unidades (Sobras):** Bens identificados no local, mas que constam na carga de outro setor.
     * **Bens da Carga Não Encontrados (Faltantes):** Bens registrados no sistema que não foram bipados em nenhuma sala.
     * **Bens Sem Tombamento Relatados:** Equipamentos sem plaqueta física aguardando regularização.

---

### Passo 3 — Homologação e Efetivação do Processamento
1. Confira os números apresentados no resumo consolidado.
2. No campo **Observações do Processamento**, registre informações relevantes da comissão (ex.: *Processamento homologado conforme Ata nº 03/2026 da Comissão de Inventário*).
3. Informe a **Senha de Usuário** para chancela de auditoria.
4. Clique no botão **[Processar Levantamento]**.
5. O sistema gravará a confirmação e emitirá a mensagem: *"Levantamento Patrimonial processado com sucesso"*.

> [!IMPORTANT]
> **Impacto no Banco de Dados:** O processamento altera definitivamente as colunas `id_local` (sala real) e `id_estado_conservacao` na tabela `patrimonio.bem`. A partir deste momento, o endereço físico dos bens no sistema passa a refletir exatamente o que foi apurado in loco.

---

## 7. Mapeamento no Banco de Dados (PostgreSQL)
| Tabela | Coluna Física | Efeito do Processamento |
| :--- | :--- | :--- |
| `patrimonio.levantamento_patrimonial` | `processado` | Atualizado de `false` para `true` |
| `patrimonio.levantamento_patrimonial` | `finalizado` | Atualizado para `true` |
| `patrimonio.bem` | `id_local` | **Atualizado:** O bem passa a ter o ID da sala onde foi fisicamente bipado |
| `patrimonio.bem` | `id_estado_conservacao` | **Atualizado:** Novo estado físico apurado em campo |
| `patrimonio.item_levantamento` | `divergencia` | Marcado como `true` para bens pertencentes a outros setores |

---

## 8. Perguntas Frequentes & Erros Comuns

> [!WARNING]
> **P: É possível reverter ou cancelar um levantamento após clicar em Processar?**  
> **R:** O processamento é uma operação definitiva de consolidação. Caso tenha ocorrido erro grave de contagem, a retificação exige procedimento de levantamento suplementar ou intervenção da DTI/Coordenação de Patrimônio mediante justificativa em processo formal.

> [!TIP]
> **P: O que fazer imediatamente após processar o levantamento?**  
> **R:** Acesse imediatamente o módulo de relatórios ([TUT-PAT-10](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-10-relatorios-levantamento-patrimonial.md)) para extrair o *Relatório de Pendências* e o *Relatório de Divergências de Unidade*.

---

## 9. Legislação Vinculada
- **Decreto nº 9.373/2018:** Responsabilidade pela custódia e exatidão patrimonial.
- **Instrução Normativa SEDAP/PR nº 205/1988:** Rito de homologação de inventário físico.

