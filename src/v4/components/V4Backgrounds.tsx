import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { V4PaletteConfig, V4ShotSize } from "../types";

interface V4BackgroundProps {
  shotSize: V4ShotSize;
  palette: V4PaletteConfig;
  localFrame: number;
}

export const V4Backgrounds: React.FC<V4BackgroundProps> = ({
  shotSize,
  palette,
  localFrame,
}) => {
  const frame = useCurrentFrame();
  const ink = palette.espressoInk;

  if (shotSize === "WIDE_ASYMMETRIC") {
    // Scene 1: Sunlit Café Window (Asymmetric: Window + Empty Chair left, Table + Mina right)
    const steamShift = Math.sin(frame * 0.08) * 6;
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="s1Wall" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.goldenCream} />
            <stop offset="55%" stopColor={palette.warmHoney} />
            <stop offset="100%" stopColor={palette.sunlitOchre} />
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="url(#s1Wall)" />

        {/* Architectural Wainscoting */}
        <rect x="0" y="1060" width="1080" height="860" fill={palette.amberShadow} opacity="0.22" />
        <line x1="0" y1="1060" x2="1080" y2="1060" stroke={ink} strokeWidth="2.5" opacity="0.25" />

        {/* Left Sunlit Window Frame */}
        <g transform="translate(55, 190)">
          <rect x="0" y="0" width="380" height="620" rx="8" fill={palette.goldenCream} stroke={ink} strokeWidth="4" />
          <line x1="190" y1="0" x2="190" y2="620" stroke={ink} strokeWidth="3.5" />
          <line x1="0" y1="290" x2="380" y2="290" stroke={ink} strokeWidth="3.5" />
          {/* Distant warm foliage outside */}
          <circle cx="95" cy="145" r="64" fill={palette.sunlitOchre} opacity="0.45" />
          <circle cx="270" cy="190" r="82" fill={palette.amberShadow} opacity="0.28" />
        </g>

        {/* Empty Chair on Left Third (clear of tabletop) */}
        <g transform="translate(210, 995)" opacity="0.88">
          <path d="M -55 -165 L -45 60 M 55 -165 L 45 60" stroke={ink} strokeWidth="7" strokeLinecap="round" />
          <rect x="-58" y="-170" width="116" height="44" rx="8" fill={palette.sageSlate} stroke={ink} strokeWidth="3" />
          <rect x="-66" y="40" width="132" height="22" rx="6" fill={palette.sageSlate} stroke={ink} strokeWidth="3" />
          <line x1="-50" y1="62" x2="-58" y2="215" stroke={ink} strokeWidth="6" strokeLinecap="round" />
          <line x1="50" y1="62" x2="58" y2="215" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        </g>

        {/* Mina's Chair Back (anchors seated pose on right) */}
        <g transform="translate(725, 1005)" opacity="0.9">
          <rect x="-66" y="-155" width="132" height="46" rx="8" fill={palette.sageSlate} stroke={ink} strokeWidth="3" />
          <line x1="-52" y1="-109" x2="-46" y2="210" stroke={ink} strokeWidth="7" strokeLinecap="round" />
          <line x1="52" y1="-109" x2="46" y2="210" stroke={ink} strokeWidth="7" strokeLinecap="round" />
        </g>

        {/* Wooden Café Table Spanning Right-Center (two side legs so Mina isn't impaled on a center pole) */}
        <rect x="315" y="1098" width="720" height="28" rx="8" fill="#8C5327" stroke={ink} strokeWidth="3.5" />
        <rect x="405" y="1126" width="22" height="260" fill="#6F3F1B" stroke={ink} strokeWidth="3" />
        <rect x="920" y="1126" width="22" height="260" fill="#6F3F1B" stroke={ink} strokeWidth="3" />

        {/* Subtle Rising Steam from Mina's Mug */}
        <path
          d={`M 685 1020 Q ${670 + steamShift} 970, ${695 - steamShift} 920`}
          fill="none"
          stroke={palette.goldenCream}
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    );
  }

  if (shotSize === "OTS_SPLIT_DEPTH") {
    // Scene 2: Over-the-Shoulder Split Depth (warm yellow narrowing into cool slate shadow)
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

        {/* Asymmetric Vertical Architectural Divider */}
        <rect x="430" y="0" width="10" height="1920" fill={ink} opacity="0.12" />

        {/* Delicate Hand-Drawn Ink Ripple Lines near Dialogue Beat */}
        {[0, 1, 2].map((i) => {
          const r = 120 + i * 58 + ((localFrame * 1.4) % 45);
          return (
            <circle
              key={i}
              cx="300"
              cy="690"
              r={r}
              fill="none"
              stroke={ink}
              strokeWidth="2"
              opacity={Math.max(0.04, 0.22 - i * 0.06)}
              strokeDasharray="10 14"
            />
          );
        })}
      </svg>
    );
  }

  if (shotSize === "ECU_COLLAGE") {
    // Scene 3: Selective Tactile Paper-Collage ECU Backdrop (Internal Split)
    const stripSlide = interpolate(localFrame, [0, 45], [30, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <rect width="1080" height="1920" fill={palette.sunlitOchre} />

        {/* Layered Torn-Paper Collage Strips (Asymmetric) */}
        <g transform={`translate(${-stripSlide}, 0)`}>
          <polygon
            points="0,235 810,195 775,445 0,475"
            fill={palette.goldenCream}
            stroke={ink}
            strokeWidth="2"
            opacity="0.86"
          />
          <polygon
            points="360,1180 1080,1120 1080,1450 320,1490"
            fill={palette.sageSlate}
            opacity="0.28"
          />
          <polygon
            points="0,840 420,805 390,1010 0,1045"
            fill={palette.terracotta}
            opacity="0.26"
          />
        </g>

        {/* Subtle Graphic Crosshair / Focus Lines around Asymmetric ECU */}
        <line x1="410" y1="260" x2="410" y2="1240" stroke={ink} strokeWidth="1.5" opacity="0.14" strokeDasharray="6 10" />
        <line x1="120" y1="680" x2="940" y2="680" stroke={ink} strokeWidth="1.5" opacity="0.14" strokeDasharray="6 10" />
      </svg>
    );
  }

  // Scene 4: LOW_ANGLE_EXPANSION (Open Golden-Hour Architectural Warmth + Swaying Botanical Shadow)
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

      {/* Warm Archway Frame */}
      <path
        d="M 180 1920 L 180 540 C 180 260, 900 260, 900 540 L 900 1920"
        fill="none"
        stroke={palette.amberShadow}
        strokeWidth="4"
        opacity="0.32"
      />

      {/* Swaying Botanical Leaf Shadow on Upper Right Wall */}
      <g transform={`translate(820, 290) rotate(${leafSway})`} opacity="0.16">
        <path d="M 0 0 C -80 60, -140 160, -110 260 C -40 200, 10 110, 0 0 Z" fill={ink} />
        <path d="M 0 0 C 40 90, 20 210, -40 300 C 40 250, 95 140, 0 0 Z" fill={ink} />
        <path d="M 0 0 C -130 20, -210 90, -220 180 C -140 150, -50 90, 0 0 Z" fill={ink} />
      </g>
    </svg>
  );
};
