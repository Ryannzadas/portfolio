/**
 * Conteúdo do site em um só lugar.
 * Edite este arquivo para atualizar textos, links, habilidades, trajetória e certificados.
 */

export const profile = {
  name: "João Ryan da Silva Santos",
  shortName: "João Ryan",
  initials: "JR",
  location: "Moreno, PE",
  email: "joaoryan2005@gmail.com",
  github: "Ryannzadas",
  // Coloque uma foto em /public (ex: /public/joao.jpg) e troque para "/joao.jpg".
  photo: null as string | null,
  tagline: "Construo experiências digitais rápidas, acessíveis e com cuidado nos detalhes.",
  about: [
    "Sou formado em Sistemas de Informação pela UNIFACOL e estagiário de TI na Secretaria de Saúde de Moreno.",
    "Gosto de construir coisas para a web, de entender como sistemas quebram (e como protegê-los) e de criar jogos que contam histórias. Cada projeto aqui é uma desculpa para aprender algo novo.",
  ],
  interests: ["Desenvolvimento web", "Jogos", "Cibersegurança"],
};

export const socials = [
  { label: "GitHub", href: "https://github.com/Ryannzadas", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jo%C3%A3o-ryan-941769268/",
    icon: "linkedin",
  },
  { label: "E-mail", href: "mailto:joaoryan2005@gmail.com", icon: "mail" },
] as const;

export const navLinks = [
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "contato", label: "Contato" },
] as const;

export type Destaque = {
  /** Nome do repositório no GitHub (liga o card ao README). */
  slug: string;
  titulo: string;
  resumo: string;
  feitos: string[];
  site: string;
  capa: string;
  /** Cor do painel e se o texto em cima dele é claro. */
  fundo: string;
  claro?: boolean;
};

/** Projetos grandes da página inicial, na ordem em que aparecem. */
export const destaques: Destaque[] = [
  {
    slug: "agendai",
    titulo: "Agendaí",
    resumo: "Agenda online para barbearias e salões. O cliente marca sozinho pelo link, sem criar conta.",
    feitos: [
      "Página própria para cada estabelecimento, com vários profissionais",
      "Comprovante que abre pronto no WhatsApp",
      "Login, permissões no banco e testes de ponta a ponta",
    ],
    site: "https://agendai-br.vercel.app",
    capa: "/capas/agendai.webp",
    fundo: "#ffdccb",
  },
  {
    slug: "dex-lab",
    titulo: "Dex Lab",
    resumo: "Montador de times Pokémon que mostra fraquezas, coberturas e quais lutas vão ser difíceis.",
    feitos: [
      "Teste do time contra os líderes e a Elite 4 de cada jogo",
      "Sugestões por IA, conferidas pelo servidor antes de aplicar",
      "Aplicativo instalável que funciona sem internet",
    ],
    site: "https://dex-lab.vercel.app",
    capa: "/capas/dex-lab.webp",
    fundo: "#f8d3d6",
  },
  {
    slug: "paletai",
    titulo: "Paletaí",
    resumo: "Você descreve o clima de um site em português e leva cores, fontes e o código pronto.",
    feitos: [
      "Contraste corrigido em código para o texto continuar legível",
      "44 climas respondem na hora; a IA só entra nos inéditos",
      "Paleta inteira guardada no link, sem conta nem banco",
    ],
    site: "https://paletai.vercel.app",
    capa: "/capas/paletai.webp",
    fundo: "#e4e0d6",
  },
  {
    slug: "ruins_of_aether",
    titulo: "Ruins of Aether",
    resumo: "RPG narrativo sombrio em que poupar ou atacar muda o destino da história.",
    feitos: [
      "5 capítulos e 3 finais, direto no navegador",
      "Combate que também pode ser vencido pela empatia",
      "Nasceu em Python, no terminal, e ganhou versão web",
    ],
    site: "https://ruins-of-aether-opal.vercel.app",
    capa: "/capas/ruins-of-aether.webp",
    fundo: "#2b2110",
    claro: true,
  },
];

/** Tecnologias, por área. */
export const skillGroups = [
  {
    title: "Front-end",
    items: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Linguagens & Back-end",
    items: ["Node.js", "Python", "Java", "C++"],
  },
  {
    title: "Ferramentas",
    items: ["Git", "GitHub", "Vercel", "n8n", "VS Code"],
  },
  {
    title: "Explorando",
    items: ["Cibersegurança", "Desenvolvimento de jogos", "Automação"],
  },
];

export type TimelineItem = {
  period: string;
  title: string;
  place: string;
  description: string;
  kind: "trabalho" | "formação";
};

export const timeline: TimelineItem[] = [
  {
    period: "Janeiro a dezembro de 2026",
    title: "Estagiário de TI",
    place: "Secretaria de Saúde de Moreno",
    // Ajuste a descrição com as atividades que você realiza no estágio.
    description:
      "Atuação no setor de TI da Secretaria Municipal de Saúde, apoiando a equipe e os sistemas usados no dia a dia.",
    kind: "trabalho",
  },
  {
    period: "Concluído em 2026",
    title: "Bacharelado em Sistemas de Informação",
    place: "UNIFACOL, Vitória de Santo Antão",
    description:
      "Formação em desenvolvimento de software, banco de dados, redes e gestão de sistemas.",
    kind: "formação",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  /** Data ISO (AAAA-MM-DD) — usada para ordenar. */
  date: string;
  hours?: number;
  file: string;
};

export const certificates: Certificate[] = [
  {
    title: "Suzano - Python Developer",
    issuer: "DIO · Suzano",
    date: "2026-11-14",
    hours: 57,
    file: "/certificados/dio-suzano-python-developer.pdf",
  },
  {
    title: "Formação Java Fundamentals",
    issuer: "DIO",
    date: "2026-10-21",
    hours: 45,
    file: "/certificados/dio-formacao-java-fundamentals.pdf",
  },
  {
    title: "GFT Start #7 - Java",
    issuer: "DIO · GFT",
    date: "2026-10-21",
    hours: 71,
    file: "/certificados/dio-gft-start-7-java.pdf",
  },
  {
    title: "Formação JavaScript Developer",
    issuer: "DIO",
    date: "2026-10-20",
    hours: 39,
    file: "/certificados/dio-formacao-javascript-developer.pdf",
  },
  {
    title: "Front-end Frameworks",
    issuer: "Impacta",
    date: "2026-04-13",
    file: "/certificados/impacta-front-end-frameworks.pdf",
  },
  {
    title: "N8N: Fundamentos",
    issuer: "Impacta",
    date: "2026-03-24",
    hours: 5,
    file: "/certificados/impacta-n8n-fundamentos.pdf",
  },
  {
    title: "Princípios de Desenvolvimento de Aplicações",
    issuer: "DIO",
    date: "2025-08-12",
    hours: 8,
    file: "/certificados/dio-principios-desenvolvimento-aplicacoes.pdf",
  },
  {
    title: "Sintaxe Básica com Java",
    issuer: "DIO",
    date: "2025-08-12",
    hours: 6,
    file: "/certificados/dio-sintaxe-basica-java.pdf",
  },
  {
    title: "Java e a Arte da Abstração com Classes e Encapsulamento",
    issuer: "DIO",
    date: "2025-08-12",
    hours: 2,
    file: "/certificados/dio-java-abstracao-encapsulamento.pdf",
  },
  {
    title: "Desafios de Código: Lógica e Pensamento Computacional",
    issuer: "DIO",
    date: "2025-08-12",
    hours: 1,
    file: "/certificados/dio-desafios-de-codigo.pdf",
  },
  {
    title: "Desenvolvimento Web Full Stack com Frameworks Modernos",
    issuer: "UNIFACOL · 10º Sintonia",
    date: "2025-04-29",
    hours: 5,
    file: "/certificados/sintonia-web-full-stack.pdf",
  },
  {
    title: "Desenvolvimento Web Básico com HTML, CSS e JavaScript",
    issuer: "UNIFACOL · 10º Sintonia",
    date: "2025-04-28",
    hours: 5,
    file: "/certificados/sintonia-web-basico.pdf",
  },
];
