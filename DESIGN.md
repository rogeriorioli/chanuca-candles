# Design

**Mundo:** papel recortado. Uma janela de arcos de papel azul-noite em camadas, a hanukiá no peitoril, como as janelas onde se acende Chanucá.

- **Cor (Drenched):** ground `night #0d1230`; arcos `arch-1..4` (#141c52 → #3157bd); folha clara `paper #e6edf9`; fogo `flame` (#ff7a1a, #ffb52e, #fff0b8) só nas chamas e na ação principal. Sem dourado neon, sem roxo.
- **Tipo:** Frank Ruhl Libre (títulos e hebraico) + Assistant (texto). Hebraico sempre `lang="he" dir="rtl"`.
- **Profundidade:** sombras com deslocamento e desfoque suaves, como camadas de papel. Sem vidro, sem halos de brilho, sem cards.
- **Luz:** um único gradiente quente atrás da hanukiá, cuja intensidade cresce com o número de velas acesas.
- **Movimento:** a chama tremula devagar; acender é um "kindle" de 700ms; respeita `prefers-reduced-motion`.
- **Controles:** uma ação primária (âmbar), o resto são botões de texto sublinhados. Painéis de papel claro sobem da base.
- **Áudio:** bênçãos em hebraico geradas por `scripts/gerar-audio.mjs` (voz masculina), com voz do navegador como alternativa.
