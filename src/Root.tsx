import { Ep25_EmptyNest, EP25_FPS, EP25_TOTAL_FRAMES } from "./Ep25_EmptyNest";
import { Composition } from "remotion";
import { Ep23_47SecondTrap, EP23_TOTAL_FRAMES, EP23_FPS } from "./Ep23_47SecondTrap";
import { ReelGhostingV24_60s } from "./ReelGhostingV24_60s";
import { ReelBreadcrumbingV22_60s } from "./ReelBreadcrumbingV22_60s";
import { ReelSabotageV2_60s } from "./ReelSabotageV2_60s";
import { ReelRumination60s } from "./ReelRumination60s";
import { ActorRigTest10s } from "./ActorTest10s";
import { MvpStageTest12s } from "./MvpStageTest12s";
import { ReelEp5_GhostingPart2_60s } from "./ReelEp5_GhostingPart2_60s";
import { ReelEp6_BreadcrumbingPart2_60s } from "./ReelEp6_BreadcrumbingPart2_60s";
import { ReelEp8_LoveBombing_60s } from "./ReelEp8_LoveBombing_60s";
import { ReelEp9_LoveBombingDef_60s } from "./ReelEp9_LoveBombingDef_60s";
import { ReelEp10_MindReadingLie_60s } from "./ReelEp10_MindReadingLie_60s";
import { ReelEp11_FixerSyndrome_60s } from "./ReelEp11_FixerSyndrome_60s";
import { ReelEp12_FaleHame_60s } from "./ReelEp12_FaleHame_60s";
import { ReelEp13_ProtestBehavior_60s } from "./ReelEp13_ProtestBehavior_60s";
import { ReelEp14_PeoplePleasing_60s } from "./ReelEp14_PeoplePleasing_60s";
import { ReelEp15_FortuneTelling_60s } from "./ReelEp15_FortuneTelling_60s";
import { StyleTestCompositions } from "./StyleTestCompositions";
import {
  PilotHmk3Ep14,
  PILOT_EP14_TOTAL_FRAMES,
  PILOT_EP14_FPS,
} from "./PilotHmk3Ep14";
import {
  PilotHmk3IntimacyAnxiety,
  PILOT_IA_TOTAL_FRAMES,
  PILOT_IA_FPS,
} from "./PilotHmk3IntimacyAnxiety";
import { LegacyIntimacyAnxiety } from "./LegacyIntimacyAnxiety";
import {
  TestPhaseB1DynamicEnum,
  TEST_B1_TOTAL_FRAMES,
  TEST_B1_FPS,
} from "./TestPhaseB1DynamicEnum";
import {
  Ep16_DomesticViolenceRiskBias,
  EP16_TOTAL_FRAMES,
  EP16_FPS,
} from "./Ep16_DomesticViolenceRiskBias";
import {
  Ep17_PermissionForViolence,
  EP17_TOTAL_FRAMES,
  EP17_FPS,
} from "./Ep17_PermissionForViolence";

const EP5_TOTAL_FRAMES = 1860;
const EP5_FPS = 30;
const EP6_TOTAL_FRAMES = 1810;
const EP6_FPS = 30;
const EP8_TOTAL_FRAMES = 1796;
const EP8_FPS = 30;
const EP9_TOTAL_FRAMES = 1785;
const EP9_FPS = 30;
const EP10_TOTAL_FRAMES = 1749;
const EP10_FPS = 30;
const EP11_TOTAL_FRAMES = 1691;
const EP11_FPS = 30;
const EP12_TOTAL_FRAMES = 1765;
const EP12_FPS = 30;
const EP13_TOTAL_FRAMES = 1723;
const EP13_FPS = 30;
const EP14_TOTAL_FRAMES = 1465;
const EP14_FPS = 30;
const EP15_TOTAL_FRAMES = 1724;
const EP15_FPS = 30;

import { ReelEp16DeyMahiRuminationRoot } from "./ReelEp16_DeyMahiRumination_60s";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="Reel-Ghosting-V24-60s" component={ReelGhostingV24_60s} durationInFrames={1650} fps={30} width={1080} height={1920} />
      <Composition id="Reel-Breadcrumbing-V22-60s" component={ReelBreadcrumbingV22_60s} durationInFrames={1650} fps={30} width={1080} height={1920} />
      <Composition id="Reel-Sabotage-V2-60s" component={ReelSabotageV2_60s} durationInFrames={1765} fps={30} width={1080} height={1920} />
      <Composition id="Reel-Rumination-60s" component={ReelRumination60s} durationInFrames={1649} fps={30} width={1080} height={1920} />
      <Composition id="Actor-Test-10s" component={ActorRigTest10s} durationInFrames={300} fps={30} width={1080} height={1920} />
      <Composition id="Mvp-Stage-Test-12s" component={MvpStageTest12s} durationInFrames={360} fps={30} width={1080} height={1920} />
      <Composition id="StyleTest-Compositions" component={StyleTestCompositions} durationInFrames={360} fps={30} width={1080} height={1920} />
      <Composition id="Reel-Ep5-GhostingPart2-60s" component={ReelEp5_GhostingPart2_60s} durationInFrames={EP5_TOTAL_FRAMES} fps={EP5_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep6-BreadcrumbingPart2-60s" component={ReelEp6_BreadcrumbingPart2_60s} durationInFrames={EP6_TOTAL_FRAMES} fps={EP6_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep8-LoveBombing-60s" component={ReelEp8_LoveBombing_60s} durationInFrames={EP8_TOTAL_FRAMES} fps={EP8_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep9-LoveBombingDef-60s" component={ReelEp9_LoveBombingDef_60s} durationInFrames={EP9_TOTAL_FRAMES} fps={EP9_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep10-MindReadingLie-60s" component={ReelEp10_MindReadingLie_60s} durationInFrames={EP10_TOTAL_FRAMES} fps={EP10_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep11-FixerSyndrome-60s" component={ReelEp11_FixerSyndrome_60s} durationInFrames={EP11_TOTAL_FRAMES} fps={EP11_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep12-FaleHame-60s" component={ReelEp12_FaleHame_60s} durationInFrames={EP12_TOTAL_FRAMES} fps={EP12_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep13-ProtestBehavior-60s" component={ReelEp13_ProtestBehavior_60s} durationInFrames={EP13_TOTAL_FRAMES} fps={EP13_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep14-PeoplePleasing-60s" component={ReelEp14_PeoplePleasing_60s} durationInFrames={EP14_TOTAL_FRAMES} fps={EP14_FPS} width={1080} height={1920} />
      <Composition id="Reel-Ep15-FortuneTelling-60s" component={ReelEp15_FortuneTelling_60s} durationInFrames={EP15_TOTAL_FRAMES} fps={EP15_FPS} width={1080} height={1920} />
      <Composition id="Pilot-Hmk3-Ep14" component={PilotHmk3Ep14} durationInFrames={PILOT_EP14_TOTAL_FRAMES} fps={PILOT_EP14_FPS} width={1080} height={1920} />
      <Composition id="Pilot-Hmk3-IntimacyAnxiety" component={PilotHmk3IntimacyAnxiety} durationInFrames={PILOT_IA_TOTAL_FRAMES} fps={PILOT_IA_FPS} width={1080} height={1920} />
      <Composition id="Legacy-IntimacyAnxiety" component={LegacyIntimacyAnxiety} durationInFrames={PILOT_IA_TOTAL_FRAMES} fps={PILOT_IA_FPS} width={1080} height={1920} />
      <Composition id="Test-Hmk3-DynamicEnum-Pulse" component={TestPhaseB1DynamicEnum} durationInFrames={TEST_B1_TOTAL_FRAMES} fps={TEST_B1_FPS} width={1080} height={1920} />
      <Composition id="Ep16-DomesticViolenceRiskBias" component={Ep16_DomesticViolenceRiskBias} durationInFrames={EP16_TOTAL_FRAMES} fps={EP16_FPS} width={1080} height={1920} />
      <Composition id="Ep17-PermissionForViolence" component={Ep17_PermissionForViolence} durationInFrames={EP17_TOTAL_FRAMES} fps={EP17_FPS} width={1080} height={1920} />
      <ReelEp16DeyMahiRuminationRoot />
      <Composition id="Ep20-PerfectionismTrap" component={Ep20_PerfectionismTrap} durationInFrames={EP20_TOTAL_FRAMES} fps={EP20_FPS} width={1080} height={1920} />
      <Composition id="Ep21-SaviorComplex" component={Ep21_SaviorComplex} durationInFrames={EP21_TOTAL_FRAMES} fps={EP21_FPS} width={1080} height={1920} />
      <Composition id="Ep22-SilentSuppression" component={Ep22_SilentSuppression} durationInFrames={EP22_TOTAL_FRAMES} fps={EP22_FPS} width={1080} height={1920} />
      <Composition id="Ep18-AzarMahiBurnout" component={Ep18_AzarMahiBurnout} durationInFrames={EP18_TOTAL_FRAMES} fps={EP18_FPS} width={1080} height={1920} />
          <Composition id="Ep23-47SecondTrap" component={Ep23_47SecondTrap} durationInFrames={EP23_TOTAL_FRAMES} fps={EP23_FPS} width={1080} height={1920} />
      <Composition id="Ep25-EmptyNest" component={Ep25_EmptyNest} durationInFrames={EP25_TOTAL_FRAMES} fps={EP25_FPS} width={1080} height={1920} />
    </>
  );
};
