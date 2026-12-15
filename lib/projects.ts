import sizes from "./image-sizes.json";

export interface Img {
  src: string;
  w: number;
  h: number;
  /** Animated WebP: must skip the image optimizer. */
  anim?: boolean;
}

type L = { pt: string; en: string };

export type RowKind = "full" | "duo" | "trio" | "quad" | "stories";
export interface Row {
  kind: RowKind;
  images: Img[];
}

export type Cover =
  | { kind: "image"; img: Img }
  | { kind: "stories"; imgs: Img[] }
  | { kind: "mosaic"; imgs: Img[] };

export interface Project {
  slug: string;
  title: L;
  category: L;
  year: string;
  /** Dominant color, shown behind images while they load. */
  color: string;
  description: { pt: string[]; en: string[] };
  scope: L;
  tools: string[];
  behance: string;
  /** Still image used for social cards and small thumbnails. */
  thumb: Img;
  cover: Cover;
  rows: Row[];
}

const table = sizes as Record<string, { w: number; h: number; anim?: boolean }>;

function img(slug: string, n: number): Img {
  const key = `${slug}/${String(n).padStart(2, "0")}`;
  const s = table[key];
  if (!s) throw new Error(`Missing image: ${key}`);
  return { src: `/projects/${key}.webp`, w: s.w, h: s.h, anim: s.anim };
}

function rows(slug: string, spec: [RowKind, number[]][]): Row[] {
  return spec.map(([kind, ns]) => ({ kind, images: ns.map((n) => img(slug, n)) }));
}

const EVOLVE = "evolve-finance";
const GELLATO = "gellato-churros";
const POSTERS = "colecao-de-posteres";
const ECLETIKA = "ecletika";
const OWL = "agencia-owl";
const SORVETERIA = "sorveteria-churros";
const PROTETICS = "protetics";
const GELLATO_CAMPAIGNS = "gellato-churros-campanhas";

export const projects: Project[] = [
  {
    slug: EVOLVE,
    title: { pt: "Evolve Finance", en: "Evolve Finance" },
    category: { pt: "Design de Marca", en: "Brand Design" },
    year: "2026",
    color: "#0e9f6e",
    description: {
      pt: [
        "Identidade visual para a Evolve Finance, um SaaS brasileiro que reúne orçamento, contrato e gestão de clientes para autônomos e pequenos negócios de serviço.",
        "A marca traduz a ideia de evolução: o símbolo minimalista usa uma seta ascendente para representar crescimento e progresso. A paleta em verde turquesa e verde esmeralda sobre preto e branco dá o tom tecnológico e confiável, aplicado em cartões de visita, crachás, ícone de app, moletom e mídia externa.",
      ],
      en: [
        "Visual identity for Evolve Finance, a Brazilian SaaS that brings quotes, contracts and client management together for freelancers and small service businesses.",
        "The brand translates the idea of evolution: a minimalist symbol built on an upward arrow stands for growth and progress. Turquoise and emerald greens over black and white set a trustworthy, tech-forward tone, applied to business cards, badges, app icon, apparel and outdoor media.",
      ],
    },
    scope: {
      pt: "Logotipo, paleta, tipografia, papelaria, aplicações digitais e mídia externa",
      en: "Logo, palette, typography, stationery, digital applications and outdoor media",
    },
    tools: ["Illustrator", "Photoshop", "After Effects"],
    behance: "https://www.behance.net/gallery/253733083/Evolve-Finance-Brand-Design",
    thumb: img(EVOLVE, 1),
    cover: { kind: "image", img: img(EVOLVE, 1) },
    rows: rows(EVOLVE, [
      ["full", [1]],
      ["duo", [2, 4]],
      ["full", [7]],
      ["duo", [6, 3]],
      ["full", [5]],
      ["full", [8]],
      ["duo", [9, 12]],
      ["full", [11]],
      ["duo", [10, 13]],
      ["full", [14]],
    ]),
  },
  {
    slug: GELLATO_CAMPAIGNS,
    title: { pt: "Gellato Churros: Campanhas", en: "Gellato Churros: Campaigns" },
    category: { pt: "Social Media", en: "Social Media" },
    year: "2026",
    color: "#00a4a5",
    description: {
      pt: [
        "Coleção de artes para as redes sociais da Gellato Churros, com campanhas de produto, datas comemorativas e formatos interativos.",
        "A série \"Não ignore os sinais\" coloca o sorvete em cenas do dia a dia, como nuvens, café e semáforo. O conjunto também traz posts de milkshake, um quiz de quebra-cabeça, Dia dos Namorados, Halloween, Carnaval e um carrossel em que o produto aparece aos poucos conforme a pessoa arrasta.",
      ],
      en: [
        "A collection of social media artwork for Gellato Churros, covering product campaigns, seasonal dates and interactive formats.",
        "The \"Don't ignore the signs\" series drops the ice cream into everyday scenes like clouds, coffee and a traffic light. The set also includes milkshake posts, a puzzle quiz, Valentine's Day, Halloween, Carnival and a carousel where the product comes into focus as people swipe.",
      ],
    },
    scope: {
      pt: "Posts para feed, campanha de produto, datas comemorativas e carrossel interativo",
      en: "Feed posts, product campaign, seasonal dates and interactive carousel",
    },
    tools: [],
    behance: "https://www.behance.net/gallery/258597385/Social-Media-Gellato-Churros",
    thumb: img(GELLATO_CAMPAIGNS, 9),
    cover: {
      kind: "stories",
      imgs: [img(GELLATO_CAMPAIGNS, 7), img(GELLATO_CAMPAIGNS, 9), img(GELLATO_CAMPAIGNS, 8)],
    },
    rows: rows(GELLATO_CAMPAIGNS, [
      ["trio", [1, 2, 3]],
      ["trio", [4, 5, 6]],
      ["trio", [7, 8, 9]],
      ["quad", [10, 11, 13, 14]],
    ]),
  },
  {
    slug: OWL,
    title: { pt: "Agência Owl", en: "Agência Owl" },
    category: { pt: "Manual de Identidade Visual", en: "Brand Guidelines" },
    year: "2026",
    color: "#f3efe9",
    description: {
      pt: [
        "Manual de identidade visual da Agência Owl, uma agência de publicidade que nasceu durante a faculdade.",
        "O manual reúne as diretrizes para o uso correto da marca: logotipo, variações, paleta de cores, tipografia, elementos gráficos e exemplos de aplicação. A coruja simboliza sabedoria e criatividade, pilares da agência.",
      ],
      en: [
        "Brand guidelines for Agência Owl, an advertising agency born during college.",
        "The manual gathers the rules for using the brand correctly: logo, variations, color palette, typography, graphic elements and application examples. The owl stands for wisdom and creativity, the agency's pillars.",
      ],
    },
    scope: {
      pt: "Logotipo, símbolo, malha construtiva, paleta, tipografia e aplicações",
      en: "Logo, symbol, construction grid, palette, typography and applications",
    },
    tools: ["Illustrator", "Photoshop"],
    behance: "https://www.behance.net/gallery/241654377/Manual-de-Identidade-Visual-Agencia-Owl",
    thumb: img(OWL, 1),
    cover: { kind: "image", img: img(OWL, 1) },
    rows: rows(OWL, [
      ["full", [1]],
      ["duo", [4, 5]],
      ["duo", [8, 7]],
      ["duo", [11, 10]],
      ["duo", [13, 14]],
      ["duo", [15, 16]],
      ["full", [24]],
      ["duo", [21, 22]],
    ]),
  },
  {
    slug: ECLETIKA,
    title: { pt: "ECLÉTIKA", en: "ECLÉTIKA" },
    category: { pt: "Identidade de Marca", en: "Brand Identity" },
    year: "2023",
    color: "#e57fa9",
    description: {
      pt: [
        "A Eclétika é uma marca fictícia de roupas que celebra a diversidade e a individualidade, com uma abordagem inclusiva e voltada para a expressão pessoal.",
        "A identidade usa uma mascote ilustrada, variações de cor vibrantes e um conjunto de figurinhas para dar à marca um tom jovem e livre, aplicado em tags e sacolas.",
      ],
      en: [
        "Eclétika is a fictional clothing brand that celebrates diversity and individuality, with an inclusive approach focused on personal expression.",
        "The identity uses an illustrated mascot, vibrant color variations and a sticker set to give the brand a young, free tone, applied to tags and shopping bags.",
      ],
    },
    scope: {
      pt: "Logotipo, variações de cor, tipografia, figurinhas e aplicações",
      en: "Logo, color variations, typography, stickers and applications",
    },
    tools: ["Illustrator", "Photoshop"],
    behance: "https://www.behance.net/gallery/187341477/ECLETIKA-Brand-Identidy",
    thumb: img(ECLETIKA, 7),
    cover: { kind: "image", img: img(ECLETIKA, 7) },
    rows: rows(ECLETIKA, [
      ["full", [1]],
      ["duo", [2, 3]],
      ["duo", [4, 6]],
      ["full", [5]],
      ["duo", [7, 8]],
    ]),
  },
  {
    slug: GELLATO,
    title: { pt: "Gellato Churros: Inaugurações", en: "Gellato Churros: Store Openings" },
    category: { pt: "Social Media", en: "Social Media" },
    year: "2026",
    color: "#12a0a6",
    description: {
      pt: [
        "Coleção de peças para as redes sociais da Gellato Churros, criadas a partir das necessidades e direcionamentos do cliente.",
        "A série anuncia a chegada de novas unidades em cidades como Joinville, Santos e São José dos Campos, com contagem regressiva para a inauguração. O mascote da marca conduz as peças e mantém a identidade consistente em diferentes conceitos visuais.",
      ],
      en: [
        "A collection of social media pieces for Gellato Churros, created from the client's needs and creative direction.",
        "The series announces new stores opening in cities like Joinville, Santos and São José dos Campos, with a countdown to opening day. The brand mascot leads every piece and keeps the identity consistent across different visual concepts.",
      ],
    },
    scope: {
      pt: "Stories de lançamento, contagem regressiva e motion",
      en: "Launch stories, countdown series and motion",
    },
    tools: [],
    behance: "https://www.behance.net/gallery/254188543/Gellato-Churros-Social-Media",
    thumb: img(GELLATO, 4),
    cover: { kind: "stories", imgs: [img(GELLATO, 1), img(GELLATO, 4), img(GELLATO, 3)] },
    rows: rows(GELLATO, [
      ["quad", [5, 2, 3, 4]],
      ["quad", [6, 7, 8, 9]],
    ]),
  },
  {
    slug: SORVETERIA,
    title: { pt: "Sorveteria & Churros", en: "Sorveteria & Churros" },
    category: { pt: "Social Media", en: "Social Media" },
    year: "2024",
    color: "#1cb5a9",
    description: {
      pt: [
        "Coleção de artes para as redes sociais da Gellato Churros, respeitando a identidade visual do cliente e o arquétipo da marca.",
        "As peças combinam fotografia de produto, tipografia divertida e a paleta turquesa e rosa da marca em posts de produto, datas comemorativas e carrosséis.",
      ],
      en: [
        "A collection of social media artwork for Gellato Churros, respecting the client's visual identity and brand archetype.",
        "The pieces combine product photography, playful type and the brand's teal and pink palette across product posts, seasonal dates and carousels.",
      ],
    },
    scope: {
      pt: "Posts para feed, stories e carrosséis",
      en: "Feed posts, stories and carousels",
    },
    tools: ["Photoshop", "Illustrator"],
    behance: "https://www.behance.net/gallery/211430853/Social-Media-Sorveteria-Churros",
    thumb: img(SORVETERIA, 4),
    cover: {
      kind: "mosaic",
      imgs: [4, 1, 10, 2, 12, 3].map((n) => img(SORVETERIA, n)),
    },
    rows: rows(SORVETERIA, [
      ["trio", [1, 2, 3]],
      ["trio", [4, 6, 11]],
      ["stories", [7, 9]],
      ["trio", [8, 10, 12]],
      ["trio", [13, 14, 15]],
    ]),
  },
  {
    slug: PROTETICS,
    title: { pt: "Protetics", en: "Protetics" },
    category: { pt: "Design Editorial", en: "Editorial Design" },
    year: "2024",
    color: "#c8622c",
    description: {
      pt: [
        "Flyer trifold para a clínica Protetics, com orientações para quem passou por uma amputação recente cuidar do coto e manter o bem-estar durante a reabilitação.",
        "O projeto destaca a identidade visual da clínica com as cores principais da marca, o verde e o laranja, e organiza o conteúdo em uma grade clara, pensada para leitura rápida.",
      ],
      en: [
        "Trifold flyer for the Protetics clinic, with guidance to help recent amputees care for their residual limb and stay well during rehabilitation.",
        "The project highlights the clinic's visual identity through the brand's main colors, green and orange, and organizes the content on a clear grid built for quick reading.",
      ],
    },
    scope: {
      pt: "Flyer trifold, frente e verso",
      en: "Trifold flyer, front and back",
    },
    tools: ["Photoshop", "Illustrator"],
    behance: "https://www.behance.net/gallery/213072995/Flyer-Trifold-Protetics",
    thumb: img(PROTETICS, 1),
    cover: { kind: "image", img: img(PROTETICS, 1) },
    rows: rows(PROTETICS, [
      ["full", [1]],
      ["duo", [2, 3]],
      ["duo", [4, 6]],
    ]),
  },
  {
    slug: POSTERS,
    title: { pt: "Coleção de Pôsteres", en: "Collection of Posters" },
    category: { pt: "Pôsteres", en: "Poster Design" },
    year: "2023",
    color: "#1b1b1e",
    description: {
      pt: [
        "Coleção de pôsteres autorais inspirados em música e cinema, feitos com a combinação de Photoshop e Illustrator e um pouco de Blender.",
        "Cada peça explora uma linguagem diferente: texturas de impressão, colagem, tipografia experimental e cores saturadas.",
      ],
      en: [
        "A personal collection of posters inspired by music and film, made by combining Photoshop and Illustrator with a little Blender.",
        "Each piece explores a different language: print textures, collage, experimental type and saturated color.",
      ],
    },
    scope: {
      pt: "Série autoral de pôsteres de música e cinema",
      en: "Personal series of music and film posters",
    },
    tools: ["Photoshop", "Illustrator", "Blender"],
    behance: "https://www.behance.net/gallery/186914797/Collection-of-Posters-Colecao-de-Posteres",
    thumb: img(POSTERS, 1),
    cover: { kind: "image", img: img(POSTERS, 1) },
    rows: rows(POSTERS, [
      ["full", [1]],
      ["trio", [5, 4, 6]],
      ["duo", [2, 3]],
      ["trio", [9, 8, 7]],
      ["duo", [10, 11]],
      ["quad", [12, 13, 14, 15]],
    ]),
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

/** Three drifting columns of real work shown in the hero. */
export const heroWall: Img[][] = [
  [img(GELLATO, 4), img(POSTERS, 5), img(EVOLVE, 10), img(GELLATO_CAMPAIGNS, 9), img(POSTERS, 13)],
  [img(POSTERS, 9), img(EVOLVE, 13), img(GELLATO_CAMPAIGNS, 7), img(ECLETIKA, 7), img(SORVETERIA, 7)],
  [img(SORVETERIA, 10), img(POSTERS, 6), img(GELLATO_CAMPAIGNS, 8), img(EVOLVE, 12), img(PROTETICS, 1)],
];
