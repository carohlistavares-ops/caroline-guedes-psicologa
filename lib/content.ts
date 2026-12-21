// Todo o texto do site fica centralizado aqui.
// Para editar qualquer parágrafo do site, basta mexer neste arquivo —
// não é necessário tocar nos componentes.
//
// Regras do CFP para divulgação (Código de Ética, art. 20; Resolução CFP
// 3/2007, arts. 53-58; Nota Técnica CFP 1/2022):
// - sempre nome completo, a palavra "psicóloga" e o CRP com número;
// - só títulos e qualificações que ela possui, e só práticas reconhecidas;
// - preço nunca como propaganda: nada de valores, "valor social",
//   "atendimento social", "preço social", "valor acessível", gratuidade,
//   desconto, pacote ou promoção (a Nota Técnica cita esses termos). O valor
//   é combinado em particular, pelo WhatsApp;
// - sem previsão de resultados ("você vai superar…", "cura"), sem
//   sensacionalismo e sem autopromoção em detrimento de colegas;
// - sem depoimentos de pacientes nem casos, mesmo anônimos.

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
// Sem termos de preço (Nota Técnica CFP 1/2022).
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
    { href: "#duvidas", label: "Dúvidas" }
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
  titulo: "Um espaço humano e acolhedor para reconstruir a sua história",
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
  // Versão enxuta (2 parágrafos), voltada a quem procura atendimento.
  paragrafos: [
    "Sou psicóloga clínica (CRP 13/12977) e trabalho com a abordagem humanista, que coloca você no centro do processo: a sua história, o seu ritmo e a sua capacidade de crescer são o ponto de partida. Atendo adolescentes, adultos e idosos, num espaço de escuta ética e acolhedora, fundamentado na ciência psicológica.",
    "Minhas especializações em Neuropsicologia e Psicologia em Saúde me ajudam a compreender como pensamentos, emoções e comportamentos se relacionam, sempre olhando para o contexto de cada pessoa. Dedico parte importante da minha atuação à saúde emocional da mulher, acompanhando mulheres em situações de dependência emocional."
  ],
  destaques: [
    { rotulo: "Abordagem", valor: "Humanista" },
    { rotulo: "Público", valor: "Adolescentes, adultos e idosos" },
    { rotulo: "Especializações", valor: "Neuropsicologia · Psicologia em Saúde" },
    { rotulo: "Modalidades", valor: "Presencial em Campina Grande · On-line para todo o Brasil" }
  ]
};

// Questões que ela acompanha, em linguagem simples. Listar público e
// demandas é permitido; prometer resultado não ("você vai superar…").
// TODO: confirmar a lista com a Caroline antes de ampliar.
export const comoAjudar = {
  titulo: "Como posso te ajudar",
  temas: [
    {
      titulo: "Adolescência",
      texto: "Mudanças da fase, pressão da escola e dos amigos, dúvidas sobre quem se é e a relação com a família."
    },
    {
      titulo: "Vida adulta",
      texto: "Cobrança no trabalho, cansaço, decisões difíceis e a sensação de viver no automático."
    },
    {
      titulo: "Terceira idade",
      texto: "Aposentadoria, perdas, solidão e a busca de sentido em uma nova etapa da vida."
    },
    {
      titulo: "Relacionamentos e dependência emocional",
      texto: "Quando você se anula, tem medo de ficar só ou volta sempre ao mesmo padrão."
    },
    {
      titulo: "Autoestima e limites",
      texto: "Dificuldade de se valorizar, de dizer não e de colocar as próprias necessidades em pauta."
    },
    {
      titulo: "Saúde emocional da mulher",
      texto: "Sobrecarga, relações que machucam e questões ligadas à própria identidade."
    }
  ],
  cta: "Conversar sobre o meu caso"
};

export const trajetoria = {
  titulo: "Trajetória",
  intro:
    "Ao longo da minha trajetória profissional, atuei em diferentes contextos da Psicologia, acompanhando demandas variadas — experiências que ampliaram minha visão sobre o cuidado em saúde mental e fortaleceram minha atuação clínica.",
  linha: [
    {
      titulo: "Atenção básica e saúde mental",
      texto:
        "Atendimentos em Unidades Básicas de Saúde e Centros de Apoio Psicossocial, experiência que ampliou minha visão sobre o cuidado em saúde mental."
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
  ]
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
  // Texto que aparece no botão logo depois do clique (o WhatsApp está abrindo).
  abrindo: "Abrindo o WhatsApp…",
  titulo: "Agende sua consulta",
  subtitulo:
    "Fale diretamente comigo pelo WhatsApp e escolha a modalidade. O presencial é somente com agendamento.",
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
    }
  },
  // Valores e condições são combinados em particular, pelo WhatsApp
  // (nada de preço ou "valor social" no site: Nota Técnica CFP 1/2022).
  reforco: "Valores e horários são combinados diretamente comigo.",
  // Banner da seção: foto real do consultório, horizontal (1700x833, sem a parede vazia da direita),
  // JPG com até ~400 KB. Ocupa a largura toda da tela, com o cartão de texto
  // por cima, do lado esquerdo (a parede livre da foto fica atrás dele).
  // Sem o arquivo, o banner usa o tom brand-dark.
  banner: "/midias/agendamento/consultorio-agendamento.jpg",
  // Versão vertical, só no celular (a mesma sala, poltronas e quadro inteiros).
  bannerCelular: "/midias/agendamento/consultorio-agendamento-celular.jpg",
  // Vídeo vertical (sem som) que avança conforme a rolagem; se existir, substitui a foto.
  video: "/midias/agendamento/agendamento-rolagem.mp4",
  videoCapa: "/midias/agendamento/agendamento-rolagem-capa.jpg",
  // Versão maior, para o desktop (a seção fica fixa na tela enquanto o vídeo anda).
  videoDesktop: "/midias/agendamento/agendamento-rolagem-desktop.mp4",
  videoDesktopCapa: "/midias/agendamento/agendamento-rolagem-desktop-capa.jpg",
  bannerAlt: "Consultório de Caroline Guedes no Mundo Plaza, em Campina Grande, com duas poltronas e um quadro em tons de rosa"
};

// Barra fixa de WhatsApp no celular (mensagem genérica, sem escolher modalidade).
export const barraFixa = {
  label: "Falar no WhatsApp",
  mensagem: "Olá, Caroline! Vim pelo site e gostaria de conversar sobre um atendimento."
};

// Fecho da página, depois das Dúvidas: retoma a imagem final do vídeo do Agendamento.
export const fecho = {
  titulo: "Quando você quiser, a porta está aberta.",
  texto: "Envie uma mensagem e combinamos o melhor horário e a modalidade.",
  imagem: "/midias/agendamento/fecho.jpg",
  alt: "Duas poltronas e um abajur no consultório de Caroline Guedes",
  presencial: {
    label: "Agendar atendimento presencial",
    mensagem: "Olá, Caroline! Vim pelo site e gostaria de agendar um atendimento presencial no consultório do Mundo Plaza."
  },
  online: {
    label: "Agendar atendimento on-line",
    mensagem: "Olá, Caroline! Vim pelo site e gostaria de agendar um atendimento on-line."
  }
};

// Dúvidas de quem nunca fez terapia. Texto informativo, sem promessa de
// resultado e sem preço. TODO: a Caroline confirmar duração e plataforma
// antes de acrescentar esses detalhes.
export const duvidas = {
  titulo: "Dúvidas frequentes",
  perguntas: [
    {
      pergunta: "Como é a primeira sessão?",
      resposta:
        "É um primeiro encontro para nos conhecermos. Você conta o que te trouxe, no seu tempo, e eu explico como funciona o acompanhamento. Não é preciso chegar com tudo organizado."
    },
    {
      pergunta: "O que eu falo na terapia fica em sigilo?",
      resposta:
        "Sim. O sigilo é um dever da psicóloga, previsto no Código de Ética Profissional do Psicólogo (art. 9º), e só pode ser quebrado nas situações excepcionais que o próprio Código prevê."
    },
    {
      pergunta: "Como funciona o atendimento on-line?",
      resposta:
        "A sessão acontece por videochamada, no horário combinado, com os mesmos cuidados éticos e o mesmo sigilo do presencial. Você só precisa de um lugar reservado e de uma conexão estável."
    },
    {
      pergunta: "Adolescentes podem fazer terapia?",
      resposta:
        "Sim. No atendimento de adolescentes, os responsáveis autorizam o acompanhamento e participam do início do processo, e o espaço de escuta do adolescente é respeitado."
    },
    {
      pergunta: "Como agendar?",
      resposta:
        "Pelo WhatsApp, escolhendo presencial ou on-line. O presencial, no Mundo Plaza, é somente com agendamento prévio."
    }
  ]
};

export const consultorio = {
  titulo: "Consultório em Campina Grande",
  texto:
    "Atendo presencialmente em Campina Grande, no Mundo Plaza, às margens do Açude Velho, num espaço reservado e acolhedor.",
  aviso: "Atendimento presencial somente com agendamento prévio.",
  comoChegar: "Como chegar",
  mapaIndisponivel: "Ver o endereço no Google Maps",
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
