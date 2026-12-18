import React, { useMemo } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ABS_MATERIAL_DEFAULTS,
  LEGO_PALETTE,
  createHeartShape,
  createRoundedPart,
} from "./materials";

export interface CatEmpathyTarget {
  x: number;
  z: number;
  mood: number;
}

export interface QuadCatProps {
  /** Candidate characters; the 4-legged Story cat naturally approaches the lowest mood heart-light. */
  targets: CatEmpathyTarget[];
  /** Optional starting offset in world space (kept cleanly in foreground lane) */
  startPosition?: [number, number, number];
  /** Duration (in seconds) over which the cat walks to the distressed character */
  walkDurationSec?: number;
  scale?: number;
}

/**
 * Story-mode shared cat: `quadruped_4_legs` (V3.3).
 * Stays strictly in a clear foreground lane (`z >= target.z + 1.08`) so it NEVER clips
 * into either character's legs, with softened charcoal fur for crisp silhouette separation.
 */
export const QuadCat: React.FC<QuadCatProps> = ({
  targets,
  startPosition = [0, 0, 1.35],
  walkDurationSec = 4.5,
  scale = 1.05,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Pick target with the lowest emotional heart-light score
  const lowestTarget = useMemo(() => {
    if (!targets.length) return { x: 0, z: 0.4, mood: 0.5 };
    return targets.reduce(
      (acc, cur) => (cur.mood < acc.mood ? cur : acc),
      targets[0],
    );
  }, [targets]);

  const progress = interpolate(frame, [0, walkDurationSec * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Smooth ease with a slight empathetic pause mid-way
  const eased =
    progress < 0.45
      ? progress * 1.15
      : progress < 0.58
        ? 0.5175 + (progress - 0.45) * 0.25
        : Math.min(1, 0.55 + (progress - 0.58) * (0.45 / 0.42));

  // Clear foreground lane — zero leg clipping!
  const destX = lowestTarget.x * 0.48;
  const destZ = lowestTarget.z + 1.18;
  const curX = startPosition[0] + (destX - startPosition[0]) * eased;
  const curZ = startPosition[2] + (destZ - startPosition[2]) * eased;

  const isWalking =
    progress > 0.01 &&
    progress < 0.99 &&
    !(progress >= 0.45 && progress < 0.58);

  const dx = destX - curX;
  const dz = destZ - curZ;
  const facingWalk = Math.atan2(dx, dz || 0.001);
  // Once settled, gently turn head/body slightly toward camera and distressed friend
  const settledYaw = lowestTarget.x < 0 ? -0.35 : 0.35;
  const facingY = isWalking ? facingWalk * 0.65 : settledYaw;

  // Layered non-repetitive gait harmonics
  const gaitAmp = isWalking ? 0.34 : 0.02;
  const strideA = Math.sin(t * 6.4 + Math.sin(t * 1.7) * 0.35) * gaitAmp;
  const strideB =
    Math.sin(t * 6.4 + Math.PI + Math.cos(t * 1.3) * 0.35) * gaitAmp;
  const bodyBob = isWalking
    ? Math.abs(Math.sin(t * 6.4)) * 0.032
    : Math.sin(t * 2.1) * 0.012;
  const headLook = isWalking
    ? Math.sin(t * 1.9) * 0.09
    : Math.sin(t * 1.4) * 0.14;
  const tailSway = Math.sin(t * 2.7 + Math.sin(t * 0.9)) * 0.28;

  // Softened charcoal-slate fur so it separates cleanly from dark denim/pants
  const catFur = "#363D46";
  const catEarAccent = "#55606E";

  const geometries = useMemo(() => {
    const heart = createHeartShape(0.072);
    return {
      body: createRoundedPart(0.36, 0.3, 0.62, 4, 0.07),
      head: createRoundedPart(0.38, 0.34, 0.34, 4, 0.09),
      leg: createRoundedPart(0.11, 0.28, 0.11, 3, 0.035),
      tail: createRoundedPart(0.085, 0.42, 0.085, 3, 0.035),
      heart: {
        args: [
          heart,
          {
            depth: 0.04,
            bevelEnabled: true,
            bevelSize: 0.01,
            bevelThickness: 0.01,
            bevelSegments: 2,
          },
        ] as const,
      },
    };
  }, []);

  return (
    <group
      name="quadCatRoot"
      position={[curX, startPosition[1] + bodyBob, curZ]}
      rotation={[0, facingY, 0]}
      scale={scale}
    >
      {/* Torso */}
      <mesh
        geometry={geometries.body}
        position={[0, 0.36, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={catFur} {...ABS_MATERIAL_DEFAULTS} />
      </mesh>

      {/* Warm golden empathy collar heart */}
      <mesh position={[0, 0.32, 0.32]}>
        <extrudeGeometry args={geometries.heart.args} />
        <meshStandardMaterial
          color={LEGO_PALETTE.heartWarm}
          emissive={LEGO_PALETTE.heartWarm}
          emissiveIntensity={1.35}
          roughness={0.22}
        />
      </mesh>

      {/* 4 articulated legs */}
      <group
        name="frontLegL"
        position={[-0.12, 0.24, 0.2]}
        rotation={[strideA, 0, 0]}
      >
        <mesh geometry={geometries.leg} position={[0, -0.12, 0]} castShadow>
          <meshStandardMaterial color={catFur} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>
      <group
        name="frontLegR"
        position={[0.12, 0.24, 0.2]}
        rotation={[strideB, 0, 0]}
      >
        <mesh geometry={geometries.leg} position={[0, -0.12, 0]} castShadow>
          <meshStandardMaterial color={catFur} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>
      <group
        name="backLegL"
        position={[-0.12, 0.24, -0.2]}
        rotation={[strideB, 0, 0]}
      >
        <mesh geometry={geometries.leg} position={[0, -0.12, 0]} castShadow>
          <meshStandardMaterial color={catFur} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>
      <group
        name="backLegR"
        position={[0.12, 0.24, -0.2]}
        rotation={[strideA, 0, 0]}
      >
        <mesh geometry={geometries.leg} position={[0, -0.12, 0]} castShadow>
          <meshStandardMaterial color={catFur} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>

      {/* Head */}
      <group
        name="catHeadBone"
        position={[0, 0.56, 0.24]}
        rotation={[isWalking ? 0.04 : -0.12, headLook, 0]}
      >
        <mesh geometry={geometries.head} castShadow receiveShadow>
          <meshStandardMaterial color={catFur} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
        <mesh position={[-0.12, 0.22, 0]} castShadow>
          <coneGeometry args={[0.075, 0.16, 4]} />
          <meshStandardMaterial
            color={catEarAccent}
            {...ABS_MATERIAL_DEFAULTS}
          />
        </mesh>
        <mesh position={[0.12, 0.22, 0]} castShadow>
          <coneGeometry args={[0.075, 0.16, 4]} />
          <meshStandardMaterial
            color={catEarAccent}
            {...ABS_MATERIAL_DEFAULTS}
          />
        </mesh>
        {/* Expressive eyes */}
        <mesh position={[-0.085, 0.02, 0.175]}>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshStandardMaterial color="#101418" roughness={0.18} />
        </mesh>
        <mesh position={[0.085, 0.02, 0.175]}>
          <sphereGeometry args={[0.036, 12, 12]} />
          <meshStandardMaterial color="#101418" roughness={0.18} />
        </mesh>
        <mesh position={[0, -0.04, 0.18]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshStandardMaterial color={LEGO_PALETTE.catNose} roughness={0.4} />
        </mesh>
      </group>

      {/* Tail */}
      <group
        name="catTailBone"
        position={[0, 0.44, -0.3]}
        rotation={[-0.42, 0, tailSway]}
      >
        <mesh geometry={geometries.tail} position={[0, 0.18, 0]} castShadow>
          <meshStandardMaterial color={catFur} {...ABS_MATERIAL_DEFAULTS} />
        </mesh>
      </group>
    </group>
  );
};
