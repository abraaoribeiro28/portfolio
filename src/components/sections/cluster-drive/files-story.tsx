import { SectionMotion } from "@/components/ui/section-motion";
import files from "@/assets/cluster-drive/files.webp";
import mobileFiles from "@/assets/cluster-drive/mobile-files.webp";
import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Notes } from "@/components/ui/case-study/notes";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { PhoneScreen, WindowScreen } from "@/components/ui/case-study/screens";

const notes = [
  {
    title: "Uma busca para todas",
    text: "Dá para procurar pelo nome, filtrar por conta e ordenar. As escolhas ficam no endereço da página, então o link abre do mesmo jeito.",
  },
  {
    title: "Rápido ao voltar",
    text: "O painel junta até mil arquivos de cada conta e guarda a lista por cinco minutos, em vez de perguntar tudo ao Google a cada clique.",
  },
  {
    title: "O preço da memória",
    text: "No começo, um arquivo recém-enviado não aparecia: a tela mostrava a lista antiga. Agora cada envio e cada conta nova descartam o que estava guardado.",
  },
] as const;

export function FilesStory() {
  return (
    <SectionMotion
      id="arquivos"
      labelledBy="files-title"
      reveal={CASE_PARTS}
      className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      <CaseHeading
        id="files-title"
        badge="Arquivos"
        title={
          <>
            Tudo na mesma lista, <span className="text-accent">venha de onde vier</span>
          </>
        }
      >
        A cor mostra de qual conta é cada arquivo. O resto funciona como se
        fosse uma pasta só.
      </CaseHeading>

      <div data-case="part" className="relative mt-10 lg:mt-14 lg:pr-28">
        <WindowScreen
          src={files}
          path="/dashboard/files"
          alt="Arquivos de quatro contas em uma grade, com miniaturas e a cor de cada conta"
          sizes="(min-width: 64rem) 84vw, 92vw"
          className="hidden sm:block"
        />
        <PhoneScreen
          src={mobileFiles}
          alt="A mesma lista de arquivos no celular, em duas colunas"
          sizes="(min-width: 64rem) 17rem, 18rem"
          className="mx-auto max-w-72 lg:absolute lg:right-0 lg:-bottom-8 lg:w-[19%] sm:max-lg:hidden"
        />
      </div>

      <Notes notes={notes} className="mt-10 lg:mt-20 lg:grid-cols-3" />
    </SectionMotion>
  );
}
