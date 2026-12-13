import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const tmpOut = "/tmp/hmk_pilot_test";
fs.rmSync(tmpOut, { recursive: true, force: true });
fs.mkdirSync(tmpOut, { recursive: true });
fs.symlinkSync(path.join(repoRoot, "node_modules"), path.join(tmpOut, "node_modules"));

// 1. Actually execute `npm run build` (tsc --noEmit with strict: true)
const buildRes = spawnSync("npm", ["run", "build"], {
  cwd: repoRoot,
  encoding: "utf-8",
});
const tscStrictPassed = buildRes.status === 0;
assert.equal(
  tscStrictPassed,
  true,
  `npm run build failed:\n${buildRes.stdout}\n${buildRes.stderr}`
);

// 2. Actually execute mechanical QA & audio/LUFS regression on existing episodes
const regressionTargets = [
  {
    tsx: "src/ReelEp8_LoveBombing_60s.tsx",
    wav: "public/audio/ep08_mix.wav",
    sfx: "",
  },
  {
    tsx: "src/ReelEp13_ProtestBehavior_60s.tsx",
    wav: "public/audio/ep13_mix.wav",
    sfx: "",
  },
  {
    tsx: "src/ReelEp14_PeoplePleasing_60s.tsx",
    wav: "public/audio/ep14_mix.wav",
    sfx: "src/ep14_people_pleasing_sfx_cues.json",
  },
  {
    tsx: "src/ReelEp15_FortuneTelling_60s.tsx",
    wav: "public/audio/ep15_mix.wav",
    sfx: "",
  },
];

const regressionResults = [];
for (const t of regressionTargets) {
  const args = ["scripts/qa_gate.py", t.tsx, "--v3", "--audio-wav", t.wav];
  if (t.sfx) args.push("--sfx-cues", t.sfx);
  const res = spawnSync("python3", args, { cwd: repoRoot, encoding: "utf-8" });
  regressionResults.push({
    episode: t.tsx,
    passed: res.status === 0,
    output: (res.stdout || "").trim(),
  });
}
const regressionPassed = regressionResults.every((r) => r.passed);
assert.equal(
  regressionPassed,
  true,
  `Regression failed:\n${JSON.stringify(regressionResults, null, 2)}`
);

// 3. Measure real integrated LUFS of public/audio/ep14_mix.wav via ffmpeg ebur128
const eburRes = spawnSync(
  "ffmpeg",
  ["-i", "public/audio/ep14_mix.wav", "-af", "ebur128=peak=true", "-f", "null", "-"],
  { cwd: repoRoot, encoding: "utf-8" }
);
const lufsMatches = [...(eburRes.stderr || "").matchAll(/I:\s*([-0-9.]+)\s*LUFS/g)];
const measuredEp14Lufs =
  lufsMatches.length > 0 ? Number(lufsMatches[lufsMatches.length - 1][1]) : undefined;
assert.ok(
  measuredEp14Lufs !== undefined && Number.isFinite(measuredEp14Lufs),
  "Failed to measure real LUFS from public/audio/ep14_mix.wav"
);

// 4. Verify real rendered pilot frame artifact (never assume true without file evidence)
const pilotSampleFramePath = "/tmp/p6_pilot_f760.png";
if (!fs.existsSync(pilotSampleFramePath)) {
  execFileSync(
    "npx",
    ["remotion", "still", "src/index.ts", "Pilot-Hmk3-Ep14", pilotSampleFramePath, "--frame=760"],
    { cwd: repoRoot, stdio: "inherit" }
  );
}
const frameStat = fs.existsSync(pilotSampleFramePath)
  ? fs.statSync(pilotSampleFramePath)
  : null;
const automatedRenderArtifactPresent = Boolean(frameStat && frameStat.size > 10_000);
assert.equal(
  automatedRenderArtifactPresent,
  true,
  `Pilot render artifact missing or invalid at ${pilotSampleFramePath}`
);

// 5. Compile HMK 3.0 TypeScript pipeline modules & run 6-axis QA audit with REAL signals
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
    tscStrictPassed,
    regressionPassed,
    renderInspected: automatedRenderArtifactPresent,
    audioLufs: measuredEp14Lufs,
  },
});

assert.equal(qaAudit.gateStatus, "PASS");
assert.equal(qaAudit.criticalCount, 0);

const report = {
  status: "PASS",
  overallScore: qaAudit.overallScore,
  tscStrictPassed,
  regressionPassed,
  regressionEpisodes: regressionResults.map((r) => ({ episode: r.episode, passed: r.passed })),
  measuredEp14AudioLufs: measuredEp14Lufs,
  automatedRenderArtifact: {
    path: pilotSampleFramePath,
    bytes: frameStat?.size ?? 0,
    verified: automatedRenderArtifactPresent,
  },
  pilotAudioStatus: "SYNTHETIC_ENVELOPE_STRUCTURAL_ONLY (PilotHmk3Ep14.tsx uses Math.sin syntheticEnvelope; real WAV is wired in ReelEp14_PeoplePleasing_60s.tsx)",
  humanReviewRequired: [
    "Human visual & motion inspection of full rendered Pilot-Hmk3-Ep14 video",
    "Human audio listening & voice-SFX sync review on real WAV mix",
    "Owner final Merge approval for feat/hmk-3.0 -> main",
  ],
};

console.log(JSON.stringify(report, null, 2));
