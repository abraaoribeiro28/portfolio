import type { ReactNode } from "react";

type ArtCardProps = {
  title: string;
  detail: string;
  children: ReactNode;
};

/** White sheet that rises from the bottom edge of the folder, which crops it. */
export function ArtCard({ title, detail, children }: ArtCardProps) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-t-panel bg-surface p-5 shadow-card lg:gap-6 lg:p-7">
      <p className="flex shrink-0 items-baseline justify-between gap-3 text-sm whitespace-nowrap lg:text-base">
        <span className="font-medium">{title}</span>
        <span className="text-ink-muted">{detail}</span>
      </p>
      {children}
    </div>
  );
}
