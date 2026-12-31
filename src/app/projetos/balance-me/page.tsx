import type { Metadata } from "next";
import { BalanceMe } from "@/components/sections/balance-me";
import { siteConfig } from "@/config/site";

const title = "BalanceMe";
const description =
  "Estudo de caso do BalanceMe: finanças pessoais registradas por mensagem no Telegram, com uma IA que roda na própria máquina e regras que conferem cada resposta. Projeto de código aberto.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "article",
    locale: "pt_BR",
    title,
    description,
    siteName: siteConfig.name,
  },
};

export default function BalanceMePage() {
  return <BalanceMe />;
}
