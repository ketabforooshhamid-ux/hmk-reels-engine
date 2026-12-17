import React, { useMemo } from "react";
import { LEGO_PALETTE, createRoundedPart } from "./materials";

export interface StudioStageProps {
  children: React.ReactNode;
}

/**
 * Warm sunlit studio backdrop (`#F3EBD9`–`#E0CFB4`) with soft grounded shadows.
 * Keeps all 2D HUD overlays and captions strictly OUTSIDE this 3D stage/camera.
 */
export const StudioStage: React.FC<StudioStageProps> = ({ children }) => {
  const floorTile = useMemo(() => createRoundedPart(8.5, 0.24, 5.2, 3, 0.06), []);
  const rugGeo = useMemo(() => createRoundedPart(4.2, 0.06, 2.5, 2, 0.025), []);

  return (
    <>
      <color attach="background" args={[LEGO_PALETTE.studioBgTop]} />
      <fog attach="fog" args={[LEGO_PALETTE.studioBgBottom, 8.5, 18]} />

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
      <directionalLight position={[-4.5, 3.2, -3.5]} intensity={0.55} color="#D8E5F2" />

      {/* Studio floor & subtle warm accent rug */}
      <mesh geometry={floorTile} position={[0, -0.12, 0]} receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.floorBase} roughness={0.78} metalness={0.02} />
      </mesh>
      <mesh geometry={rugGeo} position={[0, 0.02, 0.1]} receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.floorAccent} roughness={0.86} metalness={0.0} />
      </mesh>

      {children}
    </>
  );
};
