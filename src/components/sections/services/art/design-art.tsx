import { ArtCard } from "./art-card";
import { order } from "./order";

const swatches = ["bg-ink", "bg-coal", "bg-accent", "bg-accent-vivid", "bg-amber"] as const;
const handles = [
  "-top-1.5 -left-1.5",
  "-top-1.5 -right-1.5",
  "-bottom-1.5 -left-1.5",
  "-right-1.5 -bottom-1.5",
] as const;

/** A small page being drawn, selected as in a design tool. */
function PageFrame() {
  return (
    <div
      data-art="pop"
      style={order(0)}
      className="absolute isolate inset-x-[9%] top-10 bottom-[16%] flex flex-col bg-surface shadow-card outline-2 outline-accent-vivid lg:top-14"
    >
      <span className="absolute bottom-full left-0 mb-2 text-xs font-medium text-accent lg:text-sm">
        Página inicial
      </span>
      {handles.map((place) => (
        <span
          key={place}
          className={`absolute z-10 size-3 border-2 border-accent-vivid bg-surface ${place}`}
        />
      ))}
      <div className="flex items-center gap-2 px-3 py-2.5 lg:gap-3 lg:px-5 lg:py-4">
        <span className="size-3.5 rounded-full bg-accent lg:size-5" />
        <span className="ml-auto h-1.5 w-8 rounded-full bg-line lg:h-2 lg:w-12" />
        <span className="h-1.5 w-8 rounded-full bg-line lg:h-2 lg:w-12" />
        <span className="h-4 w-12 rounded-full bg-ink lg:h-6 lg:w-20" />
      </div>
      <div className="relative mx-2 flex flex-1 flex-col justify-center overflow-clip rounded-xl bg-ember p-4 text-white lg:mx-3 lg:rounded-2xl lg:p-8">
        <span className="absolute -top-1/4 -right-[8%] aspect-square w-1/2 rounded-full border-[1.25rem] border-white/10 lg:border-[2.5rem]" />
        <p className="relative text-xl leading-none font-medium tracking-[-0.04em] lg:text-[clamp(2rem,3.4cqw,3.5rem)]">
          A sua marca
          <br />
          em destaque
        </p>
        <span className="relative mt-3 h-1.5 w-2/5 rounded-full bg-white/50 lg:mt-5 lg:h-2.5" />
        <span className="relative mt-3 h-5 w-16 rounded-full bg-white lg:mt-6 lg:h-10 lg:w-32" />
      </div>
      <div className="grid grid-cols-3 gap-2 p-2 max-lg:hidden lg:gap-3 lg:p-3">
        <span className="h-[clamp(3rem,9svh,6rem)] rounded-xl bg-surface-muted" />
        <span className="h-[clamp(3rem,9svh,6rem)] rounded-xl bg-amber/40" />
        <span className="h-[clamp(3rem,9svh,6rem)] rounded-xl bg-surface-muted" />
      </div>
    </div>
  );
}

export function DesignArt() {
  return (
    <ArtCard title="Protótipo" detail="Pronto para o seu sim">
      <div className="relative -mx-5 -mb-5 flex-1 bg-surface-muted bg-dots lg:-mx-7 lg:-mb-7">
        <PageFrame />
        <div
          data-art="pop"
          style={order(4)}
          className="absolute bottom-[7%] left-[4%] flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-card lg:gap-4 lg:p-5"
        >
          <span className="text-3xl leading-none font-medium tracking-[-0.05em] lg:text-6xl">
            Aa
          </span>
          <span className="text-xs text-ink-muted lg:text-sm">
            <span className="block font-medium text-ink lg:text-base">Geist</span>
            títulos e textos
          </span>
        </div>
        <div
          data-art="pop"
          style={order(6)}
          className="absolute right-[4%] bottom-[11%] flex rounded-full bg-surface p-2 shadow-card lg:p-3"
        >
          {swatches.map((color) => (
            <span
              key={color}
              className={`size-6 rounded-full border-2 border-surface not-first:-ml-2 lg:size-11 lg:border-[3px] lg:not-first:-ml-3 ${color}`}
            />
          ))}
        </div>
        <div
          data-art="pop"
          style={order(9)}
          className="absolute top-[38%] right-[12%] flex flex-col items-start lg:right-[16%]"
        >
          <svg viewBox="0 0 20 20" className="size-5 fill-ink stroke-white lg:size-7">
            <path d="M3 2.5 17 9l-6 1.8L8.2 17 3 2.5Z" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className="ml-4 rounded-full rounded-tl-none bg-ink px-3 py-1 text-xs font-medium text-white lg:ml-6 lg:px-4 lg:py-1.5 lg:text-base">
            Você
          </span>
        </div>
      </div>
    </ArtCard>
  );
}
