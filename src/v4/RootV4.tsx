import React from "react";
import { Composition } from "remotion";
import { HmkV4Ep01 } from "./episodes/ep01/HmkV4Ep01";
import { V4_EP01_FPS, V4_EP01_TOTAL_FRAMES } from "./episodes/ep01/config";
import { HmkV4Ep02 } from "./episodes/ep02/HmkV4Ep02";
import { V4_EP02_FPS, V4_EP02_TOTAL_FRAMES } from "./episodes/ep02/config";
import { HmkV4Ep03 } from "./episodes/ep03/HmkV4Ep03";
import { V4_EP03_FPS, V4_EP03_TOTAL_FRAMES } from "./episodes/ep03/config";
import { HmkV4Ep04 } from "./episodes/ep04/HmkV4Ep04";
import { V4_EP04_FPS, V4_EP04_TOTAL_FRAMES } from "./episodes/ep04/config";
import { HmkV4Ep05 } from "./episodes/ep05/HmkV4Ep05";
import { V4_EP05_FPS, V4_EP05_TOTAL_FRAMES } from "./episodes/ep05/config";
import { HmkV4Ep06 } from "./episodes/ep06/HmkV4Ep06";
import { V4_EP06_FPS, V4_EP06_TOTAL_FRAMES } from "./episodes/ep06/config";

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
      <Composition
        id="HmkV4-Ep03-SaviorComplex"
        component={HmkV4Ep03}
        durationInFrames={V4_EP03_TOTAL_FRAMES}
        fps={V4_EP03_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="HmkV4-Ep04-Entitlement"
        component={HmkV4Ep04}
        durationInFrames={V4_EP04_TOTAL_FRAMES}
        fps={V4_EP04_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="HmkV4-Ep05-DampeningJoyPart1"
        component={HmkV4Ep05}
        durationInFrames={V4_EP05_TOTAL_FRAMES}
        fps={V4_EP05_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="HmkV4-Ep06-DampeningJoyPart2"
        component={HmkV4Ep06}
        durationInFrames={V4_EP06_TOTAL_FRAMES}
        fps={V4_EP06_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
