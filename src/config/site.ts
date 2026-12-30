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

export type Service = {
  id: "sites" | "systems" | "automation" | "design" | "support";
  /** Anchor of the service on the page. */
  anchor: string;
  /** Short name, shown on the tab. */
  label: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  /** Button that opens an e-mail with this subject. */
  invite: { label: string; subject: string };
};

export const services: readonly Service[] = [
  {
    id: "sites",
    anchor: "servico-sites",
    label: "Sites",
    title: "Um site rápido, bonito e fácil de achar",
    description:
      "Leve no celular, preparado para o Google e simples de atualizar, da página única à loja virtual.",
    deliverables: [
      "Site institucional",
      "Landing page",
      "Loja virtual",
      "Blog ou portal",
    ],
    invite: { label: "Quero um site", subject: "Quero um site" },
  },
  {
    id: "systems",
    anchor: "servico-sistemas",
    label: "Sistemas",
    title: "Um sistema que segue o seu jeito de trabalhar",
    description:
      "Chega de adaptar a rotina à ferramenta: ele nasce do seu processo e cresce junto com o negócio.",
    deliverables: [
      "Painel de gestão",
      "Plataforma SaaS",
      "Portal do cliente",
      "Pagamento online",
    ],
    invite: { label: "Quero um sistema", subject: "Quero um sistema" },
  },
  {
    id: "automation",
    anchor: "servico-automacoes",
    label: "Automações",
    title: "O trabalho repetitivo passa a rodar sozinho",
    description:
      "Conecto as ferramentas que você já usa e coloco a IA para responder, agendar, cobrar e avisar.",
    deliverables: [
      "Robô de WhatsApp",
      "Agentes de IA",
      "Cobrança no Pix",
      "Relatórios prontos",
    ],
    invite: { label: "Quero automatizar", subject: "Quero automatizar um processo" },
  },
  {
    id: "design",
    anchor: "servico-design",
    label: "Design",
    title: "Telas bonitas que qualquer um entende",
    description:
      "Você navega no protótipo, opina e aprova cada tela antes da primeira linha de código.",
    deliverables: [
      "Design de sites",
      "Telas de sistemas",
      "Protótipos",
      "Redesign",
    ],
    invite: { label: "Quero um design", subject: "Quero um projeto de design" },
  },
  {
    id: "support",
    anchor: "servico-suporte",
    label: "Suporte",
    title: "Cuido do que você já tem no ar",
    description:
      "Assumo sites e sistemas prontos, mesmo os que não fui eu que fiz: corrijo, acelero e monitoro.",
    deliverables: [
      "Correções rápidas",
      "Mais velocidade",
      "Hospedagem",
      "Backup e proteção",
    ],
    invite: { label: "Quero suporte", subject: "Quero suporte para o meu projeto" },
  },
];
