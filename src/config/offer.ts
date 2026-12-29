/**
 * Configurações centrais da oferta:
 * Edite links de checkout, preços, data de encerramento (apenas se real),
 * imagens personalizadas, depoimentos reais e dados do rodapé aqui.
 */

export const CHECKOUT_KIT_PROFISSIONAL = 'https://pay.cakto.com.br/6vtpnp8_1571270';

export const TOP_BAR_CONFIG = {
  text: '⚡ OFERTA ESPECIAL PARA ELETRICISTAS RESIDENCIAIS ⚡',
  /**
   * Preencha somente se houver uma data real de encerramento da promoção.
   * Exemplo: 'Válida até 31/12/2026'
   */
  realEndDateLabel: '',
};

export const PRODUCT_NAME = 'Kit Orçamento Profissional do Eletricista Residencial';

export const CUSTOM_IMAGES = {
  heroMockup:
    '/assets/aistudio/Kit_or_amento_profissional_do_eletricista_residencial_4121d4a1.png',
  solutionMockup: '',
  deliverables: {
    calculadora:
      '/assets/aistudio/Calculadora_inteligente_de_or_amento_el_trico_723966b4.png',
    'modelos-propostas':
      '/assets/aistudio/Or_amento_de_servi_o_el_trico_residencial-1_4f9c8fa0.png',
    'guia-precificacao':
      '/assets/aistudio/Guia_de_pre_os_para_servi_os_el_tricos_4401ff9a.png',
    'tabela-servicos':
      '/assets/aistudio/Corre__o_tipogr_fica_na_c_lula_B5_4a3c1ba4.png',
    'listas-materiais':
      '/assets/aistudio/Checklist_de_materiais_no_smartphone_bc89e2a5.png',
    'checklist-visita':
      '/assets/aistudio/Checklist_de_visita_t_cnica_no_telem_vel_cc7a28e2.png',
  } as Record<string, string>,
  bonuses: {
    'biblioteca-projetos':
      '/assets/aistudio/B_nus_01__biblioteca_de_projetos_el_tricos_residenciais_1a7106a6.png',
    'guia-iluminacao':
      '/assets/aistudio/B_nus_02__Guia_pr_tico_de_ilumina__o_residencial_44f3b15b.png',
    'guia-tomadas':
      '/assets/aistudio/B_nus_03__Guia_de_tomadas_e_interruptores_7328a842.png',
    'guia-reformas':
      '/assets/aistudio/Guia_pr_tico_de_reformas_el_tricas_03fb97fa.png',
    'atlas-diagramas':
      '/assets/aistudio/B_nus_05__Atlas_de_circuitos_el_tricos_415644da.png',
    'manual-seguranca':
      '/assets/aistudio/B_nus_06__Seguran_a_e_checklist_de_instala__o_add3d487.png',
  } as Record<string, string>,
};

export interface TestimonialItem {
  id: string;
  photoUrl: string;
  name: string;
  cityState: string;
  quote: string;
  rating?: number;
}

/**
 * Deixe vazio enquanto não houver depoimentos reais autorizados.
 * Enquanto estiver vazio, a página exibe automaticamente o comparativo Antes e Depois.
 */
export const TESTIMONIALS: TestimonialItem[] = [];

export const FOOTER_CONFIG = {
  productName: PRODUCT_NAME,
  privacyPolicyUrl: '',
  termsOfUseUrl: '',
  contactLabel: '',
  contactUrl: '',
  supportLabel: '',
  supportUrl: '',
  responsibleParty: '',
  copyrightText: '© 2026 Kit Orçamento Profissional do Eletricista Residencial. Todos os direitos reservados.',
};

export const PAIN_CARDS = [
  {
    id: 'cobrou-barato',
    icon: 'banknote',
    title: 'Passou o preço e depois percebeu que cobrou barato',
    description:
      'O cliente aprovou o orçamento, você começou o trabalho e descobriu que o serviço exigia muito mais tempo e materiais do que imaginava.',
  },
  {
    id: 'esqueceu-materiais',
    icon: 'plug',
    title: 'Esqueceu materiais e precisou tirar dinheiro do próprio bolso',
    description:
      'Um conector aqui, alguns metros de cabo ali, uma viagem extra à loja... Quando percebe, parte do dinheiro que deveria sobrar já foi embora.',
  },
  {
    id: 'whatsapp-desapareceu',
    icon: 'smartphone',
    title: 'Mandou o preço pelo WhatsApp e o cliente desapareceu',
    description:
      'Você enviou apenas o valor do serviço, sem conseguir demonstrar tudo que estava incluído naquele orçamento.',
  },
  {
    id: 'pediu-desconto',
    icon: 'trendingDown',
    title: 'O cliente pediu desconto e você ficou sem saber o que responder',
    description:
      'Você queria fechar o serviço, mas não sabia até onde poderia diminuir o preço sem comprometer o seu ganho.',
  },
] as const;

export const GALLERY_LIST_ITEMS = [
  'Orçamentos para instalações residenciais',
  'Orçamentos para reformas elétricas',
  'Orçamentos para pequenos reparos',
  'Orçamentos para iluminação',
  'Orçamentos para tomadas e interruptores',
  'Orçamentos para instalação de chuveiros',
  'Orçamentos para quadros elétricos',
  'Cálculo de mão de obra',
  'Cálculo de materiais',
  'Cálculo de despesas adicionais',
  'Definição de margem de lucro',
  'Organização dos custos do serviço',
  'Modelos de propostas comerciais',
  'Listas de materiais por serviço',
  'Checklists de visita técnica',
  'Mensagens para atendimento pelo WhatsApp',
];

export const WHAT_IS_INSIDE_ITEMS = [
  { icon: 'calculator', label: 'Calculadora inteligente de orçamento' },
  { icon: 'layers', label: 'Cálculo automático de materiais' },
  { icon: 'wrench', label: 'Cálculo de mão de obra' },
  { icon: 'trendingUp', label: 'Cálculo de margem de lucro' },
  { icon: 'receipt', label: 'Controle de despesas adicionais' },
  { icon: 'fileEdit', label: 'Modelos de orçamento editáveis' },
  { icon: 'fileCheck', label: 'Modelos de propostas profissionais' },
  { icon: 'bookOpen', label: 'Guia de precificação de serviços' },
  { icon: 'table', label: 'Tabela editável de serviços elétricos' },
  { icon: 'clipboardList', label: 'Listas de materiais' },
  { icon: 'checkSquare', label: 'Checklist de visita técnica' },
  { icon: 'fileText', label: 'Exemplos de orçamentos preenchidos' },
  { icon: 'presentation', label: 'Modelos de apresentação comercial' },
  { icon: 'messageCircle', label: 'Mensagens prontas para WhatsApp' },
  { icon: 'zap', label: 'Materiais de consulta rápida' },
  { icon: 'compass', label: 'Guias de apoio para serviços elétricos' },
  { icon: 'printer', label: 'Arquivos digitais para impressão' },
  { icon: 'smartphone', label: 'Acesso pelo celular e computador' },
] as const;

export interface DeliverableItem {
  id: string;
  label: string;
  title: string;
  description: string;
  subDescription?: string;
  bullets?: string[];
  benefit: string;
  note?: string;
  icon: string;
}

export const MAIN_DELIVERABLES: DeliverableItem[] = [
  {
    id: 'calculadora',
    label: '01 — CALCULADORA INTELIGENTE DE ORÇAMENTO ELÉTRICO',
    title: 'Descubra quanto cobrar por cada serviço',
    description:
      'Quanto você precisa cobrar para pagar os materiais, cobrir suas despesas, remunerar seu trabalho e ainda obter o lucro desejado?',
    subDescription: 'Preencha os campos da calculadora e confira o resultado automaticamente.',
    bullets: [
      'Materiais e mão de obra',
      'Deslocamento e despesas adicionais',
      'Margem de lucro desejada',
      'Valor final sugerido para o serviço',
    ],
    benefit: '',
    icon: 'calculator',
  },
  {
    id: 'modelos-propostas',
    label: '02 — MODELOS DE ORÇAMENTOS E PROPOSTAS PROFISSIONAIS',
    title: 'Apresente orçamentos com aparência mais profissional',
    description:
      'Tenha modelos prontos para preencher, personalizar e apresentar aos seus clientes.',
    bullets: [
      'Modelo de orçamento residencial',
      'Modelo de proposta de serviço',
      'Condições de pagamento',
      'Modelo de apresentação comercial',
    ],
    benefit: '',
    icon: 'fileCheck',
  },
  {
    id: 'guia-precificacao',
    label: '03 — GUIA DE PRECIFICAÇÃO DE SERVIÇOS ELÉTRICOS',
    title: 'Aprenda a colocar preço no seu trabalho',
    description:
      'Entenda quais informações você precisa considerar antes de passar o preço de um serviço ao cliente.',
    bullets: [
      'Como calcular sua mão de obra',
      'Como considerar os custos do serviço',
      'Como incluir despesas adicionais',
      'Como definir sua margem de lucro',
      'Como avaliar descontos',
      'Como organizar seus preços',
    ],
    benefit: '',
    icon: 'bookOpen',
  },
  {
    id: 'tabela-servicos',
    label: '04 — TABELA EDITÁVEL DE SERVIÇOS ELÉTRICOS',
    title: 'Tenha seus preços sempre à mão',
    description:
      'Organize seus próprios valores de referência para os serviços que você realiza com mais frequência.',
    bullets: [
      'Instalações elétricas',
      'Tomadas e interruptores',
      'Iluminação',
      'Chuveiros elétricos',
      'Quadros de distribuição',
      'Reformas',
      'Manutenções',
      'Pequenos reparos',
    ],
    benefit: '',
    icon: 'table',
  },
  {
    id: 'listas-materiais',
    label: '05 — LISTAS DE MATERIAIS POR TIPO DE SERVIÇO',
    title: 'Reduza os esquecimentos na hora de comprar materiais',
    description:
      'Consulte listas organizadas para ajudar no levantamento dos materiais necessários em cada trabalho.',
    benefit: '',
    icon: 'clipboardList',
  },
  {
    id: 'checklist-visita',
    label: '06 — CHECKLIST DE VISITA TÉCNICA',
    title: 'Saiba o que conferir antes de passar o preço',
    description:
      'Tenha um roteiro para registrar as informações importantes durante a visita ao cliente.',
    bullets: [
      'Dados do cliente',
      'Descrição do serviço',
      'Quantidade de pontos',
      'Materiais necessários',
      'Condições do local',
      'Observações importantes',
    ],
    benefit: '',
    icon: 'checkSquare',
  },
];

export interface BonusItem {
  id: string;
  label: string;
  title: string;
  description: string;
  icon: string;
}

export const BONUS_ITEMS: BonusItem[] = [
  {
    id: 'biblioteca-projetos',
    label: 'BÔNUS 01',
    title: 'Biblioteca de Projetos Elétricos Residenciais',
    description:
      'Tenha referências organizadas para consultar durante o planejamento de instalações e reformas, facilitando o levantamento dos serviços que entrarão no orçamento.',
    icon: 'folderKanban',
  },
  {
    id: 'guia-iluminacao',
    label: 'BÔNUS 02',
    title: 'Guia Prático de Iluminação Residencial',
    description:
      'Consulte materiais de apoio para organizar pontos de iluminação, identificar os itens necessários e preparar seus orçamentos por ambiente.',
    icon: 'lightbulb',
  },
  {
    id: 'guia-tomadas',
    label: 'BÔNUS 03',
    title: 'Guia de Tomadas e Interruptores',
    description:
      'Facilite o levantamento de pontos, componentes e materiais utilizados nos serviços de tomadas e interruptores.',
    icon: 'plug',
  },
  {
    id: 'guia-reformas',
    label: 'BÔNUS 04',
    title: 'Guia Prático de Reformas Elétricas',
    description:
      'Organize as etapas da reforma e identifique serviços e materiais que precisam ser considerados antes de apresentar o preço.',
    icon: 'hammer',
  },
  {
    id: 'atlas-diagramas',
    label: 'BÔNUS 05',
    title: 'Atlas de Diagramas de Circuitos Elétricos',
    description:
      'Tenha um material visual de consulta para apoiar o planejamento dos serviços elétricos residenciais.',
    icon: 'zap',
  },
  {
    id: 'manual-seguranca',
    label: 'BÔNUS 06',
    title: 'Manual de Segurança e Checklist de Instalação',
    description:
      'Utilize um roteiro de conferência para apoiar a organização e revisão das etapas do trabalho.',
    icon: 'shieldCheck',
  },
];

export const COMPARISON_DATA = {
  before: [
    'Cálculos feitos de cabeça',
    'Valores anotados em qualquer lugar',
    'Materiais esquecidos',
    'Dificuldade para calcular os custos',
    'Apenas o preço enviado pelo WhatsApp',
    'Insegurança na hora de negociar',
  ],
  after: [
    'Custos organizados na calculadora',
    'Materiais relacionados por serviço',
    'Mão de obra discriminada',
    'Margem de lucro planejada',
    'Proposta profissional',
    'Mais clareza para negociar',
  ],
};

export const PLANS = {
  pro: {
    id: 'profissional',
    badge: 'ACESSO COMPLETO',
    name: 'Kit Profissional',
    price: '19,99',
    paymentType: 'Pagamento único',
    cta: 'QUERO O MEU KIT PROFISSIONAL AGORA!',
    microcopy: 'Acesso imediato após a confirmação do pagamento.',
    checkoutUrl: CHECKOUT_KIT_PROFISSIONAL,
    features: [
      'Calculadora Inteligente de Orçamento Elétrico',
      'Cálculo de materiais',
      'Cálculo de mão de obra',
      'Cálculo de margem de lucro',
      'Controle de despesas adicionais',
      'Modelos de orçamentos editáveis',
      'Modelos de propostas profissionais',
      'Guia de precificação',
      'Tabela editável de serviços elétricos',
      'Listas de materiais por serviço',
      'Checklist de visita técnica completo',
      'BÔNUS 01 (Biblioteca de Projetos Elétricos)',
      'BÔNUS 02 (Guia de Iluminação)',
      'BÔNUS 03 (Guia de Tomadas e Interruptores)',
      'BÔNUS 04 (Guia de Reformas Elétricas)',
      'BÔNUS 05 (Atlas de Diagramas Elétricos)',
      'BÔNUS 06 (Manual de Segurança e Checklist)',
      'Materiais digitais para impressão',
      'Acesso para Sempre',
    ],
  },
};

export const HOW_YOU_RECEIVE_ITEMS = [
  {
    icon: 'zap',
    title: 'Acesso imediato',
    description:
      'Após a confirmação do pagamento, você recebe as instruções para acessar seus materiais.',
  },
  {
    icon: 'smartphone',
    title: 'Utilize pelo celular ou computador',
    description:
      'Acesse suas ferramentas de onde estiver, inclusive durante o atendimento aos clientes.',
  },
  {
    icon: 'download',
    title: 'Baixe, salve e imprima',
    description: 'Mantenha seus materiais organizados e imprima os documentos que desejar.',
  },
  {
    icon: 'shieldCheck',
    title: 'Pagamento único',
    description: 'Compre uma única vez e tenha acesso aos materiais sem mensalidades.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'O que é o Kit Orçamento Profissional do Eletricista Residencial?',
    answer:
      'É um conjunto de ferramentas digitais para ajudar você a calcular serviços elétricos, organizar materiais, definir seus preços e apresentar orçamentos profissionais aos clientes.',
  },
  {
    question: 'Preciso saber mexer em planilhas?',
    answer:
      'As ferramentas foram desenvolvidas para facilitar o preenchimento das informações. Você adiciona os dados do serviço nos campos indicados e utiliza os cálculos já configurados na planilha.',
  },
  {
    question: 'Consigo utilizar pelo celular?',
    answer:
      'Sim. Você poderá acessar os materiais pelo celular e utilizar as planilhas por meio dos aplicativos compatíveis indicados nas instruções de acesso.',
  },
  {
    question: 'Sou eletricista iniciante. Esse material serve pra mim?',
    answer:
      'Sim. O kit pode ajudar tanto profissionais iniciantes quanto eletricistas experientes que desejam organizar melhor seus orçamentos e sua apresentação comercial.',
  },
  {
    question: 'A calculadora informa quanto devo cobrar?',
    answer:
      'A calculadora ajuda a formar o preço do serviço com base nos custos, na mão de obra, nas despesas e na margem que você informar. Assim, você poderá adaptar os valores à sua realidade e à complexidade de cada trabalho.',
  },
  {
    question: 'Posso alterar os valores de acordo com a minha região?',
    answer:
      'Sim. Você poderá utilizar seus próprios custos e valores de referência nos materiais editáveis.',
  },
  {
    question: 'Posso colocar meu nome e meus dados nos orçamentos?',
    answer:
      'Sim. Os modelos editáveis permitem personalizar os campos disponíveis com seus dados profissionais e as informações do cliente.',
  },
  {
    question: 'Posso enviar os orçamentos pelo WhatsApp?',
    answer:
      'Sim. Você poderá preencher os modelos e compartilhar suas propostas com os clientes pelo WhatsApp ou por outros canais de atendimento.',
  },
  {
    question: 'O material é físico ou digital?',
    answer:
      'O material é totalmente digital. Você poderá acessar os arquivos pelo celular ou computador e imprimir os documentos disponíveis para impressão.',
  },
  {
    question: 'Esse produto é um curso?',
    answer:
      'O Kit Orçamento Profissional é um conjunto de ferramentas práticas, modelos e materiais de consulta que você poderá utilizar na sua rotina de trabalho.',
  },
  {
    question: 'Preciso pagar alguma mensalidade?',
    answer: 'Não. O pagamento é realizado uma única vez.',
  },
  {
    question: 'Como recebo meu acesso?',
    answer:
      'Após a confirmação do pagamento, você receberá as instruções de acesso pelos canais informados durante a compra.',
  },
  {
    question: 'Por quanto tempo terei acesso?',
    answer: 'O acesso aos materiais adquiridos é vitalício, conforme as condições da oferta.',
  },
  {
    question: 'E se eu não gostar do material?',
    answer:
      'Você poderá solicitar o reembolso integral dentro do prazo de garantia de 7 dias após a compra.',
  },
];
