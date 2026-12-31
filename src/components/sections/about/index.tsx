import { SectionMotion } from "@/components/ui/section-motion";
import { AboutIntro } from "./about-intro";
import { CareerStairs } from "./career-stairs";
import { Principles } from "./principles";
import "./about.css";

/**
 * On large screens the career is a staircase, and the intro fills the room its
 * lower steps leave free. Small screens stack the parts in reading order.
 */
export function About() {
  return (
    <SectionMotion
      id="sobre"
      labelledBy="about-title"
      reveal='[data-about="title"], [data-about="part"], [data-about="step"]'
      className="bg-surface pt-12 pb-14 lg:pt-20"
    >
      <div
        data-about="stairs"
        className="relative isolate mx-3 lg:grid lg:grid-cols-3 lg:grid-rows-[auto_minmax(5.5rem,auto)_auto] lg:overflow-clip lg:rounded-panel lg:rounded-tl-none"
      >
        <div
          aria-hidden="true"
          data-about="ember"
          className="absolute inset-0 -z-10 hidden bg-ember-climb lg:block"
        >
          <div
            data-depth="-20"
            className="absolute top-24 -right-32 size-72 rounded-full border-[3.75rem] border-white/8"
          />
        </div>
        <AboutIntro />
        <CareerStairs />
      </div>
      <Principles />
    </SectionMotion>
  );
}
