import { Details } from "./details";
import { FlowStory } from "./flow-story";
import { Hero } from "./hero";
import { Install } from "./install";
import { MeasureStory } from "./measure-story";
import { MemoryStory } from "./memory-story";
import { MistakesStory } from "./mistakes-story";
import { PanelStory } from "./panel-story";
import { PhraseStory } from "./phrase-story";
import "@/components/ui/case-study/case-study.css";

/**
 * Case study of BalanceMe. The facts come from its source code. The bot replies
 * were produced by that code, with made-up entries and a stand-in for the model.
 */
export function BalanceMe() {
  return (
    <>
      <Hero />
      <PhraseStory />
      <FlowStory />
      <MistakesStory />
      <MemoryStory />
      <MeasureStory />
      <PanelStory />
      <Details />
      <Install />
    </>
  );
}
