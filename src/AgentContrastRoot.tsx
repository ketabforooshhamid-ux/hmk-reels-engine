import React from "react";
import { Composition } from "remotion";
import { AgentContrastTrial01, AGENT_CONTRAST_FPS, AGENT_CONTRAST_TOTAL_FRAMES } from "./AgentContrastTrial01";
export const AgentContrastRoot: React.FC = () => <Composition id="Agent-GPT6-Contrast-Trial-01" component={AgentContrastTrial01} durationInFrames={AGENT_CONTRAST_TOTAL_FRAMES} fps={AGENT_CONTRAST_FPS} width={1080} height={1920}/>;
