import React from "react";
import { ReelRuminationRoot } from "./ReelRumination60s";
import { ReelSabotageV2Root } from "./ReelSabotageV2_60s";
import { ReelBreadcrumbingV22Root } from "./ReelBreadcrumbingV22_60s";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <ReelBreadcrumbingV22Root />
      <ReelSabotageV2Root />
      <ReelRuminationRoot />
    </>
  );
};
