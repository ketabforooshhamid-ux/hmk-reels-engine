export type CameraAngle =
  | "closeup"
  | "wide"
  | "two_shot"
  | "top_down"
  | "side_split"
  | "over_shoulder";

export type ActingPose =
  | "hook_lean"
  | "surprised_wait"
  | "silent_turn"
  | "heavy_chest"
  | "glass_wall_reach"
  | "self_doubt_slump"
  | "questioning_pause"
  | "calm_boundary"
  | "warm_payoff";

export type VisualProp =
  | "none"
  | "fridge_tea"
  | "distance_ruler"
  | "glass_wall"
  | "heavy_weight"
  | "boundary_circle"
  | "clock_pulse";

export type ShotV4 = {
  id: string;
  startSec: number;
  endSec: number;
  camera: CameraAngle;
  heroPose: ActingPose;
  /** Optional second character pose for two-shot / top-down / split scenes */
  partnerPose?: ActingPose;
  /** Height of hero relative to the 1920px frame (enforced >= 45%, hook >= 65%) */
  heroHeightPct: number;
  prop: VisualProp;
  propLabel?: string;
  accent: "gold" | "coral" | "teal";
  /** 2-4 word crisp bottom caption displayed under the focal scene */
  subtitle: string;
};

export type EpisodeV4 = {
  id: string;
  keywordId: string;
  topic: string;
  fps: number;
  totalSec: number;
  audioFile?: string;
  hookText: string;
  ctaTitle: string;
  ctaHandle: string;
  shots: ShotV4[];
  caption: string;
  trialParams: {
    graduation_strategy: "MANUAL" | "SS_PERFORMANCE";
  };
};
