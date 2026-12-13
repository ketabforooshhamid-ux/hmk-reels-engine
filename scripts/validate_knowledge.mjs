import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const tmpOut = "/tmp/hmk_knowledge_test";
fs.rmSync(tmpOut, { recursive: true, force: true });
fs.mkdirSync(tmpOut, { recursive: true });
fs.symlinkSync(path.join(repoRoot, "node_modules"), path.join(tmpOut, "node_modules"));

const tmpTsconfig = path.join(tmpOut, "tsconfig.json");
fs.writeFileSync(
  tmpTsconfig,
  JSON.stringify(
    {
      compilerOptions: {
        target: "ES2022",
        module: "commonjs",
        moduleResolution: "node",
        esModuleInterop: true,
        strict: true,
        types: [],
        outDir: tmpOut,
        rootDir: path.join(repoRoot, "src/knowledge"),
      },
      include: [path.join(repoRoot, "src/knowledge/**/*.ts")],
    },
    null,
    2
  )
);

execFileSync("npx", ["tsc", "-p", tmpTsconfig], { stdio: "inherit" });

const {
  validateKnowledgeConcept,
  ep14PeoplePleasingKnowledge,
} = await import(path.join(tmpOut, "index.js"));

// 1. Validate the practical Ep14 example
const res = validateKnowledgeConcept(ep14PeoplePleasingKnowledge);
console.log("Ep14 Knowledge Validation Report:", JSON.stringify(res, null, 2));
assert.equal(res.valid, true, `Expected valid=true, got errors: ${res.errors.join("; ")}`);
assert.equal(res.traceabilityReport.unreferencedSourceIds.length, 0);

// 2. Negative test: broken sourceId must fail traceability gate
const brokenSource = structuredClone(ep14PeoplePleasingKnowledge);
brokenSource.scientificClaims[0].sourceIds = ["nonexistent-source"];
const resBrokenSource = validateKnowledgeConcept(brokenSource);
assert.equal(resBrokenSource.valid, false, "Expected broken sourceId to fail validation");

// 3. Negative test: metaphor without isMetaphorNotLiteralFact=true must fail separation gate
const brokenMetaphor = structuredClone(ep14PeoplePleasingKnowledge);
brokenMetaphor.visualMetaphors[0].isMetaphorNotLiteralFact = false;
const resBrokenMetaphor = validateKnowledgeConcept(brokenMetaphor);
assert.equal(resBrokenMetaphor.valid, false, "Expected literalized metaphor to fail validation");

console.log("PASS: All HMK 3.0 Phase 1 knowledge validation & separation gates passed.");
