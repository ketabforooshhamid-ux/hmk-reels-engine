import { z } from "zod";

export const SkillStatusSchema = z.enum([
  "experimental",
  "accepted",
  "rejected",
  "permanently_blocked",
]);

export type SkillStatus = z.infer<typeof SkillStatusSchema>;

export const SkillRecordSchema = z.object({
  id: z.string().min(2),
  name: z.string().min(3),
  source: z.string().min(3),
  extractedSkill: z.string().min(10),
  hmkApplication: z.string().min(10),
  executionExample: z.string().min(5),
  evaluationMetric: z.string().min(5),
  resultAndLimitations: z.string().min(5),
  status: SkillStatusSchema,
  ownerNote: z.string().optional(),
  updatedAt: z.string().min(8),
});

export type SkillRecord = z.infer<typeof SkillRecordSchema>;

export const CORE_HMK_SKILL_REGISTRY: SkillRecord[] = [
  {
    id: "skill-candle-compass-pulse",
    name: "Candle-Compass Pulse Brand Signature",
    source: "HMK Owner Decision #1 (V3.0 Locked)",
    extractedSkill:
      "1.4s opening signature combining candle-heart radial expansion with 14deg compass iris lock and safe-zone lockup.",
    hmkApplication: "src/HmkBrandSignatureHook.tsx",
    executionExample: "0..42f intro + 36f outro loop bridge across all episodes",
    evaluationMetric: "IG top-bar clearance (y>=224px) & seamless loop continuity",
    resultAndLimitations: "Accepted by Owner; pairs with brand_pulse sonic cue.",
    status: "accepted",
    updatedAt: "2026-12-13",
  },
  {
    id: "skill-dynamic-enumeration",
    name: "Dynamic Enumeration (Grid -> Center Pop-out -> Dock)",
    source: "Kurzgesagt / Material Motion / HMK Owner Decision #4",
    extractedSkill:
      "Displays 2..7 options in a responsive grid, detaches active item to center at 1.38x with detail reveal, then docks back with completion mark.",
    hmkApplication: "src/HmkDynamicEnumeration.tsx",
    executionExample: "Enumerating 3 hidden signs of intimacy anxiety",
    evaluationMetric: "Zero caption overlap & active focus contrast >= 3:1",
    resultAndLimitations: "Experimental until full visual & retention QA pass.",
    status: "experimental",
    updatedAt: "2026-12-13",
  },
];

export function filterActiveSkills(registry: SkillRecord[]): SkillRecord[] {
  return registry.filter(
    (s) => s.status !== "rejected" && s.status !== "permanently_blocked"
  );
}

export function applyOwnerTasteDecision(
  registry: SkillRecord[],
  skillId: string,
  decision: "accept" | "reject" | "permanently_block",
  ownerNote?: string
): SkillRecord[] {
  return registry.map((skill) => {
    if (skill.id !== skillId) return skill;
    const nextStatus: SkillStatus =
      decision === "accept"
        ? "accepted"
        : decision === "reject"
        ? "rejected"
        : "permanently_blocked";
    return {
      ...skill,
      status: nextStatus,
      ownerNote: ownerNote ?? skill.ownerNote,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
  });
}
