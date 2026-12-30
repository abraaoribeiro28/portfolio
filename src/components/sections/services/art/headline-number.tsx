import { ArrowRightIcon } from "@/components/ui/icons";

type HeadlineNumberProps = {
  value: string;
  change: string;
  direction: "up" | "down";
};

/** The number a chart is about, with how much it changed. */
export function HeadlineNumber({ value, change, direction }: HeadlineNumberProps) {
  return (
    <p className="flex shrink-0 items-center gap-3">
      <span className="text-3xl leading-none font-medium tracking-[-0.04em] whitespace-nowrap lg:text-[clamp(2.5rem,6svh,3.75rem)]">
        {value}
      </span>
      <span className="flex items-center gap-1 rounded-full bg-good/20 px-2.5 py-1 text-xs font-medium lg:text-sm">
        <ArrowRightIcon
          strokeWidth={2.25}
          className={`size-3.5 ${direction === "up" ? "-rotate-45" : "rotate-45"}`}
        />
        {change}
      </span>
    </p>
  );
}
