import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { LEGO_PALETTE, createRoundedPart } from "./materials";

export interface StudioStageProps {
  children: React.ReactNode;
  /** 0 = strong emotional silence wall between characters, 1 = fully dissolved/open */
  wallOpenness?: number;
  /** Current emotion hex tinting the translucent silence divider */
  emotionColor?: string;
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
 * Seamless warm sunlit studio backdrop (V3.3).
 * Adds architectural depth (back panel, baseboard, warm lamp accent, larger rug)
 * plus a physical metaphor "silence glass divider" between characters that opens
 * as emotional openness increases.
 */
export const StudioStage: React.FC<StudioStageProps> = ({
  children,
  wallOpenness = 1,
  emotionColor = LEGO_PALETTE.heartWarm,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const floorTile = useMemo(() => createRoundedPart(26, 0.24, 22, 2, 0.04), []);
  const rugGeo = useMemo(() => createRoundedPart(5.8, 0.045, 4.2, 2, 0.04), []);
  const wallGeo = useMemo(() => createRoundedPart(16, 7.5, 0.35, 2, 0.08), []);
  const baseboardGeo = useMemo(() => createRoundedPart(16, 0.26, 0.42, 2, 0.04), []);
  const windowFrameGeo = useMemo(() => createRoundedPart(2.6, 2.8, 0.14, 2, 0.06), []);
  const dividerGeo = useMemo(() => createRoundedPart(0.08, 2.45, 1.5, 2, 0.03), []);

  const dividerOpacity = Math.max(0, (1 - wallOpenness) * 0.42);
  const dividerScaleY = Math.max(0.01, 1 - wallOpenness * 0.96);

  return (
    <>
      <color attach="background" args={[LEGO_PALETTE.studioBgTop]} />
      <fog attach="fog" args={[LEGO_PALETTE.studioBgBottom, 11, 26]} />

      {/* Balanced sunlit 3-point rig + subtle rim light for cat silhouette */}
      <hemisphereLight args={[LEGO_PALETTE.studioBgTop, LEGO_PALETTE.floorAccent, 1.12]} />
      <directionalLight
        position={[4.2, 6.8, 5.2]}
        intensity={1.75}
        color="#FFF4DF"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-4.5, 3.2, -3.5]} intensity={0.72} color="#D8E5F2" />
      <directionalLight position={[0, 2.4, -4.2]} intensity={0.48} color="#FFE9C2" />

      {/* Architectural warm cream back wall + wood baseboard */}
      <mesh geometry={wallGeo} position={[0, 3.6, -2.55]} receiveShadow>
        <meshStandardMaterial color="#EFE5D1" roughness={0.9} metalness={0.0} />
      </mesh>
      <mesh geometry={baseboardGeo} position={[0, 0.13, -2.35]} receiveShadow>
        <meshStandardMaterial color="#CBB493" roughness={0.72} metalness={0.02} />
      </mesh>

      {/* Sunlit arched window panel (visual depth anchor) */}
      <mesh geometry={windowFrameGeo} position={[0, 2.95, -2.36]}>
        <meshStandardMaterial color="#E2D2B8" roughness={0.75} />
      </mesh>
      <mesh position={[0, 2.95, -2.28]}>
        <planeGeometry args={[2.22, 2.42]} />
        <meshBasicMaterial color="#FFF7E6" />
      </mesh>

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

      {/* Physical Metaphor: Translucent "Silence Glass Wall" between characters */}
      {dividerOpacity > 0.015 && (
        <mesh
          geometry={dividerGeo}
          position={[0, 1.22 * dividerScaleY, -0.1]}
          scale={[1, dividerScaleY, 1]}
        >
          <meshStandardMaterial
            color={emotionColor}
            emissive={emotionColor}
            emissiveIntensity={0.45}
            transparent
            opacity={dividerOpacity}
            roughness={0.12}
            metalness={0.1}
          />
        </mesh>
      )}

      {/* Seamless studio floor & generous warm accent rug */}
      <mesh geometry={floorTile} position={[0, -0.12, 0]} receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.floorBase} roughness={0.82} metalness={0.01} />
      </mesh>
      <mesh geometry={rugGeo} position={[0, 0.012, 0.4]} receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.floorAccent} roughness={0.88} metalness={0.0} />
      </mesh>

      {children}
    </>
  );
};
