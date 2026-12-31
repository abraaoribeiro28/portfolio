import { SectionMotion } from "@/components/ui/section-motion";
import { ACCOUNT_LIMIT, accounts, formatGb } from "./accounts";
import { CaseHeading } from "@/components/ui/case-study/case-heading";
import { CASE_PARTS } from "@/components/ui/case-study/parts";

const used = accounts.reduce((total, account) => total + account.used, 0);
const limit = accounts.length * ACCOUNT_LIMIT;

export function PoolStory() {
  return (
    <SectionMotion
      id="problema"
      labelledBy="pool-title"
      reveal={CASE_PARTS}
      className="grid gap-10 px-5 pt-16 pb-14 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12 lg:py-24"
    >
      <CaseHeading
        id="pool-title"
        badge="O problema"
        title={
          <>
            Quatro contas, <span className="text-accent">quatro gavetas</span>
          </>
        }
      >
        Cada conta gratuita do Google tem 15 GB. Com várias, uma lota enquanto
        outra sobra, e achar um arquivo vira um entra e sai. O Cluster Drive
        soma tudo e mostra como um lugar só.
      </CaseHeading>
      <PoolArt />
    </SectionMotion>
  );
}

/** The accounts on top pour into the single bar below them. */
function PoolArt() {
  return (
    <figure data-case="part" className="rounded-panel bg-surface-muted p-5 lg:p-8">
      <ul className="grid grid-cols-4 gap-2 lg:gap-4">
        {accounts.map(({ name, used: usage, color }) => (
          <li key={name} className="text-center text-xs lg:text-sm">
            <span
              aria-hidden="true"
              className="flex h-28 items-end overflow-clip rounded-2xl bg-surface lg:h-40"
            >
              <span
                className="w-full rounded-t-lg"
                style={{ height: `${(usage / ACCOUNT_LIMIT) * 100}%`, background: color }}
              />
            </span>
            <span className="mt-2 block font-medium">{name}</span>
            <span className="text-ink-muted tabular-nums">{formatGb(usage)}</span>
          </li>
        ))}
      </ul>
      <svg
        viewBox="0 0 400 60"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="my-3 h-10 w-full fill-none stroke-ink/30 lg:h-14"
      >
        {[50, 150, 250, 350].map((x) => (
          <path
            key={x}
            d={`M${x} 0C${x} 40 200 20 200 60`}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <figcaption className="rounded-2xl bg-ink p-4 text-white lg:p-6">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4">
          <span className="text-2xl font-medium tracking-[-0.03em] tabular-nums lg:text-4xl">
            {formatGb(limit)}
          </span>
          <span className="text-sm text-white/80 lg:text-base">
            {formatGb(limit - used)} livres no total
          </span>
        </span>
        <span aria-hidden="true" className="mt-4 flex h-3 gap-0.5 overflow-clip rounded-full bg-white/20 lg:h-4">
          {accounts.map(({ name, used: usage, color }) => (
            <span key={name} style={{ width: `${(usage / limit) * 100}%`, background: color }} />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}
