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
}

/**
 * Deterministic hierarchical bone-rigged satin-matte ABS human character.
 * Bone hierarchy: `hipBone -> spineBone -> headBone`, plus `shoulderL/R` and `hipL/R`.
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
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps + phaseOffset;

  const baseHeartState = getHeartLightState(mood);
  const heartState = emotionColor ? { ...baseHeartState, color: emotionColor } : baseHeartState;
  const pulse = 1 + Math.sin(t * (2.6 + mood * 1.4)) * (0.045 + mood * 0.03);

  // Hierarchical bone angles (radians)
  const breathe = Math.sin(t * 1.9) * 0.025;
  const microSway = Math.sin(t * 0.95) * 0.03;

  const spineTiltX =
    pose === "distressed"
      ? 0.16 + breathe * 0.5
      : pose === "comforted"
        ? -0.02 + breathe
        : pose === "listen"
          ? 0.06 + breathe
          : breathe;

  const headTiltX =
    pose === "distressed"
      ? 0.22 + Math.sin(t * 1.1) * 0.025
      : pose === "talk"
        ? -0.04 + Math.sin(t * 5.2) * 0.04
        : Math.sin(t * 1.3) * 0.03;

  const headYawY =
    pose === "talk"
      ? Math.sin(t * 2.1) * 0.09
      : pose === "listen"
        ? Math.sin(t * 0.8) * 0.06
        : Math.sin(t * 0.6) * 0.05;

  const leftArmX =
    pose === "talk"
      ? -0.35 + Math.sin(t * 4.4) * 0.18
      : pose === "comforted"
        ? -0.18
        : pose === "distressed"
          ? -0.08
          : Math.sin(t * 1.4) * 0.05;

  const rightArmX =
    pose === "talk"
      ? -0.28 + Math.cos(t * 4.1) * 0.16
      : pose === "comforted"
        ? -0.18
        : pose === "distressed"
          ? -0.08
          : -Math.sin(t * 1.4) * 0.05;

  const geometries = useMemo(() => {
    const heartShape = createHeartShape(0.115);
    return {
      hip: createRoundedPart(0.76, 0.22, 0.44, 3, 0.05),
      torso: createRoundedPart(0.84, 0.92, 0.48, 4, 0.07),
      head: createRoundedPart(0.62, 0.62, 0.56, 4, 0.14),
      hairCap: createRoundedPart(0.66, 0.24, 0.6, 3, 0.08),
      arm: createRoundedPart(0.22, 0.72, 0.24, 3, 0.06),
      leg: createRoundedPart(0.32, 0.86, 0.36, 3, 0.06),
      foot: createRoundedPart(0.33, 0.16, 0.44, 3, 0.05),
      heart: { args: [heartShape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }] as const },
    };
  }, []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      {/* Root hipBone */}
      <group name="hipBone" position={[0, 1.02 + breathe * 0.25, 0]} rotation={[0, microSway, 0]}>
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
        <group name="spineBone" position={[0, 0.12, 0]} rotation={[spineTiltX, 0, 0]}>
          <mesh geometry={geometries.torso} position={[0, 0.46, 0]} castShadow receiveShadow>
            <meshStandardMaterial color={torsoColor} {...ABS_MATERIAL_DEFAULTS} />
          </mesh>

          {/* Emotional chest heart core */}
          <group name="heartCore" position={[0, 0.5, 0.24]} scale={pulse}>
            <mesh>
              <extrudeGeometry args={geometries.heart.args} />
              <meshStandardMaterial
                color={heartState.color}
                emissive={heartState.color}
                emissiveIntensity={heartState.emissiveIntensity}
                roughness={0.22}
                metalness={0.05}
              />
            </mesh>
            <pointLight
              color={heartState.color}
              intensity={heartState.pointIntensity}
              distance={2.6}
              decay={2}
              position={[0, 0, 0.14]}
            />
          </group>

          {/* shoulderL */}
          <group name="shoulderL" position={[-0.54, 0.8, 0]} rotation={[leftArmX, 0, 0.08]}>
            <mesh geometry={geometries.arm} position={[0, -0.32, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={torsoColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
            <mesh position={[0, -0.7, 0.02]} castShadow>
              <sphereGeometry args={[0.105, 16, 16]} />
              <meshStandardMaterial color={skinColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
          </group>

          {/* shoulderR */}
          <group name="shoulderR" position={[0.54, 0.8, 0]} rotation={[rightArmX, 0, -0.08]}>
            <mesh geometry={geometries.arm} position={[0, -0.32, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={torsoColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
            <mesh position={[0, -0.7, 0.02]} castShadow>
              <sphereGeometry args={[0.105, 16, 16]} />
              <meshStandardMaterial color={skinColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
          </group>

          {/* headBone */}
          <group name="headBone" position={[0, 1.0, 0]} rotation={[headTiltX, headYawY, 0]}>
            <mesh geometry={geometries.head} position={[0, 0.28, 0]} castShadow receiveShadow>
              <meshStandardMaterial color={skinColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>
            <mesh geometry={geometries.hairCap} position={[0, 0.56, -0.02]} castShadow receiveShadow>
              <meshStandardMaterial color={hairColor} {...ABS_MATERIAL_DEFAULTS} />
            </mesh>

            {/* Subtle satin eyes */}
            <mesh position={[-0.13, 0.3, 0.285]}>
              <sphereGeometry args={[0.042, 12, 12]} />
              <meshStandardMaterial color="#1F2429" roughness={0.25} />
            </mesh>
            <mesh position={[0.13, 0.3, 0.285]}>
              <sphereGeometry args={[0.042, 12, 12]} />
              <meshStandardMaterial color="#1F2429" roughness={0.25} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
