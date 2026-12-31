import type { ReactNode } from "react";
import { type Entry, KIND_COLOR } from "./entries";

type BubbleProps = { children: ReactNode };

export function Sent({ children }: BubbleProps) {
  return (
    <li data-case="bubble" className="ml-auto w-fit max-w-[88%] rounded-3xl rounded-br-md bg-accent px-4 py-2.5 text-white">
      <span className="sr-only">Você: </span>
      {children}
    </li>
  );
}

export function Reply({ children }: BubbleProps) {
  return (
    <li data-case="bubble" className="mr-auto w-fit max-w-[94%] rounded-3xl rounded-bl-md bg-surface px-4 py-3 text-ink ring-1 ring-ink/8">
      <span className="sr-only">Bot: </span>
      {children}
    </li>
  );
}

/** Conversation with the bot, drawn instead of photographed. */
export function Chat({ children, className = "" }: BubbleProps & { className?: string }) {
  return (
    <ol className={`flex flex-col gap-3 leading-snug ${className}`}>{children}</ol>
  );
}

export function EntryLines({ entries }: { entries: readonly Entry[] }) {
  return (
    <ul className="mt-1">
      {entries.map(({ name, kind, amount, category, card }) => (
        <li key={name} className="flex items-center gap-3 pt-2.5">
          <span
            aria-hidden="true"
            className="h-8 w-1.5 rounded-full"
            style={{ background: KIND_COLOR[kind] }}
          />
          <span className="flex-1">
            <span className="block font-medium">{name}</span>
            <span className="block text-sm text-ink-muted">
              {card ? `${category} · ${card}` : category}
            </span>
          </span>
          <span
            className="font-medium whitespace-nowrap tabular-nums"
            style={{ color: KIND_COLOR[kind] }}
          >
            {amount}
          </span>
        </li>
      ))}
    </ul>
  );
}
