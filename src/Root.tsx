import React from "react";
import { ReelRuminationRoot } from "./ReelRumination60s";
import { ReelSabotageV2Root } from "./ReelSabotageV2_60s";
import { ReelBreadcrumbingV22Root } from "./ReelBreadcrumbingV22_60s";
import { ReelGhostingV23Root } from "./ReelGhostingV23_60s";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <ReelGhostingV23Root />
      <ReelBreadcrumbingV22Root />
      <ReelSabotageV2Root />
      <ReelRuminationRoot />
    </>
  );
};
