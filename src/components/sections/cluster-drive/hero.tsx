import { CaseHero } from "@/components/ui/case-study/case-hero";
import { PhoneScreen, WindowScreen } from "@/components/ui/case-study/screens";
import { CloudIcon, LayersIcon, ShieldIcon } from "@/components/ui/icons";
import mobileOverview from "@/assets/cluster-drive/mobile-overview.webp";
import overview from "@/assets/cluster-drive/overview.webp";
import { clusterDriveRepository } from "@/config/site";

const highlights = [
  {
    Icon: CloudIcon,
    title: "Envio direto ao Google",
    text: "Arquivos grandes vão em partes, sem passar pelo servidor.",
  },
  {
    Icon: ShieldIcon,
    title: "OAuth 2.0 com renovação automática",
    text: "O acesso de cada conta é guardado com criptografia.",
  },
  {
    Icon: LayersIcon,
    title: "Distribuição automática",
    text: "O painel escolhe a conta com mais espaço livre.",
  },
] as const;

export function Hero() {
  return (
    <CaseHero
      name="Cluster Drive"
      lead="Várias contas do Google Drive em um painel só: o espaço somado, os arquivos juntos e o envio sem trocar de conta."
      repository={clusterDriveRepository}
      highlights={highlights}
    >
      <PhoneScreen
        src={mobileOverview}
        alt="Visão geral no celular: 35,1 GB usados de 60 GB, somando quatro contas"
        sizes="20rem"
        className="mx-auto -mb-40 max-w-80 sm:hidden"
      />
      <WindowScreen
        src={overview}
        path="/dashboard/overview"
        alt="Visão geral: espaço somado de quatro contas, uso de cada uma, tipos de arquivo e atividade recente"
        sizes="(min-width: 64rem) 94vw, 92vw"
        preload
        className="-mb-6 hidden sm:block lg:-mb-16"
      />
    </CaseHero>
  );
}
