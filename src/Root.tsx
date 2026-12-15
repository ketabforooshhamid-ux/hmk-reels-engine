import React from "react";
import { Composition } from "remotion";
import { ReelV34_Trial01, V34_FPS, V34_TOTAL_FRAMES } from "./ReelV34_Trial01";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reel-V34-Trial01"
        component={ReelV34_Trial01}
        durationInFrames={V34_TOTAL_FRAMES}
        fps={V34_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
