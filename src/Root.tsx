import {
  LegoSolo01Reel,
  LegoStory01Reel,
  LegoStory02Reel,
  LegoTrialV1V23HybridReel,
  LEGO_REEL_FPS,
  LEGO_REEL_TOTAL_FRAMES,
} from "./lego/StorySoloReel";
import { Ep28_PriceTagTrap, EP28_PRICE_TAG_FPS, EP28_PRICE_TAG_TOTAL_FRAMES } from "./Ep28_PriceTagTrap";
import { Ep27_HyperIndependence, EP27_FPS, EP27_TOTAL_FRAMES } from "./Ep27_HyperIndependence";
import { Ep26_OverExplaining, EP26_FPS, EP26_TOTAL_FRAMES } from "./Ep26_OverExplaining";
import { ReelEp28_HyperIndependenceV2_60s, EP28_FPS, EP28_TOTAL_FRAMES } from "./ReelEp28_HyperIndependenceV2_60s";
import { ReelEp27_Stonewalling_60s, EP27_FPS as EP27_STONEWALL_FPS, EP27_TOTAL_FRAMES as EP27_STONEWALL_TOTAL_FRAMES } from "./ReelEp27_Stonewalling_60s";
import { ReelEp26_HyperIndependence_60s, EP26_FPS as EP26_HYPER_FPS, EP26_TOTAL_FRAMES as EP26_HYPER_TOTAL_FRAMES } from "./ReelEp26_HyperIndependence_60s";
import { Ep25_OverExplaining, EP25_FPS, EP25_TOTAL_FRAMES } from "./Ep25_OverExplaining";
import { Composition } from "remotion";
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
import {
  Ep19_FutureFakingDef,
  EP19_TOTAL_FRAMES,
  EP19_FPS,
} from "./Ep19_FutureFakingDef";
import {
  Ep21_FutureFakingSigns,
  EP21_TOTAL_FRAMES,
  EP21_FPS,
} from "./Ep21_FutureFakingSigns";
import {
  Ep22_FutureFakingAddiction,
  EP22_TOTAL_FRAMES,
  EP22_FPS,
} from "./Ep22_FutureFakingAddiction";
import {
  Ep23_FutureFakingExit,
  EP23_TOTAL_FRAMES,
  EP23_FPS,
} from "./Ep23_FutureFakingExit";
import {
  Ep24_BeforeBuyingHeater,
  EP24_TOTAL_FRAMES,
  EP24_FPS,
} from "./Ep24_BeforeBuyingHeater";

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
      <Composition id="Ep19-FutureFakingDef" component={Ep19_FutureFakingDef} durationInFrames={EP19_TOTAL_FRAMES} fps={EP19_FPS} width={1080} height={1920} />
      <Composition
        id="Ep21-FutureFakingSigns"
        component={Ep21_FutureFakingSigns}
        durationInFrames={EP21_TOTAL_FRAMES}
        fps={EP21_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep22-FutureFakingAddiction"
        component={Ep22_FutureFakingAddiction}
        durationInFrames={EP22_TOTAL_FRAMES}
        fps={EP22_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep25-OverExplaining"
        component={Ep25_OverExplaining}
        durationInFrames={EP25_TOTAL_FRAMES}
        fps={EP25_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep24-BeforeBuyingHeater"
        component={Ep24_BeforeBuyingHeater}
        durationInFrames={EP24_TOTAL_FRAMES}
        fps={EP24_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Ep23-FutureFakingExit"
        component={Ep23_FutureFakingExit}
        durationInFrames={EP23_TOTAL_FRAMES}
        fps={EP23_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep26-HyperIndependence-60s"
        component={ReelEp26_HyperIndependence_60s}
        durationInFrames={EP26_HYPER_TOTAL_FRAMES}
        fps={EP26_HYPER_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep27-Stonewalling-60s"
        component={ReelEp27_Stonewalling_60s}
        durationInFrames={EP27_STONEWALL_TOTAL_FRAMES}
        fps={EP27_STONEWALL_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="Reel-Ep28-HyperIndependenceV2-60s"
        component={ReelEp28_HyperIndependenceV2_60s}
        durationInFrames={EP28_TOTAL_FRAMES}
        fps={EP28_FPS}
        width={1080}
        height={1920}
      />
      <Composition id="Ep26-OverExplaining" component={Ep26_OverExplaining} durationInFrames={EP26_TOTAL_FRAMES} fps={EP26_FPS} width={1080} height={1920} />
      <Composition id="Ep27-HyperIndependence" component={Ep27_HyperIndependence} durationInFrames={EP27_TOTAL_FRAMES} fps={EP27_FPS} width={1080} height={1920} />
      <Composition id="Ep28-PriceTagTrap" component={Ep28_PriceTagTrap} durationInFrames={EP28_PRICE_TAG_TOTAL_FRAMES} fps={EP28_PRICE_TAG_FPS} width={1080} height={1920} />
      {/* Unified Active lego-3d Compositions (main) */}
      <Composition id="Lego-Story-01" component={LegoStory01Reel} durationInFrames={LEGO_REEL_TOTAL_FRAMES} fps={LEGO_REEL_FPS} width={1080} height={1920} />
      <Composition id="Lego-Solo-01" component={LegoSolo01Reel} durationInFrames={LEGO_REEL_TOTAL_FRAMES} fps={LEGO_REEL_FPS} width={1080} height={1920} />
      <Composition id="Lego-Story-02" component={LegoStory02Reel} durationInFrames={LEGO_REEL_TOTAL_FRAMES} fps={LEGO_REEL_FPS} width={1080} height={1920} />
      <Composition id="Lego-Trial-V1V23-Hybrid" component={LegoTrialV1V23HybridReel} durationInFrames={LEGO_REEL_TOTAL_FRAMES} fps={LEGO_REEL_FPS} width={1080} height={1920} />
    </>
  );
};
