// Sincronizado automaticamente a partir de sistemas.json, modulos.json e tutoriais.json
window.CONFIG_SISTEMAS = [
  {
    "id": "SIPAC",
    "sigla": "SIPAC",
    "nome": "SIPAC — Sistema Integrado de Patrimônio, Administração e Contratos",
    "descricao": "Gestão de patrimônio móvel, compras, contratos, orçamento, transporte e almoxarifado do IFAL.",
    "caminho_relativo": "Tutorial/SIPAC/",
    "ativo": true
  },
  {
    "id": "SIGRH",
    "sigla": "SIGRH",
    "nome": "SIGRH — Sistema Integrado de Gestão de Recursos Humanos",
    "descricao": "Gestão da vida funcional, férias, ponto eletrônico, capacitações e progressões funcionais.",
    "caminho_relativo": "Tutorial/SIGRH/",
    "ativo": false
  },
  {
    "id": "SIGADMIN",
    "sigla": "SIGADMIN",
    "nome": "SIGADMIN — Sistema Integrado de Gestão da Administração e Comunicação",
    "descricao": "Módulo administrativo central para gestão de permissões, perfis, unidades e hierarquias.",
    "caminho_relativo": "Tutorial/SIGADMIN/",
    "ativo": true
  },
  {
    "id": "SUAP",
    "sigla": "SUAP",
    "nome": "SUAP — Sistema Unificado de Administração Pública",
    "descricao": "Plataforma de apoio a processos acadêmicos, pesquisa, extensão e assistência estudantil.",
    "caminho_relativo": "Tutorial/SUAP/",
    "ativo": true
  }
];
window.CONFIG_MODULOS = [
  {
    "id": "patrimonio",
    "sistema_id": "SIPAC",
    "nome": "Patrimônio Móvel",
    "caminho_relativo": "Patrimonio/",
    "descricao": "Gestão, tombamento, transferências, inventário e RMB de bens permanentes."
  },
  {
    "id": "transporte",
    "sistema_id": "SIPAC",
    "nome": "Transporte",
    "caminho_relativo": "Transporte/",
    "descricao": "Gestão da frota institucional, reservas de veículos, escalas de motoristas e multas."
  },
  {
    "id": "almoxarifado",
    "sistema_id": "SIPAC",
    "nome": "Almoxarifado",
    "caminho_relativo": "Almoxarifado/",
    "descricao": "Gestão de estoque de materiais de consumo, requisições, fornecimento e entradas por NF."
  },
  {
    "id": "catalogo",
    "sistema_id": "SIPAC",
    "nome": "Catálogo de Materiais",
    "caminho_relativo": "Catalogo/",
    "descricao": "Padronização e cadastro de materiais e itens permanentes/consumo alinhados ao CATMAT."
  },
  {
    "id": "compras",
    "sistema_id": "SIPAC",
    "nome": "Compras de Materiais",
    "caminho_relativo": "Compras/",
    "descricao": "Processos de compra direta, dispensa de licitação e cotações de preços."
  },
  {
    "id": "licitacao",
    "sistema_id": "SIPAC",
    "nome": "Licitação",
    "caminho_relativo": "Licitacao/",
    "descricao": "Editais, pregões e certames licitatórios."
  },
  {
    "id": "registro_preco",
    "sistema_id": "SIPAC",
    "nome": "Registro de Preço",
    "caminho_relativo": "RegistroPreco/",
    "descricao": "Atas de registro de preço e adesões a atas (carona)."
  },
  {
    "id": "contratos",
    "sistema_id": "SIPAC",
    "nome": "Contratos",
    "caminho_relativo": "Contratos/",
    "descricao": "Gestão e fiscalização de instrumentos contratuais e termos aditivos."
  },
  {
    "id": "liquidacao",
    "sistema_id": "SIPAC",
    "nome": "Liquidação de Despesa",
    "caminho_relativo": "Liquidacao/",
    "descricao": "Atesto de serviços, recebimento e liquidação contábil de notas fiscais."
  },
  {
    "id": "orcamento",
    "sistema_id": "SIPAC",
    "nome": "Orçamento",
    "caminho_relativo": "Orcamento/",
    "descricao": "Dotação orçamentária, descentralização e emissão de empenhos no SIAFI."
  },
  {
    "id": "protocolo",
    "sistema_id": "SIPAC",
    "nome": "Protocolo",
    "caminho_relativo": "Protocolo/",
    "descricao": "Autuação, despacho e tramitação de processos administrativos eletrônicos."
  },
  {
    "id": "sigrh_ferias",
    "sistema_id": "SIGRH",
    "nome": "Férias",
    "caminho_relativo": "Ferias/",
    "descricao": "Programação, parcelamento e alteração de férias de servidores."
  },
  {
    "id": "sigrh_ponto",
    "sistema_id": "SIGRH",
    "nome": "Frequência e Ponto Eletrônico",
    "caminho_relativo": "Ponto/",
    "descricao": "Espelho de ponto, compensação de banco de horas e abonos."
  },
  {
    "id": "sigrh_progressao",
    "sistema_id": "SIGRH",
    "nome": "Progressão Funcional",
    "caminho_relativo": "Progressao/",
    "descricao": "Avaliação de desempenho e progressão por capacitação ou mérito."
  },
  {
    "id": "sigrh_afastamentos",
    "sistema_id": "SIGRH",
    "nome": "Afastamentos e Concessões",
    "caminho_relativo": "Afastamentos/",
    "descricao": "Licenças médicas, capacitação e afastamentos legais."
  },
  {
    "id": "sigrh_dependentes",
    "sistema_id": "SIGRH",
    "nome": "Cadastro de Dependentes",
    "caminho_relativo": "Dependentes/",
    "descricao": "Inclusão de dependentes para fins de previdência e imposto de renda."
  },
  {
    "id": "sigadmin_perfis",
    "sistema_id": "SIGADMIN",
    "nome": "Permissões e Perfis de Acesso",
    "caminho_relativo": "Perfis/",
    "descricao": "Concessão, auditoria e revogação de perfis de usuários nos sistemas."
  },
  {
    "id": "sigadmin_unidades",
    "sistema_id": "SIGADMIN",
    "nome": "Gestão de Unidades e Chefias",
    "caminho_relativo": "Unidades/",
    "descricao": "Cadastro de setores, portarias de chefia e centros de custo."
  },
  {
    "id": "sigadmin_hierarquia",
    "sistema_id": "SIGADMIN",
    "nome": "Hierarquia Organizacional",
    "caminho_relativo": "Hierarquia/",
    "descricao": "Organograma e árvore de subordinação das unidades administrativas."
  },
  {
    "id": "suap_ensino",
    "sistema_id": "SUAP",
    "nome": "Ensino",
    "caminho_relativo": "Ensino/",
    "descricao": "Gestão acadêmica integral, cursos, matrizes curriculares, diários eletrônicos, turmas, notas, frequências, PIT/RIT e diplomas."
  },
  {
    "id": "suap_pesquisa",
    "sistema_id": "SUAP",
    "nome": "Pesquisa e Inovação",
    "caminho_relativo": "Pesquisa/",
    "descricao": "Submissão e acompanhamento de editais de pesquisa, bolsas PIBIC, currículos Lattes/CNPq, laboratórios, editora e patentes/INPI."
  },
  {
    "id": "suap_extensao",
    "sistema_id": "SUAP",
    "nome": "Extensão",
    "caminho_relativo": "Extensao/",
    "descricao": "Projetos e editais de extensão, estágios, convênios de cooperação, cadastro de egressos e demandas da comunidade."
  },
  {
    "id": "suap_rh",
    "sistema_id": "SUAP",
    "nome": "Gestão de Pessoas",
    "caminho_relativo": "GestaoPessoas/",
    "descricao": "Ponto eletrônico, Programa de Gestão e Desempenho (PGD), férias, desenvolvimento na carreira, progressão e assentamento funcional."
  },
  {
    "id": "suap_admin",
    "sistema_id": "SUAP",
    "nome": "Administração",
    "caminho_relativo": "Administracao/",
    "descricao": "Gestão de almoxarifado, patrimônio, frota e viagens, contratos, compras, orçamento, agendamento de salas e chaves."
  },
  {
    "id": "suap_institucional",
    "sistema_id": "SUAP",
    "nome": "Documentos e Processos Eletrônicos",
    "caminho_relativo": "GestaoInstitucional/",
    "descricao": "Documentos Eletrônicos, Processos Eletrônicos (Processos, Consultas, Tramitação), assinatura ICP-Brasil e Gestão Institucional."
  },
  {
    "id": "suap_social",
    "sistema_id": "SUAP",
    "nome": "Serviço Social e Assistência Estudantil",
    "caminho_relativo": "ServicoSocial/",
    "descricao": "Programas sociais, editais de auxílios estudantis, questionário socioeconômico, atendimentos do serviço social e controle de refeições (RU)."
  },
  {
    "id": "suap_saude",
    "sistema_id": "SUAP",
    "nome": "Saúde e Qualidade de Vida",
    "caminho_relativo": "Saude/",
    "descricao": "Prontuário clínico eletrônico (médico, enfermagem, odontologia, nutrição e psicologia), atestados, exames e cartão vacinal."
  },
  {
    "id": "suap_comunicacao",
    "sistema_id": "SUAP",
    "nome": "Comunicação Social",
    "caminho_relativo": "Comunicacao/",
    "descricao": "Gestão de eventos institucionais, inscrições online, credenciamento, certificação digital, enquetes, clipping e banners."
  },
  {
    "id": "suap_ti",
    "sistema_id": "SUAP",
    "nome": "Tecnologia da Informação",
    "caminho_relativo": "TI/",
    "descricao": "Catálogo digital de serviços de TI, chamados, inventário de máquinas, autenticação LDAP e credenciais de rede Wi-Fi/Eduroam."
  }
];
window.CONFIG_TUTORIAIS = [
  {
    "codigo": "TUT-ENS-01",
    "modulo_id": "suap_ensino",
    "arquivo": "TUT-ENS-01-diario-eletronico-frequencia-notas.md",
    "titulo": "SUAP Ensino — Diário Eletrônico: Registro de Aulas, Frequência e Lançamento de Notas",
    "caminho_sipac": "**Ensino** > **Turmas e Diários** > **Meus Diários**",
    "tags": [
      "tut-ens-01",
      "suap",
      "ensino"
    ],
    "erros": [
      "O diário não aparece na lista 'Meus Diários' do professor. O que fazer? ** Entre em contato com a Coordenação de Curso ou Registro Acadêmico para verificar se a distribuição de carga horária e a vinculação do docente à turma no SUAP foram formalizadas no sistema.",
      "Como retificar uma nota de aluno após a finalização do diário? ** Após a finalização do diário eletrônico, qualquer alteração exige a solicitação formal de reabertura de diário à Diretoria de Ensino do Campus, acompanhada de justificativa pedagógica."
    ],
    "resumo": "Orientar o corpo docente do Instituto Federal de Alagoas (IFAL) no uso do **Diário Eletrônico no SUAP**, abrangendo o registro dos conteúdos ministrados nas aulas, lançamento diário ou periódico da frequência dos estudantes e registro das avaliações e notas/conceitos parciais e f..."
  },
  {
    "codigo": "TUT-DOC-01",
    "modulo_id": "suap_institucional",
    "arquivo": "TUT-DOC-01-processo-eletronico-suap.md",
    "titulo": "SUAP Documentos Eletrônicos — Processos Eletrônicos: Abertura, Adição de Documentos e Tramitação",
    "caminho_sipac": "**Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos**",
    "tags": [
      "tut-doc-01",
      "suap",
      "gestaoinstitucional"
    ],
    "erros": [
      "Onde localizo a tela principal de Processos Eletrônicos no menu do SUAP? ** No menu esquerdo do SUAP, expanda a opção **Documentos Eletrônicos**, clique no submenu **Processos Eletrônicos** e em seguida em **Processos** (`/admin/processo_eletronico/processo/?opcao=1`).",
      "Por que não consigo encaminhar o processo após adicionar uma minuta? ** O SUAP bloqueia o trâmite de processos que possuam documentos internos pendentes de assinatura ou em modo rascunho. Certifique-se de que todos os documentos anexados estejam finalizados e assinados antes de clicar em **Encaminhar**."
    ],
    "resumo": "Orientar os servidores do Instituto Federal de Alagoas (IFAL) na consulta, autuação (abertura), instrução documental e tramitação de **Processos Eletrônicos no SUAP**, acessando o menu real do sistema (`Documentos Eletrônicos` > `Processos Eletrônicos` > `Processos`).\n\nO módulo d..."
  },
  {
    "codigo": "TUT-DOC-02",
    "modulo_id": "suap_institucional",
    "arquivo": "TUT-DOC-02-apensamento-processos-suap.md",
    "titulo": "SUAP Documentos Eletrônicos — Apensamento de Processos Eletrônicos: Regras, Tramitação Conjunta, Desapensação e Emissão de PDF",
    "caminho_sipac": "**Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** > **Visualizar Processo** > **Aba Processos Relacionados, Anexados e Apensados**",
    "tags": [
      "tut-doc-02",
      "suap",
      "gestaoinstitucional"
    ],
    "erros": [
      "Apensei dois processos ao processo principal, mas ao gerar o PDF do processo principal os documentos dos processos apensados não saíram juntos no mesmo PDF. Isso é um erro do SUAP? ** Não é erro. No SUAP, o **Apensamento** mantém a independência física e documental de cada processo (união temporária apenas para tramitarem juntos). Por isso, o PDF gerado no processo principal contém apenas as peças dele mesmo. Para baixar o PDF dos processos apensados, clique sobre o número de cada processo apensado na aba *Processos Relacionados, Anexados e Apensados* e clique em **Imprimir Processo Completo (PDF)** em cada um deles. Se o objetivo for fundir definitivamente as peças em um único processo de forma irreversível, o procedimento arquivístico correto é a **Anexação** (*Anexar Processo*).",
      "Ao tentar pesquisar o número do processo para apensar, ele não aparece na lista ou exibe erro de validação. O que verificar? ** Verifique os 4 requisitos obrigatórios do SUAP: (1) O processo que você quer apensar já foi **recebido** no mesmo setor em que se encontra o processo principal? (2) Ambos estão com status **Em trâmite**? (3) Ambos possuem o mesmo **Nível de Acesso** (ex.: ambos Públicos ou ambos Restritos)? (4) Existe alguma solicitação de juntada ou despacho pendente de assinatura em algum deles? Regularize o item pendente e tente novamente."
    ],
    "resumo": "Orientar de forma completa os servidores do Instituto Federal de Alagoas (IFAL) sobre o **Apensamento de Processos Eletrônicos no SUAP**, abrangendo:\n1. O conceito arquivístico e jurídico de **Apensação** versus **Anexação** e **Relacionamento**;\n2. Todas as **regras de validação..."
  },
  {
    "codigo": "TUT-DOC-03",
    "modulo_id": "suap_institucional",
    "arquivo": "TUT-DOC-03-anexacao-processos-suap.md",
    "titulo": "SUAP Documentos Eletrônicos — Anexação de Processos Eletrônicos (Juntada por Anexação): Embasamento Teórico, Regras, Efeitos e Emissão de PDF Unificado",
    "caminho_sipac": "**Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** > **Visualizar Processo** > **Aba Processos Apensados, Anexados e Relacionados** > **Processos Anexados**",
    "tags": [
      "tut-doc-03",
      "suap",
      "gestaoinstitucional"
    ],
    "erros": [
      "O processo que preciso anexar já estava apensado ao processo principal e não aparece na busca de Anexação. Como resolver? ** O SUAP impede anexar um processo enquanto ele estiver com vínculo de apensamento ativo. Acesse a aba *Processos Apensados, Anexados e Relacionados* > acordeão **Processos Apensados**, clique primeiro no botão vermelho **[Desapensar Processo]** informando na justificativa *\"A ser anexado ao presente processo por se tratar de continuidade\"*. Assim que ele for desapensado, expanda o acordeão **Processos Anexados**, clique em **[Anexar Processo]** e selecione-o normalmente.",
      "Anexei um processo por engano em vez de apensar. Como faço para desanexar no SUAP? ** Por determinação normativa federal (Portaria Interministerial nº 1.677/2015), a Juntada por Anexação é **definitiva e irreversível**, não existindo botão de *\"Desanexar\"* para os usuários na interface do SUAP. Caso tenha ocorrido erro material grave devidamente justificado pela chefia do setor, deve-se abrir chamado técnico junto ao suporte do SUAP / DTI informando os números de ambos os processos e anexando despacho formal de solicitação."
    ],
    "resumo": "Orientar de forma completa os servidores do Instituto Federal de Alagoas (IFAL) na realização da **Anexação de Processos Eletrônicos (Juntada por Anexação) no SUAP**, detalhando:\n1. O **embasamento teórico, arquivístico e jurídico** que rege a juntada definitiva de processos na A..."
  },
  {
    "codigo": "TUT-RH-01",
    "modulo_id": "suap_rh",
    "arquivo": "TUT-RH-01-ponto-eletronico-frequencia.md",
    "titulo": "SUAP Gestão de Pessoas — Registro e Acompanhamento do Ponto Eletrônico",
    "caminho_sipac": "**Gestão de Pessoas** > **Ponto Eletrônico** > **Meu Ponto**",
    "tags": [
      "tut-rh-01",
      "suap",
      "gestaopessoas"
    ],
    "erros": [
      "Qual o prazo para envio de atestado médico pelo SUAP? ** Conforme a legislação federal e a regulamentação do IFAL, atestados de saúde devem ser submetidos no sistema no prazo máximo de até 5 (cinco) dias úteis a contar do início do afastamento.",
      "O que fazer se a chefia imediata rejeitar uma justificativa de ponto? ** O servidor receberá notificação pelo SUAP informando o motivo da recusa. O servidor poderá retificar as informações ou anexar documentação complementar e submeter novamente para apreciação."
    ],
    "resumo": "Orientar os servidores do Instituto Federal de Alagoas (IFAL) no registro diário de entradas e saídas, acompanhamento do espelho mensal de frequência, envio de justificativas de ausência e solicitação de abonos ou compensação de banco de horas no **Ponto Eletrônico do SUAP**.\n\nO ..."
  },
  {
    "codigo": "TUT-RH-02",
    "modulo_id": "suap_rh",
    "arquivo": "TUT-RH-02-progressao-funcional-desempenho.md",
    "titulo": "SUAP Gestão de Pessoas — Progressão Funcional por Desempenho (TAE): Criação de Requerimento, Anexação de Avaliações e Tramitação do Processo para a CGP",
    "caminho_sipac": "**Início** > **Requerimentos** > **Adicionar Requerimento** > **Gerar Processo Eletrônico** > **Tramitação para CGP / CDP**",
    "tags": [
      "tut-rh-02",
      "suap",
      "gestaopessoas"
    ],
    "erros": [
      "Criei e salvei o Requerimento `#0813` e anexei os 4 PDFs, mas ainda não aparece nenhum número de processo. A CGP já consegue ver meu pedido? ** **Ainda não.** Enquanto o requerimento estiver apenas salvo com o status amarelo *Iniciado*, ele permanece em rascunho apenas com o servidor. É obrigatório clicar no botão verde **[Gerar Processo Eletrônico]**, informar sua senha, escolher a **CGP** do Campus (ou `CDP/REIT` na Reitoria) como **Setor de Destino** e clicar em **[Enviar]**. Só então o **Processo Eletrônico** (ex.: `23041.037482/2026-10`) é criado e efetivamente enviado à CGP.",
      "Posso anexar as fichas de `avaliacao.ifal.edu.br` sem assinatura ou assinadas apenas por mim? ** **Não.** Todos os 4 arquivos (`IACT.pdf`, `IADE.pdf`, `IADF-I.pdf` e `IADF-II.pdf`) devem estar assinados via **gov.br**. Em especial, a avaliação de desempenho feita pela **chefia imediata** precisa obrigatoriamente estar assinada eletronicamente pelo próprio chefe imediato para ter validade na análise da CGP."
    ],
    "resumo": "Orientar os servidores Técnico-Administrativos em Educação (TAE) do Instituto Federal de Alagoas (IFAL) sobre o procedimento completo de solicitação da **Progressão Funcional por Desempenho** no **SUAP**, utilizando como referência prática os dados do **Requerimento `#0813`** e d..."
  },
  {
    "codigo": "TUT-ALM-01",
    "modulo_id": "almoxarifado",
    "arquivo": "TUT-ALM-01-requisicao-material.md",
    "titulo": "Almoxarifado — Requisição de Material de Consumo",
    "caminho_sipac": "**Portal Administrativo** > **Requisições** > **Material** > **Almoxarifado** > **Cadastrar Requisição**",
    "tags": [
      "tut-alm-01",
      "sipac",
      "almoxarifado"
    ],
    "erros": [
      "Posso alterar ou cancelar a requisição após o envio? ** Enquanto a requisição estiver com status *ENVIADA* (antes de iniciar o atendimento pelo almoxarife), você pode cancelá-la em `Portal Administrativo > Requisições > Minhas Requisições > Cancelar`. Após o início da separação (status *EM ATENDIMENTO*), o cancelamento só pode ser feito pelo gestor do almoxarifado.",
      "Por que determinado item que sempre existiu não aparece na busca? ** O item pode estar com estoque zerado no almoxarifado ou em processo de reposição/licitação. Nesse caso, entre em contato com a equipe de compras para verificar a previsão de nova compra pública."
    ],
    "resumo": "Orientar os servidores lotados nos setores e campi do IFAL sobre o procedimento de elaboração e envio de **Requisição de Material de Consumo** diretamente ao Almoxarifado Central ou Setorial, permitindo solicitar itens em estoque para manutenção das atividades administrativas, ac..."
  },
  {
    "codigo": "TUT-ALM-02",
    "modulo_id": "almoxarifado",
    "arquivo": "TUT-ALM-02-atendimento-requisicao.md",
    "titulo": "Almoxarifado — Atendimento de Requisições e Baixa de Estoque",
    "caminho_sipac": "**Módulos** > **Almoxarifado** > **Requisições** > **Atender Requisições**",
    "tags": [
      "tut-alm-02",
      "sipac",
      "almoxarifado"
    ],
    "erros": [
      "O que acontece com a quantidade que não foi atendida em um pedido parcial? ** O saldo não atendido é cancelado automaticamente pelo SIPAC, não gerando pendência de entrega futura (backorder). Caso a unidade ainda necessite do material quando houver reposição de estoque, ela deverá emitir uma nova requisição.",
      "O requisitante não compareceu para retirar o material após a separação. Como proceder? ** Se os materiais não forem retirados no prazo regulamentar do IFAL (geralmente 5 dias úteis), o almoxarife deve utilizar a ação **Cancelar Separação / Estornar**, devolvendo os itens ao saldo disponível das prateleiras."
    ],
    "resumo": "Orientar os servidores responsáveis pela gestão de almoxarifados do IFAL na triagem, conferência de estoque, separação física, atendimento total ou parcial e entrega com emissão do **Termo de Recebimento de Materiais**, garantindo a conciliação automática do estoque contábil e fí..."
  },
  {
    "codigo": "TUT-ALM-03",
    "modulo_id": "almoxarifado",
    "arquivo": "TUT-ALM-03-entrada-materiais-estoque.md",
    "titulo": "Almoxarifado — Entrada de Materiais por Nota Fiscal e Regularização de Estoque",
    "caminho_sipac": "**Módulos** > **Almoxarifado** > **Entradas** > **Cadastrar Entrada por Nota Fiscal**",
    "tags": [
      "tut-alm-03",
      "sipac",
      "almoxarifado"
    ],
    "erros": [
      "O que fazer se o valor unitário da nota fiscal divergir em centavos do valor do empenho? ** O sistema SIPAC possui trava de conciliação fiscal com o SIAFI. Diferenças de centavos por arredondamento devem ser informadas no campo de *Ajuste de Arredondamento* do formulário para que o valor total bata rigorosamente com o documento fiscal.",
      "Um material permanente foi entregue junto com materiais de consumo na mesma nota. Como registrar? ** A nota deve ter seus itens desmembrados: os itens de consumo dão entrada pelo módulo de Almoxarifado (`TUT-ALM-03`), enquanto os itens permanentes dão entrada pelo módulo de Patrimônio Móvel (`TUT-PAT-01`)."
    ],
    "resumo": "Orientar os gestores de almoxarifado do IFAL no procedimento de **Entrada de Materiais de Consumo** decorrentes de entrega por fornecedores mediante Nota Fiscal Eletrônica (NF-e) vinculada a Empenho/Contrato, bem como a realização de **Ajustes de Regularização e Inventário** de e..."
  },
  {
    "codigo": "TUT-CAT-01",
    "modulo_id": "catalogo",
    "arquivo": "TUT-CAT-01-consulta-cadastro-material.md",
    "titulo": "Catálogo de Materiais — Consulta e Solicitação de Cadastro de Material (CATMAT)",
    "caminho_sipac": "",
    "tags": [
      "tut-cat-01",
      "sipac",
      "catalogo"
    ],
    "erros": [
      "Posso colocar o nome de uma marca específica na denominação do material? ** Conforme a legislação federal de licitações, é terminantemente proibido indicar marcas na especificação padrão, salvo se houver padronização formal prévia aprovada pelo Conselho Superior ou laudo técnico de incompatibilidade devidamente fundamentado.",
      "O que fazer se meu pedido de cadastro for devolvido com pendência de especificação? ** Acesse `Portal Administrativo > Requisições > Material > Acompanhar Minhas Solicitações`, abra a solicitação, leia o despacho técnico do gestor, complemente os detalhes técnicos exigidos e clique em **[Reenviar para Análise]**."
    ],
    "resumo": "Orientar os servidores do IFAL na pesquisa e consulta de materiais permanentes e de consumo no Catálogo Geral do SIPAC (alinhado ao CATMAT/SIASG do Governo Federal) e, caso o item desejado não exista ou exija especificações técnicas novas, instruir a abertura formal de **Solicita..."
  },
  {
    "codigo": "TUT-CMP-01",
    "modulo_id": "compras",
    "arquivo": "TUT-CMP-01-requisicao-compra.md",
    "titulo": "Compras — Cadastro de Requisição de Compra e DFD",
    "caminho_sipac": "",
    "tags": [
      "tut-cmp-01",
      "sipac",
      "compras"
    ],
    "erros": [],
    "resumo": "Orientar os servidores dos setores acadêmicos e administrativos do Instituto Federal de Alagoas (IFAL) no cadastramento da **Requisição de Compra**, incorporando as diretrizes da Lei nº 14.133/2021 (Nova Lei de Licitações) relativas à formalização do **Documento de Formalização d..."
  },
  {
    "codigo": "TUT-CMP-02",
    "modulo_id": "compras",
    "arquivo": "TUT-CMP-02-consolidar-compras.md",
    "titulo": "Compras — Consolidação do Plano de Compras e Agrupamento de Demandas",
    "caminho_sipac": "",
    "tags": [
      "tut-cmp-02",
      "sipac",
      "compras"
    ],
    "erros": [],
    "resumo": "Capacitar a equipe da Coordenadoria de Compras da Pró-Reitoria de Administração (PROAD/IFAL) no agrupamento e consolidação das requisições de compras avulsas enviadas pelos diversos campi e pró-reitorias, permitindo:\n1. **Ganho de Escala Econômica:** Agrupar itens homogêneos de m..."
  },
  {
    "codigo": "TUT-CON-01",
    "modulo_id": "contratos",
    "arquivo": "TUT-CON-01-cadastro-contrato.md",
    "titulo": "Contratos — Cadastro de Contrato e Portaria de Fiscalização",
    "caminho_sipac": "",
    "tags": [
      "tut-con-01",
      "sipac",
      "contratos"
    ],
    "erros": [],
    "resumo": "Orientar os servidores da Coordenadoria de Contratos da Pró-Reitoria de Administração (PROAD/IFAL) no cadastramento formal do **Contrato Administrativo** no SIPAC, cobrindo:\n1. **Vinculação à Licitação ou Dispensa de Origem:** Importação dos dados da homologação (`TUT-LIC-02`) e ..."
  },
  {
    "codigo": "TUT-CON-02",
    "modulo_id": "contratos",
    "arquivo": "TUT-CON-02-aditivo-apostilamento.md",
    "titulo": "Contratos — Registro de Termo Aditivo e Apostilamento",
    "caminho_sipac": "",
    "tags": [
      "tut-con-02",
      "sipac",
      "contratos"
    ],
    "erros": [],
    "resumo": "Orientar a Coordenadoria de Gestão de Contratos do Instituto Federal de Alagoas (IFAL) no registro e formalização das alterações contratuais no SIPAC, distinguindo adequadamente as duas modalidades legais:\n1. **Termo Aditivo (TA):** Modificações substanciais bilaterais que exigem..."
  },
  {
    "codigo": "TUT-LIC-01",
    "modulo_id": "licitacao",
    "arquivo": "TUT-LIC-01-formalizacao-licitacao.md",
    "titulo": "Licitação — Formalização de Processo Licitatório e Edital",
    "caminho_sipac": "",
    "tags": [
      "tut-lic-01",
      "sipac",
      "licitacao"
    ],
    "erros": [],
    "resumo": "Orientar os agentes de contratação, pregoeiros e a equipe de licitações do Instituto Federal de Alagoas (IFAL) na autuação e formalização do processo licitatório no SIPAC, cobrindo:\n1. **Vinculação do Processo de Compra Consolidado:** Importação dos lotes e itens gerados em `TUT-..."
  },
  {
    "codigo": "TUT-LIC-02",
    "modulo_id": "licitacao",
    "arquivo": "TUT-LIC-02-julgamento-propostas.md",
    "titulo": "Licitação — Cadastro e Julgamento de Propostas",
    "caminho_sipac": "",
    "tags": [
      "tut-lic-02",
      "sipac",
      "licitacao"
    ],
    "erros": [],
    "resumo": "Orientar os pregoeiros, agentes de contratação e membros da comissão de licitação do Instituto Federal de Alagoas (IFAL) no registro do resultado da sessão pública do certame, abrangendo:\n1. **Lançamento das Propostas Finais dos Licitantes:** Registro dos valores vencedores obtid..."
  },
  {
    "codigo": "TUT-LIQ-01",
    "modulo_id": "liquidacao",
    "arquivo": "TUT-LIQ-01-atesto-nota-fiscal.md",
    "titulo": "Liquidação de Despesas — Atesto de Nota Fiscal / Fatura",
    "caminho_sipac": "",
    "tags": [
      "tut-liq-01",
      "sipac",
      "liquidacao"
    ],
    "erros": [],
    "resumo": "Orientar fiscais de contratos, comissões de recebimento e servidores do Instituto Federal de Alagoas (IFAL) no cadastramento das Notas Fiscais (NF-e, NFS-e) ou faturas apresentadas por fornecedores e prestadores de serviços, emitindo o **Termo de Atesto Formal da Despesa** em con..."
  },
  {
    "codigo": "TUT-LIQ-02",
    "modulo_id": "liquidacao",
    "arquivo": "TUT-LIQ-02-liquidar-despesa.md",
    "titulo": "Liquidação de Despesas — Liquidação e Envio para Pagamento",
    "caminho_sipac": "",
    "tags": [
      "tut-liq-02",
      "sipac",
      "liquidacao"
    ],
    "erros": [],
    "resumo": "Orientar os servidores da Coordenadoria de Contabilidade e Finanças (CCF) do Instituto Federal de Alagoas (IFAL) no processamento contábil da liquidação da despesa pública, compreendendo:\n1. **Conferência Documental Obrigatória:** Atesto do fiscal, certidões negativas de débito d..."
  },
  {
    "codigo": "TUT-ORC-01",
    "modulo_id": "orcamento",
    "arquivo": "TUT-ORC-01-consulta-dotacao.md",
    "titulo": "Orçamento — Consulta de Dotação e Execução Orçamentária",
    "caminho_sipac": "",
    "tags": [
      "tut-orc-01",
      "sipac",
      "orcamento"
    ],
    "erros": [],
    "resumo": "Capacitar gestores de centros de custos, diretores de campus, pró-reitores e servidores do Instituto Federal de Alagoas (IFAL) no acompanhamento tempestivo da execução orçamentária de sua unidade de exercício, permitindo consultar:\n1. **Dotação Inicial e Atualizada:** Créditos au..."
  },
  {
    "codigo": "TUT-ORC-02",
    "modulo_id": "orcamento",
    "arquivo": "TUT-ORC-02-descentralizacao-credito.md",
    "titulo": "Orçamento — Descentralização e Remanejamento Orçamentário",
    "caminho_sipac": "",
    "tags": [
      "tut-orc-02",
      "sipac",
      "orcamento"
    ],
    "erros": [],
    "resumo": "Orientar os operadores da Diretoria de Planejamento e Orçamento (DPO) e gestores orçamentários do Instituto Federal de Alagoas (IFAL) nos processos de:\n1. **Remanejamento Interno de Recursos:** Transferência de créditos orçamentários entre diferentes unidades acadêmicas/administr..."
  },
  {
    "codigo": "TUT-PAT-01",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-01-tombamento-manual.md",
    "titulo": "Patrimônio Móvel — Tombamento Manual de Bens Móveis (Outros Tipos de Entrada)",
    "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Tombar Bens** > **Outros Tipos de Entrada**",
    "tags": [
      "tut-pat-01",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "O que fazer se a unidade de destino não tiver chefia cadastrada no SIPAC? ** O SIPAC não permite a emissão de Termo de Responsabilidade sem um titular designado. Solicite ao setor de Gestão de Pessoas (DGP/DTI) a atualização da portaria de chefia da unidade antes de concluir o tombamento.",
      "Errei o valor ou a descrição após clicar em [Confirmar]. Posso alterar? ** Após a confirmação, o bem já está tombado. Alterações de denominação ou descritores podem ser feitas em: `Patrimônio Móvel > Bens > Alterar Bem`. Caso tenha havido erro de quantidade ou entrada indevida, deve ser formalizado processo de estorno ou anulação junto à Coordenação de Patrimônio."
    ],
    "resumo": "Orientar o procedimento de cadastramento e tombamento manual de bens móveis permanentes incorporados ao patrimônio oficial do Instituto Federal de Alagoas (IFAL) que não decorram de compras diretas com nota fiscal ordinária emitida via almoxarifado/compras, tais como: **doações, ..."
  },
  {
    "codigo": "TUT-PAT-02",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-02-transferencia-bens.md",
    "titulo": "Patrimônio Móvel — Transferência e Movimentação de Bens Móveis",
    "caminho_sipac": "",
    "tags": [
      "tut-pat-02",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "O bem já foi entregue fisicamente no outro setor, mas ainda consta no inventário da minha unidade. O que fazer? ** Isso ocorre porque a unidade de destino ainda não realizou o *Recebimento* no SIPAC. Contate a chefia do setor recebedor e solicite a homologação em `Movimentações > Bens > Receber Bens Enviados`.",
      "A localidade (sala/laboratório) para onde quero enviar o bem não aparece na lista de opções. Como proceder? ** Acesse `Patrimônio Móvel > Localidades > Cadastrar Localidade` (ou solicite à chefia do setor correspondente o cadastro prévio da sala antes de realizar a transferência)."
    ],
    "resumo": "Formalizar no SIPAC todas as mudanças na localização física, custódia e responsabilidade legal sobre bens móveis permanentes do IFAL. \n\nO módulo contempla quatro operações fundamentais:\n1. **Transferência entre Unidades:** Mudança de um bem para outro setor ou campus em caráter d..."
  },
  {
    "codigo": "TUT-PAT-03",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-03-inventario-bens.md",
    "titulo": "Patrimônio Móvel — Consulta Geral, Inventário da Unidade & Levantamento Patrimonial",
    "caminho_sipac": "",
    "tags": [
      "tut-pat-03",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "O sistema recusa o número de tombamento informado alegando formato inválido. Por quê? ** O SIPAC adota o padrão de **10 dígitos** numéricos para os tombos. Se a plaqueta tiver menos dígitos na impressão física, preencha com zeros à esquerda (ex.: a plaqueta impressa `54321` deve ser digitada como `0000054321`).",
      "Encontrei na minha sala um bem pertencente a outro setor. Devo bipar no meu levantamento? ** Sim, informe a presença dele. O SIPAC apontará a divergência de unidade de origem. Em seguida, solicite à chefia do setor de origem a formalização da transferência no sistema via `TUT-PAT-02`."
    ],
    "resumo": "Orientar os procedimentos de consulta ao histórico de bens, extração do relatório oficial de inventário da unidade e execução do levantamento patrimonial físico (*in loco*) no SIPAC, permitindo a conciliação entre o acervo sistêmico e a realidade física dos bens permanentes aloca..."
  },
  {
    "codigo": "TUT-PAT-04",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-04-cancelar-tombamento.md",
    "titulo": "Patrimônio Móvel — Cancelamento de Tombamento de Bens Móveis",
    "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Cancelar Tombamento**",
    "tags": [
      "tut-pat-04",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "O sistema impede o cancelamento informando: \"O bem possui movimentações registradas\". O que fazer? ** Acesse `Patrimônio Móvel > Movimentações > Bens > Estornar Movimentação` e cancele as transferências intermediárias até que o bem retorne à unidade original de tombamento.",
      "O que acontece com o saldo financeiro do bem cancelado? ** O valor contábil original é lançado automaticamente na coluna de estornos/saídas do RMB do mês corrente."
    ],
    "resumo": "Orientar os procedimentos operacionais para a anulação definitiva de tombamento de bens cadastrados indevidamente no sistema."
  },
  {
    "codigo": "TUT-PAT-05",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-05-reativar-tombamento.md",
    "titulo": "Patrimônio Móvel — Reativação de Tombamento de Bens Móveis",
    "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Reativar Tombamento**",
    "tags": [
      "tut-pat-05",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "O número de tombamento muda após a reativação? ** **Não.** O SIPAC mantém exatamente o mesmo número de tombamento histórico original, preservando toda a rastreabilidade contábil e documental do bem.",
      "O que acontece com a depreciação acumulada do bem? ** O sistema recalcula o valor contábil líquido atualizado considerando a vida útil remanescente do bem a partir da data de reativação."
    ],
    "resumo": "Normatizar e orientar o procedimento de reintegração de bens móveis permanentes ao acervo ativo do IFAL cujo tombamento tenha sido cancelado ou baixado indevidamente no passado."
  },
  {
    "codigo": "TUT-PAT-06",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-06-acautelamento-bens.md",
    "titulo": "Patrimônio Móvel — Termo de Acautelamento de Bens Móveis (Uso Temporário e Externo)",
    "caminho_sipac": "",
    "tags": [
      "tut-pat-06",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "Termo com data de devolução vencida? ** Acesse o termo antes do vencimento e solicite a prorrogação no SIPAC para evitar bloqueios.",
      "O bem foi roubado ou furtado durante o uso externo? ** Lavre imediatamente Boletim de Ocorrência policial e protocole processo formal no SIPAC."
    ],
    "resumo": "Normatizar e orientar o procedimento de **Acautelamento de Bens Móveis Permanentes** no SIPAC.\n\nO acautelamento é o único instrumento legal que autoriza:\n1. O uso exclusivo e temporário de um bem permanente por um servidor específico (ex.: notebooks corporativos, tablets, instrum..."
  },
  {
    "codigo": "TUT-PAT-07",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-07-comissao-inventario.md",
    "titulo": "Patrimônio Móvel — Comissão de Inventário (Cadastro e Listagem)",
    "caminho_sipac": "",
    "tags": [
      "tut-pat-07",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "O servidor membro tenta abrir um levantamento patrimonial e recebe \"Acesso Negado\". Por quê? ** Verifique se o servidor foi devidamente adicionado na comissão do campus e se a `Data de Abertura` já iniciou. Se a data de abertura for futura ou a data de fechamento estiver expirada, o SIPAC bloqueia o acesso aos formulários de levantamento.",
      "Um membro precisou ser substituído durante o inventário. O que fazer? ** Acesse `Comissão de Inventário > Listar`, clique em *Alterar*, remova o integrante antigo e insira o novo servidor, citando nas observações a Portaria de alteração."
    ],
    "resumo": "Normatizar o cadastramento institucional e o gerenciamento das **Comissões de Inventário Anual ou Especial** no SIPAC. \n\nO cadastro formal da comissão no sistema é o **marco zero** e pré-requisito indispensável para:\n1. Habilitar os servidores designados a abrirem e alimentarem o..."
  },
  {
    "codigo": "TUT-PAT-08",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-08-levantamento-patrimonial-lancamento.md",
    "titulo": "Patrimônio Móvel — Levantamento Patrimonial (Lançamento da Localização do Bem)",
    "caminho_sipac": "",
    "tags": [
      "tut-pat-08",
      "sipac",
      "patrimonio"
    ],
    "erros": [],
    "resumo": "Orientar a execução da conferência física *in loco* (sala a sala) no SIPAC, realizando o lançamento dos números de tombamento encontrados fisicamente, a atualização do estado de conservação e a **associação direta da localização física real (localidade/sala)** a cada bem permanen..."
  },
  {
    "codigo": "TUT-PAT-09",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-09-processar-levantamento-patrimonial.md",
    "titulo": "Patrimônio Móvel — Processar Levantamento Patrimonial (Conciliação e Efetivação)",
    "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Levantamento Patrimonial** > **Processar Levantamento Patrimonial**",
    "tags": [
      "tut-pat-09",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "É possível reverter ou cancelar um levantamento após clicar em Processar? ** O processamento é uma operação definitiva de consolidação. Caso tenha ocorrido erro grave de contagem, a retificação exige procedimento de levantamento suplementar ou intervenção da DTI/Coordenação de Patrimônio mediante justificativa em processo formal.",
      "O que fazer imediatamente após processar o levantamento? ** Acesse imediatamente o módulo de relatórios ([TUT-PAT-10](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-10-relatorios-levantamento-patrimonial.md)) para extrair o *Relatório de Pendências* e o *Relatório de Divergências de Unidade*."
    ],
    "resumo": "Orientar o processamento sistêmico e a **efetivação da conciliação patrimonial** após a conclusão das coletas físicas sala a sala.\n\nA rotina de **Processar Levantamento Patrimonial** é o comando central do SIPAC que:\n1. **Atualiza em Lote o Banco de Dados:** Grava a nova localida..."
  },
  {
    "codigo": "TUT-PAT-10",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-10-relatorios-levantamento-patrimonial.md",
    "titulo": "Patrimônio Móvel — Relatórios de Levantamento Patrimonial (Análise & Finalidades)",
    "caminho_sipac": "",
    "tags": [
      "tut-pat-10",
      "sipac",
      "patrimonio"
    ],
    "erros": [],
    "resumo": "Apresentar uma análise aprofundada de **cada um dos relatórios oficiais** gerados pelo submódulo de Levantamento Patrimonial do SIPAC, detalhando sua estrutura de dados, finalidade administrativa, periodicidade de uso e os encaminhamentos obrigatórios para saneamento das inconsis..."
  },
  {
    "codigo": "TUT-PAT-11",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-11-rmb-sintetico-analitico-fluxo-contabil.md",
    "titulo": "Patrimônio Móvel — Relatório Mensal de Bens (RMB Sintético e Analítico) & Fluxo de Influência Contábil",
    "caminho_sipac": "",
    "tags": [
      "tut-pat-11",
      "sipac",
      "patrimonio"
    ],
    "erros": [],
    "resumo": "O **Relatório Mensal de Bens (RMB)** é o documento oficial mais importante da contabilidade patrimonial do IFAL. Ele consolida toda a movimentação financeira dos bens móveis permanentes ocorrida durante o mês de referência e constitui a base obrigatória para a **conciliação mensa..."
  },
  {
    "codigo": "TUT-PAT-12",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-12-ajuste-responsavel-localidade.md",
    "titulo": "Patrimônio Móvel — Ajuste de Responsável pela Localidade (Local) no Inventário",
    "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Cadastros** > **Localidade** > **Listar/Alterar**",
    "tags": [
      "tut-pat-12",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "A Unidade já possui um chefe cadastrado e ativo, mas a sala aparece vazia na coluna Responsável. Por quê? ** O SIPAC controla o **Responsável pela Unidade** separadamente do **Responsável pela Localidade**. Se a **Data Final Vigência** do responsável da localidade expirou (como `26/11/2026` no exemplo `BPRI-T-16 - ARQUIVO CTI`), a listagem deixa de exibir um responsável ativo. Basta abrir **Alterar Dados de Responsáveis de Localidade** e atualizar a data final para uma data futura ou incluir um novo responsável.",
      "Como encontrar rapidamente todas as salas da minha unidade/campus que estão com esse problema durante o inventário? ** Na tela `Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar`, marque o filtro **Unidade Responsável** (ou **Unidade Gestora**) junto com a opção **`Localidades com Divergência de Responsabilidade`** e clique em **[Buscar]**. Em seguida, ajuste cada localidade listada usando o ícone **Alterar Responsável da Localidade**."
    ],
    "resumo": "Orientar os gestores patrimoniais e comissões de inventário do Instituto Federal de Alagoas (IFAL) sobre como **identificar e ajustar o Responsável pela Localidade (Local)** quando, durante o **Levantamento Patrimonial (Inventário)**, a localidade aparece sem responsável ativo ou..."
  },
  {
    "codigo": "TUT-PAT-13",
    "modulo_id": "patrimonio",
    "arquivo": "TUT-PAT-13-alteracao-material-grupo-material-bem.md",
    "titulo": "Patrimônio Móvel — Alteração de Material e Grupo de Material de Bem Tombado",
    "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Gerência** > **Alterações** > **Bem**",
    "tags": [
      "tut-pat-13",
      "sipac",
      "patrimonio"
    ],
    "erros": [
      "Existe um campo \"Grupo de Material\" para trocar diretamente no bem? ** Não. O Grupo de Material é determinado automaticamente pelo **Material** associado ao bem. Para corrigir o grupo, altera-se o **Material** do bem para um item do catálogo pertencente ao grupo desejado.",
      "Por que em alguns bens o campo `Material` aparece editável e em outros aparece bloqueado? ** Depende do **Tipo de Aquisição**. Bens tombados por `OUTROS TIPOS DE ENTRADA` permitem edição do campo `Material` na tela `Gerência > Alterações > Bem`. Já bens tombados via `EMPENHO` (com Nota Fiscal liquidada) bloqueiam o campo na interface para evitar inconsistência contábil, exigindo anulação do tombamento ou ajuste técnico sincronizado em `patrimonio.bem` e `liquidacao.item_nota_fiscal`."
    ],
    "resumo": "Orientar os gestores patrimoniais e a equipe técnica (DTI) do Instituto Federal de Alagoas (IFAL) sobre como **alterar o Material e, consequentemente, o Grupo de Material** associado a bens patrimoniais já tombados (ex.: solicitação do Campus Viçosa para ajuste do grupo de materi..."
  },
  {
    "codigo": "TUT-PRO-01",
    "modulo_id": "protocolo",
    "arquivo": "TUT-PRO-01-autuar-processo.md",
    "titulo": "Protocolo — Autuação e Cadastro de Processo Eletrônico",
    "caminho_sipac": "",
    "tags": [
      "tut-pro-01",
      "sipac",
      "protocolo"
    ],
    "erros": [],
    "resumo": "Orientar os servidores, docentes, técnicos administrativos e agentes de protocolo do Instituto Federal de Alagoas (IFAL) na abertura, cadastramento e autuação formal de processos administrativos eletrônicos no SIPAC, gerando o Número Único de Protocolo (NUP) institucional em conf..."
  },
  {
    "codigo": "TUT-PRO-02",
    "modulo_id": "protocolo",
    "arquivo": "TUT-PRO-02-tramitacao-despachos.md",
    "titulo": "Protocolo — Tramitação, Despacho e Juntada de Documentos",
    "caminho_sipac": "",
    "tags": [
      "tut-pro-02",
      "sipac",
      "protocolo"
    ],
    "erros": [],
    "resumo": "Orientar os servidores e gestores do Instituto Federal de Alagoas (IFAL) nos procedimentos rotineiros de gestão de processos eletrônicos em curso na sua unidade:\n1. **Recebimento de Processos:** Aceite formal e carga do processo na caixa postal do setor;\n2. **Juntada de Documento..."
  },
  {
    "codigo": "TUT-ARP-01",
    "modulo_id": "registro_preco",
    "arquivo": "TUT-ARP-01-adesao-carona.md",
    "titulo": "Registro de Preços — Adesão a Ata de Registro de Preços (\"Carona\")",
    "caminho_sipac": "",
    "tags": [
      "tut-arp-01",
      "sipac",
      "registropreco"
    ],
    "erros": [],
    "resumo": "Orientar os gestores de compras e coordenadores de planejamento do Instituto Federal de Alagoas (IFAL) no processo de solicitação e cadastramento de **Adesão a Ata de Registro de Preços gerenciada por outro órgão da Administração Pública Federal (Órgão Não Participante / \"Carona\"..."
  },
  {
    "codigo": "TUT-ARP-02",
    "modulo_id": "registro_preco",
    "arquivo": "TUT-ARP-02-controle-saldos-ata.md",
    "titulo": "Registro de Preços — Controle de Saldos e Empenhos de Ata",
    "caminho_sipac": "",
    "tags": [
      "tut-arp-02",
      "sipac",
      "registropreco"
    ],
    "erros": [],
    "resumo": "Orientar os gestores e fiscais de Atas de Registro de Preços do Instituto Federal de Alagoas (IFAL) no monitoramento rigoroso dos quantitativos registrados, contemplando:\n1. **Controle de Saldos Físicos e Financeiros:** Acompanhamento do saldo remanescente disponível de cada item..."
  },
  {
    "codigo": "TUT-TRA-01",
    "modulo_id": "transporte",
    "arquivo": "TUT-TRA-01-cadastrar-veiculo-frota.md",
    "titulo": "Transporte — Gestão de Veículos da Frota (Cadastrar, Alterar e Alterar Km)",
    "caminho_sipac": "",
    "tags": [
      "tut-tra-01",
      "sipac",
      "transporte"
    ],
    "erros": [
      "O sistema bloqueia se o novo hodômetro for MENOR do que o hodômetro atual? ** Na tela de **Alterar Km**, se o hodômetro novo for menor (por exemplo, quando um painel novo é instalado marcando `0 Km`), o SIPAC exibirá um aviso de confirmação especial exigindo justificativa expressa de troca de velocímetro para autorizar o lançamento.",
      "O que fazer se um veículo locado for devolvido à locadora? ** Acesse `Frota > Veículo > Listar/Alterar`, localize o veículo e altere a **Situação** para *Inativo / Devolvido à Locadora*. O veículo deixará de aparecer para novas reservas, mas todo o histórico de viagens e multas permanecerá preservado para prestação de contas."
    ],
    "resumo": "Orientar os gestores de transportes do Instituto Federal de Alagoas (IFAL) na gestão completa do ciclo de vida dos veículos oficiais da frota institucional por meio do menu **Frota → Veículo**, compreendendo as três operações essenciais:\n1. **Cadastrar Veículo:** Inclusão de novo..."
  },
  {
    "codigo": "TUT-TRA-02",
    "modulo_id": "transporte",
    "arquivo": "TUT-TRA-02-solicitar-reserva-veiculo.md",
    "titulo": "Transporte — Solicitação de Reserva de Veículo Institucional",
    "caminho_sipac": "**Portal Administrativo** > **Requisições** > **Veículo/Transporte** > **Cadastrar Requisição**",
    "tags": [
      "tut-tra-02",
      "sipac",
      "transporte"
    ],
    "erros": [
      "Com quanta antecedência devo cadastrar a solicitação de reserva? ** Conforme a regulamentação interna do IFAL, requisições de veículos de passeio devem ser submetidas com no mínimo 5 (cinco) dias úteis de antecedência. Para vans e ônibus, o prazo recomendado é de 10 a 15 dias úteis para planejamento da escala de motoristas.",
      "Posso alterar o itinerário ou adicionar novos passageiros após o envio? ** Enquanto a solicitação estiver com status *SOLICITADA*, o requisitor pode acessar `Portal Administrativo > Requisições > Minhas Requisições > Alterar`. Após o atendimento/autorização pelo gestor, qualquer alteração exige cancelamento ou autorização expressa do Setor de Transportes."
    ],
    "resumo": "Orientar os servidores e requisitores de unidades do IFAL no cadastramento de solicitação de reserva de veículos oficiais para realização de deslocamentos e viagens a serviço (visitas técnicas, eventos institucionais, reuniões administrativas, fiscalização de obras ou apoio a pro..."
  },
  {
    "codigo": "TUT-TRA-03",
    "modulo_id": "transporte",
    "arquivo": "TUT-TRA-03-atender-reserva-veiculo.md",
    "titulo": "Transporte — Atendimento e Autorização de Reserva de Veículos",
    "caminho_sipac": "**Módulos** > **Transportes** > **Deslocamento** > **Reserva de Veículos para Deslocamento**",
    "tags": [
      "tut-tra-03",
      "sipac",
      "transporte"
    ],
    "erros": [
      "O que fazer se o veículo quebrar antes da viagem já autorizada? ** Acesse `Deslocamento > Reserva de Veículos para Deslocamento`, localize a requisição autorizada e utilize a ação **Substituir Veículo / Motorista** para alocar outro veículo sem cancelar a viagem do requisitante.",
      "O gestor pode autorizar uma requisição para condutor que não seja motorista oficial (ex.: servidor dirigindo o próprio veículo oficial)? ** Sim, desde que haja portaria ou termo de autorização para condução de veículos oficiais por servidor, devidamente registrado no cadastro de condutores do SIPAC com termo assinado."
    ],
    "resumo": "Orientar o gestor do Setor de Transportes no procedimento de avaliação, deferimento com alocação de veículo e motorista oficial, ou indeferimento justificado das solicitações de reserva de veículos submetidas pelas unidades do IFAL.\n\n---"
  },
  {
    "codigo": "TUT-TRA-04",
    "modulo_id": "transporte",
    "arquivo": "TUT-TRA-04-registrar-saida-retorno.md",
    "titulo": "Transporte — Registro de Saída e Retorno de Veículos Oficiais",
    "caminho_sipac": "**Módulos** > **Transportes** > **Deslocamento** > **Registrar Saída/Retorno de Minhas Reservas**",
    "tags": [
      "tut-tra-04",
      "sipac",
      "transporte"
    ],
    "erros": [
      "O motorista precisou abastecer durante o trajeto. Como registrar o combustível? ** O abastecimento com cartão institucional de combustível deve ser lançado no submenu `Transportes > Frota > Abastecimento > Registrar Abastecimento`, informando a quantidade de litros e o valor do cupom fiscal.",
      "O veículo retornou fora do horário de expediente da frota. Quem deve registrar? ** A guarda/portaria do campus deve anotar no livro físico de ocorrências o odômetro e horário exato. No primeiro dia útil seguinte, o operador de transportes deve efetuar o lançamento retroativo com a data/hora real de devolução."
    ],
    "resumo": "Orientar os fiscais de transportes, agentes de portaria e gestores de frota no controle operacional de liberação e recolhimento de veículos oficiais do IFAL, registrando o odômetro inicial/final, nível de combustível, checagem de integridade do veículo e conferência da lista real..."
  },
  {
    "codigo": "TUT-TRA-05",
    "modulo_id": "transporte",
    "arquivo": "TUT-TRA-05-cadastrar-multa.md",
    "titulo": "Transporte — Registro e Gestão de Multas de Trânsito",
    "caminho_sipac": "**Módulos** > **Transportes** > **Multas** > **Multa** > **Cadastrar Multa**",
    "tags": [
      "tut-tra-05",
      "sipac",
      "transporte"
    ],
    "erros": [
      "E se o condutor se recusar a pagar a multa com comprovante de trânsito em julgado? ** O processo deve ser encaminhado à Procuradoria Federal / Gestão de Pessoas para abertura de processo administrativo de ressarcimento ou desconto em folha de pagamento, com base na Lei nº 8.112/1990."
    ],
    "resumo": "Orientar os gestores de transportes do IFAL no cadastramento de **Notificações de Autuação** e **Notificações de Penalidade (Multas)** recebidas dos órgãos de trânsito (DETRAN, PRF, DNIT, SMTT), com a identificação formal do condutor infrator com base na escala de viagens registr..."
  },
  {
    "codigo": "TUT-TRA-06",
    "modulo_id": "transporte",
    "arquivo": "TUT-TRA-06-abastecimento-veiculos.md",
    "titulo": "Transporte — Gestão de Abastecimento de Veículos da Frota",
    "caminho_sipac": "",
    "tags": [
      "tut-tra-06",
      "sipac",
      "transporte"
    ],
    "erros": [
      "O motorista abasteceu em viagem de emergência com dinheiro próprio. Como registrar? ** Lance o abastecimento normalmente no SIPAC anexando a foto do cupom fiscal e indicando a modalidade *Ressarcimento de Despesa / Suprimento de Fundos*. O processo deve ser encaminhado ao setor financeiro para ressarcimento ao servidor.",
      "O cupom fiscal foi lançado com a litragem ou placa errada. Posso excluir? ** Enquanto o lote de abastecimento não tiver sido conciliado com a fatura mensal, o gestor pode acessar `Frota > Abastecimento > Listar/Alterar`, localizar o lançamento e clicar em **[Alterar]** ou **[Remover]**. Após a conciliação financeira, a exclusão é bloqueada."
    ],
    "resumo": "Orientar os gestores e fiscais de frota do Instituto Federal de Alagoas (IFAL) no registro, controle e conciliação dos **Abastecimentos de Combustíveis** (Gasolina, Etanol, Diesel S-10, GNV) realizados nos veículos oficiais, seja mediante lançamento individual de cupom fiscal com..."
  },
  {
    "codigo": "TUT-TRA-07",
    "modulo_id": "transporte",
    "arquivo": "TUT-TRA-07-gastos-manutencao-veiculos.md",
    "titulo": "Transporte — Gestão de Gastos e Manutenção da Frota",
    "caminho_sipac": "",
    "tags": [
      "tut-tra-07",
      "sipac",
      "transporte"
    ],
    "erros": [
      "O valor do orçamento superou o valor estimado inicial da OS. O que fazer? ** Se durante a desmontagem forem identificados novos defeitos ocultos, a oficina deve paralisar o serviço e emitir orçamento complementar. O gestor deve formalizar a autorização aditiva de despesa antes que as novas peças sejam instaladas.",
      "Como gerenciar a garantia de peças e serviços de manutenção? ** O SIPAC armazena a data e a quilometragem em que cada peça foi instalada. Caso a mesma peça apresente defeito prematuro dentro do prazo legal de garantia (mínimo de 90 dias pelo CDC ou prazo do contrato), o sistema alerta o gestor para exigir o reparo em garantia sem custo para o erário."
    ],
    "resumo": "Orientar os gestores e fiscais de transportes do Instituto Federal de Alagoas (IFAL) no controle das rotinas de **Manutenção Preventiva e Corretiva** e no lançamento de **Gastos com Veículos** (aquisição de peças de reposição, serviços mecânicos, elétricos, troca de pneus, alinha..."
  },
  {
    "codigo": "TUT-PRF-01",
    "modulo_id": "sigadmin_perfis",
    "arquivo": "TUT-PRF-01-conceder-permissoes-papeis-usuario.md",
    "titulo": "SIGAdmin — Concessão e Gestão de Permissões e Papéis de Acesso a Usuários",
    "caminho_sipac": "**Portal da Administração** > **Usuários** > **Consultar Usuário** > **Adicionar Permissões ao Usuário**",
    "tags": [
      "tut-prf-01",
      "sigadmin",
      "perfis"
    ],
    "erros": [
      "Qual a diferença entre um Papel com Unidade vinculada e um Papel sem Unidade (Global)? ** Papéis setoriais (ex.: `AGENTE DE PATRIMÔNIO SETORIAL`, `REQUISITANTE DE ALMOXARIFADO`) exigem a vinculação de uma unidade específica, limitando a atuação do servidor aos bens ou pedidos daquele campus ou departamento. Papéis gestores ou globais (ex.: `GESTOR DE ALMOXARIFADO`, `AUDITOR`) possuem escopo institucional em todo o IFAL e não recebem restrição de unidade.",
      "O papel foi atribuído com sucesso no SIGAdmin, mas o servidor relata que os menus continuam inacessíveis no SIPAC. ** As permissões são carregadas na memória de sessão do usuário no momento da autenticação. Para que as novas permissões passem a valer, o servidor deve obrigatoriamente efetuar **Logout (Sair)** de todos os sistemas SIG e realizar um novo login."
    ],
    "resumo": "Orientar os administradores e analistas de segurança da informação do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no procedimento de **localização de contas de usuários/servidores e concessão, alteração ou revogação de permissões e papéis de acesso** aos sistemas integrad..."
  },
  {
    "codigo": "TUT-PRF-02",
    "modulo_id": "sigadmin_perfis",
    "arquivo": "TUT-PRF-02-permissao-acesso-sistemas.md",
    "titulo": "SIGAdmin — Permissão de Acesso dos Usuários aos Sistemas (Concessão e Bloqueio Global / GRANT & REVOKE)",
    "caminho_sipac": "**Portal da Administração** > **Suporte Técnico** > **Usuários** > **Permissão de Acesso ao Sistema**",
    "tags": [
      "tut-prf-02",
      "sigadmin",
      "perfis"
    ],
    "erros": [
      "O que acontece se um usuário tiver papéis ativos no SIPAC, mas a permissão de acesso ao sistema for definida como 'REVOKE'? ** A diretiva de sistema tem precedência absoluta sobre os papéis. Se a permissão no SIPAC for `REVOKE`, o usuário será impedido de fazer login no portal do SIPAC, sendo exibida a mensagem de \"Acesso não autorizado ao sistema\", independentemente dos papéis cadastrados em seu perfil.",
      "Qual a melhor prática ao cadastrar um novo servidor efetivo no IFAL? ** Para servidores efetivos que necessitam interagir com vida funcional, ponto eletrônico e processos, selecione **Sistema: TODOS** e **Permissão: GRANT**. Em seguida, configure os papéis operacionais específicos no módulo de Usuários."
    ],
    "resumo": "Orientar a equipe de **Suporte Técnico da DTI** e administradores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no gerenciamento da **permissão de acesso global dos usuários aos sistemas informatizados** (**SIPAC**, **SIGRH**, **SIGAA**, **SIGAdmin** ou a **TODOS** os si..."
  },
  {
    "codigo": "TUT-ADM-01",
    "modulo_id": "sigadmin_unidades",
    "arquivo": "TUT-ADM-01-adicionar-remover-unidade-extra.md",
    "titulo": "SIGAdmin — Adicionar e Remover Unidades Extras ao Usuário / Servidor",
    "caminho_sipac": "**Portal da Administração** > **Gestão de Unidades** > **Responsável por Unidade** > **Adicionar/Remover Unidade Extra**",
    "tags": [
      "tut-adm-01",
      "sigadmin",
      "unidades"
    ],
    "erros": [
      "Qual a diferença entre Unidade de Lotação, Unidade de Exercício e Unidade Extra? ** A **Lotação** é a unidade de vínculo permanente do cargo do servidor (SIGRH). O **Exercício** é onde o servidor efetivamente desempenha suas atividades no dia a dia. A **Unidade Extra** é uma permissão administrativa delegada no SIGAdmin para que o servidor possa selecionar e operar sistemas em nome de outras unidades (como fiscalizar compras, emitir requisições de almoxarifado ou cadastrar processos no SIPAC).",
      "A unidade extra foi adicionada no SIGAdmin, mas o servidor relata que ela ainda não aparece no SIPAC. O que fazer? ** A sessão ativa do usuário armazena os vínculos em cache no momento do login. O servidor deve efetuar **Logout (Sair)** de todos os sistemas SIG e realizar um novo login. Se a unidade ainda não aparecer nas listas suspensas de unidades do SIPAC, verifique se o usuário possui os papéis operacionais necessários vinculados ao seu perfil."
    ],
    "resumo": "Orientar os administradores e gestores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no procedimento de vinculação e desvinculação de **Unidades Extras** a usuários e servidores da instituição.\n\nA atribuição de uma ou mais **Unidades Extras** permite que um servidor (doc..."
  },
  {
    "codigo": "TUT-ADM-02",
    "modulo_id": "sigadmin_unidades",
    "arquivo": "TUT-ADM-02-cadastrar-responsavel-unidade.md",
    "titulo": "SIGAdmin — Designação e Cadastro de Responsável por Unidade (Chefia e Direção)",
    "caminho_sipac": "**Portal da Administração** > **Gestão de Unidades** > **Responsável por Unidade** > **Listar/Alterar**",
    "tags": [
      "tut-adm-02",
      "sigadmin",
      "unidades"
    ],
    "erros": [
      "Qual a diferença prática entre Nível de Responsabilidade 'Chefe/Diretor' (C) e 'Vice' (V)? ** O titular (**Nível C**) é o destinatário principal dos despachos, pedidos de férias e relatórios de conformidade contábil/patrimonial da unidade. O substituto (**Nível V**) herda as mesmas prerrogativas de assinatura e aprovação, especialmente durante afastamentos, licenças ou férias do titular.",
      "O chefe foi cadastrado no SIGAdmin, mas os servidores da unidade continuam sem conseguir enviar solicitações para ele no SIPAC/SIGRH. ** Verifique se a **Data Inicial do Mandato** informada é igual ou anterior à data atual. Se a data de início for futura, o sistema só ativará a chefia quando atingir o dia programado. Além disso, o servidor designado deve realizar novo login para carregar os papéis de chefia em sua sessão."
    ],
    "resumo": "Orientar os gestores e administradores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no processo de **localização de unidades administrativas/acadêmicas e cadastramento de responsáveis formais (Chefes, Diretores, Coordenadores e Vices/Substitutos)**.\n\nA designação de che..."
  }
];
window.CONFIG_CATALOGO = {
  "sistemas": [
    {
      "id": "SIPAC",
      "sigla": "SIPAC",
      "nome": "SIPAC — Sistema Integrado de Patrimônio, Administração e Contratos",
      "descricao": "Gestão de patrimônio móvel, compras, contratos, orçamento, transporte e almoxarifado do IFAL.",
      "caminho_relativo": "Tutorial/SIPAC/",
      "ativo": true
    },
    {
      "id": "SIGRH",
      "sigla": "SIGRH",
      "nome": "SIGRH — Sistema Integrado de Gestão de Recursos Humanos",
      "descricao": "Gestão da vida funcional, férias, ponto eletrônico, capacitações e progressões funcionais.",
      "caminho_relativo": "Tutorial/SIGRH/",
      "ativo": false
    },
    {
      "id": "SIGADMIN",
      "sigla": "SIGADMIN",
      "nome": "SIGADMIN — Sistema Integrado de Gestão da Administração e Comunicação",
      "descricao": "Módulo administrativo central para gestão de permissões, perfis, unidades e hierarquias.",
      "caminho_relativo": "Tutorial/SIGADMIN/",
      "ativo": true
    },
    {
      "id": "SUAP",
      "sigla": "SUAP",
      "nome": "SUAP — Sistema Unificado de Administração Pública",
      "descricao": "Plataforma de apoio a processos acadêmicos, pesquisa, extensão e assistência estudantil.",
      "caminho_relativo": "Tutorial/SUAP/",
      "ativo": true
    }
  ],
  "modulos": [
    {
      "id": "patrimonio",
      "sistema_id": "SIPAC",
      "nome": "Patrimônio Móvel",
      "caminho_relativo": "Patrimonio/",
      "descricao": "Gestão, tombamento, transferências, inventário e RMB de bens permanentes."
    },
    {
      "id": "transporte",
      "sistema_id": "SIPAC",
      "nome": "Transporte",
      "caminho_relativo": "Transporte/",
      "descricao": "Gestão da frota institucional, reservas de veículos, escalas de motoristas e multas."
    },
    {
      "id": "almoxarifado",
      "sistema_id": "SIPAC",
      "nome": "Almoxarifado",
      "caminho_relativo": "Almoxarifado/",
      "descricao": "Gestão de estoque de materiais de consumo, requisições, fornecimento e entradas por NF."
    },
    {
      "id": "catalogo",
      "sistema_id": "SIPAC",
      "nome": "Catálogo de Materiais",
      "caminho_relativo": "Catalogo/",
      "descricao": "Padronização e cadastro de materiais e itens permanentes/consumo alinhados ao CATMAT."
    },
    {
      "id": "compras",
      "sistema_id": "SIPAC",
      "nome": "Compras de Materiais",
      "caminho_relativo": "Compras/",
      "descricao": "Processos de compra direta, dispensa de licitação e cotações de preços."
    },
    {
      "id": "licitacao",
      "sistema_id": "SIPAC",
      "nome": "Licitação",
      "caminho_relativo": "Licitacao/",
      "descricao": "Editais, pregões e certames licitatórios."
    },
    {
      "id": "registro_preco",
      "sistema_id": "SIPAC",
      "nome": "Registro de Preço",
      "caminho_relativo": "RegistroPreco/",
      "descricao": "Atas de registro de preço e adesões a atas (carona)."
    },
    {
      "id": "contratos",
      "sistema_id": "SIPAC",
      "nome": "Contratos",
      "caminho_relativo": "Contratos/",
      "descricao": "Gestão e fiscalização de instrumentos contratuais e termos aditivos."
    },
    {
      "id": "liquidacao",
      "sistema_id": "SIPAC",
      "nome": "Liquidação de Despesa",
      "caminho_relativo": "Liquidacao/",
      "descricao": "Atesto de serviços, recebimento e liquidação contábil de notas fiscais."
    },
    {
      "id": "orcamento",
      "sistema_id": "SIPAC",
      "nome": "Orçamento",
      "caminho_relativo": "Orcamento/",
      "descricao": "Dotação orçamentária, descentralização e emissão de empenhos no SIAFI."
    },
    {
      "id": "protocolo",
      "sistema_id": "SIPAC",
      "nome": "Protocolo",
      "caminho_relativo": "Protocolo/",
      "descricao": "Autuação, despacho e tramitação de processos administrativos eletrônicos."
    },
    {
      "id": "sigrh_ferias",
      "sistema_id": "SIGRH",
      "nome": "Férias",
      "caminho_relativo": "Ferias/",
      "descricao": "Programação, parcelamento e alteração de férias de servidores."
    },
    {
      "id": "sigrh_ponto",
      "sistema_id": "SIGRH",
      "nome": "Frequência e Ponto Eletrônico",
      "caminho_relativo": "Ponto/",
      "descricao": "Espelho de ponto, compensação de banco de horas e abonos."
    },
    {
      "id": "sigrh_progressao",
      "sistema_id": "SIGRH",
      "nome": "Progressão Funcional",
      "caminho_relativo": "Progressao/",
      "descricao": "Avaliação de desempenho e progressão por capacitação ou mérito."
    },
    {
      "id": "sigrh_afastamentos",
      "sistema_id": "SIGRH",
      "nome": "Afastamentos e Concessões",
      "caminho_relativo": "Afastamentos/",
      "descricao": "Licenças médicas, capacitação e afastamentos legais."
    },
    {
      "id": "sigrh_dependentes",
      "sistema_id": "SIGRH",
      "nome": "Cadastro de Dependentes",
      "caminho_relativo": "Dependentes/",
      "descricao": "Inclusão de dependentes para fins de previdência e imposto de renda."
    },
    {
      "id": "sigadmin_perfis",
      "sistema_id": "SIGADMIN",
      "nome": "Permissões e Perfis de Acesso",
      "caminho_relativo": "Perfis/",
      "descricao": "Concessão, auditoria e revogação de perfis de usuários nos sistemas."
    },
    {
      "id": "sigadmin_unidades",
      "sistema_id": "SIGADMIN",
      "nome": "Gestão de Unidades e Chefias",
      "caminho_relativo": "Unidades/",
      "descricao": "Cadastro de setores, portarias de chefia e centros de custo."
    },
    {
      "id": "sigadmin_hierarquia",
      "sistema_id": "SIGADMIN",
      "nome": "Hierarquia Organizacional",
      "caminho_relativo": "Hierarquia/",
      "descricao": "Organograma e árvore de subordinação das unidades administrativas."
    },
    {
      "id": "suap_ensino",
      "sistema_id": "SUAP",
      "nome": "Ensino",
      "caminho_relativo": "Ensino/",
      "descricao": "Gestão acadêmica integral, cursos, matrizes curriculares, diários eletrônicos, turmas, notas, frequências, PIT/RIT e diplomas."
    },
    {
      "id": "suap_pesquisa",
      "sistema_id": "SUAP",
      "nome": "Pesquisa e Inovação",
      "caminho_relativo": "Pesquisa/",
      "descricao": "Submissão e acompanhamento de editais de pesquisa, bolsas PIBIC, currículos Lattes/CNPq, laboratórios, editora e patentes/INPI."
    },
    {
      "id": "suap_extensao",
      "sistema_id": "SUAP",
      "nome": "Extensão",
      "caminho_relativo": "Extensao/",
      "descricao": "Projetos e editais de extensão, estágios, convênios de cooperação, cadastro de egressos e demandas da comunidade."
    },
    {
      "id": "suap_rh",
      "sistema_id": "SUAP",
      "nome": "Gestão de Pessoas",
      "caminho_relativo": "GestaoPessoas/",
      "descricao": "Ponto eletrônico, Programa de Gestão e Desempenho (PGD), férias, desenvolvimento na carreira, progressão e assentamento funcional."
    },
    {
      "id": "suap_admin",
      "sistema_id": "SUAP",
      "nome": "Administração",
      "caminho_relativo": "Administracao/",
      "descricao": "Gestão de almoxarifado, patrimônio, frota e viagens, contratos, compras, orçamento, agendamento de salas e chaves."
    },
    {
      "id": "suap_institucional",
      "sistema_id": "SUAP",
      "nome": "Documentos e Processos Eletrônicos",
      "caminho_relativo": "GestaoInstitucional/",
      "descricao": "Documentos Eletrônicos, Processos Eletrônicos (Processos, Consultas, Tramitação), assinatura ICP-Brasil e Gestão Institucional."
    },
    {
      "id": "suap_social",
      "sistema_id": "SUAP",
      "nome": "Serviço Social e Assistência Estudantil",
      "caminho_relativo": "ServicoSocial/",
      "descricao": "Programas sociais, editais de auxílios estudantis, questionário socioeconômico, atendimentos do serviço social e controle de refeições (RU)."
    },
    {
      "id": "suap_saude",
      "sistema_id": "SUAP",
      "nome": "Saúde e Qualidade de Vida",
      "caminho_relativo": "Saude/",
      "descricao": "Prontuário clínico eletrônico (médico, enfermagem, odontologia, nutrição e psicologia), atestados, exames e cartão vacinal."
    },
    {
      "id": "suap_comunicacao",
      "sistema_id": "SUAP",
      "nome": "Comunicação Social",
      "caminho_relativo": "Comunicacao/",
      "descricao": "Gestão de eventos institucionais, inscrições online, credenciamento, certificação digital, enquetes, clipping e banners."
    },
    {
      "id": "suap_ti",
      "sistema_id": "SUAP",
      "nome": "Tecnologia da Informação",
      "caminho_relativo": "TI/",
      "descricao": "Catálogo digital de serviços de TI, chamados, inventário de máquinas, autenticação LDAP e credenciais de rede Wi-Fi/Eduroam."
    }
  ],
  "tutoriais": [
    {
      "codigo": "TUT-ENS-01",
      "modulo_id": "suap_ensino",
      "arquivo": "TUT-ENS-01-diario-eletronico-frequencia-notas.md",
      "titulo": "SUAP Ensino — Diário Eletrônico: Registro de Aulas, Frequência e Lançamento de Notas",
      "caminho_sipac": "**Ensino** > **Turmas e Diários** > **Meus Diários**",
      "tags": [
        "tut-ens-01",
        "suap",
        "ensino"
      ],
      "erros": [
        "O diário não aparece na lista 'Meus Diários' do professor. O que fazer? ** Entre em contato com a Coordenação de Curso ou Registro Acadêmico para verificar se a distribuição de carga horária e a vinculação do docente à turma no SUAP foram formalizadas no sistema.",
        "Como retificar uma nota de aluno após a finalização do diário? ** Após a finalização do diário eletrônico, qualquer alteração exige a solicitação formal de reabertura de diário à Diretoria de Ensino do Campus, acompanhada de justificativa pedagógica."
      ],
      "resumo": "Orientar o corpo docente do Instituto Federal de Alagoas (IFAL) no uso do **Diário Eletrônico no SUAP**, abrangendo o registro dos conteúdos ministrados nas aulas, lançamento diário ou periódico da frequência dos estudantes e registro das avaliações e notas/conceitos parciais e f..."
    },
    {
      "codigo": "TUT-DOC-01",
      "modulo_id": "suap_institucional",
      "arquivo": "TUT-DOC-01-processo-eletronico-suap.md",
      "titulo": "SUAP Documentos Eletrônicos — Processos Eletrônicos: Abertura, Adição de Documentos e Tramitação",
      "caminho_sipac": "**Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos**",
      "tags": [
        "tut-doc-01",
        "suap",
        "gestaoinstitucional"
      ],
      "erros": [
        "Onde localizo a tela principal de Processos Eletrônicos no menu do SUAP? ** No menu esquerdo do SUAP, expanda a opção **Documentos Eletrônicos**, clique no submenu **Processos Eletrônicos** e em seguida em **Processos** (`/admin/processo_eletronico/processo/?opcao=1`).",
        "Por que não consigo encaminhar o processo após adicionar uma minuta? ** O SUAP bloqueia o trâmite de processos que possuam documentos internos pendentes de assinatura ou em modo rascunho. Certifique-se de que todos os documentos anexados estejam finalizados e assinados antes de clicar em **Encaminhar**."
      ],
      "resumo": "Orientar os servidores do Instituto Federal de Alagoas (IFAL) na consulta, autuação (abertura), instrução documental e tramitação de **Processos Eletrônicos no SUAP**, acessando o menu real do sistema (`Documentos Eletrônicos` > `Processos Eletrônicos` > `Processos`).\n\nO módulo d..."
    },
    {
      "codigo": "TUT-DOC-02",
      "modulo_id": "suap_institucional",
      "arquivo": "TUT-DOC-02-apensamento-processos-suap.md",
      "titulo": "SUAP Documentos Eletrônicos — Apensamento de Processos Eletrônicos: Regras, Tramitação Conjunta, Desapensação e Emissão de PDF",
      "caminho_sipac": "**Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** > **Visualizar Processo** > **Aba Processos Relacionados, Anexados e Apensados**",
      "tags": [
        "tut-doc-02",
        "suap",
        "gestaoinstitucional"
      ],
      "erros": [
        "Apensei dois processos ao processo principal, mas ao gerar o PDF do processo principal os documentos dos processos apensados não saíram juntos no mesmo PDF. Isso é um erro do SUAP? ** Não é erro. No SUAP, o **Apensamento** mantém a independência física e documental de cada processo (união temporária apenas para tramitarem juntos). Por isso, o PDF gerado no processo principal contém apenas as peças dele mesmo. Para baixar o PDF dos processos apensados, clique sobre o número de cada processo apensado na aba *Processos Relacionados, Anexados e Apensados* e clique em **Imprimir Processo Completo (PDF)** em cada um deles. Se o objetivo for fundir definitivamente as peças em um único processo de forma irreversível, o procedimento arquivístico correto é a **Anexação** (*Anexar Processo*).",
        "Ao tentar pesquisar o número do processo para apensar, ele não aparece na lista ou exibe erro de validação. O que verificar? ** Verifique os 4 requisitos obrigatórios do SUAP: (1) O processo que você quer apensar já foi **recebido** no mesmo setor em que se encontra o processo principal? (2) Ambos estão com status **Em trâmite**? (3) Ambos possuem o mesmo **Nível de Acesso** (ex.: ambos Públicos ou ambos Restritos)? (4) Existe alguma solicitação de juntada ou despacho pendente de assinatura em algum deles? Regularize o item pendente e tente novamente."
      ],
      "resumo": "Orientar de forma completa os servidores do Instituto Federal de Alagoas (IFAL) sobre o **Apensamento de Processos Eletrônicos no SUAP**, abrangendo:\n1. O conceito arquivístico e jurídico de **Apensação** versus **Anexação** e **Relacionamento**;\n2. Todas as **regras de validação..."
    },
    {
      "codigo": "TUT-DOC-03",
      "modulo_id": "suap_institucional",
      "arquivo": "TUT-DOC-03-anexacao-processos-suap.md",
      "titulo": "SUAP Documentos Eletrônicos — Anexação de Processos Eletrônicos (Juntada por Anexação): Embasamento Teórico, Regras, Efeitos e Emissão de PDF Unificado",
      "caminho_sipac": "**Documentos Eletrônicos** > **Processos Eletrônicos** > **Processos** > **Visualizar Processo** > **Aba Processos Apensados, Anexados e Relacionados** > **Processos Anexados**",
      "tags": [
        "tut-doc-03",
        "suap",
        "gestaoinstitucional"
      ],
      "erros": [
        "O processo que preciso anexar já estava apensado ao processo principal e não aparece na busca de Anexação. Como resolver? ** O SUAP impede anexar um processo enquanto ele estiver com vínculo de apensamento ativo. Acesse a aba *Processos Apensados, Anexados e Relacionados* > acordeão **Processos Apensados**, clique primeiro no botão vermelho **[Desapensar Processo]** informando na justificativa *\"A ser anexado ao presente processo por se tratar de continuidade\"*. Assim que ele for desapensado, expanda o acordeão **Processos Anexados**, clique em **[Anexar Processo]** e selecione-o normalmente.",
        "Anexei um processo por engano em vez de apensar. Como faço para desanexar no SUAP? ** Por determinação normativa federal (Portaria Interministerial nº 1.677/2015), a Juntada por Anexação é **definitiva e irreversível**, não existindo botão de *\"Desanexar\"* para os usuários na interface do SUAP. Caso tenha ocorrido erro material grave devidamente justificado pela chefia do setor, deve-se abrir chamado técnico junto ao suporte do SUAP / DTI informando os números de ambos os processos e anexando despacho formal de solicitação."
      ],
      "resumo": "Orientar de forma completa os servidores do Instituto Federal de Alagoas (IFAL) na realização da **Anexação de Processos Eletrônicos (Juntada por Anexação) no SUAP**, detalhando:\n1. O **embasamento teórico, arquivístico e jurídico** que rege a juntada definitiva de processos na A..."
    },
    {
      "codigo": "TUT-RH-01",
      "modulo_id": "suap_rh",
      "arquivo": "TUT-RH-01-ponto-eletronico-frequencia.md",
      "titulo": "SUAP Gestão de Pessoas — Registro e Acompanhamento do Ponto Eletrônico",
      "caminho_sipac": "**Gestão de Pessoas** > **Ponto Eletrônico** > **Meu Ponto**",
      "tags": [
        "tut-rh-01",
        "suap",
        "gestaopessoas"
      ],
      "erros": [
        "Qual o prazo para envio de atestado médico pelo SUAP? ** Conforme a legislação federal e a regulamentação do IFAL, atestados de saúde devem ser submetidos no sistema no prazo máximo de até 5 (cinco) dias úteis a contar do início do afastamento.",
        "O que fazer se a chefia imediata rejeitar uma justificativa de ponto? ** O servidor receberá notificação pelo SUAP informando o motivo da recusa. O servidor poderá retificar as informações ou anexar documentação complementar e submeter novamente para apreciação."
      ],
      "resumo": "Orientar os servidores do Instituto Federal de Alagoas (IFAL) no registro diário de entradas e saídas, acompanhamento do espelho mensal de frequência, envio de justificativas de ausência e solicitação de abonos ou compensação de banco de horas no **Ponto Eletrônico do SUAP**.\n\nO ..."
    },
    {
      "codigo": "TUT-RH-02",
      "modulo_id": "suap_rh",
      "arquivo": "TUT-RH-02-progressao-funcional-desempenho.md",
      "titulo": "SUAP Gestão de Pessoas — Progressão Funcional por Desempenho (TAE): Criação de Requerimento, Anexação de Avaliações e Tramitação do Processo para a CGP",
      "caminho_sipac": "**Início** > **Requerimentos** > **Adicionar Requerimento** > **Gerar Processo Eletrônico** > **Tramitação para CGP / CDP**",
      "tags": [
        "tut-rh-02",
        "suap",
        "gestaopessoas"
      ],
      "erros": [
        "Criei e salvei o Requerimento `#0813` e anexei os 4 PDFs, mas ainda não aparece nenhum número de processo. A CGP já consegue ver meu pedido? ** **Ainda não.** Enquanto o requerimento estiver apenas salvo com o status amarelo *Iniciado*, ele permanece em rascunho apenas com o servidor. É obrigatório clicar no botão verde **[Gerar Processo Eletrônico]**, informar sua senha, escolher a **CGP** do Campus (ou `CDP/REIT` na Reitoria) como **Setor de Destino** e clicar em **[Enviar]**. Só então o **Processo Eletrônico** (ex.: `23041.037482/2026-10`) é criado e efetivamente enviado à CGP.",
        "Posso anexar as fichas de `avaliacao.ifal.edu.br` sem assinatura ou assinadas apenas por mim? ** **Não.** Todos os 4 arquivos (`IACT.pdf`, `IADE.pdf`, `IADF-I.pdf` e `IADF-II.pdf`) devem estar assinados via **gov.br**. Em especial, a avaliação de desempenho feita pela **chefia imediata** precisa obrigatoriamente estar assinada eletronicamente pelo próprio chefe imediato para ter validade na análise da CGP."
      ],
      "resumo": "Orientar os servidores Técnico-Administrativos em Educação (TAE) do Instituto Federal de Alagoas (IFAL) sobre o procedimento completo de solicitação da **Progressão Funcional por Desempenho** no **SUAP**, utilizando como referência prática os dados do **Requerimento `#0813`** e d..."
    },
    {
      "codigo": "TUT-ALM-01",
      "modulo_id": "almoxarifado",
      "arquivo": "TUT-ALM-01-requisicao-material.md",
      "titulo": "Almoxarifado — Requisição de Material de Consumo",
      "caminho_sipac": "**Portal Administrativo** > **Requisições** > **Material** > **Almoxarifado** > **Cadastrar Requisição**",
      "tags": [
        "tut-alm-01",
        "sipac",
        "almoxarifado"
      ],
      "erros": [
        "Posso alterar ou cancelar a requisição após o envio? ** Enquanto a requisição estiver com status *ENVIADA* (antes de iniciar o atendimento pelo almoxarife), você pode cancelá-la em `Portal Administrativo > Requisições > Minhas Requisições > Cancelar`. Após o início da separação (status *EM ATENDIMENTO*), o cancelamento só pode ser feito pelo gestor do almoxarifado.",
        "Por que determinado item que sempre existiu não aparece na busca? ** O item pode estar com estoque zerado no almoxarifado ou em processo de reposição/licitação. Nesse caso, entre em contato com a equipe de compras para verificar a previsão de nova compra pública."
      ],
      "resumo": "Orientar os servidores lotados nos setores e campi do IFAL sobre o procedimento de elaboração e envio de **Requisição de Material de Consumo** diretamente ao Almoxarifado Central ou Setorial, permitindo solicitar itens em estoque para manutenção das atividades administrativas, ac..."
    },
    {
      "codigo": "TUT-ALM-02",
      "modulo_id": "almoxarifado",
      "arquivo": "TUT-ALM-02-atendimento-requisicao.md",
      "titulo": "Almoxarifado — Atendimento de Requisições e Baixa de Estoque",
      "caminho_sipac": "**Módulos** > **Almoxarifado** > **Requisições** > **Atender Requisições**",
      "tags": [
        "tut-alm-02",
        "sipac",
        "almoxarifado"
      ],
      "erros": [
        "O que acontece com a quantidade que não foi atendida em um pedido parcial? ** O saldo não atendido é cancelado automaticamente pelo SIPAC, não gerando pendência de entrega futura (backorder). Caso a unidade ainda necessite do material quando houver reposição de estoque, ela deverá emitir uma nova requisição.",
        "O requisitante não compareceu para retirar o material após a separação. Como proceder? ** Se os materiais não forem retirados no prazo regulamentar do IFAL (geralmente 5 dias úteis), o almoxarife deve utilizar a ação **Cancelar Separação / Estornar**, devolvendo os itens ao saldo disponível das prateleiras."
      ],
      "resumo": "Orientar os servidores responsáveis pela gestão de almoxarifados do IFAL na triagem, conferência de estoque, separação física, atendimento total ou parcial e entrega com emissão do **Termo de Recebimento de Materiais**, garantindo a conciliação automática do estoque contábil e fí..."
    },
    {
      "codigo": "TUT-ALM-03",
      "modulo_id": "almoxarifado",
      "arquivo": "TUT-ALM-03-entrada-materiais-estoque.md",
      "titulo": "Almoxarifado — Entrada de Materiais por Nota Fiscal e Regularização de Estoque",
      "caminho_sipac": "**Módulos** > **Almoxarifado** > **Entradas** > **Cadastrar Entrada por Nota Fiscal**",
      "tags": [
        "tut-alm-03",
        "sipac",
        "almoxarifado"
      ],
      "erros": [
        "O que fazer se o valor unitário da nota fiscal divergir em centavos do valor do empenho? ** O sistema SIPAC possui trava de conciliação fiscal com o SIAFI. Diferenças de centavos por arredondamento devem ser informadas no campo de *Ajuste de Arredondamento* do formulário para que o valor total bata rigorosamente com o documento fiscal.",
        "Um material permanente foi entregue junto com materiais de consumo na mesma nota. Como registrar? ** A nota deve ter seus itens desmembrados: os itens de consumo dão entrada pelo módulo de Almoxarifado (`TUT-ALM-03`), enquanto os itens permanentes dão entrada pelo módulo de Patrimônio Móvel (`TUT-PAT-01`)."
      ],
      "resumo": "Orientar os gestores de almoxarifado do IFAL no procedimento de **Entrada de Materiais de Consumo** decorrentes de entrega por fornecedores mediante Nota Fiscal Eletrônica (NF-e) vinculada a Empenho/Contrato, bem como a realização de **Ajustes de Regularização e Inventário** de e..."
    },
    {
      "codigo": "TUT-CAT-01",
      "modulo_id": "catalogo",
      "arquivo": "TUT-CAT-01-consulta-cadastro-material.md",
      "titulo": "Catálogo de Materiais — Consulta e Solicitação de Cadastro de Material (CATMAT)",
      "caminho_sipac": "",
      "tags": [
        "tut-cat-01",
        "sipac",
        "catalogo"
      ],
      "erros": [
        "Posso colocar o nome de uma marca específica na denominação do material? ** Conforme a legislação federal de licitações, é terminantemente proibido indicar marcas na especificação padrão, salvo se houver padronização formal prévia aprovada pelo Conselho Superior ou laudo técnico de incompatibilidade devidamente fundamentado.",
        "O que fazer se meu pedido de cadastro for devolvido com pendência de especificação? ** Acesse `Portal Administrativo > Requisições > Material > Acompanhar Minhas Solicitações`, abra a solicitação, leia o despacho técnico do gestor, complemente os detalhes técnicos exigidos e clique em **[Reenviar para Análise]**."
      ],
      "resumo": "Orientar os servidores do IFAL na pesquisa e consulta de materiais permanentes e de consumo no Catálogo Geral do SIPAC (alinhado ao CATMAT/SIASG do Governo Federal) e, caso o item desejado não exista ou exija especificações técnicas novas, instruir a abertura formal de **Solicita..."
    },
    {
      "codigo": "TUT-CMP-01",
      "modulo_id": "compras",
      "arquivo": "TUT-CMP-01-requisicao-compra.md",
      "titulo": "Compras — Cadastro de Requisição de Compra e DFD",
      "caminho_sipac": "",
      "tags": [
        "tut-cmp-01",
        "sipac",
        "compras"
      ],
      "erros": [],
      "resumo": "Orientar os servidores dos setores acadêmicos e administrativos do Instituto Federal de Alagoas (IFAL) no cadastramento da **Requisição de Compra**, incorporando as diretrizes da Lei nº 14.133/2021 (Nova Lei de Licitações) relativas à formalização do **Documento de Formalização d..."
    },
    {
      "codigo": "TUT-CMP-02",
      "modulo_id": "compras",
      "arquivo": "TUT-CMP-02-consolidar-compras.md",
      "titulo": "Compras — Consolidação do Plano de Compras e Agrupamento de Demandas",
      "caminho_sipac": "",
      "tags": [
        "tut-cmp-02",
        "sipac",
        "compras"
      ],
      "erros": [],
      "resumo": "Capacitar a equipe da Coordenadoria de Compras da Pró-Reitoria de Administração (PROAD/IFAL) no agrupamento e consolidação das requisições de compras avulsas enviadas pelos diversos campi e pró-reitorias, permitindo:\n1. **Ganho de Escala Econômica:** Agrupar itens homogêneos de m..."
    },
    {
      "codigo": "TUT-CON-01",
      "modulo_id": "contratos",
      "arquivo": "TUT-CON-01-cadastro-contrato.md",
      "titulo": "Contratos — Cadastro de Contrato e Portaria de Fiscalização",
      "caminho_sipac": "",
      "tags": [
        "tut-con-01",
        "sipac",
        "contratos"
      ],
      "erros": [],
      "resumo": "Orientar os servidores da Coordenadoria de Contratos da Pró-Reitoria de Administração (PROAD/IFAL) no cadastramento formal do **Contrato Administrativo** no SIPAC, cobrindo:\n1. **Vinculação à Licitação ou Dispensa de Origem:** Importação dos dados da homologação (`TUT-LIC-02`) e ..."
    },
    {
      "codigo": "TUT-CON-02",
      "modulo_id": "contratos",
      "arquivo": "TUT-CON-02-aditivo-apostilamento.md",
      "titulo": "Contratos — Registro de Termo Aditivo e Apostilamento",
      "caminho_sipac": "",
      "tags": [
        "tut-con-02",
        "sipac",
        "contratos"
      ],
      "erros": [],
      "resumo": "Orientar a Coordenadoria de Gestão de Contratos do Instituto Federal de Alagoas (IFAL) no registro e formalização das alterações contratuais no SIPAC, distinguindo adequadamente as duas modalidades legais:\n1. **Termo Aditivo (TA):** Modificações substanciais bilaterais que exigem..."
    },
    {
      "codigo": "TUT-LIC-01",
      "modulo_id": "licitacao",
      "arquivo": "TUT-LIC-01-formalizacao-licitacao.md",
      "titulo": "Licitação — Formalização de Processo Licitatório e Edital",
      "caminho_sipac": "",
      "tags": [
        "tut-lic-01",
        "sipac",
        "licitacao"
      ],
      "erros": [],
      "resumo": "Orientar os agentes de contratação, pregoeiros e a equipe de licitações do Instituto Federal de Alagoas (IFAL) na autuação e formalização do processo licitatório no SIPAC, cobrindo:\n1. **Vinculação do Processo de Compra Consolidado:** Importação dos lotes e itens gerados em `TUT-..."
    },
    {
      "codigo": "TUT-LIC-02",
      "modulo_id": "licitacao",
      "arquivo": "TUT-LIC-02-julgamento-propostas.md",
      "titulo": "Licitação — Cadastro e Julgamento de Propostas",
      "caminho_sipac": "",
      "tags": [
        "tut-lic-02",
        "sipac",
        "licitacao"
      ],
      "erros": [],
      "resumo": "Orientar os pregoeiros, agentes de contratação e membros da comissão de licitação do Instituto Federal de Alagoas (IFAL) no registro do resultado da sessão pública do certame, abrangendo:\n1. **Lançamento das Propostas Finais dos Licitantes:** Registro dos valores vencedores obtid..."
    },
    {
      "codigo": "TUT-LIQ-01",
      "modulo_id": "liquidacao",
      "arquivo": "TUT-LIQ-01-atesto-nota-fiscal.md",
      "titulo": "Liquidação de Despesas — Atesto de Nota Fiscal / Fatura",
      "caminho_sipac": "",
      "tags": [
        "tut-liq-01",
        "sipac",
        "liquidacao"
      ],
      "erros": [],
      "resumo": "Orientar fiscais de contratos, comissões de recebimento e servidores do Instituto Federal de Alagoas (IFAL) no cadastramento das Notas Fiscais (NF-e, NFS-e) ou faturas apresentadas por fornecedores e prestadores de serviços, emitindo o **Termo de Atesto Formal da Despesa** em con..."
    },
    {
      "codigo": "TUT-LIQ-02",
      "modulo_id": "liquidacao",
      "arquivo": "TUT-LIQ-02-liquidar-despesa.md",
      "titulo": "Liquidação de Despesas — Liquidação e Envio para Pagamento",
      "caminho_sipac": "",
      "tags": [
        "tut-liq-02",
        "sipac",
        "liquidacao"
      ],
      "erros": [],
      "resumo": "Orientar os servidores da Coordenadoria de Contabilidade e Finanças (CCF) do Instituto Federal de Alagoas (IFAL) no processamento contábil da liquidação da despesa pública, compreendendo:\n1. **Conferência Documental Obrigatória:** Atesto do fiscal, certidões negativas de débito d..."
    },
    {
      "codigo": "TUT-ORC-01",
      "modulo_id": "orcamento",
      "arquivo": "TUT-ORC-01-consulta-dotacao.md",
      "titulo": "Orçamento — Consulta de Dotação e Execução Orçamentária",
      "caminho_sipac": "",
      "tags": [
        "tut-orc-01",
        "sipac",
        "orcamento"
      ],
      "erros": [],
      "resumo": "Capacitar gestores de centros de custos, diretores de campus, pró-reitores e servidores do Instituto Federal de Alagoas (IFAL) no acompanhamento tempestivo da execução orçamentária de sua unidade de exercício, permitindo consultar:\n1. **Dotação Inicial e Atualizada:** Créditos au..."
    },
    {
      "codigo": "TUT-ORC-02",
      "modulo_id": "orcamento",
      "arquivo": "TUT-ORC-02-descentralizacao-credito.md",
      "titulo": "Orçamento — Descentralização e Remanejamento Orçamentário",
      "caminho_sipac": "",
      "tags": [
        "tut-orc-02",
        "sipac",
        "orcamento"
      ],
      "erros": [],
      "resumo": "Orientar os operadores da Diretoria de Planejamento e Orçamento (DPO) e gestores orçamentários do Instituto Federal de Alagoas (IFAL) nos processos de:\n1. **Remanejamento Interno de Recursos:** Transferência de créditos orçamentários entre diferentes unidades acadêmicas/administr..."
    },
    {
      "codigo": "TUT-PAT-01",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-01-tombamento-manual.md",
      "titulo": "Patrimônio Móvel — Tombamento Manual de Bens Móveis (Outros Tipos de Entrada)",
      "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Tombar Bens** > **Outros Tipos de Entrada**",
      "tags": [
        "tut-pat-01",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "O que fazer se a unidade de destino não tiver chefia cadastrada no SIPAC? ** O SIPAC não permite a emissão de Termo de Responsabilidade sem um titular designado. Solicite ao setor de Gestão de Pessoas (DGP/DTI) a atualização da portaria de chefia da unidade antes de concluir o tombamento.",
        "Errei o valor ou a descrição após clicar em [Confirmar]. Posso alterar? ** Após a confirmação, o bem já está tombado. Alterações de denominação ou descritores podem ser feitas em: `Patrimônio Móvel > Bens > Alterar Bem`. Caso tenha havido erro de quantidade ou entrada indevida, deve ser formalizado processo de estorno ou anulação junto à Coordenação de Patrimônio."
      ],
      "resumo": "Orientar o procedimento de cadastramento e tombamento manual de bens móveis permanentes incorporados ao patrimônio oficial do Instituto Federal de Alagoas (IFAL) que não decorram de compras diretas com nota fiscal ordinária emitida via almoxarifado/compras, tais como: **doações, ..."
    },
    {
      "codigo": "TUT-PAT-02",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-02-transferencia-bens.md",
      "titulo": "Patrimônio Móvel — Transferência e Movimentação de Bens Móveis",
      "caminho_sipac": "",
      "tags": [
        "tut-pat-02",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "O bem já foi entregue fisicamente no outro setor, mas ainda consta no inventário da minha unidade. O que fazer? ** Isso ocorre porque a unidade de destino ainda não realizou o *Recebimento* no SIPAC. Contate a chefia do setor recebedor e solicite a homologação em `Movimentações > Bens > Receber Bens Enviados`.",
        "A localidade (sala/laboratório) para onde quero enviar o bem não aparece na lista de opções. Como proceder? ** Acesse `Patrimônio Móvel > Localidades > Cadastrar Localidade` (ou solicite à chefia do setor correspondente o cadastro prévio da sala antes de realizar a transferência)."
      ],
      "resumo": "Formalizar no SIPAC todas as mudanças na localização física, custódia e responsabilidade legal sobre bens móveis permanentes do IFAL. \n\nO módulo contempla quatro operações fundamentais:\n1. **Transferência entre Unidades:** Mudança de um bem para outro setor ou campus em caráter d..."
    },
    {
      "codigo": "TUT-PAT-03",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-03-inventario-bens.md",
      "titulo": "Patrimônio Móvel — Consulta Geral, Inventário da Unidade & Levantamento Patrimonial",
      "caminho_sipac": "",
      "tags": [
        "tut-pat-03",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "O sistema recusa o número de tombamento informado alegando formato inválido. Por quê? ** O SIPAC adota o padrão de **10 dígitos** numéricos para os tombos. Se a plaqueta tiver menos dígitos na impressão física, preencha com zeros à esquerda (ex.: a plaqueta impressa `54321` deve ser digitada como `0000054321`).",
        "Encontrei na minha sala um bem pertencente a outro setor. Devo bipar no meu levantamento? ** Sim, informe a presença dele. O SIPAC apontará a divergência de unidade de origem. Em seguida, solicite à chefia do setor de origem a formalização da transferência no sistema via `TUT-PAT-02`."
      ],
      "resumo": "Orientar os procedimentos de consulta ao histórico de bens, extração do relatório oficial de inventário da unidade e execução do levantamento patrimonial físico (*in loco*) no SIPAC, permitindo a conciliação entre o acervo sistêmico e a realidade física dos bens permanentes aloca..."
    },
    {
      "codigo": "TUT-PAT-04",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-04-cancelar-tombamento.md",
      "titulo": "Patrimônio Móvel — Cancelamento de Tombamento de Bens Móveis",
      "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Cancelar Tombamento**",
      "tags": [
        "tut-pat-04",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "O sistema impede o cancelamento informando: \"O bem possui movimentações registradas\". O que fazer? ** Acesse `Patrimônio Móvel > Movimentações > Bens > Estornar Movimentação` e cancele as transferências intermediárias até que o bem retorne à unidade original de tombamento.",
        "O que acontece com o saldo financeiro do bem cancelado? ** O valor contábil original é lançado automaticamente na coluna de estornos/saídas do RMB do mês corrente."
      ],
      "resumo": "Orientar os procedimentos operacionais para a anulação definitiva de tombamento de bens cadastrados indevidamente no sistema."
    },
    {
      "codigo": "TUT-PAT-05",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-05-reativar-tombamento.md",
      "titulo": "Patrimônio Móvel — Reativação de Tombamento de Bens Móveis",
      "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Bens** > **Tombamento** > **Reativar Tombamento**",
      "tags": [
        "tut-pat-05",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "O número de tombamento muda após a reativação? ** **Não.** O SIPAC mantém exatamente o mesmo número de tombamento histórico original, preservando toda a rastreabilidade contábil e documental do bem.",
        "O que acontece com a depreciação acumulada do bem? ** O sistema recalcula o valor contábil líquido atualizado considerando a vida útil remanescente do bem a partir da data de reativação."
      ],
      "resumo": "Normatizar e orientar o procedimento de reintegração de bens móveis permanentes ao acervo ativo do IFAL cujo tombamento tenha sido cancelado ou baixado indevidamente no passado."
    },
    {
      "codigo": "TUT-PAT-06",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-06-acautelamento-bens.md",
      "titulo": "Patrimônio Móvel — Termo de Acautelamento de Bens Móveis (Uso Temporário e Externo)",
      "caminho_sipac": "",
      "tags": [
        "tut-pat-06",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "Termo com data de devolução vencida? ** Acesse o termo antes do vencimento e solicite a prorrogação no SIPAC para evitar bloqueios.",
        "O bem foi roubado ou furtado durante o uso externo? ** Lavre imediatamente Boletim de Ocorrência policial e protocole processo formal no SIPAC."
      ],
      "resumo": "Normatizar e orientar o procedimento de **Acautelamento de Bens Móveis Permanentes** no SIPAC.\n\nO acautelamento é o único instrumento legal que autoriza:\n1. O uso exclusivo e temporário de um bem permanente por um servidor específico (ex.: notebooks corporativos, tablets, instrum..."
    },
    {
      "codigo": "TUT-PAT-07",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-07-comissao-inventario.md",
      "titulo": "Patrimônio Móvel — Comissão de Inventário (Cadastro e Listagem)",
      "caminho_sipac": "",
      "tags": [
        "tut-pat-07",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "O servidor membro tenta abrir um levantamento patrimonial e recebe \"Acesso Negado\". Por quê? ** Verifique se o servidor foi devidamente adicionado na comissão do campus e se a `Data de Abertura` já iniciou. Se a data de abertura for futura ou a data de fechamento estiver expirada, o SIPAC bloqueia o acesso aos formulários de levantamento.",
        "Um membro precisou ser substituído durante o inventário. O que fazer? ** Acesse `Comissão de Inventário > Listar`, clique em *Alterar*, remova o integrante antigo e insira o novo servidor, citando nas observações a Portaria de alteração."
      ],
      "resumo": "Normatizar o cadastramento institucional e o gerenciamento das **Comissões de Inventário Anual ou Especial** no SIPAC. \n\nO cadastro formal da comissão no sistema é o **marco zero** e pré-requisito indispensável para:\n1. Habilitar os servidores designados a abrirem e alimentarem o..."
    },
    {
      "codigo": "TUT-PAT-08",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-08-levantamento-patrimonial-lancamento.md",
      "titulo": "Patrimônio Móvel — Levantamento Patrimonial (Lançamento da Localização do Bem)",
      "caminho_sipac": "",
      "tags": [
        "tut-pat-08",
        "sipac",
        "patrimonio"
      ],
      "erros": [],
      "resumo": "Orientar a execução da conferência física *in loco* (sala a sala) no SIPAC, realizando o lançamento dos números de tombamento encontrados fisicamente, a atualização do estado de conservação e a **associação direta da localização física real (localidade/sala)** a cada bem permanen..."
    },
    {
      "codigo": "TUT-PAT-09",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-09-processar-levantamento-patrimonial.md",
      "titulo": "Patrimônio Móvel — Processar Levantamento Patrimonial (Conciliação e Efetivação)",
      "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Levantamento Patrimonial** > **Processar Levantamento Patrimonial**",
      "tags": [
        "tut-pat-09",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "É possível reverter ou cancelar um levantamento após clicar em Processar? ** O processamento é uma operação definitiva de consolidação. Caso tenha ocorrido erro grave de contagem, a retificação exige procedimento de levantamento suplementar ou intervenção da DTI/Coordenação de Patrimônio mediante justificativa em processo formal.",
        "O que fazer imediatamente após processar o levantamento? ** Acesse imediatamente o módulo de relatórios ([TUT-PAT-10](file:///c:/IFAL/Reitoria/SIPAC/Tutorial/Patrimonio/TUT-PAT-10-relatorios-levantamento-patrimonial.md)) para extrair o *Relatório de Pendências* e o *Relatório de Divergências de Unidade*."
      ],
      "resumo": "Orientar o processamento sistêmico e a **efetivação da conciliação patrimonial** após a conclusão das coletas físicas sala a sala.\n\nA rotina de **Processar Levantamento Patrimonial** é o comando central do SIPAC que:\n1. **Atualiza em Lote o Banco de Dados:** Grava a nova localida..."
    },
    {
      "codigo": "TUT-PAT-10",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-10-relatorios-levantamento-patrimonial.md",
      "titulo": "Patrimônio Móvel — Relatórios de Levantamento Patrimonial (Análise & Finalidades)",
      "caminho_sipac": "",
      "tags": [
        "tut-pat-10",
        "sipac",
        "patrimonio"
      ],
      "erros": [],
      "resumo": "Apresentar uma análise aprofundada de **cada um dos relatórios oficiais** gerados pelo submódulo de Levantamento Patrimonial do SIPAC, detalhando sua estrutura de dados, finalidade administrativa, periodicidade de uso e os encaminhamentos obrigatórios para saneamento das inconsis..."
    },
    {
      "codigo": "TUT-PAT-11",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-11-rmb-sintetico-analitico-fluxo-contabil.md",
      "titulo": "Patrimônio Móvel — Relatório Mensal de Bens (RMB Sintético e Analítico) & Fluxo de Influência Contábil",
      "caminho_sipac": "",
      "tags": [
        "tut-pat-11",
        "sipac",
        "patrimonio"
      ],
      "erros": [],
      "resumo": "O **Relatório Mensal de Bens (RMB)** é o documento oficial mais importante da contabilidade patrimonial do IFAL. Ele consolida toda a movimentação financeira dos bens móveis permanentes ocorrida durante o mês de referência e constitui a base obrigatória para a **conciliação mensa..."
    },
    {
      "codigo": "TUT-PAT-12",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-12-ajuste-responsavel-localidade.md",
      "titulo": "Patrimônio Móvel — Ajuste de Responsável pela Localidade (Local) no Inventário",
      "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Cadastros** > **Localidade** > **Listar/Alterar**",
      "tags": [
        "tut-pat-12",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "A Unidade já possui um chefe cadastrado e ativo, mas a sala aparece vazia na coluna Responsável. Por quê? ** O SIPAC controla o **Responsável pela Unidade** separadamente do **Responsável pela Localidade**. Se a **Data Final Vigência** do responsável da localidade expirou (como `26/11/2026` no exemplo `BPRI-T-16 - ARQUIVO CTI`), a listagem deixa de exibir um responsável ativo. Basta abrir **Alterar Dados de Responsáveis de Localidade** e atualizar a data final para uma data futura ou incluir um novo responsável.",
        "Como encontrar rapidamente todas as salas da minha unidade/campus que estão com esse problema durante o inventário? ** Na tela `Patrimônio Móvel > Cadastros > Localidade > Listar/Alterar`, marque o filtro **Unidade Responsável** (ou **Unidade Gestora**) junto com a opção **`Localidades com Divergência de Responsabilidade`** e clique em **[Buscar]**. Em seguida, ajuste cada localidade listada usando o ícone **Alterar Responsável da Localidade**."
      ],
      "resumo": "Orientar os gestores patrimoniais e comissões de inventário do Instituto Federal de Alagoas (IFAL) sobre como **identificar e ajustar o Responsável pela Localidade (Local)** quando, durante o **Levantamento Patrimonial (Inventário)**, a localidade aparece sem responsável ativo ou..."
    },
    {
      "codigo": "TUT-PAT-13",
      "modulo_id": "patrimonio",
      "arquivo": "TUT-PAT-13-alteracao-material-grupo-material-bem.md",
      "titulo": "Patrimônio Móvel — Alteração de Material e Grupo de Material de Bem Tombado",
      "caminho_sipac": "**Módulos** > **Patrimônio Móvel** > **Gerência** > **Alterações** > **Bem**",
      "tags": [
        "tut-pat-13",
        "sipac",
        "patrimonio"
      ],
      "erros": [
        "Existe um campo \"Grupo de Material\" para trocar diretamente no bem? ** Não. O Grupo de Material é determinado automaticamente pelo **Material** associado ao bem. Para corrigir o grupo, altera-se o **Material** do bem para um item do catálogo pertencente ao grupo desejado.",
        "Por que em alguns bens o campo `Material` aparece editável e em outros aparece bloqueado? ** Depende do **Tipo de Aquisição**. Bens tombados por `OUTROS TIPOS DE ENTRADA` permitem edição do campo `Material` na tela `Gerência > Alterações > Bem`. Já bens tombados via `EMPENHO` (com Nota Fiscal liquidada) bloqueiam o campo na interface para evitar inconsistência contábil, exigindo anulação do tombamento ou ajuste técnico sincronizado em `patrimonio.bem` e `liquidacao.item_nota_fiscal`."
      ],
      "resumo": "Orientar os gestores patrimoniais e a equipe técnica (DTI) do Instituto Federal de Alagoas (IFAL) sobre como **alterar o Material e, consequentemente, o Grupo de Material** associado a bens patrimoniais já tombados (ex.: solicitação do Campus Viçosa para ajuste do grupo de materi..."
    },
    {
      "codigo": "TUT-PRO-01",
      "modulo_id": "protocolo",
      "arquivo": "TUT-PRO-01-autuar-processo.md",
      "titulo": "Protocolo — Autuação e Cadastro de Processo Eletrônico",
      "caminho_sipac": "",
      "tags": [
        "tut-pro-01",
        "sipac",
        "protocolo"
      ],
      "erros": [],
      "resumo": "Orientar os servidores, docentes, técnicos administrativos e agentes de protocolo do Instituto Federal de Alagoas (IFAL) na abertura, cadastramento e autuação formal de processos administrativos eletrônicos no SIPAC, gerando o Número Único de Protocolo (NUP) institucional em conf..."
    },
    {
      "codigo": "TUT-PRO-02",
      "modulo_id": "protocolo",
      "arquivo": "TUT-PRO-02-tramitacao-despachos.md",
      "titulo": "Protocolo — Tramitação, Despacho e Juntada de Documentos",
      "caminho_sipac": "",
      "tags": [
        "tut-pro-02",
        "sipac",
        "protocolo"
      ],
      "erros": [],
      "resumo": "Orientar os servidores e gestores do Instituto Federal de Alagoas (IFAL) nos procedimentos rotineiros de gestão de processos eletrônicos em curso na sua unidade:\n1. **Recebimento de Processos:** Aceite formal e carga do processo na caixa postal do setor;\n2. **Juntada de Documento..."
    },
    {
      "codigo": "TUT-ARP-01",
      "modulo_id": "registro_preco",
      "arquivo": "TUT-ARP-01-adesao-carona.md",
      "titulo": "Registro de Preços — Adesão a Ata de Registro de Preços (\"Carona\")",
      "caminho_sipac": "",
      "tags": [
        "tut-arp-01",
        "sipac",
        "registropreco"
      ],
      "erros": [],
      "resumo": "Orientar os gestores de compras e coordenadores de planejamento do Instituto Federal de Alagoas (IFAL) no processo de solicitação e cadastramento de **Adesão a Ata de Registro de Preços gerenciada por outro órgão da Administração Pública Federal (Órgão Não Participante / \"Carona\"..."
    },
    {
      "codigo": "TUT-ARP-02",
      "modulo_id": "registro_preco",
      "arquivo": "TUT-ARP-02-controle-saldos-ata.md",
      "titulo": "Registro de Preços — Controle de Saldos e Empenhos de Ata",
      "caminho_sipac": "",
      "tags": [
        "tut-arp-02",
        "sipac",
        "registropreco"
      ],
      "erros": [],
      "resumo": "Orientar os gestores e fiscais de Atas de Registro de Preços do Instituto Federal de Alagoas (IFAL) no monitoramento rigoroso dos quantitativos registrados, contemplando:\n1. **Controle de Saldos Físicos e Financeiros:** Acompanhamento do saldo remanescente disponível de cada item..."
    },
    {
      "codigo": "TUT-TRA-01",
      "modulo_id": "transporte",
      "arquivo": "TUT-TRA-01-cadastrar-veiculo-frota.md",
      "titulo": "Transporte — Gestão de Veículos da Frota (Cadastrar, Alterar e Alterar Km)",
      "caminho_sipac": "",
      "tags": [
        "tut-tra-01",
        "sipac",
        "transporte"
      ],
      "erros": [
        "O sistema bloqueia se o novo hodômetro for MENOR do que o hodômetro atual? ** Na tela de **Alterar Km**, se o hodômetro novo for menor (por exemplo, quando um painel novo é instalado marcando `0 Km`), o SIPAC exibirá um aviso de confirmação especial exigindo justificativa expressa de troca de velocímetro para autorizar o lançamento.",
        "O que fazer se um veículo locado for devolvido à locadora? ** Acesse `Frota > Veículo > Listar/Alterar`, localize o veículo e altere a **Situação** para *Inativo / Devolvido à Locadora*. O veículo deixará de aparecer para novas reservas, mas todo o histórico de viagens e multas permanecerá preservado para prestação de contas."
      ],
      "resumo": "Orientar os gestores de transportes do Instituto Federal de Alagoas (IFAL) na gestão completa do ciclo de vida dos veículos oficiais da frota institucional por meio do menu **Frota → Veículo**, compreendendo as três operações essenciais:\n1. **Cadastrar Veículo:** Inclusão de novo..."
    },
    {
      "codigo": "TUT-TRA-02",
      "modulo_id": "transporte",
      "arquivo": "TUT-TRA-02-solicitar-reserva-veiculo.md",
      "titulo": "Transporte — Solicitação de Reserva de Veículo Institucional",
      "caminho_sipac": "**Portal Administrativo** > **Requisições** > **Veículo/Transporte** > **Cadastrar Requisição**",
      "tags": [
        "tut-tra-02",
        "sipac",
        "transporte"
      ],
      "erros": [
        "Com quanta antecedência devo cadastrar a solicitação de reserva? ** Conforme a regulamentação interna do IFAL, requisições de veículos de passeio devem ser submetidas com no mínimo 5 (cinco) dias úteis de antecedência. Para vans e ônibus, o prazo recomendado é de 10 a 15 dias úteis para planejamento da escala de motoristas.",
        "Posso alterar o itinerário ou adicionar novos passageiros após o envio? ** Enquanto a solicitação estiver com status *SOLICITADA*, o requisitor pode acessar `Portal Administrativo > Requisições > Minhas Requisições > Alterar`. Após o atendimento/autorização pelo gestor, qualquer alteração exige cancelamento ou autorização expressa do Setor de Transportes."
      ],
      "resumo": "Orientar os servidores e requisitores de unidades do IFAL no cadastramento de solicitação de reserva de veículos oficiais para realização de deslocamentos e viagens a serviço (visitas técnicas, eventos institucionais, reuniões administrativas, fiscalização de obras ou apoio a pro..."
    },
    {
      "codigo": "TUT-TRA-03",
      "modulo_id": "transporte",
      "arquivo": "TUT-TRA-03-atender-reserva-veiculo.md",
      "titulo": "Transporte — Atendimento e Autorização de Reserva de Veículos",
      "caminho_sipac": "**Módulos** > **Transportes** > **Deslocamento** > **Reserva de Veículos para Deslocamento**",
      "tags": [
        "tut-tra-03",
        "sipac",
        "transporte"
      ],
      "erros": [
        "O que fazer se o veículo quebrar antes da viagem já autorizada? ** Acesse `Deslocamento > Reserva de Veículos para Deslocamento`, localize a requisição autorizada e utilize a ação **Substituir Veículo / Motorista** para alocar outro veículo sem cancelar a viagem do requisitante.",
        "O gestor pode autorizar uma requisição para condutor que não seja motorista oficial (ex.: servidor dirigindo o próprio veículo oficial)? ** Sim, desde que haja portaria ou termo de autorização para condução de veículos oficiais por servidor, devidamente registrado no cadastro de condutores do SIPAC com termo assinado."
      ],
      "resumo": "Orientar o gestor do Setor de Transportes no procedimento de avaliação, deferimento com alocação de veículo e motorista oficial, ou indeferimento justificado das solicitações de reserva de veículos submetidas pelas unidades do IFAL.\n\n---"
    },
    {
      "codigo": "TUT-TRA-04",
      "modulo_id": "transporte",
      "arquivo": "TUT-TRA-04-registrar-saida-retorno.md",
      "titulo": "Transporte — Registro de Saída e Retorno de Veículos Oficiais",
      "caminho_sipac": "**Módulos** > **Transportes** > **Deslocamento** > **Registrar Saída/Retorno de Minhas Reservas**",
      "tags": [
        "tut-tra-04",
        "sipac",
        "transporte"
      ],
      "erros": [
        "O motorista precisou abastecer durante o trajeto. Como registrar o combustível? ** O abastecimento com cartão institucional de combustível deve ser lançado no submenu `Transportes > Frota > Abastecimento > Registrar Abastecimento`, informando a quantidade de litros e o valor do cupom fiscal.",
        "O veículo retornou fora do horário de expediente da frota. Quem deve registrar? ** A guarda/portaria do campus deve anotar no livro físico de ocorrências o odômetro e horário exato. No primeiro dia útil seguinte, o operador de transportes deve efetuar o lançamento retroativo com a data/hora real de devolução."
      ],
      "resumo": "Orientar os fiscais de transportes, agentes de portaria e gestores de frota no controle operacional de liberação e recolhimento de veículos oficiais do IFAL, registrando o odômetro inicial/final, nível de combustível, checagem de integridade do veículo e conferência da lista real..."
    },
    {
      "codigo": "TUT-TRA-05",
      "modulo_id": "transporte",
      "arquivo": "TUT-TRA-05-cadastrar-multa.md",
      "titulo": "Transporte — Registro e Gestão de Multas de Trânsito",
      "caminho_sipac": "**Módulos** > **Transportes** > **Multas** > **Multa** > **Cadastrar Multa**",
      "tags": [
        "tut-tra-05",
        "sipac",
        "transporte"
      ],
      "erros": [
        "E se o condutor se recusar a pagar a multa com comprovante de trânsito em julgado? ** O processo deve ser encaminhado à Procuradoria Federal / Gestão de Pessoas para abertura de processo administrativo de ressarcimento ou desconto em folha de pagamento, com base na Lei nº 8.112/1990."
      ],
      "resumo": "Orientar os gestores de transportes do IFAL no cadastramento de **Notificações de Autuação** e **Notificações de Penalidade (Multas)** recebidas dos órgãos de trânsito (DETRAN, PRF, DNIT, SMTT), com a identificação formal do condutor infrator com base na escala de viagens registr..."
    },
    {
      "codigo": "TUT-TRA-06",
      "modulo_id": "transporte",
      "arquivo": "TUT-TRA-06-abastecimento-veiculos.md",
      "titulo": "Transporte — Gestão de Abastecimento de Veículos da Frota",
      "caminho_sipac": "",
      "tags": [
        "tut-tra-06",
        "sipac",
        "transporte"
      ],
      "erros": [
        "O motorista abasteceu em viagem de emergência com dinheiro próprio. Como registrar? ** Lance o abastecimento normalmente no SIPAC anexando a foto do cupom fiscal e indicando a modalidade *Ressarcimento de Despesa / Suprimento de Fundos*. O processo deve ser encaminhado ao setor financeiro para ressarcimento ao servidor.",
        "O cupom fiscal foi lançado com a litragem ou placa errada. Posso excluir? ** Enquanto o lote de abastecimento não tiver sido conciliado com a fatura mensal, o gestor pode acessar `Frota > Abastecimento > Listar/Alterar`, localizar o lançamento e clicar em **[Alterar]** ou **[Remover]**. Após a conciliação financeira, a exclusão é bloqueada."
      ],
      "resumo": "Orientar os gestores e fiscais de frota do Instituto Federal de Alagoas (IFAL) no registro, controle e conciliação dos **Abastecimentos de Combustíveis** (Gasolina, Etanol, Diesel S-10, GNV) realizados nos veículos oficiais, seja mediante lançamento individual de cupom fiscal com..."
    },
    {
      "codigo": "TUT-TRA-07",
      "modulo_id": "transporte",
      "arquivo": "TUT-TRA-07-gastos-manutencao-veiculos.md",
      "titulo": "Transporte — Gestão de Gastos e Manutenção da Frota",
      "caminho_sipac": "",
      "tags": [
        "tut-tra-07",
        "sipac",
        "transporte"
      ],
      "erros": [
        "O valor do orçamento superou o valor estimado inicial da OS. O que fazer? ** Se durante a desmontagem forem identificados novos defeitos ocultos, a oficina deve paralisar o serviço e emitir orçamento complementar. O gestor deve formalizar a autorização aditiva de despesa antes que as novas peças sejam instaladas.",
        "Como gerenciar a garantia de peças e serviços de manutenção? ** O SIPAC armazena a data e a quilometragem em que cada peça foi instalada. Caso a mesma peça apresente defeito prematuro dentro do prazo legal de garantia (mínimo de 90 dias pelo CDC ou prazo do contrato), o sistema alerta o gestor para exigir o reparo em garantia sem custo para o erário."
      ],
      "resumo": "Orientar os gestores e fiscais de transportes do Instituto Federal de Alagoas (IFAL) no controle das rotinas de **Manutenção Preventiva e Corretiva** e no lançamento de **Gastos com Veículos** (aquisição de peças de reposição, serviços mecânicos, elétricos, troca de pneus, alinha..."
    },
    {
      "codigo": "TUT-PRF-01",
      "modulo_id": "sigadmin_perfis",
      "arquivo": "TUT-PRF-01-conceder-permissoes-papeis-usuario.md",
      "titulo": "SIGAdmin — Concessão e Gestão de Permissões e Papéis de Acesso a Usuários",
      "caminho_sipac": "**Portal da Administração** > **Usuários** > **Consultar Usuário** > **Adicionar Permissões ao Usuário**",
      "tags": [
        "tut-prf-01",
        "sigadmin",
        "perfis"
      ],
      "erros": [
        "Qual a diferença entre um Papel com Unidade vinculada e um Papel sem Unidade (Global)? ** Papéis setoriais (ex.: `AGENTE DE PATRIMÔNIO SETORIAL`, `REQUISITANTE DE ALMOXARIFADO`) exigem a vinculação de uma unidade específica, limitando a atuação do servidor aos bens ou pedidos daquele campus ou departamento. Papéis gestores ou globais (ex.: `GESTOR DE ALMOXARIFADO`, `AUDITOR`) possuem escopo institucional em todo o IFAL e não recebem restrição de unidade.",
        "O papel foi atribuído com sucesso no SIGAdmin, mas o servidor relata que os menus continuam inacessíveis no SIPAC. ** As permissões são carregadas na memória de sessão do usuário no momento da autenticação. Para que as novas permissões passem a valer, o servidor deve obrigatoriamente efetuar **Logout (Sair)** de todos os sistemas SIG e realizar um novo login."
      ],
      "resumo": "Orientar os administradores e analistas de segurança da informação do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no procedimento de **localização de contas de usuários/servidores e concessão, alteração ou revogação de permissões e papéis de acesso** aos sistemas integrad..."
    },
    {
      "codigo": "TUT-PRF-02",
      "modulo_id": "sigadmin_perfis",
      "arquivo": "TUT-PRF-02-permissao-acesso-sistemas.md",
      "titulo": "SIGAdmin — Permissão de Acesso dos Usuários aos Sistemas (Concessão e Bloqueio Global / GRANT & REVOKE)",
      "caminho_sipac": "**Portal da Administração** > **Suporte Técnico** > **Usuários** > **Permissão de Acesso ao Sistema**",
      "tags": [
        "tut-prf-02",
        "sigadmin",
        "perfis"
      ],
      "erros": [
        "O que acontece se um usuário tiver papéis ativos no SIPAC, mas a permissão de acesso ao sistema for definida como 'REVOKE'? ** A diretiva de sistema tem precedência absoluta sobre os papéis. Se a permissão no SIPAC for `REVOKE`, o usuário será impedido de fazer login no portal do SIPAC, sendo exibida a mensagem de \"Acesso não autorizado ao sistema\", independentemente dos papéis cadastrados em seu perfil.",
        "Qual a melhor prática ao cadastrar um novo servidor efetivo no IFAL? ** Para servidores efetivos que necessitam interagir com vida funcional, ponto eletrônico e processos, selecione **Sistema: TODOS** e **Permissão: GRANT**. Em seguida, configure os papéis operacionais específicos no módulo de Usuários."
      ],
      "resumo": "Orientar a equipe de **Suporte Técnico da DTI** e administradores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no gerenciamento da **permissão de acesso global dos usuários aos sistemas informatizados** (**SIPAC**, **SIGRH**, **SIGAA**, **SIGAdmin** ou a **TODOS** os si..."
    },
    {
      "codigo": "TUT-ADM-01",
      "modulo_id": "sigadmin_unidades",
      "arquivo": "TUT-ADM-01-adicionar-remover-unidade-extra.md",
      "titulo": "SIGAdmin — Adicionar e Remover Unidades Extras ao Usuário / Servidor",
      "caminho_sipac": "**Portal da Administração** > **Gestão de Unidades** > **Responsável por Unidade** > **Adicionar/Remover Unidade Extra**",
      "tags": [
        "tut-adm-01",
        "sigadmin",
        "unidades"
      ],
      "erros": [
        "Qual a diferença entre Unidade de Lotação, Unidade de Exercício e Unidade Extra? ** A **Lotação** é a unidade de vínculo permanente do cargo do servidor (SIGRH). O **Exercício** é onde o servidor efetivamente desempenha suas atividades no dia a dia. A **Unidade Extra** é uma permissão administrativa delegada no SIGAdmin para que o servidor possa selecionar e operar sistemas em nome de outras unidades (como fiscalizar compras, emitir requisições de almoxarifado ou cadastrar processos no SIPAC).",
        "A unidade extra foi adicionada no SIGAdmin, mas o servidor relata que ela ainda não aparece no SIPAC. O que fazer? ** A sessão ativa do usuário armazena os vínculos em cache no momento do login. O servidor deve efetuar **Logout (Sair)** de todos os sistemas SIG e realizar um novo login. Se a unidade ainda não aparecer nas listas suspensas de unidades do SIPAC, verifique se o usuário possui os papéis operacionais necessários vinculados ao seu perfil."
      ],
      "resumo": "Orientar os administradores e gestores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no procedimento de vinculação e desvinculação de **Unidades Extras** a usuários e servidores da instituição.\n\nA atribuição de uma ou mais **Unidades Extras** permite que um servidor (doc..."
    },
    {
      "codigo": "TUT-ADM-02",
      "modulo_id": "sigadmin_unidades",
      "arquivo": "TUT-ADM-02-cadastrar-responsavel-unidade.md",
      "titulo": "SIGAdmin — Designação e Cadastro de Responsável por Unidade (Chefia e Direção)",
      "caminho_sipac": "**Portal da Administração** > **Gestão de Unidades** > **Responsável por Unidade** > **Listar/Alterar**",
      "tags": [
        "tut-adm-02",
        "sigadmin",
        "unidades"
      ],
      "erros": [
        "Qual a diferença prática entre Nível de Responsabilidade 'Chefe/Diretor' (C) e 'Vice' (V)? ** O titular (**Nível C**) é o destinatário principal dos despachos, pedidos de férias e relatórios de conformidade contábil/patrimonial da unidade. O substituto (**Nível V**) herda as mesmas prerrogativas de assinatura e aprovação, especialmente durante afastamentos, licenças ou férias do titular.",
        "O chefe foi cadastrado no SIGAdmin, mas os servidores da unidade continuam sem conseguir enviar solicitações para ele no SIPAC/SIGRH. ** Verifique se a **Data Inicial do Mandato** informada é igual ou anterior à data atual. Se a data de início for futura, o sistema só ativará a chefia quando atingir o dia programado. Além disso, o servidor designado deve realizar novo login para carregar os papéis de chefia em sua sessão."
      ],
      "resumo": "Orientar os gestores e administradores do **SIGAdmin** do Instituto Federal de Alagoas (IFAL) no processo de **localização de unidades administrativas/acadêmicas e cadastramento de responsáveis formais (Chefes, Diretores, Coordenadores e Vices/Substitutos)**.\n\nA designação de che..."
    }
  ]
};
