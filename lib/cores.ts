// Paleta do consultório da Caroline: dourado e champanhe, tirados do logo
// (dourado sobre preto) e do Instagram dela (destaques dourados, posts em
// bege-champanhe). Fundo claro e quente, texto café-escuro, e o dourado
// em dois papéis: "brand" (dourado antigo, escuro o bastante para botão e
// texto) e "ouro" (o dourado vivo do logo, para detalhes e fundos escuros).
//
// Fonte única das cores: usada pelo tailwind.config.ts (classes `bg-brand`,
// `text-ouro`...) e por arquivos que não passam pelo Tailwind.
//
// Contraste (WCAG) conferido para texto: `card` sobre `brand` 4,9:1;
// `brand` sobre `paper` 4,6:1; `paper` sobre `brand-dark` 14,4:1;
// `brand-light` sobre `brand-dark` 8,4:1; `ouro` sobre `brand-dark` 6,2:1.
// `ouro` sobre fundo claro tem só 2,3:1: use-o ali apenas em detalhes
// decorativos, nunca em texto. Ao trocar um tom, refaça essas contas.
export const cores = {
  // Texto principal: café quase preto.
  ink: "#2A2119",
  // Fundo: creme champanhe.
  paper: "#F4EDE0",
  card: "#FBF7EF",
  brand: {
    // Dourado antigo: botões, links e texto de destaque.
    DEFAULT: "#8A6524",
    // Champanhe dourado (destaques do Instagram): seleção, detalhes.
    light: "#D7B26F",
    // Preto-café: seções escuras e hover dos botões (como o logo).
    dark: "#241C15"
  },
  // Dourado vivo do logo: detalhes e acentos sobre fundo escuro.
  ouro: "#C59636"
};
