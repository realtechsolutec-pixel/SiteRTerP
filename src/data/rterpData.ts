export const WHATSAPP_NUMBER = '5574999844408';

export const WHATSAPP_LINKS = {
  trial:
    'https://wa.me/5574999844408?text=Ol%C3%A1!%20Quero%20testar%20o%20sistema%20RTerp%20por%207%20dias%20gr%C3%A1tis..',
  plan1:
    'https://wa.me/5574999844408?text=Ol%C3%A1!%20Tenho%20interesse%20no%20Plano%201%20(R%24%2069%2C90)%20do%20RTerp.',
  plan2:
    'https://wa.me/5574999844408?text=Ol%C3%A1!%20Quero%20testar%20o%20Plano%202%20Completo%20com%20IA%20(R%24%20149%2C90)%20do%20RTerp.',
  general:
    'https://wa.me/5574999844408?text=Ol%C3%A1!%20Gostaria%20de%20tirar%20uma%20d%C3%BAvida%20sobre%20o%20RTerp.',
};

// Cole aqui a URL de incorporação do YouTube ou Instagram Reels (ex: "https://www.youtube.com/embed/SEU_VIDEO_ID?autoplay=1")
export const DEMO_VIDEO_EMBED_URL = '';

export const NAV_LINKS = [
  { label: 'Demonstração', href: '#demonstracao' },
  { label: 'Atendente IA', href: '#atendente-ia' },
  { label: 'Calculadora', href: '#calculadora' },
  { label: 'Planos', href: '#planos' },
  { label: 'Dúvidas', href: '#duvidas' },
];

export interface PainPointItem {
  number: string;
  painTitle: string;
  painDescription: string;
  solutionTitle: string;
  solutionDescription: string;
}

export const PAIN_POINTS: PainPointItem[] = [
  {
    number: '01',
    painTitle: 'Demora no WhatsApp',
    painDescription:
      'Perder orçamentos para o concorrente enquanto você está reparando placas no microscópio ou em visita externa.',
    solutionTitle: 'Atendimento instantâneo 24h',
    solutionDescription:
      'A IA do RTerp responde em segundos no seu número, consulta a Ordem de Serviço real e passa preços do estoque.',
  },
  {
    number: '02',
    painTitle: 'Peças esquecidas na OS',
    painDescription:
      'Trocar conectores, telas ou componentes na correria da bancada e esquecer de somar no orçamento final.',
    solutionTitle: 'Lançamento e baixa na hora',
    solutionDescription:
      'Adicionou a peça na OS pelo celular, o valor soma automático no recibo e o estoque é descontado na mesma hora.',
  },
  {
    number: '03',
    painTitle: 'Falta de controle financeiro',
    painDescription:
      'Fechar o mês sem saber o lucro líquido real da oficina ou errar o cálculo de comissão de cada técnico.',
    solutionTitle: 'Lucro líquido e comissão automática',
    solutionDescription:
      'Veja entradas, custos de peças, metas diárias e quanto cada técnico tem a receber sem planilhas manuais.',
  },
];

export interface AiCapability {
  title: string;
  description: string;
}

export const AI_CAPABILITIES: AiCapability[] = [
  {
    title: 'Consulta real de Ordem de Serviço',
    description:
      'O cliente pergunta "Meu aparelho já ficou pronto?" e a IA consulta o status, técnico responsável e valor exato direto no banco de dados.',
  },
  {
    title: 'Verifica peças no estoque',
    description:
      'Informa disponibilidade imediata e preço real de telas, baterias e acessórios cadastrados sem inventar valores.',
  },
  {
    title: 'Agendamento automático',
    description:
      'Agenda visitas técnicas e horários de entrega de aparelhos respeitando a grade de atendimento da sua loja.',
  },
  {
    title: 'Transbordo inteligente com resumo',
    description:
      'Se o caso exigir avaliação de bancada, a IA resume toda a conversa e aciona o técnico pronto para fechar o serviço.',
  },
];

export interface ChatMessage {
  id: string;
  sender: 'client' | 'ai';
  text: string;
  time: string;
}

export interface ChatScenario {
  id: string;
  label: string;
  messages: ChatMessage[];
}

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    id: 'os-pelicula',
    label: 'OS #1048 (Samsung A54) + Película',
    messages: [
      {
        id: 'm1',
        sender: 'client',
        text: 'Boa tarde! O meu Samsung A54 da OS #1048 já ficou pronto?',
        time: '14:12',
      },
      {
        id: 'm2',
        sender: 'ai',
        text: 'Boa tarde! Consultei aqui no sistema:\n\n• OS #1048 — Samsung Galaxy A54\n• Status: Pronto para retirada\n• Serviço: Troca de tela frontal original + testes de bancada\n• Total: R$ 420,00 (garantia de 90 dias)\n\nPosso reservar um horário hoje para você retirar?',
        time: '14:12',
      },
      {
        id: 'm3',
        sender: 'client',
        text: 'Show! Vocês têm película 3D pro A54 em estoque pra já colocar na retirada?',
        time: '14:13',
      },
      {
        id: 'm4',
        sender: 'ai',
        text: 'Temos sim! Película 3D Premium Samsung A54 disponível em estoque (6 unidades) por R$ 35,00 já aplicada.\n\nQuer que eu já deixe separada junto com a OS #1048 para às 16h?',
        time: '14:13',
      },
    ],
  },
  {
    id: 'orcamento-estoque',
    label: 'Consulta de Bateria + Agendamento',
    messages: [
      {
        id: 'b1',
        sender: 'client',
        text: 'Olá, vocês têm bateria de iPhone 11 pra trocar hoje e quanto fica?',
        time: '10:04',
      },
      {
        id: 'b2',
        sender: 'ai',
        text: 'Olá! Conferi nosso estoque agora:\n\n• Bateria iPhone 11 (Linha Gold c/ saúde 100%): disponível (4 unid.)\n• Valor completo com mão de obra: R$ 260,00\n• Tempo médio de bancada: 45 minutos\n\nTemos horário livre hoje às 14:30 ou às 16:00. Qual prefere?',
        time: '10:04',
      },
      {
        id: 'b3',
        sender: 'client',
        text: 'Pode marcar às 14:30!',
        time: '10:05',
      },
      {
        id: 'b4',
        sender: 'ai',
        text: 'Agendado para hoje às 14:30! Já pré-cadastrei sua entrada na bancada para agilizar na chegada. Até logo!',
        time: '10:05',
      },
    ],
  },
  {
    id: 'transbordo-placa',
    label: 'Reparo de Placa (Transbordo)',
    messages: [
      {
        id: 't1',
        sender: 'client',
        text: 'Meu notebook molhou o teclado ontem e agora não dá sinal de vida. Tem conserto?',
        time: '16:28',
      },
      {
        id: 't2',
        sender: 'ai',
        text: 'Recomendamos não tentar ligar nem carregar o notebook para evitar curto na placa-mãe. Fazemos banho químico e reparo avançado de placa.\n\nPara agilizar sua análise técnica, qual é a marca/modelo do notebook?',
        time: '16:28',
      },
      {
        id: 't3',
        sender: 'client',
        text: 'É um Dell Inspiron 15 3520.',
        time: '16:29',
      },
      {
        id: 't4',
        sender: 'ai',
        text: 'Perfeito! Já enviei um resumo do seu caso (Dell Inspiron 15 3520 com contato líquido) para o nosso técnico especialista de bancada. Ele já vai te chamar aqui em instantes com as instruções de prioridade.',
        time: '16:29',
      },
    ],
  },
];

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'os-fotos',
    number: '01',
    title: 'Ordens de Serviço com Fotos',
    description:
      'Registro completo de entrada e saída com fotos do aparelho, checklist de defeitos, termo de garantia e envio do comprovante direto no WhatsApp.',
    highlight: true,
  },
  {
    id: 'estoque',
    number: '02',
    title: 'Estoque e Baixa Automática',
    description:
      'Lançou a peça na OS, o sistema soma no orçamento na hora e desconta do estoque automaticamente, evitando prejuízos na bancada.',
  },
  {
    id: 'pdv-catalogo',
    number: '03',
    title: 'Vendas (PDV) + Catálogo Online Próprio',
    description:
      'Frente de caixa ágil no balcão e link exclusivo da vitrine virtual da sua loja para receber pedidos de acessórios e aparelhos online.',
  },
  {
    id: 'financeiro',
    number: '04',
    title: 'Financeiro, Metas e Comissões',
    description:
      'Contas a pagar e receber, alertas de inadimplência, acompanhamento de meta diária e cálculo automático de comissão por técnico.',
  },
  {
    id: 'offline',
    number: '05',
    title: 'Modo Offline Inteligente',
    description:
      'A internet da loja caiu? Continue abrindo OS, fechando vendas e consultando peças normalmente. Tudo sincroniza ao reconectar.',
    highlight: true,
  },
  {
    id: 'permissoes',
    number: '06',
    title: 'Permissões por Equipe',
    description:
      'O proprietário enxerga o financeiro e margem completos; os técnicos acessam apenas a fila da bancada, suas OS e próprias comissões.',
  },
];

export interface TestimonialItem {
  name: string;
  shop: string;
  city: string;
  quote: string;
  avatar: string;
  initials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Carlos Mendes',
    shop: 'CM Cell & Eletrônica',
    city: 'Feira de Santana, BA',
    quote:
      'Eu parava a solda na placa toda hora pra responder "já ficou pronto?". Com a IA do RTerp, o cliente consulta a OS sozinho e eu ganhei umas 2 horas livres por dia.',
    avatar: '/src/assets/images/avatar_carlos_mendes_1797095137460.jpg',
    initials: 'CM',
  },
  {
    name: 'Breno Silva',
    shop: 'TechFix Assistência',
    city: 'Campinas, SP',
    quote:
      'Antes eu esquecia de cobrar peça pequena na OS. Hoje lanço no celular, já desconta do estoque e sai no comprovante do cliente.',
    avatar: '/src/assets/images/avatar_breno_silva_1797095136124.jpg',
    initials: 'BS',
  },
  {
    name: 'Rafael Costa',
    shop: 'RC Informática',
    city: 'Juazeiro, BA',
    quote:
      'Aqui a internet oscila muito e outros sistemas travavam. O modo offline do RTerp salvou meu balcão.',
    avatar: '/src/assets/images/avatar_rafael_costa_1797095136131.jpg',
    initials: 'RC',
  },
];

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  period: string;
  featured?: boolean;
  badgeText?: string;
  features: string[];
  excludedNote?: string;
  ctaLabel: string;
  ctaHref: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'essencial',
    name: 'Plano 1 — Gestão Essencial',
    subtitle: 'App Android + Acesso Web para organizar OS, estoque, vendas e financeiro.',
    price: '69,90',
    period: '/mês',
    featured: false,
    features: [
      'App Android nativo + Acesso Web no PC',
      'Ordens de Serviço ilimitadas com fotos',
      'Estoque integrado com baixa automática',
      'PDV de balcão + Catálogo Online próprio',
      'Financeiro completo, metas e comissões',
      'Agenda de visitas técnicas e modo offline',
    ],
    excludedNote: 'Sem Atendente Virtual IA 24h no WhatsApp',
    ctaLabel: 'Começar com Plano 1',
    ctaHref: WHATSAPP_LINKS.plan1,
  },
  {
    id: 'completo-ia',
    name: 'Plano 2 — Gestão Completa + Atendente IA',
    subtitle: 'Todo o sistema de gestão somado à atendente virtual 24h no seu WhatsApp.',
    price: '149,90',
    period: '/mês',
    featured: true,
    badgeText: 'Mais Escolhido',
    features: [
      'Tudo incluído no Plano 1 (App + Web + Offline)',
      'Atendente Virtual IA 24h no WhatsApp via QR Code',
      'Consulta automática de status e valor de OS',
      'Verificação em tempo real de peças no estoque',
      'Agendamento automático de entregas e visitas',
      'Transbordo inteligente com resumo e mural de avisos',
    ],
    ctaLabel: 'Testar Plano Completo + IA',
    ctaHref: WHATSAPP_LINKS.plan2,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Preciso de computador potente para usar o RTerp?',
    answer:
      'Não. O RTerp foi desenvolvido para ser leve e ágil: funciona diretamente no seu celular Android (ótimo para tirar fotos na bancada) e em qualquer navegador de computador, notebook ou tablet.',
  },
  {
    question: 'A IA usa o meu próprio número de WhatsApp da loja?',
    answer:
      'Sim. Você não precisa trocar de número nem contratar linhas complexas. Basta escanear o QR Code dentro do próprio aplicativo RTerp para conectar o WhatsApp oficial da sua assistência em segundos.',
  },
  {
    question: 'O sistema continua funcionando se a internet da loja cair?',
    answer:
      'Sim. O RTerp conta com arquitetura offline-first inteligente: você continua abrindo Ordens de Serviço, lançando peças e realizando vendas no balcão mesmo sem conexão, e tudo sincroniza automaticamente quando a internet voltar.',
  },
  {
    question: 'Posso começar no Plano 1 e ativar a Atendente IA depois?',
    answer:
      'Com certeza. Você pode iniciar no Plano Gestão Essencial (R$ 69,90/mês) e fazer o upgrade para o Plano Completo com IA a qualquer momento com apenas 1 clique dentro do próprio sistema, sem perder nenhum dado.',
  },
];
