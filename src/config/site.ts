/**
 * Dados da PerfectCar Studio Automotivo.
 * Fonte: briefing preenchido pelo cliente (nov/2026) e Google Maps.
 * Campos vazios ('') não aparecem no site.
 */
import type { SiteConfig } from './types';

export const site: SiteConfig = {
  demo: false,
  name: 'PerfectCar Studio Automotivo',
  legalName: '',
  cnpj: '',
  description:
    'Estúdio de estética automotiva em Conselheiro Lafaiete, especialista em PPF: proteção de pintura, vitrificação, polimento, higienização e lavagem detalhada.',
  segment: 'Estética automotiva',
  // Preencher com o endereço publicado (ex.: 'https://perfectcar.apresenta.workers.dev' ou domínio próprio)
  domain: '',
  logo: {
    // Símbolo redesenhado pelo APRESENTA Studio a partir do logotipo original (escudo com monograma PC)
    src: '/images/perfectcar-simbolo.svg',
    srcInverted: '/images/perfectcar-simbolo.svg',
    alt: 'PerfectCar',
    width: 180,
    height: 228,
    wordmark: 'PERFECT CAR',
    tagline: 'Studio Automotivo',
  },
  favicon: '/favicon.svg',
  contact: {
    phone: '',
    whatsapp: '5531986901739',
    whatsappMessage: 'Olá! Vim pelo site da PerfectCar e gostaria de agendar um horário.',
    email: '',
    hours: 'Segunda a sexta, 8h às 18h · Sábado, 8h às 14h',
  },
  address: {
    street: 'Av. Vereador Mario Reis Carvalho, 185',
    district: 'Ouro Verde',
    city: 'Conselheiro Lafaiete',
    state: 'MG',
    zip: '36400-000',
    mapsUrl: 'https://www.google.com/maps/place/PerfectCar+Detalhamento+Automotivo/data=!4m2!3m1!1s0x0:0xd01ca4da61031157',
  },
  social: {
    instagram: 'https://www.instagram.com/perfectcar40/',
    facebook: '',
    linkedin: '',
    youtube: '',
  },
  schemaType: 'AutomotiveBusiness',
  areaServed: ['Conselheiro Lafaiete, MG'],
  openingHours: [
    { day: 'Mo', label: 'Segunda', hours: ['08:00', '18:00'] },
    { day: 'Tu', label: 'Terça', hours: ['08:00', '18:00'] },
    { day: 'We', label: 'Quarta', hours: ['08:00', '18:00'] },
    { day: 'Th', label: 'Quinta', hours: ['08:00', '18:00'] },
    { day: 'Fr', label: 'Sexta', hours: ['08:00', '18:00'] },
    { day: 'Sa', label: 'Sábado', hours: ['08:00', '14:00'] },
    { day: 'Su', label: 'Domingo', hours: null },
  ],
  seo: {
    titleTemplate: '%s | PerfectCar Studio Automotivo',
    defaultTitle: 'PerfectCar Studio Automotivo — Estética automotiva e PPF em Conselheiro Lafaiete',
    defaultDescription:
      'Especialista em PPF (película de proteção de pintura), vitrificação, polimento, higienização e lavagem detalhada em Conselheiro Lafaiete. Agende pelo WhatsApp.',
    ogImage: '/images/og-default.jpg',
    locale: 'pt_BR',
    language: 'pt-BR',
  },
};

/** Slogan informado no briefing. */
export const slogan = 'Os detalhes que valorizam.';

/** Mensagens prontas do WhatsApp usadas nos botões. */
export const whatsappMessages = {
  agendar: 'Olá! Vim pelo site da PerfectCar e gostaria de agendar um horário.',
  orcamento: 'Olá! Gostaria de um orçamento. Carro (marca/modelo/ano) e serviço: ',
  ppf: 'Olá! Gostaria de um orçamento de PPF. Carro (marca/modelo/ano): ',
};
