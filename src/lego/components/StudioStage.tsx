import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { LEGO_PALETTE, createRoundedPart } from "./materials";

export interface StudioStageProps {
  children: React.ReactNode;
}

const BOKEH_MOTES = [
  { x: -1.8, yBase: 0.7, z: -2.2, r: 0.055, speed: 0.22, phase: 0.2 },
  { x: 1.9, yBase: 1.1, z: -2.5, r: 0.068, speed: 0.19, phase: 1.4 },
  { x: -1.1, yBase: 2.0, z: -2.8, r: 0.042, speed: 0.25, phase: 2.6 },
  { x: 1.25, yBase: 2.35, z: -2.1, r: 0.048, speed: 0.17, phase: 3.8 },
  { x: -2.25, yBase: 1.5, z: -1.9, r: 0.036, speed: 0.28, phase: 4.5 },
  { x: 2.2, yBase: 0.85, z: -2.4, r: 0.044, speed: 0.21, phase: 5.1 },
  { x: 0.45, yBase: 2.8, z: -2.9, r: 0.052, speed: 0.16, phase: 0.9 },
  { x: -0.65, yBase: 1.25, z: -2.7, r: 0.038, speed: 0.23, phase: 2.0 },
];

/**
 * Seamless warm sunlit studio backdrop with soft grounded shadows
 * and gently drifting golden bokeh motes for continuous motion life.
 * Keeps all 2D HUD overlays and captions strictly OUTSIDE this 3D stage/camera.
 */
export const StudioStage: React.FC<StudioStageProps> = ({ children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const floorTile = useMemo(() => createRoundedPart(24, 0.24, 18, 2, 0.04), []);
  const rugGeo = useMemo(() => createRoundedPart(4.6, 0.05, 2.7, 2, 0.025), []);

  return (
    <>
      <color attach="background" args={[LEGO_PALETTE.studioBgTop]} />
      <fog attach="fog" args={[LEGO_PALETTE.studioBgBottom, 9.5, 22]} />

      {/* Balanced sunlit 3-point rig */}
      <hemisphereLight args={[LEGO_PALETTE.studioBgTop, LEGO_PALETTE.floorAccent, 1.05]} />
      <directionalLight
        position={[4.2, 6.8, 5.2]}
        intensity={1.75}
        color="#FFF4DF"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-4.5, 3.2, -3.5]} intensity={0.62} color="#D8E5F2" />

      {/* Soft drifting golden bokeh motes */}
      {BOKEH_MOTES.map((m, i) => {
        const y = m.yBase + Math.sin(t * m.speed * 2 + m.phase) * 0.28;
        const x = m.x + Math.cos(t * m.speed * 1.4 + m.phase) * 0.14;
        const op = 0.28 + (Math.sin(t * 1.3 + m.phase) + 1) * 0.14;
        return (
          <mesh key={i} position={[x, y, m.z]}>
            <sphereGeometry args={[m.r, 12, 12]} />
            <meshBasicMaterial color={LEGO_PALETTE.heartWarm} transparent opacity={op} />
          </mesh>
        );
      })}

      {/* Seamless studio floor & subtle warm accent rug */}
      <mesh geometry={floorTile} position={[0, -0.12, 0]} receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.floorBase} roughness={0.82} metalness={0.01} />
      </mesh>
      <mesh geometry={rugGeo} position={[0, 0.012, 0.1]} receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.floorAccent} roughness={0.88} metalness={0.0} />
      </mesh>

      {children}
    </>
  );
};
