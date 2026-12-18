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
 * Upgraded art-toy silhouette with layered feathered golden wings,
 * signature terracotta knit scarf, eye blinks, catchlights, tail sway,
 * and breathing heart-light.
 */
export const AngelCat: React.FC<AngelCatProps> = ({
  position = [0, 0, 0],
  rotationY = 0,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hover = Math.sin(t * 1.9) * 0.055;
  const wingFlap = Math.sin(t * 3.1) * 0.2;
  const headNod = Math.sin(t * 1.5) * 0.045;
  const armSway = Math.sin(t * 2.2) * 0.085;
  const tailSway = Math.sin(t * 2.5) * 0.22;
  const breath = (Math.sin(t * 2.1) + 1) * 0.5;
  const heartEmissive = 1.35 + breath * 0.45;
  const heartPoint = 0.95 + breath * 0.35;

  // Periodic natural blink every ~3.6s
  const blinkPhase = t % 3.6;
  const blinkScaleY =
    blinkPhase > 3.38 && blinkPhase < 3.56
      ? 0.14 + Math.abs((blinkPhase - 3.47) / 0.09) * 0.86
      : 1;

  const geometries = useMemo(() => {
    const heart = createHeartShape(0.092);
    return {
      torso: createRoundedPart(0.56, 0.68, 0.38, 4, 0.1),
      head: createRoundedPart(0.62, 0.52, 0.48, 4, 0.13),
      leg: createRoundedPart(0.18, 0.42, 0.22, 3, 0.06),
      arm: createRoundedPart(0.14, 0.42, 0.15, 3, 0.05),
      scarfTail: createRoundedPart(0.13, 0.31, 0.055, 3, 0.025),
      tail: createRoundedPart(0.09, 0.36, 0.09, 3, 0.04),
      featherTop: createRoundedPart(0.62, 0.15, 0.042, 3, 0.065),
      featherMid: createRoundedPart(0.52, 0.13, 0.038, 3, 0.058),
      featherLow: createRoundedPart(0.4, 0.11, 0.034, 3, 0.05),
      heart: { args: [heart, { depth: 0.055, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 }] as const },
    };
  }, []);

  const wingMatProps = {
    color: LEGO_PALETTE.angelWing,
    emissive: LEGO_PALETTE.heartWarm,
    emissiveIntensity: 0.42 + breath * 0.12,
    transparent: true,
    opacity: 0.78,
    roughness: 0.16,
  };

  return (
    <group name="angelCatRoot" position={[position[0], position[1] + hover, position[2]]} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Upright 2 legs */}
      <mesh geometry={geometries.leg} position={[-0.14, 0.21, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
      </mesh>
      <mesh geometry={geometries.leg} position={[0.14, 0.21, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
      </mesh>

      {/* Swaying tail */}
      <group name="angelTail" position={[0, 0.48, -0.22]} rotation={[0.55, tailSway, tailSway * 0.35]}>
        <mesh geometry={geometries.tail} position={[0, 0.14, -0.05]} castShadow>
          <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>

      {/* Upright torso */}
      <mesh geometry={geometries.torso} position={[0, 0.72, 0]} castShadow receiveShadow>
        <meshStandardMaterial color={LEGO_PALETTE.catBody} {...ABS_MATERIAL_DEFAULTS} />
      </mesh>

      {/* Signature terracotta knit scarf */}
      <group name="terracottaScarf" position={[0, 1.05, 0.01]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <torusGeometry args={[0.24, 0.058, 12, 28]} />
          <meshStandardMaterial color={LEGO_PALETTE.shirtTerracotta} roughness={0.78} metalness={0.0} />
        </mesh>
        <mesh geometry={geometries.scarfTail} position={[0.16, -0.17, 0.19]} rotation={[0.14, 0.08, -0.16]} castShadow>
          <meshStandardMaterial color={LEGO_PALETTE.shirtTerracotta} roughness={0.78} metalness={0.0} />
        </mesh>
      </group>

      {/* Breathing golden chest heart */}
      <group position={[0, 0.74, 0.2]}>
        <mesh>
          <extrudeGeometry args={geometries.heart.args} />
          <meshStandardMaterial
            color={LEGO_PALETTE.heartWarm}
            emissive={LEGO_PALETTE.heartWarm}
            emissiveIntensity={heartEmissive}
            roughness={0.2}
          />
        </mesh>
        <pointLight color={LEGO_PALETTE.heartWarm} intensity={heartPoint} distance={3.0} decay={2} position={[0, 0, 0.2]} />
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

      {/* Layered feathered translucent golden wings */}
      <group name="angelWingL" position={[-0.2, 0.9, -0.2]} rotation={[0.1, 0.3 + wingFlap, 0.34]}>
        <mesh geometry={geometries.featherTop} position={[-0.29, 0.14, 0]} rotation={[0, 0, 0.22]}>
          <meshPhysicalMaterial {...wingMatProps} />
        </mesh>
        <mesh geometry={geometries.featherMid} position={[-0.24, 0.01, -0.02]} rotation={[0, 0, 0.04]}>
          <meshPhysicalMaterial {...wingMatProps} />
        </mesh>
        <mesh geometry={geometries.featherLow} position={[-0.18, -0.11, -0.04]} rotation={[0, 0, -0.14]}>
          <meshPhysicalMaterial {...wingMatProps} />
        </mesh>
      </group>
      <group name="angelWingR" position={[0.2, 0.9, -0.2]} rotation={[0.1, -0.3 - wingFlap, -0.34]}>
        <mesh geometry={geometries.featherTop} position={[0.29, 0.14, 0]} rotation={[0, 0, -0.22]}>
          <meshPhysicalMaterial {...wingMatProps} />
        </mesh>
        <mesh geometry={geometries.featherMid} position={[0.24, 0.01, -0.02]} rotation={[0, 0, -0.04]}>
          <meshPhysicalMaterial {...wingMatProps} />
        </mesh>
        <mesh geometry={geometries.featherLow} position={[0.18, -0.11, -0.04]} rotation={[0, 0, 0.14]}>
          <meshPhysicalMaterial {...wingMatProps} />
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
        {/* Left eye + blink + catchlight */}
        <group position={[-0.13, 0.04, 0.245]} scale={[1, blinkScaleY, 1]}>
          <mesh>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#101418" roughness={0.14} />
          </mesh>
          <mesh position={[0.016, 0.018, 0.042]}>
            <sphereGeometry args={[0.012, 10, 10]} />
            <meshBasicMaterial color="#FFFDF5" />
          </mesh>
        </group>
        {/* Right eye + blink + catchlight */}
        <group position={[0.13, 0.04, 0.245]} scale={[1, blinkScaleY, 1]}>
          <mesh>
            <sphereGeometry args={[0.05, 16, 16]} />
            <meshStandardMaterial color="#101418" roughness={0.14} />
          </mesh>
          <mesh position={[0.016, 0.018, 0.042]}>
            <sphereGeometry args={[0.012, 10, 10]} />
            <meshBasicMaterial color="#FFFDF5" />
          </mesh>
        </group>
        {/* Warm nose */}
        <mesh position={[0, -0.05, 0.25]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshStandardMaterial color={LEGO_PALETTE.catNose} roughness={0.35} />
        </mesh>
        {/* Minimal golden halo */}
        <mesh position={[0, 0.54, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.24, 0.024, 12, 32]} />
          <meshStandardMaterial
            color={LEGO_PALETTE.angelHalo}
            emissive={LEGO_PALETTE.angelHalo}
            emissiveIntensity={1.2 + breath * 0.25}
            roughness={0.22}
          />
        </mesh>
      </group>
    </group>
  );
};
