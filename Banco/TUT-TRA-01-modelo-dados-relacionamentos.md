# Modelo de Dados & Relacionamentos — Módulo de Transportes (SIPAC)

Este documento estabelece o mapeamento formal de engenharia reversa entre as rotinas operacionais de Transporte ([TUT-TRA-01](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-01-cadastrar-veiculo-frota.md) a [TUT-TRA-05](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/SIPAC/Transporte/TUT-TRA-05-cadastrar-multa.md)) e a arquitetura relacional de dados do SIPAC, extraído com base no diagrama [diagrama transporte.png](file:///c:/IFAL/Reitoria/SIPAC/Banco/diagrama%20transporte.png).

---

## 1. Visão Geral da Arquitetura do Esquema `transporte`

O subsistema de Transportes gerencia o ciclo integral da mobilidade institucional: gestão da frota sob `Frota → Veículo` (cadastro, alteração cadastral e retificação de Km), credenciamento de motoristas, atendimento de solicitações de viagens, controle de portaria (odômetro/combustível) e gestão de autos de infração e penalidades.

```mermaid
erDiagram
    MARCA_VEICULO ||--o{ MODELO_VEICULO : "possui (1:N)"
    MODELO_VEICULO ||--o{ VEICULO : "classifica (1:N)"
    COR_VEICULO ||--o{ VEICULO : "cor do bem (1:N)"
    GENERO_VEICULO ||--o{ VEICULO : "genero: sedan, suv, van (1:N)"
    TIPO_PROPRIEDADE_VEICULO ||--o{ VEICULO : "proprio, locado, cedido (1:N)"
    
    VEICULO ||--o{ HISTORICO_ODOMETRO : "registra retificacoes auditadas de km (1:N)"
    VEICULO ||--o{ REQUISICAO_TRANSPORTE : "alocado na viagem (1:N)"
    MOTORISTA ||--o{ REQUISICAO_TRANSPORTE : "escala de condutor (1:N)"
    REQUISICAO_TRANSPORTE ||--o{ PASSAGEIRO_DESLOCAMENTO : "relacao de passageiros (1:N)"
    REQUISICAO_TRANSPORTE ||--o{ SAIDA_RETORNO : "controle de odometro (1:1)"
    
    VEICULO ||--o{ MULTA : "veiculo autuado (1:N)"
    MOTORISTA ||--o{ MULTA : "condutor infrator identificado (1:N)"
    ORGAO_AUTUADOR ||--o{ MULTA : "orgao emissor: PRF, DETRAN, SMTT (1:N)"

    VEICULO {
        bigint id_veiculo PK "Identificador único do veículo"
        varchar placa "Placa padrão Mercosul ou antigo"
        varchar renavam "Código RENAVAM"
        varchar chassi "Número de chassi"
        int ano_fabricacao "Ano de fabricação"
        int ano_modelo "Ano do modelo"
        bigint id_modelo FK "Modelo e montadora"
        bigint id_cor FK "Cor do veículo"
        bigint id_genero FK "Gênero: Passeio, Van, Ônibus"
        bigint id_tipo_propriedade FK "Próprio, Locado, Cedido"
        bigint id_unidade_alocada FK "Campus / Unidade responsável"
        int odometro_atual "Quilometragem acumulada"
        boolean ativo "Status operacional do veículo"
        text observacao "Apólice de seguro e contratos"
    }

    HISTORICO_ODOMETRO {
        bigint id_historico PK "Identificador da alteração de Km"
        bigint id_veiculo FK "Veículo retificado"
        int odometro_anterior "Quilometragem anterior no sistema"
        int odometro_novo "Nova quilometragem aferida"
        date data_alteracao "Data da leitura física"
        timestamp data_cadastro "Momento da gravação do log"
        bigint id_usuario FK "Operador/Gestor responsável"
        text motivo "Justificativa circunstanciada obrigatória"
    }

    MOTORISTA {
        bigint id_motorista PK "Identificador do condutor"
        bigint id_servidor FK "Servidor SIPAC / SIAPE"
        varchar cnh_numero "Número de registro da CNH"
        varchar cnh_categoria "Categoria: B, C, D ou E"
        date cnh_validade "Data de vencimento da CNH"
        varchar tipo_vinculo "Efetivo ou Terceirizado"
        boolean ativo "Disponibilidade para escala"
    }

    REQUISICAO_TRANSPORTE {
        bigint id_requisicao PK "Identificador da reserva"
        int numero "Número sequencial anual"
        int ano "Ano da requisição"
        bigint id_unidade_requisitante FK "Unidade que solicitou"
        bigint id_usuario_requisitante FK "Servidor solicitante"
        timestamp data_saida_prevista "Previsão de saída"
        timestamp data_retorno_prevista "Previsão de regresso"
        varchar destino "Cidade e itinerário"
        text justificativa "Motivação do serviço público"
        varchar status "SOLICITADA, AUTORIZADA, NEGADA, FINALIZADA"
        bigint id_veiculo FK "Veículo oficial alocado"
        bigint id_motorista FK "Motorista escalado"
        text motivo_negativa "Justificativa obrigatória se indeferida"
    }

    SAIDA_RETORNO {
        bigint id_deslocamento PK "Controle de portaria"
        bigint id_requisicao FK "Reserva atendida"
        timestamp data_saida_real "Horário de saída da garagem"
        int odometro_saida "Quilometragem na saída"
        varchar nivel_combustivel_saida "Nível do tanque na saída"
        timestamp data_retorno_real "Horário de retorno à garagem"
        int odometro_retorno "Quilometragem na devolução"
        varchar nivel_combustivel_retorno "Nível do tanque no retorno"
        int km_percorrido "Total apurado: Retorno - Saída"
        text ocorrencias_avarias "Registro de sinistros / avarias"
    }

    MULTA {
        bigint id_multa PK "Identificador da autuação"
        bigint id_veiculo FK "Veículo multado"
        bigint id_motorista FK "Condutor identificado"
        varchar auto_infracao "Número do auto de infração"
        bigint id_orgao_autuador FK "DETRAN, PRF, DNIT, SMTT"
        timestamp data_hora_infracao "Momento do cometimento"
        varchar local_infracao "Logradouro e km da rodovia"
        numeric valor_multa "Valor em reais"
        date data_vencimento "Vencimento do boleto"
        varchar status_multa "AUTUADA, EM_RECURSO, PAGA, CANCELADA"
    }
```

---

## 2. Dicionário das Tabelas Principais do Módulo

### 2.1 Tabela `transporte.veiculo`
Cadastra e mantém os dados físicos e cadastrais de cada veículo da frota do IFAL.
- `id_veiculo` (PK): Identificador sequencial.
- `placa`: Chave alternativa para buscas no sistema e cruzamento com multas.
- `odometro_atual`: Atualizado automaticamente a cada retorno de deslocamento finalizado.

### 2.2 Tabela `transporte.requisicao_transporte`
Centraliza a tramitação das reservas de veículos entre a unidade requisitante e o Setor de Transportes.
- Regra de negócio crítica: Quando o campo `status` recebe `'NEGADA'`, uma trava lógica impede nova reabertura do registro, preservando a auditoria dos despachos administrativos.

### 2.3 Tabela `transporte.saida_retorno`
Garante a integridade do odômetro institucional e o cálculo auditável dos quilômetros percorridos por deslocamento.
- Restrição de validação: `CHECK (odometro_retorno >= odometro_saida)`.

### 2.4 Tabela `transporte.historico_odometro` (Opção Alterar Km)
Registra auditoria de retificações manuais de hodômetro do veículo para casos de troca de velocímetro ou correções operacionais.
- `id_historico` (PK): Identificador sequencial.
- `id_veiculo` (FK): Veículo auditado.
- `odometro_anterior`: Km registrado no sistema antes do ajuste.
- `odometro_novo`: Km físico aferido e retificado.
- `data_alteracao`: Data da observação física.
- `data_cadastro`: Timestamp do momento exato do lançamento sistêmico.
- `id_usuario` (FK): Gestor que autorizou a retificação.
- `motivo`: Justificativa circunstanciada para os órgãos de controle interno e externo.


