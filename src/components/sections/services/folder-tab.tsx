import type { ComponentType, SVGProps } from "react";
import { PanelCurve } from "@/components/ui/panel-curve";

const curveClass = "absolute top-0 h-(--tab) w-(--curve) fill-(--folder)";

type FolderTabProps = {
  href: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  isFirst: boolean;
  isLast: boolean;
};

/** Each tab takes its own share of the width, so all stay visible when stacked. */
export function FolderTab({ href, label, Icon, isFirst, isLast }: FolderTabProps) {
  return (
    <div className="absolute top-0 left-[calc(var(--index)*100%/var(--count))] h-(--tab) w-[calc(100%/var(--count))]">
      {!isFirst && <PanelCurve className={`right-full ${curveClass}`} />}
      {!isLast && (
        <PanelCurve className={`left-full -scale-x-100 ${curveClass}`} />
      )}
      {/* Runs a little over the body, so no seam shows between them. */}
      <span
        className={`absolute inset-x-0 top-0 -bottom-1 bg-(--folder) ${isFirst ? "rounded-tl-panel" : ""} ${isLast ? "rounded-tr-panel" : ""}`}
      />
      <a
        href={href}
        className={`group relative flex h-full items-center justify-center gap-2.5 font-medium focus-visible:-outline-offset-4 lg:justify-start xl:gap-3 xl:text-lg ${isFirst ? "rounded-tl-panel lg:pl-9" : "lg:pl-3"} ${isLast ? "rounded-tr-panel" : ""}`}
      >
        <Icon className="size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5" />
        <span className="max-lg:sr-only">{label}</span>
      </a>
    </div>
  );
}
