import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Notes } from "@/components/ui/case-study/notes";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { SectionMotion } from "@/components/ui/section-motion";

const notes = [
  {
    title: "O histórico virou exemplo",
    text: "Em vez de mandar, ele mostra à IA o que você já colocou em cada categoria. Isso valeu quatro acertos na mesma bateria.",
  },
  {
    title: "Só exemplo confiável",
    text: "O que o bot lançou não ensina o próprio bot. Passa a valer quando você corrige no painel.",
  },
] as const;

export function MeasureStory() {
  return (
    <SectionMotion
      id="medicao"
      labelledBy="measure-title"
      reveal={CASE_PARTS}
      className="grid gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12 lg:py-24"
    >
      <div>
        <CaseHeading
          id="measure-title"
          badge="Medição"
          title={
            <>
              A regra que <span className="text-accent">saiu</span>
            </>
          }
        >
          Parecia óbvio repetir a categoria usada da última vez. Só que um palpite
          ruim no primeiro salário mandava todos os seguintes para “Outros”. Antes
          de remendar, medi se a regra ajudava.
        </CaseHeading>
        <Notes notes={notes} className="mt-8 sm:grid-cols-2" />
      </div>
      <ScoreArt />
    </SectionMotion>
  );
}

const CASES = 23;
const HITS = 22;

/** The same battery of messages, with and without the rule. */
function ScoreArt() {
  return (
    <figure data-case="part" className="rounded-panel bg-surface-muted p-5 lg:p-9">
      <Score label="Histórico decide" color="bg-ink/70" />
      <Score label="IA decide" color="bg-accent" className="mt-8" />
      <figcaption className="mt-8 border-t border-line pt-5 text-lg leading-snug font-medium text-pretty lg:text-xl">
        Mesmo resultado, uma regra a menos. Ficou o caminho mais simples.
      </figcaption>
    </figure>
  );
}

function Score({ label, color, className = "" }: { label: string; color: string; className?: string }) {
  return (
    <div className={className}>
      <p className="flex items-baseline justify-between gap-4">
        <span className="text-lg lg:text-xl">{label}</span>
        <span className="text-3xl font-medium tracking-[-0.03em] tabular-nums lg:text-4xl">
          {HITS}
          <span className="text-lg text-ink-muted lg:text-xl"> de {CASES}</span>
        </span>
      </p>
      <div aria-hidden="true" className="mt-3 flex gap-1 lg:gap-1.5">
        {Array.from({ length: CASES }, (_, index) => (
          <span
            key={index}
            className={`h-12 flex-1 rounded-full lg:h-16 ${index < HITS ? color : "border border-ink/40"}`}
          />
        ))}
      </div>
    </div>
  );
}
