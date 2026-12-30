import { ArtCard } from "./art-card";
import { order } from "./order";

const audits = ["Desempenho", "Acessibilidade", "Boas práticas", "SEO"] as const;

/** What Google calls a good experience: https://web.dev/articles/vitals */
const vitals = [
  { label: "Carrega", limit: "≤ 2,5 s" },
  { label: "Responde", limit: "≤ 200 ms" },
  { label: "Estabilidade", limit: "≤ 0,1" },
] as const;

function ScoreRing() {
  return (
    <span className="relative grid size-14 place-items-center sm:size-28 lg:size-[clamp(6rem,min(16svh,11cqw),11rem)]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full text-good">
        <circle cx="50" cy="50" r="46" fill="currentColor" opacity="0.12" />
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
      </svg>
      <span className="relative font-medium tracking-[-0.03em] sm:text-2xl lg:text-[clamp(1.875rem,min(5svh,3cqw),3rem)]">
        100
      </span>
    </span>
  );
}

/** Scores every site aims for. They are a goal, so the card must say so. */
export function SitesArt() {
  return (
    <ArtCard title="Google PageSpeed" detail="A meta de cada site">
      <ul className="grid shrink-0 grid-cols-2 gap-3 sm:flex-1 sm:grid-cols-4 sm:place-content-evenly lg:grid-cols-2 lg:gap-y-4">
        {audits.map((name, index) => (
          <li
            key={name}
            data-art="pop"
            style={order(index * 2)}
            className="flex flex-col items-center gap-1.5 text-center text-xs sm:text-sm lg:gap-3 lg:text-lg"
          >
            <ScoreRing />
            {name}
          </li>
        ))}
      </ul>
      <div data-art="pop" style={order(9)} className="shrink-0">
        <p className="text-sm font-medium lg:text-base">O que o Google espera</p>
        <ul className="mt-2.5 grid grid-cols-3 gap-2 lg:mt-3 lg:gap-3">
          {vitals.map(({ label, limit }) => (
            <li key={label} className="rounded-2xl bg-surface-muted p-2.5 sm:p-3 lg:p-4">
              <p className="flex items-center gap-1.5 text-[0.6875rem] whitespace-nowrap text-ink-muted lg:text-sm">
                <span className="size-2 shrink-0 rounded-full bg-good max-sm:hidden" />
                {label}
              </p>
              <p className="mt-1 text-sm font-medium tracking-[-0.02em] whitespace-nowrap sm:text-base lg:text-2xl">
                {limit}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </ArtCard>
  );
}
