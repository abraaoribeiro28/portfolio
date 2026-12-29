import { HeroBackdrop } from "./hero-backdrop";
import { HeroHeadline } from "./hero-headline";
import { HeroIntro } from "./hero-intro";
import { HeroMotion } from "./hero-motion";
import { HeroPortrait } from "./hero-portrait";
import { Highlights } from "./highlights";
import "./hero.css";

/**
 * Small screens stack the parts in reading order. From `lg` up they become
 * layers: the portrait overlaps the edge between the ember and white areas.
 * `--portrait-width` is shared so the intro text can start right beside it.
 */
export function Hero() {
  return (
    <HeroMotion
      labelledBy="hero-title"
      className="relative isolate overflow-hidden bg-ember lg:h-svh lg:max-h-[68rem] lg:min-h-[42rem] lg:[--portrait-width:min(57vw,calc((min(100svh,68rem)-5rem)*1.01))]"
    >
      <HeroBackdrop />
      <HeroHeadline />
      <div className="relative lg:static">
        <HeroPortrait />
        <Highlights />
      </div>
      <HeroIntro />
    </HeroMotion>
  );
}
