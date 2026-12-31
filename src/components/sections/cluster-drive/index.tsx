import { BalanceStory } from "./balance-story";
import { Details } from "./details";
import { FilesStory } from "./files-story";
import { Hero } from "./hero";
import { Install } from "./install";
import { PoolStory } from "./pool-story";
import { TokenStory } from "./token-story";
import { UploadStory } from "./upload-story";
import "@/components/ui/case-study/case-study.css";

/**
 * Case study of Cluster Drive. The facts come from its source code, and the
 * accounts and files in the screenshots are made up.
 */
export function ClusterDrive() {
  return (
    <>
      <Hero />
      <PoolStory />
      <UploadStory />
      <BalanceStory />
      <TokenStory />
      <FilesStory />
      <Details />
      <Install />
    </>
  );
}
