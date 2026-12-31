import { BalanceStory } from "./balance-story";
import { CaseHero } from "./case-hero";
import { Details } from "./details";
import { FilesStory } from "./files-story";
import { PoolStory } from "./pool-story";
import { RunIt } from "./run-it";
import { TokenStory } from "./token-story";
import { UploadStory } from "./upload-story";
import "./cluster-drive.css";

/**
 * Case study of Cluster Drive. The facts come from its source code, and the
 * accounts and files in the screenshots are made up.
 */
export function ClusterDrive() {
  return (
    <>
      <CaseHero />
      <PoolStory />
      <UploadStory />
      <BalanceStory />
      <TokenStory />
      <FilesStory />
      <Details />
      <RunIt />
    </>
  );
}
