import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

export interface HmkTherapeuticRescuerProps {
  /** Strictly ONE clinical intervention question in RTL Persian */
  question: string;
  startFrame: number;
  endFrame: number;
  /** Optional subtle label above question */
  badgeLabel?: string;
  top?: number;
  theme?: "dark" | "v34_editorial";
}

export const HmkTherapeuticRescuer: React.FC<HmkTherapeuticRescuerProps> = ({
  question,
  startFrame,
  endFrame,
  badgeLabel = "سوالِ نجات",
  top = 890,
  theme = "dark",
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame || frame > endFrame) return null;

  const local = frame - startFrame;
  const span = Math.max(1, endFrame - startFrame);

  const enter = interpolate(local, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const exit = interpolate(local, [span - 14, span], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = Math.min(enter, exit);
  const dropY = interpolate(enter, [0, 1], [-48, 0]);
  const compassRot = interpolate(local, [0, span], [-18, 8]);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      {/* Warm golden downward light beam onto character */}
      <div
        style={{
          position: "absolute",
          top: 190,
          left: "50%",
          width: 720,
          height: 620,
          transform: `translateX(-50%) translateY(${dropY}px)`,
          background:
            "radial-gradient(ellipse at 50% 18%, rgba(251, 191, 36, 0.34) 0%, rgba(245, 158, 11, 0.12) 45%, transparent 75%)",
          mixBlendMode: "screen",
        }}
      />

      {/* Descending Golden Compass + Single-Question Editorial Glass Card */}
      <div
        style={{
          position: "absolute",
          top,
          left: 84,
          right: 84,
          transform: `translateY(${dropY}px)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 16,
        }}
      >
        {/* Golden Compass Emblem */}
        <svg width={96} height={96} viewBox="-60 -60 120 120">
          <g transform={`rotate(${compassRot})`}>
            <circle
              cx={0}
              cy={0}
              r={46}
              fill="rgba(7, 11, 20, 0.85)"
              stroke="#FBBF24"
              strokeWidth={2.5}
            />
            <circle
              cx={0}
              cy={0}
              r={36}
              fill="none"
              stroke="rgba(251, 191, 36, 0.45)"
              strokeWidth={1.2}
            />
            <polygon points="0,-32 8,-6 0,0 -8,-6" fill="#FBBF24" />
            <polygon points="0,32 8,6 0,0 -8,6" fill="rgba(248, 250, 252, 0.65)" />
            <circle cx={0} cy={0} r={4} fill="#F8FAFC" />
          </g>
        </svg>

        {/* Dark-Glass Editorial Question Card */}
        <div
          dir="rtl"
          style={{
            width: "100%",
            padding: "24px 30px",
            borderRadius: 24,
            background: theme === "v34_editorial" ? "rgba(255, 253, 246, 0.96)" : "rgba(15, 23, 42, 0.88)",
            border: theme === "v34_editorial" ? "2.5px solid #231A16" : "1.5px solid rgba(251, 191, 36, 0.58)",
            boxShadow: theme === "v34_editorial" ? "7px 7px 0px #231A16" : "0 20px 60px rgba(0, 0, 0, 0.65), 0 0 36px rgba(251, 191, 36, 0.16)",
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              flexShrink: 0,
              width: 58,
              height: 58,
              borderRadius: 16,
              background: "rgba(251, 191, 36, 0.14)",
              border: "1px solid rgba(251, 191, 36, 0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FBBF24",
              fontSize: 34,
              fontWeight: 800,
              fontFamily: "VazirmatnLocal, system-ui, sans-serif",
            }}
          >
            ؟
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: "VazirmatnLocal, system-ui, sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: theme === "v34_editorial" ? "#C86D51" : "#FBBF24",
                marginBottom: 6,
              }}
            >
              {badgeLabel}
            </div>
            <div
              style={{
                fontFamily: "VazirmatnLocal, system-ui, sans-serif",
                fontSize: 33,
                fontWeight: 700,
                lineHeight: 1.5,
                color: theme === "v34_editorial" ? "#231A16" : "#F8FAFC",
              }}
            >
              {question}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
