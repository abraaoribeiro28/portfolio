import { RunIt } from "@/components/ui/case-study/run-it";
import { clusterDriveRepository } from "@/config/site";

const commands = [
  `git clone ${clusterDriveRepository}.git`,
  "cd ClusterDrive",
  "composer setup",
  "composer dev",
] as const;

const notes = [
  {
    title: "Precisa de uma credencial",
    text: "Quem instala cria a própria chave no Google Cloud. O passo a passo está no README.",
  },
  {
    title: "O limite do Google",
    text: "Em modo de teste, só entram contas cadastradas, e cada uma precisa ser reconectada a cada sete dias.",
  },
] as const;

export function Install() {
  return (
    <RunIt repository={clusterDriveRepository} commands={commands} notes={notes}>
      Não existe uma versão no ar: cada pessoa instala a sua, e os dados ficam
      com ela. São quatro comandos.
    </RunIt>
  );
}
