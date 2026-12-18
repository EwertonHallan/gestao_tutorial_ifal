// Base de Dados Centralizada dos Tutoriais e Roteiros Oficiais do SIPAC IFAL

const FLUXOS = {
  "TUT-PAT-01": {
    titulo: "TUT-PAT-01 — Tombamento Manual de Bens Móveis",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Tombar Bens > Outros Tipos de Entrada",
    passos: [
      {
        nome: "Passo 1: Dados da Entrada",
        telaTitulo: "Informações Gerais da Entrada do Bem",
        instrucao: "Nesta etapa inicial, informe a origem jurídica do bem que está sendo incorporado ao patrimônio do IFAL.",
        campos: [
          { label: "Tipo de Entrada", tipo: "select", obrigatorio: true, valor: "Doação", opcoes: ["Doação", "Cessão", "Incorporação", "Permuta", "Restituição de Bem"], ajuda: "Selecione o motivo pelo qual o bem ingressou no IFAL sem ser por compra direta.", exemplo: "Doação", colBanco: "patrimonio.bem.id_tipo_entrada (FK -> tipo_entrada_bem)" },
          { label: "Número do Processo", tipo: "text", obrigatorio: true, valor: "23041.015482/2026-11", ajuda: "Número do processo formal autuado no Protocolo do SIPAC que autorizou a entrada.", exemplo: "23041.XXXXXX/2026-XX", colBanco: "patrimonio.bem.ano_doc_discarv (VARCHAR)" },
          { label: "Fornecedor / Doador", tipo: "text", obrigatorio: true, valor: "00.394.460/0058-87 — INSTITUTO FEDERAL DE ALAGOAS", ajuda: "Razão social ou CNPJ/CPF do doador ou cedente do item.", exemplo: "Nome da Empresa ou Doador", colBanco: "patrimonio.bem.id_doador (FK -> doador)" },
          { label: "Data de Entrada", tipo: "text", obrigatorio: true, valor: "10/11/2026", ajuda: "Data em que o bem chegou fisicamente na instituição.", exemplo: "DD/MM/AAAA", colBanco: "patrimonio.bem.data_tombamento (DATE)" },
          { label: "Valor Total da Entrada (R$)", tipo: "text", obrigatorio: true, valor: "4.850,00", ajuda: "Valor monetário total constante no termo de doação ou laudo de avaliação.", exemplo: "4.850,00", colBanco: "patrimonio.bem.valor (NUMERIC 15,2)" }
        ],
        alerta: "Não é possível prosseguir sem o número do processo formal cadastrado no SIPAC.",
        proximo: 1
      },
      {
        nome: "Passo 2: Cadastro do Bem",
        telaTitulo: "Inserção e Especificações dos Bens a Tombar",
        instrucao: "Especifique os itens que compõem o lote. Você pode cadastrar múltiplos itens consecutivamente.",
        campos: [
          { label: "Grupo de Material", tipo: "select", obrigatorio: true, valor: "52.35 - EQUIPAMENTOS DE PROCESSAMENTO DE DADOS", opcoes: ["52.35 - EQUIPAMENTOS DE PROCESSAMENTO DE DADOS", "52.42 - MOBILIÁRIO EM GERAL", "52.34 - APARELHOS DE MEDIÇÃO"], ajuda: "Conta contábil oficial que categoriza o item.", exemplo: "52.35 - EQUIPAMENTOS DE TIC", colBanco: "patrimonio.bem.id_material (FK -> catalogo.material)" },
          { label: "Denominação do Bem", tipo: "text", obrigatorio: true, valor: "MICROCOMPUTADOR NOTEBOOK", ajuda: "Nome padrão do material conforme o Catálogo (CATMAT).", exemplo: "MICROCOMPUTADOR PORTÁTIL", colBanco: "patrimonio.bem.denominacao (VARCHAR)" },
          { label: "Estado de Conservação", tipo: "select", obrigatorio: true, valor: "NOVO", opcoes: ["NOVO", "BOM", "OCIOSO", "RECUPERÁVEL"], ajuda: "Condição física do equipamento no momento da entrada.", exemplo: "NOVO ou BOM", colBanco: "patrimonio.bem.id_estado_conservacao (FK)" },
          { label: "Valor Unitário (R$)", tipo: "text", obrigatorio: true, valor: "4.850,00", ajuda: "Valor individual de cada unidade.", exemplo: "4.850,00", colBanco: "patrimonio.bem.valor_atual (NUMERIC 15,2)" },
          { label: "Número de Série", tipo: "text", obrigatorio: false, valor: "BRG-98472-LTP", ajuda: "Número de série de fábrica do fabricante (essencial para TI).", exemplo: "SN12345678", colBanco: "patrimonio.bem.numero_serie (VARCHAR)" }
        ],
        tabelaExtra: {
          titulo: "Bens Inseridos na Operação de Tombamento",
          colunas: ["Nº Provisório", "Denominação", "Estado", "Valor (R$)", "Ações"],
          linhas: [
            ["Item 1", "MICROCOMPUTADOR NOTEBOOK (SN: BRG-98472-LTP)", "NOVO", "R$ 4.850,00", "✅ Inserido"]
          ]
        },
        alerta: "Ao tombar equipamentos idênticos, a quantidade gera números de tombos sequenciais automáticos.",
        proximo: 2
      },
      {
        nome: "Passo 3: Termo & Finalização",
        telaTitulo: "Minuta do Termo de Responsabilidade & Confirmação",
        instrucao: "Confira a destinação final da carga patrimonial e emita as etiquetas de identificação física.",
        campos: [
          { label: "Unidade de Alocação", tipo: "text", obrigatorio: true, valor: "11.00.43.01 - COORDENAÇÃO DE TECNOLOGIA DA INFORMAÇÃO", ajuda: "Setor onde o bem ficará fisicamente alocado.", exemplo: "Código e Nome do Setor", colBanco: "patrimonio.termo_responsabilidade.id_unidade_responsavel (FK)" },
          { label: "Localidade (Sala / Bloco)", tipo: "text", obrigatorio: true, valor: "SALA 102 - NÚCLEO DE SUPORTE", ajuda: "Espaço físico exato na tabela local_bem.", exemplo: "Sala ou Laboratório", colBanco: "patrimonio.bem.id_local (FK -> local_bem)" },
          { label: "Servidor Responsável", tipo: "text", obrigatorio: true, valor: "JOÃO DA SILVA (SIAPE 1894521) - CHEFE DO SETOR", ajuda: "Titular da chefia que assinará digitalmente a carga do bem.", exemplo: "Nome da Chefia Atual", colBanco: "patrimonio.termo_responsabilidade.id_servidor_responsavel (FK)" },
          { label: "Número de Tombo Gerado", tipo: "text", obrigatorio: true, valor: "0000085412 (10 dígitos)", ajuda: "Número patrimonial definitivo gerado pelo SIPAC.", exemplo: "00000XXXXX", colBanco: "patrimonio.bem.num_tombamento (UNIQUE / NOT NULL)" }
        ],
        alerta: "Após clicar em 'Confirmar Tombamento', clique imediatamente em 'Imprimir Etiquetas' para colar a plaqueta no bem físico.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-02": {
    titulo: "TUT-PAT-02 — Transferência de Bens Móveis",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Movimentações > Bens > Transferência > Enviar Bens",
    passos: [
      {
        nome: "Passo 1: Destino da Transferência",
        telaTitulo: "Definição do Destino e Tipo de Movimentação",
        instrucao: "Indique para qual setor e para qual sala o bem está sendo transferido.",
        campos: [
          { label: "Tipo de Movimentação", tipo: "select", obrigatorio: true, valor: "Transferência", opcoes: ["Transferência", "Recolhimento"], ajuda: "Transferência definitiva entre setores.", exemplo: "Transferência", colBanco: "patrimonio.movimentacao_bem.id_tipo_movimentacao (FK)" },
          { label: "Unidade de Destino", tipo: "text", obrigatorio: true, valor: "11.00.43.05 - COORDENAÇÃO DO CURSO DE INFORMÁTICA", ajuda: "Setor recebedor do equipamento.", exemplo: "Código da Unidade", colBanco: "patrimonio.movimentacao_bem.id_unidade_destino (FK)" },
          { label: "Localidade de Destino", tipo: "text", obrigatorio: true, valor: "SALA 104 - LABORATÓRIO DE HARDWARE", ajuda: "Espaço físico exato onde o item ficará instalado.", exemplo: "Laboratório ou Sala", colBanco: "patrimonio.movimentacao_bem.id_local_destino (FK -> local_bem)" }
        ],
        alerta: "Se a sala de destino não aparecer na lista, solicite o cadastro prévio em 'Localidades > Cadastrar Localidade'.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-03": {
    titulo: "TUT-PAT-03 — Consulta Geral e Inventário da Unidade",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Relatórios > Bens > Inventário",
    passos: [
      {
        nome: "Passo 1: Filtros de Inventário",
        telaTitulo: "Extração do Inventário da Carga Setorial",
        instrucao: "Emita o relatório de conferência de bens da unidade em PDF ou Planilha.",
        campos: [
          { label: "Unidade", tipo: "text", obrigatorio: true, valor: "11.00.43.01 - COORDENAÇÃO DE TI", ajuda: "Sua unidade organizacional.", exemplo: "Nome da Unidade", colBanco: "patrimonio.bem.id_unidade_resp_atual" },
          { label: "Formato de Saída", tipo: "select", obrigatorio: true, valor: "PLANILHA (EXCEL)", opcoes: ["PLANILHA (EXCEL)", "RELATÓRIO PDF"], ajuda: "Planilha para auditoria ou PDF para assinatura.", exemplo: "Excel ou PDF", colBanco: "Visualização" }
        ],
        alerta: "Utilize a planilha para bipar os itens antes de fechar o inventário no sistema.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-04": {
    titulo: "TUT-PAT-04 — Cancelamento de Tombamento",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Cancelar Tombamento",
    passos: [
      {
        nome: "Passo 1: Cancelar Tombamento Indevido",
        telaTitulo: "Anulação de Tombamento Cadastrado com Erro",
        instrucao: "Utilize esta tela quando um bem tiver sido cadastrado em duplicidade ou com dados fiscais errados.",
        campos: [
          { label: "Número do Tombamento (10 dígitos)", tipo: "text", obrigatorio: true, valor: "0000078120", ajuda: "Número da plaqueta do bem cadastrado por engano.", exemplo: "00000XXXXX", colBanco: "patrimonio.bem.num_tombamento (Filtro)" },
          { label: "Processo Administrativo", tipo: "text", obrigatorio: true, valor: "23041.009841/2026-44", ajuda: "Processo SIPAC que autorizou formalmente o cancelamento.", exemplo: "23041.XXXXXX/2026-XX", colBanco: "patrimonio.bem.ano_doc_discarv (Justificativa)" },
          { label: "Motivo do Cancelamento", tipo: "textarea", obrigatorio: true, valor: "Cadastro em duplicidade com o tombo 0000078119 decorrente da Nota Fiscal 1245.", ajuda: "Texto explícito com a justificativa para fins de auditoria.", exemplo: "Justificativa minuciosa", colBanco: "patrimonio.movimentacao_bem.observacao" }
        ],
        alerta: "O cancelamento estorna o valor financeiro do RMB contábil. Certifique-se de que o bem não possui transferências pendentes.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-05": {
    titulo: "TUT-PAT-05 — Reativação de Tombamento",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Reativar Tombamento",
    passos: [
      {
        nome: "Passo 1: Localizar e Reintegrar",
        telaTitulo: "Reintegração de Bem ao Acervo Ativo",
        instrucao: "Restaure um bem cancelado ou baixado por engano ou localizado pela comissão de inventário.",
        campos: [
          { label: "Tombamento Original Cancelado", tipo: "text", obrigatorio: true, valor: "0000078120", ajuda: "Número da plaqueta histórica que voltará a ficar ativa.", exemplo: "00000XXXXX", colBanco: "patrimonio.bem.num_tombamento" },
          { label: "Nova Unidade de Alocação", tipo: "text", obrigatorio: true, valor: "11.00.43.01 - COORDENAÇÃO DE TI", ajuda: "Setor onde o bem ficará agora.", exemplo: "Código do Setor", colBanco: "patrimonio.bem.id_unidade_resp_atual (FK)" },
          { label: "Nova Localidade (Sala)", tipo: "text", obrigatorio: true, valor: "SALA 103 - SUPORTE TÉCNICO", ajuda: "Sala física onde o equipamento foi encontrado.", exemplo: "Sala", colBanco: "patrimonio.bem.id_local (FK -> local_bem)" },
          { label: "Processo de Reativação", tipo: "text", obrigatorio: true, valor: "23041.011245/2026-99", ajuda: "Processo da comissão de inventário.", exemplo: "Processo SIPAC", colBanco: "patrimonio.bem.ano_doc_discarv" }
        ],
        alerta: "O número de tombamento não muda; o histórico de cancelamento e reativação fica registrado para auditoria.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-06": {
    titulo: "TUT-PAT-06 — Termo de Acautelamento (Uso Externo)",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Acautelamento > Termo de Acautelamento > Cadastrar",
    passos: [
      {
        nome: "Passo 1: Dados do Servidor & Prazo",
        telaTitulo: "Abertura de Termo de Acautelamento de Bens",
        instrucao: "Procedimento obrigatório para servidores levarem notebooks ou equipamentos para casa/trabalho externo.",
        campos: [
          { label: "Servidor Detentor", tipo: "text", obrigatorio: true, valor: "MARIA OLIVEIRA (SIAPE 2045192) - DOCENTE", ajuda: "Servidor que responderá pela guarda individual do bem.", exemplo: "Nome ou Matrícula SIAPE", colBanco: "patrimonio.cautela.id_usuario (FK -> rh.servidor)" },
          { label: "Data Prevista para Devolução", tipo: "text", obrigatorio: true, valor: "10/12/2026", ajuda: "Data limite para restituir o bem ao setor.", exemplo: "DD/MM/AAAA", colBanco: "patrimonio.cautela.data_fechamento_prevista (DATE)" }
        ],
        alerta: "Após o cadastro pela chefia, o servidor deve entrar no SIPAC e clicar em 'Receber Cautela' para assinar digitalmente.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-07": {
    titulo: "TUT-PAT-07 — Cadastro e Listagem da Comissão de Inventário",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Inventário > Comissão de Inventário > Cadastrar Comissão",
    passos: [
      {
        nome: "Passo 1: Portaria e Vigência",
        telaTitulo: "Cadastrar Comissão de Inventário Anual",
        instrucao: "Registre os dados da portaria institucional do Reitor que autoriza os trabalhos da comissão.",
        campos: [
          { label: "Ano de Referência", tipo: "text", obrigatorio: true, valor: "2026", ajuda: "Exercício do inventário anual.", exemplo: "2026", colBanco: "patrimonio.comissao_inventario.ano" },
          { label: "Número da Portaria", tipo: "text", obrigatorio: true, valor: "PORTARIA Nº 342/2026 - GR/IFAL", ajuda: "Ato formal publicado no boletim de serviço.", exemplo: "Portaria GR/IFAL", colBanco: "patrimonio.comissao_inventario.numero_portaria" },
          { label: "Data de Início", tipo: "text", obrigatorio: true, valor: "01/10/2026", ajuda: "Início dos trabalhos da comissão.", exemplo: "DD/MM/AAAA", colBanco: "patrimonio.comissao_inventario.data_inicio" },
          { label: "Data Prevista de Fim", tipo: "text", obrigatorio: true, valor: "31/12/2026", ajuda: "Término legal da vigência.", exemplo: "DD/MM/AAAA", colBanco: "patrimonio.comissao_inventario.data_fim" }
        ],
        alerta: "Sem comissão com vigência válida, o sistema não permite abrir levantamentos de salas.",
        proximo: 1
      },
      {
        nome: "Passo 2: Membros da Comissão",
        telaTitulo: "Designação de Presidente e Integrantes da Comissão",
        instrucao: "Associe os servidores que terão poderes para abrir e finalizar contagens de bens.",
        campos: [
          { label: "Servidor Selecionado", tipo: "text", obrigatorio: true, valor: "CARLOS ALBERTO MENEZES (SIAPE 1765432)", ajuda: "Servidor ativo efetivo do IFAL.", exemplo: "Nome ou Matrícula", colBanco: "patrimonio.membro_comissao.id_servidor (FK)" },
          { label: "Papel na Comissão", tipo: "select", obrigatorio: true, valor: "PRESIDENTE", opcoes: ["PRESIDENTE", "MEMBRO TITULAR", "SECRETÁRIO"], ajuda: "Função desempenhada nos relatórios.", exemplo: "PRESIDENTE", colBanco: "patrimonio.membro_comissao.papel" }
        ],
        tabelaExtra: {
          titulo: "Membros Habilitados na Comissão 2026",
          colunas: ["SIAPE", "Nome do Servidor", "Papel", "Status"],
          linhas: [
            ["1765432", "CARLOS ALBERTO MENEZES", "PRESIDENTE", "✅ Ativo"],
            ["1984210", "ANA PAULA FERREIRA", "MEMBRO TITULAR", "✅ Ativo"],
            ["2109843", "ROBERTO LIMA DA SILVA", "MEMBRO TITULAR", "✅ Ativo"]
          ]
        },
        alerta: "Ao menos um Presidente deve ser cadastrado obrigatoriamente.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-08": {
    titulo: "TUT-PAT-08 — Levantamento Patrimonial (Lançamento da Localização do Bem)",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Inventário > Levantamento Patrimonial > Lançar Bens",
    passos: [
      {
        nome: "Passo 1: Abertura da Sala",
        telaTitulo: "Seleção do Recinto para Conferência In Loco",
        instrucao: "Identifique a unidade gestora e a dependência/sala que será conferida fisicamente.",
        campos: [
          { label: "Comissão Responsável", tipo: "select", obrigatorio: true, valor: "COMISSÃO 2026 - PORTARIA 342/2026", opcoes: ["COMISSÃO 2026 - PORTARIA 342/2026"], ajuda: "Comissão vigente.", exemplo: "Comissão 2026", colBanco: "patrimonio.levantamento_patrimonial.id_comissao (FK)" },
          { label: "Unidade Auditada", tipo: "text", obrigatorio: true, valor: "11.00.43.01 - COORDENAÇÃO DE TI", ajuda: "Unidade da carga.", exemplo: "Nome do Setor", colBanco: "patrimonio.levantamento_patrimonial.id_unidade" },
          { label: "Localidade (Sala Física)", tipo: "text", obrigatorio: true, valor: "SALA 202 - LABORATÓRIO DE ROBÓTICA", ajuda: "Espaço físico exato onde os bens estão dispostos.", exemplo: "Sala ou Laboratório", colBanco: "patrimonio.levantamento_patrimonial.id_local (FK -> local_bem)" }
        ],
        alerta: "Cada sala deve ser aberta, contada e posteriormente finalizada.",
        proximo: 1
      },
      {
        nome: "Passo 2: Coleta de Tombos (10 Dígitos)",
        telaTitulo: "Bipagem e Registro Físico de Tombamentos",
        instrucao: "Digite ou bipe o número do tombo. Lembre-se: o SIPAC exige estritamente 10 dígitos.",
        campos: [
          { label: "Número do Tombamento (10 Dígitos)", tipo: "text", obrigatorio: true, valor: "0000065412", ajuda: "Complete com zeros à esquerda se a etiqueta tiver menos dígitos.", exemplo: "00000XXXXX", colBanco: "patrimonio.item_levantamento.num_tombamento" },
          { label: "Estado Físico Encontrado", tipo: "select", obrigatorio: true, valor: "BOM", opcoes: ["NOVO", "BOM", "OCIOSO", "RECUPERÁVEL", "ANTIECONÔMICO", "IRRECUPERÁVEL"], ajuda: "Condição constatada no local.", exemplo: "BOM", colBanco: "patrimonio.item_levantamento.id_estado_conservacao" }
        ],
        tabelaExtra: {
          titulo: "Bens Contados na SALA 202 nesta Sessão",
          colunas: ["Tombo", "Denominação", "Local Cadastrado", "Diagnóstico"],
          linhas: [
            ["0000065412", "IMPRESSORA LASER HP", "SALA 202", "🟢 Confirmado no Local"],
            ["0000085412", "MICROCOMPUTADOR NOTEBOOK", "SALA 102", "🟡 Sobra (Pertence à Sala 102)"]
          ]
        },
        alerta: "Bens que pertencem a outra sala serão registrados como Sobra para permitir posterior regularização.",
        proximo: 2
      },
      {
        nome: "Passo 3: Registro de Bens Sem Tombo",
        telaTitulo: "Relatar Bens Encontrados Sem Plaqueta de Identificação",
        instrucao: "Encontrou um equipamento sem placa? Não invente número: use a rotina de relato sem tombamento.",
        campos: [
          { label: "Descrição do Item", tipo: "text", obrigatorio: true, valor: "ESTABILIZADOR DE TENSÃO 1000VA BIVOLT", ajuda: "Características visuais e modelo.", exemplo: "Nome e características", colBanco: "patrimonio.item_sem_tombamento.descricao" },
          { label: "Número de Série de Fábrica", tipo: "text", obrigatorio: false, valor: "EST-2023-9988", ajuda: "Serial gravado no chassi do fabricante.", exemplo: "Serial Number", colBanco: "patrimonio.item_sem_tombamento.numero_serie" },
          { label: "Marca / Fabricante", tipo: "text", obrigatorio: false, valor: "SMS", ajuda: "Fabricante do equipamento.", exemplo: "Marca", colBanco: "patrimonio.item_sem_tombamento.marca" }
        ],
        alerta: "Os itens sem tombo alimentarão o Relatório de Pendências para providência de tombamento manual posterior.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-09": {
    titulo: "TUT-PAT-09 — Processamento do Levantamento Patrimonial",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Inventário > Levantamento Patrimonial > Processar Levantamento",
    passos: [
      {
        nome: "Passo 1: Conferência de Salas",
        telaTitulo: "Painel de Fechamento das Salas da Unidade",
        instrucao: "Verifique se todas as dependências físicas foram devidamente visitadas e finalizadas.",
        campos: [
          { label: "Unidade Selecionada", tipo: "text", obrigatorio: true, valor: "11.00.43.01 - COORDENAÇÃO DE TI", ajuda: "Setor cuja carga está sendo fechada.", exemplo: "Nome da Unidade", colBanco: "patrimonio.levantamento_patrimonial.id_unidade" },
          { label: "Status Geral do Levantamento", tipo: "text", obrigatorio: true, valor: "TODAS AS 08 SALAS FINALIZADAS (100%)", ajuda: "Condição indispensável para liberação do processamento.", exemplo: "100% Concluído", colBanco: "patrimonio.levantamento_patrimonial.status" }
        ],
        alerta: "Caso haja alguma sala com status 'Em Andamento', o botão de processamento permanecerá desabilitado.",
        proximo: 1
      },
      {
        nome: "Passo 2: Conciliação e Efetivação",
        telaTitulo: "Processamento Automático e Atualização do Banco",
        instrucao: "Ao confirmar, o SIPAC atualiza a localização física de todos os bens encontrados na tabela patrimonio.bem.",
        campos: [
          { label: "Bens Localizados e Confirmados", tipo: "text", obrigatorio: false, valor: "142 BENS", ajuda: "Itens que mantêm sua sala original.", exemplo: "Quantidade", colBanco: "patrimonio.bem.id_local" },
          { label: "Bens com Localidade Atualizada", tipo: "text", obrigatorio: false, valor: "18 BENS", ajuda: "Itens que mudaram de sala e foram atualizados automaticamente.", exemplo: "Quantidade", colBanco: "patrimonio.bem.id_local" },
          { label: "Bens com Pendência de Falta", tipo: "text", obrigatorio: false, valor: "02 BENS", ajuda: "Itens não achados em nenhuma sala vistoriada.", exemplo: "Quantidade", colBanco: "patrimonio.levantamento_pendencia" }
        ],
        alerta: "O processamento consolida a posição física do exercício patrimonial e emite as notificações aos responsáveis.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-10": {
    titulo: "TUT-PAT-10 — Relatórios do Levantamento Patrimonial",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Inventário > Levantamento Patrimonial > Relatórios",
    passos: [
      {
        nome: "Passo 1: Seleção de Relatórios",
        telaTitulo: "Emissão de Relatórios de Auditoria e Auditoria Físico-Sistêmica",
        instrucao: "Selecione o tipo de demonstrativo para apuração de faltas, sobras ou regularização.",
        campos: [
          { label: "Relatório Desejado", tipo: "select", obrigatorio: true, valor: "RELATÓRIO DE FALTAS (BENS NÃO LOCALIZADOS)", opcoes: ["RELATÓRIO DE FALTAS (BENS NÃO LOCALIZADOS)", "RELATÓRIO DE SOBRAS (BENS DE OUTRAS SALAS)", "RELATÓRIO DE BENS SEM TOMBAMENTO", "FOLHA DE SALA CONFERIDA", "RELATÓRIO GERAL DO INVENTÁRIO"], ajuda: "Demonstrativo a ser extraído.", exemplo: "Faltas ou Sobras", colBanco: "Relatório" },
          { label: "Unidade", tipo: "text", obrigatorio: true, valor: "11.00.43.01 - COORDENAÇÃO DE TI", ajuda: "Unidade inventariada.", exemplo: "Unidade", colBanco: "comum.unidade" }
        ],
        tabelaExtra: {
          titulo: "Demonstrativo de Faltas Apuradas na Unidade (Exemplo de Auditoria)",
          colunas: ["Tombo", "Denominação", "Último Local", "Valor Contábil", "Ação Recomendada"],
          linhas: [
            ["0000054321", "MONITOR LED 24 POL DELL", "SALA 101", "R$ 850,00", "Notificar ex-detentor / Abrir Sindicância"],
            ["0000054322", "SWITCH 24 PORTAS GIGABIT", "SALA 102", "R$ 1.400,00", "Verificar rack central do Campus"]
          ]
        },
        alerta: "O Relatório de Faltas é peça obrigatória para instruir a prestação de contas anual junto ao TCU.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-11": {
    titulo: "TUT-PAT-11 — RMB Sintético/Analítico e Fluxo Contábil",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Relatórios > Bens > RMB Sintético",
    passos: [
      {
        nome: "Passo 1: RMB Sintético (Balanço)",
        telaTitulo: "Relatório Mensal de Bens — Confronto Contábil com o SIAFI",
        instrucao: "Emita o consolidado contábil de bens móveis do mês para conferência com a conta 1.2.3.11.",
        campos: [
          { label: "Mês / Ano", tipo: "text", obrigatorio: true, valor: "10 / 2026", ajuda: "Competência contábil.", exemplo: "MM / AAAA", colBanco: "patrimonio.ajuste_conta_contabil" },
          { label: "Unidade Gestora", tipo: "select", obrigatorio: true, valor: "158145 - IFAL REITORIA", opcoes: ["158145 - IFAL REITORIA", "158146 - IFAL CAMPUS MACEIO", "158147 - IFAL CAMPUS ARAPIRACA"], ajuda: "UG contábil.", exemplo: "158145", colBanco: "comum.unidade_gestora" }
        ],
        tabelaExtra: {
          titulo: "Balanço Sintético do RMB (Valores em R$)",
          colunas: ["Conta Contábil", "Saldo Anterior", "Entradas", "Saídas", "Depreciação", "Saldo Atual"],
          linhas: [
            ["52.35 - PROC DADOS", "R$ 4.250.000,00", "R$ 45.000,00", "R$ 0,00", "- R$ 12.300,00", "R$ 4.282.700,00"],
            ["52.42 - MOBILIÁRIO", "R$ 2.800.000,00", "R$ 15.000,00", "R$ 3.200,00", "- R$ 6.100,00", "R$ 2.805.700,00"]
          ]
        },
        alerta: "Se o saldo final divergir do SIAFI, emita o RMB Analítico para localizar a nota fiscal ou tombo divergente.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-12": {
    titulo: "TUT-PAT-12 — Ajuste de Responsável pela Localidade (Local) no Inventário",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar",
    passos: [
      {
        nome: "Passo 1: Localidade no Levantamento",
        telaTitulo: "Patrimônio Móvel > Levantamento Patrimonial (Formulário Nº 337/2026)",
        instrucao: "O bem pertence a uma Unidade (COORD DE TECNOLOGIA DA INFORMACAO/CMAC - 11.02.08.06.05, chefe LEONARDO GEORGE SANTOS XAVIER - Mat. 2410506) e fica associado a uma Localidade (BPRI-T-16 - ARQUIVO CTI - 11.02.08.06.05.02), que possui diversos bens alocados.",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo01_levantamento.png",
            legenda: "Tela real do SIPAC — Formulário de Levantamento Patrimonial Nº 337/2026 exibindo Unidade, Responsável da Unidade e Localidade Vinculada."
          },
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo02_bens_informados.png",
            legenda: "Tela real do SIPAC — Grade BENS INFORMADOS com os bens vinculados à localidade BPRI-T-16 - ARQUIVO CTI."
          }
        ],
        campos: [
          { label: "Unidade", tipo: "text", obrigatorio: true, valor: "COORD DE TECNOLOGIA DA INFORMACAO/CMAC (11.02.08.06.05)", ajuda: "Unidade organizacional detentora da carga patrimonial.", exemplo: "11.02.08.06.05", colBanco: "patrimonio.local_bem.id_unidade" },
          { label: "Responsável da Unidade", tipo: "text", obrigatorio: false, valor: "LEONARDO GEORGE SANTOS XAVIER (Mat. 2410506)", ajuda: "Chefia da unidade. Mesmo com chefe ativo na unidade, cada localidade possui vigência própria.", exemplo: "Mat. 2410506", colBanco: "comum.unidade" },
          { label: "Localidade Vinculada à Unidade", tipo: "text", obrigatorio: true, valor: "(11.02.08.06.05.02) BPRI-T-16 - ARQUIVO CTI - MAC-CTINF (1102080605)", ajuda: "Local físico onde os bens do levantamento patrimonial estão alocados.", exemplo: "BPRI-T-16 - ARQUIVO CTI", colBanco: "patrimonio.levantamento_patrimonial.id_local" }
        ],
        alerta: "Mesmo com o chefe da unidade ativo, a localidade vinculada precisa possuir um responsável com vigência ativa no SIPAC.",
        proximo: 1
      },
      {
        nome: "Passo 2: Inventário Patrimonial",
        telaTitulo: "Patrimônio Móvel > Inventário Patrimonial (Consulta por Localidade)",
        instrucao: "Na tela de Inventário Patrimonial, é possível filtrar os bens da sala por Unidade Gestora Patrimonial e Localidade para conferência.",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo03_inventario_criterios.png",
            legenda: "Tela real do SIPAC — Critérios do Inventário Patrimonial filtrando Unidade Gestora (C-MACEIO) e Localidade (11.02.08.06.05.02 - BPRI-T-16 - ARQUIVO CTI)."
          }
        ],
        campos: [
          { label: "Unidade Gestora Patrimonial", tipo: "select", obrigatorio: true, valor: "C-MACEIO", opcoes: ["C-MACEIO", "REITORIA", "C-ARAPIRACA"], ajuda: "Campus ou unidade gestora patrimonial onde a localidade está cadastrada.", exemplo: "C-MACEIO", colBanco: "patrimonio.bem.id_unidade_gestora" },
          { label: "Localidade", tipo: "text", obrigatorio: true, valor: "11.02.08.06.05.02 - BPRI-T-16 - ARQUIVO CTI", ajuda: "Localidade selecionada para conferência do inventário patrimonial.", exemplo: "11.02.08.06.05.02 - BPRI-T-16 - ARQUIVO CTI", colBanco: "patrimonio.bem.id_local" }
        ],
        alerta: "Para corrigir a responsabilidade da localidade, acesse o menu Cadastros > Localidade > Listar/Alterar (próximo passo).",
        proximo: 2
      },
      {
        nome: "Passo 3: Menu Cadastro de Localidade",
        telaTitulo: "Módulo de Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar",
        instrucao: "No Módulo de Patrimônio Móvel, acesse a aba Cadastros, localize o grupo Localidade na coluna direita e clique em Listar/Alterar (seta vermelha).",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo04_menu_cadastros_localidade.png",
            legenda: "Tela real do SIPAC — Aba Cadastros do Módulo de Patrimônio Móvel, com seta vermelha apontando para Localidade > Listar/Alterar."
          }
        ],
        campos: [
          { label: "Aba do Módulo", tipo: "text", obrigatorio: true, valor: "Cadastros", ajuda: "Clique na aba Cadastros no menu superior do Módulo de Patrimônio Móvel.", exemplo: "Cadastros", colBanco: "patrimonio.local_bem" },
          { label: "Opção do Submenu Localidade", tipo: "text", obrigatorio: true, valor: "Listar/Alterar", ajuda: "Clique em Listar/Alterar abaixo de Localidade na coluna da direita.", exemplo: "Listar/Alterar", colBanco: "patrimonio.local_bem" }
        ],
        alerta: "Siga a seta vermelha na captura real: Aba Cadastros > Localidade > Listar/Alterar.",
        proximo: 3
      },
      {
        nome: "Passo 4: Pesquisar Localidade",
        telaTitulo: "Patrimônio Móvel > Listar/Alterar Localidade de Bem",
        instrucao: "Marque o filtro Nome, informe a localidade (ex.: BPRI-T-16 - ARQUIVO CTI), mantenha Formato Saída em Tela e clique em Buscar.",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo05_pesquisar_localidade.png",
            legenda: "Tela real do SIPAC — Critérios da Busca com Nome preenchido, seta vermelha em Buscar e resultado em Localidades Encontradas (1)."
          }
        ],
        campos: [
          { label: "Nome", tipo: "text", obrigatorio: true, valor: "BPRI-T-16 - ARQUIVO CTI", ajuda: "Marque a caixa Nome ou use o filtro 'Localidades com Divergência de Responsabilidade'.", exemplo: "BPRI-T-16 - ARQUIVO CTI", colBanco: "patrimonio.local_bem.denominacao" },
          { label: "Código", tipo: "text", obrigatorio: false, valor: "11.02.08.06.05.02", ajuda: "Código hierárquico opcional para busca exata.", exemplo: "11.02.08.06.05.02", colBanco: "patrimonio.local_bem.codigo" },
          { label: "Formato Saída", tipo: "select", obrigatorio: true, valor: "Tela", opcoes: ["Tela", "Impressão", "Planilha"], ajuda: "Mantenha em 'Tela' para visualizar os ícones de ação na tabela de resultados.", exemplo: "Tela", colBanco: "patrimonio.local_bem" }
        ],
        alerta: "Observe que no resultado encontrado a coluna Responsável aparece vazia e Término da Vigência exibe '-'.",
        proximo: 4
      },
      {
        nome: "Passo 5: Clicar em Alterar Responsável",
        telaTitulo: "Localidades Encontradas > Ícone Alterar Responsável da Localidade",
        instrucao: "Na tabela LOCALIDADES ENCONTRADAS, clique no 2º ícone à direita da linha: Alterar Responsável da Localidade (seta vermelha).",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo06_alterar_responsavel_icone.png",
            legenda: "Tela real do SIPAC (detalhe) — Seta vermelha indicando o 2º ícone: Alterar Responsável da Localidade."
          }
        ],
        campos: [
          { label: "Ação na Tabela de Resultados", tipo: "text", obrigatorio: true, valor: "Alterar Responsável da Localidade (2º ícone)", ajuda: "1º ícone: Alterar Localidade | 2º ícone: Alterar Responsável da Localidade | 3º ícone: Histórico Responsáveis da Localidade.", exemplo: "2º ícone (pessoa com cadeado)", colBanco: "patrimonio.local_bem.id_local" }
        ],
        alerta: "Atenção para não confundir com o 1º ícone (Alterar Localidade). Clique no 2º ícone indicado pela seta vermelha.",
        proximo: 5
      },
      {
        nome: "Passo 6: Ajustar Vigência ou Novo Responsável",
        telaTitulo: "Patrimônio Móvel > Alterar Dados de Responsáveis de Localidade",
        instrucao: "Veja que o responsável já existe, mas a Data Final Vigência expirou (26/11/2026). Altere essa data para uma data futura ou inclua um novo responsável abaixo.",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo07_vigencia_expirada.png",
            legenda: "Tela real do SIPAC — Responsáveis Encontrados (1) com Data Final Vigência expirada (26/11/2026) destacada em amarelo."
          },
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo08_dados_novo_responsavel.png",
            legenda: "Tela real do SIPAC — Formulário Dados do Novo Responsável para prorrogação de vigência ou inclusão de novo servidor responsável."
          }
        ],
        campos: [
          { label: "Responsável *", tipo: "text", obrigatorio: true, valor: "LEONARDO GEORGE SANTOS XAVIER (2410506)", ajuda: "Edite a vigência do responsável listado (ícone Alterar Responsável à direita) ou informe um novo servidor em 'Dados do Novo Responsável'.", exemplo: "Nome ou Matrícula SIAPE", colBanco: "comum.servidor.id_servidor" },
          { label: "Data Inicial de Vigência *", tipo: "text", obrigatorio: true, valor: "26/11/2024", ajuda: "Data de início da responsabilidade pela localidade (DD/MM/AAAA).", exemplo: "26/11/2024", colBanco: "patrimonio.local_bem.id_local" },
          { label: "Data Final de Vigência", tipo: "text", obrigatorio: false, valor: "26/11/2028 (Nova data futura)", ajuda: "No exemplo real, a data 26/11/2026 já havia expirado. Informe uma nova data futura válida.", exemplo: "DD/MM/AAAA (data futura)", colBanco: "patrimonio.local_bem" },
          { label: "Observação / Arquivo", tipo: "textarea", obrigatorio: false, valor: "Ajuste de data final de vigência do responsável pela localidade.", ajuda: "Observação opcional (até 1000 caracteres) e anexo de portaria/termo em Arquivo [Procurar...].", exemplo: "Portaria / Termo de designação", colBanco: "patrimonio.local_bem" }
        ],
        alerta: "Após confirmar em [Alterar Responsável], o problema estará resolvido. Repita o mesmo procedimento para as demais localidades.",
        proximo: 0
      }
    ]
  },
  "TUT-PAT-13": {
    titulo: "TUT-PAT-13 — Alteração de Material e Grupo de Material de Bem Tombado",
    caminho: "SIPAC > Módulos > Patrimônio Móvel > Gerência > Alterações > Bem",
    passos: [
      {
        nome: "Passo 1: Consultar Material no Catálogo",
        telaTitulo: "Patrimônio Móvel > Cadastros > Material > Consultar Material",
        instrucao: "Antes de alterar o bem ou abrir chamado técnico, localize no Catálogo o código exato do Material pertencente ao Grupo de Material de destino (ex.: 5210000000137 — TABULEIRO, Grupo 5210).",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo05_consultar_material_catalogo.png",
            legenda: "Tela real do SIPAC — Detalhes do Material 5210000000137 (TABULEIRO) confirmando o Grupo de Material 5210 - APARELHOS E EQUIP. PARA ESPORTES E DIVERSOES."
          }
        ],
        campos: [
          { label: "Código do Material", tipo: "text", obrigatorio: true, valor: "5210000000137", ajuda: "O Grupo de Material é herdado automaticamente do Material vinculado ao bem.", exemplo: "5210000000137 (ID 1653636614)", colBanco: "comum.material.codigo" },
          { label: "Grupo de Material", tipo: "text", obrigatorio: true, valor: "5210 - APARELHOS E EQUIP. PARA ESPORTES E DIVERSOES", ajuda: "Grupo contábil de destino associado ao material no catálogo.", exemplo: "5210", colBanco: "comum.material.id_grupo_material" }
        ],
        alerta: "No SIPAC não se altera o Grupo de Material isoladamente: altera-se o Material do bem para um item do grupo correto.",
        proximo: 1
      },
      {
        nome: "Passo 2: Menu Gerência > Alterações > Bem",
        telaTitulo: "Módulo de Patrimônio Móvel > Gerência > Alterações > Bem",
        instrucao: "Acesse a aba Gerência do Módulo de Patrimônio Móvel e clique em Alterações > Bem.",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo01_menu_gerencia_alterar_bem.png",
            legenda: "Tela real do SIPAC — Aba Gerência no Módulo de Patrimônio Móvel exibindo a seção Alterações > Bem."
          }
        ],
        campos: [
          { label: "Caminho de Menu", tipo: "text", obrigatorio: true, valor: "Patrimônio Móvel > Gerência > Alterações > Bem", ajuda: "Tela oficial para edição de dados cadastrais de bens já tombados.", exemplo: "Gerência > Alterações > Bem", colBanco: "patrimonio.bem" }
        ],
        alerta: "É necessário perfil de Gestor de Patrimônio para acessar Alterações > Bem.",
        proximo: 2
      },
      {
        nome: "Passo 3: Buscar Faixa de Tombamento",
        telaTitulo: "Patrimônio Móvel > Alterar Bem (Consulta por Faixa de Tombamento)",
        instrucao: "Pesquise pela Faixa de Tombamento (ex.: 210315 a 210317) para localizar os bens da unidade solicitante (COOR DE SUPRIMENTOS/CVIC — Campus Viçosa) e clique em Alterar Bem.",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo02_consultar_bem_faixa.png",
            legenda: "Tela real do SIPAC — Busca pela faixa 210315 a 210317 retornando os 3 bens do Campus Viçosa com Grupo de Material 5210."
          }
        ],
        campos: [
          { label: "Faixa de Tombamento", tipo: "text", obrigatorio: true, valor: "0000210315 a 0000210317", ajuda: "Informe o número inicial e final de tombamento dos bens solicitados.", exemplo: "210315 a 210317", colBanco: "patrimonio.bem.num_tombamento" },
          { label: "Unidade Responsável", tipo: "text", obrigatorio: false, valor: "COOR DE SUPRIMENTOS/CVIC (Campus Viçosa)", ajuda: "Confirme a unidade detentora e o Termo de Responsabilidade (ex.: 1265/2026).", exemplo: "COOR DE SUPRIMENTOS/CVIC", colBanco: "patrimonio.bem.id_unidade_responsavel" }
        ],
        alerta: "Clique no ícone Alterar Bem à direita da linha do bem desejado.",
        proximo: 3
      },
      {
        nome: "Passo 4: Cenário A — Material Editável (Outros Tipos)",
        telaTitulo: "Alterar Bem — Tipo de Aquisição OUTROS TIPOS DE ENTRADA (Material Editável)",
        instrucao: "Em bens tombados como OUTROS TIPOS DE ENTRADA, o campo Material fica editável (autocomplete): informe o novo código/nome (ex.: 5210000000137), confira os descritores e clique em [Continuar >>].",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo03_alterar_bem_editavel.png",
            legenda: "Tela real do SIPAC — Edição do bem 0000210315 (OUTROS TIPOS DE ENTRADA) com o campo Material editável (TABULEIRO - 5210000000137)."
          }
        ],
        campos: [
          { label: "Tipo de Aquisição", tipo: "text", obrigatorio: false, valor: "OUTROS TIPOS DE ENTRADA", ajuda: "Neste tipo de entrada, o SIPAC libera o campo Material para edição direta na tela.", exemplo: "OUTROS TIPOS DE ENTRADA", colBanco: "patrimonio.bem.id_tipo_entrada" },
          { label: "Material *", tipo: "text", obrigatorio: true, valor: "TABULEIRO (5210000000137)", ajuda: "Digite o código do novo material e selecione no autocomplete para atualizar automaticamente o Grupo de Material.", exemplo: "5210000000137", colBanco: "patrimonio.bem.id_material" }
        ],
        alerta: "Se o bem também possuir item vinculado em Nota Fiscal na Liquidação, a alteração precisa ser sincronizada em liquidacao.item_nota_fiscal (veja Passo 5).",
        proximo: 4
      },
      {
        nome: "Passo 5: Cenário B — Bloqueado (Empenho / NF + SQL DTI)",
        telaTitulo: "Alterar Bem — Tipo EMPENHO (Material Bloqueado) & Sincronismo em Banco",
        instrucao: "Em bens tombados por EMPENHO (vinculados a Nota Fiscal liquidada), o campo Material aparece somente leitura. Nesses casos, avalie anular o tombamento ou abra chamado à DTI/ESIG para atualização sincronizada em patrimonio.bem e liquidacao.item_nota_fiscal (com script de backup).",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo04_alterar_bem_empenho_bloqueado.png",
            legenda: "Tela real do SIPAC — Edição do bem 0000209002 (EMPENHO) demonstrando o campo Material bloqueado (somente leitura) com datas de Emissão e Atesto de NF."
          }
        ],
        campos: [
          { label: "Tabela Patrimônio (SQL DTI)", tipo: "text", obrigatorio: true, valor: "UPDATE patrimonio.bem SET id_material = 1653636614 WHERE id IN (691683, 691684, 691685)", ajuda: "Atualiza o vínculo de material (e grupo de material) dos bens tombados 210315, 210316 e 210317.", exemplo: "id_material = 1653636614", colBanco: "patrimonio.bem.id_material" },
          { label: "Tabela Liquidação / NF (SQL DTI)", tipo: "text", obrigatorio: true, valor: "UPDATE liquidacao.item_nota_fiscal SET id_material = 1653636614 WHERE id IN (65669, 65670, 66088)", ajuda: "Mantém a integridade contábil sincronizando o material nos itens das notas fiscais liquidadas.", exemplo: "liquidacao.item_nota_fiscal.id_material", colBanco: "liquidacao.item_nota_fiscal.id_material" },
          { label: "Backup / Rollback Obrigatório", tipo: "textarea", obrigatorio: true, valor: "Guardar o id_material original (ex.: 1653829648) em script de rollback antes da execução em produção.", ajuda: "Permite reversão segura caso a contabilidade identifique divergência no RMB.", exemplo: "id_material anterior = 1653829648", colBanco: "patrimonio.bem.id_material" }
        ],
        alerta: "Nunca atualize apenas patrimonio.bem quando o bem estiver ligado a uma Nota Fiscal: sincronize sempre liquidacao.item_nota_fiscal e gere script de backup.",
        proximo: 0
      }
    ]
  }
,
  "TUT-TRA-01": {
    titulo: "TUT-TRA-01 — Gestão de Veículos da Frota (Cadastrar, Alterar e Alterar Km)",
    caminho: "SIPAC > Módulos > Transportes > Frota > Veículo",
    passos: [
      {
        nome: "Passo 1: Cadastrar Veículo",
        telaTitulo: "Inclusão de Novo Veículo na Frota Institucional",
        instrucao: "Acesse 'Frota > Veículo > Cadastrar' e informe os dados oficiais do CRLV para integrar o veículo à frota do IFAL.",
        campos: [
          { label: "Placa do Veículo", tipo: "text", obrigatorio: true, valor: "BRA2E19", ajuda: "Padrão Mercosul ou 3 letras e 4 números.", exemplo: "BRA2E19", colBanco: "transporte.veiculo.placa (VARCHAR 8 UNIQUE)" },
          { label: "Código RENAVAM", tipo: "text", obrigatorio: true, valor: "01293847561", ajuda: "Registro Nacional de Veículos Automotores (11 dígitos).", exemplo: "11 dígitos", colBanco: "transporte.veiculo.renavam (VARCHAR 11)" },
          { label: "Número do Chassi", tipo: "text", obrigatorio: true, valor: "9BWAB45U7FP092834", ajuda: "Sequência alfanumérica de 17 caracteres.", exemplo: "17 caracteres", colBanco: "transporte.veiculo.chassi (VARCHAR 17)" },
          { label: "Marca e Modelo", tipo: "select", obrigatorio: true, valor: "CHEVROLET - ONIX 1.0", opcoes: ["CHEVROLET - ONIX 1.0", "FIAT - DUCATO MAXICARGO 16L", "TOYOTA - HILUX 4X4", "VOLKSWAGEN - GOL 1.6"], ajuda: "Modelo pré-cadastrado no sistema.", exemplo: "Modelo", colBanco: "transporte.veiculo.id_modelo (FK)" },
          { label: "Tipo de Propriedade", tipo: "select", obrigatorio: true, valor: "PRÓPRIO", opcoes: ["PRÓPRIO", "LOCADO / TERCEIRIZADO", "CEDIDO POR OUTRO ÓRGÃO"], ajuda: "Regime de posse institucional.", exemplo: "PRÓPRIO", colBanco: "transporte.veiculo.id_tipo_propriedade (FK)" },
          { label: "Hodômetro Inicial (Km)", tipo: "text", obrigatorio: true, valor: "15.420", ajuda: "Quilometragem real no momento de ingresso na frota.", exemplo: "Km inicial", colBanco: "transporte.veiculo.odometro_atual (INTEGER)" },
          { label: "Unidade de Alocação", tipo: "text", obrigatorio: true, valor: "11.00.43 - DIRETORIA GERAL CAMPUS MACEIÓ", ajuda: "Campus ou setor detentor do veículo.", exemplo: "Campus ou Reitoria", colBanco: "transporte.veiculo.id_unidade_alocada (FK)" }
        ],
        alerta: "Ao concluir o cadastro, o veículo passa a constar como ATIVO e liberado para escalas de viagem.",
        proximo: 1
      },
      {
        nome: "Passo 2: Listar / Alterar Veículo",
        telaTitulo: "Consulta e Alteração Cadastral de Veículo",
        instrucao: "Acesse 'Frota > Veículo > Listar/Alterar' para remanejar o campus do veículo, mudar para manutenção ou atualizar seguro.",
        campos: [
          { label: "Buscar por Placa ou Modelo", tipo: "text", obrigatorio: false, valor: "BRA2E19", ajuda: "Filtro de busca rápida na lista de veículos.", exemplo: "Placa", colBanco: "transporte.veiculo.placa" },
          { label: "Unidade de Alocação (Remanejamento)", tipo: "text", obrigatorio: true, valor: "11.00.44 - CAMPUS ARAPIRACA (TRANSFERIDO)", ajuda: "Altere a unidade para remanejar a guarda do veículo.", exemplo: "Novo Campus", colBanco: "transporte.veiculo.id_unidade_alocada (FK)" },
          { label: "Situação Operacional", tipo: "select", obrigatorio: true, valor: "EM MANUTENÇÃO (REVISÃO PERIÓDICA)", opcoes: ["ATIVO", "EM MANUTENÇÃO (REVISÃO PERIÓDICA)", "INATIVO / DEVOLVIDO"], ajuda: "Situação 'Em Manutenção' bloqueia o carro para novas reservas.", exemplo: "Situação", colBanco: "transporte.veiculo.ativo (BOOLEAN)" },
          { label: "Vigência da Apólice de Seguro", tipo: "text", obrigatorio: false, valor: "APÓLICE Nº 9841-B (VENCIMENTO: 31/12/2026)", ajuda: "Dados da cobertura securitária oficial.", exemplo: "Vigência", colBanco: "transporte.veiculo.observacao" }
        ],
        alerta: "Nunca altere placa ou chassi de veículo que já possui histórico de viagens ou multas registradas.",
        proximo: 2
      },
      {
        nome: "Passo 3: Alterar Km (Hodômetro)",
        telaTitulo: "Retificação Auditada de Quilometragem do Veículo",
        instrucao: "Acesse 'Frota > Veículo > Alterar Km' para retificar a quilometragem por substituição de painel ou erro de digitação.",
        campos: [
          { label: "Veículo Selecionado", tipo: "text", obrigatorio: true, valor: "BRA2E19 • CHEVROLET ONIX 1.0 (CAMPUS MACEIÓ)", ajuda: "Identificação do veículo a ter o Km retificado.", exemplo: "Placa", colBanco: "transporte.veiculo.id_veiculo" },
          { label: "Hodômetro Atual Registrado", tipo: "text", obrigatorio: false, valor: "15.890 Km", ajuda: "Última quilometragem consolidada no banco de dados.", exemplo: "Km atual", colBanco: "transporte.veiculo.odometro_atual" },
          { label: "Novo Hodômetro (Km)", tipo: "text", obrigatorio: true, valor: "16.120", ajuda: "Quilometragem real aferida no velocímetro.", exemplo: "Novo Km", colBanco: "transporte.historico_odometro.odometro_novo" },
          { label: "Data da Leitura Física", tipo: "text", obrigatorio: true, valor: "10/11/2026", ajuda: "Data em que a quilometragem física foi observada.", exemplo: "DD/MM/AAAA", colBanco: "transporte.historico_odometro.data_alteracao" },
          { label: "Motivo / Justificativa Circunstanciada", tipo: "text", obrigatorio: true, valor: "Substituição física do painel de instrumentos na concessionária autorizada conforme OS nº 48102, gerando necessidade de retificação da quilometragem.", ajuda: "Justificativa obrigatória para auditoria (mínimo 15 caracteres).", exemplo: "Motivo técnico", colBanco: "transporte.historico_odometro.motivo (TEXT)" }
        ],
        alerta: "A retificação de hodômetro é registrada com data, hora e usuário responsável no log de auditoria do SIPAC.",
        proximo: 0
      }
    ]
  },


  "TUT-TRA-02": {
    titulo: "TUT-TRA-02 — Solicitação de Reserva de Veículo",
    caminho: "SIPAC > Portal Administrativo > Requisições > Veículo/Transporte > Cadastrar Requisição",
    passos: [
      {
        nome: "Passo 1: Finalidade & Período",
        telaTitulo: "Definição do Deslocamento Institucional",
        instrucao: "Defina a motivação oficial e as datas planejadas para início e término da viagem a serviço.",
        campos: [
          { label: "Unidade Requisitante", tipo: "text", obrigatorio: true, valor: "11.00.43.02 - COORDENAÇÃO DE EXTENSÃO CAMPUS MACEIÓ", ajuda: "Unidade pagadora / requisitante.", exemplo: "Setor Solicitante", colBanco: "transporte.requisicao_transporte.id_unidade_requisitante (FK)" },
          { label: "Finalidade do Deslocamento", tipo: "select", obrigatorio: true, valor: "VISITA TÉCNICA / ATIVIDADE DE EXTENSÃO", opcoes: ["SERVIÇO ADMINISTRATIVO", "VISITA TÉCNICA / ATIVIDADE DE EXTENSÃO", "PARTICIPAÇÃO EM EVENTO / CONGRESSO", "TRANSPORTE DE CARGAS / EQUIPAMENTOS"], ajuda: "Motivação institucional do deslocamento.", exemplo: "Finalidade", colBanco: "transporte.requisicao_transporte.finalidade" },
          { label: "Data e Hora da Saída Prevista", tipo: "text", obrigatorio: true, valor: "18/11/2026 07:30", ajuda: "Previsão de saída do campus.", exemplo: "DD/MM/AAAA HH:MM", colBanco: "transporte.requisicao_transporte.data_saida_prevista (TIMESTAMP)" },
          { label: "Data e Hora do Retorno Previsto", tipo: "text", obrigatorio: true, valor: "19/11/2026 18:00", ajuda: "Previsão de regresso ao campus.", exemplo: "DD/MM/AAAA HH:MM", colBanco: "transporte.requisicao_transporte.data_retorno_prevista (TIMESTAMP)" },
          { label: "Tipo de Veículo Recomendado", tipo: "select", obrigatorio: true, valor: "VAN / MICRO-ÔNIBUS (ATÉ 16 LUGARES)", opcoes: ["PASSEIO (ATÉ 4 PASSAGEIROS)", "VAN / MICRO-ÔNIBUS (ATÉ 16 LUGARES)", "ÔNIBUS RODOVIÁRIO (44 LUGARES)", "PICK-UP / CARGA"], ajuda: "Capacidade compatível com o grupo.", exemplo: "Categoria do Veículo", colBanco: "transporte.requisicao_transporte.tipo_veiculo" }
        ],
        alerta: "Solicitações de veículos de passeio devem ser feitas com 5 dias úteis de antecedência; vans e ônibus exigem 10 a 15 dias.",
        proximo: 1
      },
      {
        nome: "Passo 2: Destino & Ocupantes",
        telaTitulo: "Roteiro e Relação de Passageiros",
        instrucao: "Especifique o itinerário detalhado e relacione os servidores e discentes participantes.",
        campos: [
          { label: "Ponto de Partida", tipo: "text", obrigatorio: true, valor: "CAMPUS MACEIÓ - BLOCO CENTRAL", ajuda: "Local de embarque.", exemplo: "Campus Maceió", colBanco: "transporte.requisicao_transporte.local_saida" },
          { label: "Destino / Itinerário", tipo: "text", obrigatorio: true, valor: "MACEIÓ -> ARAPIRACA -> PENEDO -> MACEIÓ", ajuda: "Cidades e instituições que serão visitadas.", exemplo: "Cidades visitadas", colBanco: "transporte.requisicao_transporte.destino" },
          { label: "Justificativa da Viagem", tipo: "text", obrigatorio: true, valor: "Acompanhamento e avaliação técnica de projetos de extensão comunitária desenvolvidos pelos alunos do IFAL no Baixo São Francisco.", ajuda: "Justificativa de interesse público.", exemplo: "Motivação do serviço", colBanco: "transporte.requisicao_transporte.justificativa (TEXT)" }
        ],
        tabelaExtra: {
          titulo: "Passageiros Cadastrados na Reserva",
          colunas: ["Nome do Passageiro", "Documento / Matrícula", "Tipo de Vínculo", "Ações"],
          linhas: [
            ["Prof. Carlos Eduardo Lima", "SIAPE 1827461", "Servidor Efetivo", "✅ Confirmado"],
            ["Mariana Albuquerque Silva", "Matrícula 202410982", "Discente IFAL", "✅ Confirmado"],
            ["Lucas Vinícius Rocha", "Matrícula 202410983", "Discente IFAL", "✅ Confirmado"]
          ]
        },
        alerta: "A inclusão de discentes e colaboradores externos exige RG/CPF preenchidos para cobertura da apólice de seguro contra acidentes.",
        proximo: 0
      }
    ]
  },

  "TUT-TRA-03": {
    titulo: "TUT-TRA-03 — Atendimento de Reserva de Veículo",
    caminho: "SIPAC > Módulos > Transportes > Deslocamento > Reserva de Veículos para Deslocamento",
    passos: [
      {
        nome: "Passo 1: Despacho e Alocação",
        telaTitulo: "Análise e Deferimento da Requisição de Transporte",
        instrucao: "O gestor de frota avalia a disponibilidade de veículos e motoristas para autorizar ou negar a viagem.",
        campos: [
          { label: "Requisição em Análise", tipo: "text", obrigatorio: true, valor: "REQ-TRA-2026/0042 (Extensão Maceió -> Penedo)", ajuda: "Código da requisição enviada.", exemplo: "REQ-TRA-XXXX", colBanco: "transporte.requisicao_transporte.id_requisicao" },
          { label: "Decisão do Gestor", tipo: "select", obrigatorio: true, valor: "AUTORIZAR E ALOCAR RECURSOS", opcoes: ["AUTORIZAR E ALOCAR RECURSOS", "NEGAR REQUISIÇÃO"], ajuda: "Deferimento ou indeferimento da viagem.", exemplo: "Autorizar ou Negar", colBanco: "transporte.requisicao_transporte.status" },
          { label: "Veículo Oficial Alocado", tipo: "select", obrigatorio: true, valor: "FIAT DUCATO MAXICARGO 16L (PLACA: BRA2E19)", opcoes: ["FIAT DUCATO MAXICARGO 16L (PLACA: BRA2E19)", "CHEVROLET ONIX 1.0 (PLACA: OHI4821)", "VOLKSWAGEN BUS 44L (PLACA: QTT9012)"], ajuda: "Veículo ativo na frota disponível no período.", exemplo: "Veículo oficial", colBanco: "transporte.requisicao_transporte.id_veiculo (FK)" },
          { label: "Motorista Escalado", tipo: "select", obrigatorio: true, valor: "MARCOS ANTÔNIO DE SOUZA (CNH CAT. D - VENC: 2028)", opcoes: ["MARCOS ANTÔNIO DE SOUZA (CNH CAT. D - VENC: 2028)", "JOSÉ CLÁUDIO PEREIRA (CNH CAT. D - VENC: 2027)"], ajuda: "Condutor habilitado e com escala livre.", exemplo: "Motorista oficial", colBanco: "transporte.requisicao_transporte.id_motorista (FK)" },
          { label: "Observações / Instruções", tipo: "text", obrigatorio: false, valor: "Veículo revisado. Saída autorizada às 07:30 da portaria principal. Cartão de combustível número 481 liberado.", ajuda: "Orientações ao motorista e requisitante.", exemplo: "Instruções", colBanco: "transporte.atendimento_reserva.parecer_gestor" }
        ],
        alerta: "ATENÇÃO: Caso a requisição seja NEGADA, o SIPAC bloqueia o registro definitivamente. Não será possível reabri-la.",
        proximo: 0
      }
    ]
  },

  "TUT-TRA-04": {
    titulo: "TUT-TRA-04 — Registro de Saída e Retorno de Veículos",
    caminho: "SIPAC > Módulos > Transportes > Deslocamento > Registrar Saída/Retorno de Minhas Reservas",
    passos: [
      {
        nome: "Passo 1: Saída da Garagem",
        telaTitulo: "Registro de Saída de Veículo Oficial",
        instrucao: "Na portaria, registre a quilometragem e o nível de combustível no momento em que o veículo deixa o campus.",
        campos: [
          { label: "Reserva / Placa", tipo: "text", obrigatorio: true, valor: "REQ-TRA-2026/0042 • BRA2E19 (FIAT DUCATO)", ajuda: "Identificação da reserva autorizada.", exemplo: "Placa", colBanco: "transporte.saida_retorno.id_requisicao" },
          { label: "Odômetro de Saída (Km)", tipo: "text", obrigatorio: true, valor: "15.420", ajuda: "Leitura visual do velocímetro no painel.", exemplo: "Km inicial", colBanco: "transporte.saida_retorno.odometro_saida (INTEGER)" },
          { label: "Nível de Combustível na Saída", tipo: "select", obrigatorio: true, valor: "CHEIO (4/4)", opcoes: ["RESERVA", "1/4 DO TANQUE", "1/2 DO TANQUE", "3/4 DO TANQUE", "CHEIO (4/4)"], ajuda: "Marcação do ponteiro de combustível.", exemplo: "Nível combustível", colBanco: "transporte.saida_retorno.nivel_combustivel_saida" },
          { label: "Data e Hora Real da Saída", tipo: "text", obrigatorio: true, valor: "18/11/2026 07:40", ajuda: "Horário efetivo de liberação da guarita.", exemplo: "DD/MM/AAAA HH:MM", colBanco: "transporte.saida_retorno.data_saida_real (TIMESTAMP)" }
        ],
        alerta: "Confira a presença física dos passageiros cadastrados antes de liberar a passagem na guarita.",
        proximo: 1
      },
      {
        nome: "Passo 2: Retorno à Garagem",
        telaTitulo: "Fechamento da Viagem e Conferência de Avarias",
        instrucao: "No regresso à garagem institucional, anote o odômetro final para cálculo auditável dos quilômetros percorridos.",
        campos: [
          { label: "Odômetro de Retorno (Km)", tipo: "text", obrigatorio: true, valor: "15.890", ajuda: "Quilometragem final marcada no painel.", exemplo: "Km final", colBanco: "transporte.saida_retorno.odometro_retorno (INTEGER)" },
          { label: "Nível de Combustível no Retorno", tipo: "select", obrigatorio: true, valor: "1/2 DO TANQUE", opcoes: ["RESERVA", "1/4 DO TANQUE", "1/2 DO TANQUE", "3/4 DO TANQUE", "CHEIO (4/4)"], ajuda: "Marcação no regresso.", exemplo: "Nível retorno", colBanco: "transporte.saida_retorno.nivel_combustivel_retorno" },
          { label: "Distância Total Percorrida (Km)", tipo: "text", obrigatorio: true, valor: "470 Km (Cálculo Automático: 15.890 - 15.420)", ajuda: "Apuração automática da quilometragem da viagem.", exemplo: "Km rodados", colBanco: "transporte.saida_retorno.km_percorrido (INTEGER)" },
          { label: "Ocorrências / Avarias / Sinistros", tipo: "text", obrigatorio: false, valor: "Nenhuma avaria constatada. Veículo recolhido limpo e chaves entregues na portaria.", ajuda: "Relato de danos ou problemas mecânicos.", exemplo: "Relato de avarias", colBanco: "transporte.saida_retorno.ocorrencias_avarias" }
        ],
        alerta: "O odômetro de retorno deve ser estritamente maior ou igual ao odômetro de saída sob pena de erro de validação.",
        proximo: 0
      }
    ]
  },

  "TUT-TRA-05": {
    titulo: "TUT-TRA-05 — Cadastro e Gestão de Multas de Trânsito",
    caminho: "SIPAC > Módulos > Transportes > Multas > Multa > Cadastrar Multa",
    passos: [
      {
        nome: "Passo 1: Notificação da Infração",
        telaTitulo: "Registro de Autuação ou Notificação de Penalidade",
        instrucao: "Transcreva os dados do Auto de Infração emitido pela autoridade de trânsito competente.",
        campos: [
          { label: "Tipo de Registro", tipo: "select", obrigatorio: true, valor: "NOTIFICAÇÃO DE PENALIDADE (COM BOLETO/VALOR)", opcoes: ["NOTIFICAÇÃO DE AUTUAÇÃO (SEM VALOR / INDICAÇÃO DE CONDUTOR)", "NOTIFICAÇÃO DE PENALIDADE (COM BOLETO/VALOR)"], ajuda: "Fase processual da autuação de trânsito.", exemplo: "Tipo de notificação", colBanco: "transporte.multa.tipo_notificacao" },
          { label: "Placa do Veículo Envolvido", tipo: "text", obrigatorio: true, valor: "BRA2E19 (FIAT DUCATO)", ajuda: "Veículo oficial registrado na infração.", exemplo: "Placa oficial", colBanco: "transporte.multa.id_veiculo (FK)" },
          { label: "Número do Auto de Infração", tipo: "text", obrigatorio: true, valor: "T194827103", ajuda: "Número gravado no documento oficial.", exemplo: "Código do Auto", colBanco: "transporte.multa.auto_infracao (VARCHAR)" },
          { label: "Órgão Autuador", tipo: "select", obrigatorio: true, valor: "POLÍCIA RODOVIÁRIA FEDERAL (PRF)", opcoes: ["POLÍCIA RODOVIÁRIA FEDERAL (PRF)", "DEPARTAMENTO NACIONAL DE INFRAESTRUTURA DE TRANSPORTES (DNIT)", "DETRAN-AL", "SMTT MACEIÓ"], ajuda: "Entidade responsável pela fiscalização.", exemplo: "Órgão autuador", colBanco: "transporte.multa.id_orgao_autuador (FK)" },
          { label: "Data e Hora da Infração", tipo: "text", obrigatorio: true, valor: "18/11/2026 14:22", ajuda: "Momento exato flagrado pelo radar ou agente.", exemplo: "DD/MM/AAAA HH:MM", colBanco: "transporte.multa.data_hora_infracao (TIMESTAMP)" },
          { label: "Enquadramento / Descrição da Infração", tipo: "text", obrigatorio: true, valor: "Art. 218, I do CTB - Transitar em velocidade superior à máxima permitida em até 20%", ajuda: "Infração segundo o CTB.", exemplo: "Enquadramento CTB", colBanco: "transporte.multa.id_infracao" }
        ],
        alerta: "Ao cruzar a data e hora com o histórico de saídas do SIPAC, o sistema identifica automaticamente o condutor responsável.",
        proximo: 1
      },
      {
        nome: "Passo 2: Condutor & Valores",
        telaTitulo: "Identificação do Condutor Infrator e Cobrança",
        instrucao: "Vincule o condutor identificado e registre os valores para notificação e ressarcimento ao erário.",
        campos: [
          { label: "Condutor Infrator Identificado", tipo: "text", obrigatorio: true, valor: "MARCOS ANTÔNIO DE SOUZA (CPF: 481.***.***-20 - SIAPE 1982734)", ajuda: "Motorista que estava com o veículo na data/hora.", exemplo: "Nome do condutor", colBanco: "transporte.multa.id_motorista (FK)" },
          { label: "Valor Original da Multa (R$)", tipo: "text", obrigatorio: true, valor: "130,16", ajuda: "Valor pecuniário nominal da infração média.", exemplo: "130,16", colBanco: "transporte.multa.valor_multa (NUMERIC 10,2)" },
          { label: "Valor com Desconto de 20% (R$)", tipo: "text", obrigatorio: false, valor: "104,13", ajuda: "Valor a pagar até a data de vencimento com abatimento legal.", exemplo: "104,13", colBanco: "transporte.multa.valor_com_desconto" },
          { label: "Data de Vencimento do Boleto", tipo: "text", obrigatorio: true, valor: "15/12/2026", ajuda: "Data limite para pagamento.", exemplo: "DD/MM/AAAA", colBanco: "transporte.multa.data_vencimento (DATE)" },
          { label: "Situação do Processo de Multa", tipo: "select", obrigatorio: true, valor: "AGUARDANDO NOTIFICAÇÃO AO CONDUTOR", opcoes: ["AGUARDANDO NOTIFICAÇÃO AO CONDUTOR", "EM FASE DE DEFESA PRÉVIA / RECURSO", "AGUARDANDO COMPROVANTE DE PAGAMENTO", "QUITADA / RESSARCIDA AO ERÁRIO"], ajuda: "Status da cobrança administrativa.", exemplo: "Situação", colBanco: "transporte.multa.status_multa" }
        ],
        alerta: "Conforme o CTB e jurisprudência do TCU, multas de trânsito constituem responsabilidade pessoal do motorista condutor.",
        proximo: 0
      }
    ]
  },

  
  "TUT-TRA-06": {
    titulo: "TUT-TRA-06 — Gestão de Abastecimento de Veículos da Frota",
    caminho: "SIPAC > Módulos > Transportes > Frota > Abastecimento > Cadastrar",
    passos: [
      {
        nome: "Passo 1: Identificação & Cupom",
        telaTitulo: "Registro de Abastecimento de Combustível",
        instrucao: "Informe o veículo, condutor, odômetro na bomba e os dados do cupom fiscal emitido pelo posto.",
        campos: [
          { label: "Veículo / Placa", tipo: "text", obrigatorio: true, valor: "BRA2E19 (FIAT DUCATO)", ajuda: "Veículo oficial abastecido.", exemplo: "Placa", colBanco: "transporte.abastecimento.id_veiculo (FK)" },
          { label: "Motorista Responsável", tipo: "text", obrigatorio: true, valor: "MARCOS ANTÔNIO DE SOUZA (SIAPE 1982734)", ajuda: "Condutor que apresentou o veículo no posto.", exemplo: "Motorista", colBanco: "transporte.abastecimento.id_motorista (FK)" },
          { label: "Odômetro no Abastecimento (Km)", tipo: "text", obrigatorio: true, valor: "15.890 Km", ajuda: "Quilometragem real marcada na bomba.", exemplo: "Km atual", colBanco: "transporte.abastecimento.odometro (INTEGER)" },
          { label: "Posto Conveniado / Fornecedor", tipo: "select", obrigatorio: true, valor: "AUTO POSTO MACEIÓ LTDA (REDE CONVENIADA)", opcoes: ["AUTO POSTO MACEIÓ LTDA (REDE CONVENIADA)", "POSTO RODOVIÁRIO ARAPIRACA", "POSTO CENTRAL PENEDO"], ajuda: "Estabelecimento credenciado no contrato.", exemplo: "Posto", colBanco: "transporte.abastecimento.id_posto" },
          { label: "Número do Cupom Fiscal / NFC-e", tipo: "text", obrigatorio: true, valor: "NFC-e 0048192", ajuda: "Número gravado no cupom da bomba.", exemplo: "NFC-e", colBanco: "transporte.abastecimento.cupom_fiscal" }
        ],
        alerta: "O odômetro informado deve ser estritamente superior ao odômetro do abastecimento imediatamente anterior.",
        proximo: 1
      },
      {
        nome: "Passo 2: Litros & Valores",
        telaTitulo: "Valores, Volume e Cálculo de Rendimento (Km/L)",
        instrucao: "Informe o tipo de combustível, litragem e forma de pagamento para cálculo da média.",
        campos: [
          { label: "Tipo de Combustível", tipo: "select", obrigatorio: true, valor: "DIESEL S-10", opcoes: ["GASOLINA COMUM", "ETANOL HIDRATADO", "DIESEL S-10", "GNV"], ajuda: "Combustível compatível com o motor.", exemplo: "Combustível", colBanco: "transporte.abastecimento.tipo_combustivel" },
          { label: "Volume Abastecido (Litros)", tipo: "text", obrigatorio: true, valor: "55,400 L", ajuda: "Quantidade de litros com três decimais.", exemplo: "Litros", colBanco: "transporte.abastecimento.litros (NUMERIC 10,3)" },
          { label: "Preço Unitário por Litro (R$)", tipo: "text", obrigatorio: true, valor: "R$ 5,98", ajuda: "Valor por litro cobrado na bomba.", exemplo: "5,98", colBanco: "transporte.abastecimento.valor_unitario" },
          { label: "Valor Total Pago (R$)", tipo: "text", obrigatorio: true, valor: "R$ 331,29", ajuda: "Valor final do abastecimento.", exemplo: "Total", colBanco: "transporte.abastecimento.valor_total (NUMERIC)" },
          { label: "Média de Consumo Calculada", tipo: "text", obrigatorio: false, valor: "8,5 Km/L (Dentro da Faixa Técnica)", ajuda: "Cálculo automático de rendimento energético.", exemplo: "Km/L", colBanco: "transporte.abastecimento.km_por_litro" }
        ],
        alerta: "Ao confirmar, o SIPAC atualiza o custo operacional do veículo e armazena os dados para conciliação da fatura mensal.",
        proximo: 0
      }
    ]
  },

  "TUT-TRA-07": {
    titulo: "TUT-TRA-07 — Gestão de Gastos e Manutenção da Frota",
    caminho: "SIPAC > Módulos > Transportes > Frota > Gasto / Manutenção > Cadastrar OS",
    passos: [
      {
        nome: "Passo 1: Abertura da OS",
        telaTitulo: "Abertura de Ordem de Serviço de Manutenção",
        instrucao: "Registre a necessidade de manutenção preventiva ou corretiva e encaminhe à oficina credenciada.",
        campos: [
          { label: "Veículo / Placa", tipo: "text", obrigatorio: true, valor: "BRA2E19 (CHEVROLET ONIX 1.0)", ajuda: "Veículo oficial que passará por reparo.", exemplo: "Placa", colBanco: "transporte.manutencao_veiculo.id_veiculo (FK)" },
          { label: "Tipo de Manutenção", tipo: "select", obrigatorio: true, valor: "PREVENTIVA (REVISÃO PERIÓDICA DE 60.000 KM)", opcoes: ["PREVENTIVA (REVISÃO PERIÓDICA DE 60.000 KM)", "CORRETIVA (REPARO DE AVARIA/DEFEITO)", "EMERGENCIAL (GUINCHO / PANE ELÉTRICA)"], ajuda: "Classificação do serviço.", exemplo: "Tipo Manutenção", colBanco: "transporte.manutencao_veiculo.tipo_manutencao" },
          { label: "Oficina Credenciada / Contratada", tipo: "select", obrigatorio: true, valor: "AUTO MECÂNICA ALAGOANA LTDA (CONTRATO Nº 14/2025)", opcoes: ["AUTO MECÂNICA ALAGOANA LTDA (CONTRATO Nº 14/2025)", "OFICINA ESPECIALIZADA DIESEL MACEIÓ"], ajuda: "Empresa vencedora da licitação vigente.", exemplo: "Oficina credenciada", colBanco: "transporte.manutencao_veiculo.id_oficina (FK)" },
          { label: "Descrição dos Defeitos / Escopo", tipo: "text", obrigatorio: true, valor: "Revisão dos 60.000 Km com troca de correia dentada, esticador, pastilhas de freio dianteiras, filtros e troca de óleo lubrificante 5W30.", ajuda: "Relato técnico dos serviços a executar.", exemplo: "Escopo de serviços", colBanco: "transporte.manutencao_veiculo.descricao_defeitos (TEXT)" }
        ],
        alerta: "Ao abrir a OS, o veículo passa ao status 'EM MANUTENÇÃO', bloqueado preventivamente para novas escalas.",
        proximo: 1
      },
      {
        nome: "Passo 2: Peças & Serviços",
        telaTitulo: "Lançamento de Gastos: Peças e Mão de Obra",
        instrucao: "Transcreva os itens do orçamento aprovado com aplicação dos descontos do contrato.",
        campos: [
          { label: "Ordem de Serviço (OS)", tipo: "text", obrigatorio: true, valor: "OS-TRA-2026/0038 • CHEVROLET ONIX 1.0", ajuda: "Número gerado no sistema.", exemplo: "OS", colBanco: "transporte.manutencao_veiculo.numero_os" },
          { label: "Total de Peças com Desconto Contratual", tipo: "text", obrigatorio: true, valor: "R$ 840,00 (Pastilhas + Filtros + Correia)", ajuda: "Valor líquido das peças substituídas.", exemplo: "Peças", colBanco: "transporte.manutencao_veiculo.valor_pecas" },
          { label: "Total de Serviços / Mão de Obra", tipo: "text", obrigatorio: true, valor: "R$ 380,00 (Mecânica Geral)", ajuda: "Horas padrão conforme tabela do fabricante.", exemplo: "Serviços", colBanco: "transporte.manutencao_veiculo.valor_servicos" },
          { label: "Valor Total da Manutenção (R$)", tipo: "text", obrigatorio: true, valor: "R$ 1.220,00", ajuda: "Somatório de peças e mão de obra.", exemplo: "Total", colBanco: "transporte.manutencao_veiculo.valor_total (NUMERIC)" },
          { label: "Atesto do Fiscal de Transportes", tipo: "select", obrigatorio: true, valor: "SERVIÇOS ATESTADOS E APROVADOS (TESTE DE RODAGEM OK)", opcoes: ["SERVIÇOS ATESTADOS E APROVADOS (TESTE DE RODAGEM OK)", "RECUSA TÉCNICA (PENDÊNCIA DE RETORNO)"], ajuda: "Atesto formal para liquidação da despesa.", exemplo: "Atesto", colBanco: "transporte.manutencao_veiculo.status" }
        ],
        alerta: "Ao concluir o atesto, a OS é encerrada, o veículo é reativado para a frota e o processo segue para liquidação financeira.",
        proximo: 0
      }
    ]
  },

  "TUT-CAT-01": {
    titulo: "TUT-CAT-01 — Consulta e Cadastro de Material no Catálogo",
    caminho: "SIPAC > Módulos > Catálogo de Materiais > Material > Consultar / Solicitar Cadastro",
    passos: [
      {
        nome: "Passo 1: Consulta CATMAT",
        telaTitulo: "Pesquisa no Catálogo Geral de Materiais do IFAL",
        instrucao: "Verifique se o item pretendido já existe e se encontra ativo na base institucional.",
        campos: [
          { label: "Tipo de Material", tipo: "select", obrigatorio: true, valor: "MATERIAL DE CONSUMO", opcoes: ["MATERIAL DE CONSUMO (ALMOXARIFADO)", "MATERIAL PERMANENTE (PATRIMÔNIO)"], ajuda: "Classificação orçamentária do item.", exemplo: "Consumo ou Permanente", colBanco: "catalogo.material.tipo_material" },
          { label: "Palavra-Chave / Denominação", tipo: "text", obrigatorio: true, valor: "PAPEL SULFITE A4 BRANCO", ajuda: "Termo genérico sem indicação de marcas restritivas.", exemplo: "Nome do material", colBanco: "catalogo.material.denominacao" },
          { label: "Grupo de Material", tipo: "select", obrigatorio: false, valor: "30.16 - MATERIAL DE EXPEDIENTE", opcoes: ["30.16 - MATERIAL DE EXPEDIENTE", "30.22 - MATERIAL DE LIMPEZA E HIGIENIZAÇÃO", "30.26 - MATERIAL ELÉTRICO E ELETRÔNICO", "52.35 - EQUIPAMENTOS DE TIC"], ajuda: "Grupo contábil de aplicação.", exemplo: "Grupo contábil", colBanco: "catalogo.material.id_grupo (FK)" }
        ],
        tabelaExtra: {
          titulo: "Materiais Encontrados no Catálogo Oficial",
          colunas: ["Código", "Denominação Padronizada", "Unidade", "Status", "Ação"],
          linhas: [
            ["004819", "PAPEL SULFITE FORMATO A4, 75 G/M2, ALVURA 90%, RESMA COM 500 FOLHAS", "RESMA", "🟢 ATIVO", "Utilizar Código"],
            ["009214", "PAPEL SULFITE RECICLADO A4 75 G/M2, RESMA COM 500 FOLHAS", "RESMA", "🟢 ATIVO", "Utilizar Código"]
          ]
        },
        alerta: "Se o item desejado já existir no catálogo, copie o código para instruir a requisição ou compra sem criar duplicidade.",
        proximo: 1
      },
      {
        nome: "Passo 2: Solicitação de Novo Item",
        telaTitulo: "Abertura de Solicitação de Cadastro de Material",
        instrucao: "Caso o item não exista, solicite sua homologação técnica pelo gestor do catálogo.",
        campos: [
          { label: "Denominação Proposta", tipo: "text", obrigatorio: true, valor: "MARCADOR PARA QUADRO BRANCO RECARREGÁVEL COR AZUL", ajuda: "Descrição clara e impessoal do material.", exemplo: "Nome padronizado", colBanco: "catalogo.solicitacao_cadastro_material.denominacao" },
          { label: "Unidade de Fornecimento", tipo: "select", obrigatorio: true, valor: "UNIDADE", opcoes: ["UNIDADE", "CAIXA", "PACOTE", "FRASCO", "RESMA", "QUILOGRAMA"], ajuda: "Padrão de embalagem de recebimento.", exemplo: "Unidade de medida", colBanco: "catalogo.material.id_unidade_medida (FK)" },
          { label: "Especificação Técnica Completa", tipo: "text", obrigatorio: true, valor: "Pincel marcador para lousa branca, tinta à base de álcool de fácil remoção a seco, ponta redonda macia em fibra de poliéster com traço entre 2mm e 5mm, corpo plástico ergonômico, tampa com vedação e sistema recarregável.", ajuda: "Propriedades físicas e normas ABNT.", exemplo: "Especificação técnica", colBanco: "catalogo.solicitacao_cadastro_material.especificacao (TEXT)" },
          { label: "Código CATMAT Federal (SIASG)", tipo: "text", obrigatorio: false, valor: "462918", ajuda: "Código da tabela do Comprasnet / Governo Federal.", exemplo: "6 dígitos", colBanco: "catalogo.material.codigo_catmat" },
          { label: "Justificativa da Inclusão", tipo: "text", obrigatorio: true, valor: "Item sustentável com recarga econômica para uso contínuo nas salas de aula de todos os cursos do Campus.", ajuda: "Necessidade de suprimento da unidade.", exemplo: "Motivação", colBanco: "catalogo.solicitacao_cadastro_material.justificativa" }
        ],
        alerta: "É vedada a citação de marcas específicas nas especificações, salvo padronização oficial justificada.",
        proximo: 0
      }
    ]
  },

  "TUT-ALM-01": {
    titulo: "TUT-ALM-01 — Requisição de Material de Consumo ao Almoxarifado",
    caminho: "SIPAC > Portal Administrativo > Requisições > Material > Almoxarifado > Cadastrar Requisição",
    passos: [
      {
        nome: "Passo 1: Almoxarifado & Unidade",
        telaTitulo: "Identificação da Unidade e Almoxarifado Responsável",
        instrucao: "Escolha o almoxarifado de atendimento e confirme a unidade requisitante dos insumos.",
        campos: [
          { label: "Unidade Requisitante", tipo: "text", obrigatorio: true, valor: "11.00.43.08 - COORDENAÇÃO DE GESTÃO DE PESSOAS CAMPUS MACEIÓ", ajuda: "Unidade que receberá e consumirá os materiais.", exemplo: "Setor Requisitante", colBanco: "almoxarifado.requisicao_material.id_unidade_requisitante (FK)" },
          { label: "Almoxarifado Atendente", tipo: "select", obrigatorio: true, valor: "ALMOXARIFADO CENTRAL - CAMPUS MACEIÓ", opcoes: ["ALMOXARIFADO CENTRAL - CAMPUS MACEIÓ", "ALMOXARIFADO CENTRAL - REITORIA", "ALMOXARIFADO SETORIAL - CAMPUS ARAPIRACA"], ajuda: "Depósito institucional vinculado ao seu campus.", exemplo: "Almoxarifado de atendimento", colBanco: "almoxarifado.requisicao_material.id_almoxarifado (FK)" },
          { label: "Destino Físico / Sala de Entrega", tipo: "text", obrigatorio: true, valor: "BLOCO ADMINISTRATIVO - SALA 14 (SGP)", ajuda: "Local físico para recebimento dos volumes.", exemplo: "Sala ou Bloco", colBanco: "almoxarifado.requisicao_material.local_entrega" }
        ],
        alerta: "Certifique-se de escolher o almoxarifado territorial correto do seu campus para que a entrega seja viabilizada.",
        proximo: 1
      },
      {
        nome: "Passo 2: Cesta de Materiais",
        telaTitulo: "Seleção de Itens e Quantidades Necessárias",
        instrucao: "Consulte os saldos disponíveis em estoque e inclua os itens necessários para o período.",
        campos: [
          { label: "Pesquisar Material no Depósito", tipo: "text", obrigatorio: true, valor: "004819 - PAPEL SULFITE A4 RESMA 500FLS", ajuda: "Nome ou código do item.", exemplo: "Nome do material", colBanco: "almoxarifado.item_requisicao.id_material (FK)" },
          { label: "Quantidade Solicitada", tipo: "text", obrigatorio: true, valor: "10 RESMAS", ajuda: "Volume condizente com a rotina mensal da unidade.", exemplo: "Quantidade", colBanco: "almoxarifado.item_requisicao.quantidade_solicitada (NUMERIC)" },
          { label: "Saldo Disponível no Almoxarifado", tipo: "text", obrigatorio: false, valor: "184 RESMAS DISPONÍVEIS", ajuda: "Estoque físico real verificado no sistema.", exemplo: "Saldo", colBanco: "almoxarifado.estoque.quantidade_atual" },
          { label: "Justificativa da Requisição", tipo: "text", obrigatorio: true, valor: "Suprimento de papel para confecção de prontuários, folhas de frequência e expedientes administrativos do setor.", ajuda: "Finalidade pública do consumo.", exemplo: "Justificativa de consumo", colBanco: "almoxarifado.requisicao_material.justificativa (TEXT)" }
        ],
        tabelaExtra: {
          titulo: "Cesta de Materiais da Requisição",
          colunas: ["Código", "Item", "Unidade", "Qtd Solicitada", "Ações"],
          linhas: [
            ["004819", "PAPEL SULFITE A4 75G RESMA 500 FLS", "RESMA", "10", "✅ Adicionado"],
            ["001204", "CANETA ESFEROGRÁFICA AZUL 1.0MM", "CAIXA C/ 50", "2", "✅ Adicionado"],
            ["003189", "GRAMPO COBREADO 26/6 CX 5000", "CAIXA", "3", "✅ Adicionado"]
          ]
        },
        alerta: "Ao clicar em 'Gravar e Enviar', o pedido entra na fila de triagem e separação do almoxarife.",
        proximo: 0
      }
    ]
  },

  "TUT-ALM-02": {
    titulo: "TUT-ALM-02 — Atendimento de Requisições e Baixa de Estoque",
    caminho: "SIPAC > Módulos > Almoxarifado > Requisições > Atender Requisições",
    passos: [
      {
        nome: "Passo 1: Separação & Atendimento",
        telaTitulo: "Triagem e Definição das Quantidades Atendidas",
        instrucao: "O almoxarife confere o saldo em depósito e define as quantidades a fornecer para cada item solicitado.",
        campos: [
          { label: "Requisição Selecionada", tipo: "text", obrigatorio: true, valor: "REQ-ALM-2026/0129 (Coord. Gestão de Pessoas)", ajuda: "Requisição com status ENVIADA.", exemplo: "Código da requisição", colBanco: "almoxarifado.requisicao_material.id_requisicao" },
          { label: "Material: Papel Sulfite A4", tipo: "text", obrigatorio: true, valor: "Solicitado: 10 Resmas | Saldo Estoque: 184 Resmas | Atender: 10 Resmas", ajuda: "Atendimento integral aprovado.", exemplo: "Qtd liberada", colBanco: "almoxarifado.item_requisicao.quantidade_atendida" },
          { label: "Material: Caneta Azul Cx 50", tipo: "text", obrigatorio: true, valor: "Solicitado: 2 Caixas | Saldo Estoque: 8 Caixas | Atender: 1 Caixa (Rateio)", ajuda: "Atendimento parcial justificado.", exemplo: "Qtd liberada", colBanco: "almoxarifado.item_requisicao.quantidade_atendida" },
          { label: "Motivo do Atendimento Parcial", tipo: "text", obrigatorio: false, valor: "Redução de 1 caixa de canetas para manter estoque de contingência dos demais setores até chegada de nova remessa licitada.", ajuda: "Esclarecimento de corte de cota.", exemplo: "Motivo de corte", colBanco: "almoxarifado.item_requisicao.observacao" }
        ],
        alerta: "Quantidades não atendidas em pedidos parciais são canceladas automaticamente sem geração de backorder.",
        proximo: 1
      },
      {
        nome: "Passo 2: Entrega e Baixa Contábil",
        telaTitulo: "Emissão da Guia de Fornecimento e Baixa no Estoque",
        instrucao: "Colha o Termo de Recebimento do portador e efetive a baixa imediata no saldo físico e contábil do almoxarifado.",
        campos: [
          { label: "Número da Guia de Fornecimento", tipo: "text", obrigatorio: true, valor: "GUIA-FORN-2026/0084", ajuda: "Número do documento de entrega gerado pelo SIPAC.", exemplo: "Número da Guia", colBanco: "almoxarifado.requisicao_material.numero_guia" },
          { label: "Servidor Recebedor", tipo: "text", obrigatorio: true, valor: "ANA PAULA MENEZES (SIAPE 2109482) - TÉCNICA EM ADMINISTRAÇÃO", ajuda: "Servidor que retirou os materiais no balcão.", exemplo: "Nome do recebedor", colBanco: "almoxarifado.requisicao_material.id_servidor_recebedor (FK)" },
          { label: "Valor Total da Baixa Contábil (R$)", tipo: "text", obrigatorio: true, valor: "R$ 314,80 (Custo Médio Ponderado)", ajuda: "Impacto no Relatório Mensal de Almoxarifado (RMA).", exemplo: "Valor contábil", colBanco: "almoxarifado.movimento_estoque.valor_total" },
          { label: "Status da Requisição", tipo: "select", obrigatorio: true, valor: "ATENDIDA (BAIXA CONCLUÍDA)", opcoes: ["ATENDIDA (BAIXA CONCLUÍDA)", "CANCELADA / DEVOLVIDA"], ajuda: "Conclusão definitiva da movimentação.", exemplo: "Status final", colBanco: "almoxarifado.requisicao_material.status" }
        ],
        alerta: "Ao confirmar, o sistema debita imediatamente o saldo de estoque e atualiza os custos contábeis do RMA.",
        proximo: 0
      }
    ]
  },

  "TUT-ALM-03": {
    titulo: "TUT-ALM-03 — Entrada de Materiais por Nota Fiscal e Estoque",
    caminho: "SIPAC > Módulos > Almoxarifado > Entradas > Cadastrar Entrada por Nota Fiscal",
    passos: [
      {
        nome: "Passo 1: NF-e & Empenho",
        telaTitulo: "Identificação da Nota Fiscal de Fornecedor e Empenho",
        instrucao: "Informe os dados fiscais da entrega do fornecedor contratado para vincular à despesa pública.",
        campos: [
          { label: "Almoxarifado Recebedor", tipo: "select", obrigatorio: true, valor: "ALMOXARIFADO CENTRAL - CAMPUS MACEIÓ", opcoes: ["ALMOXARIFADO CENTRAL - CAMPUS MACEIÓ", "ALMOXARIFADO CENTRAL - REITORIA", "ALMOXARIFADO SETORIAL - CAMPUS ARAPIRACA"], ajuda: "Depósito onde a carga foi descarregada.", exemplo: "Almoxarifado", colBanco: "almoxarifado.entrada_material.id_almoxarifado (FK)" },
          { label: "Chave de Acesso da NF-e (44 Dígitos)", tipo: "text", obrigatorio: true, valor: "27261100394460005887550010000492811827461920", ajuda: "Chave impressa no DANFE para importação XML.", exemplo: "44 dígitos", colBanco: "almoxarifado.entrada_material.chave_acesso_nfe" },
          { label: "Número e Série da Nota Fiscal", tipo: "text", obrigatorio: true, valor: "NF 000.049.281 — Série 1", ajuda: "Número do documento fiscal.", exemplo: "Número da NF", colBanco: "almoxarifado.entrada_material.numero_nota_fiscal" },
          { label: "Fornecedor / Razão Social", tipo: "text", obrigatorio: true, valor: "12.345.678/0001-90 — ALAGOAS SUPRIMENTOS E PAPELARIA LTDA", ajuda: "Empresa contratada homologada.", exemplo: "CNPJ e Razão Social", colBanco: "almoxarifado.entrada_material.id_fornecedor (FK)" },
          { label: "Número da Nota de Empenho", tipo: "text", obrigatorio: true, valor: "2026NE000142 (Pregão SRP 12/2026)", ajuda: "Empenho orçamentário do SIAFI vinculado.", exemplo: "Número do Empenho", colBanco: "almoxarifado.entrada_material.numero_empenho" },
          { label: "Valor Total da Nota (R$)", tipo: "text", obrigatorio: true, valor: "14.850,00", ajuda: "Valor monetário total a liquidar.", exemplo: "14.850,00", colBanco: "almoxarifado.entrada_material.valor_total (NUMERIC)" }
        ],
        alerta: "O valor total da nota fiscal deve bater rigorosamente com o somatório dos itens entregues para conciliação contábil.",
        proximo: 1
      },
      {
        nome: "Passo 2: Conferência dos Itens",
        telaTitulo: "Conferência Física e Incorporação ao Estoque",
        instrucao: "Confronte os itens entregues com a Nota de Empenho e ateste o recebimento definitivo dos suprimentos.",
        campos: [
          { label: "Item: Papel Sulfite A4 75g", tipo: "text", obrigatorio: true, valor: "500 Resmas Recebidas | R$ 26,50 Unitário | Total: R$ 13.250,00", ajuda: "Conferência física e dimensional aprovada.", exemplo: "Item da NF", colBanco: "almoxarifado.item_entrada_material" },
          { label: "Item: Pincel Marcador Quadro Branco", tipo: "text", obrigatorio: true, valor: "200 Unidades Recebidas | R$ 8,00 Unitário | Total: R$ 1.600,00", ajuda: "Conferência física e lote aprovados.", exemplo: "Item da NF", colBanco: "almoxarifado.item_entrada_material" },
          { label: "Atesto de Recebimento Definitivo", tipo: "select", obrigatorio: true, valor: "RECEBIMENTO DEFINITIVO APROVADO (CONFORME EDITAL)", opcoes: ["RECEBIMENTO DEFINITIVO APROVADO (CONFORME EDITAL)", "RECEBIMENTO PROVISÓRIO (AGUARDANDO LAUDO TÉCNICO)", "RECUSA PARCIAL COM DEVOLUÇÃO"], ajuda: "Atesto legal nos termos da Lei 14.133/2021.", exemplo: "Atesto", colBanco: "almoxarifado.entrada_material.termo_recebimento" }
        ],
        alerta: "Ao concluir, os itens ingressam imediatamente no saldo físico das prateleiras e a nota é encaminhada para liquidação.",
        proximo: 0
      }
    ]
  },

  "TUT-PRO-01": {
    "titulo": "TUT-PRO-01 — Autuação e Cadastro de Processo Eletrônico",
    "caminho": "SIPAC > Módulos > Protocolo > Processos > Cadastrar Processo",
    "passos": [
      {
        "nome": "Passo 1: Dados Gerais do Processo",
        "telaTitulo": "Classificação e Natureza do Processo Eletrônico",
        "instrucao": "Informe o tipo de processo conforme a tabela de temporalidade, o assunto detalhado e a natureza de sigilo.",
        "campos": [
          {
            "label": "Origem do Processo",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "PROCESSO INTERNO (IFAL)",
            "opcoes": [
              "PROCESSO INTERNO (IFAL)",
              "PROCESSO EXTERNO"
            ],
            "ajuda": "Indica se o processo nasceu no IFAL ou veio de órgão externo.",
            "exemplo": "Interno",
            "colBanco": "protocolo.processo.id_tipo_origem"
          },
          {
            "label": "Assunto Administrativo / CONARQ",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "024.11 - AQUISIÇÃO DE MATERIAIS DE CONSUMO",
            "opcoes": [
              "024.11 - AQUISIÇÃO DE MATERIAIS DE CONSUMO",
              "023.1 - CONCESSÃO DE DIÁRIAS",
              "022.3 - PROGRESSÃO FUNCIONAL"
            ],
            "ajuda": "Código de classificação arquivística do CONARQ.",
            "exemplo": "Código CONARQ",
            "colBanco": "protocolo.processo.id_classificacao_conarq"
          },
          {
            "label": "Natureza do Processo",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "OSTENSIVO (PÚBLICO)",
            "opcoes": [
              "OSTENSIVO (PÚBLICO)",
              "RESTRITO (LEI DE ACESSO À INFORMAÇÃO)"
            ],
            "ajuda": "Visibilidade do processo na consulta pública.",
            "exemplo": "Ostensivo",
            "colBanco": "protocolo.processo.id_natureza"
          },
          {
            "label": "Assunto Detalhado / Síntese",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Aquisição de condicionadores de ar para o Campus Murici",
            "ajuda": "Descrição resumida e clara do objeto demandado.",
            "exemplo": "Síntese da demanda",
            "colBanco": "protocolo.processo.assunto_detalhado (TEXT)"
          }
        ],
        "alerta": "Processos classificados como 'Restrito' exigem indicação expressa da hipótese legal de sigilo.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Interessados e Destino",
        "telaTitulo": "Vinculação de Partes e Primeira Tramitação",
        "instrucao": "Vincule os interessados e selecione a unidade destinatária para a primeira carga do processo.",
        "campos": [
          {
            "label": "Tipo de Interessado",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "UNIDADE DO IFAL",
            "opcoes": [
              "SERVIDOR",
              "UNIDADE DO IFAL",
              "DISCENTE",
              "PESSOA FÍSICA / JURÍDICA EXTERNA"
            ],
            "ajuda": "Categoria da parte interessada.",
            "exemplo": "Unidade",
            "colBanco": "protocolo.interessado_processo.tipo_interessado"
          },
          {
            "label": "Nome / Identificação do Interessado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "CAMPUS MURICI - DIRETORIA GERAL (11.01.25)",
            "ajuda": "Nome ou setor do demandante principal.",
            "exemplo": "Unidade demandante",
            "colBanco": "protocolo.interessado_processo.nome_interessado"
          },
          {
            "label": "Unidade de Destino Inicial",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "PROAD - PRÓ-REITORIA DE ADMINISTRAÇÃO (11.01.03)",
            "opcoes": [
              "PROAD - PRÓ-REITORIA DE ADMINISTRAÇÃO (11.01.03)",
              "DGP - GESTÃO PATRIMONIAL",
              "DPO - PLANEJAMENTO E ORÇAMENTO"
            ],
            "ajuda": "Setor para onde o processo seguirá imediatamente.",
            "exemplo": "Unidade de destino",
            "colBanco": "protocolo.movimentacao_processo.id_unidade_destino"
          },
          {
            "label": "Despacho Inicial de Autuação",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Encaminho para análise de viabilidade e instrução da compra.",
            "ajuda": "Despacho padrão que acompanha a capa.",
            "exemplo": "Despacho de abertura",
            "colBanco": "protocolo.despacho_processo.texto_despacho"
          }
        ],
        "alerta": "Ao confirmar, o SIPAC gera o Número Único de Protocolo (NUP) oficial 23041.XXXXXX/2026-XX.",
        "proximo": 0
      }
    ]
  },

  "TUT-PRO-02": {
    "titulo": "TUT-PRO-02 — Tramitação, Despacho e Juntada de Documentos",
    "caminho": "SIPAC > Módulos > Protocolo > Processos > Movimentação > Enviar Processo",
    "passos": [
      {
        "nome": "Passo 1: Juntada de Nova Peça",
        "telaTitulo": "Inclusão de Documento ou Parecer Técnico",
        "instrucao": "Inclua uma nova folha aos autos com assinatura eletrônica e indicação de assinantes.",
        "campos": [
          {
            "label": "Processo Selecionado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "23041.015482/2026-11 • AQUISIÇÃO DE MATERIAIS",
            "ajuda": "Processo ativo sob custódia da unidade.",
            "exemplo": "NUP",
            "colBanco": "protocolo.processo.numero_nup"
          },
          {
            "label": "Tipo de Documento / Peça",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "DESPACHO DE ENCAMINHAMENTO",
            "opcoes": [
              "DESPACHO DE ENCAMINHAMENTO",
              "PARECER TÉCNICO",
              "TERMO DE REFERÊNCIA",
              "OFÍCIO"
            ],
            "ajuda": "Classificação da peça documental juntada.",
            "exemplo": "Despacho",
            "colBanco": "protocolo.documento.id_tipo_documento"
          },
          {
            "label": "Tipo de Conferência de Autenticidade",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "DOCUMENTO ORIGINAL (NATO-DIGITAL)",
            "opcoes": [
              "DOCUMENTO ORIGINAL (NATO-DIGITAL)",
              "CÓPIA AUTENTICADA ADMINISTRATIVAMENTE",
              "CÓPIA SIMPLES"
            ],
            "ajuda": "Natureza probatória da folha digital.",
            "exemplo": "Original",
            "colBanco": "protocolo.documento.id_tipo_conferencia"
          },
          {
            "label": "Texto do Despacho / Parecer",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Manifesto concordância com o Estudo Técnico Preliminar e encaminho para abertura orçamentária.",
            "ajuda": "Teor da manifestação administrativa.",
            "exemplo": "Texto do despacho",
            "colBanco": "protocolo.documento.conteudo_texto"
          }
        ],
        "alerta": "A peça receberá numeração sequencial de juntada inalterável e assinatura eletrônica do operador.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Tramitação Eletrônica",
        "telaTitulo": "Envio do Processo para Outra Unidade",
        "instrucao": "Selecione o setor de destino e emita a Guia de Tramitação Eletrônica.",
        "campos": [
          {
            "label": "Unidade Destinatária",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "DPO - DIRETORIA DE PLANEJAMENTO E ORÇAMENTO (11.01.04)",
            "opcoes": [
              "DPO - DIRETORIA DE PLANEJAMENTO E ORÇAMENTO (11.01.04)",
              "COORDENADORIA DE LICITAÇÃO",
              "GABINETE DO REITOR"
            ],
            "ajuda": "Setor do IFAL que receberá a guarda do processo.",
            "exemplo": "Destino",
            "colBanco": "protocolo.guia_movimentacao.id_unidade_destino"
          },
          {
            "label": "Grau de Urgência do Trâmite",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "NORMAL (PRAZO REGULAMENTAR)",
            "opcoes": [
              "NORMAL (PRAZO REGULAMENTAR)",
              "URGENTE (ATÉ 48 HORAS)",
              "MUITO URGENTE (PRAZO JUDICIAL)"
            ],
            "ajuda": "Prioridade de leitura na caixa de entrada.",
            "exemplo": "Normal",
            "colBanco": "protocolo.movimentacao_processo.id_urgencia"
          },
          {
            "label": "Despacho de Envio na Guia",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Encaminhado para indicação de dotação orçamentária prévia.",
            "ajuda": "Resumo que constará na guia de remessa.",
            "exemplo": "Despacho",
            "colBanco": "protocolo.movimentacao_processo.despacho"
          }
        ],
        "alerta": "O processo sai imediatamente da carga da sua unidade e aguarda o recebimento no destino.",
        "proximo": 0
      }
    ]
  },

  "TUT-ORC-01": {
    "titulo": "TUT-ORC-01 — Consulta de Dotação e Execução Orçamentária",
    "caminho": "SIPAC > Portal Administrativo > Consultas > Orçamento > Saldo por Unidade",
    "passos": [
      {
        "nome": "Passo 1: Parâmetros da Consulta",
        "telaTitulo": "Filtros da Matriz de Créditos Orçamentários",
        "instrucao": "Selecione o exercício financeiro, a unidade orçamentária e o elemento de despesa.",
        "campos": [
          {
            "label": "Exercício Orçamentário",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "2026",
            "ajuda": "Ano financeiro da Lei Orçamentária Anual.",
            "exemplo": "2026",
            "colBanco": "orcamento.dotacao_orcamentaria.ano_exercicio"
          },
          {
            "label": "Unidade Orçamentária / Centro de Custo",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "11.01.24 - CAMPUS ARAPIRACA (DIRETORIA GERAL)",
            "opcoes": [
              "11.01.24 - CAMPUS ARAPIRACA (DIRETORIA GERAL)",
              "11.01.01 - REITORIA",
              "11.01.21 - CAMPUS MACEIÓ"
            ],
            "ajuda": "Unidade favorecida pelo orçamento.",
            "exemplo": "Campus",
            "colBanco": "orcamento.dotacao_orcamentaria.id_unidade"
          },
          {
            "label": "Fonte de Recursos",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "1000 - RECURSOS ORDINÁRIOS DO TESOURO",
            "opcoes": [
              "1000 - RECURSOS ORDINÁRIOS DO TESOURO",
              "1050 - RECURSOS PRÓPRIOS / CONVÊNIOS"
            ],
            "ajuda": "Origem da fonte orçamentária.",
            "exemplo": "1000",
            "colBanco": "orcamento.dotacao_orcamentaria.fonte_recursos"
          },
          {
            "label": "Grupo de Natureza de Despesa",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "3.3.90.30 - MATERIAL DE CONSUMO",
            "opcoes": [
              "3.3.90.30 - MATERIAL DE CONSUMO",
              "3.3.90.39 - SERVIÇOS TERCEIROS PJ",
              "4.4.90.52 - EQUIPAMENTOS PERMANENTES"
            ],
            "ajuda": "Classificação da conta da despesa.",
            "exemplo": "339030",
            "colBanco": "orcamento.dotacao_orcamentaria.id_natureza_despesa"
          }
        ],
        "alerta": "A consulta consolida em tempo real os créditos autorizados e as deduções de pré-empenhos.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Análise de Saldos e Extrato",
        "telaTitulo": "Demonstrativo de Execução e Saldo Disponível",
        "instrucao": "Confira os saldos empenhados, liquidados e o valor líquido disponível para novos gastos.",
        "campos": [
          {
            "label": "Dotação Atualizada da Unidade (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 450.000,00",
            "ajuda": "Crédito total disponível após remanejamentos.",
            "exemplo": "Dotação",
            "colBanco": "orcamento.dotacao_orcamentaria.valor_autorizado"
          },
          {
            "label": "Pré-Empenhado / Bloqueado (R$)",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "R$ 38.500,00 (Requisições em Trâmite)",
            "ajuda": "Recursos retidos por pedidos em andamento.",
            "exemplo": "Pré-empenho",
            "colBanco": "orcamento.dotacao_orcamentaria.valor_pre_empenhado"
          },
          {
            "label": "Empenhado Efetivo no SIAFI (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 295.000,00",
            "ajuda": "Valor comprometido com empenhos emitidos.",
            "exemplo": "Empenhado",
            "colBanco": "orcamento.dotacao_orcamentaria.valor_empenhado"
          },
          {
            "label": "Saldo Líquido Disponível para Compra (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 116.500,00",
            "ajuda": "Valor real que a unidade ainda pode autorizar.",
            "exemplo": "Saldo livre",
            "colBanco": "orcamento.dotacao_orcamentaria.saldo_disponivel"
          }
        ],
        "alerta": "Se o saldo livre for insuficiente, o sistema bloqueia novas requisições até a realização de remanejamento.",
        "proximo": 0
      }
    ]
  },

  "TUT-ORC-02": {
    "titulo": "TUT-ORC-02 — Descentralização e Remanejamento Orçamentário",
    "caminho": "SIPAC > Módulos > Orçamento > Movimentação Orçamentária > Remanejamento",
    "passos": [
      {
        "nome": "Passo 1: Processo e Unidade de Origem",
        "telaTitulo": "Definição do Débito Orçamentário",
        "instrucao": "Indique o processo autorizativo e a célula orçamentária cedente do recurso.",
        "campos": [
          {
            "label": "Processo Administrativo Autorizador",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "23041.018920/2026-44",
            "ajuda": "NUP que motivou e aprovou a transferência.",
            "exemplo": "NUP",
            "colBanco": "orcamento.movimentacao_credito.id_processo"
          },
          {
            "label": "Unidade Cedente (Débito)",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "11.01.01 - REITORIA - GABINETE",
            "opcoes": [
              "11.01.01 - REITORIA - GABINETE",
              "11.01.03 - PROAD CENTRAL"
            ],
            "ajuda": "Setor que abrirá mão de parte do saldo.",
            "exemplo": "Cedente",
            "colBanco": "orcamento.movimentacao_credito.id_dotacao_origem"
          },
          {
            "label": "Elemento de Despesa Cedido",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "3.3.90.39 - OUTROS SERVIÇOS DE TERCEIROS PJ",
            "opcoes": [
              "3.3.90.39 - OUTROS SERVIÇOS DE TERCEIROS PJ",
              "3.3.90.14 - DIÁRIAS"
            ],
            "ajuda": "Classificação da despesa na origem.",
            "exemplo": "339039",
            "colBanco": "orcamento.movimentacao_credito.natureza_origem"
          },
          {
            "label": "Valor a Remanejar (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 75.000,00",
            "ajuda": "Quantia monetária a deduzir da origem.",
            "exemplo": "75000.00",
            "colBanco": "orcamento.movimentacao_credito.valor_movimentado"
          }
        ],
        "alerta": "O sistema valida se a unidade cedente possui saldo livre igual ou superior ao montante transferido.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Unidade Favorecida e Confirmação",
        "telaTitulo": "Crédito no Destino e Emissão da NMO",
        "instrucao": "Indique o campus beneficiado e gere a Nota de Movimentação Orçamentária.",
        "campos": [
          {
            "label": "Unidade Favorecida (Crédito)",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "11.01.27 - CAMPUS VIÇOSA",
            "opcoes": [
              "11.01.27 - CAMPUS VIÇOSA",
              "11.01.25 - CAMPUS MURICI",
              "11.01.28 - CAMPUS PENEDO"
            ],
            "ajuda": "Campus que receberá o aporte de crédito.",
            "exemplo": "Favorecida",
            "colBanco": "orcamento.movimentacao_credito.id_dotacao_destino"
          },
          {
            "label": "Elemento de Despesa Destino",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "3.3.90.30 - MATERIAL DE CONSUMO",
            "opcoes": [
              "3.3.90.30 - MATERIAL DE CONSUMO",
              "3.3.90.39 - SERVIÇOS TERCEIROS PJ"
            ],
            "ajuda": "Conta onde o crédito será aportado.",
            "exemplo": "339030",
            "colBanco": "orcamento.movimentacao_credito.natureza_destino"
          },
          {
            "label": "Justificativa da Operação",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Aporte suplementar para compra de insumos do refeitório estudantil.",
            "ajuda": "Texto transcrito na Nota de Movimentação.",
            "exemplo": "Motivação",
            "colBanco": "orcamento.movimentacao_credito.justificativa"
          }
        ],
        "alerta": "Ao confirmar, a Nota de Movimentação Orçamentária (NMO) é emitida e o crédito entra imediatamente no campus.",
        "proximo": 0
      }
    ]
  },

  "TUT-LIQ-01": {
    "titulo": "TUT-LIQ-01 — Atesto de Nota Fiscal / Fatura",
    "caminho": "SIPAC > Módulos > Liquidação de Despesas > Nota Fiscal > Cadastrar",
    "passos": [
      {
        "nome": "Passo 1: Identificação da Fatura",
        "telaTitulo": "Cadastro do Documento Fiscal e Vínculo ao Empenho",
        "instrucao": "Transcreva a chave de acesso da NF-e e associe ao contrato e empenho vigentes.",
        "campos": [
          {
            "label": "Tipo de Documento Fiscal",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "NOTA FISCAL ELETRÔNICA (NF-e)",
            "opcoes": [
              "NOTA FISCAL ELETRÔNICA (NF-e)",
              "NOTA FISCAL DE SERVIÇOS (NFS-e)",
              "FATURA COMERCIAL"
            ],
            "ajuda": "Tipo do comprovante fiscal apresentado.",
            "exemplo": "NF-e",
            "colBanco": "liquidacao.nota_fiscal.tipo_documento"
          },
          {
            "label": "Chave de Acesso NF-e (44 Dígitos)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "27261112345678000190550010000894121827461942",
            "ajuda": "Chave da SEFAZ para conferência automatizada.",
            "exemplo": "44 dígitos",
            "colBanco": "liquidacao.nota_fiscal.chave_acesso_nfe"
          },
          {
            "label": "Contrato Administrativo Vinculado",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "CONTRATO Nº 08/2025 - SERVIÇOS DE LIMPEZA E CONSERVAÇÃO",
            "opcoes": [
              "CONTRATO Nº 08/2025 - SERVIÇOS DE LIMPEZA E CONSERVAÇÃO",
              "CONTRATO Nº 14/2026 - VIGILÂNCIA"
            ],
            "ajuda": "Contrato formal que ampara a despesa.",
            "exemplo": "Contrato",
            "colBanco": "liquidacao.nota_fiscal.id_contrato"
          },
          {
            "label": "Nota de Empenho (NE)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "2026NE000214 (Saldo Atual: R$ 42.000,00)",
            "ajuda": "Empenho emitido no SIAFI com saldo suficiente.",
            "exemplo": "NE",
            "colBanco": "liquidacao.nota_fiscal.id_empenho"
          },
          {
            "label": "Valor Bruto Faturado (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 18.450,00",
            "ajuda": "Valor nominal integral da nota fiscal.",
            "exemplo": "18450.00",
            "colBanco": "liquidacao.nota_fiscal.valor_bruto"
          }
        ],
        "alerta": "O sistema confere se o CNPJ da nota coincide exatamente com a razão social da contratada.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Emissão do Parecer e Atesto",
        "telaTitulo": "Declaração de Conformidade pelo Fiscal Técnico",
        "instrucao": "Ateste a execução dos serviços e aprove a fatura para encaminhamento contábil.",
        "campos": [
          {
            "label": "Situação do Atesto",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "RECEBIMENTO DEFINITIVO (SERVIÇOS CONFORMES / APROVADOS)",
            "opcoes": [
              "RECEBIMENTO DEFINITIVO (SERVIÇOS CONFORMES / APROVADOS)",
              "RECEBIMENTO PROVISÓRIO",
              "ATESTO COM RESSALVA / GLOSA"
            ],
            "ajuda": "Manifestação formal da fiscalização técnica.",
            "exemplo": "Definitivo",
            "colBanco": "liquidacao.atesto_fiscal.tipo_atesto"
          },
          {
            "label": "Competência / Mês de Referência",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Outubro / 2026",
            "ajuda": "Período em que o serviço foi prestado.",
            "exemplo": "Mês/Ano",
            "colBanco": "liquidacao.atesto_fiscal.competencia"
          },
          {
            "label": "Parecer Técnico do Fiscal",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Serviços executados integralmente conforme planilha de medição nº 10/2026. Atesto para liquidação.",
            "ajuda": "Certificação formal assinada pelo fiscal.",
            "exemplo": "Parecer",
            "colBanco": "liquidacao.atesto_fiscal.parecer_tecnico"
          }
        ],
        "alerta": "Ao atestar, a nota fiscal é bloqueada para edições e transferida para a fila de liquidação do setor financeiro.",
        "proximo": 0
      }
    ]
  },

  "TUT-LIQ-02": {
    "titulo": "TUT-LIQ-02 — Liquidação de Despesa e Envio para Pagamento",
    "caminho": "SIPAC > Módulos > Liquidação de Despesas > Liquidar / Enviar para Pagamento",
    "passos": [
      {
        "nome": "Passo 1: Retenções Tributárias e Deduções",
        "telaTitulo": "Apuração de Tributos Federais e Municipais",
        "instrucao": "Confira as certidões do SICAF e calcule as retenções na fonte (IRRF, INSS, ISS, PIS/COFINS).",
        "campos": [
          {
            "label": "Nota Fiscal Selecionada",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "NF 000.089.412 • LIMPEZA TOTAL LTDA (R$ 18.450,00)",
            "ajuda": "Fatura atestada pronta para liquidação.",
            "exemplo": "NF",
            "colBanco": "liquidacao.liquidacao_despesa.id_nota_fiscal"
          },
          {
            "label": "Situação das Certidões no SICAF",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "REGULAR (RECEITA FEDERAL, FGTS E CNDT ATIVAS)",
            "ajuda": "Conferência online automática das certidões.",
            "exemplo": "Regular",
            "colBanco": "liquidacao.liquidacao_despesa.status_sicaf"
          },
          {
            "label": "Retenção de IRRF e Contribuições (4,8% + 4,65%)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "- R$ 1.741,68 (DARF 6147)",
            "ajuda": "Retenção tributária conforme IN RFB 1.234/2012.",
            "exemplo": "DARF",
            "colBanco": "liquidacao.retencao_tributaria.valor_tributo"
          },
          {
            "label": "Valor Líquido a Pagar ao Fornecedor (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 16.708,32",
            "ajuda": "Valor líquido da Ordem Bancária.",
            "exemplo": "Líquido",
            "colBanco": "liquidacao.liquidacao_despesa.valor_liquido_pago"
          }
        ],
        "alerta": "Empresas optantes pelo Simples Nacional devidamente comprovadas são isentas de retenção de IRPJ e contribuições.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Nota de Liquidação (NL) e SIAFI",
        "telaTitulo": "Contabilização e Transmissão para Ordem Bancária",
        "instrucao": "Vincule os dados bancários do credor e gere a Nota de Liquidação contábil.",
        "campos": [
          {
            "label": "Domicílio Bancário do Favorecido",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "BANCO DO BRASIL • AG: 0058-2 • C/C: 19842-1",
            "ajuda": "Conta bancária cadastrada no SIAFI.",
            "exemplo": "Dados bancários",
            "colBanco": "liquidacao.liquidacao_despesa.dados_bancarios"
          },
          {
            "label": "Número da Nota de Liquidação (NL)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "2026NL000185",
            "ajuda": "Número oficial gerado para o SIAFI.",
            "exemplo": "NL",
            "colBanco": "liquidacao.liquidacao_despesa.numero_nl"
          },
          {
            "label": "Assinatura do Contador Responsável",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "LIQUIDAÇÃO CONFERIDA E APROVADA PARA PAGAMENTO",
            "opcoes": [
              "LIQUIDAÇÃO CONFERIDA E APROVADA PARA PAGAMENTO",
              "DEVOLVER COM PENDÊNCIA TRIBUTÁRIA"
            ],
            "ajuda": "Chave de autenticação contábil do servidor.",
            "exemplo": "Aprovado",
            "colBanco": "liquidacao.liquidacao_despesa.status_liquidacao"
          }
        ],
        "alerta": "Ao concluir, o processo segue para a fila de autorização bancária (OB) do Ordenador de Despesas.",
        "proximo": 0
      }
    ]
  },

  "TUT-CMP-01": {
    "titulo": "TUT-CMP-01 — Cadastro de Requisição de Compra e DFD",
    "caminho": "SIPAC > Portal Administrativo > Requisições > Compra > Cadastrar Requisição",
    "passos": [
      {
        "nome": "Passo 1: Justificativa da Demanda (DFD)",
        "telaTitulo": "Documento de Formalização da Demanda",
        "instrucao": "Descreva a necessidade pública e a finalidade pretendida conforme o plano de contratações.",
        "campos": [
          {
            "label": "Unidade Requisitante",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "11.01.25 - CAMPUS MURICI (DIRETORIA GERAL)",
            "opcoes": [
              "11.01.25 - CAMPUS MURICI (DIRETORIA GERAL)",
              "11.01.21 - CAMPUS MACEIÓ"
            ],
            "ajuda": "Setor que demanda o material.",
            "exemplo": "Campus",
            "colBanco": "compras.requisicao_compra.id_unidade_requisitante"
          },
          {
            "label": "Tipo de Demanda",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "INCLUSÃO NO PLANO ANUAL DE CONTRATAÇÕES (PCA) / SRP",
            "opcoes": [
              "INCLUSÃO NO PLANO ANUAL DE CONTRATAÇÕES (PCA) / SRP",
              "DISPENSA DE LICITAÇÃO POR VALOR"
            ],
            "ajuda": "Enquadramento do processo de aquisição.",
            "exemplo": "PCA",
            "colBanco": "compras.requisicao_compra.id_tipo_requisicao"
          },
          {
            "label": "Justificativa da Contratação (DFD)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Aquisição de aparelhos split 18.000 BTUs para equipar salas de aula do Bloco B.",
            "ajuda": "Motivação clara alinhada às metas institucionais.",
            "exemplo": "Justificativa",
            "colBanco": "compras.requisicao_compra.justificativa_demanda"
          }
        ],
        "alerta": "A requisição inaugura a fase de planejamento e será agrupada pela PROAD no calendário de compras.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Itens do Catálogo e Quantidades",
        "telaTitulo": "Seleção de Materiais Padronizados CATMAT",
        "instrucao": "Selecione os itens cadastrados no catálogo e indique os quantitativos estimados.",
        "campos": [
          {
            "label": "Item do Catálogo CATMAT",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "481920 - CONDICIONADOR DE AR SPLIT INVERTER 18000 BTUS",
            "opcoes": [
              "481920 - CONDICIONADOR DE AR SPLIT INVERTER 18000 BTUS",
              "481921 - SPLIT 24000 BTUS"
            ],
            "ajuda": "Código padronizado do catálogo do IFAL.",
            "exemplo": "CATMAT",
            "colBanco": "compras.item_requisicao_compra.id_material"
          },
          {
            "label": "Quantidade Requisitada para o Campus",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "12 Unidades",
            "ajuda": "Estimativa anual de consumo da unidade.",
            "exemplo": "12",
            "colBanco": "compras.item_requisicao_compra.quantidade_solicitada"
          },
          {
            "label": "Preço Unitário Estimado (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 3.850,00",
            "ajuda": "Valor obtido na pesquisa prévia de preços.",
            "exemplo": "3850.00",
            "colBanco": "compras.item_requisicao_compra.valor_estimado_unitario"
          },
          {
            "label": "Valor Total Estimado do Item (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 46.200,00",
            "ajuda": "Multiplicação automática de quantidade x preço.",
            "exemplo": "Total",
            "colBanco": "compras.item_requisicao_compra.valor_total_item"
          }
        ],
        "alerta": "Ao enviar, a requisição segue para autorização eletrônica da chefia imediata no Portal Administrativo.",
        "proximo": 0
      }
    ]
  },

  "TUT-CMP-02": {
    "titulo": "TUT-CMP-02 — Consolidação do Plano de Compras e Agrupamento",
    "caminho": "SIPAC > Módulos > Compras > Plano de Compras > Consolidar Requisições",
    "passos": [
      {
        "nome": "Passo 1: Agrupamento de Requisições dos Campi",
        "telaTitulo": "Filtro de Pedidos Homogêneos para Ganho de Escala",
        "instrucao": "Selecione a linha de suprimento e agrupe as requisições autorizadas de todos os campi.",
        "campos": [
          {
            "label": "Linha de Fornecimento / Grupo de Material",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "52.34 - APARELHOS E EQUIPAMENTOS DE CLIMATIZAÇÃO",
            "opcoes": [
              "52.34 - APARELHOS E EQUIPAMENTOS DE CLIMATIZAÇÃO",
              "52.42 - MOBILIÁRIO EM GERAL",
              "33.90 - MATERIAL DE CONSUMO"
            ],
            "ajuda": "Categoria homogênea de contratação.",
            "exemplo": "Grupo de material",
            "colBanco": "compras.consolidacao_compras.id_grupo_material"
          },
          {
            "label": "Requisições Selecionadas para o Lote",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "7 Requisições Autorizadas (Campi Maceió, Arapiraca, Murici, Piranhas, etc.)",
            "ajuda": "Pedidos individuais agrupados em escala.",
            "exemplo": "Requisições",
            "colBanco": "compras.consolidacao_compras.quantidade_requisicoes"
          },
          {
            "label": "Quantidade Global Consolidada",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "140 Unidades (Rateio automático por campus)",
            "ajuda": "Soma de todas as demandas institucionais.",
            "exemplo": "140",
            "colBanco": "compras.item_consolidado.quantidade_total"
          },
          {
            "label": "Valor Global Estimado do Certame (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 485.000,00",
            "ajuda": "Orçamento referencial para o edital.",
            "exemplo": "485000.00",
            "colBanco": "compras.consolidacao_compras.valor_total_estimado"
          }
        ],
        "alerta": "A consolidação centralizada previne o fracionamento indevido de despesa vedado pela Lei 14.133/2021.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Definição da Modalidade e Envio",
        "telaTitulo": "Geração do Processo de Compra Consolidado",
        "instrucao": "Indique a modalidade licitatória e encaminhe o processo para a Coordenadoria de Licitações.",
        "campos": [
          {
            "label": "Modalidade Licitatória Recomendada",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "PREGÃO ELETRÔNICO (SISTEMA DE REGISTRO DE PREÇOS)",
            "opcoes": [
              "PREGÃO ELETRÔNICO (SISTEMA DE REGISTRO DE PREÇOS)",
              "DISPENSA ELETRÔNICA"
            ],
            "ajuda": "Forma legal de contratação pública.",
            "exemplo": "Pregão SRP",
            "colBanco": "compras.consolidacao_compras.id_modalidade"
          },
          {
            "label": "Número do Processo de Compra Gerado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PROC-CMP-2026/00028",
            "ajuda": "Número único que identificará o certame.",
            "exemplo": "PROC-CMP",
            "colBanco": "compras.consolidacao_compras.numero_consolidacao"
          },
          {
            "label": "Parecer de Encaminhamento para Edital",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Demanda consolidada com Termo de Referência unificado. Encaminho para autuação do pregão.",
            "ajuda": "Despacho para a equipe de licitação.",
            "exemplo": "Despacho",
            "colBanco": "compras.consolidacao_compras.despacho"
          }
        ],
        "alerta": "Ao consolidar, os itens ficam bloqueados para novas edições e prontos para instrução do edital.",
        "proximo": 0
      }
    ]
  },

  "TUT-LIC-01": {
    "titulo": "TUT-LIC-01 — Formalização de Processo Licitatório e Edital",
    "caminho": "SIPAC > Módulos > Licitação > Processos Licitatórios > Cadastrar",
    "passos": [
      {
        "nome": "Passo 1: Modalidade e Critério de Julgamento",
        "telaTitulo": "Configuração Jurídica do Certame Licitatório",
        "instrucao": "Importe o processo de compras consolidado e configure as regras de disputa do edital.",
        "campos": [
          {
            "label": "Processo de Compra Vinculado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PROC-CMP-2026/00028 • CLIMATIZAÇÃO",
            "ajuda": "Origem da demanda com TR aprovado.",
            "exemplo": "Processo Compra",
            "colBanco": "licitacao.licitacao.id_processo_compra"
          },
          {
            "label": "Modalidade da Licitação",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "PREGÃO ELETRÔNICO (LEI 14.133/2021)",
            "opcoes": [
              "PREGÃO ELETRÔNICO (LEI 14.133/2021)",
              "CONCORRÊNCIA ELETRÔNICA",
              "DISPENSA ELETRÔNICA"
            ],
            "ajuda": "Enquadramento legal do certame.",
            "exemplo": "Pregão",
            "colBanco": "licitacao.licitacao.id_modalidade"
          },
          {
            "label": "Critério de Julgamento",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "MENOR PREÇO POR ITEM",
            "opcoes": [
              "MENOR PREÇO POR ITEM",
              "MENOR PREÇO POR GRUPO/LOTE",
              "MAIOR DESCONTO"
            ],
            "ajuda": "Critério de escolha da melhor proposta.",
            "exemplo": "Menor preço",
            "colBanco": "licitacao.lote_licitacao.criterio_julgamento"
          },
          {
            "label": "Número do Edital / UASG",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PREGÃO ELETRÔNICO Nº 90014/2026 (UASG 158148 - IFAL)",
            "ajuda": "Código que será publicado no Compras.gov.br.",
            "exemplo": "90014/2026",
            "colBanco": "licitacao.licitacao.numero_licitacao"
          }
        ],
        "alerta": "Itens com valor até R$ 80.000,00 possuem cota de participação exclusiva para ME/EPP.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Cronograma e Publicação Oficial",
        "telaTitulo": "Anexos Jurídicos e Publicidade no PNCP/DOU",
        "instrucao": "Anexe a minuta do edital, parecer da AGU e registre a data da sessão pública de lances.",
        "campos": [
          {
            "label": "Data e Hora da Sessão Pública",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "25/11/2026 às 09:00h",
            "ajuda": "Data oficial de abertura da disputa.",
            "exemplo": "DD/MM/AAAA HH:MM",
            "colBanco": "licitacao.licitacao.data_abertura_sessao"
          },
          {
            "label": "Pregoeiro / Agente de Contratação",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "CARLOS EDUARDO SILVA (PORTARIA Nº 102/2026-GR)",
            "opcoes": [
              "CARLOS EDUARDO SILVA (PORTARIA Nº 102/2026-GR)",
              "MARIANA ALVES DE SOUZA"
            ],
            "ajuda": "Servidor designado para presidir a sessão.",
            "exemplo": "Pregoeiro",
            "colBanco": "licitacao.licitacao.id_pregoeiro_agente"
          },
          {
            "label": "Parecer Jurídico da Procuradoria (AGU)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PARECER Nº 00481/2026/PF-IFAL/PGF/AGU - APROVADO COM RESSALVAS ATENDIDAS",
            "ajuda": "Conformidade jurídica da minuta do edital.",
            "exemplo": "Parecer AGU",
            "colBanco": "licitacao.licitacao.parecer_juridico"
          }
        ],
        "alerta": "Ao confirmar, o extrato é gerado para publicação no Diário Oficial e sincronização com o PNCP.",
        "proximo": 0
      }
    ]
  },

  "TUT-LIC-02": {
    "titulo": "TUT-LIC-02 — Cadastro e Julgamento de Propostas",
    "caminho": "SIPAC > Módulos > Licitação > Julgamento de Propostas > Julgar",
    "passos": [
      {
        "nome": "Passo 1: Adjudicação das Propostas Vencedoras",
        "telaTitulo": "Lançamento do Resultado da Disputa e Habilitação",
        "instrucao": "Registre a empresa vencedora, marca/modelo aceito e o preço homologado na negociação.",
        "campos": [
          {
            "label": "Licitação em Julgamento",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PREGÃO ELETRÔNICO Nº 90014/2026 • AR-CONDICIONADO",
            "ajuda": "Certame com sessão pública encerrada.",
            "exemplo": "Pregão",
            "colBanco": "licitacao.licitacao.numero_licitacao"
          },
          {
            "label": "Fornecedor Vencedor Adjudicado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "12.345.678/0001-90 — ALAGOAS CLIMATIZAÇÃO LTDA",
            "ajuda": "Razão social da empresa arrematante.",
            "exemplo": "CNPJ/Nome",
            "colBanco": "licitacao.proposta_vencedora.id_fornecedor"
          },
          {
            "label": "Marca e Modelo Homologado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "SPLIT INVERTER ELGIN ECO PLUS II 18000 BTUS",
            "ajuda": "Produto aceito na conformidade técnica.",
            "exemplo": "Marca/Modelo",
            "colBanco": "licitacao.proposta_vencedora.marca_ofertada"
          },
          {
            "label": "Preço Unitário Homologado (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 3.250,00 (Desconto de 15,58% sobre a estimativa)",
            "ajuda": "Valor final após a fase de lances.",
            "exemplo": "3250.00",
            "colBanco": "licitacao.proposta_vencedora.valor_unitario_final"
          }
        ],
        "alerta": "A conferência de regularidade fiscal no SICAF e atestados de capacidade técnica é mandatória.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Ata da Sessão e Homologação",
        "telaTitulo": "Homologação do Resultado pelo Ordenador de Despesas",
        "instrucao": "Anexe a ata da sessão do Compras.gov.br e submeta ao Reitor para homologação.",
        "campos": [
          {
            "label": "Valor Total Adjudicado no Pregão (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 455.000,00 (Economia institucional de R$ 30.000,00)",
            "ajuda": "Somatório dos lances vencedores.",
            "exemplo": "455000.00",
            "colBanco": "licitacao.proposta_vencedora.valor_total_item"
          },
          {
            "label": "Despacho Conclusivo do Pregoeiro",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Certame adjudicado sem recursos pendentes. Encaminho para homologação.",
            "ajuda": "Manifestação final da comissão.",
            "exemplo": "Despacho",
            "colBanco": "licitacao.licitacao.despacho_pregoeiro"
          },
          {
            "label": "Decisão da Autoridade Competente",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "HOMOLOGAR RESULTADO DO CERTAME",
            "opcoes": [
              "HOMOLOGAR RESULTADO DO CERTAME",
              "REVOGAR POR INTERESSE PÚBLICO",
              "ANULAR POR ILEGALIDADE"
            ],
            "ajuda": "Ato discricionário do Reitor / PROAD.",
            "exemplo": "Homologar",
            "colBanco": "licitacao.homologacao_licitacao.despacho_homologacao"
          }
        ],
        "alerta": "A homologação encerra o certame e habilita a emissão da Ata de Registro de Preços ou do Contrato.",
        "proximo": 0
      }
    ]
  },

  "TUT-ARP-01": {
    "titulo": "TUT-ARP-01 — Adesão a Ata de Registro de Preços (\"Carona\")",
    "caminho": "SIPAC > Módulos > Registro de Preços > Adesão à Ata > Cadastrar Solicitação",
    "passos": [
      {
        "nome": "Passo 1: Dados do Órgão Gerenciador e Ata",
        "telaTitulo": "Identificação da Ata Externa de Outro Órgão",
        "instrucao": "Informe o órgão gerenciador da ata, número do pregão e vigência do registro.",
        "campos": [
          {
            "label": "Órgão Gerenciador da Ata",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "UASG 153166 - UNIVERSIDADE FEDERAL DO RIO GRANDE DO NORTE (UFRN)",
            "ajuda": "Entidade pública que realizou a licitação.",
            "exemplo": "UFRN",
            "colBanco": "registro_preco.adesao_ata.orgao_gerenciador"
          },
          {
            "label": "Número da Ata de Registro de Preços",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "ATA SRP Nº 42/2026 (PREGÃO Nº 90022/2026)",
            "ajuda": "Código identificador da ata de origem.",
            "exemplo": "Ata 42/2026",
            "colBanco": "registro_preco.adesao_ata.numero_ata_origem"
          },
          {
            "label": "Data Limite de Vigência da Ata",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "18/09/2027",
            "ajuda": "Adesão só é válida se realizada durante a vigência.",
            "exemplo": "DD/MM/AAAA",
            "colBanco": "registro_preco.adesao_ata.data_fim_vigencia"
          },
          {
            "label": "Fornecedor Registrado na Ata",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "00.123.456/0001-78 — SUPORTE BRASIL EQUIPAMENTOS LTDA",
            "ajuda": "Empresa beneficiária registrada na ata externa.",
            "exemplo": "Fornecedor",
            "colBanco": "registro_preco.adesao_ata.id_fornecedor"
          }
        ],
        "alerta": "A adesão exige vantajosidade comprovada em relação aos preços vigentes de mercado.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Itens, Quantitativos e Limite de 50%",
        "telaTitulo": "Vínculo de Itens e Respeito aos Limites Legais",
        "instrucao": "Vincule o item ao catálogo do IFAL e informe os quantitativos respeitando o teto de 50%.",
        "campos": [
          {
            "label": "Item Correspondente no Catálogo IFAL",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "512930 - NOBREAK SENOIDAL ONLINE 3KVA RACK",
            "opcoes": [
              "512930 - NOBREAK SENOIDAL ONLINE 3KVA RACK",
              "512931 - NOBREAK 1.5KVA"
            ],
            "ajuda": "Vínculo com o código do catálogo institucional.",
            "exemplo": "Nobreak 3kVA",
            "colBanco": "registro_preco.item_adesao_ata.id_material"
          },
          {
            "label": "Preço Unitário Registrado na Ata (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 2.450,00",
            "ajuda": "Preço fixado na ata do órgão gerenciador.",
            "exemplo": "2450.00",
            "colBanco": "registro_preco.item_adesao_ata.valor_unitario"
          },
          {
            "label": "Qtd. Total Registrada na Origem",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "100 Unidades",
            "ajuda": "Quantitativo integral do edital do gerenciador.",
            "exemplo": "100",
            "colBanco": "registro_preco.item_adesao_ata.quantidade_origem"
          },
          {
            "label": "Quantidade Pretendida pelo IFAL",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "30 Unidades (Dentro do limite legal de 50%)",
            "ajuda": "Máximo legal permitido de até 50% por órgão carona.",
            "exemplo": "30",
            "colBanco": "registro_preco.item_adesao_ata.quantidade_autorizada"
          },
          {
            "label": "Anuência do Órgão e do Fornecedor",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "DOCUMENTOS DE ANUÊNCIA ANEXADOS E APROVADOS",
            "opcoes": [
              "DOCUMENTOS DE ANUÊNCIA ANEXADOS E APROVADOS",
              "PENDÊNCIA DE OFÍCIO"
            ],
            "ajuda": "Concordância expressa do gerenciador e contratada.",
            "exemplo": "Anuência",
            "colBanco": "registro_preco.adesao_ata.status_adesao"
          }
        ],
        "alerta": "Ao confirmar, a ata é ativada no SIPAC com saldo reservado para emissão dos empenhos.",
        "proximo": 0
      }
    ]
  },

  "TUT-ARP-02": {
    "titulo": "TUT-ARP-02 — Controle de Saldos e Empenhos de Ata",
    "caminho": "SIPAC > Módulos > Registro de Preços > Gestão de Atas > Consultar Saldos",
    "passos": [
      {
        "nome": "Passo 1: Extrato de Saldos da Ata",
        "telaTitulo": "Monitoramento de Quantitativos e Cotas Setoriais",
        "instrucao": "Localize a ata e verifique o saldo remanescente disponível por campus.",
        "campos": [
          {
            "label": "Ata de Registro de Preços",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "ATA SRP Nº 14/2026 - IFAL • CLIMATIZAÇÃO",
            "ajuda": "Ata homologada em vigência.",
            "exemplo": "Ata 14/2026",
            "colBanco": "registro_preco.ata_registro_preco.numero_ata"
          },
          {
            "label": "Item Selecionado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Item 01 - Split Inverter 18.000 BTUs (R$ 3.250,00)",
            "ajuda": "Item a ser empenhado.",
            "exemplo": "Item 01",
            "colBanco": "registro_preco.item_ata.id_material"
          },
          {
            "label": "Quantidade Total Registrada",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "140 Unidades",
            "ajuda": "Capacidade total da ata.",
            "exemplo": "140",
            "colBanco": "registro_preco.item_ata.quantidade_total_registrada"
          },
          {
            "label": "Quantidade Já Consumida / Empenhada",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "45 Unidades",
            "ajuda": "Total acumulado de pedidos anteriores.",
            "exemplo": "45",
            "colBanco": "registro_preco.item_ata.quantidade_consumida"
          },
          {
            "label": "Saldo Global Disponível na Ata",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "95 Unidades Livres",
            "ajuda": "Limite físico para novos pedidos.",
            "exemplo": "95",
            "colBanco": "registro_preco.item_ata.saldo_disponivel"
          }
        ],
        "alerta": "O sistema impede pedidos que ultrapassem o saldo da ata sob pena de nulidade da compra.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Emissão da Autorização de Fornecimento",
        "telaTitulo": "Geração do Pedido de Empenho para o Fornecedor",
        "instrucao": "Indique a cota do campus requisitante e gere o pedido de fornecimento.",
        "campos": [
          {
            "label": "Campus / Unidade Solicitante",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "11.01.25 - CAMPUS MURICI (COTA DISPONÍVEL: 12)",
            "opcoes": [
              "11.01.25 - CAMPUS MURICI (COTA DISPONÍVEL: 12)",
              "11.01.24 - CAMPUS ARAPIRACA (COTA: 15)"
            ],
            "ajuda": "Campus titular da cota de compras.",
            "exemplo": "Campus",
            "colBanco": "registro_preco.pedido_fornecimento_ata.id_unidade_solicitante"
          },
          {
            "label": "Quantidade do Pedido Atual",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "10 Unidades",
            "ajuda": "Número de itens a entregar nesta remessa.",
            "exemplo": "10",
            "colBanco": "registro_preco.pedido_fornecimento_ata.quantidade_solicitada"
          },
          {
            "label": "Valor Total do Pedido (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 32.500,00",
            "ajuda": "Valor da Nota de Empenho a ser emitida.",
            "exemplo": "32500.00",
            "colBanco": "registro_preco.pedido_fornecimento_ata.valor_total_pedido"
          },
          {
            "label": "Prazo de Entrega Contratual",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "15 Dias Corridos (Conforme Edital)",
            "ajuda": "Data limite a contar da emissão do empenho.",
            "exemplo": "15 dias",
            "colBanco": "registro_preco.pedido_fornecimento_ata.prazo_entrega"
          }
        ],
        "alerta": "Ao confirmar, o saldo do item é baixado na ata e o processo segue para a emissão da Nota de Empenho no SIAFI.",
        "proximo": 0
      }
    ]
  },

  "TUT-CON-01": {
    "titulo": "TUT-CON-01 — Cadastro de Contrato e Portaria de Fiscalização",
    "caminho": "SIPAC > Módulos > Contratos > Contrato > Cadastrar Contrato",
    "passos": [
      {
        "nome": "Passo 1: Cláusulas Gerais e Vigência",
        "telaTitulo": "Formalização do Instrumento Contratual",
        "instrucao": "Vincule a licitação homologada, informe a vigência, valor global e garantia contratual.",
        "campos": [
          {
            "label": "Licitação ou Dispensa de Origem",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PREGÃO ELETRÔNICO Nº 90014/2026 (IFAL)",
            "ajuda": "Certame que adjudicou o objeto.",
            "exemplo": "Pregão",
            "colBanco": "contratos.contrato.id_licitacao"
          },
          {
            "label": "Número do Contrato Administrativo",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "CONTRATO Nº 14/2026 — IFAL",
            "ajuda": "Sequencial oficial do instrumento.",
            "exemplo": "Contrato 14/2026",
            "colBanco": "contratos.contrato.numero_contrato"
          },
          {
            "label": "Período de Vigência Inicial",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "01/12/2026 até 01/12/2027 (12 Meses)",
            "ajuda": "Datas fixadas no instrumento assinado.",
            "exemplo": "Vigência",
            "colBanco": "contratos.contrato.data_fim_vigencia"
          },
          {
            "label": "Valor Global Anual (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 1.840.000,00",
            "ajuda": "Preço total do contrato no exercício.",
            "exemplo": "1840000.00",
            "colBanco": "contratos.contrato.valor_global"
          },
          {
            "label": "Garantia Contratual Apresentada",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "SEGURO-GARANTIA (5% DO VALOR GLOBAL - R$ 92.000,00)",
            "opcoes": [
              "SEGURO-GARANTIA (5% DO VALOR GLOBAL - R$ 92.000,00)",
              "CAUÇÃO EM DINHEIRO",
              "FIANÇA BANCÁRIA",
              "DISPENSADA POR LEI"
            ],
            "ajuda": "Comprovação da garantia nos termos da Lei 14.133.",
            "exemplo": "Seguro-garantia",
            "colBanco": "contratos.contrato.garantia_contratual"
          }
        ],
        "alerta": "Contratos com dedicação exclusiva de mão de obra exigem retenção de provisões em conta vinculada.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Designação dos Fiscais e Gestores",
        "telaTitulo": "Equipe de Fiscalização Contratual (IN 05/2017)",
        "instrucao": "Cadastre os fiscais técnico, administrativo e setoriais com o número da portaria do Reitor.",
        "campos": [
          {
            "label": "Gestor do Contrato (Coordenação Geral)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "RICARDO JOSÉ ALBUQUERQUE (SIAPE 1984210)",
            "ajuda": "Servidor responsável pela gestão administrativa.",
            "exemplo": "Gestor",
            "colBanco": "contratos.fiscal_contrato.id_servidor (Tipo Gestor)"
          },
          {
            "label": "Fiscal Técnico Titular",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "ANA PAULA BEZERRA (SIAPE 2049182)",
            "ajuda": "Fiscal responsável pelo atesto técnico das faturas.",
            "exemplo": "Fiscal técnico",
            "colBanco": "contratos.fiscal_contrato.id_servidor (Tipo Técnico)"
          },
          {
            "label": "Fiscal Administrativo",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "LUCAS MARCOS DE LIMA (SIAPE 1827461)",
            "ajuda": "Fiscal que confere encargos trabalhistas e previdenciários.",
            "exemplo": "Fiscal administrativo",
            "colBanco": "contratos.fiscal_contrato.id_servidor (Tipo Administrativo)"
          },
          {
            "label": "Portaria de Designação da Fiscalização",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PORTARIA Nº 412/2026 - GR/IFAL",
            "ajuda": "Ato formal publicado no Boletim de Serviço.",
            "exemplo": "Portaria",
            "colBanco": "contratos.fiscal_contrato.portaria_designacao"
          }
        ],
        "alerta": "Sem o fiscal técnico cadastrado, o SIPAC bloqueia a emissão de atestos no módulo de Liquidação.",
        "proximo": 0
      }
    ]
  },

  "TUT-CON-02": {
    "titulo": "TUT-CON-02 — Registro de Termo Aditivo e Apostilamento",
    "caminho": "SIPAC > Módulos > Contratos > Aditivos / Apostilamento > Cadastrar",
    "passos": [
      {
        "nome": "Passo 1: Modalidade da Alteração Contratual",
        "telaTitulo": "Classificação entre Termo Aditivo ou Apostilamento",
        "instrucao": "Selecione o contrato e escolha se a alteração é bilateral (Aditivo) ou unilateral (Apostilamento).",
        "campos": [
          {
            "label": "Contrato Selecionado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "CONTRATO Nº 14/2026 — SERVIÇOS DE VIGILÂNCIA",
            "ajuda": "Contrato vigente a ser alterado.",
            "exemplo": "Contrato",
            "colBanco": "contratos.contrato.numero_contrato"
          },
          {
            "label": "Tipo de Instrumento de Alteração",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "TERMO ADITIVO (PRORROGAÇÃO OU ACRÉSCIMO/SUPRESSÃO)",
            "opcoes": [
              "TERMO ADITIVO (PRORROGAÇÃO OU ACRÉSCIMO/SUPRESSÃO)",
              "APOSTILAMENTO (REAJUSTE DE ÍNDICE OU DOTAÇÃO)"
            ],
            "ajuda": "Distinção legal obrigatória conforme Lei 14.133.",
            "exemplo": "Termo Aditivo",
            "colBanco": "contratos.termo_aditivo.id_tipo_alteracao"
          },
          {
            "label": "Objeto da Alteração",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "PRORROGAÇÃO DE VIGÊNCIA POR MAIS 12 MESES",
            "opcoes": [
              "PRORROGAÇÃO DE VIGÊNCIA POR MAIS 12 MESES",
              "ACRÉSCIMO DE 15% DE QUANTITATIVOS",
              "REAJUSTE POR ÍNDICE IPCA"
            ],
            "ajuda": "Finalidade administrativa da modificação.",
            "exemplo": "Prorrogação",
            "colBanco": "contratos.termo_aditivo.objeto_aditivo"
          }
        ],
        "alerta": "Prorrogações de vigência devem ser assinadas antes da expiração do contrato vigente.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Valores, Prazos e Parecer Jurídico",
        "telaTitulo": "Formalização e Atualização do Registro no PNCP",
        "instrucao": "Informe as novas datas de vigência, impacto orçamentário e parecer da AGU.",
        "campos": [
          {
            "label": "Número Sequencial do Aditivo / Apostila",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "1º TERMO ADITIVO AO CONTRATO Nº 14/2026",
            "ajuda": "Numeração cronológica dos aditivos.",
            "exemplo": "1º TA",
            "colBanco": "contratos.termo_aditivo.numero_aditivo"
          },
          {
            "label": "Nova Data Final de Vigência",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "01/12/2028 (Prorrogação aprovada)",
            "ajuda": "Data estendida após a repactuação.",
            "exemplo": "DD/MM/AAAA",
            "colBanco": "contratos.termo_aditivo.nova_data_fim_vigencia"
          },
          {
            "label": "Parecer da Procuradoria Federal (AGU)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PARECER Nº 00512/2026/PF-IFAL/PGF/AGU - CONVENIÊNCIA JURÍDICA APROVADA",
            "ajuda": "Obrigatório para termos aditivos bilaterais.",
            "exemplo": "Parecer AGU",
            "colBanco": "contratos.termo_aditivo.parecer_juridico"
          },
          {
            "label": "Valor Atualizado do Contrato (R$)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "R$ 3.680.000,00 (Total consolidado dos 24 meses)",
            "ajuda": "Montante acumulado atualizado no sistema.",
            "exemplo": "Total atualizado",
            "colBanco": "contratos.termo_aditivo.valor_atualizado"
          }
        ],
        "alerta": "Ao confirmar, o aditivo é publicado no PNCP e as novas datas de faturamento são liberadas.",
        "proximo": 0
      }
    ]
  },

  "TUT-ADM-01": {
    "titulo": "TUT-ADM-01 — Gestão de Unidades — Adicionar / Remover Unidade Extra",
    "caminho": "SIGAdmin > Portal da Administração > Gestão de Unidades > Responsável por Unidade > Adicionar/Remover Unidade Extra",
    "passos": [
      {
        "nome": "Passo 1: Localizar Servidor / Usuário",
        "telaTitulo": "Localizar Usuário para Gestão de Unidades Extras",
        "subcabecalho": "PORTAL DA ADMINISTRAÇÃO > GESTÃO DE UNIDADES > RESPONSÁVEL POR UNIDADE > SELECIONAR USUÁRIO",
        "campos": [
          {
            "label": "Nome do Servidor",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "EWERTON HALLAN DE LIMA SILVA",
            "ajuda": "Nome civil ou social do servidor.",
            "exemplo": "Ewerton Hallan",
            "colBanco": "comum.usuario.nome"
          },
          {
            "label": "CPF",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "***.***.***-**",
            "ajuda": "Cadastro de pessoa física do servidor.",
            "exemplo": "Apenas dígitos ou formatado",
            "colBanco": "comum.usuario.cpf"
          },
          {
            "label": "Login Institucional",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "ehls",
            "ajuda": "Identificador único de autenticação de rede.",
            "exemplo": "login de rede",
            "colBanco": "comum.usuario.login"
          }
        ],
        "botoes": [
          "Buscar Usuário",
          "Cancelar"
        ],
        "botaoDestaque": "Buscar Usuário",
        "anotacao": "Informe o nome, CPF ou login e clique em 'Buscar Usuário'. Em seguida, clique no ícone de seta/lupa para selecionar o servidor desejado.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Selecionar e Adicionar Unidades Extras",
        "telaTitulo": "Portal da Administração > Adicionar/Remover Unidades Extras ao Usuário",
        "subcabecalho": "Usuário Selecionado: EWERTON HALLAN DE LIMA SILVA (COORD DE DESENV DE SISTEMAS DE INF/PRDI - 11.01.06.04.03)",
        "campos": [
          {
            "label": "Unidade *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "COORDENACAO DE SUPRIMENTOS/CPIR (11.07.03.03)",
            "ajuda": "Digite o código hierárquico, sigla ou nome da unidade para carregar via autocompletar.",
            "exemplo": "COORDENACAO DE SUPRIMENTOS/CPIR",
            "colBanco": "comum.unidade.nome / codigo"
          }
        ],
        "tabelaExtra": {
          "titulo": "UNIDADES EXTRAS ASSOCIADAS AO USUÁRIO (🗑️: Remover Unidade)",
          "colunas": [
            "Unidade Organizacional Estruturada",
            "Ação / Status"
          ],
          "linhas": [
            [
              "OBRA DO CAMPUS PIRANHAS/PRDI (11.01.06.06.05.03)",
              "🗑️ Remover Unidade"
            ],
            [
              "COORDENACAO DE INFRAESTRUTURA, MANUTENCAO E TRANSPORTES/CPIR (11.07.03.01)",
              "🗑️ Remover Unidade"
            ],
            [
              "COORDENACAO DE SUPRIMENTOS/CPIR (11.07.03.03)",
              "🗑️ Remover Unidade"
            ],
            [
              "COORDENACAO DE MATERIAIS/CPIR (11.07.03.03.01)",
              "🗑️ Remover Unidade"
            ]
          ]
        },
        "botoes": [
          "Confirmar",
          "Cancelar"
        ],
        "botaoDestaque": "Confirmar",
        "anotacao": "Digite a unidade no campo superior e clique em 'Adicionar'. Caso queira desvincular qualquer setor listado, clique na lixeira 🗑️ antes de clicar em Confirmar.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Efetivação e Confirmação de Vínculo",
        "telaTitulo": "Confirmação de Atualização de Unidades Extras",
        "subcabecalho": "Mensagem do Sistema: Operação realizada com sucesso! Unidades extras associadas ao usuário.",
        "campos": [
          {
            "label": "Situação do Vínculo",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "ATIVO (4 Unidades Extras Vinculadas)",
            "ajuda": "Registros ativos e disponíveis no ecossistema SIG.",
            "exemplo": "Vínculo Efetivado",
            "colBanco": "admin.usuario_unidade_extra.ativo"
          },
          {
            "label": "Data / Hora de Registro",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "10/11/2026 16:16",
            "ajuda": "Registro de auditoria da alteração de permissão.",
            "exemplo": "Data atual",
            "colBanco": "admin.usuario_unidade_extra.data_cadastro"
          }
        ],
        "botoes": [
          "Concluir e Voltar ao Início"
        ],
        "botaoDestaque": "Concluir e Voltar ao Início",
        "anotacao": "O servidor agora pode selecionar as unidades extras em formulários de requisições, processos e relatórios nos demais módulos do SIPAC.",
        "proximo": 0
      }
    ]
  },

  "TUT-ADM-02": {
    "titulo": "TUT-ADM-02 — Gestão de Unidades — Designação e Cadastro de Responsável por Unidade",
    "caminho": "SIGAdmin > Portal da Administração > Gestão de Unidades > Responsável por Unidade > Listar/Alterar",
    "passos": [
      {
        "nome": "Passo 1: Consultar a Unidade Organizacional",
        "telaTitulo": "Portal da Administração > Listar/Alterar de Unidades",
        "subcabecalho": "OPÇÕES PARA CONSULTA DE UNIDADES",
        "campos": [
          {
            "label": "Critério de Consulta",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Nome",
            "opcoes": [
              "Nome",
              "Código",
              "SIAPECAD",
              "Todas"
            ],
            "ajuda": "Selecione a forma de busca da unidade.",
            "exemplo": "Nome",
            "colBanco": "comum.unidade.tipo_busca"
          },
          {
            "label": "Nome / Sigla da Unidade",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "CIMT",
            "ajuda": "Digite o nome ou sigla da unidade.",
            "exemplo": "CIMT ou COORDENACAO",
            "colBanco": "comum.unidade.nome / sigla"
          },
          {
            "label": "Permissões de Atuação",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "Organizacional: SIM | Orçamentária: SIM | Patrimonial: SIM | Protocolizadora: SIM",
            "ajuda": "Filtros avançados de competência do setor.",
            "exemplo": "Todas ativas",
            "colBanco": "comum.unidade.tipo_permissao"
          }
        ],
        "tabelaExtra": {
          "titulo": "UNIDADES ENCONTRADAS (👥: Cadastrar Responsáveis)",
          "colunas": [
            "Código",
            "Nome da Unidade",
            "Sigla",
            "Resp. Orçamentária",
            "Ação"
          ],
          "linhas": [
            [
              "11180601",
              "COOR DE INFRA MANUT E TRANSPORTES/CBEN",
              "CIMT/CBEN",
              "DA/CBEN - 111806",
              "👥 Cadastrar Responsáveis"
            ],
            [
              "11010506",
              "COORDENAÇÃO DE INFRAESTRUTURA, MANUTENÇÃO E TRANSPORTES/PROAD",
              "PROAD-CIMT",
              "REIT-PROAD - 110105",
              "👥 Cadastrar Responsáveis"
            ]
          ]
        },
        "botoes": [
          "Buscar",
          "Cancelar"
        ],
        "botaoDestaque": "Buscar",
        "anotacao": "Localize a unidade desejada na tabela de resultados e clique no ícone laranja de usuários 👥 (Cadastrar Responsáveis).",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Informar Dados do Responsável (Chefia / Substituto)",
        "telaTitulo": "Cadastrar/Remover Responsável por Unidade Administrativa/Acadêmica",
        "subcabecalho": "Unidade: COORDENAÇÃO DE INFRAESTRUTURA, MANUTENÇÃO E TRANSPORTES/PROAD",
        "campos": [
          {
            "label": "Servidor *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "SERGIO CIRIACO DE FREITAS",
            "ajuda": "Digite o nome, matrícula SIAPE ou CPF do servidor para autocompletar.",
            "exemplo": "Sergio Ciriaco",
            "colBanco": "comum.responsavel_unidade.id_servidor"
          },
          {
            "label": "Período Inicial do Mandato *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "14/10/2024",
            "ajuda": "Data formal de início do mandato.",
            "exemplo": "14/10/2024",
            "colBanco": "comum.responsavel_unidade.data_inicio"
          },
          {
            "label": "Período Final do Mandato",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "",
            "ajuda": "Data de término. Deixe em branco se indeterminado.",
            "exemplo": "Em aberto",
            "colBanco": "comum.responsavel_unidade.data_fim"
          },
          {
            "label": "Nível de Responsabilidade *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Chefe/Diretor",
            "opcoes": [
              "Chefe/Diretor",
              "Vice/Substituto"
            ],
            "ajuda": "Nível C (Titular) ou V (Vice/Substituto).",
            "exemplo": "Chefe/Diretor",
            "colBanco": "comum.responsavel_unidade.nivel_responsabilidade"
          },
          {
            "label": "Deseja adicionar esta unidade para operação do usuário?",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Sim",
            "opcoes": [
              "Sim",
              "Não"
            ],
            "ajuda": "Garante ao servidor permissão operacional na unidade.",
            "exemplo": "Sim",
            "colBanco": "comum.responsavel_unidade.adiciona_unidade_operacao"
          },
          {
            "label": "Observação",
            "tipo": "textarea",
            "obrigatorio": false,
            "valor": "Portaria GR/IFAL - Habilitação para assinatura em Memorando e Despachos",
            "ajuda": "Número do ato ou portaria de designação.",
            "exemplo": "Portaria de Designação",
            "colBanco": "comum.responsavel_unidade.observacao"
          }
        ],
        "tabelaExtra": {
          "titulo": "RESPONSÁVEIS PELA UNIDADE (🔴: Finalizar Responsabilidade | 🗑️: Remover Responsável)",
          "colunas": [
            "Matrícula",
            "Nome",
            "Início",
            "Fim",
            "Nível",
            "Ações"
          ],
          "linhas": [
            [
              "1106408",
              "SERGIO CIRIACO DE FREITAS",
              "14/10/2024",
              "--",
              "C (Chefe)",
              "🔴 Finalizar | 🗑️ Remover"
            ],
            [
              "1106408",
              "SERGIO CIRIACO DE FREITAS",
              "24/07/2024",
              "13/10/2024",
              "V (Vice)",
              "🔴 Finalizar | 🗑️ Remover"
            ],
            [
              "1659698",
              "BRUNO MENDONCA MONTEIRO DE CARVALHO",
              "01/03/2023",
              "01/10/2024",
              "C (Chefe)",
              "🔴 Finalizar | 🗑️ Remover"
            ],
            [
              "2084722",
              "BRUNO CASTRO BATISTA",
              "13/08/2021",
              "01/03/2023",
              "C (Chefe)",
              "🔴 Finalizar | 🗑️ Remover"
            ]
          ]
        },
        "botoes": [
          "Adicionar",
          "Cancelar"
        ],
        "botaoDestaque": "Adicionar",
        "anotacao": "Ao clicar em 'Adicionar', o servidor é incluído na tabela de responsáveis. Use o ícone 🔴 para encerrar mandatos expirados.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Efetivação do Cadastro e Habilitação nos Sistemas",
        "telaTitulo": "Confirmação de Designação de Responsável",
        "subcabecalho": "Mensagem: Responsável adicionado com sucesso à unidade!",
        "campos": [
          {
            "label": "Chefia Ativa",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "SERGIO CIRIACO DE FREITAS (Nível C - Chefe/Diretor)",
            "ajuda": "Titular ativo com plenos poderes de autorização.",
            "exemplo": "Vigente",
            "colBanco": "comum.responsavel_unidade.ativo"
          },
          {
            "label": "Data de Cadastro",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "10/11/2026",
            "ajuda": "Registro de auditoria no SIGAdmin.",
            "exemplo": "Data atual",
            "colBanco": "comum.responsavel_unidade.data_cadastro"
          }
        ],
        "botoes": [
          "Concluir e Retornar ao Portal"
        ],
        "botaoDestaque": "Concluir e Retornar ao Portal",
        "anotacao": "O servidor designado já figura como chefia imediata no SIPAC e no SIGRH para despachos, férias e relatórios.",
        "proximo": 0
      }
    ]
  },

  "TUT-PRF-01": {
    "titulo": "TUT-PRF-01 — Permissões e Perfis — Concessão e Gestão de Papéis de Acesso",
    "caminho": "SIGAdmin > Portal da Administração > Usuários > Consultar Usuário > Adicionar Permissões ao Usuário",
    "passos": [
      {
        "nome": "Passo 1: Consultar e Localizar a Conta do Usuário",
        "telaTitulo": "Portal da Administração > Consultar Usuários",
        "subcabecalho": "BUSCA DE USUÁRIOS NO SIGADMIN",
        "campos": [
          {
            "label": "Login",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "suelton.carvalho",
            "ajuda": "Login institucional de rede.",
            "exemplo": "suelton.carvalho",
            "colBanco": "comum.usuario.login"
          },
          {
            "label": "Nome do Servidor",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "SUELTON ESDERLON SILVA DE CARVALHO",
            "ajuda": "Nome do servidor alvo da permissão.",
            "exemplo": "Suelton Esderlon",
            "colBanco": "comum.usuario.nome"
          },
          {
            "label": "Tipo de Usuário",
            "tipo": "select",
            "obrigatorio": false,
            "valor": "--SELECIONE--",
            "opcoes": [
              "--SELECIONE--",
              "SERVIDOR",
              "TERCEIRIZADO",
              "ESTAGIÁRIO"
            ],
            "ajuda": "Categoria funcional.",
            "exemplo": "Servidor",
            "colBanco": "comum.usuario.tipo"
          },
          {
            "label": "Unidade de Lotação",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "COORDENACAO DE SUPRIMENTOS/CPIR",
            "ajuda": "Filtro por setor ou campus.",
            "exemplo": "CPIR",
            "colBanco": "comum.unidade.nome"
          }
        ],
        "botoes": [
          "Buscar",
          "Cancelar"
        ],
        "botaoDestaque": "Buscar",
        "anotacao": "Informe o nome ou login do servidor e clique em 'Buscar'. Na tabela de resultados, clique no ícone de chave 🔑 para gerenciar as permissões do usuário.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Especificar e Atribuir a Permissão / Papel Operacional",
        "telaTitulo": "Adicionar Permissões ao Usuário SUELTON ESDERLON SILVA DE CARVALHO",
        "subcabecalho": "Lotação: COORDENAÇÃO DE SUPRIMENTOS/CPIR",
        "campos": [
          {
            "label": "Motivo / Justificativa *",
            "tipo": "textarea",
            "obrigatorio": true,
            "valor": "Tarefa Trello: Acesso aos módulos Almoxarifado, Catálogo e Patrimônio",
            "ajuda": "Chamado formal ou portaria de autorização.",
            "exemplo": "Chamado GLPI / Demanda",
            "colBanco": "comum.permissao.motivo"
          },
          {
            "label": "Grupo de Papéis",
            "tipo": "select",
            "obrigatorio": false,
            "valor": "Nenhum",
            "opcoes": [
              "Nenhum",
              "Perfil Padrão Requisitante",
              "Perfil Padrão Gestor Setorial"
            ],
            "ajuda": "Pacote padronizado de prerrogativas.",
            "exemplo": "Nenhum",
            "colBanco": "comum.grupo_papel"
          },
          {
            "label": "Sistema *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "SIPAC",
            "opcoes": [
              "SIPAC",
              "SIGRH",
              "SIGAA",
              "SIGADMIN"
            ],
            "ajuda": "Sistema institucional de destino.",
            "exemplo": "SIPAC",
            "colBanco": "comum.sistema.sigla"
          },
          {
            "label": "SubSistema *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Almoxarifado",
            "opcoes": [
              "Almoxarifado",
              "Catálogo de Materiais",
              "Patrimônio Móvel",
              "Transporte"
            ],
            "ajuda": "Módulo correspondente da permissão.",
            "exemplo": "Almoxarifado",
            "colBanco": "comum.papel.id_subsistema"
          },
          {
            "label": "Papel *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "GESTOR DE ALMOXARIFADO",
            "opcoes": [
              "GESTOR DE ALMOXARIFADO",
              "GESTOR CADASTRO MATERIAL",
              "GESTOR PATRIMONIO MOVIMENTAÇÃO TEMPORÁRIA GESTORA"
            ],
            "ajuda": "Papel específico concedido.",
            "exemplo": "GESTOR DE ALMOXARIFADO",
            "colBanco": "comum.papel.nome"
          }
        ],
        "tabelaExtra": {
          "titulo": "PAPÉIS DO USUÁRIO — SUBSISTEMAS SIPAC (📝: Editar permissão | 🗑️: Remover permissão)",
          "colunas": [
            "Módulo / Papel",
            "Atribuidor",
            "Data Cadastro",
            "Chamado / Motivo",
            "Status",
            "Ações"
          ],
          "linhas": [
            [
              "[Almoxarifado] GESTOR DE ALMOXARIFADO",
              "ewerton.hallan",
              "09/12/2021",
              "Acesso Almoxarifado e Patrimônio",
              "Autorizada",
              "📝 Editar | 🗑️ Remover"
            ],
            [
              "[Catálogo] GESTOR CADASTRO MATERIAL",
              "ewerton.hallan",
              "09/12/2021",
              "Acesso Almoxarifado e Patrimônio",
              "Autorizada",
              "📝 Editar | 🗑️ Remover"
            ],
            [
              "[Patrimônio] GESTOR PATRIMONIO MOV TEMPORÁRIA",
              "ewerton.hallan",
              "09/12/2021",
              "Acesso Almoxarifado e Patrimônio",
              "Autorizada",
              "📝 Editar | 🗑️ Remover"
            ]
          ]
        },
        "botoes": [
          "Atribuir Papéis",
          "Cancelar"
        ],
        "botaoDestaque": "Atribuir Papéis",
        "anotacao": "Ao clicar em 'Atribuir Papéis', a permissão é concedida com status 'Autorizada'. Para revogar qualquer perfil, clique no ícone de lixeira 🗑️.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Efetivação das Permissões e Orientação de Acesso",
        "telaTitulo": "Permissões Gravadas com Sucesso",
        "subcabecalho": "Mensagem: Papéis adicionados com êxito à conta do usuário!",
        "campos": [
          {
            "label": "Conta Atualizada",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "SUELTON ESDERLON SILVA DE CARVALHO (suelton.carvalho)",
            "ajuda": "Usuário autenticado com novas prerrogativas.",
            "exemplo": "suelton.carvalho",
            "colBanco": "comum.usuario.login"
          },
          {
            "label": "Permissões Ativas",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "3 Papéis Autorizados no SIPAC",
            "ajuda": "Perfis liberados na base relacional.",
            "exemplo": "Ativo",
            "colBanco": "comum.permissao.ativo"
          }
        ],
        "botoes": [
          "Concluir e Retornar ao Portal"
        ],
        "botaoDestaque": "Concluir e Retornar ao Portal",
        "anotacao": "O servidor deve efetuar logout e login novamente no SIPAC para que os menus operacionais recém-autorizados sejam renderizados.",
        "proximo": 0
      }
    ]
  },

  "TUT-PRF-02": {
    "titulo": "TUT-PRF-02 — Permissões e Perfis — Acesso aos Sistemas (GRANT & REVOKE)",
    "caminho": "SIGAdmin > Portal da Administração > Suporte Técnico > Usuários > Permissão de Acesso ao Sistema",
    "passos": [
      {
        "nome": "Passo 1: Localizar o Usuário na Busca de Acesso aos Sistemas",
        "telaTitulo": "Portal da Administração > Permissão de Acesso dos Usuários aos Sistemas",
        "subcabecalho": "BUSCA DE USUÁRIOS NO SIGADMIN",
        "campos": [
          {
            "label": "Nome do Servidor",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "suelton",
            "ajuda": "Nome do servidor para pesquisa.",
            "exemplo": "suelton",
            "colBanco": "comum.usuario.nome"
          },
          {
            "label": "Login",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "",
            "ajuda": "Login institucional.",
            "exemplo": "opcional",
            "colBanco": "comum.usuario.login"
          },
          {
            "label": "Tipo de Usuário",
            "tipo": "select",
            "obrigatorio": false,
            "valor": "--SELECIONE--",
            "opcoes": [
              "--SELECIONE--",
              "SERVIDOR",
              "TERCEIRIZADO",
              "ESTAGIÁRIO"
            ],
            "ajuda": "Categoria.",
            "exemplo": "Servidor",
            "colBanco": "comum.usuario.tipo"
          }
        ],
        "tabelaExtra": {
          "titulo": "USUÁRIOS ENCONTRADOS (🟢: Selecionar Usuário)",
          "colunas": [
            "Foto",
            "Nome",
            "Ramal",
            "E-mail",
            "Unidade",
            "Ação"
          ],
          "linhas": [
            [
              "👤",
              "SUELTON ESDERLON SILVA DE CARVALHO",
              "6770",
              "desenv@esig.com.br",
              "PIR-CSUP",
              "🟢 Selecionar"
            ],
            [
              "👤",
              "SUELTON MIGUEL DA SILVA",
              "--",
              "desenv@esig.com.br",
              "IFAL",
              "🟢 Selecionar"
            ]
          ]
        },
        "botoes": [
          "Buscar",
          "Cancelar"
        ],
        "botaoDestaque": "Buscar",
        "anotacao": "Informe o nome no campo de busca, clique em 'Buscar' e, na lista de resultados, clique na seta verde 🟢 para abrir a tela de permissões de sistemas.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Definir Sistema e Tipo de Permissão (GRANT ou REVOKE)",
        "telaTitulo": "Portal da Administração > Cadastro de Permissões aos Sistemas",
        "subcabecalho": "CADASTRO DE PERMISSÕES — Usuário: SUELTON ESDERLON SILVA DE CARVALHO (PIR-CSUP)",
        "campos": [
          {
            "label": "Sistema *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "TODOS",
            "opcoes": [
              "TODOS",
              "SIPAC",
              "SIGRH",
              "SIGAA",
              "SIGADMIN"
            ],
            "ajuda": "Sistema que receberá a diretiva de acesso.",
            "exemplo": "TODOS ou SIPAC",
            "colBanco": "admin.permissao_usuario_sistema.id_sistema"
          },
          {
            "label": "Permissão *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "GRANT",
            "opcoes": [
              "GRANT",
              "REVOKE"
            ],
            "ajuda": "GRANT para liberar acesso; REVOKE para bloquear.",
            "exemplo": "GRANT",
            "colBanco": "admin.permissao_usuario_sistema.tipo_permissao"
          }
        ],
        "botoes": [
          "Cadastrar",
          "Cancelar"
        ],
        "botaoDestaque": "Cadastrar",
        "anotacao": "Selecione o sistema desejado e a diretiva. Para liberar login em todos os portais do IFAL, utilize 'TODOS' e 'GRANT'. Clique em 'Cadastrar'.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Confirmação e Efetivação do Acesso",
        "telaTitulo": "Permissão aos Sistemas Cadastrada com Sucesso",
        "subcabecalho": "Mensagem: Permissão aos sistemas cadastrada com sucesso!",
        "campos": [
          {
            "label": "Diretiva Cadastrada",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "GRANT (Liberado para TODOS os sistemas)",
            "ajuda": "Acesso autorizado nos portais institucionais.",
            "exemplo": "GRANT",
            "colBanco": "admin.permissao_usuario_sistema.tipo_permissao"
          },
          {
            "label": "Data do Registro",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "10/11/2026 16:24",
            "ajuda": "Registro de auditoria da DTI.",
            "exemplo": "Data atual",
            "colBanco": "admin.permissao_usuario_sistema.data_cadastro"
          }
        ],
        "botoes": [
          "Concluir e Retornar ao Portal"
        ],
        "botaoDestaque": "Concluir e Retornar ao Portal",
        "anotacao": "A liberação do sistema passa a vigorar imediatamente para as próximas tentativas de autenticação do servidor.",
        "proximo": 0
      }
    ]
  },

  "TUT-ENS-01": {
    "titulo": "TUT-ENS-01 — SUAP Ensino — Diário Eletrônico (Aulas, Frequência e Notas)",
    "caminho": "SUAP > Ensino > Turmas e Diários > Meus Diários",
    "passos": [
      {
        "nome": "Passo 1: Selecionar a Turma em 'Meus Diários'",
        "telaTitulo": "SUAP > Ensino > Meus Diários",
        "subcabecalho": "LISTAGEM DE DIÁRIOS ATRIBUÍDOS AO PROFESSOR NO PERÍODO LETIVO",
        "campos": [
          {
            "label": "Período Letivo",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "2026.1",
            "ajuda": "Semestre letivo em curso.",
            "exemplo": "2026.1"
          },
          {
            "label": "Componente Curricular",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "INF.012 - ALGORITMOS E PROGRAMAÇÃO (60h)",
            "ajuda": "Disciplina vinculada ao docente.",
            "exemplo": "Algoritmos"
          },
          {
            "label": "Turma / Curso",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "1º PERÍODO - TÉCNICO EM INFORMÁTICA INTEGRADO (CAMPUS PIRANHAS)",
            "ajuda": "Turma regular.",
            "exemplo": "Informática"
          }
        ],
        "botoes": [
          "Acessar Diário da Turma",
          "Voltar"
        ],
        "botaoDestaque": "Acessar Diário da Turma",
        "anotacao": "Clique no diário para visualizar o plano de ensino, lista de alunos e lançamentos de aulas e notas.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Registrar Conteúdo e Frequência das Aulas",
        "telaTitulo": "SUAP > Diário Eletrônico > Registrar Aulas e Frequências",
        "subcabecalho": "Turma: INF.012 - ALGORITMOS E PROGRAMAÇÃO",
        "campos": [
          {
            "label": "Data da Aula *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "10/11/2026",
            "ajuda": "Data de realização da aula.",
            "exemplo": "10/11/2026"
          },
          {
            "label": "Qtd. Aulas *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "2",
            "ajuda": "Número de horas-aula lecionadas.",
            "exemplo": "2"
          },
          {
            "label": "Conteúdo Ministrado *",
            "tipo": "textarea",
            "obrigatorio": true,
            "valor": "Estruturas de repetição condicionais (while e for) em Python. Exercícios práticos em laboratório.",
            "ajuda": "Tópicos abordados.",
            "exemplo": "Estruturas de repetição"
          }
        ],
        "tabelaExtra": {
          "titulo": "FREQUÊNCIA DOS ESTUDANTES (Presença Padrão | Desmarque para Falta)",
          "colunas": [
            "Matrícula",
            "Nome do Estudante",
            "Faltas no Dia",
            "Faltas Acumuladas"
          ],
          "linhas": [
            [
              "2026101001",
              "ANA CAROLINA SANTOS SILVA",
              "0 (Presente)",
              "2"
            ],
            [
              "2026101002",
              "GABRIEL DE OLIVEIRA LIMA",
              "2 (Falta)",
              "4"
            ],
            [
              "2026101003",
              "LUCAS MENDES FERREIRA",
              "0 (Presente)",
              "0"
            ]
          ]
        },
        "botoes": [
          "Salvar Aula e Frequências",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar Aula e Frequências",
        "anotacao": "A frequência computa automaticamente o percentual de presenças para o cálculo da situação final do estudante.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Lançar Notas de Avaliações e Finalizar Etapa",
        "telaTitulo": "SUAP > Diário Eletrônico > Lançamento de Notas",
        "subcabecalho": "AVALIAÇÕES PARCIAIS E CONSOLIDAÇÃO",
        "campos": [
          {
            "label": "Avaliação Cadastrada",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "AV1 - Prova Prática em Laboratório (Peso 10.0)"
          },
          {
            "label": "Situação do Diário",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "Aberto para Lançamentos"
          }
        ],
        "botoes": [
          "Salvar Notas",
          "Finalizar Diário"
        ],
        "botaoDestaque": "Salvar Notas",
        "anotacao": "Ao final do semestre, após registrar todas as aulas previstas e notas de recuperação, clique em 'Finalizar Diário'.",
        "proximo": 0
      }
    ]
  },

  "TUT-DOC-01": {
    "titulo": "TUT-DOC-01 — SUAP Documentos Eletrônicos — Processos Eletrônicos (Autuação e Tramitação)",
    "caminho": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos",
    "passos": [
      {
        "nome": "Passo 1: Acessar Processos e Autuar Novo Processo Eletrônico",
        "telaTitulo": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos",
        "subcabecalho": "LISTAGEM DE PROCESSOS ELETRÔNICOS E AUTUAÇÃO (/admin/processo_eletronico/processo/?opcao=1)",
        "campos": [
          {
            "label": "Interessado(s) *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "SERVIDOR OU ALUNO REQUISITANTE",
            "ajuda": "Pessoa física, aluno, servidor ou setor interessado no processo.",
            "exemplo": "Nome ou matrícula do interessado"
          },
          {
            "label": "Tipo de Processo *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Pessoal: Progressão Funcional por Capacitação",
            "opcoes": [
              "Pessoal: Progressão Funcional por Capacitação",
              "Pessoal: Afastamento para Pós-Graduação",
              "Administração: Solicitação Diversa"
            ],
            "ajuda": "Classificação padronizada conforme tabela de assuntos do SUAP.",
            "exemplo": "Pessoal: Progressão Funcional"
          },
          {
            "label": "Assunto *",
            "tipo": "textarea",
            "obrigatorio": true,
            "valor": "Requerimento de concessão de progressão por capacitação com base em certificados de cursos.",
            "ajuda": "Descrição detalhada e objetiva da demanda do processo.",
            "exemplo": "Requerimento de progressão"
          },
          {
            "label": "Nível de Acesso *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Público",
            "opcoes": [
              "Público",
              "Restrito",
              "Sigiloso"
            ],
            "ajuda": "Grau de sigilo da informação conforme legislação vigente.",
            "exemplo": "Público"
          },
          {
            "label": "Setor de Criação *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "REITORIA / IFAL",
            "ajuda": "Unidade organizacional pela qual o servidor está autuando o processo.",
            "exemplo": "Unidade de lotação do servidor"
          }
        ],
        "botoes": [
          "Salvar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar",
        "anotacao": "No menu 'Documentos Eletrônicos > Processos Eletrônicos > Processos', clique em 'Adicionar Processo Eletrônico', preencha os dados e clique em 'Salvar' para gerar o NUP.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Adicionar Documentos Internos ou Externos ao Processo",
        "telaTitulo": "SUAP > Processos Eletrônicos > Visualizar Processo",
        "subcabecalho": "Processo: 23041.001234/2026-00 — DOCUMENTOS DO PROCESSO",
        "campos": [
          {
            "label": "Origem da Peça Documental",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Adicionar Documento Interno (Editor SUAP)",
            "opcoes": [
              "Adicionar Documento Interno (Editor SUAP)",
              "Adicionar Documento Externo (Upload de PDF)"
            ],
            "ajuda": "Escolha se incluirá um documento criado no SUAP ou um arquivo PDF externo.",
            "exemplo": "Adicionar Documento Interno"
          },
          {
            "label": "Documento Selecionado / Anexado",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Requerimento Inicial (Assinado Eletronicamente)",
            "ajuda": "Todo documento anexado deve estar assinado para permitir o trâmite do processo.",
            "exemplo": "Requerimento / Despacho / PDF"
          }
        ],
        "botoes": [
          "Adicionar Documento Interno",
          "Adicionar Documento Externo",
          "Assinar Documento"
        ],
        "botaoDestaque": "Assinar Documento",
        "anotacao": "Cada documento inserido no processo deve estar finalizado e assinado eletronicamente para ter validade jurídica.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Encaminhar / Tramitar o Processo para o Setor de Destino",
        "telaTitulo": "SUAP > Processos Eletrônicos > Encaminhar Processo",
        "subcabecalho": "TRAMITAÇÃO ELETRÔNICA ENTRE UNIDADES DO IFAL",
        "campos": [
          {
            "label": "Unidade / Setor de Destino *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "DGP - DIRETORIA DE GESTÃO DE PESSOAS / REITORIA",
            "ajuda": "Setor destinatário que receberá o processo.",
            "exemplo": "DGP/REITORIA"
          },
          {
            "label": "Despacho de Encaminhamento",
            "tipo": "textarea",
            "obrigatorio": false,
            "valor": "Encaminho processo devidamente instruído para análise técnica e providências cabíveis.",
            "ajuda": "Texto do despacho de movimentação do processo.",
            "exemplo": "Encaminho para análise"
          }
        ],
        "botoes": [
          "Salvar e Encaminhar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar e Encaminhar",
        "anotacao": "O processo sai da caixa do seu setor e fica disponível na caixa de entrada da unidade destinatária.",
        "proximo": 0
      }
    ]
  },

  "TUT-DOC-02": {
    "titulo": "TUT-DOC-02 — SUAP Documentos Eletrônicos — Apensamento de Processos, Regras e Emissão de PDF",
    "caminho": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos > Visualizar Processo > Aba Processos Relacionados, Anexados e Apensados",
    "passos": [
      {
        "nome": "Passo 1: Abrir Processo Principal e Aba de Vínculos",
        "telaTitulo": "Processo Eletrônico 23041.034043/2026-55 [Em trâmite]",
        "subcabecalho": "ABA: PROCESSOS RELACIONADOS, ANEXADOS E APENSADOS — QUADRO: PROCESSOS APENSADOS",
        "campos": [
          {
            "label": "Processo Principal (Cabeça)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "23041.034043/2026-55 — Em trâmite",
            "ajuda": "Processo condutor que receberá os processos apensados e comandará a tramitação conjunta.",
            "exemplo": "23041.034043/2026-55"
          },
          {
            "label": "Setor Atual de Posse",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "REITORIA / PROAD / IFAL (Recebido no setor)",
            "ajuda": "REGRA SUAP: Tanto o processo principal quanto os processos que serão apensados devem estar recebidos no mesmo setor atual.",
            "exemplo": "Mesmo setor do usuário logado"
          },
          {
            "label": "Nível de Acesso / Sigilo",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Público",
            "opcoes": [
              "Público",
              "Restrito",
              "Sigiloso"
            ],
            "ajuda": "REGRA SUAP: Os processos a serem apensados devem ter o mesmo nível de acesso do processo principal e nenhuma solicitação pendente.",
            "exemplo": "Público"
          },
          {
            "label": "Aba Selecionada na Tela do Processo",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Processos Relacionados, Anexados e Apensados",
            "opcoes": [
              "Documentos e Despachos",
              "Movimentações / Trâmites",
              "Processos Relacionados, Anexados e Apensados",
              "Solicitações",
              "Registro de Ações"
            ],
            "ajuda": "Localize a caixa 'Processos Apensados' dentro desta aba e clique no botão verde pílula 'Apensar Processo'.",
            "exemplo": "Processos Relacionados, Anexados e Apensados"
          }
        ],
        "botoes": [
          "Apensar Processo",
          "Anexar Processo",
          "Relacionar Processo"
        ],
        "botaoDestaque": "Apensar Processo",
        "anotacao": "Atenção à diferença: 'Apensar Processo' realiza a união PROVISÓRIA/TEMPORÁRIA mantendo a autonomia de cada processo; já 'Anexar Processo' faz a união DEFINITIVA e irreversível.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Selecionar Processos e Justificar Apensamento",
        "telaTitulo": "SUAP > Apensar Processos ao Processo 23041.034043/2026-55",
        "subcabecalho": "FORMULÁRIO DE APENSAÇÃO DE PROCESSOS ELETRÔNICOS",
        "campos": [
          {
            "label": "Processo(s) a ser(em) Apensado(s) *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "23041.025166/2026-03 ; 23041.023350/2026-19",
            "ajuda": "Digite o NUP dos processos acessórios (que já devem estar recebidos no mesmo setor e Em trâmite) para autocompletar.",
            "exemplo": "23041.025166/2026-03"
          },
          {
            "label": "Verificação de Pré-requisitos",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "OK — Mesmo setor, Em trâmite, Nível Público e sem solicitações abertas",
            "ajuda": "Validação automática executada pelo SUAP antes de gravar o vínculo.",
            "exemplo": "Validação aprovada"
          },
          {
            "label": "Justificativa da Apensação *",
            "tipo": "textarea",
            "obrigatorio": true,
            "valor": "Apensamento de processos correlatos para análise técnica conjunta e tramitação unificada ao setor competente.",
            "ajuda": "Motivação obrigatória que constará no Termo de Apensamento e no Registro de Ações de ambos os processos.",
            "exemplo": "Apensamento para análise e decisão conjunta"
          }
        ],
        "botoes": [
          "Salvar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar",
        "anotacao": "Ao clicar em 'Salvar', o SUAP gera automaticamente o Termo de Apensamento no histórico de ambos os processos.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Tramitação Conjunta e Desapensação (Pós-Criação)",
        "telaTitulo": "SUAP > Quadro 'Processos Apensados' (2 Vínculos Ativos)",
        "subcabecalho": "COMO PROCEDER APÓS O APENSAMENTO: TRÂMITE CONJUNTO OU DESAPENSAÇÃO",
        "campos": [
          {
            "label": "Regra de Tramitação Conjunta",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "Tramitar SEMPRE pelo Processo Principal (23041.034043/2026-55)",
            "ajuda": "Os processos apensados acompanham automaticamente o principal. O trâmite individual fica bloqueado nos processos filhos.",
            "exemplo": "Encaminhar pelo Processo Principal"
          },
          {
            "label": "Aviso Exibido nos Processos Filhos",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "Este processo encontra-se apensado ao processo Nº 23041.034043/2026-55",
            "ajuda": "Faixa de alerta amarela exibida no topo ao abrir qualquer processo apensado.",
            "exemplo": "Vínculo ativo"
          },
          {
            "label": "Como Desapensar (Se Necessário)",
            "tipo": "select",
            "obrigatorio": false,
            "valor": "Manter Apensados em Tramitação Conjunta",
            "opcoes": [
              "Manter Apensados em Tramitação Conjunta",
              "Desapensar Processo Individualmente (Exige Justificativa)",
              "Desapensar Todos os Processos"
            ],
            "ajuda": "Para desvincular no futuro, basta clicar no botão vermelho 'Desapensar Processo' na tabela abaixo e informar a justificativa.",
            "exemplo": "Desapensar Processo"
          }
        ],
        "tabelaExtra": {
          "titulo": "PROCESSOS APENSADOS AO PROCESSO 23041.034043/2026-55",
          "colunas": [
            "Ações",
            "Processo Apensado",
            "Tipo / Assunto",
            "Data/Hora da Apensação",
            "Justificativa",
            "Opção de Reversão"
          ],
          "linhas": [
            [
              "🔍 Visualizar",
              "23041.025166/2026-03",
              "Administração: Solicitação Correlata I",
              "11/11/2026 09:40",
              "Análise técnica conjunta",
              "Desapensar Processo"
            ],
            [
              "🔍 Visualizar",
              "23041.023350/2026-19",
              "Administração: Solicitação Correlata II",
              "11/11/2026 09:41",
              "Análise técnica conjunta",
              "Desapensar Processo"
            ]
          ]
        },
        "botoes": [
          "Encaminhar Processo Principal",
          "Desapensar Processo",
          "Desapensar Todos os Processos"
        ],
        "botaoDestaque": "Encaminhar Processo Principal",
        "anotacao": "Quando você encaminha o Processo Principal para outro setor, os processos 23041.025166/2026-03 e 23041.023350/2026-19 são movimentados juntos automaticamente.",
        "proximo": 3
      },
      {
        "nome": "Passo 4: Emissão do PDF dos Processos (Principal e Apensados)",
        "telaTitulo": "SUAP > Imprimir / Fazer Download do Processo (Emissão de PDF)",
        "subcabecalho": "REGRA CRÍTICA: COMO EMITIR O PDF DO PROCESSO PRINCIPAL E DOS PROCESSOS APENSADOS",
        "campos": [
          {
            "label": "Modalidade de Emissão de PDF",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Imprimir Processo Completo (Fazer Download do PDF)",
            "opcoes": [
              "Imprimir Processo Completo (Fazer Download do PDF)",
              "Imprimir Capa do Processo",
              "Imprimir Despachos"
            ],
            "ajuda": "Disponível no botão superior direito 'Imprimir / Fazer Download do Processo' da barra de ações do SUAP.",
            "exemplo": "Imprimir Processo Completo (PDF)"
          },
          {
            "label": "Comportamento do PDF no Apensamento",
            "tipo": "textarea",
            "obrigatorio": false,
            "valor": "ATENÇÃO: Como o Apensamento preserva a independência de cada processo, o PDF gerado no Processo Principal contém APENAS os documentos do próprio Processo Principal. Ele NÃO mescla automaticamente as peças dos processos apensados em um único PDF.",
            "ajuda": "Esclarecimento oficial sobre dúvida recorrente no suporte SUAP.",
            "exemplo": "Cada processo apensado gera seu próprio PDF"
          },
          {
            "label": "Como Baixar o PDF dos Apensados",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Clicar na lupa 🔍 / número de cada processo apensado (na aba de vínculos) e clicar em 'Imprimir Processo Completo'",
            "ajuda": "Abra cada processo apensado listado na tabela e acione 'Imprimir Processo Completo (PDF)' para obter os respectivos arquivos PDF.",
            "exemplo": "Emitir PDF individual de cada processo apensado"
          }
        ],
        "botoes": [
          "Imprimir Processo Completo (PDF)",
          "Imprimir Capa do Processo",
          "Voltar ao Processo"
        ],
        "botaoDestaque": "Imprimir Processo Completo (PDF)",
        "anotacao": "Dica: Se a necessidade do setor for fundir todas as peças em um único processo de forma definitiva e irreversível, deve-se utilizar 'Anexar Processo' em vez de 'Apensar Processo'.",
        "proximo": 0
      }
    ]
  },

  "TUT-DOC-03": {
    "titulo": "TUT-DOC-03 — SUAP Documentos Eletrônicos — Anexação de Processos, Regras, Embasamento e Emissão de PDF",
    "caminho": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos > Visualizar Processo > Aba Processos Apensados, Anexados e Relacionados > Processos Anexados",
    "passos": [
      {
        "nome": "Passo 1: Abrir Processo Principal (Mais Antigo) e Validar Regras",
        "telaTitulo": "Processo Eletrônico 23041.022488/2026-92 [Em trâmite]",
        "subcabecalho": "ABA: PROCESSOS APENSADOS, ANEXADOS E RELACIONADOS — ACORDEÃO: PROCESSOS ANEXADOS",
        "campos": [
          {
            "label": "Processo Principal (Mais Antigo)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "23041.022488/2026-92 — Em trâmite (Autuado anteriormente)",
            "ajuda": "REGRA DA ANTIGUIDADE (Portaria Interministerial nº 1.677/2015): O Processo Principal deve ser o MAIS ANTIGO, que incorporará definitivamente o processo mais recente.",
            "exemplo": "23041.022488/2026-92"
          },
          {
            "label": "Posse no Setor Atual e Nível de Acesso",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "CSUP/DADM/CPIR — Ambos os processos recebidos no setor e com Nível Público",
            "ajuda": "REGRA SUAP: Ambos os processos devem estar Em trâmite no mesmo setor atual e com nível de sigilo compatível.",
            "exemplo": "Mesmo setor e mesmo nível de acesso"
          },
          {
            "label": "Verificação de Apensamento Prévio",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Processo livre de apensamento (Pronto para Anexar)",
            "opcoes": [
              "Processo livre de apensamento (Pronto para Anexar)",
              "Estava Apensado -> Desapensado previamente para permitir Anexação"
            ],
            "ajuda": "REGRA SUAP: O processo a ser anexado NÃO pode estar apensado. Se estiver apensado, clique primeiro em 'Desapensar Processo' e depois em 'Anexar Processo'.",
            "exemplo": "Sem apensamentos ativos"
          },
          {
            "label": "Seção na Aba de Vínculos",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Acordeão: Processos Anexados > Botão [Anexar Processo]",
            "opcoes": [
              "Acordeão: Processos Apensados",
              "Acordeão: Processos Anexados > Botão [Anexar Processo]",
              "Acordeão: Processos Relacionados"
            ],
            "ajuda": "Expanda o acordeão 'Processos Anexados' na aba 'Processos Apensados, Anexados e Relacionados' e clique em 'Anexar Processo'.",
            "exemplo": "Processos Anexados"
          }
        ],
        "botoes": [
          "Anexar Processo",
          "Apensar Processo",
          "Relacionar Processo"
        ],
        "botaoDestaque": "Anexar Processo",
        "anotacao": "ATENÇÃO: A Juntada por Anexação (Portaria nº 1.677/2015 e CONARQ) é a união DEFINITIVA E IRREVERSÍVEL de processos do mesmo interessado e assunto. Não existe botão 'Desanexar' no SUAP!",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Selecionar Processo Mais Recente, Justificar e Assinar Termo",
        "telaTitulo": "SUAP > Anexar Processos ao Processo 23041.022488/2026-92",
        "subcabecalho": "ENDPOINT: /processo_eletronico/anexar_processos/169194/ — EMISSÃO DO TERMO DE JUNTADA POR ANEXAÇÃO",
        "campos": [
          {
            "label": "Processo(s) a Ser(em) Anexado(s) (Mais Recente) *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "23041.030417/2026-63",
            "ajuda": "Digite o NUP do processo mais recente (em trâmite no mesmo setor e sem apensamentos) que será fundido ao processo principal.",
            "exemplo": "23041.030417/2026-63"
          },
          {
            "label": "Justificativa da Anexação *",
            "tipo": "textarea",
            "obrigatorio": true,
            "valor": "Anexação definitiva ao processo principal por se tratar de continuidade de demanda administrativa do mesmo interessado e assunto, conforme Portaria Interministerial nº 1.677/2015.",
            "ajuda": "Texto formal obrigatório que integrará o corpo do 'Termo de Juntada por Anexação' gerado pelo SUAP.",
            "exemplo": "Continuidade processual de mesmo objeto e interessado"
          },
          {
            "label": "Cargo / Função do Signatário *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "COORDENADOR / SERVIDOR DO SETOR ATUAL",
            "opcoes": [
              "COORDENADOR / SERVIDOR DO SETOR ATUAL",
              "CHEFE DE DEPARTAMENTO / DIRETOR"
            ],
            "ajuda": "Função utilizada na assinatura eletrônica do Termo de Juntada por Anexação (Decreto nº 8.539/2015).",
            "exemplo": "Servidor do setor"
          },
          {
            "label": "Senha Institucional SUAP (Assinatura Eletrônica) *",
            "tipo": "password",
            "obrigatorio": true,
            "valor": "********",
            "ajuda": "Confirmação de assinatura eletrônica com geração de QR Code e código verificador no Termo de Juntada por Anexação.",
            "exemplo": "Sua senha do SUAP"
          }
        ],
        "botoes": [
          "Salvar e Assinar Termo de Anexação",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar e Assinar Termo de Anexação",
        "anotacao": "Ao confirmar, o SUAP gera e assina eletronicamente o documento 'Termo de Juntada por Anexação' e o insere na Linha do Tempo do Processo Principal.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Efeitos Pós-Criação (Status Anexado e Linha do Tempo)",
        "telaTitulo": "SUAP > Processo 23041.022488/2026-92 — Aba Linha do Tempo e Vínculos",
        "subcabecalho": "DOCUMENTOS INCORPORADOS E REDIRECIONAMENTO AUTOMÁTICO DO PROCESSO ANEXADO",
        "campos": [
          {
            "label": "Nova Situação do Processo Acessório",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "23041.030417/2026-63 — Status: ANEXADO (Anexado ao processo 23041.022488/2026-92)",
            "ajuda": "O processo acessório encerra sua tramitação autônoma e passa a redirecionar automaticamente para o Processo Principal.",
            "exemplo": "Status: Anexado"
          },
          {
            "label": "Termo Gerado nos Autos Principais",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "Termo de Juntada por Anexação 1/2026 - CSUP/DADM/CPIR (Assinado Eletronicamente)",
            "ajuda": "Peça oficial inserida automaticamente pelo SUAP antes dos documentos incorporados.",
            "exemplo": "Termo de Juntada por Anexação"
          },
          {
            "label": "Divisor na Aba 'Linha do Tempo'",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "Documentos anexados pelo Processo 23041.030417/2026-63 em 21/10/2026 às 19:45",
            "ajuda": "Todos os documentos do processo anexado passam a figurar indentados diretamente na Linha do Tempo do Processo Principal.",
            "exemplo": "Incorporação integral na Linha do Tempo"
          }
        ],
        "tabelaExtra": {
          "titulo": "PROCESSOS ANEXADOS DEFINITIVAMENTE AO PROCESSO 23041.022488/2026-92",
          "colunas": [
            "Processo Anexado",
            "Assunto",
            "Situação Atual",
            "Anexado em",
            "Documento Gerado na Linha do Tempo",
            "Reversibilidade"
          ],
          "linhas": [
            [
              "23041.030417/2026-63",
              "Continuidade de Demanda Administrativa",
              "Anexado (Redireciona ao Principal)",
              "21/10/2026 19:45",
              "Termo de Juntada por Anexação 1/2026",
              "Irreversível (Definitivo)"
            ]
          ]
        },
        "botoes": [
          "Visualizar Linha do Tempo Unificada",
          "Encaminhar Processo Principal"
        ],
        "botaoDestaque": "Visualizar Linha do Tempo Unificada",
        "anotacao": "A partir deste momento, toda juntada de novos documentos, despachos e tramitações ocorre exclusivamente no Processo Principal (23041.022488/2026-92).",
        "proximo": 3
      },
      {
        "nome": "Passo 4: Emissão do PDF Unificado do Processo",
        "telaTitulo": "SUAP > Visualizar / Baixar Processo (Emissão de PDF Consolidado)",
        "subcabecalho": "COMO FUNCIONA A EMISSÃO DE PDF APÓS A ANEXAÇÃO DE PROCESSOS",
        "campos": [
          {
            "label": "Botão de Ação no Topo do Processo Principal",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Visualizar / Baixar Processo — Imprimir Processo Completo (PDF Único)",
            "opcoes": [
              "Visualizar / Baixar Processo — Imprimir Processo Completo (PDF Único)",
              "Imprimir Capa do Processo",
              "Imprimir Despachos"
            ],
            "ajuda": "Clique em 'Visualizar/Baixar processo' ou 'Imprimir Processo Completo' na barra superior do Processo Principal.",
            "exemplo": "Imprimir Processo Completo (PDF)"
          },
          {
            "label": "Conteúdo do PDF Emitido na Anexação",
            "tipo": "textarea",
            "obrigatorio": false,
            "valor": "PDF CONSOLIDADO EM ARQUIVO ÚNICO: Diferente do Apensamento, na Anexação todos os documentos do processo anexado (23041.030417/2026-63) e o Termo de Juntada por Anexação já estão incorporados na árvore do Processo Principal (23041.022488/2026-92) e saem JUNTOS em um único arquivo PDF.",
            "ajuda": "Vantagem operacional da Anexação quando os processos devem compor um único caderno processual definitivo.",
            "exemplo": "1 único arquivo PDF com todas as peças unificadas"
          }
        ],
        "botoes": [
          "Baixar PDF Completo Unificado",
          "Voltar ao Processo"
        ],
        "botaoDestaque": "Baixar PDF Completo Unificado",
        "anotacao": "Resumo: Na Anexação, 1 único download de PDF no Processo Principal traz todas as peças de ambos os processos. No Apensamento, cada processo mantém seu PDF separado.",
        "proximo": 0
      }
    ]
  },

  "TUT-RH-01": {
    "titulo": "TUT-RH-01 — SUAP Gestão de Pessoas — Registro e Acompanhamento de Ponto Eletrônico",
    "caminho": "SUAP > Gestão de Pessoas > Ponto Eletrônico > Meu Ponto",
    "passos": [
      {
        "nome": "Passo 1: Acessar o Espelho do Ponto Mensal",
        "telaTitulo": "SUAP > Gestão de Pessoas > Meu Ponto",
        "subcabecalho": "ESPELHO DE FREQUÊNCIA MENSAL DO SERVIDOR",
        "campos": [
          {
            "label": "Mês de Referência",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Novembro / 2026"
          },
          {
            "label": "Jornada Semanal",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "40 Horas Semanais"
          },
          {
            "label": "Saldo de Banco de Horas",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "+02:15 (Positivo)"
          }
        ],
        "botoes": [
          "Registrar Frequência Web",
          "Filtrar Mês"
        ],
        "botaoDestaque": "Registrar Frequência Web",
        "anotacao": "Confira diariamente as batidas registradas na catraca/terminal ou registre a frequência web.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Justificar Ocorrência ou Anexar Atestado",
        "telaTitulo": "SUAP > Ponto Eletrônico > Inserir Justificativa",
        "subcabecalho": "JUSTIFICATIVA DE AUSÊNCIA / OCORRÊNCIA DE FREQUÊNCIA",
        "campos": [
          {
            "label": "Data da Ocorrência *",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "07/11/2026"
          },
          {
            "label": "Tipo de Ocorrência *",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Consulta Médica / Atestado de Comparecimento",
            "opcoes": [
              "Consulta Médica / Atestado de Comparecimento",
              "Serviço Externo Autorizado",
              "Esquecimento de Marcação",
              "Problema Técnico"
            ]
          },
          {
            "label": "Documento Comprobatório (PDF)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "declaracao_comparecimento_medico.pdf"
          },
          {
            "label": "Descrição / Justificativa",
            "tipo": "textarea",
            "obrigatorio": true,
            "valor": "Comparecimento a atendimento médico especializado no período matutino."
          }
        ],
        "botoes": [
          "Enviar para Homologação da Chefia",
          "Cancelar"
        ],
        "botaoDestaque": "Enviar para Homologação da Chefia",
        "anotacao": "A chefia imediata receberá notificação no SUAP para deferir ou indeferir a ocorrência.",
        "proximo": 0
      }
    ]
  },

  "TUT-RH-02": {
    "titulo": "TUT-RH-02 — SUAP Gestão de Pessoas — Progressão Funcional por Desempenho (TAE)",
    "caminho": "SUAP > Início > Requerimentos > Adicionar Requerimento > Gerar Processo Eletrônico > Tramitação para CGP / CDP",
    "passos": [
      {
        "nome": "Passo 1: Criar Requerimento (#0813)",
        "telaTitulo": "SUAP > Requerimentos > Adicionar Requerimento",
        "subcabecalho": "CRIAÇÃO DO REQUERIMENTO DE PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)",
        "campos": [
          {
            "label": "Tipo de Processo",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)",
            "ajuda": "Clique em [Buscar] e selecione o tipo oficial 'PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)'.",
            "exemplo": "PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)"
          },
          {
            "label": "Nível de Acesso Padrão",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "Público",
            "ajuda": "Preenchido automaticamente pelo tipo de processo selecionado (Hipótese Legal: --------).",
            "exemplo": "Público"
          },
          {
            "label": "Assunto",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Progressao por Desempenho 12.2026",
            "ajuda": "Informe o título resumido com o mês e ano de referência da progressão (ex.: Progressao por Desempenho 12.2026).",
            "exemplo": "Progressao por Desempenho 12.2026"
          },
          {
            "label": "Descrição",
            "tipo": "textarea",
            "obrigatorio": true,
            "valor": "Solicitar minha progressao por desempenho referente ao ano de 2026.",
            "ajuda": "Essa informação será exibida no requerimento que dará origem ao processo eletrônico (até 510 caracteres).",
            "exemplo": "Solicitar minha progressao por desempenho referente ao ano de 2026."
          }
        ],
        "botoes": [
          "Salvar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar",
        "anotacao": "Ao salvar, o SUAP gera o Requerimento (ex.: #0813) com status inicial 'Iniciado'. Ele ainda NÃO tramita sozinho: será preciso anexar os PDFs assinados e depois gerar o Processo Eletrônico.",
        "proximo": 1
      },
      {
        "nome": "Passo 2: Upload dos Documentos (avaliacao.ifal.edu.br)",
        "telaTitulo": "SUAP > Adicionar Documento Externo ao Requerimento 0813",
        "subcabecalho": "ANEXAR OS 4 ARQUIVOS DE AVALIAÇÃO ASSINADOS VIA GOV.BR (IACT, IADE, IADF-I, IADF-II)",
        "campos": [
          {
            "label": "Arquivo (PDF assinado via gov.br)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "IACT.pdf (Repetir para IADE.pdf, IADF-I.pdf e IADF-II.pdf)",
            "ajuda": "Baixe os 4 arquivos em avaliacao.ifal.edu.br e assine via gov.br. ATENÇÃO: A avaliação da chefia imediata deve estar assinada pelo próprio chefe imediato.",
            "exemplo": "IACT.pdf (máx. 10,0 MiB)"
          },
          {
            "label": "Tipo de Documento",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "AVALIAÇÃO DE DESEMPENHO INSTITUCIONAL CONDIÇÕES DE TRABALHO-IACT (TAES)",
            "ajuda": "Clique em [Buscar] para selecionar o tipo correspondente a cada arquivo (IACT, IADE, IADF-I, IADF-II).",
            "exemplo": "AVALIAÇÃO DE DESEMPENHO ... - IACT (TAES)"
          },
          {
            "label": "Assunto",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Avaliação do Local de Trabalho",
            "ajuda": "Informe o assunto descritivo do documento anexado.",
            "exemplo": "Avaliação do Local de Trabalho"
          },
          {
            "label": "Nível de Acesso / Número / Ano / Setor / Sigla",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "Público | Nº 1 | Ano 2026 | Setor: CDSI | Sigla: IACT",
            "ajuda": "Informe os metadados do documento externo e clique em [Salvar]. Repita o upload para todos os 4 arquivos.",
            "exemplo": "Público | 1 | 2026 | CDSI | IACT"
          }
        ],
        "tabelaExtra": {
          "titulo": "DOCUMENTOS OBRIGATÓRIOS OBTIDOS EM AVALIACAO.IFAL.EDU.BR",
          "colunas": [
            "Arquivo PDF",
            "Descrição / Avaliação",
            "Assinatura Obrigatória (gov.br)",
            "Status no Requerimento"
          ],
          "linhas": [
            [
              "IACT.pdf",
              "Condições de Trabalho (IACT)",
              "Servidor / Registro institucional",
              "Digitalizado (Cópia Simples)"
            ],
            [
              "IADE.pdf",
              "Avaliação de Desempenho (IADE)",
              "Servidor via gov.br",
              "Digitalizado (Cópia Simples)"
            ],
            [
              "IADF-I.pdf",
              "Avaliação de Desempenho Funcional — Parte I",
              "Servidor e/ou Chefia imediata (gov.br)",
              "Digitalizado (Cópia Simples)"
            ],
            [
              "IADF-II.pdf",
              "Avaliação de Desempenho Funcional — Parte II",
              "Chefia imediata via gov.br",
              "Digitalizado (Cópia Simples)"
            ]
          ]
        },
        "botoes": [
          "Upload de Documento Externo",
          "Salvar",
          "Gerar Processo Eletrônico"
        ],
        "botaoDestaque": "Gerar Processo Eletrônico",
        "anotacao": "Após anexar os 4 PDFs assinados via gov.br no Requerimento #0813, clique no botão verde [Gerar Processo Eletrônico] no topo da tela.",
        "proximo": 2
      },
      {
        "nome": "Passo 3: Gerar Processo e Tramitar à CGP",
        "telaTitulo": "SUAP > Finalizar Requerimento 0813 (Gerar Processo Eletrônico)",
        "subcabecalho": "AO FINALIZAR ESTE REQUERIMENTO SERÁ CRIADO UM PROCESSO ELETRÔNICO E ENVIADO À CGP",
        "campos": [
          {
            "label": "Senha para confirmação",
            "tipo": "password",
            "obrigatorio": true,
            "valor": "********",
            "ajuda": "Informe sua senha institucional do SUAP para assinar e formalizar a geração do Processo Eletrônico.",
            "exemplo": "Sua senha do SUAP"
          },
          {
            "label": "Perfil",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "TEC DE TECNOLOGIA DA INFORMACAO",
            "opcoes": [
              "TEC DE TECNOLOGIA DA INFORMACAO",
              "ASSISTENTE EM ADMINISTRACAO",
              "SERVIDOR TAE"
            ],
            "ajuda": "Selecione o cargo/função vinculado ao seu exercício no SUAP.",
            "exemplo": "TEC DE TECNOLOGIA DA INFORMACAO"
          },
          {
            "label": "Destino do primeiro trâmite",
            "tipo": "select",
            "obrigatorio": true,
            "valor": "Buscar usando o Autocompletar",
            "opcoes": [
              "Buscar usando o Autocompletar",
              "Buscar usando a Árvore"
            ],
            "ajuda": "Escolha o método de pesquisa do setor de destino do processo criado.",
            "exemplo": "Buscar usando o Autocompletar"
          },
          {
            "label": "Setor de Destino (CGP / CDP)",
            "tipo": "text",
            "obrigatorio": true,
            "valor": "CGP do Campus (ou CDP/REIT na Reitoria)",
            "ajuda": "Informe a CGP (Coordenação de Gestão de Pessoas) do seu Campus — ou CDP/REIT na Reitoria — para onde o processo será tramitado.",
            "exemplo": "CGP/<CAMPUS> ou CDP/REIT"
          },
          {
            "label": "Despacho",
            "tipo": "textarea",
            "obrigatorio": false,
            "valor": "Venho por meio deste requerimento solicitar minha progressão por desempenho referente ao ano de 2026.",
            "ajuda": "Texto formal de encaminhamento do processo criado para análise da CGP.",
            "exemplo": "Venho por meio deste requerimento solicitar minha progressão por desempenho referente ao ano de 2026."
          }
        ],
        "botoes": [
          "Enviar",
          "Cancelar"
        ],
        "botaoDestaque": "Enviar",
        "anotacao": "É neste passo que o Requerimento #0813 se transforma em Processo Eletrônico e segue para a caixa da CGP tomar as devidas providências.",
        "proximo": 3
      },
      {
        "nome": "Passo 4: Processo Criado (23041.037482/2026-10)",
        "telaTitulo": "Processo 23041.037482/2026-10 [Em trâmite]",
        "subcabecalho": "PROCESSO ELETRÔNICO GERADO A PARTIR DO REQUERIMENTO #0813 E TRAMITADO PARA GESTÃO DE PESSOAS",
        "campos": [
          {
            "label": "Número do Processo (NUP 17)",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "23041.037482/2026-10 (ID 416065 — Status: Em trâmite)",
            "ajuda": "Número oficial do processo gerado automaticamente pelo SUAP para acompanhamento.",
            "exemplo": "23041.037482/2026-10"
          },
          {
            "label": "Tipo / Assunto",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE) — Progressao por Desempenho 12.2026",
            "ajuda": "Metadados herdados automaticamente do Requerimento #0813.",
            "exemplo": "PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)"
          },
          {
            "label": "Setor de Origem",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "REIT/REIT - CDSI/PRDI",
            "ajuda": "Unidade em que o servidor elaborou o requerimento inicial.",
            "exemplo": "REIT/REIT - CDSI/PRDI"
          },
          {
            "label": "Setor Atual (Destino Tramitado)",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "REIT/REIT - CDP/REIT (ou CGP do Campus)",
            "ajuda": "Confirma que o processo criado já se encontra na caixa da CGP/CDP para análise e providências.",
            "exemplo": "CGP/<CAMPUS> ou CDP/REIT"
          },
          {
            "label": "Interessado / Abas do Processo",
            "tipo": "text",
            "obrigatorio": false,
            "valor": "1. Ewerton Hallan | Abas: Documentos (7), Relacionados, Minutas, Comentários, Solicitações",
            "ajuda": "Clique em [Visualizar/Baixar processo] no topo direito para gerar o PDF completo dos autos.",
            "exemplo": "Visualizar/Baixar processo"
          }
        ],
        "botoes": [
          "Visualizar/Baixar processo",
          "Nível de acesso"
        ],
        "botaoDestaque": "Visualizar/Baixar processo",
        "anotacao": "Acompanhe o andamento pelo NUP 23041.037482/2026-10. A CGP receberá o processo no setor atual e dará andamento à instrução e concessão da progressão.",
        "proximo": 0
      }
    ]
  }
};

const MANUAIS = {
  "TUT-PAT-01": {
    codigo: "TUT-PAT-01",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Tombamento Manual (Outros Tipos de Entrada)",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    
    nomeFluxo: "Tombar Bens por Outros Tipos de Entrada",
    descricao: "Esta funcionalidade permite que o usuário realize o tombamento de um bem como patrimônio oficial da Instituição, bem esse que tenha entrado na Instituição por meio de processos de doação, avaliação, cessão, devolução, incorporação ou restituição de bem pelo responsável.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Bens → Tombamento → Tombar Bens → Outros Tipos de Entrada",
    
    passos: [
      {
        instrucao: "Acesse o caminho no menu do sistema. O sistema exibirá a seguinte tela, onde deverão ser inseridas as <strong>Informações da Entrada</strong>:",
        telaTitulo: "Informações da Entrada",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Tombar Bens > Outros Tipos de Entrada",
        campos: [
          { label: "Tipo de Entrada", valor: "DOAÇÃO", req: true },
          { label: "Processo", valor: "23041.015482/2026-11", req: true },
          { label: "Fornecedor / Doador", valor: "00.394.460/0058-87 — INSTITUTO FEDERAL DE ALAGOAS", req: true },
          { label: "Data da Entrada", valor: "10/11/2026", req: true },
          { label: "Valor Total da Entrada", valor: "R$ 4.850,00", req: true },
          { label: "Observações da Entrada", valor: "Doação referente ao termo de cooperação técnica firmado no processo.", req: false }
        ],
        botoes: ["Continuar >>", "Cancelar"],
        botaoDestaque: "Continuar >>",
        anotacao: "O número do processo no SIPAC é obrigatório para registrar a conformidade legal."
      },
      {
        instrucao: "Para prosseguir, clique em <strong>Continuar</strong>. O sistema o direcionará para a página a seguir, onde serão preenchidos os dados específicos do material e adicionados à lista:",
        telaTitulo: "Cadastrar Bens Tombados",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Tombar Bens > Cadastrar Bem",
        campos: [
          { label: "Grupo de Material", valor: "52.35 - EQUIPAMENTOS DE PROCESSAMENTO DE DADOS", req: true },
          { label: "Denominação", valor: "MICROCOMPUTADOR NOTEBOOK", req: true },
          { label: "Estado de Conservação", valor: "NOVO", req: true },
          { label: "Valor Unitário", valor: "R$ 4.850,00", req: true },
          { label: "Número de Série", valor: "BRG-98472-LTP", req: false },
          { label: "Localidade (Sala)", valor: "SALA 102 - NÚCLEO DE SUPORTE", req: true }
        ],
        botoes: ["Inserir Bem", "Cancelar"],
        botaoDestaque: "Inserir Bem",
        tabelaExtra: {
          titulo: "Bens Adicionados na Operação",
          colunas: ["Item", "Denominação", "Estado", "Valor", "Ações"],
          linhas: [
            ["01", "MICROCOMPUTADOR NOTEBOOK (SN: BRG-98472-LTP)", "NOVO", "R$ 4.850,00", "✏️ Alterar | 🗑️ Excluir"]
          ]
        },
        anotacao: "Após clicar em 'Inserir Bem', o item figurará na lista de bens adicionados. Você pode alterar ou remover antes de confirmar."
      },
      {
        instrucao: "Após adicionar, alterar e/ou remover todos os bens desejados, clique em <strong>Continuar</strong> para prosseguir. O sistema o direcionará para a seguinte página, que contém os dados da <strong>Unidade de Alocação</strong> e emissão do Termo:",
        telaTitulo: "Confirmação e Termo de Responsabilidade",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Finalização",
        campos: [
          { label: "Unidade de Alocação", valor: "11.00.43.01 - COORDENAÇÃO DE TECNOLOGIA DA INFORMAÇÃO", req: true },
          { label: "Servidor Responsável", valor: "JOÃO DA SILVA (SIAPE 1894521) - CHEFE DO SETOR", req: true },
          { label: "Número do Tombamento Gerado", valor: "0000085412 (10 Dígitos)", req: true },
          { label: "Observações Finais", valor: "Bem incorporado e destinado para a equipe técnica de TI.", req: false }
        ],
        botoes: ["Confirmar Tombamento", "<< Voltar", "Cancelar"],
        botaoDestaque: "Confirmar Tombamento"
      },
      {
        instrucao: "Se estiver certo do tombamento e desejar finalizá-lo, clique em <strong>Confirmar</strong>. Uma nova página será apresentada pelo sistema, com a mensagem de sucesso da operação e os atalhos de impressão:",
        telaTitulo: "Operação Finalizada com Sucesso",
        crumbs: "SIPAC > Patrimônio Móvel > Sucesso",
        mensagemSucesso: "Tombamento realizado com sucesso! Termo de Responsabilidade cadastrado.",
        campos: [
          { label: "Tombamento Atribuído", valor: "0000085412", req: false },
          { label: "Termo de Responsabilidade Nº", valor: "142/2026 - CTI", req: false }
        ],
        botoes: ["Imprimir Etiquetas", "Termo Responsabilidade", "Definir Descritores", "Continuar Tombamento"],
        botaoDestaque: "Imprimir Etiquetas",
        anotacao: "Clique em 'Imprimir Etiquetas' para gerar a plaqueta com código de barras e em 'Termo Responsabilidade' para imprimir o documento formal."
      }
    ],

    documentosSaida: {
      exibir: true,
      termo: {
        titulo: "TERMO DE RESPONSABILIDADE Nº 142 / 2026",
        unidade: "11.00.43.01 - COORDENAÇÃO DE TECNOLOGIA DA INFORMAÇÃO",
        responsavel: "JOÃO DA SILVA (SIAPE 1894521)",
        texto: "Declaro que recebi da Comissão de Patrimônio do Instituto Federal de Alagoas o(s) bem(ns) móvel(is) constante(s) da relação abaixo discriminada, pelos quais assumo total responsabilidade pela guarda, conservação e uso na execução das atribuições institucionais, em cumprimento às disposições do Decreto nº 9.373/2018.",
        itens: [
          ["0000085412", "MICROCOMPUTADOR NOTEBOOK (SN: BRG-98472-LTP)", "NOVO", "SALA 102 - NÚCLEO DE SUPORTE", "R$ 4.850,00"]
        ]
      },
      etiqueta: {
        inst: "INSTITUTO FEDERAL DE ALAGOAS - IFAL",
        tombo: "0000085412",
        desc: "PATRIMÔNIO MÓVEL IFAL"
      }
    }
  },

  "TUT-PAT-02": {
    codigo: "TUT-PAT-02",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Transferência de Bens Móveis entre Unidades",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Transferência de Bens Móveis",
    descricao: "Esta operação permite realizar a movimentação e transferência de carga patrimonial entre diferentes setores, unidades ou campi do IFAL, gerando a guia de envio e o respectivo Termo de Transferência que deve ser aceito pela unidade recebedora.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Movimentações → Bens → Transferência → Enviar Bens",
    passos: [
      {
        instrucao: "Acesse o caminho de transferência. Na primeira tela, selecione a <strong>Unidade de Origem</strong> e informe o tombo do bem a ser movimentado:",
        telaTitulo: "Dados da Movimentação / Envio de Bens",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Movimentações > Bens > Transferência > Enviar",
        campos: [
          { label: "Unidade de Origem", valor: "11.00.43.01 - COORDENAÇÃO DE TI", req: true },
          { label: "Unidade de Destino", valor: "11.00.43.05 - COORDENAÇÃO DO CURSO DE INFORMÁTICA", req: true },
          { label: "Localidade de Destino (Sala)", valor: "SALA 104 - LABORATÓRIO DE HARDWARE", req: true },
          { label: "Número do Tombamento (10 dígitos)", valor: "0000085412", req: true },
          { label: "Motivo da Transferência", valor: "Atendimento às aulas práticas do curso técnico integrado.", req: true }
        ],
        botoes: ["Adicionar Bem à Lista", "Cancelar"],
        botaoDestaque: "Adicionar Bem à Lista",
        tabelaExtra: {
          titulo: "Bens Selecionados para Transferência",
          colunas: ["Tombo", "Denominação", "Origem", "Destino Proposto"],
          linhas: [
            ["0000085412", "MICROCOMPUTADOR NOTEBOOK", "SALA 102", "SALA 104 - LAB HARDWARE"]
          ]
        }
      },
      {
        instrucao: "Após selecionar os itens, clique em <strong>Confirmar Envio</strong>. O sistema emitirá a Guia de Transferência e alterará o status do bem para 'Em Trânsito':",
        telaTitulo: "Emissão da Guia de Transferência de Bens",
        crumbs: "SIPAC > Patrimônio Móvel > Movimentações > Sucesso",
        mensagemSucesso: "Guia de Transferência nº 045/2026 gerada com sucesso! Aguardando aceite da unidade de destino.",
        campos: [
          { label: "Guia de Movimentação", valor: "GUIA Nº 045/2026 - CTI", req: false },
          { label: "Status da Carga", valor: "EM TRÂNSITO (Aguardando Recebimento)", req: false }
        ],
        botoes: ["Imprimir Guia de Transferência", "Nova Transferência"],
        botaoDestaque: "Imprimir Guia de Transferência",
        anotacao: "O bem só sairá da carga contábil do setor remetente quando o chefe do setor destinatário acessar o SIPAC e confirmar o 'Recebimento de Transferência'."
      }
    ]
  },

  "TUT-PAT-03": {
    codigo: "TUT-PAT-03",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Consulta Geral e Inventário da Carga Setorial",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Consulta Geral de Bens e Relatório de Inventário",
    descricao: "Esta funcionalidade permite que a chefia do setor ou qualquer servidor consulte os bens sob sua responsabilidade, verifique o histórico completo de movimentações e emita o Inventário Analítico do Setor em planilha ou PDF.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Consultas → Bens → Consulta Geral de Bens",
    passos: [
      {
        instrucao: "Acesse a Consulta Geral de Bens. Utilize os filtros combinados para refinar o levantamento:",
        telaTitulo: "Consulta Geral de Bens Móveis",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Consultas > Bens",
        campos: [
          { label: "Unidade Responsável", valor: "11.00.43.01 - COORDENAÇÃO DE TI", req: false },
          { label: "Localidade (Sala)", valor: "TODAS AS SALAS DA UNIDADE", req: false },
          { label: "Estado de Conservação", valor: "TODOS OS ESTADOS", req: false },
          { label: "Status do Bem", valor: "ATIVO / EM USO", req: true }
        ],
        botoes: ["Buscar Bens", "Limpar Filtros"],
        botaoDestaque: "Buscar Bens",
        tabelaExtra: {
          titulo: "Resultados Encontrados na Unidade (Exemplo de Acervo)",
          colunas: ["Tombo", "Denominação", "Sala Atual", "Valor Contábil", "Histórico"],
          linhas: [
            ["0000085412", "MICROCOMPUTADOR NOTEBOOK", "SALA 102", "R$ 4.850,00", "🔍 Ver Histórico"],
            ["0000078120", "PROJETOR MULTIMÍDIA EPSON", "SALA 101", "R$ 3.200,00", "🔍 Ver Histórico"],
            ["0000065412", "IMPRESSORA LASER HP", "SALA 102", "R$ 1.950,00", "🔍 Ver Histórico"]
          ]
        }
      }
    ]
  },

  "TUT-PAT-04": {
    codigo: "TUT-PAT-04",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Cancelamento de Tombamento Indevido",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Cancelar Tombamento de Bens Móveis",
    descricao: "Esta operação permite a anulação definitiva de um tombamento realizado com erro grave, como duplicidade de cadastro da mesma nota fiscal ou digitação incorreta da conta contábil que inviabilize o ajuste contábil manual.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Bens → Tombamento → Cancelar Tombamento",
    passos: [
      {
        instrucao: "Informe o tombamento a ser cancelado e o número do processo formal que fundamenta a baixa jurídica:",
        telaTitulo: "Cancelamento de Tombamento",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Cancelar Tombamento",
        campos: [
          { label: "Número do Tombamento (10 dígitos)", valor: "0000078120", req: true },
          { label: "Processo SIPAC", valor: "23041.009841/2026-44", req: true },
          { label: "Justificativa Legal", valor: "Cadastro realizado em duplicidade referente à NF nº 1245.", req: true }
        ],
        botoes: ["Consultar Tombo", "Confirmar Cancelamento", "Cancelar"],
        botaoDestaque: "Confirmar Cancelamento",
        anotacao: "Atenção: O cancelamento retira o bem do inventário e estorna o saldo financeiro do RMB contábil."
      }
    ]
  },

  "TUT-PAT-05": {
    codigo: "TUT-PAT-05",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Reativação de Tombamento Cancelado / Baixado",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Reativar Tombamento de Bens Móveis",
    descricao: "Permite reincorporar ao acervo ativo um bem patrimonial que tenha sido cancelado ou baixado indevidamente no passado, ou que tenha sido localizado fisicamente pela Comissão de Inventário Anual.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Bens → Tombamento → Reativar Tombamento",
    passos: [
      {
        instrucao: "Localize o tombamento histórico e informe a nova unidade de alocação física do bem:",
        telaTitulo: "Reativação de Bens Móveis",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Bens > Tombamento > Reativar",
        campos: [
          { label: "Tombamento Histórico", valor: "0000078120", req: true },
          { label: "Nova Unidade Responsável", valor: "11.00.43.01 - COORDENAÇÃO DE TI", req: true },
          { label: "Nova Localidade (Sala)", valor: "SALA 103 - SUPORTE TÉCNICO", req: true },
          { label: "Processo do Levantamento", valor: "23041.011245/2026-99", req: true }
        ],
        botoes: ["Confirmar Reativação", "Cancelar"],
        botaoDestaque: "Confirmar Reativação",
        anotacao: "O número patrimonial de 10 dígitos permanece o mesmo, mantendo a rastreabilidade histórica."
      }
    ]
  },

  "TUT-PAT-06": {
    codigo: "TUT-PAT-06",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Termo de Acautelamento de Bens (Uso Externo)",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Cadastrar Termo de Acautelamento de Bens",
    descricao: "Permite a cessão temporária e individualizada de equipamentos (como notebooks e câmeras) para servidores executarem atividades em teletrabalho ou em campo, fixando prazo de devolução e responsabilidade pessoal.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Acautelamento → Termo de Acautelamento → Cadastrar",
    passos: [
      {
        instrucao: "Selecione o servidor detentor da cautela, a data prevista para devolução e informe os tombos dos equipamentos:",
        telaTitulo: "Cadastrar Termo de Acautelamento",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Acautelamento > Cadastrar",
        campos: [
          { label: "Servidor Detentor", valor: "MARIA OLIVEIRA (SIAPE 2045192) - DOCENTE", req: true },
          { label: "Data de Devolução Prevista", valor: "10/12/2026", req: true },
          { label: "Tombamento do Bem", valor: "0000085412 (NOTEBOOK)", req: true },
          { label: "Finalidade do Acautelamento", valor: "Participação em projeto de pesquisa e teletrabalho institucional.", req: true }
        ],
        botoes: ["Gravar Termo de Acautelamento", "Cancelar"],
        botaoDestaque: "Gravar Termo de Acautelamento",
        anotacao: "O termo fica com status 'Pendente de Aceite' até que o servidor entre no SIPAC e clique em 'Receber Cautela'."
      }
    ]
  },

  "TUT-PAT-07": {
    codigo: "TUT-PAT-07",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Cadastro e Listagem da Comissão de Inventário",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Cadastro e Listagem de Comissão de Inventário",
    descricao: "Esta rotina institucional habilita os servidores designados por Portaria para realizarem os trabalhos de conferência física, bipagem e conciliação do inventário patrimonial das unidades.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Inventário → Comissão de Inventário → Cadastrar Comissão",
    passos: [
      {
        instrucao: "Na tela de <strong>Cadastrar Comissão de Inventário</strong>, preencha os dados do ato oficial de nomeação e período de vigência:",
        telaTitulo: "Cadastrar Comissão de Inventário",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Inventário > Comissão > Cadastrar",
        campos: [
          { label: "Ano de Referência", valor: "2026", req: true },
          { label: "Número da Portaria", valor: "PORTARIA Nº 342/2026 - GR/IFAL", req: true },
          { label: "Data de Início da Vigência", valor: "01/10/2026", req: true },
          { label: "Data Fim da Vigência", valor: "31/12/2026", req: true },
          { label: "Unidade / Campus de Atuação", valor: "TODOS OS CAMPI E REITORIA", req: true }
        ],
        botoes: ["Continuar para Membros >>", "Cancelar"],
        botaoDestaque: "Continuar para Membros >>"
      },
      {
        instrucao: "Na etapa seguinte, adicione os servidores que compõem a comissão, identificando o Presidente e os Membros:",
        telaTitulo: "Adicionar Membros da Comissão",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Inventário > Comissão > Membros",
        campos: [
          { label: "Servidor", valor: "CARLOS ALBERTO MENEZES (SIAPE 1765432)", req: true },
          { label: "Papel na Comissão", valor: "PRESIDENTE", req: true }
        ],
        botoes: ["Adicionar Membro", "Finalizar Cadastro"],
        botaoDestaque: "Finalizar Cadastro",
        tabelaExtra: {
          titulo: "Membros Habilitados na Comissão 2026",
          colunas: ["Matrícula SIAPE", "Nome do Servidor", "Papel", "Status"],
          linhas: [
            ["1765432", "CARLOS ALBERTO MENEZES", "PRESIDENTE", "✅ Habilitado"],
            ["1984210", "ANA PAULA FERREIRA", "MEMBRO", "✅ Habilitado"],
            ["2109843", "ROBERTO LIMA DA SILVA", "MEMBRO", "✅ Habilitado"]
          ]
        },
        anotacao: "Apenas servidores com vigência aberta e status habilitado conseguirão abrir salas no levantamento patrimonial."
      }
    ]
  },

  "TUT-PAT-08": {
    codigo: "TUT-PAT-08",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Levantamento Patrimonial (Lançamento da Localização do Bem)",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Levantamento Patrimonial — Lançamento por Sala",
    descricao: "Esta operação permite à Comissão de Inventário lançar os bens encontrados fisicamente durante a vistoria in loco em cada dependência/sala, confrontando com a carga sistêmica e permitindo o registro de bens sem plaqueta.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Inventário → Levantamento Patrimonial → Lançar Bens",
    passos: [
      {
        instrucao: "Selecione a Comissão ativa, a Unidade e a Sala física que está sendo vistoriada no momento:",
        telaTitulo: "Seleção da Sala para Conferência Física",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Lançar",
        campos: [
          { label: "Comissão de Inventário", valor: "COMISSÃO DE INVENTÁRIO 2026 (PORTARIA 342/2026)", req: true },
          { label: "Unidade", valor: "11.00.43.01 - COORDENAÇÃO DE TI", req: true },
          { label: "Localidade (Sala)", valor: "SALA 202 - LABORATÓRIO DE ROBÓTICA", req: true }
        ],
        botoes: ["Abrir Sala para Lançamento", "Cancelar"],
        botaoDestaque: "Abrir Sala para Lançamento"
      },
      {
        instrucao: "Com a sala aberta, realize a leitura ou digitação dos números de tombamento (sempre com 10 dígitos, completando com zeros à esquerda):",
        telaTitulo: "Registro de Bens Encontrados na Sala",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Coleta",
        campos: [
          { label: "Número do Tombamento (10 dígitos)", valor: "0000065412", req: true },
          { label: "Estado de Conservação Encontrado", valor: "BOM", req: true }
        ],
        botoes: ["Registrar Bem", "Relatar Bem Sem Plaqueta", "Salvar Parcial", "Finalizar Sala"],
        botaoDestaque: "Registrar Bem",
        tabelaExtra: {
          titulo: "Bens Registrados na SALA 202 nesta Sessão",
          colunas: ["Tombo Lançado", "Denominação Localizada", "Carga Oficial", "Situação"],
          linhas: [
            ["0000065412", "IMPRESSORA LASER HP", "SALA 202", "🟢 Confirmado no Local"],
            ["0000085412", "MICROCOMPUTADOR NOTEBOOK", "SALA 102", "🟡 Sobra (Pertence à Sala 102)"]
          ]
        },
        anotacao: "Atenção: Salve periodicamente durante a contagem. Só clique em 'Finalizar Sala' quando todos os itens do recinto forem bipados."
      }
    ]
  },

  "TUT-PAT-09": {
    codigo: "TUT-PAT-09",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Processamento do Levantamento Patrimonial",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Processar Levantamento Patrimonial",
    descricao: "Esta operação consolida as contagens de todas as salas de uma unidade, atualizando automaticamente a localização física dos bens no banco de dados do SIPAC e gerando as pendências formais para a chefia.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Inventário → Levantamento Patrimonial → Processar Levantamento",
    passos: [
      {
        instrucao: "Verifique se todas as salas da unidade encontram-se com status 'Finalizado'. O sistema bloqueará o processamento caso haja salas pendentes:",
        telaTitulo: "Painel de Conferência das Salas da Unidade",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial > Processar",
        campos: [
          { label: "Unidade Gestora", valor: "11.00.43.01 - COORDENAÇÃO DE TI", req: true },
          { label: "Salas Cadastradas", valor: "08 SALAS", req: false },
          { label: "Salas Finalizadas", valor: "08 SALAS (100% CONCLUÍDO)", req: false }
        ],
        botoes: ["Executar Processamento Final", "Voltar"],
        botaoDestaque: "Executar Processamento Final",
        anotacao: "Ao confirmar, os campos id_local da tabela patrimonio.bem serão atualizados com as salas onde os bens foram realmente encontrados."
      }
    ]
  },

  "TUT-PAT-10": {
    codigo: "TUT-PAT-10",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Relatórios do Levantamento Patrimonial e Análise de Pendências",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Relatórios do Levantamento Patrimonial",
    descricao: "Permite a emissão dos 5 relatórios de auditoria do inventário: Folha de Sala, Relatório de Faltas (não encontrados), Relatório de Sobras (bens de outras salas), Relatório de Bens sem Tombamento e o Relatório Geral Conclusivo.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Inventário → Levantamento Patrimonial → Relatórios",
    passos: [
      {
        instrucao: "Selecione o tipo de relatório desejado para subsidiar a apuração de regularização patrimonial:",
        telaTitulo: "Emissão de Relatórios Conclusivos de Inventário",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Levantamento > Relatórios",
        campos: [
          { label: "Tipo de Relatório", valor: "RELATÓRIO DE FALTAS E SOBRAS (CONCILIAÇÃO)", req: true },
          { label: "Unidade Auditada", valor: "11.00.43.01 - COORDENAÇÃO DE TI", req: true },
          { label: "Formato de Exportação", valor: "DOCUMENTO PDF / PLANILHA AUDITORIA", req: true }
        ],
        botoes: ["Gerar Relatório", "Limpar"],
        botaoDestaque: "Gerar Relatório",
        tabelaExtra: {
          titulo: "Quadro Comparativo de Relatórios do Levantamento",
          colunas: ["Relatório", "Finalidade Operacional", "Ação Exigida"],
          linhas: [
            ["Faltas", "Bens na carga mas não achados na sala", "Sindicância ou busca em outros setores"],
            ["Sobras", "Bens achados mas que pertencem a outra sala", "Transferência regularizatória no sistema"],
            ["Sem Tombo", "Equipamentos achados sem plaqueta de metal", "Abertura de processo de tombamento manual"]
          ]
        }
      }
    ]
  },

  "TUT-PAT-11": {
    codigo: "TUT-PAT-11",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Relatório Mensal de Bens (RMB) e Conciliação Contábil SIAFI",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Guia de Implantação SIPAC – Módulo Patrimônio – UFRN / IFAL",
    nomeFluxo: "Relatório Mensal de Bens — RMB Sintético e Analítico",
    descricao: "Esta funcionalidade permite aos gestores de patrimônio e à contabilidade emitirem o balancete mensal físico-financeiro com saldos anteriores, entradas, saídas, reavaliações e depreciação acumulada para cruzamento com a conta 1.2.3.11 do SIAFI.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Relatórios → Bens → RMB Sintético",
    passos: [
      {
        instrucao: "Na tela de geração do RMB Sintético, defina o Mês/Ano e a Unidade Gestora para fechar o balancete:",
        telaTitulo: "Critérios de Busca do RMB Sintético",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Relatórios > RMB Sintético",
        campos: [
          { label: "Mês / Ano", valor: "10 / 2026", req: true },
          { label: "Unidade Gestora (UG)", valor: "158145 - INSTITUTO FEDERAL DE ALAGOAS (REITORIA)", req: true },
          { label: "Tipo de Relatório", valor: "SINTÉTICO (Por Grupo de Material / Conta)", req: true }
        ],
        botoes: ["Gerar Relatório", "Limpar"],
        botaoDestaque: "Gerar Relatório",
        tabelaExtra: {
          titulo: "Demonstrativo Consolidado do RMB Sintético (Exemplo Out/2026)",
          colunas: ["Conta Contábil", "Saldo Anterior", "Entradas", "Saídas", "Depreciação Mês", "Saldo Atual"],
          linhas: [
            ["52.35 - PROC DADOS", "R$ 4.250.000,00", "R$ 45.000,00", "R$ 0,00", "- R$ 12.300,00", "R$ 4.282.700,00"],
            ["52.42 - MOBILIÁRIO", "R$ 2.800.000,00", "R$ 15.000,00", "R$ 3.200,00", "- R$ 6.100,00", "R$ 2.805.700,00"]
          ]
        },
        anotacao: "Se houver qualquer divergência entre o saldo final do RMB e o SIAFI, emita o RMB Analítico para identificar o tombo exato da divergência."
      }
    ]
  },
  "TUT-PAT-12": {
    codigo: "TUT-PAT-12",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Ajuste de Responsável pela Localidade (Local) no Inventário",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 18/12/2026 (Telas Reais)",
    documentoBase: "Levantamento Patrimonial e Cadastro de Localidades — SIPAC / IFAL",
    nomeFluxo: "Localizar Localidade com Vigência Expirada e Ajustar Responsável / Data Final de Vigência",
    descricao: "Orienta os gestores patrimoniais e comissões de inventário a ajustarem o responsável pela localidade (sala) quando a Data Final de Vigência expira e a localidade passa a figurar sem responsável ativo no Levantamento Patrimonial, utilizando as telas reais do SIPAC IFAL.",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Cadastros → Localidade → Listar/Alterar",
    passos: [
      {
        instrucao: "O bem pertence a uma <strong>Unidade</strong> (<code>COORD DE TECNOLOGIA DA INFORMACAO/CMAC — 11.02.08.06.05</code>, onde o chefe é <code>LEONARDO GEORGE SANTOS XAVIER — Mat. 2410506</code>) e fica associado a uma <strong>Localidade</strong> (<code>BPRI-T-16 - ARQUIVO CTI — 11.02.08.06.05.02</code>), que possui diversos bens alocados:",
        telaTitulo: "Patrimônio Móvel > Levantamento Patrimonial (Formulário Nº 337/2026)",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Levantamento Patrimonial",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo01_levantamento.png",
            legenda: "Tela real do SIPAC — Dados Gerais do Formulário de Levantamento Patrimonial Nº 337/2026 e Localidade Vinculada à Unidade."
          },
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo02_bens_informados.png",
            legenda: "Tela real do SIPAC — Grade BENS INFORMADOS listando os bens da localidade BPRI-T-16 - ARQUIVO CTI."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Mesmo com o chefe da unidade ativo, cada localidade vinculada possui seu próprio controle de responsável e período de vigência."
      },
      {
        instrucao: "No <strong>Inventário Patrimonial</strong>, também é possível consultar os bens vinculados filtrando por <strong>Unidade Gestora Patrimonial</strong> (<code>C-MACEIO</code>) e <strong>Localidade</strong> (<code>11.02.08.06.05.02 - BPRI-T-16 - ARQUIVO CTI</code>):",
        telaTitulo: "Patrimônio Móvel > Inventário Patrimonial",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Inventário Patrimonial",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo03_inventario_criterios.png",
            legenda: "Tela real do SIPAC — Critérios de consulta do Inventário Patrimonial por Unidade Gestora e Localidade."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Caso precise regularizar o responsável pela localidade, avance para o menu de Cadastro de Localidade (Passo 3)."
      },
      {
        instrucao: "Acesse o <strong>Cadastro de Localidade</strong>: no <strong>Módulo de Patrimônio Móvel</strong>, clique na aba <strong>Cadastros</strong>, localize a seção <strong>Localidade</strong> na coluna da direita e clique em <strong>Listar/Alterar</strong> (seta vermelha):",
        telaTitulo: "Módulo de Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo04_menu_cadastros_localidade.png",
            legenda: "Tela real do SIPAC — Aba Cadastros do Módulo de Patrimônio Móvel, com seta vermelha indicando Localidade > Listar/Alterar."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Use exatamente o caminho indicado pela seta vermelha: Cadastros → Localidade → Listar/Alterar."
      },
      {
        instrucao: "<strong>Pesquise a localidade a ser ajustada:</strong> marque a caixa <strong>Nome</strong>, digite o nome da localidade (ex.: <code>BPRI-T-16 - ARQUIVO CTI</code>), mantenha <strong>FORMATO SAÍDA</strong> em <strong>Tela</strong> e clique em <strong>[Buscar]</strong>:",
        telaTitulo: "Patrimônio Móvel > Listar/Alterar Localidade de Bem",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo05_pesquisar_localidade.png",
            legenda: "Tela real do SIPAC — Critérios da Busca com Nome preenchido, seta vermelha em [Buscar] e tabela Localidades Encontradas (1)."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Dica: marque também o checkbox 'Localidades com Divergência de Responsabilidade' se quiser localizar todas as salas com pendência na unidade."
      },
      {
        instrucao: "<strong>Clique em Alterar Responsável:</strong> na tabela <strong>LOCALIDADES ENCONTRADAS</strong>, clique no <strong>2º ícone</strong> à direita da linha (<strong>Alterar Responsável da Localidade</strong>, indicado pela seta vermelha):",
        telaTitulo: "Localidades Encontradas > Ação Alterar Responsável da Localidade",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Listar/Alterar Localidade de Bem",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo06_alterar_responsavel_icone.png",
            legenda: "Tela real do SIPAC (detalhe) — Seta vermelha apontando para o ícone Alterar Responsável da Localidade."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Na legenda superior: 1º ícone = Alterar Localidade | 2º ícone = Alterar Responsável da Localidade | 3º ícone = Histórico Responsáveis da Localidade."
      },
      {
        instrucao: "Veja que o responsável já existe em <strong>RESPONSÁVEIS ENCONTRADOS (1)</strong>, mas o problema é a <strong>Data Final Vigência</strong> que já expirou (<code>26/11/2026</code>). Você poderá <strong>alterar esta data para uma nova data futura</strong> (clicando no ícone Alterar Responsável à direita) ou <strong>incluir um novo responsável</strong> no formulário <strong>DADOS DO NOVO RESPONSÁVEL</strong>:",
        telaTitulo: "Patrimônio Móvel > Alterar Dados de Responsáveis de Localidade",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Alterar Dados de Responsáveis de Localidade",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo07_vigencia_expirada.png",
            legenda: "Tela real do SIPAC — Responsáveis Encontrados (1) com Data Final Vigência expirada (26/11/2026) destacada."
          },
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_12/patrimonio_responsavel_localidade_passo08_dados_novo_responsavel.png",
            legenda: "Tela real do SIPAC — Formulário Dados do Novo Responsável para atualização de vigência ou designação de novo servidor."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Após clicar em [Alterar Responsável], o problema estará resolvido. Faça este mesmo procedimento para as demais localidades."
      }
    ]
  },
  "TUT-PAT-13": {
    codigo: "TUT-PAT-13",
    tituloDoc: "Roteiro Operacional do Módulo de Patrimônio Móvel",
    subtituloDoc: "Alteração de Material e Grupo de Material de Bem Tombado",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 18/12/2026 (Telas Reais)",
    documentoBase: "Alteração de Bem e Sincronismo com Liquidação (NF) — SIPAC / IFAL",
    nomeFluxo: "Alterar Material / Grupo de Material de Bem Tombado (Interface vs. Chamado Técnico DTI/ESIG)",
    descricao: "Orienta os gestores patrimoniais e a equipe técnica (DTI) sobre como alterar o Material e o Grupo de Material de bens já tombados, diferenciando bens de Outros Tipos de Entrada (editáveis na tela Alterar Bem) de bens de Empenho/Nota Fiscal (campo bloqueado, exigindo anulação ou ajuste sincronizado em patrimonio.bem e liquidacao.item_nota_fiscal).",
    acesso: "SIPAC → Módulos → Patrimônio Móvel → Gerência → Alterações → Bem",
    passos: [
      {
        instrucao: "Confirme no catálogo do SIPAC (<strong>Cadastros → Material → Consultar Material</strong>) o código exato do <strong>Material de destino</strong> pertencente ao <strong>Grupo de Material</strong> correto (ex.: <code>5210000000137 — TABULEIRO</code>, Grupo <code>5210 - APARELHOS E EQUIP. PARA ESPORTES E DIVERSOES</code>):",
        telaTitulo: "Patrimônio Móvel > Cadastros > Material > Consultar Material",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Cadastros > Material > Consultar Material",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo05_consultar_material_catalogo.png",
            legenda: "Tela real do SIPAC — Ficha do Material 5210000000137 confirmando o Grupo de Material 5210."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "O Grupo de Material não é alterado diretamente no bem: ele é herdado do Material (patrimonio.bem.id_material) associado ao tombamento."
      },
      {
        instrucao: "No menu principal do <strong>Módulo de Patrimônio Móvel</strong>, acesse a aba <strong>Gerência</strong> e clique em <strong>Alterações → Bem</strong>:",
        telaTitulo: "Módulo de Patrimônio Móvel > Gerência > Alterações > Bem",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Gerência > Alterações > Bem",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo01_menu_gerencia_alterar_bem.png",
            legenda: "Tela real do SIPAC — Aba Gerência exibindo o atalho Alterações > Bem."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Esta é a tela oficial para consultar e editar dados de bens já tombados no SIPAC."
      },
      {
        instrucao: "Pesquise os bens pela <strong>Faixa de Tombamento</strong> (ex.: <code>210315</code> a <code>210317</code> — Campus Viçosa), confira o <strong>Grupo de Material</strong> atual e clique no ícone <strong>Alterar Bem</strong> à direita da linha:",
        telaTitulo: "Patrimônio Móvel > Alterar Bem (Bens Encontrados)",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Gerência > Alterações > Bem",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo02_consultar_bem_faixa.png",
            legenda: "Tela real do SIPAC — Listagem dos bens 0000210315, 0000210316 e 0000210317 (COOR DE SUPRIMENTOS/CVIC)."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Ao abrir a tela de edição do bem, observe o campo 'Tipo de Aquisição' para saber se o Material pode ser alterado diretamente pela interface."
      },
      {
        instrucao: "<strong>Cenário A — Tipo de Aquisição <code>OUTROS TIPOS DE ENTRADA</code>:</strong> o campo <strong>Material</strong> aparece <strong>editável</strong> (autocomplete). Digite o código do novo material (<code>5210000000137</code>), selecione na lista suspensa para atualizar o Grupo de Material e os Descritores, e clique em <strong>[Continuar &gt;&gt;]</strong>:",
        telaTitulo: "Alterar Bem — Campo Material Editável (Outros Tipos de Entrada)",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Gerência > Alterações > Bem",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo03_alterar_bem_editavel.png",
            legenda: "Tela real do SIPAC — Edição do bem 0000210315 com o campo Material editável (TABULEIRO - 5210000000137)."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Se o bem também possuir registro de Nota Fiscal na Liquidação que precise ser ajustado em conjunto, prossiga com o fluxo técnico do Passo 5."
      },
      {
        instrucao: "<strong>Cenário B — Tipo de Aquisição <code>EMPENHO</code> (vinculado a Nota Fiscal):</strong> o campo <strong>Material</strong> aparece <strong>bloqueado (somente leitura)</strong>. Nesses casos, avalie anular o tombamento (se mês aberto) ou abra chamado técnico à <strong>DTI / ESIG</strong> informando os tombamentos e o código do material de destino para atualização sincronizada em <code>patrimonio.bem</code> e <code>liquidacao.item_nota_fiscal</code> (sempre com script de backup/rollback):",
        telaTitulo: "Alterar Bem — Campo Material Bloqueado (Empenho / Nota Fiscal)",
        crumbs: "SIPAC > Módulos > Patrimônio Móvel > Gerência > Alterações > Bem",
        imagensTela: [
          {
            src: "../Tutorial/SIPAC/imagens/tut_pat_13/patrimonio_alterar_grupo_material_passo04_alterar_bem_empenho_bloqueado.png",
            legenda: "Tela real do SIPAC — Edição de bem de Empenho (0000209002) exibindo o campo Material bloqueado somente leitura."
          }
        ],
        campos: [],
        botoes: [],
        anotacao: "Referência técnica (DTI/ESIG): atualizar id_material em patrimonio.bem (ex.: ids 691683–691685) E em liquidacao.item_nota_fiscal (ex.: ids 65669, 65670, 66088) para o novo id_material (1653636614), mantendo o script de backup com o id_material anterior (1653829648)."
      }
    ]
  }
,
  "TUT-TRA-01": {
    codigo: "TUT-TRA-01",
    tituloDoc: "Roteiro Operacional do Módulo de Transportes",
    subtituloDoc: "Gestão de Veículos da Frota (Cadastrar, Alterar e Alterar Km)",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Gestão de Frota e Veículos SIPAC – UFRN / IFAL",
    nomeFluxo: "Cadastrar, Alterar e Retificar Hodômetro de Veículos",
    descricao: "Esta funcionalidade permite ao gestor de transportes administrar os veículos oficiais da instituição sob o menu Frota > Veículo, englobando o cadastramento de novos veículos, a alteração cadastral/remanejamento de campus e a alteração auditada de hodômetro (Km).",
    acesso: "SIPAC → Módulos → Transportes → Frota → Veículo → Cadastrar / Listar/Alterar / Alterar Km",
    passos: [
      {
        instrucao: "OPÇÃO 1 — Cadastrar Novo Veículo: informe os dados do CRLV e características técnicas operacionais:",
        telaTitulo: "Cadastrar Novo Veículo Oficial na Frota",
        crumbs: "SIPAC > Módulos > Transportes > Frota > Veículo > Cadastrar",
        campos: [
          { label: "Placa do Veículo", valor: "BRA2E19", req: true },
          { label: "RENAVAM", valor: "01293847561", req: true },
          { label: "Chassi", valor: "9BWAB45U7FP092834", req: true },
          { label: "Marca e Modelo", valor: "CHEVROLET ONIX 1.0", req: true },
          { label: "Tipo de Propriedade", valor: "PRÓPRIO", req: true },
          { label: "Hodômetro Inicial (Km)", valor: "15.420 Km", req: true },
          { label: "Unidade de Alocação", valor: "11.00.43 - DIRETORIA GERAL CAMPUS MACEIÓ", req: true }
        ],
        botoes: ["Cadastrar Veículo", "Limpar", "Voltar"],
        botaoDestaque: "Cadastrar Veículo",
        anotacao: "O veículo cadastrado com situação 'Ativo' fica imediatamente liberado para alocação em reservas de viagens."
      },
      {
        instrucao: "OPÇÃO 2 — Listar / Alterar Veículo: consulte a frota para remanejamento de campus ou manutenção:",
        telaTitulo: "Consulta e Alteração Cadastral de Veículo",
        crumbs: "SIPAC > Módulos > Transportes > Frota > Veículo > Listar/Alterar",
        campos: [
          { label: "Veículo Localizado", valor: "BRA2E19 • CHEVROLET ONIX 1.0", req: true },
          { label: "Unidade de Alocação", valor: "11.00.44 - CAMPUS ARAPIRACA (REMANEJADO)", req: true },
          { label: "Situação Operacional", valor: "EM MANUTENÇÃO (BLOQUEADO TEMPORARIAMENTE)", req: true },
          { label: "Apólice de Seguro", valor: "APÓLICE Nº 9841-B (VIGÊNCIA ATÉ 31/12/2026)", req: false }
        ],
        botoes: ["Salvar Alterações", "Voltar"],
        botaoDestaque: "Salvar Alterações",
        anotacao: "A alteração de situação para 'Em Manutenção' previne que o veículo seja escalado indevidamente."
      },
      {
        instrucao: "OPÇÃO 3 — Alterar Km (Hodômetro): registre a retificação fundamentada da quilometragem real do velocímetro:",
        telaTitulo: "Retificação de Hodômetro do Veículo Oficial",
        crumbs: "SIPAC > Módulos > Transportes > Frota > Veículo > Alterar Km",
        campos: [
          { label: "Placa do Veículo", valor: "BRA2E19", req: true },
          { label: "Hodômetro Atual no SIPAC", valor: "15.890 Km", req: true },
          { label: "Novo Hodômetro (Km)", valor: "16.120 Km", req: true },
          { label: "Data da Leitura Física", valor: "10/11/2026", req: true },
          { label: "Motivo da Alteração", valor: "Substituição física do painel de instrumentos na concessionária conforme OS nº 48102.", req: true }
        ],
        botoes: ["Confirmar Alteração de Km", "Cancelar"],
        botaoDestaque: "Confirmar Alteração de Km",
        anotacao: "A alteração de Km gera registro imutável no log de auditoria institucional do SIPAC."
      }
    ]
  },


  "TUT-TRA-02": {
    codigo: "TUT-TRA-02",
    tituloDoc: "Roteiro Operacional do Módulo de Transportes",
    subtituloDoc: "Solicitação de Reserva de Veículo Institucional para Viagens a Serviço",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Procedimentos de Deslocamento SIPAC – UFRN / IFAL",
    nomeFluxo: "Cadastrar Solicitação de Reserva de Veículo",
    descricao: "Permite a qualquer servidor autorizado solicitar a reserva de veículo oficial para deslocamento a serviço, visitas técnicas pedagógicas ou participação em eventos oficiais com relação de passageiros e justificativa pública.",
    acesso: "SIPAC → Portal Administrativo → Requisições → Veículo/Transporte → Cadastrar Requisição",
    passos: [
      {
        instrucao: "No Portal Administrativo, inicie o preenchimento da finalidade, datas e categoria de veículo necessária:",
        telaTitulo: "Dados Preliminares da Reserva de Transporte",
        crumbs: "SIPAC > Portal Administrativo > Requisições > Veículo/Transporte > Cadastrar",
        campos: [
          { label: "Unidade Requisitante", valor: "11.00.43.02 - COORDENAÇÃO DE EXTENSÃO CAMPUS MACEIÓ", req: true },
          { label: "Finalidade da Viagem", valor: "VISITA TÉCNICA / ATIVIDADE DE EXTENSÃO", req: true },
          { label: "Data e Hora da Saída", valor: "18/11/2026 07:30", req: true },
          { label: "Data e Hora do Retorno", valor: "19/11/2026 18:00", req: true },
          { label: "Tipo de Veículo Pretendido", valor: "VAN / MICRO-ÔNIBUS (ATÉ 16 LUGARES)", req: true }
        ],
        botoes: ["Avançar", "Cancelar"],
        botaoDestaque: "Avançar",
        anotacao: "Respeite os prazos mínimos regimentais: 5 dias úteis para veículos de passeio e 10 a 15 dias para vans e ônibus."
      },
      {
        instrucao: "Defina o roteiro completo, adicione os passageiros e justifique a necessidade da viagem:",
        telaTitulo: "Roteiro, Itinerário e Passageiros da Viagem",
        crumbs: "SIPAC > Portal Administrativo > Requisições > Veículo/Transporte > Passo 2",
        campos: [
          { label: "Local de Embarque", valor: "CAMPUS MACEIÓ - BLOCO CENTRAL", req: true },
          { label: "Itinerário Completo", valor: "MACEIÓ -> ARAPIRACA -> PENEDO -> MACEIÓ", req: true },
          { label: "Justificativa Formal", valor: "Acompanhamento e avaliação técnica de projetos de extensão comunitária desenvolvidos pelos alunos do IFAL no Baixo São Francisco.", req: true }
        ],
        botoes: ["Cadastrar Reserva", "Voltar"],
        botaoDestaque: "Cadastrar Reserva",
        tabelaExtra: {
          titulo: "Passageiros Vinculados à Viagem Oficial",
          colunas: ["Nome Completo", "Matrícula / SIAPE / RG", "Categoria", "Status"],
          linhas: [
            ["Carlos Eduardo Lima", "SIAPE 1827461", "Docente / Coordenador", "Confirmado"],
            ["Mariana Albuquerque Silva", "Matrícula 202410982", "Discente Bolsista", "Confirmado"],
            ["Lucas Vinícius Rocha", "Matrícula 202410983", "Discente Voluntário", "Confirmado"]
          ]
        },
        anotacao: "A lista completa de passageiros é indispensável para validação do seguro obrigatório de trânsito."
      }
    ]
  },

  "TUT-TRA-03": {
    codigo: "TUT-TRA-03",
    tituloDoc: "Roteiro Operacional do Módulo de Transportes",
    subtituloDoc: "Atendimento e Autorização de Reserva de Veículo",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Gestão de Transportes SIPAC – UFRN / IFAL",
    nomeFluxo: "Atender Solicitação de Reserva de Veículo",
    descricao: "Permite ao gestor de transportes avaliar as requisições pendentes, deferindo-as com a indicação do veículo e motorista oficial da escala ou indeferindo-as motivadamente.",
    acesso: "SIPAC → Módulos → Transportes → Deslocamento → Reserva de Veículos para Deslocamento",
    passos: [
      {
        instrucao: "Selecione a requisição pendente com status SOLICITADA e defina o despacho do atendimento:",
        telaTitulo: "Análise e Deferimento da Requisição de Veículo",
        crumbs: "SIPAC > Módulos > Transportes > Deslocamento > Reserva de Veículos > Atender",
        campos: [
          { label: "Código da Requisição", valor: "REQ-TRA-2026/0042 (Extensão Baixo São Francisco)", req: true },
          { label: "Decisão do Gestor", valor: "AUTORIZAR E ALOCAR RECURSOS", req: true },
          { label: "Veículo Designado", valor: "FIAT DUCATO MAXICARGO 16L (PLACA: BRA2E19)", req: true },
          { label: "Motorista Escalado", valor: "MARCOS ANTÔNIO DE SOUZA (CNH CAT. D)", req: true },
          { label: "Despacho / Instruções", valor: "Veículo revisado e liberado. Apresentação às 07:15 na portaria central.", req: false }
        ],
        botoes: ["Confirmar Atendimento", "Negar Reserva", "Voltar"],
        botaoDestaque: "Confirmar Atendimento",
        anotacao: "ATENÇÃO: Uma vez NEGADA a requisição, ela não poderá ser aberta novamente sob nenhuma hipótese."
      }
    ]
  },

  "TUT-TRA-04": {
    codigo: "TUT-TRA-04",
    tituloDoc: "Roteiro Operacional do Módulo de Transportes",
    subtituloDoc: "Registro de Saída e Retorno de Veículos da Frota",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Operação de Garagem e Portaria SIPAC – UFRN / IFAL",
    nomeFluxo: "Registrar Saída/Retorno de Minhas Reservas",
    descricao: "Controle operacional obrigatório de portaria para fiscalização de odômetro, nível de combustível, checagem de avarias e cálculo da quilometragem percorrida.",
    acesso: "SIPAC → Módulos → Transportes → Deslocamento → Registrar Saída/Retorno de Minhas Reservas",
    passos: [
      {
        instrucao: "No momento da partida do veículo, registre o odômetro e o combustível inicial:",
        telaTitulo: "Registro de Saída de Veículo Oficial da Garagem",
        crumbs: "SIPAC > Módulos > Transportes > Deslocamento > Saída/Retorno > Registrar Saída",
        campos: [
          { label: "Veículo / Placa", valor: "BRA2E19 - FIAT DUCATO MAXICARGO", req: true },
          { label: "Odômetro de Partida", valor: "15.420 Km", req: true },
          { label: "Nível de Combustível na Saída", valor: "CHEIO (4/4)", req: true },
          { label: "Data/Hora Efetiva da Saída", valor: "18/11/2026 07:40", req: true },
          { label: "Finalidade", valor: "SERVIÇO ADMINISTRATIVO / EXTENSÃO", req: true }
        ],
        botoes: ["Cadastrar Saída", "Voltar"],
        botaoDestaque: "Cadastrar Saída",
        anotacao: "O status da reserva passará imediatamente para 'EM DESLOCAMENTO'."
      },
      {
        instrucao: "No retorno do veículo, registre o odômetro final e encerre o ciclo de viagem:",
        telaTitulo: "Registro de Retorno e Fechamento de Deslocamento",
        crumbs: "SIPAC > Módulos > Transportes > Deslocamento > Saída/Retorno > Registrar Retorno",
        campos: [
          { label: "Odômetro de Retorno", valor: "15.890 Km", req: true },
          { label: "Nível de Combustível no Retorno", valor: "1/2 DO TANQUE", req: true },
          { label: "Km Percorrido Apurado", valor: "470 Km (Cálculo Automático do SIPAC)", req: true },
          { label: "Data/Hora Efetiva do Retorno", valor: "19/11/2026 18:15", req: true },
          { label: "Avarias / Sinistros", valor: "Nenhuma ocorrência registrada.", req: false }
        ],
        botoes: ["Finalizar Retorno", "Voltar"],
        botaoDestaque: "Finalizar Retorno",
        anotacao: "O odômetro final deve ser maior ou igual ao de saída; o sistema valida e trava inconsistências."
      }
    ]
  },

  "TUT-TRA-05": {
    codigo: "TUT-TRA-05",
    tituloDoc: "Roteiro Operacional do Módulo de Transportes",
    subtituloDoc: "Cadastro e Gestão de Multas de Trânsito",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Gestão de Infrações SIPAC – UFRN / IFAL",
    nomeFluxo: "Cadastrar Multa de Trânsito",
    descricao: "Permite registrar notificações de autuação e penalidade recebidas dos órgãos fiscalizadores de trânsito, identificar o condutor pela escala do SIPAC e gerenciar prazos de defesa e ressarcimento ao erário.",
    acesso: "SIPAC → Módulos → Transportes → Multas → Multa → Cadastrar Multa",
    passos: [
      {
        instrucao: "Transcreva os dados do auto de infração emitido pela autoridade de trânsito:",
        telaTitulo: "Cadastramento do Auto de Infração de Trânsito",
        crumbs: "SIPAC > Módulos > Transportes > Multas > Multa > Cadastrar Multa",
        campos: [
          { label: "Tipo de Notificação", valor: "NOTIFICAÇÃO DE PENALIDADE (COM VALOR)", req: true },
          { label: "Placa do Veículo", valor: "BRA2E19 (FIAT DUCATO)", req: true },
          { label: "Número do Auto", valor: "T194827103", req: true },
          { label: "Órgão Autuador", valor: "POLÍCIA RODOVIÁRIA FEDERAL (PRF)", req: true },
          { label: "Data e Hora da Infração", valor: "18/11/2026 14:22", req: true },
          { label: "Código da Infração", valor: "Art. 218, I do CTB - Velocidade superior à máxima permitida em até 20%", req: true }
        ],
        botoes: ["Localizar Condutor", "Avançar", "Cancelar"],
        botaoDestaque: "Localizar Condutor",
        anotacao: "O botão 'Localizar Condutor' cruza a data/hora com as viagens do SIPAC para apontar o responsável."
      },
      {
        instrucao: "Vincule o condutor identificado e cadastre os valores e datas de vencimento do boleto:",
        telaTitulo: "Identificação do Infrator e Dados de Cobrança",
        crumbs: "SIPAC > Módulos > Transportes > Multas > Multa > Passo 2",
        campos: [
          { label: "Condutor Responsável", valor: "MARCOS ANTÔNIO DE SOUZA (SIAPE 1982734)", req: true },
          { label: "Valor Original da Multa", valor: "R$ 130,16", req: true },
          { label: "Valor com Desconto de 20%", valor: "R$ 104,13", req: false },
          { label: "Data de Vencimento", valor: "15/12/2026", req: true },
          { label: "Situação da Multa", valor: "AGUARDANDO NOTIFICAÇÃO AO CONDUTOR", req: true }
        ],
        botoes: ["Cadastrar Multa", "Voltar"],
        botaoDestaque: "Cadastrar Multa",
        anotacao: "Multas de trânsito decorrentes de imprudência são de responsabilidade pessoal exclusiva do motorista."
      }
    ]
  },

  
  "TUT-TRA-06": {
    codigo: "TUT-TRA-06",
    tituloDoc: "Roteiro Operacional do Módulo de Transportes",
    subtituloDoc: "Gestão e Controle de Abastecimento de Veículos da Frota",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Abastecimento e Eficiência da Frota SIPAC – UFRN / IFAL",
    nomeFluxo: "Cadastrar Abastecimento de Combustível",
    descricao: "Orienta fiscais e gestores de transportes no registro dos cupons fiscais de abastecimento com cartão corporativo, cálculo automático da média de consumo em Km/L e importação de faturas eletrônicas das gerenciadoras de frotas.",
    acesso: "SIPAC → Módulos → Transportes → Frota → Abastecimento → Cadastrar",
    passos: [
      {
        instrucao: "Informe o veículo, motorista, odômetro na bomba e dados do posto conveniado:",
        telaTitulo: "Cadastramento de Abastecimento de Veículo Oficial",
        crumbs: "SIPAC > Módulos > Transportes > Frota > Abastecimento > Cadastrar",
        campos: [
          { label: "Veículo / Placa", valor: "BRA2E19 - FIAT DUCATO", req: true },
          { label: "Motorista", valor: "MARCOS ANTÔNIO DE SOUZA (SIAPE 1982734)", req: true },
          { label: "Odômetro no Abastecimento", valor: "15.890 Km", req: true },
          { label: "Posto Conveniado", valor: "AUTO POSTO MACEIÓ LTDA (REDE CONVENIADA)", req: true },
          { label: "Número do Cupom Fiscal", valor: "NFC-e 0048192", req: true }
        ],
        botoes: ["Continuar para Valores", "Voltar"],
        botaoDestaque: "Continuar para Valores",
        anotacao: "O odômetro informado deve ser superior ao último lançamento para permitir o cálculo correto do rendimento."
      },
      {
        instrucao: "Informe combustível, litragem e confira o valor total e o rendimento médio apurado:",
        telaTitulo: "Volume, Valores e Média de Consumo Energético",
        crumbs: "SIPAC > Módulos > Transportes > Frota > Abastecimento > Valores",
        campos: [
          { label: "Tipo de Combustível", valor: "DIESEL S-10", req: true },
          { label: "Volume Abastecido", valor: "55,400 Litros", req: true },
          { label: "Preço Unitário", valor: "R$ 5,98 por Litro", req: true },
          { label: "Valor Total", valor: "R$ 331,29", req: true },
          { label: "Rendimento Médio Calculado", valor: "8,5 Km/L (Padrão Normal Homologado)", req: false }
        ],
        botoes: ["Gravar Abastecimento", "Voltar"],
        botaoDestaque: "Gravar Abastecimento",
        anotacao: "Ao salvar, o lançamento alimenta os indicadores de consumo e a conciliação da fatura mensal da frota."
      }
    ]
  },

  "TUT-TRA-07": {
    codigo: "TUT-TRA-07",
    tituloDoc: "Roteiro Operacional do Módulo de Transportes",
    subtituloDoc: "Gestão de Gastos e Manutenção da Frota (Ordem de Serviço)",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Gestão de Manutenção de Veículos SIPAC – UFRN / IFAL",
    nomeFluxo: "Cadastrar Ordem de Serviço e Gastos de Manutenção",
    descricao: "Permite abrir Ordens de Serviço (OS) para manutenções preventivas e corretivas, lançar itens de peças e serviços de oficinas credenciadas e emitir o atesto técnico do fiscal de transportes para liquidação da despesa.",
    acesso: "SIPAC → Módulos → Transportes → Frota → Gasto / Manutenção → Cadastrar OS",
    passos: [
      {
        instrucao: "Abra a Ordem de Serviço informando a quilometragem e o escopo de serviços necessários:",
        telaTitulo: "Abertura de Ordem de Serviço de Manutenção da Frota",
        crumbs: "SIPAC > Módulos > Transportes > Frota > Gasto / Manutenção > Cadastrar OS",
        campos: [
          { label: "Veículo / Placa", valor: "BRA2E19 • CHEVROLET ONIX 1.0", req: true },
          { label: "Tipo de Manutenção", valor: "PREVENTIVA (REVISÃO DE 60.000 KM)", req: true },
          { label: "Oficina Credenciada", valor: "AUTO MECÂNICA ALAGOANA LTDA", req: true },
          { label: "Contrato Vinculado", valor: "CONTRATO Nº 14/2025 - MANUTENÇÃO AUTOMOTIVA", req: true },
          { label: "Escopo de Serviços", valor: "Troca de correia dentada, esticador, pastilhas de freio, filtros e óleo 5W30.", req: true }
        ],
        botoes: ["Gerar Ordem de Serviço", "Cancelar"],
        botaoDestaque: "Gerar Ordem de Serviço",
        anotacao: "A abertura da OS altera a situação do veículo para 'Em Manutenção', bloqueando reservas indevidas."
      },
      {
        instrucao: "Após o serviço, lance as peças e mão de obra com desconto contratual e ateste a execução:",
        telaTitulo: "Detalhamento de Gastos e Atesto do Fiscal Técnico",
        crumbs: "SIPAC > Módulos > Transportes > Frota > Gasto / Manutenção > Atestar",
        campos: [
          { label: "Número da OS", valor: "OS-TRA-2026/0038", req: true },
          { label: "Total de Peças com Desconto", valor: "R$ 840,00", req: true },
          { label: "Total de Mão de Obra / Serviços", valor: "R$ 380,00", req: true },
          { label: "Valor Total da Manutenção", valor: "R$ 1.220,00", req: true },
          { label: "Parecer do Fiscal / Atesto", valor: "SERVIÇOS EXECUTADOS CONFORME CONTRATO. VEÍCULO TESTADO E APROVADO.", req: true }
        ],
        botoes: ["Atestar e Finalizar OS", "Voltar"],
        botaoDestaque: "Atestar e Finalizar OS",
        anotacao: "Ao atestar, o veículo é reativado na frota e o processo de pagamento é instruído para a contabilidade."
      }
    ]
  },

  "TUT-CAT-01": {
    codigo: "TUT-CAT-01",
    tituloDoc: "Roteiro Operacional do Módulo de Catálogo de Materiais",
    subtituloDoc: "Consulta e Solicitação de Cadastro de Material (CATMAT)",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Catálogo de Materiais SIPAC – UFRN / IFAL",
    nomeFluxo: "Consultar Material e Solicitar Novo Cadastro",
    descricao: "Orienta como consultar itens no catálogo oficial padronizado do IFAL e, caso necessário, abrir solicitação formal de inclusão de novo material permanente ou de consumo perante o gestor do catálogo.",
    acesso: "SIPAC → Módulos → Catálogo de Materiais → Material → Consultar / Solicitar Cadastro",
    passos: [
      {
        instrucao: "Consulte o catálogo antes de solicitar novas compras para evitar duplicidade de cadastros:",
        telaTitulo: "Consulta Geral de Materiais no Catálogo Institucional",
        crumbs: "SIPAC > Módulos > Catálogo de Materiais > Material > Consultar",
        campos: [
          { label: "Tipo de Material", valor: "MATERIAL DE CONSUMO (ALMOXARIFADO)", req: true },
          { label: "Denominação / Palavra-Chave", valor: "PAPEL SULFITE A4 BRANCO", req: true },
          { label: "Grupo Contábil", valor: "30.16 - MATERIAL DE EXPEDIENTE", req: false },
          { label: "Situação do Item", valor: "ATIVO", req: true }
        ],
        botoes: ["Buscar", "Limpar"],
        botaoDestaque: "Buscar",
        anotacao: "Se o item já estiver cadastrado, copie o código para instruir o processo de requisição ou licitação."
      },
      {
        instrucao: "Caso o material não exista no catálogo, preencha a Solicitação de Cadastro de Material:",
        telaTitulo: "Abertura de Solicitação de Inclusão de Novo Material",
        crumbs: "SIPAC > Portal Administrativo > Requisições > Material > Solicitação de Cadastro",
        campos: [
          { label: "Denominação Proposta", valor: "MARCADOR PARA QUADRO BRANCO RECARREGÁVEL COR AZUL", req: true },
          { label: "Unidade de Medida", valor: "UNIDADE", req: true },
          { label: "Especificação Detalhada", valor: "Pincel marcador para lousa branca, tinta à base de álcool sem odor forte, ponta redonda macia em poliéster 2mm a 5mm, tampa hermética e sistema recarregável por refil.", req: true },
          { label: "Código CATMAT Federal", valor: "462918", req: false },
          { label: "Justificativa da Inclusão", valor: "Item sustentável de longa vida útil para reposição contínua nas salas de aula.", req: true }
        ],
        botoes: ["Enviar Solicitação", "Voltar"],
        botaoDestaque: "Enviar Solicitação",
        anotacao: "É proibido citar marcas comerciais nas especificações do catálogo, em observância à Lei nº 14.133/2021."
      }
    ]
  },

  "TUT-ALM-01": {
    codigo: "TUT-ALM-01",
    tituloDoc: "Roteiro Operacional do Módulo de Almoxarifado",
    subtituloDoc: "Requisição de Material de Consumo ao Almoxarifado",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Requisição de Material SIPAC – UFRN / IFAL",
    nomeFluxo: "Cadastrar Requisição de Material ao Almoxarifado",
    descricao: "Permite às unidades administrativas e acadêmicas solicitarem itens de consumo estocados no Almoxarifado Central ou Setorial para manutenção do expediente diário.",
    acesso: "SIPAC → Portal Administrativo → Requisições → Material → Almoxarifado → Cadastrar Requisição",
    passos: [
      {
        instrucao: "Identifique sua unidade de lotação e o almoxarifado de atendimento do seu campus:",
        telaTitulo: "Definição da Unidade e Almoxarifado Atendente",
        crumbs: "SIPAC > Portal Administrativo > Requisições > Material > Almoxarifado > Cadastrar",
        campos: [
          { label: "Unidade Requisitante", valor: "11.00.43.08 - COORDENAÇÃO DE GESTÃO DE PESSOAS", req: true },
          { label: "Almoxarifado Atendente", valor: "ALMOXARIFADO CENTRAL - CAMPUS MACEIÓ", req: true },
          { label: "Local de Entrega dos Volumes", valor: "BLOCO ADMINISTRATIVO - SALA 14 (SGP)", req: true }
        ],
        botoes: ["Continuar", "Cancelar"],
        botaoDestaque: "Continuar",
        anotacao: "Selecione o almoxarifado territorial correspondente ao seu campus para permitir a retirada física."
      },
      {
        instrucao: "Selecione os materiais de consumo em estoque e adicione as quantidades à cesta:",
        telaTitulo: "Seleção de Materiais na Cesta da Requisição",
        crumbs: "SIPAC > Portal Administrativo > Requisições > Material > Almoxarifado > Cesta",
        campos: [
          { label: "Material Desejado", valor: "004819 - PAPEL SULFITE A4 75G RESMA 500 FLS", req: true },
          { label: "Saldo Disponível em Estoque", valor: "184 RESMAS", req: false },
          { label: "Quantidade Solicitada", valor: "10 RESMAS", req: true },
          { label: "Justificativa da Solicitação", valor: "Suprimento de papel para confecção de prontuários e expedientes administrativos do setor.", req: true }
        ],
        botoes: ["Gravar e Enviar Requisição", "Adicionar Mais Itens", "Voltar"],
        botaoDestaque: "Gravar e Enviar Requisição",
        tabelaExtra: {
          titulo: "Itens Adicionados na Requisição de Consumo",
          colunas: ["Código", "Material", "Unidade", "Qtd Solicitada"],
          linhas: [
            ["004819", "PAPEL SULFITE A4 75G RESMA", "RESMA", "10"],
            ["001204", "CANETA ESFEROGRÁFICA AZUL 1.0MM", "CAIXA C/ 50", "2"],
            ["003189", "GRAMPO COBREADO 26/6 CX 5000", "CAIXA", "3"]
          ]
        },
        anotacao: "Após o envio, a requisição passa ao status 'ENVIADA' e entra na esteira de separação do almoxarifado."
      }
    ]
  },

  "TUT-ALM-02": {
    codigo: "TUT-ALM-02",
    tituloDoc: "Roteiro Operacional do Módulo de Almoxarifado",
    subtituloDoc: "Atendimento de Requisições de Material e Baixa de Estoque",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Operação de Almoxarifado SIPAC – UFRN / IFAL",
    nomeFluxo: "Atender Requisições e Emitir Guia de Fornecimento",
    descricao: "Orienta o almoxarife a analisar pedidos enviados, definir quantidades a liberar, emitir Guia de Fornecimento, colher assinatura e efetivar a baixa contábil e física no estoque.",
    acesso: "SIPAC → Módulos → Almoxarifado → Requisições → Atender Requisições",
    passos: [
      {
        instrucao: "Consulte as requisições pendentes e informe a quantidade aprovada para cada item:",
        telaTitulo: "Triagem e Separação de Materiais Requisitados",
        crumbs: "SIPAC > Módulos > Almoxarifado > Requisições > Atender Requisições",
        campos: [
          { label: "Requisição em Atendimento", valor: "REQ-ALM-2026/0129 (Gestão de Pessoas)", req: true },
          { label: "Papel Sulfite A4 (Solicitado: 10)", valor: "Atender: 10 Resmas (Atendimento Integral)", req: true },
          { label: "Caneta Azul Cx 50 (Solicitado: 2)", valor: "Atender: 1 Caixa (Atendimento Parcial por Rateio)", req: true },
          { label: "Observações do Atendimento", valor: "Cota de canetas ajustada temporariamente para rateio com outros setores.", req: false }
        ],
        botoes: ["Gravar Separação", "Imprimir Guia de Fornecimento"],
        botaoDestaque: "Imprimir Guia de Fornecimento",
        anotacao: "O saldo não atendido em pedidos parciais é cancelado sem gerar pendência de backorder."
      },
      {
        instrucao: "Na entrega física, identifique o portador e efetive a baixa imediata no estoque:",
        telaTitulo: "Confirmação de Entrega e Baixa Contábil no Depósito",
        crumbs: "SIPAC > Módulos > Almoxarifado > Requisições > Efetivar Baixa",
        campos: [
          { label: "Guia de Fornecimento", valor: "GUIA-FORN-2026/0084", req: true },
          { label: "Servidor Recebedor", valor: "ANA PAULA MENEZES (SIAPE 2109482) - TÉCNICA EM ADMINISTRAÇÃO", req: true },
          { label: "Valor Total da Saída Contábil", valor: "R$ 314,80 (Custo Médio Ponderado)", req: true },
          { label: "Situação Final", valor: "ATENDIDA (BAIXA CONCLUÍDA)", req: true }
        ],
        botoes: ["Efetivar Baixa e Finalizar", "Voltar"],
        botaoDestaque: "Efetivar Baixa e Finalizar",
        anotacao: "A confirmação debita o saldo na hora e gera os registros contábeis do Relatório Mensal de Almoxarifado (RMA)."
      }
    ]
  },

  "TUT-ALM-03": {
    codigo: "TUT-ALM-03",
    tituloDoc: "Roteiro Operacional do Módulo de Almoxarifado",
    subtituloDoc: "Entrada de Materiais por Nota Fiscal e Atualização de Estoque",
    versaoDoc: "Versão SIPAC IFAL • Atualizado 10/11/2026",
    documentoBase: "Manual de Recebimento de Materiais e Estoque SIPAC – UFRN / IFAL",
    nomeFluxo: "Cadastrar Entrada por Nota Fiscal e Ajustes de Estoque",
    descricao: "Permite ao gestor do almoxarifado lançar entregas efetuadas por fornecedores mediante NF-e vinculada a Nota de Empenho, atualizando o saldo das prateleiras e o Custo Médio Ponderado.",
    acesso: "SIPAC → Módulos → Almoxarifado → Entradas → Cadastrar Entrada por Nota Fiscal",
    passos: [
      {
        instrucao: "Transcreva a chave de acesso da NF-e e associe à Nota de Empenho correspondente:",
        telaTitulo: "Registro Fiscal da Entrada de Mercadoria",
        crumbs: "SIPAC > Módulos > Almoxarifado > Entradas > Cadastrar Entrada por NF",
        campos: [
          { label: "Almoxarifado de Entrada", valor: "ALMOXARIFADO CENTRAL - CAMPUS MACEIÓ", req: true },
          { label: "Chave da NF-e (44 Dígitos)", valor: "27261100394460005887550010000492811827461920", req: true },
          { label: "Número e Série da NF", valor: "NF 000.049.281 — Série 1", req: true },
          { label: "Fornecedor Contratado", valor: "12.345.678/0001-90 — ALAGOAS SUPRIMENTOS E PAPELARIA LTDA", req: true },
          { label: "Nota de Empenho Vinculada", valor: "2026NE000142", req: true },
          { label: "Valor Total da Nota Fiscal", valor: "R$ 14.850,00", req: true }
        ],
        botoes: ["Continuar para Itens", "Cancelar"],
        botaoDestaque: "Continuar para Itens",
        anotacao: "O valor total da NF deve coincidir exatamente com o valor total dos itens entregues para conciliação contábil."
      },
      {
        instrucao: "Confronte os itens recebidos com o empenho e emita o atesto de recebimento definitivo:",
        telaTitulo: "Conferência Física de Itens e Incorporação ao Saldo",
        crumbs: "SIPAC > Módulos > Almoxarifado > Entradas > Conferência de Itens",
        campos: [
          { label: "Papel Sulfite A4 75g", valor: "500 Resmas Recebidas | Unitário: R$ 26,50 | Total: R$ 13.250,00", req: true },
          { label: "Pincel Marcador Quadro Branco", valor: "200 Unidades Recebidas | Unitário: R$ 8,00 | Total: R$ 1.600,00", req: true },
          { label: "Termo de Recebimento", valor: "RECEBIMENTO DEFINITIVO APROVADO (CONFORME EDITAL)", req: true }
        ],
        botoes: ["Confirmar Entrada de Materiais", "Voltar"],
        botaoDestaque: "Confirmar Entrada de Materiais",
        anotacao: "Ao confirmar, os materiais são creditados nas prateleiras e liberados para a Liquidação da Despesa."
      }
    ]
  },

  "TUT-PRO-01": {
    "codigo": "TUT-PRO-01",
    "tituloDoc": "Roteiro Operacional do Módulo de Protocolo",
    "subtituloDoc": "Autuação e Cadastro de Processo Administrativo Eletrônico",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia Rápido do Módulo de Protocolo SIPAC – IFAL / UFAL",
    "nomeFluxo": "Autuar e Cadastrar Processo Eletrônico",
    "descricao": "Orienta os servidores e unidades do IFAL na abertura, classificação CONARQ, definição de interessados e autuação formal de processos eletrônicos com geração do NUP.",
    "acesso": "SIPAC → Módulos → Protocolo → Processos → Cadastrar Processo",
    "passos": [
      {
        "instrucao": "Informe os dados de classificação do processo, assunto e natureza de sigilo:",
        "telaTitulo": "Classificação Arquivística e Dados Gerais do Processo",
        "crumbs": "SIPAC > Módulos > Protocolo > Processos > Cadastrar Processo",
        "campos": [
          {
            "label": "Origem do Processo",
            "valor": "PROCESSO INTERNO (IFAL)",
            "req": true
          },
          {
            "label": "Assunto / CONARQ",
            "valor": "024.11 - AQUISIÇÃO DE MATERIAIS DE CONSUMO",
            "req": true
          },
          {
            "label": "Natureza do Processo",
            "valor": "OSTENSIVO (PÚBLICO)",
            "req": true
          },
          {
            "label": "Assunto Detalhado",
            "valor": "Aquisição de condicionadores de ar para o Campus Murici",
            "req": true
          }
        ],
        "botoes": [
          "Continuar para Interessados",
          "Cancelar"
        ],
        "botaoDestaque": "Continuar para Interessados",
        "anotacao": "O assunto detalhado bem preenchido facilita a busca e localização na Mesa Virtual."
      },
      {
        "instrucao": "Indique os interessados e selecione a unidade de destino para a primeira carga:",
        "telaTitulo": "Interessados, Documento Inaugural e Destino Inicial",
        "crumbs": "SIPAC > Módulos > Protocolo > Processos > Concluir Autuação",
        "campos": [
          {
            "label": "Interessado Principal",
            "valor": "CAMPUS MURICI - DIRETORIA GERAL (11.01.25)",
            "req": true
          },
          {
            "label": "Unidade Destinatária",
            "valor": "PROAD - PRÓ-REITORIA DE ADMINISTRAÇÃO (11.01.03)",
            "req": true
          },
          {
            "label": "Documento Inaugural",
            "valor": "OFÍCIO Nº 48/2026 - DG/CAMPUS MURICI (PEÇA 01)",
            "req": true
          },
          {
            "label": "Despacho Inicial",
            "valor": "Encaminho para análise de viabilidade e instrução da compra.",
            "req": true
          }
        ],
        "botoes": [
          "Concluir e Autuar Processo",
          "Voltar"
        ],
        "botaoDestaque": "Concluir e Autuar Processo",
        "anotacao": "Ao autuar, o sistema emite a Capa do Processo com o NUP oficial 23041.XXXXXX/2026-XX."
      }
    ]
  },

  "TUT-PRO-02": {
    "codigo": "TUT-PRO-02",
    "tituloDoc": "Roteiro Operacional do Módulo de Protocolo",
    "subtituloDoc": "Tramitação, Despacho e Juntada de Documentos",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia Rápido do Módulo de Protocolo SIPAC – IFAL / UFAL",
    "nomeFluxo": "Juntar Documentos e Tramitar Processos",
    "descricao": "Instrui os servidores e chefias na juntada de despachos e pareceres, assinatura eletrônica e tramitação entre unidades com Guia de Movimentação.",
    "acesso": "SIPAC → Módulos → Protocolo → Processos → Movimentação → Enviar Processo",
    "passos": [
      {
        "instrucao": "Localize o processo na Mesa Virtual e anexe a nova folha com assinatura digital:",
        "telaTitulo": "Juntada de Peça Documental e Despacho ao Processo",
        "crumbs": "SIPAC > Módulos > Protocolo > Processos > Documentos > Adicionar",
        "campos": [
          {
            "label": "Processo Selecionado",
            "valor": "23041.015482/2026-11 • AQUISIÇÃO DE MATERIAIS",
            "req": true
          },
          {
            "label": "Tipo de Documento",
            "valor": "DESPACHO DE ENCAMINHAMENTO",
            "req": true
          },
          {
            "label": "Conferência",
            "valor": "DOCUMENTO ORIGINAL (NATO-DIGITAL)",
            "req": true
          },
          {
            "label": "Teor do Despacho",
            "valor": "Manifesto concordância com o ETP e encaminho para abertura orçamentária.",
            "req": true
          }
        ],
        "botoes": [
          "Inserir e Assinar Peça",
          "Cancelar"
        ],
        "botaoDestaque": "Inserir e Assinar Peça",
        "anotacao": "A peça juntada recebe código verificador inalterável e numeração sequencial de folha."
      },
      {
        "instrucao": "Selecione o setor de destino e emita a Guia de Tramitação Eletrônica:",
        "telaTitulo": "Envio Eletrônico e Emissão de Guia de Trâmite",
        "crumbs": "SIPAC > Módulos > Protocolo > Processos > Movimentação > Enviar",
        "campos": [
          {
            "label": "Unidade de Destino",
            "valor": "DPO - DIRETORIA DE PLANEJAMENTO E ORÇAMENTO",
            "req": true
          },
          {
            "label": "Urgência",
            "valor": "NORMAL (PRAZO REGULAMENTAR)",
            "req": true
          },
          {
            "label": "Despacho na Guia",
            "valor": "Encaminhado para indicação de dotação orçamentária prévia.",
            "req": true
          }
        ],
        "botoes": [
          "Confirmar Envio",
          "Voltar"
        ],
        "botaoDestaque": "Confirmar Envio",
        "anotacao": "O processo é transferido de imediato para a caixa de entrada da unidade receptora."
      }
    ]
  },

  "TUT-ORC-01": {
    "codigo": "TUT-ORC-01",
    "tituloDoc": "Roteiro Operacional do Módulo de Orçamento",
    "subtituloDoc": "Consulta de Dotação e Execução Orçamentária",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual do Módulo de Orçamento SIPAC – IFPA / IFAL",
    "nomeFluxo": "Consultar Saldos Orçamentários da Unidade",
    "descricao": "Permite acompanhar os créditos autorizados na LOA, valores pré-empenhados, empenhos emitidos e o saldo livre para novos gastos do campus.",
    "acesso": "SIPAC → Portal Administrativo → Consultas → Orçamento → Saldo por Unidade",
    "passos": [
      {
        "instrucao": "Selecione o ano financeiro e a unidade orçamentária do campus:",
        "telaTitulo": "Filtros de Pesquisa de Créditos da Unidade",
        "crumbs": "SIPAC > Portal Administrativo > Consultas > Orçamento > Saldo",
        "campos": [
          {
            "label": "Exercício Orçamentário",
            "valor": "2026",
            "req": true
          },
          {
            "label": "Unidade Orçamentária",
            "valor": "11.01.24 - CAMPUS ARAPIRACA (DIRETORIA GERAL)",
            "req": true
          },
          {
            "label": "Fonte de Recursos",
            "valor": "1000 - RECURSOS ORDINÁRIOS DO TESOURO",
            "req": true
          },
          {
            "label": "Elemento de Despesa",
            "valor": "3.3.90.30 - MATERIAL DE CONSUMO",
            "req": true
          }
        ],
        "botoes": [
          "Consultar Saldos",
          "Limpar"
        ],
        "botaoDestaque": "Consultar Saldos",
        "anotacao": "A consulta consolida em tempo real os créditos autorizados e deduções de pré-empenhos."
      },
      {
        "instrucao": "Analise o demonstrativo da execução financeira e o saldo livre para empenho:",
        "telaTitulo": "Demonstrativo da Matriz Orçamentária da Unidade",
        "crumbs": "SIPAC > Portal Administrativo > Consultas > Orçamento > Demonstrativo",
        "campos": [
          {
            "label": "Dotação Atualizada",
            "valor": "R$ 450.000,00",
            "req": true
          },
          {
            "label": "Pré-Empenhado (Retido)",
            "valor": "R$ 38.500,00",
            "req": false
          },
          {
            "label": "Empenhado Efetivo (NE)",
            "valor": "R$ 295.000,00",
            "req": true
          },
          {
            "label": "Saldo Líquido Disponível",
            "valor": "R$ 116.500,00",
            "req": true
          }
        ],
        "botoes": [
          "Exportar Planilha (XLS)",
          "Imprimir Demonstrativo"
        ],
        "botaoDestaque": "Imprimir Demonstrativo",
        "anotacao": "Requisições de compra só avançam se o saldo líquido for superior ao valor do pedido."
      }
    ]
  },

  "TUT-ORC-02": {
    "codigo": "TUT-ORC-02",
    "tituloDoc": "Roteiro Operacional do Módulo de Orçamento",
    "subtituloDoc": "Descentralização e Remanejamento Orçamentário",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual do Módulo de Orçamento SIPAC – IFPA / IFAL",
    "nomeFluxo": "Remanejar Créditos Orçamentários",
    "descricao": "Orienta a DPO no remanejamento interno de recursos entre unidades e no recebimento de provisões descentralizadas (TED).",
    "acesso": "SIPAC → Módulos → Orçamento → Movimentação Orçamentária → Remanejamento",
    "passos": [
      {
        "instrucao": "Informe o processo autorizativo e selecione a célula orçamentária cedente:",
        "telaTitulo": "Identificação do Processo e Débito na Origem",
        "crumbs": "SIPAC > Módulos > Orçamento > Movimentação > Débito",
        "campos": [
          {
            "label": "Processo Autorizador",
            "valor": "23041.018920/2026-44",
            "req": true
          },
          {
            "label": "Unidade Cedente (Débito)",
            "valor": "11.01.01 - REITORIA - GABINETE",
            "req": true
          },
          {
            "label": "Elemento Cedido",
            "valor": "3.3.90.39 - OUTROS SERVIÇOS TERCEIROS PJ",
            "req": true
          },
          {
            "label": "Valor a Remanejar",
            "valor": "R$ 75.000,00",
            "req": true
          }
        ],
        "botoes": [
          "Avançar para Destino",
          "Cancelar"
        ],
        "botaoDestaque": "Avançar para Destino",
        "anotacao": "O sistema valida se a origem tem saldo suficiente antes de permitir o remanejamento."
      },
      {
        "instrucao": "Indique a unidade favorecida e emita a Nota de Movimentação Orçamentária:",
        "telaTitulo": "Crédito no Destino e Emissão da NMO",
        "crumbs": "SIPAC > Módulos > Orçamento > Movimentação > Crédito",
        "campos": [
          {
            "label": "Unidade Favorecida",
            "valor": "11.01.27 - CAMPUS VIÇOSA",
            "req": true
          },
          {
            "label": "Elemento de Destino",
            "valor": "3.3.90.30 - MATERIAL DE CONSUMO",
            "req": true
          },
          {
            "label": "Justificativa da NMO",
            "valor": "Aporte para insumos do refeitório estudantil.",
            "req": true
          }
        ],
        "botoes": [
          "Confirmar Remanejamento",
          "Voltar"
        ],
        "botaoDestaque": "Confirmar Remanejamento",
        "anotacao": "A emissão da NMO atualiza imediatamente a dotação e libera o crédito no campus receptor."
      }
    ]
  },

  "TUT-LIQ-01": {
    "codigo": "TUT-LIQ-01",
    "tituloDoc": "Roteiro Operacional de Liquidação de Despesas",
    "subtituloDoc": "Atesto de Nota Fiscal / Fatura de Serviço",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Liquidação de Despesas SIPAC – UFAL / IFAL",
    "nomeFluxo": "Cadastrar e Atestar Nota Fiscal",
    "descricao": "Procedimento obrigatório do fiscal de contrato para certificar a conformidade dos serviços ou mercadorias entregues para fins de liquidação.",
    "acesso": "SIPAC → Módulos → Liquidação de Despesas → Nota Fiscal → Cadastrar",
    "passos": [
      {
        "instrucao": "Informe os dados do documento fiscal e vincule ao contrato e empenho:",
        "telaTitulo": "Cadastro de Nota Fiscal e Vinculação ao Empenho",
        "crumbs": "SIPAC > Módulos > Liquidação de Despesas > Nota Fiscal > Cadastrar",
        "campos": [
          {
            "label": "Tipo de Documento Fiscal",
            "valor": "NOTA FISCAL ELETRÔNICA (NF-e)",
            "req": true
          },
          {
            "label": "Chave da NF-e (44 Dígitos)",
            "valor": "27261112345678000190550010000894121827461942",
            "req": true
          },
          {
            "label": "Contrato Vinculado",
            "valor": "CONTRATO Nº 08/2025 - SERVIÇOS DE LIMPEZA",
            "req": true
          },
          {
            "label": "Nota de Empenho (NE)",
            "valor": "2026NE000214 (Saldo Atual: R$ 42.000,00)",
            "req": true
          },
          {
            "label": "Valor Bruto da Nota",
            "valor": "R$ 18.450,00",
            "req": true
          }
        ],
        "botoes": [
          "Continuar para Atesto",
          "Cancelar"
        ],
        "botaoDestaque": "Continuar para Atesto",
        "anotacao": "O valor da nota deve estar contido no saldo disponível da Nota de Empenho vinculada."
      },
      {
        "instrucao": "Emita o parecer de conformidade técnica e registre o atesto formal:",
        "telaTitulo": "Parecer de Conformidade e Atesto do Fiscal",
        "crumbs": "SIPAC > Módulos > Liquidação de Despesas > Nota Fiscal > Atestar",
        "campos": [
          {
            "label": "Tipo de Atesto",
            "valor": "RECEBIMENTO DEFINITIVO (SERVIÇOS CONFORMES / APROVADOS)",
            "req": true
          },
          {
            "label": "Mês de Referência",
            "valor": "Outubro / 2026",
            "req": true
          },
          {
            "label": "Parecer do Fiscal",
            "valor": "Serviços prestados a contento conforme medição nº 10/2026. Atesto para liquidação.",
            "req": true
          }
        ],
        "botoes": [
          "Gravar e Assinar Atesto",
          "Voltar"
        ],
        "botaoDestaque": "Gravar e Assinar Atesto",
        "anotacao": "Ao atestar, a fatura é liberada e encaminhada ao setor financeiro para liquidação contábil."
      }
    ]
  },

  "TUT-LIQ-02": {
    "codigo": "TUT-LIQ-02",
    "tituloDoc": "Roteiro Operacional de Liquidação de Despesas",
    "subtituloDoc": "Liquidação de Despesa e Envio para Pagamento",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Liquidação de Despesas SIPAC – UFAL / IFAL",
    "nomeFluxo": "Liquidar Despesa e Enviar para Pagamento",
    "descricao": "Orienta o setor de contabilidade na apuração de retenções tributárias na fonte, verificação de certidões e geração da Nota de Liquidação (NL).",
    "acesso": "SIPAC → Módulos → Liquidação de Despesas → Liquidar / Enviar para Pagamento",
    "passos": [
      {
        "instrucao": "Confira as certidões do SICAF e calcule as retenções tributárias cabíveis:",
        "telaTitulo": "Conferência Documental e Apuração de Tributos",
        "crumbs": "SIPAC > Módulos > Liquidação de Despesas > Liquidar",
        "campos": [
          {
            "label": "Nota Fiscal Selecionada",
            "valor": "NF 000.089.412 • LIMPEZA TOTAL LTDA (R$ 18.450,00)",
            "req": true
          },
          {
            "label": "Regularidade SICAF",
            "valor": "REGULAR (RECEITA FEDERAL, FGTS E CNDT ATIVAS)",
            "req": true
          },
          {
            "label": "Retenções Tributárias (DARF)",
            "valor": "- R$ 1.741,68 (IRRF + Contribuições)",
            "req": true
          },
          {
            "label": "Valor Líquido a Pagar",
            "valor": "R$ 16.708,32",
            "req": true
          }
        ],
        "botoes": [
          "Avançar para Contabilização",
          "Cancelar"
        ],
        "botaoDestaque": "Avançar para Contabilização",
        "anotacao": "Empresas optantes pelo Simples Nacional comprovadas são dispensadas de retenção federal."
      },
      {
        "instrucao": "Selecione o domicílio bancário do favorecido e gere a Nota de Liquidação:",
        "telaTitulo": "Geração da Nota de Liquidação (NL) para Ordem Bancária",
        "crumbs": "SIPAC > Módulos > Liquidação de Despesas > Confirmar NL",
        "campos": [
          {
            "label": "Conta Favorecida no SIAFI",
            "valor": "BANCO DO BRASIL • AG: 0058-2 • C/C: 19842-1",
            "req": true
          },
          {
            "label": "Número da NL Gerada",
            "valor": "2026NL000185",
            "req": true
          },
          {
            "label": "Parecer do Contador",
            "valor": "LIQUIDAÇÃO CONFERIDA E APROVADA PARA PAGAMENTO",
            "req": true
          }
        ],
        "botoes": [
          "Confirmar Liquidação",
          "Voltar"
        ],
        "botaoDestaque": "Confirmar Liquidação",
        "anotacao": "Ao concluir, o processo é instruído para assinatura da Ordem Bancária pelo Ordenador."
      }
    ]
  },

  "TUT-CMP-01": {
    "codigo": "TUT-CMP-01",
    "tituloDoc": "Roteiro Operacional de Compras de Materiais",
    "subtituloDoc": "Cadastro de Requisição de Compra e DFD",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Compras e Licitações – Lei 14.133/2021 – IFAL",
    "nomeFluxo": "Cadastrar Requisição de Compra (DFD)",
    "descricao": "Formalização de Documento de Formalização de Demanda (DFD) e requisição de compra com itens padronizados do catálogo para o Plano de Contratações Anual.",
    "acesso": "SIPAC → Portal Administrativo → Requisições → Compra → Cadastrar Requisição",
    "passos": [
      {
        "instrucao": "Informe a unidade demandante, o tipo de compra e a justificativa da necessidade pública:",
        "telaTitulo": "Formalização da Demanda de Compra (DFD)",
        "crumbs": "SIPAC > Portal Administrativo > Requisições > Compra > Cadastrar",
        "campos": [
          {
            "label": "Unidade Requisitante",
            "valor": "11.01.25 - CAMPUS MURICI (DIRETORIA GERAL)",
            "req": true
          },
          {
            "label": "Tipo de Demanda",
            "valor": "INCLUSÃO NO PLANO ANUAL DE CONTRATAÇÕES (PCA) / SRP",
            "req": true
          },
          {
            "label": "Justificativa da Contratação",
            "valor": "Aquisição de condicionadores split 18.000 BTUs para equipar salas do Bloco B.",
            "req": true
          }
        ],
        "botoes": [
          "Continuar para Itens",
          "Cancelar"
        ],
        "botaoDestaque": "Continuar para Itens",
        "anotacao": "O DFD bem estruturado integra o plano de contratações centralizado da PROAD."
      },
      {
        "instrucao": "Selecione o item do catálogo institucional e informe a quantidade pretendida:",
        "telaTitulo": "Itens do Catálogo e Quantitativos Estimados",
        "crumbs": "SIPAC > Portal Administrativo > Requisições > Compra > Itens",
        "campos": [
          {
            "label": "Material CATMAT",
            "valor": "481920 - CONDICIONADOR DE AR SPLIT INVERTER 18000 BTUS",
            "req": true
          },
          {
            "label": "Quantidade para o Campus",
            "valor": "12 Unidades",
            "req": true
          },
          {
            "label": "Preço Unitário Estimado",
            "valor": "R$ 3.850,00",
            "req": true
          },
          {
            "label": "Valor Total Estimado",
            "valor": "R$ 46.200,00",
            "req": true
          }
        ],
        "botoes": [
          "Enviar para Autorização",
          "Voltar"
        ],
        "botaoDestaque": "Enviar para Autorização",
        "anotacao": "Ao enviar, a chefia imediata recebe notificação para autorizar no Portal Administrativo."
      }
    ]
  },

  "TUT-CMP-02": {
    "codigo": "TUT-CMP-02",
    "tituloDoc": "Roteiro Operacional de Compras de Materiais",
    "subtituloDoc": "Consolidação do Plano de Compras e Agrupamento",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Compras e Licitações – Lei 14.133/2021 – IFAL",
    "nomeFluxo": "Consolidar Requisições de Compras",
    "descricao": "Agrupamento de requisições de compras de todos os campi em lotes homogêneos para ganho de escala e instrução do processo licitatório.",
    "acesso": "SIPAC → Módulos → Compras → Plano de Compras → Consolidar Requisições",
    "passos": [
      {
        "instrucao": "Filtre por linha de fornecimento e selecione as requisições autorizadas:",
        "telaTitulo": "Agrupamento de Demandas dos Campi por Escala",
        "crumbs": "SIPAC > Módulos > Compras > Plano de Compras > Consolidar",
        "campos": [
          {
            "label": "Grupo de Material",
            "valor": "52.34 - APARELHOS E EQUIPAMENTOS DE CLIMATIZAÇÃO",
            "req": true
          },
          {
            "label": "Requisições Selecionadas",
            "valor": "7 Requisições Autorizadas (Maceió, Arapiraca, Murici, etc.)",
            "req": true
          },
          {
            "label": "Quantidade Global Consolidada",
            "valor": "140 Unidades (Rateio automático por campus)",
            "req": true
          },
          {
            "label": "Orçamento Global Estimado",
            "valor": "R$ 485.000,00",
            "req": true
          }
        ],
        "botoes": [
          "Avançar para Envio",
          "Cancelar"
        ],
        "botaoDestaque": "Avançar para Envio",
        "anotacao": "O agrupamento previne o fracionamento indevido de despesa proibido por lei."
      },
      {
        "instrucao": "Defina a modalidade licitatória e gere o processo de compra consolidado:",
        "telaTitulo": "Geração do Processo de Compra Consolidado",
        "crumbs": "SIPAC > Módulos > Compras > Plano de Compras > Finalizar",
        "campos": [
          {
            "label": "Modalidade Recomendada",
            "valor": "PREGÃO ELETRÔNICO (SISTEMA DE REGISTRO DE PREÇOS)",
            "req": true
          },
          {
            "label": "Processo de Compra Gerado",
            "valor": "PROC-CMP-2026/00028",
            "req": true
          },
          {
            "label": "Despacho para Licitação",
            "valor": "Demanda consolidada com TR unificado. Encaminho para edital.",
            "req": true
          }
        ],
        "botoes": [
          "Finalizar Consolidação",
          "Voltar"
        ],
        "botaoDestaque": "Finalizar Consolidação",
        "anotacao": "Os itens são bloqueados e transferidos para instrução do edital de licitação."
      }
    ]
  },

  "TUT-LIC-01": {
    "codigo": "TUT-LIC-01",
    "tituloDoc": "Roteiro Operacional do Módulo de Licitação",
    "subtituloDoc": "Formalização de Processo Licitatório e Edital",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Licitações e Contratos – Lei 14.133/2021 – IFAL",
    "nomeFluxo": "Cadastrar Processo Licitatório e Edital",
    "descricao": "Instrução de edital de licitação a partir da demanda consolidada, definição de modalidade, lotes e publicação oficial no PNCP.",
    "acesso": "SIPAC → Módulos → Licitação → Processos Licitatórios → Cadastrar",
    "passos": [
      {
        "instrucao": "Importe o processo de compra e configure as regras de disputa do edital:",
        "telaTitulo": "Configuração da Modalidade e Critério de Julgamento",
        "crumbs": "SIPAC > Módulos > Licitação > Processos Licitatórios > Cadastrar",
        "campos": [
          {
            "label": "Processo de Compra Vinculado",
            "valor": "PROC-CMP-2026/00028 • CLIMATIZAÇÃO",
            "req": true
          },
          {
            "label": "Modalidade da Licitação",
            "valor": "PREGÃO ELETRÔNICO (LEI 14.133/2021)",
            "req": true
          },
          {
            "label": "Critério de Julgamento",
            "valor": "MENOR PREÇO POR ITEM",
            "req": true
          },
          {
            "label": "Número do Edital / UASG",
            "valor": "PREGÃO ELETRÔNICO Nº 90014/2026 (UASG 158148 - IFAL)",
            "req": true
          }
        ],
        "botoes": [
          "Continuar para Cronograma",
          "Cancelar"
        ],
        "botaoDestaque": "Continuar para Cronograma",
        "anotacao": "Itens com valor até R$ 80.000,00 possuem cota de participação exclusiva para ME/EPP."
      },
      {
        "instrucao": "Registre a data da sessão de lances e anexe os pareceres jurídicos:",
        "telaTitulo": "Cronograma, Parecer da AGU e Publicação Oficial",
        "crumbs": "SIPAC > Módulos > Licitação > Processos Licitatórios > Publicar",
        "campos": [
          {
            "label": "Data da Sessão Pública",
            "valor": "25/11/2026 às 09:00h",
            "req": true
          },
          {
            "label": "Pregoeiro Designado",
            "valor": "CARLOS EDUARDO SILVA (PORTARIA Nº 102/2026-GR)",
            "req": true
          },
          {
            "label": "Parecer Jurídico da AGU",
            "valor": "PARECER Nº 00481/2026/PF-IFAL/PGF/AGU - APROVADO",
            "req": true
          }
        ],
        "botoes": [
          "Formalizar e Publicar Licitação",
          "Voltar"
        ],
        "botaoDestaque": "Formalizar e Publicar Licitação",
        "anotacao": "Ao formalizar, os dados são sincronizados com o Compras.gov.br e o PNCP."
      }
    ]
  },

  "TUT-LIC-02": {
    "codigo": "TUT-LIC-02",
    "tituloDoc": "Roteiro Operacional do Módulo de Licitação",
    "subtituloDoc": "Cadastro e Julgamento de Propostas",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Licitações e Contratos – Lei 14.133/2021 – IFAL",
    "nomeFluxo": "Julgar Propostas e Homologar Licitação",
    "descricao": "Registro das propostas finais vencedoras do pregão, adjudicação do objeto pelo pregoeiro e homologação pela autoridade superior.",
    "acesso": "SIPAC → Módulos → Licitação → Julgamento de Propostas → Julgar",
    "passos": [
      {
        "instrucao": "Registre a empresa vencedora, marca homologada e o valor final arrematado:",
        "telaTitulo": "Lançamento da Proposta Comercial Vencedora",
        "crumbs": "SIPAC > Módulos > Licitação > Julgamento de Propostas > Julgar",
        "campos": [
          {
            "label": "Licitação Selecionada",
            "valor": "PREGÃO ELETRÔNICO Nº 90014/2026 • AR-CONDICIONADO",
            "req": true
          },
          {
            "label": "Fornecedor Vencedor",
            "valor": "12.345.678/0001-90 — ALAGOAS CLIMATIZAÇÃO LTDA",
            "req": true
          },
          {
            "label": "Marca e Modelo Aceito",
            "valor": "SPLIT INVERTER ELGIN ECO PLUS II 18000 BTUS",
            "req": true
          },
          {
            "label": "Preço Unitário Homologado",
            "valor": "R$ 3.250,00 (Economia de 15,58%)",
            "req": true
          }
        ],
        "botoes": [
          "Adjudicar Item",
          "Cancelar"
        ],
        "botaoDestaque": "Adjudicar Item",
        "anotacao": "A regularidade no SICAF e atestados técnicos são conferidos obrigatoriamente."
      },
      {
        "instrucao": "Anexe a ata da sessão pública e envie para homologação do Reitor:",
        "telaTitulo": "Ata da Sessão e Homologação do Resultado",
        "crumbs": "SIPAC > Módulos > Licitação > Processos Licitatórios > Homologar",
        "campos": [
          {
            "label": "Valor Total Adjudicado",
            "valor": "R$ 455.000,00 (Economia de R$ 30.000,00)",
            "req": true
          },
          {
            "label": "Relatório do Pregoeiro",
            "valor": "Certame adjudicado sem recursos pendentes. Encaminho para homologação.",
            "req": true
          },
          {
            "label": "Decisão da Autoridade",
            "valor": "HOMOLOGAR RESULTADO DO CERTAME",
            "req": true
          }
        ],
        "botoes": [
          "Confirmar Homologação",
          "Voltar"
        ],
        "botaoDestaque": "Confirmar Homologação",
        "anotacao": "A homologação encerra o pregão e autoriza a assinatura da Ata de Registro de Preços ou Contrato."
      }
    ]
  },

  "TUT-ARP-01": {
    "codigo": "TUT-ARP-01",
    "tituloDoc": "Roteiro Operacional de Registro de Preços",
    "subtituloDoc": "Adesão a Ata de Registro de Preços (\"Carona\")",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Registro de Preços – Lei 14.133/2021 – IFAL",
    "nomeFluxo": "Cadastrar Solicitação de Adesão a Ata",
    "descricao": "Procedimento para adesão como órgão não participante a ata gerenciada por outro órgão federal, respeitando o limite legal de 50%.",
    "acesso": "SIPAC → Módulos → Registro de Preços → Adesão à Ata → Cadastrar Solicitação",
    "passos": [
      {
        "instrucao": "Identifique o órgão gerenciador da ata, o número e o período de vigência:",
        "telaTitulo": "Identificação da Ata de Registro de Preços Externa",
        "crumbs": "SIPAC > Módulos > Registro de Preços > Adesão à Ata > Cadastrar",
        "campos": [
          {
            "label": "Órgão Gerenciador",
            "valor": "UASG 153166 - UNIVERSIDADE FEDERAL DO RIO GRANDE DO NORTE (UFRN)",
            "req": true
          },
          {
            "label": "Número da Ata Externa",
            "valor": "ATA SRP Nº 42/2026 (PREGÃO Nº 90022/2026)",
            "req": true
          },
          {
            "label": "Vigência Final",
            "valor": "18/09/2027",
            "req": true
          },
          {
            "label": "Fornecedor Registrado",
            "valor": "00.123.456/0001-78 — SUPORTE BRASIL EQUIPAMENTOS LTDA",
            "req": true
          }
        ],
        "botoes": [
          "Continuar para Itens",
          "Cancelar"
        ],
        "botaoDestaque": "Continuar para Itens",
        "anotacao": "Adesões só podem ser realizadas durante o período de vigência formal da ata de origem."
      },
      {
        "instrucao": "Vincule o item ao catálogo do IFAL e lance a quantidade respeitando o teto de 50%:",
        "telaTitulo": "Quantitativos de Adesão e Limites Legais",
        "crumbs": "SIPAC > Módulos > Registro de Preços > Adesão à Ata > Itens",
        "campos": [
          {
            "label": "Material Catálogo IFAL",
            "valor": "512930 - NOBREAK SENOIDAL ONLINE 3KVA RACK",
            "req": true
          },
          {
            "label": "Preço Registrado na Ata",
            "valor": "R$ 2.450,00",
            "req": true
          },
          {
            "label": "Quantidade Total da Ata",
            "valor": "100 Unidades",
            "req": true
          },
          {
            "label": "Quantidade Solicitada IFAL",
            "valor": "30 Unidades (Dentro do limite legal de 50%)",
            "req": true
          }
        ],
        "botoes": [
          "Submeter para Autorização",
          "Voltar"
        ],
        "botaoDestaque": "Submeter para Autorização",
        "anotacao": "A autorização do Ordenador ativa a ata no SIPAC para emissão dos pedidos de empenho."
      }
    ]
  },

  "TUT-ARP-02": {
    "codigo": "TUT-ARP-02",
    "tituloDoc": "Roteiro Operacional de Registro de Preços",
    "subtituloDoc": "Controle de Saldos e Empenhos de Ata",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Registro de Preços – Lei 14.133/2021 – IFAL",
    "nomeFluxo": "Controlar Saldos e Gerar Pedidos de Fornecimento",
    "descricao": "Monitoramento de saldos das atas vigentes, controle de cotas distribuídas aos campi e emissão de autorizações de fornecimento para empenho.",
    "acesso": "SIPAC → Módulos → Registro de Preços > Gestão de Atas → Consultar Saldos",
    "passos": [
      {
        "instrucao": "Consulte o saldo do item na ata e confira as quantidades disponíveis:",
        "telaTitulo": "Extrato de Quantitativos e Saldos da Ata",
        "crumbs": "SIPAC > Módulos > Registro de Preços > Gestão de Atas > Consultar",
        "campos": [
          {
            "label": "Ata de Registro de Preços",
            "valor": "ATA SRP Nº 14/2026 - IFAL • CLIMATIZAÇÃO",
            "req": true
          },
          {
            "label": "Item Selecionado",
            "valor": "Item 01 - Split Inverter 18.000 BTUs (R$ 3.250,00)",
            "req": true
          },
          {
            "label": "Quantidade Registrada",
            "valor": "140 Unidades",
            "req": true
          },
          {
            "label": "Quantidade Consumida",
            "valor": "45 Unidades",
            "req": true
          },
          {
            "label": "Saldo Global Livre",
            "valor": "95 Unidades Livres",
            "req": true
          }
        ],
        "botoes": [
          "Gerar Pedido de Fornecimento",
          "Voltar"
        ],
        "botaoDestaque": "Gerar Pedido de Fornecimento",
        "anotacao": "O sistema impede pedidos que superem a capacidade registrada na ata."
      },
      {
        "instrucao": "Informe o campus solicitante e gere o pedido de fornecimento para o fornecedor:",
        "telaTitulo": "Geração da Autorização de Fornecimento e Empenho",
        "crumbs": "SIPAC > Módulos > Registro de Preços > Gestão de Atas > Pedido",
        "campos": [
          {
            "label": "Campus Solicitante",
            "valor": "11.01.25 - CAMPUS MURICI (COTA DISPONÍVEL: 12)",
            "req": true
          },
          {
            "label": "Quantidade Deste Pedido",
            "valor": "10 Unidades",
            "req": true
          },
          {
            "label": "Valor Total do Pedido",
            "valor": "R$ 32.500,00",
            "req": true
          },
          {
            "label": "Prazo de Entrega",
            "valor": "15 Dias Corridos (Conforme Edital)",
            "req": true
          }
        ],
        "botoes": [
          "Confirmar Pedido e Bloquear Saldo",
          "Voltar"
        ],
        "botaoDestaque": "Confirmar Pedido e Bloquear Saldo",
        "anotacao": "Ao confirmar, o saldo da ata é deduzido e o pedido segue para emissão da Nota de Empenho."
      }
    ]
  },

  "TUT-CON-01": {
    "codigo": "TUT-CON-01",
    "tituloDoc": "Roteiro Operacional do Módulo de Contratos",
    "subtituloDoc": "Cadastro de Contrato e Portaria de Fiscalização",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Gestão e Fiscalização de Contratos – IFAL",
    "nomeFluxo": "Cadastrar Contrato e Designar Fiscais",
    "descricao": "Cadastramento do contrato administrativo com cláusulas de vigência, valor, garantia e designação formal dos fiscais técnico e administrativo.",
    "acesso": "SIPAC → Módulos → Contratos → Contrato → Cadastrar Contrato",
    "passos": [
      {
        "instrucao": "Vincule o contrato à licitação homologada e registre vigência e garantia:",
        "telaTitulo": "Formalização do Contrato e Cláusulas Gerais",
        "crumbs": "SIPAC > Módulos > Contratos > Contrato > Cadastrar",
        "campos": [
          {
            "label": "Licitação de Origem",
            "valor": "PREGÃO ELETRÔNICO Nº 90014/2026 (IFAL)",
            "req": true
          },
          {
            "label": "Número do Contrato",
            "valor": "CONTRATO Nº 14/2026 — IFAL",
            "req": true
          },
          {
            "label": "Período de Vigência",
            "valor": "01/12/2026 até 01/12/2027 (12 Meses)",
            "req": true
          },
          {
            "label": "Valor Global Anual",
            "valor": "R$ 1.840.000,00",
            "req": true
          },
          {
            "label": "Garantia Contratual",
            "valor": "SEGURO-GARANTIA (5% - R$ 92.000,00)",
            "req": true
          }
        ],
        "botoes": [
          "Continuar para Fiscalização",
          "Cancelar"
        ],
        "botaoDestaque": "Continuar para Fiscalização",
        "anotacao": "A garantia contratual deve estar em conformidade com o percentual fixado no edital."
      },
      {
        "instrucao": "Cadastre a equipe de fiscalização e informe o número da portaria do Reitor:",
        "telaTitulo": "Designação da Equipe de Fiscalização Contratual",
        "crumbs": "SIPAC > Módulos > Contratos > Fiscalização > Designar",
        "campos": [
          {
            "label": "Gestor do Contrato",
            "valor": "RICARDO JOSÉ ALBUQUERQUE (SIAPE 1984210)",
            "req": true
          },
          {
            "label": "Fiscal Técnico Titular",
            "valor": "ANA PAULA BEZERRA (SIAPE 2049182)",
            "req": true
          },
          {
            "label": "Fiscal Administrativo",
            "valor": "LUCAS MARCOS DE LIMA (SIAPE 1827461)",
            "req": true
          },
          {
            "label": "Portaria de Designação",
            "valor": "PORTARIA Nº 412/2026 - GR/IFAL",
            "req": true
          }
        ],
        "botoes": [
          "Gravar e Ativar Contrato",
          "Voltar"
        ],
        "botaoDestaque": "Gravar e Ativar Contrato",
        "anotacao": "Sem o fiscal técnico cadastrado, o SIPAC bloqueia a emissão de atestos em Liquidação."
      }
    ]
  },

  "TUT-CON-02": {
    "codigo": "TUT-CON-02",
    "tituloDoc": "Roteiro Operacional do Módulo de Contratos",
    "subtituloDoc": "Registro de Termo Aditivo e Apostilamento",
    "versaoDoc": "Versão SIPAC IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Gestão e Fiscalização de Contratos – IFAL",
    "nomeFluxo": "Cadastrar Termo Aditivo ou Apostilamento",
    "descricao": "Procedimentos de alteração contratual para prorrogação de vigência, acréscimos/supressões de até 25% e reajustes de preços por índice ou CCT.",
    "acesso": "SIPAC → Módulos → Contratos → Aditivos / Apostilamento → Cadastrar",
    "passos": [
      {
        "instrucao": "Selecione o contrato e indique se a alteração é Termo Aditivo ou Apostilamento:",
        "telaTitulo": "Classificação da Alteração Contratual",
        "crumbs": "SIPAC > Módulos > Contratos > Aditivos > Cadastrar",
        "campos": [
          {
            "label": "Contrato Ativo",
            "valor": "CONTRATO Nº 14/2026 — VIGILÂNCIA",
            "req": true
          },
          {
            "label": "Tipo de Instrumento",
            "valor": "TERMO ADITIVO (PRORROGAÇÃO OU ACRÉSCIMO)",
            "req": true
          },
          {
            "label": "Objeto do Aditivo",
            "valor": "PRORROGAÇÃO DE VIGÊNCIA POR MAIS 12 MESES",
            "req": true
          }
        ],
        "botoes": [
          "Avançar para Detalhes",
          "Cancelar"
        ],
        "botaoDestaque": "Avançar para Detalhes",
        "anotacao": "Termos aditivos bilaterais exigem parecer prévio favorável da Procuradoria Jurídica."
      },
      {
        "instrucao": "Informe os novos prazos, valor atualizado e anexe o parecer da AGU:",
        "telaTitulo": "Prazos, Valores Atualizados e Parecer Jurídico",
        "crumbs": "SIPAC > Módulos > Contratos > Aditivos > Concluir",
        "campos": [
          {
            "label": "Número do Aditivo",
            "valor": "1º TERMO ADITIVO AO CONTRATO Nº 14/2026",
            "req": true
          },
          {
            "label": "Nova Vigência Final",
            "valor": "01/12/2028 (Prorrogação de 12 meses)",
            "req": true
          },
          {
            "label": "Parecer Jurídico da AGU",
            "valor": "PARECER Nº 00512/2026/PF-IFAL/PGF/AGU - APROVADO",
            "req": true
          },
          {
            "label": "Valor Atualizado do Contrato",
            "valor": "R$ 3.680.000,00 (Consolidado 24 meses)",
            "req": true
          }
        ],
        "botoes": [
          "Gravar e Publicar Termo Aditivo",
          "Voltar"
        ],
        "botaoDestaque": "Gravar e Publicar Termo Aditivo",
        "anotacao": "Ao concluir, o aditivo é publicado no PNCP e as faturas subsequentes são liberadas."
      }
    ]
  },

  "TUT-ADM-01": {
    "codigo": "TUT-ADM-01",
    "tituloDoc": "Roteiro Operacional do SIGAdmin",
    "subtituloDoc": "Adicionar e Remover Unidades Extras ao Usuário / Servidor",
    "versaoDoc": "Versão SIGAdmin IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia de Administração de Segurança e Permissões do SIGAdmin — IFAL",
    "nomeFluxo": "Adicionar e Remover Unidades Extras ao Usuário",
    "descricao": "Orienta os administradores do SIGAdmin na inclusão de servidores como pertencentes a unidades organizacionais adicionais, viabilizando atuação em múltiplos setores e campi no SIPAC.",
    "acesso": "SIGAdmin → Portal da Administração → Gestão de Unidades → Responsável por Unidade → Adicionar/Remover Unidade Extra",
    "passos": [
      {
        "instrucao": "Acesse a funcionalidade no menu de Gestão de Unidades e busque o servidor alvo:",
        "telaTitulo": "Localização de Usuário no SIGAdmin",
        "crumbs": "SIGAdmin > Gestão de Unidades > Responsável por Unidade > Adicionar/Remover Unidade Extra",
        "campos": [
          {
            "label": "Nome do Servidor",
            "valor": "EWERTON HALLAN DE LIMA SILVA",
            "req": false
          },
          {
            "label": "Login",
            "valor": "ehls",
            "req": false
          },
          {
            "label": "CPF",
            "valor": "***.***.***-**",
            "req": false
          }
        ],
        "botoes": [
          "Buscar Usuário",
          "Cancelar"
        ],
        "botaoDestaque": "Buscar Usuário",
        "anotacao": "O sistema permite localizar o servidor por qualquer um dos parâmetros de busca."
      },
      {
        "instrucao": "Selecione as unidades no campo autocompletar e adicione à lista do usuário:",
        "telaTitulo": "Portal da Administração > Adicionar/Remover Unidades Extras ao Usuário",
        "crumbs": "Portal da Administração > Adicionar/Remover Unidades Extras ao Usuário",
        "campos": [
          {
            "label": "Usuário Selecionado",
            "valor": "EWERTON HALLAN DE LIMA SILVA - COORD DE DESENV DE SISTEMAS DE INF/PRDI (11.01.06.04.03)",
            "req": false
          },
          {
            "label": "Unidade: *",
            "valor": "COORDENACAO DE SUPRIMENTOS/CPIR (11.07.03.03)",
            "req": true
          }
        ],
        "botoes": [
          "Adicionar",
          "Confirmar",
          "Cancelar"
        ],
        "botaoDestaque": "Confirmar",
        "anotacao": "Clique em 'Adicionar' para incluir a unidade na lista. Para desvincular, use o ícone de lixeira 🗑️ ao lado de cada unidade associada."
      },
      {
        "instrucao": "Confirme a operação para consolidar a permissão nas bases de dados integradas:",
        "telaTitulo": "Efetivação de Unidades Extras",
        "crumbs": "Portal da Administração > Confirmação de Sucesso",
        "campos": [
          {
            "label": "Mensagem",
            "valor": "Operação realizada com sucesso! Unidades extras associadas ao usuário.",
            "req": false
          },
          {
            "label": "Total de Unidades Extras",
            "valor": "4 Unidades Ativas Associadas",
            "req": false
          }
        ],
        "botoes": [
          "Concluir"
        ],
        "botaoDestaque": "Concluir",
        "anotacao": "O servidor deve fazer novo login nos módulos do SIPAC para visualizar a unidade extra nas opções de seleção de setor."
      }
    ]
  },

  "TUT-ADM-02": {
    "codigo": "TUT-ADM-02",
    "tituloDoc": "Roteiro Operacional do SIGAdmin",
    "subtituloDoc": "Designação e Cadastro de Responsável por Unidade (Chefia e Direção)",
    "versaoDoc": "Versão SIGAdmin IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia Oficial de Administração de Unidades e Estrutura Organizacional — IFAL",
    "nomeFluxo": "Cadastrar Responsável por Unidade Administrativa/Acadêmica",
    "descricao": "Orienta os administradores do SIGAdmin na busca de unidades e inclusão de servidores como chefes titulares (C) ou vices/substitutos (V), garantindo prerrogativas de despacho e aprovação nos sistemas integrados.",
    "acesso": "SIGAdmin → Portal da Administração → Gestão de Unidades → Responsável por Unidade → Listar/Alterar",
    "passos": [
      {
        "instrucao": "Consulte a unidade organizacional pelo nome, sigla ou código estruturado:",
        "telaTitulo": "Portal da Administração > Listar/Alterar de Unidades",
        "crumbs": "SIGAdmin > Gestão de Unidades > Responsável por Unidade > Listar/Alterar",
        "campos": [
          {
            "label": "Critério de Busca",
            "valor": "Nome da Unidade",
            "req": true
          },
          {
            "label": "Termo de Busca",
            "valor": "CIMT",
            "req": true
          },
          {
            "label": "Unidade Encontrada",
            "valor": "11010506 - COORDENAÇÃO DE INFRAESTRUTURA, MANUTENÇÃO E TRANSPORTES/PROAD",
            "req": false
          }
        ],
        "botoes": [
          "Buscar",
          "Cadastrar Responsáveis (👥)"
        ],
        "botaoDestaque": "Cadastrar Responsáveis (👥)",
        "anotacao": "Clique no ícone de pessoas 👥 na linha da unidade para abrir o gerenciador de responsáveis."
      },
      {
        "instrucao": "Informe os dados do servidor, período de mandato e nível de responsabilidade:",
        "telaTitulo": "Cadastrar/Remover Responsável por Unidade",
        "crumbs": "Portal da Administração > Cadastrar/Remover Responsável por Unidade",
        "campos": [
          {
            "label": "Servidor *",
            "valor": "SERGIO CIRIACO DE FREITAS",
            "req": true
          },
          {
            "label": "Período Inicial do Mandato *",
            "valor": "14/10/2024",
            "req": true
          },
          {
            "label": "Nível de Responsabilidade *",
            "valor": "Chefe/Diretor (C)",
            "req": true
          },
          {
            "label": "Adicionar Unidade Operação?",
            "valor": "Sim",
            "req": true
          },
          {
            "label": "Observação",
            "valor": "Portaria de Nomeação - Habilitação para despachos em processos",
            "req": false
          }
        ],
        "botoes": [
          "Adicionar",
          "Cancelar"
        ],
        "botaoDestaque": "Adicionar",
        "anotacao": "O servidor será inserido no histórico de mandatos. Use o ícone vermelho 🔴 para finalizar mandatos anteriores."
      },
      {
        "instrucao": "Valide a inclusão na tabela de responsáveis e conclua a operação:",
        "telaTitulo": "Efetivação de Responsabilidade",
        "crumbs": "Portal da Administração > Confirmação de Cadastro",
        "campos": [
          {
            "label": "Mensagem",
            "valor": "Responsável adicionado com êxito à unidade!",
            "req": false
          },
          {
            "label": "Situação",
            "valor": "Ativo como Chefe Titular",
            "req": false
          }
        ],
        "botoes": [
          "Concluir"
        ],
        "botaoDestaque": "Concluir",
        "anotacao": "A chefia fica imediatamente ativa nos módulos do SIPAC e SIGRH após o próximo login do servidor."
      }
    ]
  },

  "TUT-PRF-01": {
    "codigo": "TUT-PRF-01",
    "tituloDoc": "Roteiro Operacional do SIGAdmin",
    "subtituloDoc": "Concessão e Gestão de Permissões e Papéis de Acesso a Usuários",
    "versaoDoc": "Versão SIGAdmin IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia Oficial de Segurança da Informação e Perfis de Acesso do SIGAdmin — IFAL",
    "nomeFluxo": "Consultar Usuário e Atribuir Permissões / Papéis",
    "descricao": "Orienta os administradores do SIGAdmin na localização de contas de usuários e atribuição ou revogação de papéis operacionais nos módulos do SIPAC, SIGRH e SIGAA.",
    "acesso": "SIGAdmin → Portal da Administração → Usuários → Consultar Usuário → Adicionar Permissões ao Usuário",
    "passos": [
      {
        "instrucao": "Localize o usuário informando o nome civil/social ou login institucional:",
        "telaTitulo": "Portal da Administração > Consultar Usuários",
        "crumbs": "SIGAdmin > Usuários > Consultar Usuário",
        "campos": [
          {
            "label": "Nome do Servidor",
            "valor": "SUELTON ESDERLON SILVA DE CARVALHO",
            "req": true
          },
          {
            "label": "Login",
            "valor": "suelton.carvalho",
            "req": false
          },
          {
            "label": "Unidade",
            "valor": "COORDENACAO DE SUPRIMENTOS/CPIR",
            "req": false
          }
        ],
        "botoes": [
          "Buscar",
          "Permissões (🔑)"
        ],
        "botaoDestaque": "Permissões (🔑)",
        "anotacao": "Clique no ícone de chave 🔑 na linha do servidor para acessar o formulário de atribuição de papéis."
      },
      {
        "instrucao": "Informe o motivo e selecione o sistema, subsistema e papel que deve ser concedido:",
        "telaTitulo": "Adicionar Permissões ao Usuário",
        "crumbs": "Portal da Administração > Adicionar Permissões ao Usuário",
        "campos": [
          {
            "label": "Motivo *",
            "valor": "Tarefa Trello: Acesso aos módulos Almoxarifado, Catálogo e Patrimônio",
            "req": true
          },
          {
            "label": "Sistema *",
            "valor": "SIPAC",
            "req": true
          },
          {
            "label": "SubSistema *",
            "valor": "Almoxarifado / Catálogo / Patrimônio",
            "req": true
          },
          {
            "label": "Papel *",
            "valor": "GESTOR DE ALMOXARIFADO",
            "req": true
          }
        ],
        "botoes": [
          "Atribuir Papéis",
          "Cancelar"
        ],
        "botaoDestaque": "Atribuir Papéis",
        "anotacao": "Clique em 'Atribuir Papéis' para gravar. Para excluir permissões obsoletas, use a lixeira 🗑️ na lista inferior."
      },
      {
        "instrucao": "Valide as atribuições na lista de papéis e oriente o servidor a renovar sua sessão:",
        "telaTitulo": "Efetivação de Permissões",
        "crumbs": "Portal da Administração > Confirmação de Acesso",
        "campos": [
          {
            "label": "Mensagem",
            "valor": "Papéis adicionados com êxito à conta do usuário!",
            "req": false
          },
          {
            "label": "Status",
            "valor": "Autorizada no SIPAC",
            "req": false
          }
        ],
        "botoes": [
          "Concluir"
        ],
        "botaoDestaque": "Concluir",
        "anotacao": "O usuário deve realizar logout e novo login para carregar os menus liberados na interface do SIPAC."
      }
    ]
  },

  "TUT-PRF-02": {
    "codigo": "TUT-PRF-02",
    "tituloDoc": "Roteiro Operacional do SIGAdmin",
    "subtituloDoc": "Permissão de Acesso aos Sistemas (Concessão e Bloqueio Global / GRANT & REVOKE)",
    "versaoDoc": "Versão SIGAdmin IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia Oficial de Suporte Técnico e Controle de Acesso aos Sistemas do IFAL — DTI",
    "nomeFluxo": "Gerenciar Permissão de Acesso aos Sistemas (GRANT & REVOKE)",
    "descricao": "Orienta o Suporte Técnico da DTI na concessão (GRANT) ou revogação/bloqueio (REVOKE) de acesso de usuários aos sistemas integrados (SIPAC, SIGRH, SIGAA ou TODOS).",
    "acesso": "SIGAdmin → Portal da Administração → Suporte Técnico → Usuários → Permissão de Acesso ao Sistema",
    "passos": [
      {
        "instrucao": "Localize o servidor na tela de busca de permissão de acesso aos sistemas:",
        "telaTitulo": "Portal da Administração > Permissão de Acesso dos Usuários aos Sistemas",
        "crumbs": "SIGAdmin > Suporte Técnico > Usuários > Permissão de Acesso ao Sistema",
        "campos": [
          {
            "label": "Nome",
            "valor": "suelton",
            "req": true
          },
          {
            "label": "Usuário Selecionado",
            "valor": "SUELTON ESDERLON SILVA DE CARVALHO (PIR-CSUP)",
            "req": false
          }
        ],
        "botoes": [
          "Buscar",
          "Selecionar (🟢)"
        ],
        "botaoDestaque": "Selecionar (🟢)",
        "anotacao": "Clique no ícone de seta verde 🟢 na linha do servidor para acessar o formulário de permissão."
      },
      {
        "instrucao": "Defina o sistema institucional e a diretiva de acesso (GRANT ou REVOKE):",
        "telaTitulo": "Cadastro de Permissões aos Sistemas",
        "crumbs": "Portal da Administração > Cadastro de Permissões",
        "campos": [
          {
            "label": "Sistema *",
            "valor": "TODOS (ou SIPAC, SIGRH, SIGAA)",
            "req": true
          },
          {
            "label": "Permissão *",
            "valor": "GRANT (Permitir) ou REVOKE (Bloquear)",
            "req": true
          }
        ],
        "botoes": [
          "Cadastrar",
          "Cancelar"
        ],
        "botaoDestaque": "Cadastrar",
        "anotacao": "A diretiva de sistema tem prevalência sobre papéis funcionais. O REVOKE impede o login mesmo com papéis ativos."
      },
      {
        "instrucao": "Confira a gravação e conclua o atendimento de suporte técnico:",
        "telaTitulo": "Efetivação de Permissão Global",
        "crumbs": "Portal da Administração > Confirmação de Cadastro",
        "campos": [
          {
            "label": "Mensagem",
            "valor": "Permissão aos sistemas cadastrada com sucesso!",
            "req": false
          },
          {
            "label": "Resultado",
            "valor": "Autenticação liberada com sucesso",
            "req": false
          }
        ],
        "botoes": [
          "Concluir"
        ],
        "botaoDestaque": "Concluir",
        "anotacao": "O usuário já pode realizar login no sistema liberado."
      }
    ]
  },

  "TUT-ENS-01": {
    "codigo": "TUT-ENS-01",
    "tituloDoc": "Roteiro Operacional do SUAP",
    "subtituloDoc": "Diário Eletrônico: Registro de Aulas, Frequência e Lançamento de Notas",
    "versaoDoc": "Versão SUAP IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia do Docente — SUAP Ensino IFAL",
    "nomeFluxo": "Operação de Diários Eletrônicos no SUAP",
    "descricao": "Orienta os professores do IFAL no acesso às suas turmas, registro diário de aulas ministradas, controle de frequência e lançamento de notas e médias no SUAP.",
    "acesso": "SUAP → Ensino → Turmas e Diários → Meus Diários",
    "passos": [
      {
        "instrucao": "Acesse a listagem de diários do período letivo e selecione a turma lecionada:",
        "telaTitulo": "SUAP > Ensino > Meus Diários",
        "crumbs": "SUAP > Ensino > Turmas e Diários > Meus Diários",
        "campos": [
          {
            "label": "Período Letivo",
            "valor": "2026.1",
            "req": true
          },
          {
            "label": "Componente",
            "valor": "INF.012 - ALGORITMOS E PROGRAMAÇÃO",
            "req": true
          }
        ],
        "botoes": [
          "Acessar Diário"
        ],
        "botaoDestaque": "Acessar Diário",
        "anotacao": "Caso a turma não conste na lista, contate a coordenação pedagógica."
      },
      {
        "instrucao": "Cadastre a aula ministrada e registre as faltas dos estudantes ausentes:",
        "telaTitulo": "SUAP > Registrar Aulas e Frequências",
        "crumbs": "SUAP > Ensino > Diários > Aulas",
        "campos": [
          {
            "label": "Data",
            "valor": "10/11/2026",
            "req": true
          },
          {
            "label": "Horas-Aula",
            "valor": "2 aulas",
            "req": true
          },
          {
            "label": "Conteúdo",
            "valor": "Estruturas de repetição condicionais",
            "req": true
          }
        ],
        "botoes": [
          "Salvar Frequências"
        ],
        "botaoDestaque": "Salvar Frequências",
        "anotacao": "O sistema mantém o cômputo contínuo de assiduidade do estudante."
      },
      {
        "instrucao": "Cadastre as avaliações, lance as notas parciais e finalize a etapa pedagógica:",
        "telaTitulo": "SUAP > Diários > Avaliações e Notas",
        "crumbs": "SUAP > Ensino > Diários > Notas",
        "campos": [
          {
            "label": "Avaliação",
            "valor": "AV1 - Prova Prática",
            "req": true
          },
          {
            "label": "Situação",
            "valor": "Notas Consolidadas",
            "req": false
          }
        ],
        "botoes": [
          "Salvar Notas",
          "Finalizar Diário"
        ],
        "botaoDestaque": "Salvar Notas",
        "anotacao": "A finalização do diário consolida o resultado final para o histórico escolar."
      }
    ]
  },

  "TUT-DOC-01": {
    "codigo": "TUT-DOC-01",
    "tituloDoc": "Roteiro Operacional do SUAP",
    "subtituloDoc": "Processos Eletrônicos: Abertura, Adição de Documentos e Tramitação",
    "versaoDoc": "Versão SUAP IFAL • Atualizado 10/11/2026",
    "documentoBase": "Manual de Processos e Documentos Digitais — SUAP IFAL",
    "nomeFluxo": "Autuar e Tramitar Processo Eletrônico no SUAP",
    "descricao": "Orienta os servidores do IFAL na consulta e abertura de processos digitais pelo caminho real do menu (Documentos Eletrônicos → Processos Eletrônicos → Processos), adição e assinatura de peças eletrônicas e encaminhamento aos setores de destino.",
    "acesso": "SUAP → Documentos Eletrônicos → Processos Eletrônicos → Processos",
    "passos": [
      {
        "instrucao": "No menu lateral do SUAP, acesse <strong>Documentos Eletrônicos → Processos Eletrônicos → Processos</strong>, clique em <strong>Adicionar Processo Eletrônico</strong> e preencha os dados de autuação:",
        "telaTitulo": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos",
        "crumbs": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos > Adicionar",
        "campos": [
          {
            "label": "Interessado(s)",
            "valor": "SERVIDOR OU ALUNO REQUISITANTE",
            "req": true
          },
          {
            "label": "Tipo de Processo",
            "valor": "Pessoal: Progressão Funcional por Capacitação",
            "req": true
          },
          {
            "label": "Assunto",
            "valor": "Requerimento de concessão de progressão por capacitação",
            "req": true
          },
          {
            "label": "Nível de Acesso",
            "valor": "Público",
            "req": true
          },
          {
            "label": "Setor de Criação",
            "valor": "REITORIA / IFAL",
            "req": true
          }
        ],
        "botoes": [
          "Salvar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar",
        "anotacao": "O Número Único de Protocolo (NUP) é atribuído automaticamente pelo protocolo do SUAP ao salvar."
      },
      {
        "instrucao": "Na tela do processo autuado, adicione documentos internos redigidos no SUAP ou faça upload de PDFs externos e realize a assinatura eletrônica:",
        "telaTitulo": "SUAP > Processo Eletrônico > Documentos do Processo",
        "crumbs": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos > Visualizar",
        "campos": [
          {
            "label": "Documento Incluído",
            "valor": "Requerimento Inicial (Documento Interno SUAP)",
            "req": true
          },
          {
            "label": "Status de Assinatura",
            "valor": "Assinado Eletronicamente com Senha Institucional",
            "req": true
          }
        ],
        "botoes": [
          "Adicionar Documento Interno",
          "Adicionar Documento Externo",
          "Assinar Documento"
        ],
        "botaoDestaque": "Assinar Documento",
        "anotacao": "Documentos assinados tornam-se inalteráveis na cadeia de custódia e habilitam o processo para tramitação."
      },
      {
        "instrucao": "Clique em <strong>Encaminhar</strong>, selecione a unidade organizacional de destino, insira o despacho e confirme o trâmite:",
        "telaTitulo": "SUAP > Processos Eletrônicos > Encaminhar Processo",
        "crumbs": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos > Encaminhar",
        "campos": [
          {
            "label": "Unidade / Setor de Destino",
            "valor": "DGP - DIRETORIA DE GESTÃO DE PESSOAS",
            "req": true
          },
          {
            "label": "Despacho",
            "valor": "Encaminho processo devidamente instruído para análise e parecer.",
            "req": false
          }
        ],
        "botoes": [
          "Salvar e Encaminhar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar e Encaminhar",
        "anotacao": "A unidade de destino receberá o processo imediatamente em sua caixa de entrada."
      }
    ]
  },

  "TUT-DOC-02": {
    "codigo": "TUT-DOC-02",
    "tituloDoc": "Roteiro Operacional do SUAP",
    "subtituloDoc": "Apensamento de Processos Eletrônicos: Regras, Tramitação Conjunta, Desapensação e Emissão de PDF",
    "versaoDoc": "Versão SUAP IFAL • Atualizado 11/11/2026",
    "documentoBase": "Manual de Processos e Documentos Digitais — SUAP IFAL",
    "nomeFluxo": "Apensar Processos Eletrônicos, Tramitar em Conjunto e Emitir PDFs no SUAP",
    "descricao": "Orienta detalhadamente os servidores do IFAL sobre o conceito e as regras de validação para Apensamento de Processos no SUAP (união temporária mantendo a autonomia de cada processo), como proceder após a criação (tramitação conjunta e desapensação) e como emitir os arquivos PDF do processo principal e dos processos apensados.",
    "acesso": "SUAP → Documentos Eletrônicos → Processos Eletrônicos → Processos → Visualizar Processo → Aba Processos Relacionados, Anexados e Apensados",
    "passos": [
      {
        "instrucao": "Acesse <strong>Documentos Eletrônicos → Processos Eletrônicos → Processos</strong>, abra o <strong>Processo Principal</strong> na lupa de visualização, selecione a aba <strong>Processos Relacionados, Anexados e Apensados</strong> e verifique as regras obrigatórias antes de clicar no botão verde <strong>Apensar Processo</strong>:",
        "telaTitulo": "Processo Eletrônico 23041.034043/2026-55 [Em trâmite]",
        "crumbs": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos > 23041.034043/2026-55",
        "campos": [
          {
            "label": "Processo Principal (Condutor)",
            "valor": "23041.034043/2026-55 (Situação: Em trâmite)",
            "req": true
          },
          {
            "label": "Regra 1 — Posse no Mesmo Setor",
            "valor": "Ambos os processos devem estar recebidos no mesmo setor atual (sem trâmite pendente)",
            "req": true
          },
          {
            "label": "Regra 2 — Nível de Acesso e Pendências",
            "valor": "Mesmo nível de sigilo (Público/Restrito) e sem solicitações de juntada/ciência abertas",
            "req": true
          },
          {
            "label": "Aba e Seção no SUAP",
            "valor": "Aba: Processos Relacionados, Anexados e Apensados > Caixa: Processos Apensados",
            "req": true
          }
        ],
        "botoes": [
          "Apensar Processo",
          "Anexar Processo",
          "Relacionar Processo"
        ],
        "botaoDestaque": "Apensar Processo",
        "anotacao": "No SUAP, 'Apensar Processo' une processos temporariamente mantendo sua independência e numeração; já 'Anexar Processo' faz a fusão definitiva e irreversível."
      },
      {
        "instrucao": "Na janela <strong>Apensar Processos</strong>, informe o(s) número(s) de protocolo do(s) processo(s) acessório(s), preencha a <strong>Justificativa</strong> técnica/administrativa e clique em <strong>Salvar</strong>:",
        "telaTitulo": "SUAP > Apensar Processos ao Processo 23041.034043/2026-55",
        "crumbs": "SUAP > Processos Eletrônicos > Processo 23041.034043/2026-55 > Apensar Processos",
        "campos": [
          {
            "label": "Processo(s) a ser(em) Apensado(s)",
            "valor": "23041.025166/2026-03 ; 23041.023350/2026-19",
            "req": true
          },
          {
            "label": "Justificativa",
            "valor": "Apensamento de processos correlatos para análise técnica conjunta e tramitação unificada.",
            "req": true
          }
        ],
        "botoes": [
          "Salvar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar",
        "anotacao": "O SUAP registrará automaticamente o Termo de Apensamento no histórico de ações de todos os processos envolvidos."
      },
      {
        "instrucao": "<strong>Como proceder após o Apensamento:</strong> Toda tramitação (Encaminhar) deve ser feita a partir do <strong>Processo Principal</strong> (os apensados o acompanham automaticamente). Caso precise desfazer o vínculo no futuro, utilize o botão vermelho <strong>Desapensar Processo</strong>:",
        "telaTitulo": "SUAP > Aba Processos Relacionados, Anexados e Apensados > Processos Apensados",
        "crumbs": "SUAP > Processos Eletrônicos > 23041.034043/2026-55 > Processos Apensados (2)",
        "mensagemSucesso": "Processo(s) apensado(s) com sucesso. Os processos apensados tramitarão conjuntamente com o processo principal.",
        "campos": [
          {
            "label": "Tramitação Conjunta",
            "valor": "Encaminhar sempre pelo Processo Principal 23041.034043/2026-55 (trâmite isolado bloqueado nos filhos)",
            "req": false
          },
          {
            "label": "Reversão (Desapensamento)",
            "valor": "Reversível a qualquer momento clicando em 'Desapensar Processo' mediante justificativa",
            "req": false
          }
        ],
        "tabelaExtra": {
          "titulo": "PROCESSOS APENSADOS ATIVOS NO PROCESSO PRINCIPAL",
          "colunas": [
            "Ações",
            "Processo Apensado",
            "Situação",
            "Data da Apensação",
            "Justificativa",
            "Reversão"
          ],
          "linhas": [
            [
              "🔍 Visualizar",
              "23041.025166/2026-03",
              "Em trâmite (Apensado)",
              "11/11/2026 09:40",
              "Análise técnica conjunta",
              "Desapensar Processo"
            ],
            [
              "🔍 Visualizar",
              "23041.023350/2026-19",
              "Em trâmite (Apensado)",
              "11/11/2026 09:41",
              "Análise técnica conjunta",
              "Desapensar Processo"
            ]
          ]
        },
        "botoes": [
          "Encaminhar Processo Principal",
          "Desapensar Processo",
          "Desapensar Todos os Processos"
        ],
        "botaoDestaque": "Encaminhar Processo Principal",
        "anotacao": "Ao abrir um processo apensado (filho), o SUAP exibe no topo o alerta: 'Este processo encontra-se apensado ao processo Nº 23041.034043/2026-55'."
      },
      {
        "instrucao": "<strong>Emissão do PDF dos Processos (Principal e Apensados):</strong> No botão superior <strong>Imprimir / Fazer Download do Processo</strong>, gere o PDF do Processo Principal. Para gerar o PDF dos processos apensados, clique na lupa 🔍 ou no número de cada processo apensado e acione <strong>Imprimir Processo Completo (PDF)</strong> em cada um deles:",
        "telaTitulo": "SUAP > Emissão de PDF — Imprimir Processo Completo / Capa / Despachos",
        "crumbs": "SUAP > Processos Eletrônicos > Imprimir / Fazer Download do Processo (PDF)",
        "campos": [
          {
            "label": "Regra do PDF em Processos Apensados",
            "valor": "O PDF do Processo Principal traz apenas suas próprias peças (não mescla documentos de processos apensados)",
            "req": true
          },
          {
            "label": "PDF do Processo Principal",
            "valor": "Barra de Ações Superior > Botão [Imprimir ▾] > Imprimir Processo Completo (PDF)",
            "req": true
          },
          {
            "label": "PDF dos Processos Apensados",
            "valor": "Aba de Vínculos > Clicar no NUP do processo apensado (🔍) > [Imprimir ▾] > Imprimir Processo Completo (PDF)",
            "req": true
          }
        ],
        "botoes": [
          "Imprimir Processo Completo (PDF)",
          "Imprimir Capa do Processo",
          "Imprimir Despachos"
        ],
        "botaoDestaque": "Imprimir Processo Completo (PDF)",
        "anotacao": "Importante: O SUAP não funde os PDFs no Apensamento porque cada processo apensado conserva sua autonomia e pode ser desapensado posteriormente."
      }
    ]
  },

  "TUT-DOC-03": {
    "codigo": "TUT-DOC-03",
    "tituloDoc": "Roteiro Operacional do SUAP",
    "subtituloDoc": "Anexação de Processos Eletrônicos (Juntada por Anexação): Embasamento Teórico, Regras, Efeitos e Emissão de PDF",
    "versaoDoc": "Versão SUAP IFAL • Atualizado 11/11/2026",
    "documentoBase": "Portaria Interministerial MJ/MPDG nº 1.677/2015 • Decreto nº 8.539/2015 • Manual SUAP IFAL",
    "nomeFluxo": "Anexar Processos Eletrônicos Definitivamente (Juntada por Anexação) e Emitir PDF Consolidado",
    "descricao": "Orienta de forma completa os servidores do IFAL sobre o embasamento teórico e normativo (Portaria Interministerial nº 1.677/2015 e CONARQ), as regras de validação do SUAP (antiguidade, mesmo setor e ausência de apensamentos), o passo a passo de assinatura do Termo de Juntada por Anexação, a incorporação automática de documentos na Linha do Tempo e a emissão do PDF único unificado.",
    "acesso": "SUAP → Documentos Eletrônicos → Processos Eletrônicos → Processos → Visualizar Processo → Aba Processos Apensados, Anexados e Relacionados → Processos Anexados",
    "passos": [
      {
        "instrucao": "Acesse <strong>Documentos Eletrônicos → Processos Eletrônicos → Processos</strong>, abra o <strong>Processo Principal (que deve ser o MAIS ANTIGO)</strong>, clique na aba <strong>Processos Apensados, Anexados e Relacionados</strong>, expanda o acordeão <strong>Processos Anexados</strong> e clique em <strong>Anexar Processo</strong>:",
        "telaTitulo": "Processo Eletrônico 23041.022488/2026-92 [Em trâmite]",
        "crumbs": "SUAP > Documentos Eletrônicos > Processos Eletrônicos > Processos > 23041.022488/2026-92",
        "campos": [
          {
            "label": "Embasamento Normativo",
            "valor": "Portaria Interministerial MJ/MPDG nº 1.677/2015 (Item 2.9) e Decreto nº 8.539/2015 (PEN)",
            "req": true
          },
          {
            "label": "Regra 1 — Antiguidade e Setor",
            "valor": "Principal = Processo Mais Antigo (23041.022488/2026-92) | Ambos Em trâmite no mesmo setor atual",
            "req": true
          },
          {
            "label": "Regra 2 — Sem Apensamento Ativo",
            "valor": "O processo a ser anexado não pode estar apensado (se estiver, clique antes em 'Desapensar Processo')",
            "req": true
          },
          {
            "label": "Caráter da Operação no SUAP",
            "valor": "DEFINITIVO E IRREVERSÍVEL (Não existe função de 'Desanexar' após a confirmação)",
            "req": true
          }
        ],
        "botoes": [
          "Anexar Processo",
          "Apensar Processo",
          "Relacionar Processo"
        ],
        "botaoDestaque": "Anexar Processo",
        "anotacao": "Regra prática: Caso o processo mais recente tenha sido apensado anteriormente, desapense-o primeiro com a justificativa 'A ser anexado ao presente processo, por se tratar de continuidade' e em seguida realize a Anexação."
      },
      {
        "instrucao": "Na tela <strong>Anexar Processos</strong> (<code>/processo_eletronico/anexar_processos/&lt;id&gt;/</code>), selecione o <strong>Processo mais recente</strong>, preencha a <strong>Justificativa</strong> e realize a <strong>Assinatura Eletrônica</strong> do Termo de Juntada por Anexação:",
        "telaTitulo": "SUAP > Anexar Processos ao Processo 23041.022488/2026-92",
        "crumbs": "SUAP > Processos Eletrônicos > 23041.022488/2026-92 > Anexar Processos",
        "campos": [
          {
            "label": "Processo(s) a Ser(em) Anexado(s)",
            "valor": "23041.030417/2026-63 (Processo mais recente no mesmo setor)",
            "req": true
          },
          {
            "label": "Justificativa",
            "valor": "Anexação definitiva ao processo principal por se tratar de continuidade de demanda do mesmo interessado e assunto.",
            "req": true
          },
          {
            "label": "Assinatura Eletrônica (Cargo e Senha)",
            "valor": "Assinado eletronicamente pelo servidor com senha institucional SUAP",
            "req": true
          }
        ],
        "botoes": [
          "Salvar",
          "Cancelar"
        ],
        "botaoDestaque": "Salvar",
        "anotacao": "A justificativa informada comporá o documento oficial 'Termo de Juntada por Anexação' assinado com QR Code e código verificador."
      },
      {
        "instrucao": "<strong>Como proceder após a criação da Anexação:</strong> O processo acessório muda para o status <strong>Anexado</strong> (redirecionando automaticamente para o principal) e todos os seus documentos passam a integrar a aba <strong>Linha do Tempo</strong> do Processo Principal:",
        "telaTitulo": "SUAP > Linha do Tempo e Processos Anexados (23041.022488/2026-92)",
        "crumbs": "SUAP > Processos Eletrônicos > 23041.022488/2026-92 > Linha do Tempo Unificada",
        "mensagemSucesso": "Processo 23041.030417/2026-63 anexado com sucesso! Termo de Juntada por Anexação inserido nos autos.",
        "campos": [
          {
            "label": "Situação do Processo Acessório",
            "valor": "23041.030417/2026-63 (Anexado ao processo 23041.022488/2026-92) — Status: Anexado",
            "req": false
          },
          {
            "label": "Divisor na Linha do Tempo",
            "valor": "Documentos anexados pelo Processo 23041.030417/2026-63 em 21 de Outubro de 2026 às 19:45",
            "req": false
          }
        ],
        "tabelaExtra": {
          "titulo": "DOCUMENTOS INCORPORADOS NA LINHA DO TEMPO DO PROCESSO PRINCIPAL",
          "colunas": [
            "Ordem / Origem",
            "Peça / Documento na Linha do Tempo",
            "Protocolo de Origem",
            "Assinatura / Status"
          ],
          "linhas": [
            [
              "Autos Principais",
              "Documentos Iniciais e Despachos do Processo Principal",
              "23041.022488/2026-92",
              "Assinado (Válido)"
            ],
            [
              "Marco de Juntada",
              "Termo de Juntada por Anexação 1/2026 - CSUP/DADM/CPIR",
              "23041.022488/2026-92",
              "Assinado com QR Code"
            ],
            [
              "Bloco Incorporado",
              "Documentos anexados pelo Processo 23041.030417/2026-63 (Todos os documentos filhos)",
              "23041.030417/2026-63",
              "Incorporados Definitivamente"
            ]
          ]
        },
        "botoes": [
          "Visualizar Linha do Tempo",
          "Encaminhar Processo Principal"
        ],
        "botaoDestaque": "Visualizar Linha do Tempo",
        "anotacao": "Qualquer tentativa de acessar a URL do processo anexado (23041.030417/2026-63) redirecionará automaticamente para o Processo Principal (23041.022488/2026-92)."
      },
      {
        "instrucao": "<strong>Emissão do PDF do Processo Unificado:</strong> Clique em <strong>Visualizar / Baixar Processo (Imprimir Processo Completo em PDF)</strong> no Processo Principal para obter o <strong>PDF único consolidado</strong> com todas as peças de ambos os processos:",
        "telaTitulo": "SUAP > Emissão de PDF Consolidado (Processo Principal + Anexados)",
        "crumbs": "SUAP > Processos Eletrônicos > 23041.022488/2026-92 > Visualizar / Baixar Processo (PDF)",
        "campos": [
          {
            "label": "Ação de Download / Impressão",
            "valor": "Barra Superior do Processo Principal > Botão [Visualizar / Baixar Processo] ou [Imprimir Processo Completo]",
            "req": true
          },
          {
            "label": "Resultado do PDF na Anexação",
            "valor": "1 ÚNICO ARQUIVO PDF contendo: Documentos do Principal + Termo de Juntada por Anexação + Todos os Documentos do Processo Anexado",
            "req": true
          }
        ],
        "botoes": [
          "Imprimir Processo Completo (PDF Unificado)",
          "Imprimir Capa do Processo",
          "Imprimir Despachos"
        ],
        "botaoDestaque": "Imprimir Processo Completo (PDF Unificado)",
        "anotacao": "Diferença essencial: Na Anexação, o PDF do Processo Principal já inclui automaticamente todos os documentos do processo anexado em sequência única."
      }
    ]
  },

  "TUT-RH-01": {
    "codigo": "TUT-RH-01",
    "tituloDoc": "Roteiro Operacional do SUAP",
    "subtituloDoc": "Registro e Acompanhamento do Ponto Eletrônico",
    "versaoDoc": "Versão SUAP IFAL • Atualizado 10/11/2026",
    "documentoBase": "Guia de Frequência e Ponto Eletrônico — SUAP IFAL",
    "nomeFluxo": "Marcação e Justificativa de Frequência no SUAP",
    "descricao": "Orienta os servidores no acompanhamento do espelho de ponto, registro de frequência web e submissão de atestados e justificativas de ausência para homologação de chefia.",
    "acesso": "SUAP → Gestão de Pessoas → Ponto Eletrônico → Meu Ponto",
    "passos": [
      {
        "instrucao": "Consulte o espelho de ponto do mês e verifique o saldo de banco de horas:",
        "telaTitulo": "SUAP > Gestão de Pessoas > Meu Ponto",
        "crumbs": "SUAP > Gestão de Pessoas > Ponto Eletrônico > Meu Ponto",
        "campos": [
          {
            "label": "Mês",
            "valor": "Novembro / 2026",
            "req": true
          },
          {
            "label": "Saldo",
            "valor": "+02:15 (Horas Positivas)",
            "req": false
          }
        ],
        "botoes": [
          "Registrar Frequência Web"
        ],
        "botaoDestaque": "Registrar Frequência Web",
        "anotacao": "Servidores autorizados podem realizar a marcação com horário oficial NTP."
      },
      {
        "instrucao": "Envie atestados médicos ou justificativas para as datas com ausência:",
        "telaTitulo": "SUAP > Ponto Eletrônico > Inserir Justificativa",
        "crumbs": "SUAP > Ponto Eletrônico > Ocorrências",
        "campos": [
          {
            "label": "Tipo de Ocorrência",
            "valor": "Consulta Médica",
            "req": true
          },
          {
            "label": "Anexo Comprobatório",
            "valor": "declaracao_comparecimento.pdf",
            "req": true
          }
        ],
        "botoes": [
          "Enviar para Chefia Imediata"
        ],
        "botaoDestaque": "Enviar para Chefia Imediata",
        "anotacao": "O prazo máximo regulamentar para envio de atestados é de 5 dias úteis."
      }
    ]
  },

  "TUT-RH-02": {
    "codigo": "TUT-RH-02",
    "tituloDoc": "Roteiro Operacional do SUAP",
    "subtituloDoc": "Progressão Funcional por Desempenho (TAE): Requerimento, Criação de Processo e Tramitação para a CGP",
    "versaoDoc": "Versão SUAP IFAL • Atualizado 17/12/2026",
    "documentoBase": "Manual SUAP IFAL — Exemplo Real: Requerimento #0813 ➔ Processo 23041.037482/2026-10",
    "nomeFluxo": "Criar Requerimento de Progressão, Anexar Avaliações Assinadas (gov.br), Gerar Processo Eletrônico e Tramitar à CGP",
    "descricao": "Orienta o servidor TAE na solicitação de Progressão Funcional por Desempenho no SUAP utilizando como exemplo os dados reais do Requerimento #0813 e do Processo 23041.037482/2026-10. Demonstra que o requerimento gera automaticamente um Processo Eletrônico, sendo esse processo tramitado para a CGP (ou CDP/REIT na Reitoria) adotar as devidas providências.",
    "acesso": "SUAP → Início → Requerimentos → Adicionar Requerimento → Gerar Processo Eletrônico → Tramitação para CGP / CDP",
    "passos": [
      {
        "instrucao": "Acesse <strong>Início → Requerimentos → Adicionar Requerimento</strong> e preencha os dados iniciais (exemplo real: <strong>Requerimento #0813</strong>):",
        "telaTitulo": "Adicionar Requerimento (Ex.: #0813)",
        "crumbs": "Início > Requerimentos > Requerimento #0813 > Adicionar Requerimento",
        "campos": [
          {
            "label": "Tipo de Processo",
            "valor": "PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE)",
            "req": true
          },
          {
            "label": "Nível de Acesso Padrão",
            "valor": "Público (Hipótese Legal: --------)",
            "req": false
          },
          {
            "label": "Assunto",
            "valor": "Progressao por Desempenho 12.2026",
            "req": true
          },
          {
            "label": "Descrição",
            "valor": "Solicitar minha progressao por desempenho referente ao ano de 2026.",
            "req": true
          }
        ],
        "botoes": [
          "Salvar"
        ],
        "botaoDestaque": "Salvar",
        "anotacao": "Ao salvar, o requerimento fica com status amarelo 'Iniciado' e exibe os botões [Gerar Processo Eletrônico], [Editar], [Modo de Visualização] e [Cancelar]. Antes de gerar o processo, anexe as avaliações no Passo 2."
      },
      {
        "instrucao": "Na aba <strong>Documentos</strong> do requerimento, clique em <strong>Upload de Documento Externo</strong> e anexe os 4 arquivos obtidos de <code>avaliacao.ifal.edu.br</code> (<strong>IACT.pdf</strong>, <strong>IADE.pdf</strong>, <strong>IADF-I.pdf</strong> e <strong>IADF-II.pdf</strong>) devidamente assinados via <strong>gov.br</strong>:",
        "telaTitulo": "Adicionar Documento Externo ao Requerimento #0813",
        "crumbs": "Início > Requerimentos > Requerimento #0813 > Adicionar Documento Externo",
        "campos": [
          {
            "label": "Arquivo (Máx. 10,0 MiB)",
            "valor": "IACT.pdf (Repetir upload para IADE.pdf, IADF-I.pdf e IADF-II.pdf)",
            "req": true
          },
          {
            "label": "Tipo",
            "valor": "AVALIAÇÃO DE DESEMPENHO INSTITUCIONAL CONDIÇÕES DE TRABALHO-IACT (TAES)",
            "req": true
          },
          {
            "label": "Assunto",
            "valor": "Avaliação do Local de Trabalho",
            "req": true
          },
          {
            "label": "Nível de Acesso / Nº / Ano / Setor / Sigla",
            "valor": "Público | Nº 1 | Ano 2026 | Sigla Setor: CDSI | Sigla Doc: IACT",
            "req": true
          }
        ],
        "tabelaExtra": {
          "titulo": "ARQUIVOS DE AVALIAÇÃO EXIGIDOS (AVALIACAO.IFAL.EDU.BR)",
          "colunas": [
            "Arquivo",
            "Assinatura Obrigatória (gov.br)",
            "Conferência no SUAP"
          ],
          "linhas": [
            [
              "IACT.pdf",
              "Assinado eletronicamente via gov.br",
              "Digitalizado (Cópia Simples)"
            ],
            [
              "IADE.pdf",
              "Assinado eletronicamente via gov.br",
              "Digitalizado (Cópia Simples)"
            ],
            [
              "IADF-I.pdf",
              "Assinado via gov.br (atenção à assinatura do chefe imediato)",
              "Digitalizado (Cópia Simples)"
            ],
            [
              "IADF-II.pdf",
              "Assinado pelo chefe imediato via gov.br",
              "Digitalizado (Cópia Simples)"
            ]
          ]
        },
        "botoes": [
          "Salvar",
          "Upload de Documento Externo",
          "Gerar Processo Eletrônico"
        ],
        "botaoDestaque": "Gerar Processo Eletrônico",
        "anotacao": "Lembrete obrigatório: a avaliação preenchida pela sua chefia imediata precisa estar assinada por ela através do gov.br. Repita o upload para todos os 4 arquivos antes de gerar o processo."
      },
      {
        "instrucao": "Clique no botão verde <strong>Gerar Processo Eletrônico</strong> no topo do requerimento. Na tela <strong>Finalizar Requerimento</strong>, informe sua senha, selecione o <strong>Setor de Destino (CGP do Campus ou CDP/REIT)</strong> e clique em <strong>Enviar</strong>:",
        "telaTitulo": "Finalizar Requerimento 0813 (Criação e Trâmite do Processo)",
        "crumbs": "Início > Requerimentos > Requerimento #0813 > Finalizar Requerimento 0813",
        "campos": [
          {
            "label": "Aviso do Sistema",
            "valor": "Ao finalizar este requerimento será criado um Processo Eletrônico a partir destes dados.",
            "req": false
          },
          {
            "label": "Senha para confirmação / Perfil",
            "valor": "******** | Perfil: TEC DE TECNOLOGIA DA INFORMACAO",
            "req": true
          },
          {
            "label": "Destino do primeiro trâmite",
            "valor": "Buscar usando o Autocompletar",
            "req": true
          },
          {
            "label": "Setor de Destino",
            "valor": "CGP do Campus (Coordenação de Gestão de Pessoas) ou CDP/REIT (Reitoria)",
            "req": true
          },
          {
            "label": "Despacho",
            "valor": "Venho por meio deste requerimento solicitar minha progressão por desempenho referente ao ano de 2026.",
            "req": false
          }
        ],
        "botoes": [
          "Enviar",
          "Cancelar"
        ],
        "botaoDestaque": "Enviar",
        "anotacao": "Importante para o servidor: o requerimento em si cria o Processo Eletrônico, e é esse processo que é tramitado para a CGP (ou CDP/REIT) tomar as devidas providências."
      },
      {
        "instrucao": "Confira o <strong>Processo Eletrônico gerado</strong> (exemplo real: <strong>Processo 23041.037482/2026-10</strong> — <code>/processo_eletronico/processo/416065/</code>) já com status <strong>Em trâmite</strong> no setor da Gestão de Pessoas:",
        "telaTitulo": "Processo 23041.037482/2026-10 [Em trâmite]",
        "crumbs": "Início > Requerimentos > Requerimento #0813 > Processo 23041.037482/2026-10",
        "mensagemSucesso": "Processo Eletrônico 23041.037482/2026-10 gerado a partir do Requerimento #0813 e tramitado com sucesso para a Gestão de Pessoas (CGP / CDP)!",
        "campos": [
          {
            "label": "Tipo / Nível de acesso",
            "valor": "PROGRESSÃO FUNCIONAL POR DESEMPENHO (TAE) — Público",
            "req": false
          },
          {
            "label": "Assunto",
            "valor": "Progressao por Desempenho 12.2026",
            "req": false
          },
          {
            "label": "Setor de origem",
            "valor": "REIT/REIT - CDSI/PRDI",
            "req": false
          },
          {
            "label": "Setor atual (Destino)",
            "valor": "REIT/REIT - CDP/REIT (ou CGP do Campus)",
            "req": false
          },
          {
            "label": "Interessados / NUP 17",
            "valor": "1. Ewerton Hallan | NUP 17: 23041.037482/2026-10",
            "req": false
          }
        ],
        "botoes": [
          "Visualizar/Baixar processo",
          "Nível de acesso"
        ],
        "botaoDestaque": "Visualizar/Baixar processo",
        "anotacao": "A partir da geração do processo, o servidor deve acompanhar o andamento pelo número de protocolo 23041.037482/2026-10 nas abas Documentos, Minutas e Solicitações."
      }
    ]
  }
};

// Exportação universal para compatibilidade com navegadores e scripts de teste
if (typeof window !== "undefined") {
  window.FLUXOS = FLUXOS;
  window.MANUAIS = MANUAIS;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { FLUXOS, MANUAIS };
}
