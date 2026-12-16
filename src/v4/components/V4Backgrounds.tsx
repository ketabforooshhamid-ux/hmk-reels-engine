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

  if (shotSize === "NIGHT_PHONE_ROOM") {
    // Scene 5 (Phase 2): Quiet Late-Night Bedroom / Study with Warm Bedside Lamp & Moonlight Blinds
    const curtainSway = Math.sin(frame * 0.03) * 5;
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Restrained Night Slate Wall */}
        <rect width="1080" height="1920" fill="#232933" />
        {/* Lower Wainscoting */}
        <rect x="0" y="1140" width="1080" height="780" fill="#1A1F28" />
        <line x1="0" y1="1140" x2="1080" y2="1140" stroke={ink} strokeWidth="3" opacity="0.6" />

        {/* Left Night Window with Venetian Blinds & Distant City Silhouettes */}
        <g transform="translate(70, 210)">
          <rect x="0" y="0" width="390" height="640" rx="6" fill="#2F3B4C" stroke={ink} strokeWidth="4" />
          {/* Distant Rooftops */}
          <polygon points="10,636 10,490 95,490 95,430 180,430 180,520 275,520 275,460 380,460 380,636" fill="#1C232E" />
          {/* Horizontal Blind Slats */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => (
            <rect
              key={idx}
              x="8"
              y={36 + idx * 72}
              width="374"
              height="14"
              fill="#3B4859"
              opacity="0.72"
            />
          ))}
          {/* Subtle Swaying Curtain Edge */}
          <path
            d={`M 330 0 Q ${345 + curtainSway} 310, ${326 + curtainSway * 1.4} 640 L 390 640 L 390 0 Z`}
            fill="#2B3442"
            stroke={ink}
            strokeWidth="2.5"
          />
        </g>

        {/* Framed Wall Print on Right-Center */}
        <g transform="translate(650, 310)">
          <rect x="0" y="0" width="220" height="280" rx="4" fill="#2B3340" stroke={ink} strokeWidth="3.5" />
          <rect x="22" y="24" width="176" height="232" fill={palette.goldenCream} opacity="0.16" />
          <line x1="55" y1="190" x2="165" y2="95" stroke={palette.sunlitOchre} strokeWidth="3" opacity="0.45" />
        </g>

        {/* Bedside Nightstand & Architectural Lamp (flat editorial light cone, no bloom) */}
        <g transform="translate(770, 930)">
          {/* Lamp Light Cone */}
          <polygon points="-25,110 85,110 175,380 -115,380" fill={palette.warmHoney} opacity="0.14" />
          {/* Lamp Shade & Base */}
          <polygon points="0,40 60,40 82,112 -22,112" fill={palette.goldenCream} stroke={ink} strokeWidth="3" />
          <rect x="24" y="112" width="12" height="86" fill="#5D4A3A" stroke={ink} strokeWidth="2.5" />
          <rect x="4" y="196" width="52" height="12" rx="4" fill="#5D4A3A" stroke={ink} strokeWidth="2.5" />
          {/* Nightstand Table */}
          <rect x="-85" y="208" width="230" height="24" rx="5" fill="#4A3525" stroke={ink} strokeWidth="3" />
          <rect x="-70" y="232" width="200" height="185" fill="#3B291C" stroke={ink} strokeWidth="3" />
          <line x1="-50" y1="320" x2="110" y2="320" stroke={ink} strokeWidth="2.5" />
        </g>
      </svg>
    );
  }

  if (shotSize === "COUCH_CONVERSATION") {
    // Scene 6 (Phase 2): Warm Editorial Living Room Sofa & Afternoon Window Slats
    const dustShift = Math.sin(frame * 0.04) * 8;
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Warm Sandstone Wall */}
        <rect width="1080" height="1920" fill="#E9D8BE" />
        {/* Diagonal Afternoon Window Light Bands (clean geometric shapes) */}
        <polygon points="0,120 420,0 740,0 0,380" fill={palette.goldenCream} opacity="0.45" />
        <polygon points="0,460 880,0 1080,0 1080,90 0,680" fill={palette.goldenCream} opacity="0.28" />

        {/* Baseboard */}
        <rect x="0" y="1280" width="1080" height="640" fill="#D5BC98" />
        <line x1="0" y1="1280" x2="1080" y2="1280" stroke={ink} strokeWidth="2.5" opacity="0.3" />

        {/* Framed Botanical Gallery Frame */}
        <g transform="translate(360, 260)">
          <rect x="0" y="0" width="360" height="440" rx="6" fill={palette.goldenCream} stroke={ink} strokeWidth="4" />
          <rect x="28" y="28" width="304" height="384" fill="#F6EFE2" stroke={ink} strokeWidth="2" opacity="0.85" />
          <path d="M 180 355 L 180 130" stroke={palette.sageSlate} strokeWidth="4" strokeLinecap="round" />
          <path d="M 180 265 C 125 240, 110 185, 145 160 C 175 185, 180 230, 180 265 Z" fill={palette.sageSlate} opacity="0.7" />
          <path d="M 180 220 C 235 195, 250 140, 215 115 C 185 140, 180 185, 180 220 Z" fill={palette.terracotta} opacity="0.65" />
        </g>

        {/* Mid-Century Slate Sofa Spanning Lower-Middle Third */}
        <g transform="translate(120, 960)">
          {/* Sofa Backrest */}
          <rect x="0" y="0" width="840" height="220" rx="22" fill={palette.sageSlate} stroke={ink} strokeWidth="4" />
          <line x1="280" y1="18" x2="280" y2="205" stroke={ink} strokeWidth="2.5" opacity="0.35" />
          <line x1="560" y1="18" x2="560" y2="205" stroke={ink} strokeWidth="2.5" opacity="0.35" />
          {/* Throw Pillows */}
          <rect x="42" y="70" width="110" height="120" rx="16" fill={palette.terracotta} stroke={ink} strokeWidth="3" transform="rotate(-7, 97, 130)" />
          <rect x="688" y="72" width="110" height="120" rx="16" fill={palette.warmHoney} stroke={ink} strokeWidth="3" transform="rotate(6, 743, 132)" />
          {/* Seat Cushion & Wooden Base */}
          <rect x="-16" y="195" width="872" height="92" rx="16" fill="#3B494E" stroke={ink} strokeWidth="4" />
          <rect x="10" y="287" width="820" height="24" rx="6" fill="#7D4C29" stroke={ink} strokeWidth="3" />
          <line x1="65" y1="311" x2="45" y2="395" stroke={ink} strokeWidth="10" strokeLinecap="round" />
          <line x1="775" y1="311" x2="795" y2="395" stroke={ink} strokeWidth="10" strokeLinecap="round" />
        </g>

        {/* Subtle Sunbeam Dust Accent Line */}
        <line
          x1={220 + dustShift}
          y1="440"
          x2={310 + dustShift}
          y2="395"
          stroke={palette.goldenCream}
          strokeWidth="2.5"
          opacity="0.55"
          strokeDasharray="4 10"
        />
      </svg>
    );
  }

  if (shotSize === "CAR_INTERIOR_EVENING") {
    // Scene 7 (Phase 2): Dusk Car Interior with Calm Passing Streetlights Outside
    const passOffset = (frame * 5) % 1080;
    return (
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {/* Dusk Sky Outside Car Windows */}
        <defs>
          <linearGradient id="duskSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#262E3D" />
            <stop offset="65%" stopColor="#4A4458" />
            <stop offset="100%" stopColor="#8E5F4C" />
          </linearGradient>
        </defs>
        <rect width="1080" height="1100" fill="url(#duskSky)" />

        {/* Passing Evening Streetlamps & Distant Cityscape Outside Window */}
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

        {/* Car Roof Liner & Window Frame */}
        <path
          d="M 0 0 L 1080 0 L 1080 310 C 860 245, 220 245, 0 310 Z"
          fill="#22262E"
          stroke={ink}
          strokeWidth="4"
        />
        {/* Center B-Pillar / Rearview Mirror */}
        <rect x="505" y="190" width="16" height="75" fill="#171A20" />
        <rect x="425" y="250" width="176" height="58" rx="12" fill="#2C323D" stroke={ink} strokeWidth="3.5" />
        {/* Side Pillars */}
        <polygon points="0,280 95,280 140,1040 0,1040" fill="#1C2028" stroke={ink} strokeWidth="3" />
        <polygon points="985,280 1080,280 1080,1040 940,1040" fill="#1C2028" stroke={ink} strokeWidth="3" />

        {/* Lower Car Door Trim & Dashboard Sill */}
        <rect x="0" y="1020" width="1080" height="900" fill="#1B1E25" />
        <rect x="0" y="1010" width="1080" height="36" fill="#2A2F3A" stroke={ink} strokeWidth="3.5" />

        {/* Two Front Seat Headrest Silhouettes */}
        <rect x="175" y="790" width="165" height="230" rx="34" fill="#252A34" stroke={ink} strokeWidth="3.5" />
        <rect x="740" y="790" width="165" height="230" rx="34" fill="#252A34" stroke={ink} strokeWidth="3.5" />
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
