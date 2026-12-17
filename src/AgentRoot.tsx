import React from "react";
import { Composition } from "remotion";
import { AgentObsidianTrial01, AGENT_OBSIDIAN_TRIAL_01_FPS, AGENT_OBSIDIAN_TRIAL_01_TOTAL_FRAMES } from "./AgentObsidianTrial01";
import { AgentObsidianTrial02, AGENT_OBSIDIAN_TRIAL_02_FPS, AGENT_OBSIDIAN_TRIAL_02_TOTAL_FRAMES } from "./AgentObsidianTrial02";

export const AgentRoot: React.FC = () => (
  <>
    <Composition id="Agent-Obsidian-Trial-01" component={AgentObsidianTrial01} durationInFrames={AGENT_OBSIDIAN_TRIAL_01_TOTAL_FRAMES} fps={AGENT_OBSIDIAN_TRIAL_01_FPS} width={1080} height={1920} />
    <Composition id="Agent-Obsidian-Trial-02" component={AgentObsidianTrial02} durationInFrames={AGENT_OBSIDIAN_TRIAL_02_TOTAL_FRAMES} fps={AGENT_OBSIDIAN_TRIAL_02_FPS} width={1080} height={1920} />
  </>
);
