import { ReelEp13_EffortIllusion_60s, EP13_ILLUSION_FPS, EP13_ILLUSION_TOTAL_FRAMES } from "./ReelEp13_EffortIllusion_60s";
import { ReelEp14_PeoplePleasing_60s, EP14_FPS, EP14_TOTAL_FRAMES } from "./ReelEp14_PeoplePleasing_60s";
import { ReelEp13_ProtestBehavior_60s, EP13_FPS, EP13_TOTAL_FRAMES } from "./ReelEp13_ProtestBehavior_60s";
import { ReelEp12_ReconditioningEffort_60s, EP12_RECONDITIONING_FPS, EP12_RECONDITIONING_TOTAL_FRAMES } from "./ReelEp12_ReconditioningEffort_60s";
import { ReelEp12_FaleHame_60s, EP12_FPS, EP12_TOTAL_FRAMES } from "./ReelEp12_FaleHame_60s";
import { ReelEp11_RuminationVsIndustriousness_60s, EP11_RUMINATION_FPS, EP11_RUMINATION_TOTAL_FRAMES } from "./ReelEp11_RuminationVsIndustriousness_60s";
import { ReelEp10_MartyrdomEffect_60s, EP10_MARTYRDOM_FPS, EP10_MARTYRDOM_TOTAL_FRAMES } from "./ReelEp10_MartyrdomEffect_60s";
import { ReelEp9_WindfallVsEarned_60s, EP9_WINDFALL_FPS, EP9_WINDFALL_TOTAL_FRAMES } from "./ReelEp9_WindfallVsEarned_60s";
import { ReelEp8_GoodVsDumbFriction_60s, EP8_FRICTION_FPS, EP8_FRICTION_TOTAL_FRAMES } from "./ReelEp8_GoodVsDumbFriction_60s";
import { ReelEp4_EffortParadox_60s, EP4_EFFORT_FPS, EP4_EFFORT_TOTAL_FRAMES } from "./ReelEp4_EffortParadox_60s";
import { ReelEp11_FixerSyndrome_60s, EP11_FPS, EP11_TOTAL_FRAMES } from "./ReelEp11_FixerSyndrome_60s";
import { ReelEp10_MindReadingLie_60s, EP10_FPS, EP10_TOTAL_FRAMES } from "./ReelEp10_MindReadingLie_60s";
import { ReelEp9_LoveBombingDef_60s, EP9_FPS, EP9_TOTAL_FRAMES } from "./ReelEp9_LoveBombingDef_60s";
import { ReelEp8_LoveBombing_60s, EP8_FPS, EP8_TOTAL_FRAMES } from "./ReelEp8_LoveBombing_60s";
import { ReelEp6_BreadcrumbingPart2_60s, EP6_FPS, EP6_TOTAL_FRAMES } from "./ReelEp6_BreadcrumbingPart2_60s";
import { TestV28DyadicStage } from "./TestV28DyadicStage";
import { ReelEp5_GhostingPart2_60s, EP5_FPS, EP5_TOTAL_FRAMES } from "./ReelEp5_GhostingPart2_60s";
import { Composition } from "remotion";
import { TestActorV23 } from "./TestActorV23";
import { TestV1V23Fusion } from "./TestV1V23Fusion";
import { TestActorActing12s } from "./TestActorActing12s";
import {
  ReelGhostingV24_60s,
  EP4_FPS,
  EP4_TOTAL_FRAMES,
} from "./ReelGhostingV24_60s";
import React from "react";
import { StyleTestCompositions } from "./StyleTestCompositions";
import { HybridCompassRoot } from "./HybridCompassV2";
import { ActorTestRoot } from "./ActorTest10s";
import { MvpStageTestRoot } from "./MvpStageTest12s";
import { ReelRuminationRoot } from "./ReelRumination60s";
import { ReelSabotageV2Root } from "./ReelSabotageV2_60s";
import { ReelBreadcrumbingV22Root } from "./ReelBreadcrumbingV22_60s";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel-Ghosting-V24-60s"
        component={ReelGhostingV24_60s}
        durationInFrames={EP4_TOTAL_FRAMES}
        fps={EP4_FPS}
        width={1080}
        height={1920}
      />
      <ReelBreadcrumbingV22Root />
      <ReelSabotageV2Root />
      <ReelRuminationRoot />
      <MvpStageTestRoot />
      <ActorTestRoot />
      <HybridCompassRoot />
      <StyleTestCompositions />
      <Composition id="Test-Actor-V23" component={TestActorV23} durationInFrames={90} fps={30} width={1080} height={1920} />
      <Composition id="Test-V1V23-Fusion" component={TestV1V23Fusion} durationInFrames={120} fps={30} width={1080} height={1920} />
      <Composition id="Test-Actor-Acting-12s" component={TestActorActing12s} durationInFrames={360} fps={30} width={1080} height={1920} />
      <Composition
        id="Reel-Ep5-GhostingPart2-60s"
        component={ReelEp5_GhostingPart2_60s}
        durationInFrames={EP5_TOTAL_FRAMES}
        fps={EP5_FPS}
        width={1080}
        height={1920}
      />
      <Composition id="Test-V28-DyadicStage" component={TestV28DyadicStage} durationInFrames={180} fps={30} width={1080} height={1920} />
      <Composition
        id="Reel-Ep6-BreadcrumbingPart2-60s"
        component={ReelEp6_BreadcrumbingPart2_60s}
        durationInFrames={EP6_FPS ? EP6_TOTAL_FRAMES : 1740}
        fps={EP6_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep8-LoveBombing-60s"
        component={ReelEp8_LoveBombing_60s}
        durationInFrames={EP8_TOTAL_FRAMES}
        fps={EP8_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep9-LoveBombingDef-60s"
        component={ReelEp9_LoveBombingDef_60s}
        durationInFrames={EP9_TOTAL_FRAMES}
        fps={EP9_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep10-MindReadingLie-60s"
        component={ReelEp10_MindReadingLie_60s}
        durationInFrames={EP10_TOTAL_FRAMES}
        fps={EP10_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep11-FixerSyndrome-60s"
        component={ReelEp11_FixerSyndrome_60s}
        durationInFrames={EP11_TOTAL_FRAMES}
        fps={EP11_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep4-EffortParadox-60s"
        component={ReelEp4_EffortParadox_60s}
        durationInFrames={EP4_EFFORT_TOTAL_FRAMES}
        fps={EP4_EFFORT_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep8-GoodVsDumbFriction-60s"
        component={ReelEp8_GoodVsDumbFriction_60s}
        durationInFrames={EP8_FRICTION_TOTAL_FRAMES}
        fps={EP8_FRICTION_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep9-WindfallVsEarned-60s"
        component={ReelEp9_WindfallVsEarned_60s}
        durationInFrames={EP9_WINDFALL_TOTAL_FRAMES}
        fps={EP9_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep10-MartyrdomEffect-60s"
        component={ReelEp10_MartyrdomEffect_60s}
        durationInFrames={EP10_MARTYRDOM_TOTAL_FRAMES}
        fps={EP10_MARTYRDOM_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep11-RuminationIndustriousness-60s"
        component={ReelEp11_RuminationVsIndustriousness_60s}
        durationInFrames={EP11_RUMINATION_TOTAL_FRAMES}
        fps={EP11_RUMINATION_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep12-FaleHame-60s"
        component={ReelEp12_FaleHame_60s}
        durationInFrames={EP12_TOTAL_FRAMES}
        fps={EP12_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep12-ReconditioningEffort-60s"
        compositionent={ReelEp12_ReconditioningEffort_60s}
        durationInFrames={EP12_RECONDITIONING_TOTAL_FRAMES}
        fps={EP12_RECONDITIONING_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep13-ProtestBehavior-60s"
        component={ReelEp13_ProtestBehavior_60s}
        durationInFrames={EP13_TOTAL_FRAMES}
        fps={EP13_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep14-PeoplePleasing-60s"
        component={ReelEp14_PeoplePleasing_60s}
        durationInFrames={EP14_TOTAL_FRAMES}
        fps={EP14_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep13-EffortIllusion-60s"
        component={ReelEp13_EffortIllusion_60s}
        durationInFrames={EP13_ILLUSION_TOTAL_FRAMES}
        fps={EP13_ILLUSION_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
