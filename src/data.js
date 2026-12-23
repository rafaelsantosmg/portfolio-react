export const profile = {
  name: "Rafael Alonso",
  role: "Desenvolvedor Full Stack",
  location: "São Paulo, SP",
  email: "rafaelalonsobarbosa@gmail.com",
  phone: "(35) 99704-9229",
  whatsapp: "https://wa.me/5535997049229",
  linkedin: "https://www.linkedin.com/in/rafaelsantosmg/",
  github: "https://github.com/rafaelsantosmg",
  instagram: "https://instagram.com/rafaelsantosdev",
};

export const navItems = [
  { href: "#sobre", label: "Sobre" },
  { href: "#stack", label: "Stack" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export const highlights = [
  { value: "4+", label: "anos em produto web" },
  { value: "Full Stack", label: "front, back e entrega" },
  { value: "SP", label: "remoto, híbrido ou presencial" },
];

export const stackGroups = [
  {
    title: "Front-end",
    items: ["React", "Next.js", "Angular", "TypeScript", "Tailwind", "jQuery"],
  },
  {
    title: "Back-end e dados",
    items: ["PHP", "Laravel", "Node.js", "NestJS", "C# / .NET", "MySQL", "PostgreSQL"],
  },
  {
    title: "Entrega e qualidade",
    items: ["Docker", "Git", "Cypress", "PHPUnit", "Inertia.js", "Supabase", "Vercel"],
  },
];

export const experiences = [
  {
    period: "Jul 2025 — atual",
    role: "Desenvolvedor Front-End · Freelancer",
    company: "VBSS",
    summary:
      "No MyMeal, construo tótens de autoatendimento para compra e consumo de alimentos, em um sistema voltado a um grande banco em Portugal.",
    points: [
      "Telas complexas, fluxos de pedido e interfaces de autoatendimento",
      "Integração com o back-end via AJAX e consumo de endpoints da plataforma",
      "jQuery, PHP, usabilidade e acessibilidade no dia a dia da operação",
    ],
  },
  {
    period: "Abr 2025 — Set 2026",
    role: "Desenvolvedor Full Stack",
    company: "Canal Solar",
    summary:
      "Aplicações internas usadas por Engenharia, PMO e Operações, do mapeamento da regra de negócio até o deploy.",
    points: [
      "MVP completo com Laravel, Inertia.js e React, substituindo fluxos em planilha",
      "Permissões com Spatie para separar PMO e técnicos em campo",
      "Modernização de jQuery/Reactstrap para React + Tailwind",
      "ETL com RD Station e Google APIs, e painel de criativos com IA",
    ],
  },
  {
    period: "Abr 2024 — Nov 2024",
    role: "Desenvolvedor Front-End",
    company: "Globalnav",
    summary:
      "Frontend do sistema de gestão de atividades viárias do Aeroporto Internacional de Guarulhos.",
    points: [
      "Funcionalidades em Next.js + TypeScript",
      "Consumo de APIs REST e GraphQL",
      "Colaboração na versão mobile em React Native",
    ],
  },
  {
    period: "Set 2022 — Mar 2025",
    role: "Desenvolvedor Web Front-End",
    company: "Humanoide.dev",
    summary:
      "Evolução de uma plataforma web de grande uso, com foco em estabilidade, experiência e melhoria contínua.",
    points: [
      "Otimização de componentes React e novas funcionalidades de produto",
      "Menos bugs em produção com Cypress e apoio de IA generativa",
      "Deploy mais estável no Heroku e padrões de componentização",
    ],
  },
  {
    period: "Mai 2022 — Set 2022",
    role: "Summer Job de Instrução",
    company: "Trybe",
    summary:
      "Monitoria técnica em desenvolvimento web: HTML, CSS, JavaScript, Jest, React, Redux, MongoDB, SQL e Node.js.",
    points: [],
  },
];

export const projects = [
  {
    name: "Pena Vermelha",
    kind: "Produto real",
    description:
      "Landing page e catálogo da loja Caboclo Pena Vermelha, com pedido pelo WhatsApp e deploy na Vercel.",
    stack: ["Next.js", "Supabase", "Docker"],
    href: "https://penavermelha.vercel.app",
    repo: "https://github.com/rafaelsantosmg/penavermelha",
    image: "penavermelha",
    accent: "#c81e1e",
  },
  {
    name: "Mariah PHP",
    kind: "Sistema de loja",
    description:
      "Vendas, estoque e caixa para a loja da família, com autenticação, API REST e operação em Docker.",
    stack: ["Laravel", "Next.js", "PostgreSQL"],
    href: "https://github.com/rafaelsantosmg/app_mariah_php",
    repo: "https://github.com/rafaelsantosmg/app_mariah_php",
    accent: "#1f6feb",
  },
  {
    name: "CréditoFácil",
    kind: "Fluxo guiado",
    description:
      "Simulação e contratação de crédito pessoal em etapas: cálculo, análise, cadastro e formalização.",
    stack: ["Angular", "TypeScript", "RxJS"],
    href: "https://github.com/rafaelsantosmg/easy-credit",
    repo: "https://github.com/rafaelsantosmg/easy-credit",
    accent: "#dd0031",
  },
  {
    name: "Pipelore Repair Orders",
    kind: "Gestão operacional",
    description:
      "Ordens de serviço para condomínios, com dashboard, API, filtros, testes e ambiente em Docker.",
    stack: ["Next.js", "TypeScript", "MySQL"],
    href: "https://github.com/rafaelsantosmg/pipelore-repair-orders",
    repo: "https://github.com/rafaelsantosmg/pipelore-repair-orders",
    accent: "#3fb950",
  },
  {
    name: "Mariah da Roça",
    kind: "Primeira versão",
    description:
      "Controle de vendas, fiado, estoque e produtos da loja, com Next.js no front e NestJS no back.",
    stack: ["Next.js", "NestJS", "Prisma"],
    href: "https://github.com/rafaelsantosmg/app_store_mariah",
    repo: "https://github.com/rafaelsantosmg/app_store_mariah",
    accent: "#f59e0b",
  },
  {
    name: "Canal Solar Creatives",
    kind: "Case profissional",
    description:
      "Painel para gerar criativos a partir de templates, com ingestão de conteúdo, processamento gráfico e publicação em redes.",
    stack: ["Laravel", "React", "IA"],
    href: "https://www.linkedin.com/in/rafaelsantosmg/",
    accent: "#58a6ff",
  },
];

export const education = [
  {
    period: "2026 — 2028",
    title: "Tecnologia da Informação / Sistemas da Informação",
    place: "Grupo Educacional Drummond",
  },
  {
    period: "2021 — 2022",
    title: "Desenvolvimento Web Full Stack",
    place: "Trybe",
  },
];
