import { Composition } from "remotion";
import { ReelRuminationRoot } from "./ReelRumination60s";
import { ReelSabotageV2Root } from "./ReelSabotageV2_60s";
import { ReelBreadcrumbingV22Root } from "./ReelBreadcrumbingV22_60s";
import {
  ReelGhostingV24_60s,
  EP4_FPS,
  EP4_TOTAL_FRAMES,
} from "./ReelGhostingV24_60s";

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
    </>
  );
};
