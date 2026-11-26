/**
 * Menus do site. Cada `href` deve apontar para uma página existente em src/pages
 * (ou para uma âncora, ex.: '/#faq').
 */
import type { NavigationConfig } from './types';

export const navigation: NavigationConfig = {
  main: [
    { label: 'Início', href: '/' },
    { label: 'Serviços', href: '/servicos' },
    { label: 'O estúdio', href: '/sobre' },
    { label: 'Contato', href: '/contato' },
  ],
  cta: { label: 'Agendar', href: '/contato' },
  footer: [
    {
      title: 'Navegação',
      links: [
        { label: 'Início', href: '/' },
        { label: 'Serviços', href: '/servicos' },
        { label: 'O estúdio', href: '/sobre' },
        { label: 'Contato', href: '/contato' },
      ],
    },
    {
      title: 'Serviços',
      links: [
        { label: 'PPF', href: '/servicos#ppf' },
        { label: 'Vitrificação', href: '/servicos#vitrificacao' },
        { label: 'Polimento', href: '/servicos#polimento' },
        { label: 'Higienização interna', href: '/servicos#higienizacao' },
      ],
    },
  ],
};
