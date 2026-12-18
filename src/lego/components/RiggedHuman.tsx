import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  ABS_MATERIAL_DEFAULTS,
  LEGO_PALETTE,
  createHeartShape,
  createRoundedPart,
  getHeartLightState,
} from "./materials";

export type HumanPose = "idle" | "talk" | "listen" | "comforted" | "distressed";

export interface RiggedHumanProps {
  /** World X position in studio units */
  position?: [number, number, number];
  /** Y-axis facing rotation in radians */
  rotationY?: number;
  /** Emotional core value: 0 = hurt/dim (`#6b7c88`), 1 = warm/calm (`#f4c045`) */
  mood: number;
  /** Optional pose preset driving hierarchical bone angles */
  pose?: HumanPose;
  /** Seed offset so two characters never breathe/sway in lockstep */
  phaseOffset?: number;
  skinColor?: string;
  hairColor?: string;
  torsoColor?: string;
  legsColor?: string;
  scale?: number;
  /** Optional explicit V2.3 emotion hex override for the chest heart core */
  emotionColor?: string;
  /** Side indicator (-1 = left char, 1 = right char) for turn-away/turn-inward acting */
  side?: -1 | 1;
  /** 0 = emotionally closed/turned away, 1 = open/facing partner */
  openness?: number;
}

/**
 * Deterministic hierarchical bone-rigged satin-matte ABS human character (V3.3).
 * Bone hierarchy: `hipBone -> spineBone -> headBone`, plus `shoulderL/R` and expressive brows.
 * Driven strictly by Remotion `useCurrentFrame()` for reproducible frame renders.
 */
export const RiggedHuman: React.FC<RiggedHumanProps> = ({
  position = [0, 0, 0],
  rotationY = 0,
  mood,
  pose = "idle",
  phaseOffset = 0,
  skinColor = LEGO_PALETTE.skinWarm,
  hairColor = LEGO_PALETTE.hairDark,
  torsoColor = LEGO_PALETTE.shirtCream,
  legsColor = LEGO_PALETTE.pantsDenim,
  scale = 1,
  emotionColor,
  side = -1,
  openness = 0.5,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps + phaseOffset;

  const baseHeartState = getHeartLightState(mood);
  const heartState = emotionColor
    ? { ...baseHeartState, color: emotionColor }
    : baseHeartState;
  const pulse = 1 + Math.sin(t * (2.6 + mood * 1.6)) * (0.055 + mood * 0.04);

  // Smooth acting harmonics
  const breathe = Math.sin(t * 1.9) * 0.032;
  const microSway = Math.sin(t * 0.92) * 0.035;

  // Dynamic body rotation: closed = turns slightly away; open = turns toward partner
  const actingTurn = (openness - 0.35) * -side * 0.36;

  const spineTiltX =
    pose === "distressed"
      ? 0.21 + breathe * 0.55
      : pose === "comforted"
        ? -0.04 + breathe
        : pose === "listen"
          ? 0.08 + breathe
          : pose === "talk"
            ? 0.04 + Math.sin(t * 3.1) * 0.03 + breathe
            : breathe;

  const spineTwistY = (openness - 0.4) * -side * 0.16;

  const headTiltX =
    pose === "distressed"
      ? 0.25 + Math.sin(t * 1.15) * 0.03
      : pose === "talk"
        ? -0.06 + Math.sin(t * 4.8) * 0.055
        : pose === "comforted"
          ? -0.03 + Math.sin(t * 1.3) * 0.025
          : Math.sin(t * 1.25) * 0.03;

  const headYawY =
    (openness - 0.35) * -side * 0.22 +
    (pose === "talk"
      ? Math.sin(t * 2.1) * 0.09
      : pose === "listen"
        ? Math.sin(t * 0.9) * 0.06
        : Math.sin(t * 0.65) * 0.05);

  // Expressive arm angles
  const leftArmX =
    pose === "talk"
      ? -0.52 + Math.sin(t * 4.2) * 0.22
      : pose === "comforted"
        ? -0.22 + Math.sin(t * 1.5) * 0.05
        : pose === "distressed"
          ? -0.28 + Math.sin(t * 1.2) * 0.03
          : -0.06 + Math.sin(t * 1.4) * 0.05;

  const rightArmX =
    pose === "talk"
      ? -0.44 + Math.cos(t * 3.9) * 0.2
      : pose === "comforted"
        ? -0.22 + Math.cos(t * 1.5) * 0.05
        : pose === "distressed"
          ? -0.28 + Math.cos(t * 1.2) * 0.03
          : -0.06 - Math.sin(t * 1.4) * 0.05;

  const shoulderInward = pose === "distressed" ? 0.14 : pose === "comforted" ? -0.04 : 0.04;

  // Expressive eyebrow angles (gives real emotional readability!)
  const browTilt =
    pose === "distressed"
      ? 0.32 // sad/worried inner-up slant
      : mood < 0.45
        ? -0.22 // tense/guarded inward slant
        : 0.05 * (1 - mood); // soft relaxed calm
  const browY = pose === "distressed" ? 0.405 : mood < 0.45 ? 0.39 : 0.415;

  // Subtle eye blink every ~4.2 seconds (deterministic per character)
  const blinkPhase = (t * 0.72) % 3.4;
  const eyeScaleY = blinkPhase > 3.28 ? 0.16 : 1;

  const geometries = useMemo(() => {
    const heartShape = createHeartShape(0.125);
    return {
      hip: createRoundedPart(0.76, 0.22, 0.44, 3, 0.05),
      torso: createRoundedPart(0.84, 0.92, 0.48, 4, 0.07),
      head: createRoundedPart(0.62, 0.62, 0.56, 4, 0.14),
      hairCap: createRoundedPart(0.66, 0.24, 0.6, 3, 0.08),
      arm: createRoundedPart(0.22, 0.72, 0.24, 3, 0.06),
      leg: createRoundedPart(0.32, 0.86, 0.36, 3, 0.06),
      foot: createRoundedPart(0.33, 0.16, 0.44, 3, 0.05),
      brow: createRoundedPart(0.14, 0.042, 0.04, 2, 0.015),
      heart: {
        args: [
          heartShape,
          {
            depth: 0.07,
            bevelEnabled: true,
            bevelSize: 0.015,
            bevelThickness: 0.015,
            bevelSegments: 2,
          },
        ] as const,
      },
    };
  }, []);

  return (
    <group position={position} rotation={[0, rotationY + actingTurn, 0]} scale={scale}>
      {/* Root hipBone */}
      <group name="hipBone" position={[0, 1.02 + breathe * 0.28, 0]} rotation={[0, microSway, 0]}>
        <mesh geometry={geometries.hip} castShadow receiveShadow>
          <meshStandardMaterial color={legsColor} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>

        {/* Left & Right legs */}
        <group name="legBoneL" position={[-0.21, -0.1, 0]}>
          <mesh geometry={geometries.leg} position={[0, -0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={legsColor} {...ABS_MATERIAL_DEFAULTS} />
          </mesh>
          <mesh geometry={geometries.foot} position={[0, -0.88, 0.04]} castShadow receiveShadow>
            <meshStandardMaterial color="#2C353D" {...ABS_MATERIAL_DEFAULTS} />
          </mesh>
        </group>

        <group name="legBoneR" position={[0.21, -0.1, 0]}>
          <mesh geometry={geometries.leg} position={[0, -0.42, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={legsColor} {...ABS_MATERIAL_DEFAULTS} />
          </mesh>
          <mesh geometry={geometries.foot} position={[0, -0.88, 0.04]} castShadow receiveShadow>
            <meshStandardMaterial color="#2C353D" {...ABS_MATERIAL_DEFAULTS} />
          </mesh>
        </group>

        {/* spineBone -> torso + heart light + shoulders + headBone */}
        <group name="spineBone" position={[0, 0.12, 0]} rotation={[spineTiltX, spineTwistY, 0]}>
          <mesh geometry={geometries.torso} position={[0, 0.46, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={torsoColor} {...ABS_MATERIAL_DEFAULTS} />
          </mesh>

          {/* Emotional chest heart core */}
          <group name="heartCore" position={[0, 0.5, 0.245]} scale={pulse}>
            <mesh>
              <extrudeGeometry args={geometries.heart.args} />
              <meshStandardMaterial
                color={heartState.color}
                emissive={heartState.color}
                emissiveIntensity={heartState.emissiveIntensity * 1.15}
                roughness={0.2}
                metalness={0.05}
              />
            </mesh>
            <pointLight
              color={heartState.color}
              intensity={heartState.pointIntensity * 1.18}
              distance={3.1}
              decay={2}
              position={[0, 0, 0.18]}
            />
          </group>

          {/* shoulderL */}
          <group
            name="shoulderL"
            position={[-0.54, 0.8, 0]}
            rotation={[leftArmX, 0, shoulderInward + 0.05]}
          >
            <mesh geometry={geometries.arm} position={[0, -0.32, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={torsoColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
            <mesh position={[0, -0.7, 0.02]} castShadow>
              <sphereGeometry args={[0.105, 16, 16]} />
              <meshStandardMaterial color={skinColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
          </group>

          {/* shoulderR */}
          <group
            name="shoulderR"
            position={[0.54, 0.8, 0]}
            rotation={[rightArmX, 0, -shoulderInward - 0.05]}
          >
            <mesh geometry={geometries.arm} position={[0, -0.32, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={torsoColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
            <mesh position={[0, -0.7, 0.02]} castShadow>
              <sphereGeometry args={[0.105, 16, 16]} />
              <meshStandardMaterial color={skinColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
          </group>

          {/* headBone */}
          <group name="headBone" position={[0, 0.94, 0]} rotation={[headTiltX, headYawY, 0]}>
            <mesh geometry={geometries.head} position={[0, 0.28, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={skinColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
            <mesh geometry={geometries.hairCap} position={[0, 0.56, -0.02]} castShadow receiveShadow>
              <meshStandardMaterial color={hairColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>

            {/* Expressive eyebrows */}
            <mesh
              geometry={geometries.brow}
              position={[-0.135, browY, 0.285]}
              rotation={[0, 0, browTilt]}
            >
              <meshStandardMaterial color={hairColor} roughness={0.45} />
            </mesh>
            <mesh
              geometry={geometries.brow}
              position={[0.135, browY, 0.285]}
              rotation={[0, 0, -browTilt]}
            >
              <meshStandardMaterial color={hairColor} roughness={0.45} />
            </mesh>

            {/* Subtle satin eyes with deterministic blink */}
            <mesh position={[-0.13, 0.295, 0.285]} scale={[1, eyeScaleY, 1]}>
              <sphereGeometry args={[0.044, 12, 12]} />
              <meshStandardMaterial color="#1B2026" roughness={0.2} />
            </mesh>
            <mesh position={[0.13, 0.295, 0.285]} scale={[1, eyeScaleY, 1]}>
              <sphereGeometry args={[0.044, 12, 12]} />
              <meshStandardMaterial color="#1B2026" roughness={0.2} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
