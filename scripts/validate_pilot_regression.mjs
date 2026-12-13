import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const tmpOut = "/tmp/hmk_pilot_test";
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
        jsx: "react-jsx",
        esModuleInterop: true,
        strict: true,
        types: [],
        outDir: tmpOut,
        rootDir: path.join(repoRoot, "src"),
      },
      include: [
        path.join(repoRoot, "src/knowledge/**/*.ts"),
        path.join(repoRoot, "src/storyboard/**/*.ts"),
        path.join(repoRoot, "src/acting/**/*.ts"),
        path.join(repoRoot, "src/cinematography/**/*.ts"),
        path.join(repoRoot, "src/qa/**/*.ts"),
        path.join(repoRoot, "src/types/**/*.d.ts"),
      ],
    },
    null,
    2
  )
);

execFileSync("npx", ["tsc", "-p", tmpTsconfig], { stdio: "inherit" });

const { ep14PeoplePleasingKnowledge, validateKnowledgeConcept } = await import(
  path.join(tmpOut, "knowledge/index.js")
);
const { ep14StoryboardPlan, validateStoryboard } = await import(
  path.join(tmpOut, "storyboard/index.js")
);
const { compileStoryboardActingClips, validateActingTimeline } = await import(
  path.join(tmpOut, "acting/index.js")
);
const { compileCinematographyBundle } = await import(
  path.join(tmpOut, "cinematography/index.js")
);
const { runComprehensiveQualityAudit } = await import(
  path.join(tmpOut, "qa/index.js")
);

const pilotCues = [
  { startSec: 0.2, endSec: 3.4, text: "اینه که به قیمتِ لِه شدنِ خودت، به همه بگی باشه و اسمشو بذاری مهربونی!", emphasis: true },
  { startSec: 14.0, endSec: 18.2, text: "وقتی نه گفتن برات مساوی طرد شدن باشه، مدام خودت رو سانسور می‌کنی." },
  { startSec: 25.0, endSec: 29.5, text: "اضطرابِ تایید گرفتن، قلبت رو از مرکزت دور می‌کنه." },
  { startSec: 42.0, endSec: 47.5, text: "مرز گذاشتن خودخواهی نیست؛ مراقبت از امنیتِ روانی خودته.", emphasis: true },
];

// End-to-End HMK 3.0 Pipeline Check (Phases 1 -> 2 -> 3 -> 4 -> 5)
const kRes = validateKnowledgeConcept(ep14PeoplePleasingKnowledge);
assert.equal(kRes.valid, true);

const sbRes = validateStoryboard(ep14StoryboardPlan, ep14PeoplePleasingKnowledge);
assert.equal(sbRes.valid, true);

const actingClips = compileStoryboardActingClips(ep14StoryboardPlan);
const actRes = validateActingTimeline(actingClips);
assert.equal(actRes.valid, true);

const cineBundle = compileCinematographyBundle(ep14StoryboardPlan, pilotCues);
assert.equal(cineBundle.framingProfiles.length, ep14StoryboardPlan.scenes.length);

const qaAudit = runComprehensiveQualityAudit({
  episodeRef: "pilot_hmk3_ep14",
  knowledge: ep14PeoplePleasingKnowledge,
  storyboard: ep14StoryboardPlan,
  actingClips,
  cinematography: cineBundle,
  cues: pilotCues,
  technicalSignals: {
    tscStrictPassed: true,
    regressionPassed: true,
    renderInspected: true,
    audioLufs: -14.0,
  },
});

assert.equal(qaAudit.gateStatus, "PASS");
assert.equal(qaAudit.criticalCount, 0);

console.log(
  `PASS: End-to-end HMK 3.0 Pilot pipeline verified (overall=${qaAudit.overallScore}/100, scenes=${sbRes.metrics.sceneCount}, clips=${actingClips.length}).`
);
