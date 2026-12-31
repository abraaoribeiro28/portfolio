import { SectionMotion } from "@/components/ui/section-motion";
import uploadManual from "@/assets/cluster-drive/upload-manual.webp";
import uploadPlan from "@/assets/cluster-drive/upload-plan.webp";
import { ACCOUNT_LIMIT, accounts, formatGb } from "./accounts";
import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { Notes } from "@/components/ui/case-study/notes";
import { CASE_PARTS } from "@/components/ui/case-study/parts";
import { PanelScreen } from "@/components/ui/case-study/screens";

const notes = [
  {
    title: "Você vê antes de enviar",
    text: "O painel mostra para onde vai cada arquivo e quanto espaço vai sobrar em cada conta.",
  },
  {
    title: "E pode mudar",
    text: "No modo manual, a sugestão vira ponto de partida. Se um arquivo não couber, o aviso diz quanto falta.",
  },
] as const;

export function BalanceStory() {
  return (
    <SectionMotion
      id="distribuicao"
      labelledBy="balance-title"
      reveal={CASE_PARTS}
      className="grid gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:px-12 lg:py-24"
    >
      <div>
        <CaseHeading
          id="balance-title"
          badge="Distribuição"
          title={
            <>
              A conta certa, <span className="text-accent">sem escolher</span>
            </>
          }
        >
          Os arquivos entram do maior para o menor, sempre na conta com mais
          espaço livre. A cada um, a sobra é recalculada antes do próximo.
        </CaseHeading>
        <IncomingArt />
        <Notes notes={notes} className="mt-8 sm:grid-cols-2" />
      </div>

      {/* The second panel starts lower, so both titles stay in sight. */}
      <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
        <div data-case="part">
          <PanelScreen
            src={uploadPlan}
            alt="Envio automático: cinco arquivos divididos entre as contas backup e estudos"
            sizes="(min-width: 64rem) 24vw, (min-width: 40rem) 46vw, 92vw"
            className="w-full"
          />
        </div>
        <div data-case="part" className="sm:pt-20">
          <PanelScreen
            src={uploadManual}
            alt="Envio manual: aviso de que a conta fotos não tem espaço e de quanto falta"
            sizes="(min-width: 64rem) 24vw, (min-width: 40rem) 46vw, 92vw"
            className="w-full"
          />
        </div>
      </div>
    </SectionMotion>
  );
}

const incomingTotal = accounts.reduce((total, { incoming }) => total + incoming, 0);

/** The same upload as in the screenshot beside it, seen by account. */
function IncomingArt() {
  return (
    <figure data-case="part" className="mt-8 rounded-panel bg-surface-muted p-5 lg:p-7">
      <figcaption className="flex justify-between gap-4 text-sm lg:text-base">
        <span className="font-medium">Cinco arquivos novos</span>
        <span className="text-ink-muted">{formatGb(incomingTotal)}</span>
      </figcaption>
      <ul className="mt-4 space-y-3">
        {accounts.map(({ name, used, incoming, color }) => (
          <li
            key={name}
            className="grid grid-cols-[4.5rem_1fr_4rem] items-center gap-3 text-sm lg:grid-cols-[5.5rem_1fr_5rem] lg:text-base"
          >
            <span>{name}</span>
            <span aria-hidden="true" className="flex h-4 gap-0.5 overflow-clip rounded-full bg-surface">
              <span style={{ width: `${(used / ACCOUNT_LIMIT) * 100}%`, background: color }} />
              <span
                style={{
                  width: `${(incoming / ACCOUNT_LIMIT) * 100}%`,
                  background: `repeating-linear-gradient(45deg, ${color} 0 3px, transparent 3px 6px)`,
                }}
              />
            </span>
            <span className="text-right font-medium tabular-nums">
              {incoming ? `+${formatGb(incoming)}` : <span className="font-normal text-ink-muted">nada</span>}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
