import { BellIcon, CheckIcon, ZapIcon } from "@/components/ui/icons";

/** Habits taken from the résumé. Keep them true to it when editing. */
const principles = [
  {
    Icon: CheckIcon,
    title: "Revisado e testado",
    text: "Todo código passa por revisão e testes automáticos antes de ir ao ar.",
  },
  {
    Icon: ZapIcon,
    title: "Publicado sem susto",
    text: "A publicação é automática: cada melhoria sai pelo mesmo caminho seguro.",
  },
  {
    Icon: BellIcon,
    title: "Monitorado o tempo todo",
    text: "Se algo falha ou fica lento, o alerta chega para mim na hora.",
  },
] as const;

export function Principles() {
  return (
    <ul
      aria-label="O que vem em todo projeto"
      className="mx-3 mt-8 grid gap-6 px-2 sm:px-5 lg:mt-10 lg:grid-cols-3 lg:gap-0 lg:px-0"
    >
      {principles.map(({ Icon, title, text }) => (
        <li key={title} data-about="part" className="flex gap-4 lg:px-9">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-muted text-accent">
            <Icon className="size-5" />
          </span>
          <div>
            <h3 className="text-lg leading-tight font-medium tracking-[-0.01em]">
              {title}
            </h3>
            <p className="mt-1.5 text-[0.9375rem] leading-snug text-pretty text-ink-muted">
              {text}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
