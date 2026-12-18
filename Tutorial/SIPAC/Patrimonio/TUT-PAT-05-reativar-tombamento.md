# Patrimônio Móvel — Reativação de Tombamento de Bens Móveis

## 1. Identificação da Rotina
- **Código:** `TUT-PAT-05`
- **Módulo SIPAC:** Patrimônio Móvel
- **Perfil Exigido:** Agente de Patrimônio / Gestor de Patrimônio da Reitoria ou Campus (Servidor Ativo ou Colaborador Externo formalmente autorizado pela autoridade patrimonial)
- **Versão do Sistema / Data:** Versão SIPAC IFAL / 2026-11-10

---

## 2. Objetivo
Normatizar e orientar o procedimento de reintegração de bens móveis permanentes ao acervo ativo do IFAL cujo tombamento tenha sido cancelado ou baixado indevidamente no passado.

### Casos Típicos de Aplicação:
1. **Localização em Inventário Físico:** Bem que havia sido dado como extraviado/cancelado e que foi localizado por comissão de inventário.
2. **Reversão Administrativa de Baixa:** Cancelamento de processo de desfazimento ou decisão após sindicância.
3. **Retorno de Cessão:** Retorno de bem cedido temporariamente a outro órgão público.

---

## 3. Pré-requisitos
- Perfil específico de **Gestor de Patrimônio**.
- Processo Administrativo contendo laudo técnico de reincorporação e autorização da Direção de Administração / PROAD.
- Conhecimento do número do tombamento original ou número do processo de baixa/cancelamento.

---

## 4. Diagrama de Fluxo (Mermaid)
```mermaid
flowchart TD
    A([Início: Bem Cancelado/Baixado Localizado]) --> B[Processo Administrativo de Reincorporação]
    B --> C[Acessar: Bens > Tombamento > Reativar Tombamento]
    C --> D[Buscar pelo Tombamento Original Cancelado]
    D --> E[Revalidar Unidade de Alocação e Localidade/Sala]
    E --> F[Atualizar Estado de Conservação Físico]
    F --> G[Inserir Justificativa e Número do Processo]
    G --> H[Digitar Senha de Confirmação]
    H --> I[Confirmar Reativação]
    I --> J[Emitir Novo Termo de Responsabilidade]
    J --> K[Reimprimir Etiqueta Patrimonial se necessário]
    K --> L([Fim: Carga Reintegrada ao Acervo Ativo])
```

---

## 5. Caminho no Sistema
> **SIPAC** > **Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Reativar Tombamento**

---

## 6. Passo a Passo Ilustrado

### Passo 1 — Localização do Bem Cancelado / Inativo
1. Acesse: `SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Reativar Tombamento`.
2. Informe o **Número do Tombamento** original (sequencial de 10 dígitos) ou o **Número do Processo**.
3. Clique em **[Buscar]**.
4. O sistema listará os bens baixados ou cancelados correspondentes.
5. Selecione o item e clique em **[Continuar]**.

### Passo 2 — Atualização da Carga e Destinação Física
Como o bem está retornando ao acervo ativo da instituição, é obrigatório redefinir a responsabilidade e o local de guarda:

| Campo | Obrigatório? | Descrição / Instrução |
| :--- | :---: | :--- |
| **Unidade de Alocação** | Sim | Selecione o setor/campus onde o bem passará a ficar alocado. |
| **Localidade (Sala / Bloco)** | Sim | Sala, laboratório ou bloco físico onde o equipamento ficará disponível. |
| **Responsável** | Sim | Chefia ou servidor ativo detentor da nova guarda patrimonial. |
| **Estado de Conservação** | Sim | Selecione: *Bom*, *Ocioso*, *Recuperável*, *Antieconômico* ou *Irrecuperável*. |
| **Processo de Reativação** | Sim | Número do processo que fundamenta a reintegração do bem. |
| **Justificativa** | Sim | Motivo formal da reativação (ex.: *Bem localizado pela Comissão de Inventário Anual*). |

### Passo 3 — Confirmação e Novo Termo de Responsabilidade
1. Digite sua **Senha de Usuário** para autenticação digital.
2. Clique no botão **[Confirmar Reativação]**.
3. O sistema emitirá a mensagem de sucesso e gerará automaticamente:
   - **Comprovante de Reativação de Tombamento:** Histórico detalhado da reintegração.
   - **Novo Termo de Responsabilidade:** Que deverá ser assinado eletronicamente pela chefia da nova unidade alocada.
4. Caso a plaqueta física original tenha sido removida ou danificada, clique em **[Imprimir Etiquetas]** para afixação no equipamento.

---

## 7. Perguntas Frequentes & Erros Comuns

> [!NOTE]
> **P: O número de tombamento muda após a reativação?**  
> **R:** **Não.** O SIPAC mantém exatamente o mesmo número de tombamento histórico original, preservando toda a rastreabilidade contábil e documental do bem.

> [!TIP]
> **P: O que acontece com a depreciação acumulada do bem?**  
> **R:** O sistema recalcula o valor contábil líquido atualizado considerando a vida útil remanescente do bem a partir da data de reativação.

---

## 8. Legislação & Normativas Vinculadas
- **Lei Federal nº 4.320/1964:** Controle patrimonial e reincorporação de ativos públicos.
- **Decreto Federal nº 9.373/2018:** Guarda, conservação e destinação de bens móveis federais.
- **Instruções Normativas da Secretaria de Gestão e Inovação (MGI):** Procedimentos de conciliação e reintegração contábil no SIAFI.

