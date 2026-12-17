import React from "react";
import { Composition } from "remotion";
import { AgentObsidianTrial01, AGENT_OBSIDIAN_TRIAL_01_FPS, AGENT_OBSIDIAN_TRIAL_01_TOTAL_FRAMES } from "./AgentObsidianTrial01";

export const AgentRoot: React.FC = () => (
  <Composition
    id="Agent-Obsidian-Trial-01"
    component={AgentObsidianTrial01}
    durationInFrames={AGENT_OBSIDIAN_TRIAL_01_TOTAL_FRAMES}
    fps={AGENT_OBSIDIAN_TRIAL_01_FPS}
    width={1080}
    height={1920}
  />
);
