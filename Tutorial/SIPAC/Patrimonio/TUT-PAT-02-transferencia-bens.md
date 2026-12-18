# Patrimônio Móvel — Transferência e Movimentação de Bens Móveis

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-02`
- **Módulo SIPAC:** Patrimônio Móvel
- **Perfil Exigido:** Chefia de Setor, Agente Setorial de Patrimônio ou Servidor Ativo detentor de carga (e Colaborador Externo formalmente autorizado)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Formalizar no SIPAC todas as mudanças na localização física, custódia e responsabilidade legal sobre bens móveis permanentes do IFAL. 

O módulo contempla quatro operações fundamentais:
1. **Transferência entre Unidades:** Mudança de um bem para outro setor ou campus em caráter definitivo.
2. **Transferência entre Localidades da Mesma Unidade:** Reorganização interna do acervo entre salas, blocos ou laboratórios do mesmo setor.
3. **Envio para Recolhimento:** Destinação de bens ociosos, antieconômicos ou danificados ao Depósito de Guarda de Bens Inservíveis / Coordenação de Patrimônio.
4. **Recebimento e Aceite:** Confirmação da entrada física do bem na unidade destinatária para consolidação da nova carga patrimonial.
5. **Estorno de Movimentação:** Cancelamento de envio registrado com incorreções antes do aceite final.

---

## 3. Pré-requisitos
- O bem deve estar ativo e com status regular na carga patrimonial da unidade de origem.
- Para transferências externas, a unidade e localidade de destino devem estar previamente cadastradas no SIPAC.
- Conhecimento prévio do número de tombamento (plaqueta) ou intervalo de tombamentos dos itens a transferir.
- Senha de acesso do servidor ativo para autenticação digital do envio da movimentação.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
sequenceDiagram
    autonumber
    actor Origem as Unidade de Origem (Remetente)
    participant SIPAC as Sistema SIPAC
    actor Destino as Unidade de Destino (Recebedor)
    
    Origem->>SIPAC: Seleciona Tipo de Movimentação e Informa Unidade/Localidade de Destino
    Origem->>SIPAC: Filtra e adiciona os bens da carga à Guia de Movimentação
    Origem->>SIPAC: Confirma com senha e emite Guia de Movimentação
    Note over SIPAC: O bem fica com status "Pendente de Recebimento"
    Origem-->>Destino: Transporte físico do bem acompanhado da Guia impressa
    Destino->>Destino: Confere número de tombo físico com a Guia
    Destino->>SIPAC: Acessa "Receber Bens Enviados", associa a localidade e confirma
    Note over SIPAC: Transferência concluída. Carga e Termo migram para a nova chefia!
```

---

## 5. Caminhos no Sistema
| Operação | Caminho no SIPAC |
| :--- | :--- |
| **Transferência de Bens** | `SIPAC > Módulos > Patrimônio Móvel > Movimentações > Bens > Transferência > Enviar Bens` |
| **Enviar para Recolhimento** | `SIPAC > Módulos > Patrimônio Móvel > Movimentações > Bens > Recolhimento > Enviar Bem para Recolhimento` |
| **Receber Bens Enviados** | `SIPAC > Módulos > Patrimônio Móvel > Movimentações > Bens > Receber Bens Enviados` |
| **Estornar Movimentação** | `SIPAC > Módulos > Patrimônio Móvel > Movimentações > Bens > Estornar Movimentação` |
| **Consultar Histórico** | `SIPAC > Módulos > Patrimônio Móvel > Consultas > Movimentações > Consultar Movimentações` |

---

## 6. Passo a Passo Ilustrado

### Parte A — Realizar Transferência de Bens (Entre Unidades ou Localidades)

#### Passo 1 — Definição do Tipo e Destino
1. Acesse: `Patrimônio Móvel > Movimentações > Bens > Transferência > Enviar Bens`.
2. Preencha os campos estruturais da movimentação:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Tipo de Movimentação** | Sim | Padrão: *Transferência*. |
| **Origem e Destino são iguais?** | Opcional | Marque esta caixa se a movimentação for apenas entre salas/laboratórios da **mesma unidade**. |
| **Unidade de Destino** | Sim* | Setor ou Campus recebedor (*desabilitado se origem e destino forem iguais*). |
| **Localidade de Destino** | Sim | Sala, laboratório ou bloco físico exato onde o item será alocado. |
| **Ano da Movimentação** | Sim | Ano corrente (ex.: `2026`). |
| **Observações** | Não | Motivo da transferência, número de processo ou termo de cessão. |

3. Clique em **[Continuar]**.

#### Passo 2 — Seleção dos Bens a Transferir
1. O sistema abrirá a tela de busca contendo apenas o acervo patrimonial da sua unidade.
2. Utilize os filtros para localizar o item:
   - **Tombamento:** Número exato da plaqueta.
   - **Denominação:** Nome ou grupo do material (ex.: *Microcomputador*, *Mesa*).
   - **Localidade de Origem:** Sala de onde o bem está saindo.
3. Marque a caixa de seleção ao lado dos bens desejados.
4. Clique no botão **[Adicionar Bem]**.
5. Os itens selecionados serão movidos para a tabela inferior **Bens Adicionados**.

#### Passo 3 — Autenticação e Emissão dos Documentos
1. Confira a lista final de bens a transferir.
2. Para confirmar a operação, informe sua **Senha de Usuário** no campo de autenticação.
3. Clique em **[Confirmar Movimentação]**.
4. O sistema registrará a saída e disponibilizará para impressão:
   - **Guia de Movimentação de Bens:** Documento que deve acompanhar o transporte físico.
   - **Termo de Transferência:** Comprovante do registro contábil de envio.

> [!IMPORTANT]
> A responsabilidade da unidade de origem só cessa após a unidade de destino realizar formalmente o **Recebimento** do bem no SIPAC. Até o aceite, o bem permanece sob a responsabilidade compartilhada da unidade remetente.

---

### Parte B — Enviar Bem para Recolhimento (Inservíveis / Depósito)
Quando o bem estiver quebrado sem possibilidade de reparo, obsoleto ou for ocioso:

1. Acesse: `Patrimônio Móvel > Movimentações > Bens > Recolhimento > Enviar Bem para Recolhimento`.
2. A **Unidade de Destino** será fixada automaticamente pelo SIPAC como: *Depósito de Guarda de Bens / Coordenação de Patrimônio*.
3. Informe a **Data de Saída** e justifique obrigatoriamente no campo **Observações** a condição do bem (*Inservível*, *Danificado*, *Ocioso*).
4. Adicione os tombos, confirme com sua senha e imprima a **Guia de Recolhimento**.
5. Aguarde a validação e agendamento da coleta física pela equipe de Patrimônio.

---

### Parte C — Receber Bens Enviados por Outra Unidade (Unidade Destinatária)
Quando seu setor receber fisicamente bens transferidos de outro setor:

1. Acesse: `Patrimônio Móvel > Movimentações > Bens > Receber Bens Enviados`.
2. O sistema listará todas as Guias de Movimentação enviadas para sua unidade com status *Pendente*.
3. Localize a Guia desejada e clique no ícone **[Visualizar / Receber]**.
4. Confira item por item (conferência física da plaqueta de tombo e estado de conservação).
5. No campo **Localidade**, selecione a sala/ambiente exato onde cada bem ficará instalado.
6. Clique no botão **[Confirmar Recebimento]**.
7. O SIPAC atualizará a carga patrimonial e gerará o novo **Termo de Responsabilidade**, que deverá ser assinado eletronicamente pela nova chefia.

---

### Parte D — Estornar Movimentação Realizada por Erro
Se uma movimentação foi enviada por engano (unidade errada ou tombo incorreto), o remetente pode cancelá-la:

1. Acesse: `Patrimônio Móvel > Movimentações > Bens > Estornar Movimentação`.
2. Escolha o critério de busca:
   - Por **Número da Guia de Movimentação**; ou
   - Por **Número de Tombamento** do bem.
3. Clique em **[Buscar]**.
4. O sistema exibirá os dados da guia pendente.
5. Insira a justificativa do cancelamento no campo **Motivo do Estorno**.
6. Digite sua senha e clique em **[Estornar Movimentação]**.

> [!WARNING]
> O estorno só é possível **antes** que a unidade destinatária clique em *Confirmar Recebimento*. Se o destinatário já tiver recebido o bem, será necessário solicitar que ele faça uma nova transferência de devolução.

---

## 7. Perguntas Frequentes & Erros Comuns

> [!NOTE]
> **P: O bem já foi entregue fisicamente no outro setor, mas ainda consta no inventário da minha unidade. O que fazer?**  
> **R:** Isso ocorre porque a unidade de destino ainda não realizou o *Recebimento* no SIPAC. Contate a chefia do setor recebedor e solicite a homologação em `Movimentações > Bens > Receber Bens Enviados`.

> [!TIP]
> **P: A localidade (sala/laboratório) para onde quero enviar o bem não aparece na lista de opções. Como proceder?**  
> **R:** Acesse `Patrimônio Móvel > Localidades > Cadastrar Localidade` (ou solicite à chefia do setor correspondente o cadastro prévio da sala antes de realizar a transferência).

> [!CAUTION]
> **P: Nunca transporte bens permanentes entre campi ou prédios distintos sem a Guia de Movimentação impressa.**  
> **R:** A circulação de bens patrimoniais sem a respectiva guia institucional contraria as normas de controle patrimonial e pode gerar apuração de responsabilidade administrativa em caso de fiscalização, extravio ou sinistro.

---

## 8. Legislação & Normativas Vinculadas
- **Decreto Federal nº 9.373/2018:** Normas para desfazimento, cessão e movimentação de bens móveis da União.
- **Portaria Normativa IFAL de Gestão Patrimonial:** Regras sobre controle de inventário, carga patrimonial setorial e dever de guarda dos servidores.

