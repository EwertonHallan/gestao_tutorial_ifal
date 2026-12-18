# Patrimônio Móvel — Relatórios de Levantamento Patrimonial (Análise & Finalidades)

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-10`
- **Módulo SIPAC:** Patrimônio Móvel
- **Submódulo:** Levantamento Patrimonial / Relatórios de Auditoria
- **Perfil Exigido:** Membro da Comissão de Inventário, Agente de Patrimônio, Auditor Interno, Chefia de Setor (Servidor Ativo ou Colaborador Externo autorizado)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Apresentar uma análise aprofundada de **cada um dos relatórios oficiais** gerados pelo submódulo de Levantamento Patrimonial do SIPAC, detalhando sua estrutura de dados, finalidade administrativa, periodicidade de uso e os encaminhamentos obrigatórios para saneamento das inconsistências apuradas.

Os relatórios deste submódulo constituem a prova documental do inventário físico e fundamentam a prestação de contas anual perante os órgãos de controle interno e externo (Auditoria Interna, CGU e TCU).

---

## 3. Matriz Executiva dos Relatórios de Levantamento

| Relatório | Finalidade Administrativa | Público-Alvo / Destinatário | Ação Prática Pós-Emissão |
| :--- | :--- | :--- | :--- |
| **1. Bens Encontrados por Localidade** | Conferência nominal de tudo o que foi localizado dentro de uma sala/laboratório específico. | Responsável pela Sala / Chefia Imediata | Assinatura da Folha de Porta / Termo de Sala e conferência de acessórios. |
| **2. Pendências da Unidade (Bens Não Encontrados)** | Apurar os bens que constam na carga da chefia, mas **NÃO** foram achados em nenhuma sala (Faltas). | Chefia do Setor / Comissão de Inventário | Notificação formal com prazo regulamentar para localização ou abertura de apuração/PAD. |
| **3. Divergência de Unidade (Sobras)** | Listar bens achados na sua unidade que pertencem sistemicamente a outro setor/campus. | Chefias dos dois setores envolvidos | Emissão de Guia de Transferência regularizadora no SIPAC ([TUT-PAT-02](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-02-transferencia-bens.md)). |
| **4. Bens Sem Tombamento Relatados** | Consolidar itens sem plaqueta física encontrados com número de série de fábrica. | Coordenação de Patrimônio (CPAT) | Busca da nota fiscal de origem e emissão de plaqueta definitiva ou retombamento. |
| **5. Relatório Geral Consolidado da Comissão** | Demonstrativo global de execução do inventário, percentuais de localização e valores contábeis. | Reitor / Pró-Reitor de Adm. / Órgãos de Controle | Juntada ao Processo de Prestação de Contas Anual e envio ao TCU/CGU. |

---

## 4. Análise Técnica e Operacional de Cada Relatório

---

### 4.1 Relatório de Bens Encontrados por Localidade
> **Caminho:** `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Relatórios > Bens Encontrados por Localidade`

- **O que exibe:** Lista todos os tombos bipados em uma sala física selecionada, com número da plaqueta (10 dígitos), denominação, marca, modelo, número de série e estado de conservação (*Bom, Ocioso, Recuperável, Antieconômico, Irrecuperável*).
- **Formato:** PDF para impressão de folhas de sala e Planilha (Excel).
- **Finalidade:** Servir como **"Relação de Carga da Sala"**. É a lista física que deve ser afixada na porta ou no mural do laboratório, assinada pelo servidor responsável pelo ambiente.
- **Como agir após emitir:**
  * Se o estado de conservação de algum item for marcado como *Recuperável*, encaminhar chamado à equipe de manutenção.
  * Se houver itens *Ociosos*, notificar a chefia para disponibilização em remanejamento para outros setores.

---

### 4.2 Relatório de Pendências da Unidade (Bens Não Encontrados / Faltantes)
> **Caminho:** `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Relatórios > Pendências por Unidade`

- **O que exibe:** Relação de todos os bens que constam formalmente no banco de dados do SIPAC sob a carga patrimonial da unidade, mas que **não foram bipados** em nenhuma sala durante a contagem física.
- **Estrutura de Campos:** Número do Tombamento, Denominação, Valor de Aquisição, Valor Atualizado, Data de Ingresso e Último Responsável Registrado.
- **Finalidade:** É o documento mais crítico do inventário. Identifica o passivo de extravios, descartes irregulares sem baixa ou equipamentos furtados.
- **Rito Administrativo Pós-Emissão:**
  1. A Comissão de Inventário notifica formalmente a chefia do setor concedendo prazo (geralmente 15 a 30 dias) para apresentação física do bem.
  2. Não sendo localizado o item:
     - Se comprovado furto/roubo com Boletim de Ocorrência anterior, junta-se aos autos para processo de baixa.
     - Se o sumiço for injustificado, encaminha-se à Direção-Geral / Reitoria para instauração de **Processo Administrativo Disciplinar (PAD) ou Termo Circunstanciado Administrativo (TCA)** visando ao ressarcimento ao erário, conforme a Lei nº 8.112/90.

---

### 4.3 Relatório de Bens com Divergência de Unidade (Sobras de Outros Setores)
> **Caminho:** `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Relatórios > Bens com Divergência de Unidade`

- **O que exibe:** Itens que foram encontrados fisicamente em uma sala do setor inventariado, mas cujo registro de carga no SIPAC pertence a **outra unidade** (ex.: um monitor do Campus Maceió que foi encontrado no Campus Arapiraca, ou uma impressora da Diretoria de Ensino encontrada na Coordenação de TI).
- **Finalidade:** Regularizar a "guarda de fato" que não foi acompanhada da formalização sistêmica.
- **Como regularizar:**
  * A unidade que detém o bem fisicamente contata a unidade proprietária no sistema.
  * A unidade de origem emite no SIPAC a **Transferência Regularizadora** via [TUT-PAT-02](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-02-transferencia-bens.md).
  * A unidade recebedora realiza o aceite em `Receber Bens Enviados`, alinhando a carga teórica à realidade física.

---

### 4.4 Relatório de Bens Sem Tombamento Relatados
> **Caminho:** `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Relatórios > Bens Sem Tombamento`

- **O que exibe:** Todos os equipamentos identificados nas salas sem etiqueta patrimonial legível durante a execução do [TUT-PAT-08](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-08-levantamento-patrimonial-lancamento.md).
- **Estrutura de Campos:** Localidade onde foi achado, Denominação aproximada, Marca, Modelo e o **Número de Série de Fábrica (S/N)**.
- **Finalidade:** Servir de subsídio para a Coordenação de Patrimônio rastrear a origem do item.
- **Fluxo de Saneamento:**
  1. A equipe de Patrimônio cruza o número de série no SIPAC com o histórico de notas fiscais e empenhos de compra.
  2. Se localizado o tombo original que havia perdido a placa: emite-se nova etiqueta térmica e afixa-se no bem.
  3. Se o item não tiver qualquer registro de compra no histórico (ex.: doação informal antiga): abre-se processo de **Tombamento por Outros Tipos de Entrada (Incorporação / Avaliação)** via [TUT-PAT-01](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-01-tombamento-manual.md).

---

### 4.5 Relatório Geral Consolidado de Inventário da Comissão
> **Caminho:** `SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Relatórios > Relatório Geral do Inventário`

- **O que exibe:** Visão macro executiva de todo o Campus ou Reitoria, apresentando:
  * Quantidade total de bens do acervo do campus.
  * Percentual de cobertura do inventário físico (ex.: 98,2% dos bens localizados).
  * Valor contábil bruto e líquido do patrimônio auditado.
  * Quadro consolidado de bens bons, recuperáveis e antieconômicos.
- **Finalidade:** É o documento conclusivo emitido ao final dos trabalhos da Comissão de Inventário ([TUT-PAT-07](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-07-comissao-inventario.md)).
- **Encaminhamento:** Assinado digitalmente por todos os membros da comissão e pelo Presidente, é anexado ao processo eletrônico do Inventário Anual e encaminhado para homologação do Reitor e envio ao Tribunal de Contas da União (TCU).

---

## 5. Diagrama de Tramitação dos Relatórios (Mermaid)
```mermaid
flowchart TD
    A([Fim do Processamento do Levantamento TUT-PAT-09]) --> B[Gerar Relatórios de Auditoria no SIPAC]
    
    B --> C1[1. Bens Encontrados por Localidade]
    B --> C2[2. Pendências / Bens Não Encontrados]
    B --> C3[3. Divergência de Unidade / Sobras]
    B --> C4[4. Bens Sem Tombamento]
    B --> C5[5. Relatório Geral Consolidado]

    C1 --> D1[Afixar Folha de Sala com Assinatura do Responsável]
    C2 --> D2[Notificar Chefia: Prazo de 30 dias para busca ou abertura de PAD/TCA]
    C3 --> D3[Emitir Transferência Regularizadora via TUT-PAT-02]
    C4 --> D4[Coordenação de Patrimônio cruza S/N com NF e emite plaqueta]
    C5 --> D5[Anexar aos autos da Prestação de Contas Anual e envio ao TCU/CGU]
```

---

## 6. Legislação & Normativas Vinculadas
- **Lei Federal nº 4.320/1964 (Art. 96):** Demonstração e conciliação dos inventários analíticos de bens móveis.
- **Decreto Federal nº 9.373/2018:** Responsabilidade sobre conservação, guarda e sindicância em caso de extravio de bens públicos.
- **Portaria Normativa IFAL de Prestação de Contas:** Normas e prazos do Inventário Patrimonial Anual.

