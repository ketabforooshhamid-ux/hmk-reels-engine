import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { V4PaletteConfig, V4ShotSize } from "../types";

interface V4BackgroundProps {
  shotSize: V4ShotSize;
  palette: V4PaletteConfig;
  localFrame: number;
}

/**
 * Background environment layer rendered BEHIND characters.
 * Uses soft warm editorial strokes and clean architectural planes that harmonize
 * with the matte-clay stop-motion figurines.
 */
export const V4Backgrounds: React.FC<V4BackgroundProps> = ({
  shotSize,
  palette,
  localFrame,
}) => {
  const frame = useCurrentFrame();
  const softInk = palette.espressoInk;

  if (shotSize === "WIDE_ASYMMETRIC") {
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="s1Wall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.goldenCream} />
            <stop offset="58%" stopColor={palette.warmHoney} />
            <stop offset="100%" stopColor={palette.sunlitOchre} />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#s1Wall)" />
        <rect x="0" y="1080" width="1080" height="840" fill={palette.amberShadow} opacity="0.22" />
        <line x1="0" y1="1080" x2="1080" y2="1080" stroke={softInk} strokeWidth="2.5" opacity="0.16" />

        <g transform="translate(52, 235)" opacity="0.88">
          <rect x="0" y="0" width="350" height="580" rx="14" fill={palette.goldenCream} stroke={softInk} strokeWidth="3" strokeOpacity="0.32" />
          <line x1="175" y1="0" x2="175" y2="580" stroke={softInk} strokeWidth="2.5" strokeOpacity="0.24" />
          <line x1="0" y1="270" x2="350" y2="270" stroke={softInk} strokeWidth="2.5" strokeOpacity="0.24" />
          <circle cx="88" cy="145" r="58" fill={palette.sunlitOchre} opacity="0.42" />
          <circle cx="252" cy="190" r="76" fill={palette.amberShadow} opacity="0.24" />
        </g>

        <g transform="translate(720, 440)" opacity="0.85">
          <rect x="0" y="64" width="270" height="16" rx="8" fill="#A06B3E" opacity="0.65" />
          <rect x="34" y="16" width="38" height="48" rx="10" fill={palette.terracotta} opacity="0.7" />
          <ellipse cx="53" cy="12" rx="14" ry="18" fill={palette.sageSlate} opacity="0.75" />
          <rect x="112" y="24" width="32" height="40" rx="8" fill={palette.goldenCream} opacity="0.85" />
        </g>

        <g transform="translate(315, 1020)" opacity="0.82">
          <rect x="-78" y="-175" width="156" height="54" rx="16" fill={palette.sageSlate} />
          <line x1="-60" y1="-121" x2="-54" y2="195" stroke="#364448" strokeWidth="9" strokeLinecap="round" />
          <line x1="60" y1="-121" x2="54" y2="195" stroke="#364448" strokeWidth="9" strokeLinecap="round" />
        </g>

        <g transform="translate(645, 1015)" opacity="0.82">
          <rect x="-78" y="-175" width="156" height="54" rx="16" fill={palette.sageSlate} />
          <line x1="-60" y1="-121" x2="-54" y2="195" stroke="#364448" strokeWidth="9" strokeLinecap="round" />
          <line x1="60" y1="-121" x2="54" y2="195" stroke="#364448" strokeWidth="9" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (shotSize === "OTS_SPLIT_DEPTH") {
    const coolShift = interpolate(localFrame, [0, 260], [0.18, 0.52], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="s2Split" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.sageSlate} stopOpacity={coolShift + 0.25} />
            <stop offset="48%" stopColor={palette.sunlitOchre} />
            <stop offset="100%" stopColor={palette.warmHoney} />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill={palette.warmHoney} />
        <rect width="1080" height="1920" fill="url(#s2Split)" />
        <rect x="430" y="0" width="10" height="1920" fill={softInk} opacity="0.08" />
        {[0, 1, 2].map((i) => {
          const r = 120 + i * 58 + ((localFrame * 1.4) % 45);
          return (
            <circle key={i} cx="300" cy="690" r={r} fill="none" stroke={softInk} strokeWidth="2" opacity={Math.max(0.04, 0.16 - i * 0.04)} strokeDasharray="10 14" />
          );
        })}
      </svg>
    );
  }

  if (shotSize === "ECU_COLLAGE") {
    const stripSlide = interpolate(localFrame, [0, 45], [30, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <rect width="1080" height="1920" fill={palette.sunlitOchre} />
        <g transform={`translate(${-stripSlide}, 0)`}>
          <polygon points="0,235 810,195 775,445 0,475" fill={palette.goldenCream} opacity="0.86" />
          <polygon points="360,1180 1080,1120 1080,1450 320,1490" fill={palette.sageSlate} opacity="0.28" />
          <polygon points="0,840 420,805 390,1010 0,1045" fill={palette.terracotta} opacity="0.24" />
        </g>
      </svg>
    );
  }

  if (shotSize === "NIGHT_PHONE_ROOM") {
    const curtainSway = Math.sin(frame * 0.03) * 5;
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <rect width="1080" height="1920" fill="#232933" />
        <rect x="0" y="1140" width="1080" height="780" fill="#1A1F28" />
        <line x1="0" y1="1140" x2="1080" y2="1140" stroke={softInk} strokeWidth="2.5" opacity="0.45" />
        <g transform="translate(65, 225)">
          <rect x="0" y="0" width="380" height="620" rx="12" fill="#2F3B4C" stroke="#141920" strokeWidth="3.5" />
          <polygon points="10,616 10,470 95,470 95,415 180,415 180,505 275,505 275,445 370,445 370,616" fill="#1C232E" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
            <rect key={idx} x="8" y={34 + idx * 70} width="364" height="12" rx="4" fill="#3B4859" opacity="0.7" />
          ))}
          <path d={`M 322 0 Q ${338 + curtainSway} 300, ${320 + curtainSway * 1.4} 620 L 380 620 L 380 0 Z`} fill="#2B3442" />
        </g>
        <g transform="translate(655, 315)">
          <rect x="0" y="0" width="215" height="270" rx="10" fill="#2B3340" stroke="#171C24" strokeWidth="3" />
          <rect x="22" y="24" width="171" height="222" rx="4" fill={palette.goldenCream} opacity="0.14" />
          <line x1="55" y1="185" x2="160" y2="92" stroke={palette.sunlitOchre} strokeWidth="3" opacity="0.42" />
        </g>
        <g transform="translate(785, 920)">
          <polygon points="-25,110 85,110 185,390 -125,390" fill={palette.warmHoney} opacity="0.14" />
          <polygon points="0,40 60,40 82,112 -22,112" fill={palette.goldenCream} opacity="0.92" />
          <rect x="24" y="112" width="12" height="86" rx="4" fill="#5D4A3A" />
          <rect x="4" y="196" width="52" height="12" rx="6" fill="#5D4A3A" />
          <rect x="-85" y="208" width="230" height="24" rx="8" fill="#4A3525" />
          <rect x="-70" y="232" width="200" height="185" rx="8" fill="#3B291C" />
        </g>
      </svg>
    );
  }

  if (shotSize === "COUCH_CONVERSATION") {
    const dustShift = Math.sin(frame * 0.04) * 8;
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <rect width="1080" height="1920" fill="#EBDAC2" />
        <polygon points="0,120 420,0 740,0 0,380" fill={palette.goldenCream} opacity="0.48" />
        <polygon points="0,460 880,0 1080,0 1080,90 0,680" fill={palette.goldenCream} opacity="0.28" />
        <rect x="0" y="1280" width="1080" height="640" fill="#D4BB98" />
        <line x1="0" y1="1280" x2="1080" y2="1280" stroke={softInk} strokeWidth="2.5" opacity="0.18" />
        <g transform="translate(360, 275)">
          <rect x="0" y="0" width="360" height="430" rx="14" fill={palette.goldenCream} stroke={softInk} strokeWidth="3" strokeOpacity="0.26" />
          <rect x="28" y="28" width="304" height="374" rx="6" fill="#F8F1E4" />
          <path d="M 180 350 L 180 130" stroke={palette.sageSlate} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 180 262 C 125 238, 110 185, 145 160 C 175 185, 180 230, 180 262 Z" fill={palette.sageSlate} opacity="0.72" />
          <path d="M 180 218 C 235 193, 250 140, 215 115 C 185 140, 180 185, 180 218 Z" fill={palette.terracotta} opacity="0.68" />
        </g>
        <g transform="translate(105, 965)">
          <rect x="0" y="0" width="870" height="235" rx="32" fill={palette.sageSlate} />
          <line x1="290" y1="22" x2="290" y2="215" stroke="#354347" strokeWidth="3" opacity="0.45" />
          <line x1="580" y1="22" x2="580" y2="215" stroke="#354347" strokeWidth="3" opacity="0.45" />
          <rect x="36" y="76" width="114" height="122" rx="22" fill={palette.terracotta} transform="rotate(-7, 93, 137)" />
          <rect x="720" y="78" width="114" height="122" rx="22" fill={palette.warmHoney} transform="rotate(6, 777, 139)" />
          <rect x="-18" y="205" width="906" height="98" rx="22" fill="#3B494E" />
          <rect x="12" y="303" width="846" height="26" rx="10" fill="#7D4C29" />
          <line x1="65" y1="329" x2="45" y2="412" stroke="#5A341A" strokeWidth="12" strokeLinecap="round" />
          <line x1="805" y1="329" x2="825" y2="412" stroke="#5A341A" strokeWidth="12" strokeLinecap="round" />
        </g>
        <line x1={220 + dustShift} y1="440" x2={310 + dustShift} y2="395" stroke={palette.goldenCream} strokeWidth="2.5" opacity="0.55" strokeDasharray="4 10" />
      </svg>
    );
  }

  if (shotSize === "CAR_INTERIOR_EVENING") {
    const passOffset = (frame * 5) % 1080;
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="duskSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#262E3D" />
            <stop offset="65%" stopColor="#4A4458" />
            <stop offset="100%" stopColor="#8E5F4C" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1100" fill="url(#duskSky)" />
        {[0, 1, 2].map((i) => {
          const lx = ((i * 420 - passOffset + 1620) % 1260) - 90;
          return (
            <g key={i} transform={`translate(${lx}, 340)`} opacity="0.55">
              <line x1="0" y1="0" x2="0" y2="480" stroke="#181D26" strokeWidth="7" />
              <line x1="0" y1="0" x2="36" y2="10" stroke="#181D26" strokeWidth="6" />
              <ellipse cx="36" cy="18" rx="14" ry="8" fill={palette.warmHoney} />
            </g>
          );
        })}
        <rect x="0" y="760" width="1080" height="220" fill="#1A202B" />
        <path d="M 0 0 L 1080 0 L 1080 310 C 860 245, 220 245, 0 310 Z" fill="#22262E" />
        <rect x="505" y="190" width="16" height="75" fill="#171A20" />
        <rect x="425" y="250" width="176" height="58" rx="16" fill="#2C323D" />
        <polygon points="0,280 95,280 140,1040 0,1040" fill="#1C2028" />
        <polygon points="985,280 1080,280 1080,1040 940,1040" fill="#1C2028" />
        <rect x="0" y="1020" width="1080" height="900" fill="#1B1E25" />
        <rect x="0" y="1010" width="1080" height="36" fill="#2A2F3A" />
        <rect x="175" y="790" width="165" height="230" rx="34" fill="#252A34" />
        <rect x="740" y="790" width="165" height="230" rx="34" fill="#252A34" />
      </svg>
    );
  }

  const leafSway = Math.sin(frame * 0.035) * 4.5;
  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="s4Glow" cx="52%" cy="40%" r="70%">
          <stop offset="0%" stopColor={palette.goldenCream} />
          <stop offset="55%" stopColor={palette.warmHoney} />
          <stop offset="100%" stopColor={palette.sunlitOchre} />
        </radialGradient>
      </defs>
      <rect width="1080" height="1920" fill="url(#s4Glow)" />
      <path d="M 160 1920 L 160 540 C 160 250, 920 250, 920 540 L 920 1920" fill="none" stroke={palette.amberShadow} strokeWidth="4" opacity="0.28" />
      <g transform={`translate(820, 290) rotate(${leafSway})`} opacity="0.14">
        <path d="M 0 0 C -80 60, -140 160, -110 260 C -40 200, 10 110, 0 0 Z" fill={softInk} />
        <path d="M 0 0 C 40 90, 20 210, -40 300 C 40 250, 95 140, 0 0 Z" fill={softInk} />
        <path d="M 0 0 C -130 20, -210 90, -220 180 C -140 150, -50 90, 0 0 Z" fill={softInk} />
      </g>
    </svg>
  );
};

export const V4ForegroundProps: React.FC<{
  shotSize: V4ShotSize;
  palette: V4PaletteConfig;
}> = ({ shotSize, palette }) => {
  const frame = useCurrentFrame();
  const steamShift = Math.sin(frame * 0.08) * 6;

  if (shotSize === "WIDE_ASYMMETRIC") {
    return (
      <g>
        <defs>
          <linearGradient id="cafeTableTop" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A66A3A" />
            <stop offset="100%" stopColor="#7C4A24" />
          </linearGradient>
        </defs>
        <rect
          x="120"
          y="1128"
          width="840"
          height="38"
          rx="14"
          fill="url(#cafeTableTop)"
          style={{ filter: "drop-shadow(0 14px 22px rgba(62,38,16,0.28))" }}
        />
        <rect x="140" y="1132" width="800" height="7" rx="3.5" fill="#F2CB99" opacity="0.34" />
        <rect x="165" y="1160" width="750" height="22" rx="6" fill="#6C3E1C" />
        <rect x="195" y="1166" width="24" height="235" rx="8" fill="#5D3518" />
        <rect x="860" y="1166" width="24" height="235" rx="8" fill="#5D3518" />
        <g transform="translate(495, 1086)">
          <rect x="-20" y="0" width="40" height="44" rx="12" fill={palette.goldenCream} />
          <path d="M 20 10 C 33 10, 33 32, 20 32" fill="none" stroke={palette.goldenCream} strokeWidth="6" strokeLinecap="round" />
          <path d={`M -4 -8 Q ${-14 + steamShift} -38, ${6 - steamShift} -68`} fill="none" stroke="#FFFDF4" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
        </g>
      </g>
    );
  }

  if (shotSize === "COUCH_CONVERSATION") {
    return (
      <g>
        <rect
          x="160"
          y="1202"
          width="760"
          height="34"
          rx="14"
          fill="#8E5831"
          style={{ filter: "drop-shadow(0 14px 20px rgba(52,32,16,0.26))" }}
        />
        <rect x="180" y="1206" width="720" height="6" rx="3" fill="#EAC190" opacity="0.3" />
        <rect x="235" y="1236" width="22" height="165" rx="7" fill="#6E4122" />
        <rect x="820" y="1236" width="22" height="165" rx="7" fill="#6E4122" />
        <rect x="480" y="1164" width="38" height="40" rx="12" fill={palette.terracotta} />
      </g>
    );
  }

  if (shotSize === "NIGHT_PHONE_ROOM") {
    return (
      <g>
        <path d="M -20 1205 Q 540 1162, 1100 1205 L 1100 1560 L -20 1560 Z" fill="#1D2430" opacity="0.94" />
      </g>
    );
  }

  return null;
};
