# PerfectCar Studio Automotivo — notas do projeto

Site da PerfectCar (estética automotiva, Conselheiro Lafaiete – MG), criado a partir do `apresenta-template`.
Instruções gerais de uso, build e publicação: ver `README.md`.

## Onde está cada coisa

| O quê | Arquivo |
| --- | --- |
| Dados (endereço, WhatsApp, horários, Instagram) e slogan | `src/config/site.ts` |
| Cores e fontes (tema `perfectcar`) | `src/config/theme.ts` |
| Serviços, diferenciais, etapas, FAQ, fotos, pontos clicáveis do hero | `src/data/perfectcar.ts` |
| Símbolo (escudo PC) usado no site e favicon | `public/images/perfectcar-simbolo.svg`, `public/favicon.svg` |
| Fotos (placas desfocadas) | `src/assets/images/*.jpg` |
| Ícone iOS e imagem de compartilhamento | `public/icons/apple-touch-icon.png`, `public/images/og-default.jpg` |
| Logotipo redesenhado (SVG e PNG para o cliente) | `../materiais-perfectcar/logo/nova/` |

## Identidade

- **Logotipo redesenhado** a pedido do briefing ("dar uma melhorada"): mantém o escudo verde com o monograma
  "PC" em letra gótica (como o original), com borda cromada e acabamento limpo; os ramos ornamentais saíram.
  Nome em Saira Semi Condensed. Versões: símbolo, horizontal e vertical (SVG vetorial + PNG).
- Cores: preto `#0A0B0B`, verde do escudo (`#16362A` nas faixas, `#5BB38B` nos botões) e cromado.
- Clima pedido: premium e esportivo (referências: Unique Estética Auto, BH Prime, Saiko Garage).
- Hero com a foto real do estúdio (`PhotoHero`): status aberto/fechado pelo horário, pontos clicáveis
  na foto (PPF, rodas, estúdio) e faixa com horário de hoje, endereço e Instagram.

## Decisões

- **Nome:** o briefing diz "PerfectCar Studio Automotiv"; usamos "PerfectCar Studio Automotivo" (o Google Maps
  e o logotipo antigo usam "Detalhamento Automotivo"). Confirmar a grafia.
- **Serviços:** o briefing pediu "usar os serviços usuais". A lista (PPF, vitrificação, polimento, higienização,
  lavagem detalhada, faróis e acabamentos) segue o padrão de estúdios de estética — **o dono precisa confirmar**,
  principalmente: PPF fosco, PPF em peças internas, lavagem de motor, hidratação de couro.
- Nada de prazos, garantias, marcas de produto ou números — o briefing deixou esses campos em branco.
- Placas do Audi TT e do Opala desfocadas; marca d'água "Redmi Note 10" removida da foto do Opala.
- A foto do para-brisa foi recortada para não mostrar o rosto de quem aparece aplicando a película.

## Pendências com o cliente

- [ ] Confirmar o nome ("Studio Automotivo"?) e aprovar o logotipo redesenhado.
- [ ] Confirmar a lista de serviços e se há um carro-chefe além do PPF.
- [ ] Fotos em alta: fachada, estúdio por dentro, antes e depois, aplicação de PPF (as atuais vêm do Instagram; algumas têm 640 px).
- [ ] Garantia, marcas de PPF/produtos, leva e traz, formas de pagamento (opcionais, só se forem reais).
- [ ] Coordenadas do Google Maps (para o mapa/SEO local) e CEP completo (hoje 36400-000).
- [x] Endereço publicado: https://perfectcar.apresenta.workers.dev (trocar em `site.ts` se houver domínio próprio).
