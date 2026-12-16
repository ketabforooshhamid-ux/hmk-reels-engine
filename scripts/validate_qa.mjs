import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const tmpOut = "/tmp/hmk_qa_test";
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

const { ep14PeoplePleasingKnowledge } = await import(
  path.join(tmpOut, "knowledge/index.js")
);
const { ep14StoryboardPlan } = await import(
  path.join(tmpOut, "storyboard/index.js")
);
const { compileStoryboardActingClips } = await import(
  path.join(tmpOut, "acting/index.js")
);
const { compileCinematographyBundle } = await import(
  path.join(tmpOut, "cinematography/index.js")
);
const { runComprehensiveQualityAudit } = await import(
  path.join(tmpOut, "qa/index.js")
);

const ep14Cues = [
  { startSec: 0.2, endSec: 2.5, text: "اینه که به قیمتِ لِه شدنِ خودت، به همه بگی باشه و اسمشو بذاری مهربونی!" },
  { startSec: 2.7, endSec: 6.2, text: "وقتی نه گفتن برات مساوی طرد شدن باشه، مدام خودت رو سانسور می‌کنی." },
  { startSec: 6.5, endSec: 9.8, text: "اضطرابِ تایید گرفتن، قلبت رو از مرکزت دور می‌کنه." },
  { startSec: 10.1, endSec: 13.5, text: "مرز گذاشتن خودخواهی نیست؛ مراقبت از امنیتِ روانی خودته." },
];

const actingClips = compileStoryboardActingClips(ep14StoryboardPlan);
const cinematography = compileCinematographyBundle(ep14StoryboardPlan, ep14Cues);

// 1. Full 6-axis QA audit on Ep14 HMK 3.0 pipeline
const audit = runComprehensiveQualityAudit({
  episodeRef: "ep14_people_pleasing",
  knowledge: ep14PeoplePleasingKnowledge,
  storyboard: ep14StoryboardPlan,
  actingClips,
  cinematography,
  cues: ep14Cues,
  technicalSignals: {
    tscStrictPassed: true,
    regressionPassed: true,
    renderInspected: true,
    audioLufs: -14.0,
    // Test fixture isolates the passing path; real production must prove the HMK_v3 chain separately.
    voiceIdentityStatus: "OWNER_VOICE",
  },
});

assert.equal(audit.gateStatus, "PASS", `Ep14 QA audit blocked: ${JSON.stringify(audit, null, 2)}`);
assert.equal(audit.criticalCount, 0);
assert.equal(audit.axes.length, 6);
for (const axis of audit.axes) {
  assert.ok(axis.score >= 85, `Axis ${axis.axis} scored ${axis.score} < 85`);
}

// Negative voice test: a temporary TTS signal must cap Audio & Captions at 50 and BLOCK release.
const temporaryVoiceAudit = runComprehensiveQualityAudit({
  episodeRef: "ep14_temporary_voice_test",
  knowledge: ep14PeoplePleasingKnowledge,
  storyboard: ep14StoryboardPlan,
  actingClips,
  cinematography,
  cues: ep14Cues,
  technicalSignals: {
    tscStrictPassed: true,
    regressionPassed: true,
    renderInspected: true,
    audioLufs: -14.0,
    voiceIdentityStatus: "TEMPORARY_VOICE",
  },
});
const temporaryVoiceAxis = temporaryVoiceAudit.axes.find((axis) => axis.axis === "audio_captions");
assert.equal(temporaryVoiceAxis?.score, 50);
assert.equal(temporaryVoiceAxis?.passed, false);
assert.equal(temporaryVoiceAudit.gateStatus, "BLOCKED");

// 2. Negative test: critical scientific over-certainty must BLOCK even if other axes pass
const badKnowledge = {
  ...ep14PeoplePleasingKnowledge,
  scientificClaims: [
    {
      ...ep14PeoplePleasingKnowledge.scientificClaims[0],
      statement: "این تکنیک 100% همیشه بدون استثنا اضطراب را درمان می‌کند.",
    },
  ],
};
const blockedAudit = runComprehensiveQualityAudit({
  episodeRef: "ep14_bad_claim_test",
  knowledge: badKnowledge,
  storyboard: ep14StoryboardPlan,
  actingClips,
  cinematography,
  cues: ep14Cues,
});
assert.equal(blockedAudit.gateStatus, "BLOCKED");
assert.ok(blockedAudit.criticalCount >= 1);

console.log(
  `PASS: HMK 3.0 Phase 5 6-axis QA audit passed (overall=${audit.overallScore}/100, critical=${audit.criticalCount}, nonCritical=${audit.nonCriticalCount}).`
);
