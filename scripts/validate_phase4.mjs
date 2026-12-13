import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const tmpOut = "/tmp/hmk_phase4_test";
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
        path.join(repoRoot, "src/cinematography/**/*.ts"),
        path.join(repoRoot, "src/types/**/*.d.ts"),
      ],
    },
    null,
    2
  )
);

execFileSync("npx", ["tsc", "-p", tmpTsconfig], { stdio: "inherit" });

const {
  compileCinematographyBundle,
  compileFramingToCameraCuts,
  evaluateFramingAtFrame,
  validateSoundNarrativePlan,
} = await import(path.join(tmpOut, "cinematography/index.js"));
const { ep14StoryboardPlan } = await import(
  path.join(tmpOut, "storyboard/index.js")
);

const sampleCues = [
  { startSec: 0.2, endSec: 2.5, text: "چرا همیشه قبل از «نه» گفتن مکث می‌کنی؟", emphasis: true },
  { startSec: 2.6, endSec: 5.2, text: "چون قلبت هنوز بین امنیت و تایید گیر افتاده." },
  { startSec: 5.4, endSec: 7.8, text: "وقتی مرزت رو ببینی، فشار فروکش می‌کنه." },
  { startSec: 8.0, endSec: 9.8, text: "نقطه شروع: تست رایگان در hamidhmk.ir", emphasis: true },
];

// 1. Compile full Phase 4 bundle from Phase 2 ep14StoryboardPlan
const bundle = compileCinematographyBundle(ep14StoryboardPlan, sampleCues);
assert.equal(bundle.framingProfiles.length, ep14StoryboardPlan.scenes.length);
assert.equal(bundle.editorialBeats.length, ep14StoryboardPlan.scenes.length);
assert.ok(bundle.soundPlan.events.length >= 1);

// 2. Verify V3.1 zero-sudden-zoom constraint (max zoom delta per scene <= 0.05)
for (const profile of bundle.framingProfiles) {
  const delta = Math.abs(profile.zoomTo - profile.zoomFrom);
  assert.ok(delta <= 0.05, `Scene ${profile.sceneId} zoom delta ${delta} exceeds V3.1 gentle drift`);
}

// 3. Verify CameraCut compilation & smooth within-scene framing
const cuts = compileFramingToCameraCuts(bundle.framingProfiles);
assert.equal(cuts.length, bundle.framingProfiles.length);
const fMid = evaluateFramingAtFrame(45, bundle.framingProfiles);
assert.ok(Number.isFinite(fMid.zoom) && fMid.zoom >= 0.88 && fMid.zoom <= 1.25);

// 4. Verify editorial pre-cue lead (4-6 frames) and loop-bridge on final scene
for (const beat of bundle.editorialBeats) {
  assert.ok(beat.preCueLeadFrames >= 4 && beat.preCueLeadFrames <= 6);
}
assert.equal(bundle.editorialBeats[bundle.editorialBeats.length - 1].loopBridgeReady, true);

// 5. Verify SoundNarrativePlan cueIndex bounds & silenceDrops
const soundCheck = validateSoundNarrativePlan(
  bundle.soundPlan,
  sampleCues,
  ep14StoryboardPlan.totalDurationSec
);
assert.equal(soundCheck.valid, true, `Sound narrative invalid: ${soundCheck.errors.join("; ")}`);

// 6. Negative test: out-of-bounds cueIndex must fail validation
const badSound = {
  ...bundle.soundPlan,
  events: [...bundle.soundPlan.events, { cueIndex: 99, type: "ui_tick", anchor: "start", offsetSec: 0, gain: 0.4, narrativeReason: "bad test" }],
};
const badCheck = validateSoundNarrativePlan(badSound, sampleCues, ep14StoryboardPlan.totalDurationSec);
assert.equal(badCheck.valid, false);

console.log("PASS: All HMK 3.0 Phase 4 Cinematography, Editing & Sound Narrative tests passed.");
