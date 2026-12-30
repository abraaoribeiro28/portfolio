import { AreaChart } from "./area-chart";
import { ArtCard } from "./art-card";
import { HeadlineNumber } from "./headline-number";
import { order } from "./order";

const GOAL = 82;

/** A sample management panel. */
export function SystemsArt() {
  return (
    <ArtCard title="Faturamento" detail="Exemplo">
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
        <HeadlineNumber value="R$ 48.920" change="12%" direction="up" />
        <p className="flex rounded-full bg-surface-muted p-1 text-sm max-sm:hidden">
          <span className="px-3 py-1 text-ink-muted">Semana</span>
          <span className="rounded-full bg-surface px-3 py-1 font-medium shadow-sm">
            Mês
          </span>
        </p>
      </div>
      <AreaChart
        id="systems-revenue"
        values={[0.12, 0.34, 0.26, 0.52, 0.44, 0.8, 0.7, 1]}
        labels={["1", "8", "15", "22", "30"]}
        highlight={{ index: 3, note: "R$ 1.640 no dia" }}
      />
      <div className="grid shrink-0 grid-cols-2 gap-2 lg:gap-3">
        <div
          data-art="pop"
          style={order(5)}
          className="flex items-center gap-3 rounded-2xl bg-surface-muted p-3 lg:gap-4 lg:p-4"
        >
          <svg viewBox="0 0 48 48" className="size-11 shrink-0 -rotate-90 lg:size-16">
            <circle cx="24" cy="24" r="19" fill="none" strokeWidth="7" className="stroke-line" />
            <circle
              cx="24"
              cy="24"
              r="19"
              fill="none"
              strokeWidth="7"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${GOAL} 100`}
              className="stroke-accent-vivid"
            />
          </svg>
          <p className="text-xs text-ink-muted lg:text-sm">
            <span className="block text-lg font-medium text-ink lg:text-2xl">
              {GOAL}%
            </span>
            da meta
          </p>
        </div>
        <div
          data-art="pop"
          style={order(7)}
          className="flex items-center rounded-2xl bg-ink p-3 text-white lg:p-4"
        >
          <p className="text-xs text-white/75 lg:text-sm">
            <span className="block text-lg font-medium text-white lg:text-2xl">
              128
            </span>
            novos clientes
          </p>
        </div>
      </div>
    </ArtCard>
  );
}
