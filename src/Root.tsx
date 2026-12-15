import { ReelEp14_PeoplePleasing_60s, EP14_FPS, EP14_TOTAL_FRAMES } from "./ReelEp14_PeoplePleasing_60s";
import { ReelEp13_ProtestBehavior_60s, EP13_FPS, EP13_TOTAL_FRAMES } from "./ReelEp13_ProtestBehavior_60s";
import { ReelEp12_FaleHame_60s, EP12_FPS, EP12_TOTAL_FRAMES } from "./ReelEp12_FaleHame_60s";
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
import { TestPhase3ActingShowcase, PHASE3_SHOWCASE_FRAMES, PHASE3_SHOWCASE_FPS } from "./TestPhase3ActingShowcase";
import { TestPhase4CinematographyShowcase, PHASE4_SHOWCASE_FRAMES, PHASE4_SHOWCASE_FPS } from "./TestPhase4CinematographyShowcase";
import { PilotHmk3Ep14, PILOT_EP14_FPS, PILOT_EP14_TOTAL_FRAMES } from "./PilotHmk3Ep14";
import { ReelV34_Trial01, V34_FPS, V34_TOTAL_FRAMES } from "./ReelV34_Trial01";
import { StyleTestCompositions } from "./StyleTestCompositions";
import { HybridCompassRoot } from "./HybridCompassV2";
import { ActorTestRoot } from "./ActorTest10s";
import { MvpStageTestRoot } from "./MvpStageTest12s";
import { ReelRuminationRoot } from "./ReelRumination60s";
import { ReelSabotageV2Root } from "./ReelSabotageV2_60s";
import { ReelBreadcrumbingV22Root } from "./ReelBreadcrumbingV22_60s";

import { ReelEp15_FortuneTelling_60s, EP15_FPS, EP15_TOTAL_FRAMES } from "./ReelEp15_FortuneTelling_60s";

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
        id="Reel-Ep13-ProtestBehavior-60s"
        component={ReelEp13_ProtestBehavior_60s}
        durationInFrames={EP13_TOTAL_FRAMES}
        fps={EP13_FPS}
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
        id="Reel-Ep14-PeoplePleasing-60s"
        component={ReelEp14_PeoplePleasing_60s}
        durationInFrames={EP14_TOTAL_FRAMES}
        fps={EP14_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep15-FortuneTelling-60s"
        component={ReelEp15_FortuneTelling_60s}
        durationInFrames={EP15_TOTAL_FRAMES}
        fps={EP15_FPS}
        width={1080}
        height={1920}
      />
      <Composition id="Test-Phase3-Acting-Showcase" component={TestPhase3ActingShowcase} durationInFrames={PHASE3_SHOWCASE_FRAMES} fps={PHASE3_SHOWCASE_FPS} width={1080} height={1920} />
      <Composition id="Test-Phase4-Cinematography-Showcase" component={TestPhase4CinematographyShowcase} durationInFrames={PHASE4_SHOWCASE_FRAMES} fps={PHASE4_SHOWCASE_FPS} width={1080} height={1920} />
      <Composition id="Pilot-Hmk3-Ep14" component={PilotHmk3Ep14} durationInFrames={PILOT_EP14_TOTAL_FRAMES} fps={PILOT_EP14_FPS} width={1080} height={1920} />
      <Composition id="Reel-V34-Trial01" component={ReelV34_Trial01} durationInFrames={V34_TOTAL_FRAMES} fps={V34_FPS} width={1080} height={1920} />
    </>
  );
};
