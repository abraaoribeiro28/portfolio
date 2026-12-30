import type { StaticImageData } from "next/image";
import cronoraCover from "@/assets/cronora-cover.webp";

export const siteConfig = {
  name: "Abraão",
  role: "Engenheiro de Software",
  location: "Rio de Janeiro · Remoto",
  description:
    "Portfólio de Abraão, engenheiro de software. Sistemas e sites modernos, rápidos e simples de usar.",
} as const;

export const navItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Serviços", href: "#servicos" },
  { label: "Contato", href: "#contato" },
] as const;

export const socialLinks = [
  { label: "GitHub", href: "https://github.com/abraaoribeiro28", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abraao-ribeiro/", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/abraao_ribeir0/", icon: "instagram" },
] as const;

/** The same address as in the résumé. */
export const contact = {
  email: "abraaobeiro@gmail.com",
} as const;

export const resume = {
  href: "/curriculo-abraao-ribeiro.pdf",
  fileName: "Curriculo-Abraao-Ribeiro.pdf",
} as const;

export type Project = {
  name: string;
  sector: string;
  description: string;
  tags: readonly string[];
  /** Without a cover, the card shows a placeholder. */
  cover?: StaticImageData;
  /** Without an address, the card is not a link. */
  href?: string;
};

/** Stand-ins until the real projects are written. Replace them one by one. */
const templateProjects = Array.from(
  { length: 6 },
  (_, index): Project => ({
    name: `Projeto ${index + 2}`,
    sector: "Categoria",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
    tags: ["Badge 1", "Badge 2", "Badge 3"],
  }),
);

export const projects: readonly Project[] = [
  {
    name: "Cronora",
    sector: "Agendamento online",
    description:
      "Agenda para quem atende com hora marcada: link de agendamento 24h, sinal via Pix e lembretes automáticos no WhatsApp.",
    tags: ["Laravel", "Livewire", "PostgreSQL", "Docker"],
    cover: cronoraCover,
    href: "https://cronora.app",
  },
  ...templateProjects,
];
