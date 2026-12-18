# Patrimônio Móvel — Termo de Acautelamento de Bens Móveis (Uso Temporário e Externo)

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-06`
- **Módulo SIPAC:** Patrimônio Móvel
- **Perfil Exigido:** 
  - **Abertura e Encerramento:** Chefia de Unidade / Gestor Patrimonial Setorial
  - **Aceite da Cautela:** Servidor Ativo Detentor ou Colaborador Externo formalmente autorizado (ex.: pesquisador, bolsista em projeto com anuência da chefia)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Normatizar e orientar o procedimento de **Acautelamento de Bens Móveis Permanentes** no SIPAC.

O acautelamento é o único instrumento legal que autoriza:
1. O uso exclusivo e temporário de um bem permanente por um servidor específico (ex.: notebooks corporativos, tablets, instrumentos de medição).
2. A **retirada de bens das dependências físicas do IFAL** para atividades externas de campo, eventos institucionais ou regime de teletrabalho.

> [!NOTE]
> Durante a vigência do termo, o bem **não perde o vínculo patrimonial com a sua unidade de origem**, mas a responsabilidade direta pela guarda, conservação, transporte e ressarcimento por eventuais danos ou extravios recai integralmente sobre o **servidor detentor da cautela**.

---

## 3. Pré-requisitos
- O bem deve estar tombado e alocado na carga patrimonial da unidade do gestor solicitante.
- O servidor recebedor (detentor) deve estar ativo nos quadros institucionais e com cadastro regular no SIPAC.
- Acordo prévio sobre as datas de entrega e devolução do equipamento.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
sequenceDiagram
    autonumber
    actor Chefia as Chefia da Unidade / Gestor Local
    participant SIPAC as Sistema SIPAC
    actor Servidor as Servidor Detentor da Cautela
    
    Chefia->>SIPAC: Acessa "Abrir Termo de Acautelamento"
    Chefia->>SIPAC: Informa Servidor Detentor, Datas (Entrega/Devolução) e Bens
    Chefia->>SIPAC: Confirma a abertura do termo
    Note over SIPAC: Cautela gerada com status "Pendente de Aceite"
    Chefia-->>Servidor: Entrega física do bem
    Servidor->>SIPAC: Acessa "Receber Cautela" no SIPAC
    Servidor->>SIPAC: Confere tombo, número de série e assina digitalmente o termo
    Note over SIPAC: Cautela ATIVA! Servidor responde juridicamente pela guarda
    Servidor-->>Chefia: Devolução física do bem ao término do prazo
    Chefia->>Chefia: Vistoria física e teste de funcionamento do equipamento
    Chefia->>SIPAC: Acessa "Devolver Bens Acautelados" e encerra o termo
    Note over SIPAC: Cautela concluída e baixada com sucesso!
```

---

## 5. Caminhos no Sistema
| Operação | Caminho no SIPAC |
| :--- | :--- |
| **Abrir Termo de Acautelamento** | `SIPAC > Módulos > Patrimônio Móvel > Acautelamento > Termo de Acautelamento > Cadastrar / Abrir Termo` |
| **Receber Cautela (Detentor)** | `SIPAC > Módulos > Patrimônio Móvel > Acautelamento > Termo de Acautelamento > Receber Cautela` *(ou Portal do Servidor > Patrimônio)* |
| **Devolver Bens Acautelados** | `SIPAC > Módulos > Patrimônio Móvel > Acautelamento > Termo de Acautelamento > Devolver Bens Acautelados` |
| **Consultar Termos de Cautela** | `SIPAC > Módulos > Patrimônio Móvel > Consultas > Movimentações > Termo de Acautelamento` |

---

## 6. Passo a Passo Ilustrado

### ETAPA 1 — Abertura do Termo de Acautelamento (Pela Chefia do Setor)
1. Acesse: `SIPAC > Módulos > Patrimônio Móvel > Acautelamento > Termo de Acautelamento > Cadastrar`.
2. Na tela de identificação, preencha os dados do responsável e prazos:
   - **Servidor Detentor:** Digite o nome ou matrícula SIAPE do servidor beneficiário.
   - **Unidade de Origem:** Setor detentor da carga.
   - **Localidade de Origem:** Sala ou laboratório onde o bem fica habitualmente.
   - **Data de Entrega e Data Prevista para Devolução.**
   - **Finalidade / Observações:** Descreva o motivo (teletrabalho, pesquisa de campo).
3. Clique em **[Continuar]**.
4. Filtre e adicione os bens ao termo.
5. Clique em **[Confirmar Abertura de Termo]**.

### ETAPA 2 — Aceite da Cautela (Pelo Servidor Detentor do Bem)
1. O servidor acessa: `SIPAC > Módulos > Patrimônio Móvel > Acautelamento > Termo de Acautelamento > Receber Cautela`.
2. Confira plaqueta, número de série e acessórios entregues.
3. Clique no botão **[Confirmar Recebimento / Assinar Termo]** com sua senha.

### ETAPA 3 — Devolução e Encerramento da Cautela
1. O servidor devolve fisicamente o equipamento à chefia.
2. A chefia realiza teste de funcionamento.
3. Acesse: `Patrimônio Móvel > Acautelamento > Termo de Acautelamento > Devolver Bens Acautelados`.
4. Registre o estado de conservação real e clique em **[Finalizar Devolução]**.

---

## 7. Perguntas Frequentes & Erros Comuns
> [!WARNING]
> **P: Termo com data de devolução vencida?**  
> **R:** Acesse o termo antes do vencimento e solicite a prorrogação no SIPAC para evitar bloqueios.

> [!CAUTION]
> **P: O bem foi roubado ou furtado durante o uso externo?**  
> **R:** Lavre imediatamente Boletim de Ocorrência policial e protocole processo formal no SIPAC.

---

## 8. Legislação & Normativas Vinculadas
- **Lei nº 8.112/1990 (Art. 116, VII):** Dever funcional do servidor de zelar pelo patrimônio público.
- **Decreto Federal nº 9.373/2018:** Guarda e responsabilidade de bens móveis federais.
