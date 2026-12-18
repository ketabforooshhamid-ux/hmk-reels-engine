import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const tmpOut = "/tmp/hmk_storyboard_test";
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
        rootDir: path.join(repoRoot, "src"),
      },
      include: [
        path.join(repoRoot, "src/knowledge/**/*.ts"),
        path.join(repoRoot, "src/storyboard/**/*.ts"),
      ],
    },
    null,
    2
  )
);

execFileSync("npx", ["tsc", "-p", tmpTsconfig], { stdio: "inherit" });

const { validateStoryboard, ep14StoryboardPlan } = await import(
  path.join(tmpOut, "storyboard/index.js")
);
const { ep14PeoplePleasingKnowledge } = await import(
  path.join(tmpOut, "knowledge/index.js")
);

// 1. Validate Ep14 4-scene storyboard against Phase 1 KnowledgeConcept
const res = validateStoryboard(ep14StoryboardPlan, ep14PeoplePleasingKnowledge);
console.log("Ep14 Storyboard Validation Report:", JSON.stringify(res, null, 2));
assert.equal(res.valid, true, `Expected valid=true, got errors: ${res.errors.join("; ")}`);
assert.equal(res.metrics.sceneCount, 4);

// 2. Verify non-fixed scene flexibility (e.g., 5 scenes)
const fiveScenePlan = structuredClone(ep14StoryboardPlan);
fiveScenePlan.scenes[3].endSec = 43.0;
fiveScenePlan.scenes[3].durationSec = 5.5;
const fifthScene = structuredClone(fiveScenePlan.scenes[3]);
fifthScene.sceneId = "ep14-scene-5-cta";
fifthScene.index = 4;
fifthScene.startSec = 43.0;
fifthScene.endSec = 48.83;
fifthScene.durationSec = 5.83;
fiveScenePlan.scenes.push(fifthScene);
const resFive = validateStoryboard(fiveScenePlan, ep14PeoplePleasingKnowledge);
assert.equal(resFive.valid, true, "Expected 5-scene flexible storyboard to pass");
assert.equal(resFive.metrics.sceneCount, 5);

// 3. Negative test: >4 words in kineticPunchTextFa must fail Dual-Channel gate
const tooManyWords = structuredClone(ep14StoryboardPlan);
tooManyWords.scenes[0].subtitles.kineticPunchTextFa = "یک دو سه چهار پنج شش";
const resWords = validateStoryboard(tooManyWords, ep14PeoplePleasingKnowledge);
assert.equal(resWords.valid, false, "Expected >4 kinetic words to fail validation");

// 4. Negative test: unknown knowledgeNodeId must fail cross-phase traceability
const badNode = structuredClone(ep14StoryboardPlan);
badNode.scenes[0].knowledgeNodeIds = ["node-does-not-exist"];
const resBadNode = validateStoryboard(badNode, ep14PeoplePleasingKnowledge);
assert.equal(resBadNode.valid, false, "Expected unknown knowledgeNodeId to fail validation");

console.log("PASS: All HMK 3.0 Phase 2 Storyboard Intelligence gates passed.");
