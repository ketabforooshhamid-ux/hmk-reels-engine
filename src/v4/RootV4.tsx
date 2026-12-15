import React from "react";
import { Composition } from "remotion";
import { HmkV4Ep01 } from "./episodes/ep01/HmkV4Ep01";
import { V4_EP01_FPS, V4_EP01_TOTAL_FRAMES } from "./episodes/ep01/config";
import { HmkV4Ep02 } from "./episodes/ep02/HmkV4Ep02";
import { V4_EP02_FPS, V4_EP02_TOTAL_FRAMES } from "./episodes/ep02/config";

export const RootV4: React.FC = () => {
  return (
    <>
      <Composition
        id="HmkV4-Ep01-Prototype"
        component={HmkV4Ep01}
        durationInFrames={V4_EP01_TOTAL_FRAMES}
        fps={V4_EP01_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="HmkV4-Ep02-Attachment"
        component={HmkV4Ep02}
        durationInFrames={V4_EP02_TOTAL_FRAMES}
        fps={V4_EP02_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
