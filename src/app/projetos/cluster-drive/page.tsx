import type { Metadata } from "next";
import { ClusterDrive } from "@/components/sections/cluster-drive";
import { siteConfig } from "@/config/site";

const title = "Cluster Drive";
const description =
  "Estudo de caso do Cluster Drive: várias contas do Google Drive em um painel só, com envio direto ao Google e distribuição automática. Projeto de código aberto.";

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

export default function ClusterDrivePage() {
  return <ClusterDrive />;
}
