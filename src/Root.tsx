import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { AICommercial } from "./Composition";
import { FPS, VIDEO_WIDTH, VIDEO_HEIGHT, TOTAL_FRAMES } from "./constants/config";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="AICommercial"
        component={AICommercial}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
