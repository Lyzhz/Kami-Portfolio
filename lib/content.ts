export type Lang = "pt" | "en";

export interface NavItem {
  id: string;
  label: string;
}
export type ServiceId = "identity" | "social" | "editorial" | "marketing";
export interface Service {
  id: ServiceId;
  title: string;
  desc: string;
  /** Project slugs that prove this skill. */
  projects: string[];
}
export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  desc: string;
}
export interface UI {
  nav: NavItem[];
  contactNav: string;
  skip: string;
  menuOpen: string;
  menuClose: string;
  langToggle: string;
  themeToLight: string;
  themeToDark: string;
  available: string;
  heroLine1: string;
  heroLine2: string;
  heroSub: string;
  ctaWork: string;
  cvLabel: string;
  cvFile: string;
  workHeading: string;
  workBehance: string;
  aboutHeading: string;
  aboutBody: string[];
  toolsLabel: string;
  languagesLabel: string;
  languages: string;
  servicesHeading: string;
  services: Service[];
  expHeading: string;
  experience: ExperienceItem[];
  contactHeading: string;
  contactHeadingAccent: string;
  contactBody: string;
  copyEmail: string;
  copied: string;
  backToTop: string;
  allProjects: string;
  metaYear: string;
  metaCategory: string;
  metaScope: string;
  metaTools: string;
  viewOnBehance: string;
  nextProject: string;
  zoom: string;
  close: string;
  previous: string;
  next: string;
  notFoundTitle: string;
  notFoundBody: string;
}

export const EMAIL = "camilaalbrito@gmail.com";
export const BEHANCE_URL = "https://www.behance.net/camilaabrito";
export const LINKEDIN_URL = "https://www.linkedin.com/in/camila-brito-8618aa18b/";

export const TOOLS = ["Photoshop", "Illustrator", "InDesign", "Figma", "Canva", "After Effects"];

const pt: UI = {
  nav: [
    { id: "work", label: "Projetos" },
    { id: "about", label: "Sobre" },
    { id: "experience", label: "Experiência" },
  ],
  contactNav: "Contato",
  skip: "Pular para o conteúdo",
  menuOpen: "Abrir menu",
  menuClose: "Fechar menu",
  langToggle: "Mudar idioma",
  themeToLight: "Usar tema claro",
  themeToDark: "Usar tema escuro",
  available: "Disponível para novas oportunidades",
  heroLine1: "Camila Brito,",
  heroLine2: "design gráfico.",
  heroSub:
    "Crio identidades visuais, social media e peças editoriais para marcas que querem ser lembradas. Em São Paulo.",
  ctaWork: "Ver projetos",
  cvLabel: "Baixar currículo",
  cvFile: "/Camila-Brito-CV.pdf",
  workHeading: "Projetos selecionados",
  workBehance: "Ver tudo no Behance",
  aboutHeading: "Design com propósito e cuidado em cada detalhe.",
  aboutBody: [
    "Sou formada em Publicidade e Propaganda pela Universidade Paulista e tenho mais de 2 anos de experiência em marketing e design gráfico, atuando no desenvolvimento criativo de marcas e conteúdos visuais.",
    "Crio posts para redes sociais, banners, flyers e embalagens, e cuido da finalização de arquivos para impressão em grande escala. Gosto de unir estética, comunicação e estratégia para gerar resultado.",
  ],
  toolsLabel: "Ferramentas",
  languagesLabel: "Idiomas",
  languages: "Português nativo, inglês intermediário",
  servicesHeading: "O que eu faço",
  services: [
    {
      id: "identity",
      title: "Identidade Visual",
      desc: "Logotipos, sistemas de marca e manuais que dão personalidade e consistência a cada projeto.",
      projects: ["evolve-finance", "agencia-owl", "ecletika"],
    },
    {
      id: "social",
      title: "Social Media",
      desc: "Posts, stories e campanhas que fortalecem a presença das marcas nas redes.",
      projects: ["gellato-churros-campanhas", "gellato-churros", "sorveteria-churros"],
    },
    {
      id: "editorial",
      title: "Design Gráfico e Editorial",
      desc: "Flyers, pôsteres, banners e materiais impressos com atenção à tipografia e à hierarquia.",
      projects: ["protetics"],
    },
    {
      id: "marketing",
      title: "Marketing Digital",
      desc: "Planejamento de campanhas, conteúdo para blog com foco em SEO e análise de resultados.",
      projects: [],
    },
  ],
  expHeading: "Experiência e formação",
  experience: [
    {
      period: "jan 2026 - nov 2026",
      role: "Assistente de Marketing",
      org: "BR Work · Planejamento de Obras Turnkey e Facilities",
      desc: "Planejamento e execução de ações de marketing digital e institucional, criação de peças gráficas e conteúdo para redes sociais, redação para e-mail marketing e blog e acompanhamento de métricas.",
    },
    {
      period: "abr 2024 - dez 2025",
      role: "Estágio em Marketing e Design Gráfico",
      org: "BR Work · Planejamento de Obras Turnkey e Facilities",
      desc: "Gestão de mídias sociais, criação de peças alinhadas à identidade visual da marca, planejamento de campanhas digitais e redação de blog com foco em SEO.",
    },
    {
      period: "fev 2022 - dez 2025",
      role: "Bacharelado em Publicidade e Propaganda",
      org: "Universidade Paulista (UNIP)",
      desc: "Formação com ênfase em criação, design e comunicação visual.",
    },
    {
      period: "2025",
      role: "Cursos complementares",
      org: "Udemy",
      desc: "Design Gráfico com Photoshop, Illustrator e InDesign (34 horas) e Figma para interfaces e protótipos (15,5 horas).",
    },
  ],
  contactHeading: "Vamos",
  contactHeadingAccent: "conversar?",
  contactBody:
    "Estou disponível para vagas em empresas e agências e para projetos freelance de branding e social media.",
  copyEmail: "Copiar e-mail",
  copied: "E-mail copiado",
  backToTop: "Voltar ao topo",
  allProjects: "Todos os projetos",
  metaYear: "Ano",
  metaCategory: "Categoria",
  metaScope: "Escopo",
  metaTools: "Ferramentas",
  viewOnBehance: "Ver no Behance",
  nextProject: "Próximo projeto",
  zoom: "Ampliar imagem",
  close: "Fechar",
  previous: "Imagem anterior",
  next: "Próxima imagem",
  notFoundTitle: "Página não encontrada",
  notFoundBody: "Esse endereço não existe, mas os projetos continuam aqui.",
};

const en: UI = {
  nav: [
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
  ],
  contactNav: "Contact",
  skip: "Skip to content",
  menuOpen: "Open menu",
  menuClose: "Close menu",
  langToggle: "Change language",
  themeToLight: "Use light theme",
  themeToDark: "Use dark theme",
  available: "Open to new opportunities",
  heroLine1: "Camila Brito,",
  heroLine2: "graphic design.",
  heroSub:
    "I create brand identities, social media and editorial pieces for brands that want to be remembered. Based in São Paulo.",
  ctaWork: "View work",
  cvLabel: "Download résumé",
  cvFile: "/Camila-Brito-CV-EN.pdf",
  workHeading: "Selected work",
  workBehance: "See everything on Behance",
  aboutHeading: "Design with purpose and care in every detail.",
  aboutBody: [
    "I hold a degree in Advertising from Universidade Paulista and have over 2 years of experience in marketing and graphic design, working on the creative development of brands and visual content.",
    "I create social media posts, banners, flyers and packaging, and prepare final files for large-scale printing. I like bringing aesthetics, communication and strategy together to get results.",
  ],
  toolsLabel: "Tools",
  languagesLabel: "Languages",
  languages: "Native Portuguese, intermediate English",
  servicesHeading: "What I do",
  services: [
    {
      id: "identity",
      title: "Brand Identity",
      desc: "Logos, brand systems and guidelines that give each project personality and consistency.",
      projects: ["evolve-finance", "agencia-owl", "ecletika"],
    },
    {
      id: "social",
      title: "Social Media",
      desc: "Posts, stories and campaigns that strengthen a brand's presence online.",
      projects: ["gellato-churros-campanhas", "gellato-churros", "sorveteria-churros"],
    },
    {
      id: "editorial",
      title: "Graphic and Editorial Design",
      desc: "Flyers, posters, banners and print pieces with care for typography and hierarchy.",
      projects: ["protetics"],
    },
    {
      id: "marketing",
      title: "Digital Marketing",
      desc: "Campaign planning, SEO-focused blog content and performance analysis.",
      projects: [],
    },
  ],
  expHeading: "Experience and education",
  experience: [
    {
      period: "Jan 2026 - Nov 2026",
      role: "Marketing Assistant",
      org: "BR Work · Turnkey Construction Planning and Facilities",
      desc: "Planned and ran digital and institutional marketing actions, designed graphic pieces and social media content, wrote for email marketing and blog, and tracked performance metrics.",
    },
    {
      period: "Apr 2024 - Dec 2025",
      role: "Marketing and Graphic Design Intern",
      org: "BR Work · Turnkey Construction Planning and Facilities",
      desc: "Social media management, on-brand visual pieces, digital campaign planning and SEO-focused blog writing.",
    },
    {
      period: "Feb 2022 - Dec 2025",
      role: "BA in Advertising",
      org: "Universidade Paulista (UNIP)",
      desc: "Degree focused on creative work, design and visual communication.",
    },
    {
      period: "2025",
      role: "Additional courses",
      org: "Udemy",
      desc: "Graphic Design with Photoshop, Illustrator and InDesign (34 hours) and Figma for interfaces and prototypes (15.5 hours).",
    },
  ],
  contactHeading: "Let's",
  contactHeadingAccent: "talk?",
  contactBody:
    "I'm available for in-house and agency roles and for freelance branding and social media projects.",
  copyEmail: "Copy email",
  copied: "Email copied",
  backToTop: "Back to top",
  allProjects: "All projects",
  metaYear: "Year",
  metaCategory: "Category",
  metaScope: "Scope",
  metaTools: "Tools",
  viewOnBehance: "View on Behance",
  nextProject: "Next project",
  zoom: "Enlarge image",
  close: "Close",
  previous: "Previous image",
  next: "Next image",
  notFoundTitle: "Page not found",
  notFoundBody: "That address doesn't exist, but the work is still here.",
};

export const ui: Record<Lang, UI> = { pt, en };
