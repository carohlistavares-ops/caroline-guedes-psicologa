// Todo o texto do site fica centralizado aqui.
// Para editar qualquer parágrafo do site, basta mexer neste arquivo —
// não é necessário tocar nos componentes.
//
// Atenção (Código de Ética do Psicólogo, art. 20): não usar o preço como
// propaganda. Nada de valores em reais, "barato", "promoção" ou descontos.
// "Valor social" é tratado como disponibilidade de vagas, sem números.
// Ele existe só no atendimento on-line, com vagas limitadas (nunca no
// presencial): sempre dizer que a pessoa precisa consultar a disponibilidade.

export const site = {
  nome: "Caroline Guedes",
  titulo: "Psicóloga Clínica",
  crp: "CRP 13/12977",
  conselho: "Conselho Regional de Psicologia da 13ª Região",
  // Domínio oficial: usado no canonical, sitemap, robots e dados estruturados.
  url: "https://www.psicarolineguedes.com.br",
  whatsapp: "https://wa.me/5583991421977",
  telefone: "+55 83 99142-1977",
  telefoneExibicao: "(83) 99142-1977",
  email: "psicarolguedes@gmail.com",
  cidade: "Presencial em Campina Grande · On-line para todo o Brasil",
  // Consultório presencial. Exibido primeiro o local (prédio e sala), depois
  // a rua. Mantenha idêntico ao Perfil da Empresa no Google (mesma grafia).
  endereco: {
    local: "Mundo Plaza Mall",
    sala: "Sala 906",
    rua: "R. Paulo de Frontin, 170",
    bairro: "Estação Velha",
    cidade: "Campina Grande",
    uf: "PB",
    cep: "58400-310",
    // Ponto de referência conhecido na cidade.
    referencia: "Às margens do Açude Velho",
    // Busca usada no mapa e no botão "Como chegar".
    buscaMapa: "Mundo Plaza, R. Paulo de Frontin, 170 - Estação Velha, Campina Grande - PB, 58400-310"
  },
  // O presencial é só com agendamento: por isso não há horário de
  // funcionamento (openingHours) nos dados estruturados.
  // Logotipo (pasta public/midias/marca). O original é dourado sobre preto;
  // sobre o fundo claro do site usa-se a versão "ouro" (dourado antigo, em
  // cor chapada), que continua legível em tamanho pequeno.
  marca: {
    emblema: "/midias/marca/emblema-ouro.png",
    logo: "/midias/marca/logo-ouro.png",
    logoDourado: "/midias/marca/logo-dourado.png",
    alt: "Logotipo de Caroline Guedes, psicóloga"
  },
  // Foto profissional: usada nos dados estruturados (Google).
  foto: "/midias/hero/photo_2026-07-30_21-51-12.jpg",
  // Data de publicação dos vídeos (dados estruturados VideoObject).
  videosPublicadosEm: "2026-12-19",
  desenvolvidoPor: {
    texto: "Desenvolvido por",
    autor: "Felluz",
    url: "https://felluzstudio.com.br/"
  }
};

// Textos para buscadores e compartilhamento (WhatsApp, Instagram etc.).
// Foco: pacientes de Campina Grande e região ("psicóloga em Campina Grande").
// "Valor social" fica na descrição e no texto da página, não no título.
export const seo = {
  titulo: "Psicóloga em Campina Grande - PB | Caroline Guedes",
  descricao:
    "Psicóloga humanista em Campina Grande para adolescentes, adultos e idosos. Presencial no Mundo Plaza (Açude Velho) e on-line para todo o Brasil. CRP 13/12977.",
  // Imagem de compartilhamento (WhatsApp, Instagram etc.), 1200x630 e leve
  // (< 300 KB, senão o WhatsApp pode não exibir a prévia). Se mudar o título
  // ou a foto do hero, refaça esta arte também.
  imagem: "/midias/compartilhamento/caroline-guedes-psicologa.jpg",
  imagemAlt: "Caroline Guedes, psicóloga clínica em Campina Grande",
  servicos: [
    "Psicoterapia humanista para adolescentes, adultos e idosos",
    "Psicoterapia presencial em Campina Grande",
    "Psicoterapia on-line",
    "Atendimento psicológico on-line com valor social",
    "Terapia para dependência emocional"
  ],
  temas: [
    "Psicologia humanista",
    "Neuropsicologia",
    "Psicologia em Saúde",
    "Dependência emocional",
    "Saúde emocional da mulher"
  ]
};

export const navegacao = {
  links: [
    { href: "#sobre", label: "Sobre mim" },
    { href: "#trajetoria", label: "Trajetória" },
    { href: "#consultorio", label: "Consultório" },
    { href: "#redes", label: "Redes sociais" }
  ],
  cta: "Agende sua consulta",
  ctaCurto: "Agendar",
  abrirMenu: "Abrir menu"
};

export const redesSociais = {
  rotulo: "Vamos continuar em contato",
  titulo: "Redes sociais",
  links: [
    // O WhatsApp não entra aqui: ele já está nos botões do agendamento.
    {
      nome: "Instagram",
      icone: "instagram",
      url: "https://www.instagram.com/psi.carolguedes/",
      usuario: "@psi.carolguedes"
    },
    {
      nome: "E-mail",
      icone: "email",
      url: `mailto:${site.email}`,
      usuario: site.email
    }
  ] as const
};

export const hero = {
  titulo: "Um espaço ético e acolhedor para reconstruir a sua história",
  subtitulo:
    "Psicoterapia com abordagem humanista para adolescentes, adultos e idosos, com atendimento presencial em Campina Grande e on-line para todo o Brasil.",
  cta: "Agendar consulta",
  // Vídeo de apresentação (vertical 9:16, com fala). Toca sem som em loop
  // como prévia; o botão "ouvir" recomeça do início com som.
  video: {
    src: "/midias/hero/apresentacao.mp4",
    capa: "/midias/hero/apresentacao-capa.jpg",
    alt: "Vídeo em que Caroline Guedes, psicóloga clínica, se apresenta",
    ouvir: "Ouvir apresentação",
    titulo: "Apresentação de Caroline Guedes, psicóloga clínica",
    descricao: "Vídeo de apresentação de Caroline Guedes, psicóloga clínica (CRP 13/12977).",
    duracao: "PT21S"
  }
};

export const sobreMim = {
  titulo: "Sobre mim",
  paragrafos: [
    "Sou psicóloga clínica, registrada no Conselho Regional de Psicologia da 13ª Região (CRP 13/12977), e atuo oferecendo um atendimento ético, acolhedor e fundamentado em evidências científicas, com foco na promoção da saúde mental e do bem-estar.",
    "Atuo com base na abordagem humanista, que coloca a pessoa no centro do processo terapêutico: valorizo a sua história, o seu ritmo e a sua capacidade de crescer. Atendo adolescentes, adultos e idosos, num espaço de escuta que favorece o autoconhecimento, a autenticidade e o desenvolvimento pessoal.",
    "Minhas especializações em Neuropsicologia e Psicologia em Saúde ampliam minha compreensão do funcionamento cognitivo, emocional e comportamental, permitindo uma avaliação integral de cada pessoa. Essas especializações me proporcionaram habilidades para identificar fatores que influenciam a saúde mental, compreender diferentes transtornos psicológicos, realizar avaliações com embasamento científico e planejar intervenções individualizadas, sempre considerando a história, o contexto e as necessidades de cada paciente.",
    "Acredito que o cuidado com a saúde mental precisa ser acessível. Por isso, reservo algumas vagas para atendimento on-line com valor social, para quem não pode arcar com o valor integral da sessão. Também dedico parte importante da minha atuação à saúde emocional da mulher, acompanhando mulheres em situações de dependência emocional."
  ],
  destaques: [
    { rotulo: "Abordagem", valor: "Humanista" },
    { rotulo: "Público", valor: "Adolescentes, adultos e idosos" },
    { rotulo: "Especializações", valor: "Neuropsicologia · Psicologia em Saúde" },
    { rotulo: "Modalidades", valor: "Presencial em Campina Grande · On-line para todo o Brasil" }
  ]
};

export const trajetoria = {
  titulo: "Trajetória",
  intro:
    "Ao longo da minha trajetória profissional, atuei em diferentes contextos da Psicologia, acompanhando demandas variadas — experiências que ampliaram minha visão sobre o cuidado em saúde mental e fortaleceram minha atuação clínica.",
  linha: [
    {
      titulo: "Atenção básica e saúde mental",
      texto:
        "Atendimentos em Unidades Básicas de Saúde e Centros de Apoio Psicossocial (CAPS), experiência que ampliou minha visão sobre o cuidado em saúde mental."
    },
    {
      titulo: "Atendimento clínico em policlínica",
      texto:
        "Acompanhamento psicológico de pessoas de diferentes idades e histórias, com as mais diversas demandas emocionais, o que fortaleceu uma escuta atenta a cada singularidade."
    },
    {
      titulo: "Educação em saúde",
      texto:
        "Palestras em diversos municípios sobre saúde mental, autoestima, prevenção de doenças e promoção da qualidade de vida."
    },
    {
      titulo: "Saúde emocional da mulher",
      texto:
        "Aprofundamento em situações de violência doméstica e dependência emocional, unindo fundamentação científica à experiência clínica."
    },
    {
      titulo: "Criação do curso Mulher Livre",
      texto:
        "Desenvolvido para auxiliar mulheres, de forma prática, acolhedora e baseada em evidências, a enfrentarem o apego emocional e reconstruírem sua autonomia e identidade.",
      // Único ponto do site que leva ao curso: um botão discreto, sem seção própria.
      link: { label: "Conhecer o curso", url: "https://mulher-livre.netlify.app/" }
    }
  ],
  fechamento:
    "Atualmente, atendo presencialmente em Campina Grande e on-line para todo o Brasil, oferecendo um espaço ético, acolhedor e comprometido com o bem-estar e o desenvolvimento de cada paciente."
};

// O curso não tem mais seção própria no site: o acesso é só pelo botão
// "Conhecer o curso" na trajetória. Estes dados ficam guardados (o vídeo
// em /midias/curso/ é usado pela página do curso, no Netlify) e o
// componente Curso.tsx continua no projeto, fora da home, caso volte.
export const curso = {
  titulo: "Curso Mulher Livre",
  subtitulo: "Do apego emocional à reconstrução da sua autonomia",
  texto:
    "Criado para auxiliar mulheres, de forma prática, acolhedora e baseada em evidências, a enfrentarem o apego emocional e reconstruírem sua autonomia e identidade.",
  linkExterno: "https://mulher-livre.netlify.app/",
  cta: "Conhecer o curso",
  video: {
    src: "/midias/curso/curso-mulher-livre.mp4",
    capa: "/midias/curso/curso-mulher-livre-capa.jpg",
    alt: "Vídeo em que Caroline Guedes apresenta o curso Mulher Livre",
    ouvir: "Ouvir sobre o curso",
    titulo: "Curso Mulher Livre, com Caroline Guedes",
    descricao: "Caroline Guedes fala sobre o curso Mulher Livre.",
    duracao: "PT17S"
  }
};

export const agendamento = {
  titulo: "Agende sua consulta",
  subtitulo:
    "Fale diretamente comigo pelo WhatsApp e escolha a modalidade. O presencial é somente com agendamento. Retorno em até 1 dia útil.",
  // Botões de WhatsApp com mensagem pronta, para a Caroline saber de cara
  // qual é o interesse. Sem valores em reais (Código de Ética, art. 20).
  whatsapp: {
    presencial: {
      label: "Agendar atendimento presencial",
      mensagem:
        "Olá, Caroline! Vim pelo site e gostaria de agendar um atendimento presencial no consultório do Mundo Plaza."
    },
    online: {
      label: "Agendar atendimento on-line",
      mensagem: "Olá, Caroline! Vim pelo site e gostaria de agendar um atendimento on-line."
    },
    // Só no on-line, com vagas limitadas: a pessoa consulta a disponibilidade.
    valorSocial: {
      label: "Consultar disponibilidade",
      nota: "Reservo algumas vagas para atendimento on-line com valor social.",
      mensagem:
        "Olá, Caroline! Vim pelo site e gostaria de saber se ainda há vagas de atendimento on-line com valor social."
    }
  },
  // Banner da seção: foto real do consultório, horizontal (1700x833, sem a parede vazia da direita),
  // JPG com até ~400 KB. Ocupa a largura toda da tela, com o cartão de texto
  // por cima, do lado esquerdo (a parede livre da foto fica atrás dele).
  // Sem o arquivo, o banner usa o tom brand-dark.
  banner: "/midias/agendamento/consultorio-agendamento.jpg",
  bannerAlt: "Consultório de Caroline Guedes no Mundo Plaza, em Campina Grande, com duas poltronas e um quadro em tons de rosa"
};

export const consultorio = {
  titulo: "Consultório em Campina Grande",
  texto:
    "Atendo presencialmente em Campina Grande, no Mundo Plaza, às margens do Açude Velho, num espaço reservado e acolhedor. Também atendo on-line, para quem prefere ou mora em outra cidade.",
  aviso: "Atendimento presencial somente com agendamento prévio.",
  comoChegar: "Como chegar",
  agendar: "Agendar atendimento presencial",
  mapaTitulo: "Mapa do consultório de Caroline Guedes no Mundo Plaza, em Campina Grande"
};

// Textos do player de vídeo (hero e curso).
export const videoPlayer = {
  pausar: "Pausar prévia",
  reproduzir: "Retomar prévia"
};

export const rodape = {
  frase: "Atendimento ético, acolhedor e baseado em evidências científicas."
};
