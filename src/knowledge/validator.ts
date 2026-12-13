import { KnowledgeConcept, KnowledgeConceptSchema } from "./schema";

export interface KnowledgeValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  traceabilityReport: {
    sourceCount: number;
    claimCount: number;
    causalNodeCount: number;
    causalEdgeCount: number;
    metaphorCount: number;
    misconceptionGuardCount: number;
    unreferencedSourceIds: string[];
  };
}

export function validateKnowledgeConcept(
  input: unknown
): KnowledgeValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const parsed = KnowledgeConceptSchema.safeParse(input);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      errors.push(`Schema error at ${issue.path.join(".")}: ${issue.message}`);
    }
    return {
      valid: false,
      errors,
      warnings,
      traceabilityReport: {
        sourceCount: 0,
        claimCount: 0,
        causalNodeCount: 0,
        causalEdgeCount: 0,
        metaphorCount: 0,
        misconceptionGuardCount: 0,
        unreferencedSourceIds: [],
      },
    };
  }

  const concept: KnowledgeConcept = parsed.data;
  const sourceIds = new Set(concept.sources.map((s) => s.id));
  const usedSourceIds = new Set<string>();
  const nodeIds = new Set(concept.causalModel.nodes.map((n) => n.id));

  // 1. Verify scientificClaims reference valid sources
  for (const claim of concept.scientificClaims) {
    for (const sid of claim.sourceIds) {
      if (!sourceIds.has(sid)) {
        errors.push(
          `Scientific claim "${claim.id}" references unknown sourceId "${sid}".`
        );
      } else {
        usedSourceIds.add(sid);
      }
    }
  }

  // 2. Verify causalModel edges reference valid nodes and valid sources
  for (const edge of concept.causalModel.edges) {
    if (!nodeIds.has(edge.from)) {
      errors.push(
        `Causal edge "${edge.id}" references unknown source node "${edge.from}".`
      );
    }
    if (!nodeIds.has(edge.to)) {
      errors.push(
        `Causal edge "${edge.id}" references unknown target node "${edge.to}".`
      );
    }
    for (const sid of edge.sourceIds) {
      if (!sourceIds.has(sid)) {
        errors.push(
          `Causal edge "${edge.id}" references unknown sourceId "${sid}".`
        );
      } else {
        usedSourceIds.add(sid);
      }
    }
  }

  // 3. Verify visualMetaphors link to valid causal nodes and declare non-literal status
  for (const metaphor of concept.visualMetaphors) {
    if (!nodeIds.has(metaphor.targetConceptNodeId)) {
      errors.push(
        `Visual metaphor "${metaphor.id}" targets unknown causal node "${metaphor.targetConceptNodeId}".`
      );
    }
    if (metaphor.isMetaphorNotLiteralFact !== true) {
      errors.push(
        `Visual metaphor "${metaphor.id}" must set isMetaphorNotLiteralFact=true.`
      );
    }
  }

  // 4. Verify misconceptionGuards reference valid sources
  for (const guard of concept.misconceptionGuards) {
    for (const sid of guard.sourceIds) {
      if (!sourceIds.has(sid)) {
        errors.push(
          `Misconception guard "${guard.id}" references unknown sourceId "${sid}".`
        );
      } else {
        usedSourceIds.add(sid);
      }
    }
  }

  const unreferencedSourceIds = concept.sources
    .map((s) => s.id)
    .filter((id) => !usedSourceIds.has(id));

  if (unreferencedSourceIds.length > 0) {
    warnings.push(
      `Unused sourceIds declared: ${unreferencedSourceIds.join(", ")}.`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    traceabilityReport: {
      sourceCount: concept.sources.length,
      claimCount: concept.scientificClaims.length,
      causalNodeCount: concept.causalModel.nodes.length,
      causalEdgeCount: concept.causalModel.edges.length,
      metaphorCount: concept.visualMetaphors.length,
      misconceptionGuardCount: concept.misconceptionGuards.length,
      unreferencedSourceIds,
    },
  };
}
