import type { Project } from "@/types/project";

export const projects: Project[] = [
  // BOX PARA BANHEIRO
  {
    id: 1,
    title: "Box de Vidro Sob Medida",
    category: "Box",
    image: "/images/projects/box-01.webp",
    imageAlt: "Box de vidro para banheiro com acabamento moderno",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
    featured: true,
  },
  {
    id: 2,
    title: "Box de Vidro Até o Teto",
    category: "Box",
    image: "/images/projects/box-ate-o-teto-01.webp",
    imageAlt: "Box de banheiro com fechamento de vidro até o teto",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
  },
  {
    id: 3,
    title: "Box de Vidro de Abrir",
    category: "Box",
    image: "/images/projects/box-de-abrir.webp",
    imageAlt: "Box de vidro com sistema de abertura por dobradiças",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
  },
  {
    id: 4,
    title: "Box de Vidro de Canto",
    category: "Box",
    image: "/images/projects/box-de-canto.webp",
    imageAlt: "Box de vidro de canto para banheiro",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
  },

  // PORTAS DE VIDRO
  {
    id: 5,
    title: "Porta de Vidro de Correr",
    category: "Portas",
    image: "/images/projects/porta-de-correr-01.webp",
    imageAlt: "Porta de vidro de correr instalada sob medida",
    serviceSlug: "portas-de-vidro-sob-medida-em-bh",
    featured: true,
  },
  {
    id: 6,
    title: "Porta Pivotante de Vidro",
    category: "Portas",
    image: "/images/projects/porta-pivotante-01.webp",
    imageAlt: "Porta pivotante de vidro com acabamento sob medida",
    serviceSlug: "portas-de-vidro-sob-medida-em-bh",
  },

  // JANELAS DE VIDRO
  {
    id: 7,
    title: "Janela de Vidro Verde",
    category: "Janelas",
    image: "/images/projects/janelas-vidro-verde.webp",
    imageAlt: "Janela de vidro verde instalada em residência",
    serviceSlug: "janelas-de-vidro-sob-medida-em-bh",
  },
  {
    id: 8,
    title: "Janela de Vidro Verde Sob Medida",
    category: "Janelas",
    image: "/images/projects/janela-vidro-verde-02.webp",
    imageAlt: "Janela de vidro com tonalidade verde e acabamento sob medida",
    serviceSlug: "janelas-de-vidro-sob-medida-em-bh",
  },
  {
    id: 9,
    title: "Janela Blindex",
    category: "Janelas",
    image: "/images/projects/janela-blindex.webp",
    imageAlt: "Janela de vidro com sistema de abertura em alumínio",
    serviceSlug: "janelas-de-vidro-sob-medida-em-bh",
  },
  {
    id: 10,
    title: "Fechamento de Vão com Vidro",
    category: "Janelas",
    image: "/images/projects/janela-vao-blindex.webp",
    imageAlt: "Fechamento de vão residencial com vidro sob medida",
    serviceSlug: "janelas-de-vidro-sob-medida-em-bh",
  },

  // PERGOLADOS
  {
    id: 11,
    title: "Pergolado com Cobertura de Vidro",
    category: "Pergolados",
    image: "/images/projects/pergolado-01.webp",
    imageAlt: "Pergolado com estrutura e cobertura de vidro",
    serviceSlug: "pergolados-de-vidro-sob-medida-em-bh",
    featured: true,
  },

  // ARMÁRIOS DE VIDRO
  {
    id: 12,
    title: "Fechamento de Pia de Cozinha",
    category: "Armários de Vidro",
    image: "/images/projects/armario-de-pia.webp",
    imageAlt:
      "Fechamento de pia com portas de vidro preto e perfis de alumínio",
    serviceSlug: "armarios-de-vidro-sob-medida-em-bh",
    featured: true,
  },
  {
    id: 13,
    title: "Armário de Vidro para Cozinha",
    category: "Armários de Vidro",
    image: "/images/projects/armario-de-pia-02.webp",
    imageAlt: "Armário sob bancada com portas de vidro de correr",
    serviceSlug: "armarios-de-vidro-sob-medida-em-bh",
  },
  {
    id: 14,
    title: "Armário de Vidro para Banheiro",
    category: "Armários de Vidro",
    image: "/images/projects/armario-de-vidro.webp",
    imageAlt: "Gabinete de banheiro com fechamento em vidro",
    serviceSlug: "armarios-de-vidro-sob-medida-em-bh",
  },
  {
    id: 15,
    title: "Fechamento de Pia de Banheiro",
    category: "Armários de Vidro",
    image: "/images/projects/armario-de-vidro-02.webp",
    imageAlt:
      "Fechamento de bancada de banheiro com portas de vidro sob medida",
    serviceSlug: "armarios-de-vidro-sob-medida-em-bh",
  },

  // GUARDA-CORPO
  {
    id: 16,
    title: "Guarda-Corpo de Vidro",
    category: "Guarda-Corpos",
    image: "/images/projects/guarda-corpo-01.webp",
    imageAlt: "Guarda-corpo de vidro instalado sob medida",
    featured: true,
  },
  {
    id: 17,
    title: "Corrimão de Inox em Vídeo",
    category: "Guarda-Corpos",
    image: "/images/projects/guarda-corpo-01.webp",
    imageAlt: "Guarda-corpo de vidro instalado sob medida",
    video: "/videos/corrimao-de-inox.mp4",
    serviceSlug: "guarda-corpo-de-vidro-e-inox-em-bh",
  },
  {
    id: 18,
    title: "Box para Banheiro em Vídeo",
    category: "Box",
    image: "/images/projects/box-01.webp",
    imageAlt: "Box de vidro para banheiro com acabamento moderno",
    video: "/videos/ensinando-box.mp4",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
  },
  {
    id: 19,
    title: "Instalação de Pergolado de Vidro",
    category: "Pergolados",
    image: "/images/projects/pergolado-01.webp",
    imageAlt: "Pergolado com estrutura e cobertura de vidro",
    video: "/videos/instalacao-pergolado.mp4",
    serviceSlug: "pergolados-de-vidro-sob-medida-em-bh",
  },
  {
    id: 20,
    title: "Portas e Janelas Blindex em Vídeo",
    category: "Janelas",
    image: "/images/projects/janela-blindex.webp",
    imageAlt: "Janela de vidro com sistema de abertura em alumínio",
    video: "/videos/portas-janelas-blindex.mp4",
    serviceSlug: "janelas-de-vidro-sob-medida-em-bh",
  },
];

export const projectCategories = [
  "Todos",
  ...new Set(projects.map(project => project.category)),
];
