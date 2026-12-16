import React from "react";
import { staticFile } from "remotion";

const HMK_FONT_CSS = `
@font-face {
  font-family: 'Vazirmatn';
  src: url('${staticFile("fonts/Vazirmatn-Regular.woff2")}') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'Vazirmatn';
  src: url('${staticFile("fonts/Vazirmatn-Bold.woff2")}') format('woff2');
  font-weight: 600 700;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'Vazirmatn';
  src: url('${staticFile("fonts/Vazirmatn-ExtraBold.woff2")}') format('woff2');
  font-weight: 800 900;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Regular.woff2")}') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-Bold.woff2")}') format('woff2');
  font-weight: 600 700;
  font-style: normal;
  font-display: block;
}
@font-face {
  font-family: 'VazirmatnLocal';
  src: url('${staticFile("fonts/Vazirmatn-ExtraBold.woff2")}') format('woff2');
  font-weight: 800 900;
  font-style: normal;
  font-display: block;
}
`;

export const HmkFonts: React.FC = () => (
  <style dangerouslySetInnerHTML={{ __html: HMK_FONT_CSS }} />
);
