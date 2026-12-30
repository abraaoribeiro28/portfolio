import { PanelCurve } from "@/components/ui/panel-curve";

/**
 * White area behind the intro, on large screens only. Its top edge is stepped:
 * low above the portrait, then an S-curve rises to a tab that holds the main
 * navigation. `--tab` follows the navigation width set in `SiteHeader`.
 */
export function HeroPanel() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-y-3 right-3 -z-10 hidden w-[48%] [--curve:4.5rem] [--step:4.25rem] [--tab:23.25rem] lg:block xl:[--curve:6rem] xl:[--tab:26.25rem]"
    >
      <div className="absolute inset-x-0 top-(--step) bottom-0 rounded-panel rounded-tr-none bg-surface" />
      <div className="absolute top-0 right-0 h-[calc(var(--step)+1rem)] w-(--tab) rounded-tr-panel bg-surface" />
      <PanelCurve className="absolute top-0 right-(--tab) h-(--step) w-(--curve) fill-surface" />
    </div>
  );
}
