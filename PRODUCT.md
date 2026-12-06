# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Famílias e comunidades judaicas (e amigos) em casa, geralmente no celular, ao anoitecer, acendendo a hanukiá virtual junto com a vela real ou quando não podem acender uma.

## Product Purpose
Hanukiá interativa para Chanucá: mostra a noite atual, permite acender as velas permitidas arrastando o Shamash, traz as bênçãos (hebraico, transliteração, português) e curiosidades geradas pela Gemini. Sucesso: um momento de ritual simples e bonito.

## Positioning
Uma hanukiá que respeita a halachá do calendário: só acende o número de velas da noite, da vela mais nova para a mais antiga.

## Operating Context
Chanucá 2026: 1ª noite ao anoitecer de 4 dez 2026, última noite 11 dez, termina 12 dez. Estado das velas salvo em localStorage.

## Capabilities and Constraints
React 19 + Tailwind 3 + framer-motion. Arrastar Shamash para acender; modal de bênçãos; modal de Curiosidades via Gemini (api/gemini.js). Textos em português do Brasil. Sem restrição visual: liberdade total para o redesign.

## Brand Commitments
Nome "Chanucá Sameach". O crédito da convertesites.com.br foi removido do rodapé a pedido do usuário.

Rito sefaradita (preferência do usuário, bnei anusim): texto das bênçãos em nusach sefaradita ("נר של חנוכה"), pronúncia sefaradita, voz masculina no áudio.

## Evidence on Hand
Bênçãos em hebraico/transliteração/português em PrayerModal.jsx. Imagem de fundo antiga (public/Gemini_Generated_Image_...jpg) — tratada como anti-referência.

## Product Principles
1. O ritual vem primeiro: a hanukiá é o herói, a interface some.
2. Respeito religioso e correção do calendário.
3. Legível e tocável no celular, à luz baixa.
4. Calor, não ostentação.

## Accessibility & Inclusion
Hebraico RTL com tipografia adequada; contraste alto em tema escuro; alternativa a arrastar (toque/teclado) para acender.
