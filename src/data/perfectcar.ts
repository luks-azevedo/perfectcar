/**
 * Conteúdo das páginas da PerfectCar Studio Automotivo.
 * Fonte: briefing do cliente ("especialista em PPF"; serviços: "usar os serviços usuais").
 * A lista de serviços segue o padrão de estúdios de estética automotiva — o dono deve confirmar
 * o que é feito (ver PROJETO.md). Nada de prazos, garantias, marcas de produto ou números inventados.
 */
import Shield from '@lucide/astro/icons/shield';
import Sparkles from '@lucide/astro/icons/sparkles';
import Gem from '@lucide/astro/icons/gem';
import Armchair from '@lucide/astro/icons/armchair';
import Droplets from '@lucide/astro/icons/droplets';
import Lightbulb from '@lucide/astro/icons/lightbulb';
import CalendarCheck from '@lucide/astro/icons/calendar-check';
import Search from '@lucide/astro/icons/search';
import Wrench from '@lucide/astro/icons/wrench';
import KeyRound from '@lucide/astro/icons/key-round';
import Clock from '@lucide/astro/icons/clock';
import MessageCircle from '@lucide/astro/icons/message-circle';

import estudioCorolla from '../assets/images/estudio-corolla.jpg';
import audi from '../assets/images/audi-tt.jpg';
import camaro from '../assets/images/camaro.jpg';
import roda from '../assets/images/roda.jpg';
import estudioOpala from '../assets/images/estudio-opala.jpg';
import aplicacao from '../assets/images/aplicacao-parabrisa.jpg';
import { site } from '../config/site';
import type { ContentImage, FAQItem, FeatureItem, ServiceItem } from '../types/content';

export const photos = {
  hero: { src: estudioCorolla, alt: 'Toyota Corolla preto no estúdio da PerfectCar, sob o teto de luzes de LED' } satisfies ContentImage,
  audi: { src: audi, alt: 'Audi TT RS preto com a pintura espelhada no estúdio da PerfectCar' } satisfies ContentImage,
  camaro: { src: camaro, alt: 'Chevrolet Camaro branco com faixas pretas no estúdio' } satisfies ContentImage,
  roda: { src: roda, alt: 'Roda esportiva coberta de espuma durante a lavagem detalhada' } satisfies ContentImage,
  estudio: { src: estudioOpala, alt: 'Salão do estúdio com teto de LED em hexágonos e um Opala clássico' } satisfies ContentImage,
  aplicacao: { src: aplicacao, alt: 'Para-brisa refletindo as luzes do estúdio durante a aplicação de película' } satisfies ContentImage,
};

export const gallery: ContentImage[] = [photos.audi, photos.camaro, photos.roda, photos.estudio, photos.aplicacao];

/** Pontos clicáveis sobre a foto do hero (x/y em % da imagem). */
export const heroHotspots = [
  {
    x: 62,
    y: 52,
    title: 'PPF',
    text: 'Película transparente que protege a pintura contra riscos, pedriscos e manchas, sem mudar a cor do carro.',
    link: { label: 'Saiba mais', href: '/servicos#ppf' },
  },
  {
    x: 31,
    y: 70,
    title: 'Rodas e detalhes',
    text: 'Limpeza detalhada de rodas, caixas de roda e acabamentos, com vitrificação para facilitar a limpeza.',
    link: { label: 'Ver serviços', href: '/servicos' },
  },
  {
    x: 58,
    y: 12,
    title: 'O estúdio',
    text: 'Ambiente coberto, com iluminação em LED e atendimento com hora marcada.',
    link: { label: 'Conheça o estúdio', href: '/sobre' },
  },
];

export const services: ServiceItem[] = [
  {
    id: 'ppf',
    icon: Shield,
    title: 'PPF — proteção de pintura',
    description:
      'Película transparente de poliuretano aplicada sobre a pintura. Protege contra riscos, pedriscos, insetos e manchas, mantendo a cor original.',
    details: [
      'Carro completo',
      'Frente completa: para-choque, capô, para-lamas e retrovisores',
      'Áreas de impacto: soleiras, maçanetas e bordas de porta',
      'Faróis e lanternas',
      'Acabamento brilhante ou fosco',
      'Peças internas em black piano e telas',
    ],
  },
  {
    id: 'vitrificacao',
    icon: Gem,
    title: 'Vitrificação',
    description: 'Camada de proteção que realça o brilho, repele a água e facilita a limpeza do dia a dia.',
    details: ['Pintura', 'Rodas', 'Vidros', 'Plásticos externos'],
  },
  {
    id: 'polimento',
    icon: Sparkles,
    title: 'Polimento e correção de pintura',
    description: 'Recupera o brilho e a profundidade da pintura, reduzindo riscos superficiais e marcas de lavagem.',
    details: [
      'Descontaminação da pintura',
      'Polimento técnico',
      'Correção de riscos superficiais e hologramas',
      'Enceramento e selantes',
    ],
  },
  {
    id: 'higienizacao',
    icon: Armchair,
    title: 'Higienização interna',
    description: 'Limpeza profunda do interior, com cuidado para cada tipo de material.',
    details: ['Bancos e carpetes', 'Teto e forros de porta', 'Limpeza e hidratação de couro', 'Painel, console e plásticos internos'],
  },
  {
    id: 'lavagem',
    icon: Droplets,
    title: 'Lavagem detalhada',
    description: 'Lavagem técnica, feita com calma e produtos adequados para não marcar a pintura.',
    details: ['Lavagem externa detalhada', 'Rodas e caixas de roda', 'Aspiração e limpeza interna', 'Lavagem de motor'],
  },
  {
    id: 'detalhes',
    icon: Lightbulb,
    title: 'Faróis e acabamentos',
    description: 'Recuperação dos detalhes que mais denunciam o desgaste do carro.',
    details: ['Revitalização de faróis', 'Renovação de plásticos externos', 'Proteção de borrachas e frisos'],
  },
];

export const studio: FeatureItem[] = [
  {
    icon: Shield,
    title: 'Especialista em PPF',
    description: 'A proteção de pintura é o foco do estúdio: do carro completo às áreas de maior impacto.',
  },
  {
    icon: CalendarCheck,
    title: 'Hora marcada',
    description: 'Atendimento agendado pelo WhatsApp, para o seu carro receber o tempo que precisa.',
  },
  {
    icon: Lightbulb,
    title: 'Estúdio coberto',
    description: 'Ambiente fechado e iluminado em LED, onde cada detalhe da pintura fica à vista.',
  },
  {
    icon: KeyRound,
    title: 'Do dia a dia ao esportivo',
    description: 'Cuidado de estúdio para carros de uso diário, esportivos, clássicos e de luxo.',
  },
];

export const steps: FeatureItem[] = [
  {
    icon: MessageCircle,
    title: 'Fale pelo WhatsApp',
    description: 'Envie o modelo do carro e o serviço que procura. Se tiver fotos, melhor ainda.',
  },
  {
    icon: Search,
    title: 'Avaliação e orçamento',
    description: 'Avaliamos o estado do carro e indicamos o serviço mais adequado.',
  },
  {
    icon: Clock,
    title: 'Agendamento',
    description: 'Combinamos o dia e o horário de entrada no estúdio.',
  },
  {
    icon: Wrench,
    title: 'Execução e entrega',
    description: 'O serviço é feito no estúdio e o carro é entregue pronto para rodar.',
  },
];

export const faq: FAQItem[] = [
  {
    question: 'O que é PPF?',
    answer:
      'PPF (Paint Protection Film) é uma película transparente de poliuretano aplicada sobre a pintura. Ela funciona como uma barreira física contra riscos, pedriscos, insetos e manchas, sem mudar a cor do carro.',
  },
  {
    question: 'Qual a diferença entre PPF e vitrificação?',
    answer:
      'O PPF é uma película com espessura, que absorve impactos e riscos. A vitrificação é uma camada fina que realça o brilho e facilita a limpeza, mas não protege contra pedriscos. Os dois podem ser combinados.',
  },
  {
    question: 'Posso escolher só algumas partes do carro para o PPF?',
    answer:
      'Sim. Além do carro completo, é possível proteger só a frente ou as áreas que mais sofrem com impactos e riscos, como soleiras, maçanetas e bordas de porta.',
  },
  {
    question: 'Preciso agendar?',
    answer: 'Sim, o atendimento é com hora marcada. Agende pelo WhatsApp informando o modelo do carro e o serviço.',
  },
  {
    question: 'Quanto custa?',
    answer:
      'O valor depende do modelo, do estado da pintura e do serviço escolhido. Envie os dados do carro pelo WhatsApp para receber um orçamento.',
  },
  {
    question: 'Qual o horário de funcionamento?',
    answer: `${site.contact.hours}. Domingo fechado.`,
  },
];
