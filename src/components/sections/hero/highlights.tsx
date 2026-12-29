import { LayersIcon, ZapIcon } from "@/components/ui/icons";

/** Results taken from the résumé. Keep them true to it when editing. */
const highlights = [
  { value: "60%", label: "menos tempo de carregamento", Icon: ZapIcon },
  { value: "3 em 1", label: "sistemas unificados", Icon: LayersIcon },
] as const;

export function Highlights() {
  return (
    <ul
      aria-label="Resultados"
      className="absolute inset-x-5 bottom-14 z-20 flex justify-between gap-3 sm:inset-x-8 lg:inset-x-auto lg:bottom-10 lg:left-12 lg:justify-start"
    >
      {highlights.map(({ value, label, Icon }) => (
        <li
          key={value}
          className="flex w-40 flex-col justify-between gap-4 rounded-2xl bg-surface p-4 shadow-card motion-safe:animate-rise lg:min-h-32"
        >
          <span className="flex items-center justify-between gap-2">
            <span className="text-3xl leading-none font-medium tracking-[-0.03em] whitespace-nowrap">
              {value}
            </span>
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-white">
              <Icon className="size-3.5" />
            </span>
          </span>
          <span className="text-sm leading-snug text-ink-muted">{label}</span>
        </li>
      ))}
    </ul>
  );
}
