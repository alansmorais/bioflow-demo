export interface TherapyItem {
  id: string;
  name: string;
  shortTag: string;
  essence: string;
  description: string;
  howItActs: string;
  forWhom: string[];
  sessionNote: string;
}

export const BRAND = {
  name: 'BIO FLOW®',
  signature: 'Reabilitação e Saúde Integrativa',
  purpose:
    'Facilitar caminhos de cura através da integração entre corpo, consciência e cuidado individualizado.',
  positioning: {
    lead: 'Mais do que uma clínica.',
    accent: 'Um caminho de cura construída.',
  },
  mission:
    'Ajudar mulheres a compreenderem a inteligência do próprio corpo para construir saúde de forma consciente.',
  coreBelief: {
    line1: 'O corpo não está contra você.',
    line2: 'Ele está tentando proteger a vida.',
  },
  phrases: [
    'Cura se constrói.',
    'Você merece ser Flow.',
    'O corpo fala.',
    'A Bio Flow ajuda você a escutar.',
    'Reabilitação e Saúde Integrativa.',
  ],
  values: [
    'Acolhimento',
    'Confiança',
    'Clareza',
    'Transformação',
    'Leveza',
    'Consciência',
    'Saúde',
    'Fluxo',
    'Sofisticação',
    'Humanização',
  ],
  specialist: {
    name: 'Dra. Marli Paulino',
    credentials: 'Biomédica Integrativa e Comportamental • CRBM 59763',
    crbm: 'CRBM 59763',
    specialty: 'Especialista na saúde integrativa da mulher',
    role: 'Facilitadora de Cura',
    instagramHandle: '@clinica.bioflow',
    instagramUrl: 'https://www.instagram.com/clinica.bioflow/',
    bioParagraphs: [
      'Acredito que cada sintoma é um convite à escuta — nunca uma falha do corpo. Na Bio Flow, unimos a precisão da biomedicina integrativa ao olhar comportamental e humano para acompanhar cada mulher em sua singularidade.',
      'Mais do que protocolar tratamentos, construímos juntas uma jornada consciente: onde ciência, terapias integrativas e presença caminham lado a lado para devolver vitalidade, autonomia e leveza.',
    ],
  },
  clinic: {
    addressLine1: 'Av. Emílio Granato, 6715 — Praia Canto do Mar',
    addressLine2: 'São Sebastião – SP, 11601-027, Brasil',
    fullAddress:
      'Av. Emílio Granato, 6715 - Praia Canto do Mar, São Sebastião - SP, 11601-027, Brasil',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Em%C3%ADlio+Granato+6715+Praia+Canto+do+Mar+S%C3%A3o+Sebasti%C3%A3o+SP+11601-027',
    // Substituir pelo número oficial da clínica (formato DDI+DDD+Número, apenas dígitos)
    whatsappNumber: '5512999999999',
    conciergeName: 'Andressa',
    hours: 'Segunda a Sexta • 08h às 19h (Atendimento com hora marcada)',
  },
  communityName: 'Mulher Inteira',
  team: [
    {
      role: 'Sócia • Gestão & Cuidado',
      name: 'Ana',
      note: 'Espaço reservado para foto oficial, formação e apresentação na Clínica Bio Flow.',
    },
    {
      role: 'Profissional Integrativa',
      name: 'Especialista Bio Flow',
      note: 'Espaço reservado para apresentação da profissional, registro de conselho e terapias.',
    },
    {
      role: 'Profissional Integrativa',
      name: 'Especialista Bio Flow',
      note: 'Espaço reservado para apresentação da profissional, registro de conselho e terapias.',
    },
  ],
} as const;

export const THERAPIES: TherapyItem[] = [
  {
    id: 'ortomolecular',
    name: 'Terapia Ortomolecular',
    shortTag: 'Equilíbrio Celular',
    essence:
      'Restauração bioquímica individualizada para devolver energia, clareza e vitalidade à rotina da mulher.',
    description:
      'Avalia o organismo em profundidade para identificar carências nutricionais, estresse oxidativo e desequilíbrios metabólicos, propondo uma reposição precisa e respeitosa ao ritmo do seu corpo.',
    howItActs:
      'Atua na raiz dos sinais de cansaço persistente, alterações de sono, imunidade fragilizada e desequilíbrios hormonais, criando terreno biológico fértil para a autorregulação.',
    forWhom: [
      'Mulheres com fadiga constante, névoa mental ou queda de vitalidade',
      'Cuidado integrativo nas fases hormonais e transições da mulher',
      'Fortalecimento imunológico e prevenção consciente a longo prazo',
    ],
    sessionNote:
      'Inicia-se com escuta aprofundada, leitura integrativa de exames e plano individualizado.',
  },
  {
    id: 'ozonioterapia',
    name: 'Ozonioterapia',
    shortTag: 'Oxigenação & Modulação',
    essence:
      'Estímulo inteligente à oxigenação tecidual, modulação inflamatória e capacidade regenerativa do organismo.',
    description:
      'Terapia integrativa que utiliza a mistura medicinal de oxigênio e ozônio em doses cuidadosamente calibradas para ativar mecanismos antioxidantes naturais e apoiar processos de recuperação.',
    howItActs:
      'Favorece a microcirculação, modula respostas inflamatórias crônicas e auxilia na vitalidade celular com protocolos seguros e personalizados.',
    forWhom: [
      'Processos inflamatórios persistentes e dores crônicas',
      'Apoio à recuperação tecidual, circulação e disposição física',
      'Integração a programas de reabilitação e saúde metabólica',
    ],
    sessionNote:
      'Aplicação individualizada conforme avaliação biomédica prévia e objetivos terapêuticos.',
  },
  {
    id: 'terapia-neural',
    name: 'Terapia Neural',
    shortTag: 'Regulação do Sistema Nervoso',
    essence:
      'Uma conversa delicada com o sistema nervoso autônomo para liberar memórias de dor e restaurar o fluxo.',
    description:
      'Baseada na compreensão de que o corpo guarda registros de traumas físicos, cicatrizes e estresses emocionais, a Terapia Neural ajuda a reorganizar campos interferentes que mantêm o organismo em estado de alerta.',
    howItActs:
      'Por meio de estímulos sutis em pontos específicos, convida o sistema nervoso a sair do modo de defesa crônica e retomar sua capacidade natural de autorregulação.',
    forWhom: [
      'Dores recorrentes, enxaquecas ou tensões sem resposta definitiva',
      'Cicatrizes físicas ou sobrecargas emocionais refletidas no corpo',
      'Sintomas ligados ao estresse crônico e desregulação autonômica',
    ],
    sessionNote:
      'Construída sobre a história de vida da paciente — porque o corpo lembra e sabe reorganizar.',
  },
  {
    id: 'fisioterapia',
    name: 'Fisioterapia',
    shortTag: 'Movimento & Reabilitação',
    essence:
      'Reabilitação integrativa que respeita a biomecânica, a respiração e a inteligência do movimento feminino.',
    description:
      'Longe de protocolos mecânicos e impessoais, nossa fisioterapia acolhe o corpo por inteiro, integrando reabilitação funcional, alívio de tensões e educação postural consciente.',
    howItActs:
      'Devolve mobilidade, estabilidade e confiança ao corpo, conectando o tratamento físico ao equilíbrio emocional e aos hábitos do cotidiano.',
    forWhom: [
      'Reabilitação musculoesquelética e alívio de dores articulares',
      'Recuperação funcional com olhar individualizado e sem pressa',
      'Mulheres que desejam reconectar movimento, respiração e leveza',
    ],
    sessionNote:
      'Atendimento acolhedor e individualizado em ambiente sereno, sem estética hospitalar.',
  },
];
