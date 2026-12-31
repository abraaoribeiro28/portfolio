export type Note = { title: string; text: string };

type NotesProps = {
  notes: readonly Note[];
  className?: string;
  /** Color of the rule above each note and of its text. */
  tone?: "light" | "onPanel";
};

/** Short findings side by side: a problem that came up, or how it was solved. */
export function Notes({ notes, className = "", tone = "light" }: NotesProps) {
  const onPanel = tone === "onPanel";

  return (
    <ul className={`grid gap-x-8 gap-y-6 ${className}`}>
      {notes.map(({ title, text }) => (
        <li
          key={title}
          data-case="part"
          className={`border-t pt-4 ${onPanel ? "border-white/40" : "border-line"}`}
        >
          <h3 className="text-lg leading-tight font-medium tracking-[-0.01em] lg:text-xl">
            {title}
          </h3>
          <p
            className={`mt-2 leading-snug text-pretty ${onPanel ? "text-white" : "text-ink-muted"}`}
          >
            {text}
          </p>
        </li>
      ))}
    </ul>
  );
}
