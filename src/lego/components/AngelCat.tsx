import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  ABS_MATERIAL_DEFAULTS,
  LEGO_PALETTE,
  createHeartShape,
  createRoundedPart,
} from "./materials";

export interface AngelCatProps {
  position?: [number, number, number];
  rotationY?: number;
  scale?: number;
}

/**
 * Solo-mode shared cat: `bipedal_2_legs_angelic`.
 * Upright 2-legged angelic companion with translucent golden wings and gentle float.
 */
export const AngelCat: React.FC<AngelCatProps> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hover = Math.sin(t * 1.9) * 0.06;
  const wingFlap = Math.sin(t * 3.1) * 0.22;
  const headNod = Math.sin(t * 1.5) * 0.05;
  const armSway = Math.sin(t * 2.2) * 0.09;

  const geometries = useMemo(() => {
    const heart = createHeartShape(0.09);
    return {
      torso: createRoundedPart(0.56, 0.68, 0.38, 4, 0.1),
      head: createRoundedPart(0.62, 0.52, 0.48, 4, 0.13),
      leg: createRoundedPart(0.18, 0.42, 0.22, 3, 0.06),
      arm: createRoundedPart(0.14, 0.42, 0.15, 3, 0.05),
      wing: createRoundedPart(0.52, 0.28, 0.04, 3, 0.08),
      heart: { args: [heart, { depth: 0.055, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }] as const },
    };
  }, []);

  return (
    <group name="angelCatRoot" position={[position[0], position[1] + hover, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Upright 2 legs */}
      <mesh geometry={geometries.leg} position={[-0.14, 0.21, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
      </mesh>
      <mesh geometry={geometries.leg} position={[0.14, 0.21, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
      </mesh>

      {/* Upright torso */}
      <mesh geometry={geometries.torso} position={[0, 0.72, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
      </mesh>

      {/* Glowing golden chest heart */}
      <group position={[0, 0.76, 0.2]}>
        <mesh>
          <extrudeGeometry args={geometries.heart.args} />
          <meshStandardMaterial
            color={LEGO_PALETTE.heartWarm}
            emissive={LEGO_PALETTE.heartWarm}
            emissiveIntensity={1.6}
            roughness={0.2}
          />
        </mesh>
        <pointLight color={LEGO_PALETTE.heartWarm} intensity={1.1} distance={2.8} decay={2} position={[0, 0, 0.18]} />
      </group>

      {/* Arms */}
      <group position={[-0.36, 0.9, 0]} rotation={[armSway, 0, 0.16]}>
        <mesh geometry={geometries.arm} position={[0, -0.16, 0]} castShadow>
          <meshStandardMaterial color={LEGO_PALETTE.catBelly} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>
      <group position={[0.36, 0.9, 0]} rotation={[-armSway, 0, -0.16]}>
        <mesh geometry={geometries.arm} position={[0, -0.16, 0]} castShadow>
          <meshStandardMaterial color={LEGO_PALETTE.catBelly} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>

      {/* Translucent golden angel wings */}
      <group name="angelWingL" position={[-0.22, 0.88, -0.22]} rotation={[0.12, 0.35 + wingFlap, 0.32]}>
        <mesh geometry={geometries.wing} position={[-0.26, 0.08, 0]}>
          <meshPhysicalMaterial
            color={LEGO_PALETTE.angelWing}
            emissive={LEGO_PALETTE.heartWarm}
            emissiveIntensity={0.45}
            transparent
            opacity={0.72}
            roughness={0.18}
          />
        </mesh>
      </group>
      <group name="angelWingR" position={[0.22, 0.88, -0.22]} rotation={[0.12, -0.35 - wingFlap, -0.32]}>
        <mesh geometry={geometries.wing} position={[0.26, 0.08, 0]}>
          <meshPhysicalMaterial
            color={LEGO_PALETTE.angelWing}
            emissive={LEGO_PALETTE.heartWarm}
            emissiveIntensity={0.45}
            transparent
            opacity={0.72}
            roughness={0.18}
          />
        </mesh>
      </group>

      {/* Head & soft halo */}
      <group name="angelCatHead" position={[0, 1.32, 0]} rotation={[headNod, 0, 0]}>
        <mesh geometry={geometries.head} castShadow receiveShadow>
          <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
        <mesh position={[-0.18, 0.34, 0]} castShadow>
          <coneGeometry args={[0.1, 0.22, 4]} />
          <meshStandardMaterial color={LEGO_PALETTE.catBelly} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
        <mesh position={[0.18, 0.34, 0]} castShadow>
          <coneGeometry args={[0.1, 0.22, 4]} />
          <meshStandardMaterial color={LEGO_PALETTE.catBelly} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
        <mesh position={[-0.13, 0.04, 0.245]}>
          <sphereGeometry args={[0.048, 14, 14]} />
          <meshStandardMaterial color="#101418" roughness={0.15} />
        </mesh>
        <mesh position={[0.13, 0.04, 0.245]}>
          <sphereGeometry args={[0.048, 14, 14]} />
          <meshStandardMaterial color="#101418" roughness={0.15} />
        </mesh>
        <mesh position={[0, -0.05, 0.25]}>
          <sphereGeometry args={[0.028, 10, 10]} />
          <meshStandardMaterial color={LEGO_PALETTE.catNose} roughness={0.35} />
        </mesh>

        {/* Minimal golden halo */}
        <mesh position={[0, 0.56, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.24, 0.024, 12, 32]} />
          <meshStandardMaterial
            color={LEGO_PALETTE.angelHalo}
            emissive={LEGO_PALETTE.angelHalo}
            emissiveIntensity={1.25}
            roughness={0.22}
          />
        </mesh>
      </group>
    </group>
  );
};
