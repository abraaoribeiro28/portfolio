import { SectionMotion } from "@/components/ui/section-motion";
import uploadProgress from "@/assets/cluster-drive/upload-progress.webp";
import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Notes } from "@/components/ui/case-study/notes";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { PanelScreen } from "@/components/ui/case-study/screens";
import { UploadBefore, UploadNow } from "./upload-flow";

const notes = [
  {
    title: "Progresso de verdade",
    text: "A barra conta os bytes que já saíram do computador, arquivo por arquivo. Se um falha, os outros continuam.",
  },
  {
    title: "O bloqueio do navegador",
    text: "O navegador barra envios para outro site sem permissão. Por isso o servidor já abre a sessão informando de onde o arquivo virá.",
  },
  {
    title: "A chave não sai do servidor",
    text: "O navegador nunca recebe o acesso à conta, só o endereço temporário daquele envio.",
  },
] as const;

export function UploadStory() {
  return (
    <SectionMotion
      id="envio"
      labelledBy="upload-title"
      reveal={CASE_PARTS}
      className="relative isolate mx-3 overflow-clip rounded-panel bg-accent px-5 py-12 text-white sm:px-8 lg:px-9 lg:py-20"
    >
      <div
        aria-hidden="true"
        data-depth="24"
        className="absolute -top-32 -right-24 -z-10 size-96 rounded-full border-[5rem] border-white/8"
      />
      <CaseHeading
        id="upload-title"
        badge="Envio"
        title="O arquivo viaja uma vez só"
        onPanel
      >
        Passar pelo servidor dobrava o caminho e a espera. A saída foi deixar o
        servidor só autorizar, e o navegador falar direto com o Google.
      </CaseHeading>

      <div className="mt-10 grid gap-3 lg:mt-14 lg:grid-cols-2 lg:gap-5">
        <UploadBefore />
        <UploadNow />
      </div>

      <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-[1fr_22rem] lg:gap-16 xl:grid-cols-[1fr_26rem]">
        <Notes notes={notes} tone="onPanel" className="xl:grid-cols-3" />
        <div data-case="part">
          <PanelScreen
            src={uploadProgress}
            alt="Janela de progresso: um arquivo enviado, outro em 54% e o último na fila"
            sizes="(min-width: 64rem) 26rem, 22rem"
            className="mx-auto w-full max-w-88 lg:max-w-none"
          />
        </div>
      </div>
    </SectionMotion>
  );
}
