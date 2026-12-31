import type { ReactNode } from "react";
import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Notes } from "@/components/ui/case-study/notes";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { SectionMotion } from "@/components/ui/section-motion";

const notes = [
  {
    title: "Um pedido por vez",
    text: "Cada atendimento em paralelo ocuparia mais memória. A fila organiza as mensagens, e uma vaga basta.",
  },
  {
    title: "Contexto pela metade",
    text: "O rascunho que o modelo usa para pensar é guardado em 8 bits, e as instruções são curtas para ele ficar pequeno.",
  },
  {
    title: "Fechada para fora",
    text: "A porta da IA só atende o próprio computador. Ninguém na rede consegue usá-la.",
  },
] as const;

export function MemoryStory() {
  return (
    <SectionMotion
      id="ia-local"
      labelledBy="memory-title"
      reveal={CASE_PARTS}
      className="relative isolate mx-3 overflow-clip rounded-panel bg-ink px-5 py-12 text-white sm:px-8 lg:px-9 lg:py-20"
    >
      <div
        aria-hidden="true"
        data-depth="24"
        className="absolute -bottom-40 -left-24 -z-10 size-96 rounded-full border-[5rem] border-white/4"
      />
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <CaseHeading
          id="memory-title"
          badge="IA local"
          title="Uma IA inteira em 4 GB"
          onPanel
        >
          O modelo roda em Docker, sem placa de vídeo e sem mensalidade. O desafio
          foi fazê-lo caber na memória sem atrapalhar o resto do computador.
        </CaseHeading>
        <MemoryArt />
      </div>
      <Notes notes={notes} tone="onPanel" className="mt-10 lg:mt-14 lg:grid-cols-3" />
    </SectionMotion>
  );
}

/** The memory limit of the container, to scale: the model takes about half. */
function MemoryArt() {
  return (
    <figure data-case="part" className="rounded-panel bg-surface p-5 text-ink lg:p-8">
      <MemoryBar label="Lendo uma mensagem" note="limite de 4 GB">
        <span className="flex w-1/2 items-center rounded-l-2xl rounded-r-md bg-accent px-4 text-white">
          Modelo, ~2 GB
        </span>
        <span className="flex flex-1 items-center rounded-l-md rounded-r-2xl bg-amber px-4">
          Folga
        </span>
      </MemoryBar>
      <MemoryBar label="Cinco minutos sem uso" note="memória devolvida" className="mt-7">
        <span className="flex flex-1 items-center rounded-2xl border border-dashed border-ink/35 px-4 text-ink-muted">
          Modelo descarregado
        </span>
      </MemoryBar>
    </figure>
  );
}

type MemoryBarProps = {
  label: string;
  note: string;
  className?: string;
  children: ReactNode;
};

function MemoryBar({ label, note, className = "", children }: MemoryBarProps) {
  return (
    <div className={className}>
      <p className="flex flex-wrap items-baseline justify-between gap-x-4">
        <span className="text-lg font-medium tracking-[-0.01em] lg:text-xl">{label}</span>
        <span className="text-ink-muted">{note}</span>
      </p>
      <p className="mt-3 flex h-14 gap-1 text-sm font-medium lg:h-16 lg:text-base">{children}</p>
    </div>
  );
}
