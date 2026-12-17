import React from "react";
import { staticFile, useCurrentFrame } from "remotion";

interface V4ObserverCatProps {
  imageSrc?: string;
  isNight?: boolean;
  bottomPx?: number;
  rightPx?: number;
  sizePx?: number;
}

/**
 * Passive corner observer mascot for V4 Studio scenes.
 * Sits quietly angled inward, breathing imperceptibly with zero reactive animation —
 * a subtle signature presence witnessing Mina & Arash's story.
 */
export const V4ObserverCat: React.FC<V4ObserverCatProps> = ({
  imageSrc = "assets/clay_cat_observer.jpg",
  isNight = false,
  bottomPx = 110,
  rightPx = 44,
  sizePx = 210,
}) => {
  const frame = useCurrentFrame();
  // Ultra-subtle calm breathing only — strictly passive, zero reactions
  const breathScale = 1 + Math.sin(frame * 0.032) * 0.008;
  const breathY = Math.sin(frame * 0.032) * -1.8;

  return (
    <div
      style={{
        position: "absolute",
        bottom: bottomPx,
        right: rightPx,
        width: sizePx,
        height: sizePx,
        zIndex: 38,
        pointerEvents: "none",
        transform: `translateY(${breathY}px) scale(${breathScale})`,
        transformOrigin: "center bottom",
        opacity: isNight ? 0.78 : 0.92,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          overflow: "hidden",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 52%, #000 54%, rgba(0,0,0,0.45) 72%, transparent 98%)",
          maskImage:
            "radial-gradient(circle at 50% 52%, #000 54%, rgba(0,0,0,0.45) 72%, transparent 98%)",
          filter: isNight
            ? "brightness(0.76) contrast(1.04) drop-shadow(0 8px 18px rgba(0,0,0,0.45))"
            : "drop-shadow(0 10px 20px rgba(80, 56, 28, 0.16))",
        }}
      >
        <img
          src={staticFile(imageSrc)}
          alt="Observer Cat"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 48%",
          }}
        />
      </div>
    </div>
  );
};
