import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

type CaseHeadingProps = {
  id: string;
  badge: string;
  title: ReactNode;
  children: ReactNode;
  /** On a colored panel the badge and the text turn white. */
  onPanel?: boolean;
};

export function CaseHeading({ id, badge, title, children, onPanel }: CaseHeadingProps) {
  return (
    <header>
      <div data-case="part">
        <Badge tone={onPanel ? "onAccent" : "light"}>{badge}</Badge>
      </div>
      <h2
        id={id}
        className="mt-4 text-[clamp(2rem,9vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.035em] text-balance lg:text-[clamp(2.25rem,4.2vw,3.75rem)]"
      >
        {/* Masks the title while it slides up, descenders included. */}
        <span className="-mb-[0.16em] block overflow-clip pb-[0.16em]">
          <span data-case="title" className="block">
            {title}
          </span>
        </span>
      </h2>
      <p
        data-case="part"
        className={`mt-4 max-w-2xl text-pretty lg:text-xl lg:leading-normal ${onPanel ? "text-white" : "text-ink-muted"}`}
      >
        {children}
      </p>
    </header>
  );
}
