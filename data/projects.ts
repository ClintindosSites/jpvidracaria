import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    id: 1,
    title: "Box de vidro sob medida",
    category: "Box",
    image: "/images/projects/box-01.webp",
    imageAlt: "Box de vidro temperado com acabamento preto",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
  },
  {
    id: 2,
    title: "Box Até o Teto",
    category: "Box",
    image: "/images/projects/box-ate-o-teto-01.webp",
    imageAlt: "Espelho sob medida instalado em banheiro",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
  },
  {
    id: 3,
    title: "Portas de correr em vidro",
    category: "Portas",
    image: "/images/projects/porta-de-correr-01.webp",
    imageAlt: "Portas de correr em vidro com estrutura de alumínio preto",
    featured: true,
    serviceSlug: "portas-de-vidro-sob-medida-em-bh",
  },
  {
    id: 4,
    title: "Pergolado com cobertura de vidro",
    category: "Pergolados",
    image: "/images/projects/pergolado-01.webp",
    imageAlt: "Pergolado de alumínio com cobertura de vidro",
    serviceSlug: "pergolados-de-vidro-sob-medida-em-bh",
  },
  {
    id: 5,
    title: "Janelas de alumínio e vidro",
    category: "Janelas",
    image: "/images/projects/janelas-vidro-verde.webp",
    imageAlt: "Janela de correr com estrutura de alumínio",
    serviceSlug: "janelas-de-vidro-sob-medida-em-bh",
  },
  {
    id: 6,
    title: "Janelas de alumínio e vidro",
    category: "Janelas",
    image: "/images/projects/janela-vidro-verde-02.webp",
    imageAlt: "Janela de correr com estrutura de alumínio",
    serviceSlug: "janelas-de-vidro-sob-medida-em-bh",
  },
  {
    id: 6,
    title: "Armário de Fechamento de Pia",
    category: "Armario",
    image: "/images/projects/armario-de-pia.webp",
    imageAlt:
      "Fechamento de pia com vidro blindex temperado em 8mm com laqueamento na cor preta",
    serviceSlug: "armario-de-vidro-sob-medida-em-bh",
  },
  {
    id: 7,
    title: "Armário de Fechamento de Pia",
    category: "Armario",
    image: "/images/projects/armario-de-pia.webp",
    imageAlt:
      "Fechamento de pia com vidro blindex temperado em 8mm com laqueamento na cor preta",
    serviceSlug: "armario-de-vidro-sob-medida-em-bh",
  },
  {
    id: 10,
    title: "Esquadrias de alumínio sob medida",
    category: "Esquadrias",
    image: "/images/projects/esquadria-01.webp",
    imageAlt: "Esquadrias de alumínio em residência",
    serviceSlug: "box-para-banheiro-sob-medida-em-bh",
  },
];

export const projectCategories = [
  "Todos",
  ...new Set(projects.map(project => project.category)),
];
