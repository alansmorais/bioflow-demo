export type MemberTier = 'visitante' | 'membro' | 'paciente';

export interface LessonItem {
  id: string;
  title: string;
  duration: string;
  format: 'Vídeo curto' | 'Áudio guiado' | 'Guia de leitura';
  summary: string;
  keyInsight: string;
  reflectionPrompt: string;
}

export interface LearningTrack {
  id: string;
  title: string;
  pillar: string;
  description: string;
  access: 'aberto' | 'membro' | 'paciente';
  estimatedTime: string;
  lessons: LessonItem[];
}

export interface CirclePost {
  id: string;
  circle: 'Acolhimento' | 'Pergunte à Dra. Marli' | 'Jornada & Hábitos' | 'Relatos de Cura';
  author: string;
  authorRole: string;
  timeLabel: string;
  title: string;
  body: string;
  warmthCount: number;
  warmedByMe?: boolean;
  replies: {
    id: string;
    author: string;
    isSpecialist?: boolean;
    timeLabel: string;
    body: string;
  }[];
}

export interface CommunityEvent {
  id: string;
  title: string;
  type: 'Roda Online' | 'Encontro Presencial' | 'Aula Ao Vivo';
  dateLabel: string;
  timeLabel: string;
  location: string;
  host: string;
  access: 'aberto' | 'membro' | 'paciente';
  description: string;
}

export interface BodyJournalEntry {
  id: string;
  dateLabel: string;
  energy: number; // 1-5
  sleep: number; // 1-5
  calm: number; // 1-5
  signal: string;
  note: string;
}

export const TIER_META: Record<
  MemberTier,
  { label: string; badge: string; greetingName: string; description: string }
> = {
  visitante: {
    label: 'Visitante',
    badge: 'Prévia aberta',
    greetingName: 'Bem-vinda',
    description: 'Explora conteúdos abertos de acolhimento e conhece a experiência do ecossistema.',
  },
  membro: {
    label: 'Membro Flow',
    badge: 'Comunidade Flow',
    greetingName: 'Camila',
    description: 'Acesso às trilhas integrativas, círculos de escuta, encontros ao vivo e diário corporal.',
  },
  paciente: {
    label: 'Paciente Bio Flow',
    badge: 'Jornada Integrada',
    greetingName: 'Mariana',
    description: 'Acesso integral à comunidade + guias de preparo e pós-cuidado das terapias presenciais.',
  },
};

export const INITIAL_TRACKS: LearningTrack[] = [
  {
    id: 'escutando-o-corpo',
    title: 'O Corpo Fala: Primeiros Passos na Escuta Consciente',
    pillar: 'Consciência Corporal',
    description:
      'Uma introdução serena à filosofia Bio Flow: como interpretar cansaço, sono e tensões sem culpa, entendendo a inteligência protetora do organismo.',
    access: 'aberto',
    estimatedTime: '25 min • 3 encontros',
    lessons: [
      {
        id: 'esc-1',
        title: 'O corpo não está contra você',
        duration: '8 min',
        format: 'Vídeo curto',
        summary:
          'Por que sintomas recorrentes são sinais de adaptação e proteção — e como mudar a relação de luta contra o próprio corpo para uma relação de escuta.',
        keyInsight: 'Sintoma não é inimigo; é o idioma que o corpo encontrou para pedir ajuste de rota.',
        reflectionPrompt: 'Qual sinal recorrente do seu corpo você tem tentado silenciar nas últimas semanas?',
      },
      {
        id: 'esc-2',
        title: 'Respiração e sistema nervoso em pausa',
        duration: '7 min',
        format: 'Áudio guiado',
        summary:
          'Uma prática respiratória suave de 7 minutos para conduzir o sistema nervoso autônomo do modo de alerta constante para o estado de regeneração.',
        keyInsight: 'A cura fisiológica acontece com mais profundidade quando o organismo percebe segurança.',
        reflectionPrompt: 'O que muda nos seus ombros, mandíbula e abdômen após três expirações mais longas?',
      },
      {
        id: 'esc-3',
        title: 'Mapa simples dos seus ritmos diários',
        duration: '10 min',
        format: 'Guia de leitura',
        summary:
          'Como observar energia matinal, digestão, humor e qualidade do sono ao longo de 7 dias para chegar às consultas com mais clareza.',
        keyInsight: 'Observar padrões com gentileza vale mais do que buscar perfeição em protocolos rígidos.',
        reflectionPrompt: 'Em qual período do dia sua energia naturalmente floresce — e quando ela pede recolhimento?',
      },
    ],
  },
  {
    id: 'ciclos-e-vitalidade',
    title: 'Saúde Integrativa da Mulher: Energia, Ciclos e Inflamação',
    pillar: 'Saúde da Mulher',
    description:
      'Entenda como intestino, eixo hormonal, micronutrientes e emoções conversam entre si em cada fase da vida feminina.',
    access: 'membro',
    estimatedTime: '42 min • 3 encontros',
    lessons: [
      {
        id: 'cic-1',
        title: 'Fadiga feminina: o que os exames comuns nem sempre contam',
        duration: '14 min',
        format: 'Vídeo curto',
        summary:
          'A diferença entre valores "normais" de laboratório e níveis ótimos de vitalidade sob o olhar da Terapia Ortomolecular.',
        keyInsight: 'Estar dentro da referência mínima não significa estar em fluxo pleno de saúde.',
        reflectionPrompt: 'Você sente que acorda realmente restaurada ou apenas funciona no automático?',
      },
      {
        id: 'cic-2',
        title: 'Inflamação silenciosa e rotina anti-sobrecarga',
        duration: '15 min',
        format: 'Guia de leitura',
        summary:
          'Pequenos gestos sustentáveis em alimentação, hidratação e pausas que reduzem o ruído inflamatório sem terrorismo nutricional.',
        keyInsight: 'Consistência gentil transforma a biologia muito mais do que restrições extremas.',
        reflectionPrompt: 'Qual pequeno hábito de cuidado você consegue sustentar com leveza esta semana?',
      },
      {
        id: 'cic-3',
        title: 'Ritual noturno de desaceleração',
        duration: '13 min',
        format: 'Áudio guiado',
        summary:
          'Um convite prático para preparar melatonina, cortisol e mente para um sono verdadeiramente reparador.',
        keyInsight: 'O sono reparador começa duas horas antes de encostar a cabeça no travesseiro.',
        reflectionPrompt: 'Qual estímulo noturno mais rouba a tranquilidade da sua última hora do dia?',
      },
    ],
  },
  {
    id: 'jornada-terapias-clinica',
    title: 'Guia da Paciente: Preparo e Pós-Cuidado nas Terapias Bio Flow',
    pillar: 'Exclusivo Pacientes',
    description:
      'Orientações da Dra. Marli para potencializar os resultados de Terapia Ortomolecular, Ozonioterapia, Terapia Neural e Fisioterapia.',
    access: 'paciente',
    estimatedTime: '30 min • 3 guias',
    lessons: [
      {
        id: 'pac-1',
        title: 'Como preparar o corpo para sua sessão de Ozonioterapia',
        duration: '8 min',
        format: 'Guia de leitura',
        summary:
          'Hidratação, alimentação leve prévia e observação das respostas sutis do corpo nas 48 horas após a aplicação.',
        keyInsight: 'Um organismo hidratado e tranquilo responde com ainda mais harmonia à oxigenação tecidual.',
        reflectionPrompt: 'Anote no seu Diário Flow como se sente 24h e 48h após a sessão.',
      },
      {
        id: 'pac-2',
        title: 'Depois da Terapia Neural: acolhendo a reorganização',
        duration: '11 min',
        format: 'Vídeo curto',
        summary:
          'Por que emoções, leve cansaço ou alívio imediato podem surgir após liberar um campo interferente — e como respeitar esse processo.',
        keyInsight: 'O sistema nervoso precisa de espaço e silêncio para consolidar um novo padrão de equilíbrio.',
        reflectionPrompt: 'Reserve 20 minutos sem telas no dia da sua sessão para sentir o que mudou.',
      },
      {
        id: 'pac-3',
        title: 'Movimento consciente entre sessões de Fisioterapia',
        duration: '11 min',
        format: 'Áudio guiado',
        summary:
          'Sequência breve de mobilidade suave e consciência postural para manter o corpo em fluxo durante a semana.',
        keyInsight: 'Reabilitação se constrói tanto na maca quanto nos gestos cotidianos fora da clínica.',
        reflectionPrompt: 'Como sua postura responde quando você respira fundo antes de iniciar uma tarefa?',
      },
    ],
  },
];

export const INITIAL_POSTS: CirclePost[] = [
  {
    id: 'post-1',
    circle: 'Acolhimento',
    author: 'Dra. Marli Paulino',
    authorRole: 'Biomédica Integrativa • CRBM 59763',
    timeLabel: 'Fixado pela clínica',
    title: 'Bem-vinda à nossa casa de escuta e cuidado consciente',
    body: 'Criamos a Comunidade Flow para que você não caminhe sozinha entre uma consulta e outra. Aqui não há pressa, nem cobrança por perfeição — apenas um espaço seguro para compreender o seu corpo, trocar experiências reais com outras mulheres e construir saúde com leveza.',
    warmthCount: 34,
    replies: [
      {
        id: 'rep-1',
        author: 'Renata M.',
        timeLabel: 'Há 2 dias',
        body: 'Que alívio encontrar um espaço sobre saúde da mulher sem alarmismo e com tanta paz visual. Já me sinto acolhida.',
      },
    ],
  },
  {
    id: 'post-2',
    circle: 'Pergunte à Dra. Marli',
    author: 'Fernanda S.',
    authorRole: 'Membro Flow',
    timeLabel: 'Há 1 dia',
    title: 'Como saber se meu cansaço no fim da tarde tem relação com ritmo ou carência nutricional?',
    body: 'Tenho dormido 7 horas por noite, mas por volta das 15h sinto uma queda brusca de energia e vontade de doce. Já comecei a anotar no diário corporal, mas queria entender por onde investigar.',
    warmthCount: 19,
    replies: [
      {
        id: 'rep-2',
        author: 'Dra. Marli Paulino',
        isSpecialist: true,
        timeLabel: 'Há 18 horas',
        body: 'Excelente observação, Fernanda! Essa queda das 15h costuma unir três conversas: qualidade do sono profundo, curva de glicemia/cortisol e reservas como ferro, B12 e magnésio. Continue registrando por 7 dias no Diário "O Corpo Fala" — esses dados tornam a avaliação ortomolecular muito mais precisa.',
      },
    ],
  },
  {
    id: 'post-3',
    circle: 'Relatos de Cura',
    author: 'Juliana C.',
    authorRole: 'Paciente Bio Flow • São Sebastião',
    timeLabel: 'Há 3 dias',
    title: 'Primeira semana após unir Terapia Neural e pausas conscientes',
    body: 'Convivia com uma tensão cervical há anos e sempre achava que era "normal da rotina". Depois da segunda sessão e dos áudios de respiração daqui, percebi pela primeira vez meus ombros soltos ao dirigir. Cura realmente se constrói aos poucos.',
    warmthCount: 27,
    replies: [],
  },
];

export const COMMUNITY_EVENTS: CommunityEvent[] = [
  {
    id: 'evt-1',
    title: 'Roda de Escuta: Quando o cansaço feminino pede novo ritmo',
    type: 'Roda Online',
    dateLabel: 'Quinta-feira • 24 de Abr',
    timeLabel: '19h30 às 20h45',
    location: 'Sala ao vivo na Comunidade Flow',
    host: 'Dra. Marli Paulino',
    access: 'aberto',
    description:
      'Um encontro aberto e íntimo para conversarmos sobre fadiga silenciosa, sistema nervoso e primeiros passos de reorganização.',
  },
  {
    id: 'evt-2',
    title: 'Aula Integrativa: Intestino, Humor e Equilíbrio Hormonal',
    type: 'Aula Ao Vivo',
    dateLabel: 'Terça-feira • 06 de Mai',
    timeLabel: '20h00 às 21h15',
    location: 'Transmissão exclusiva para Membros Flow',
    host: 'Dra. Marli Paulino',
    access: 'membro',
    description:
      'Como o terreno intestinal dialoga com a clareza mental, a pele e o ciclo feminino, com espaço aberto para perguntas.',
  },
  {
    id: 'evt-3',
    title: 'Manhã de Respiração, Movimento e Chá Botânico na Clínica',
    type: 'Encontro Presencial',
    dateLabel: 'Sábado • 17 de Mai',
    timeLabel: '09h00 às 11h30',
    location: 'Clínica Bio Flow • Praia Canto do Mar, São Sebastião',
    host: 'Dra. Marli Paulino & Equipe Fisioterapia',
    access: 'paciente',
    description:
      'Vivência presencial em grupo reduzido para reconectar respiração, mobilidade gentil e comunidade à beira-mar.',
  },
];

export const INITIAL_JOURNAL: BodyJournalEntry[] = [
  {
    id: 'j-1',
    dateLabel: 'Ontem • 21:10',
    energy: 4,
    sleep: 4,
    calm: 5,
    signal: 'Corpo leve e respiração ampla',
    note: 'Fiz a pausa de 7 minutos antes do jantar e notei muito menos tensão nos ombros.',
  },
  {
    id: 'j-2',
    dateLabel: 'Há 3 dias • 18:40',
    energy: 3,
    sleep: 3,
    calm: 3,
    signal: 'Cansaço no fim da tarde',
    note: 'Dia intenso de trabalho sem pausas. Lembrar de hidratar melhor pela manhã.',
  },
];
