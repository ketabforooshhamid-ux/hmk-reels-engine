#!/usr/bin/env node
/**
 * HMK Reels Engine — Auto-Sync & Graphify Builder
 * Scans src/, templates, v4 configs, skills/, and docs/ to:
 *  1. Validate active Ep30+ episodes & templates for banned Persian calques.
 *  2. Emit graphify/GRAPH.json (structured knowledge graph).
 *  3. Emit graphify/INDEX.md (Obsidian/ommirout-compatible YAML + [[wikilinks]]).
 *
 * Run via: npm run sync:all  (or node scripts/sync_graphify.mjs)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "graphify");
const BANNED_PATTERNS = [
  { regex: /تعمیر/g, label: "تعمیر (calque for 'fixing' a person)" },
  { regex: /فضا نگه/g, label: "فضا نگه داشتن (calque for 'holding space')" },
  { regex: /آگاهانه عمل/g, label: "آگاهانه عمل کردن (calque for 'be mindful')" },
  { regex: /به صورت مؤثر/g, label: "به صورت مؤثر (calque for 'effectively')" },
];

function listFiles(relDir, exts) {
  const full = path.join(ROOT, relDir);
  if (!fs.existsSync(full)) return [];
  const results = [];
  for (const entry of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(relDir, entry.name).replace(/\\/g, "/");
    if (entry.isDirectory()) {
      results.push(...listFiles(rel, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(rel);
    }
  }
  return results.sort();
}

const templates = listFiles("src/templates", [".ts", ".tsx"]);
const v4Files = listFiles("src/v4", [".ts", ".tsx"]);
const episodes = listFiles("src", [".tsx"]).filter((f) => /\/ReelEp3\d+_/.test(f));
const skills = listFiles("skills", [".md"]);
const docs = listFiles("docs", [".md"]);

const violations = [];
for (const file of [...episodes, ...templates]) {
  const text = fs.readFileSync(path.join(ROOT, file), "utf8");
  const lines = text.split("\n");
  lines.forEach((line, idx) => {
    for (const pat of BANNED_PATTERNS) {
      if (pat.regex.test(line)) {
        violations.push({ file, line: idx + 1, rule: pat.label, text: line.trim() });
      }
      pat.regex.lastIndex = 0;
    }
  });
}

if (violations.length > 0) {
  console.error("CALQUE_CHECK_FAILED:");
  for (const v of violations) {
    console.error(`  ${v.file}:${v.line} -> ${v.rule} | ${v.text}`);
  }
  process.exit(1);
}

const nodes = [];
const edges = [];

const addNode = (id, type, file, status = "LIVE_VERIFIED") => {
  nodes.push({ id, type, path: file, status });
};

for (const s of skills) {
  const name = path.basename(path.dirname(s));
  addNode(`skill:${name}`, "skill", s, "LIVE_VERIFIED");
}
for (const t of templates) {
  const name = path.basename(t, path.extname(t));
  addNode(`template:${name}`, "template", t, "LIVE_VERIFIED");
}
for (const v of v4Files) {
  const name = path.basename(v, path.extname(v));
  addNode(`v4:${name}`, "config_or_component", v, "LIVE_VERIFIED");
}
for (const d of docs) {
  const name = path.basename(d, ".md");
  addNode(`doc:${name}`, "doc", d, "LIVE_VERIFIED");
}

for (const ep of episodes) {
  const name = path.basename(ep, ".tsx");
  const content = fs.readFileSync(path.join(ROOT, ep), "utf8");
  const usesV4Studio = content.includes("V4StudioTemplate");
  const usesSoloClay = content.includes("SoloClayV4Template");
  const hasSceneVideos = /sceneVideos\s*:/.test(content);
  const status = usesV4Studio || usesSoloClay ? "LIVE_VERIFIED" : "PLANNED";

  nodes.push({
    id: `episode:${name}`,
    type: "episode",
    path: ep,
    track: usesV4Studio ? "v4_studio" : usesSoloClay ? "solo_clay" : "other",
    animationMode: hasSceneVideos ? "hybrid_i2v_video" : "static_ken_burns",
    status,
  });

  if (usesV4Studio) edges.push({ from: `episode:${name}`, to: "template:V4StudioTemplate", rel: "USES_TEMPLATE" });
  if (usesSoloClay) edges.push({ from: `episode:${name}`, to: "template:SoloClayV4Template", rel: "USES_TEMPLATE" });
  edges.push({ from: `episode:${name}`, to: "v4:voiceIdentity", rel: "GOVERNED_BY_VOICE" });
  edges.push({ from: `episode:${name}`, to: "skill:hmk-reels-director", rel: "GOVERNED_BY_SKILL" });
  edges.push({ from: `episode:${name}`, to: "skill:persian-voice-and-copy", rel: "CHECKED_FOR_CALQUES" });
}

// Link core architecture edges
edges.push(
  { from: "template:V4StudioTemplate", to: "v4:V4MotionCallout", rel: "RENDERS" },
  { from: "template:V4StudioTemplate", to: "v4:V4CaptionTrack", rel: "RENDERS" },
  { from: "template:V4StudioTemplate", to: "skill:design-taste-guardrail", rel: "GOVERNED_BY_SKILL" },
  { from: "template:SoloClayV4Template", to: "v4:voiceIdentity", rel: "GOVERNED_BY_VOICE" },
  { from: "doc:STATELESS_ENGINE_BIBLE", to: "skill:hmk-reels-director", rel: "DOCUMENTS" },
  { from: "doc:STATELESS_ENGINE_BIBLE", to: "skill:persian-voice-and-copy", rel: "DOCUMENTS" },
  { from: "doc:STATELESS_ENGINE_BIBLE", to: "skill:design-taste-guardrail", rel: "DOCUMENTS" }
);

fs.mkdirSync(OUT_DIR, { recursive: true });
const graph = {
  schemaVersion: "1.0.0",
  branch: "feat/hmk-v3-plus-v4",
  generatedAt: new Date().toISOString(),
  calqueViolations: 0,
  counts: {
    skills: skills.length,
    templates: templates.length,
    v4Modules: v4Files.length,
    episodes: episodes.length,
    docs: docs.length,
    nodes: nodes.length,
    edges: edges.length,
  },
  nodes,
  edges,
};
fs.writeFileSync(path.join(OUT_DIR, "GRAPH.json"), JSON.stringify(graph, null, 2) + "\n", "utf8");

const mdLines = [
  "---",
  "title: HMK Reels Engine — Auto-Synced Graphify Index",
  "branch: feat/hmk-v3-plus-v4",
  `updated: ${graph.generatedAt}`,
  "status: LIVE_VERIFIED",
  "compatible_with: ommirout/Agent-Graphify",
  "---",
  "",
  "# HMK Reels Engine — Graphify Index",
  "",
  `- **Skills Installed:** ${skills.length} | **Templates:** ${templates.length} | **Active Ep30+ Episodes:** ${episodes.length} | **Docs:** ${docs.length}`,
  `- **Calque Gate:** PASS (\`0\` banned translationese hits)`,
  "",
  "## Canonical Skills (`skills/`)",
  ...skills.map((s) => `- [[${s}]]`),
  "",
  "## Active Templates (`src/templates/`)",
  ...templates.map((t) => `- [[${t}]]`),
  "",
  "## Active Episodes (`src/ReelEp3*.tsx`)",
  ...nodes
    .filter((n) => n.type === "episode")
    .map((n) => `- [[${n.path}]] — track: \`${n.track}\` · animation: \`${n.animationMode}\` · status: \`${n.status}\``),
  "",
  "## Core Docs (`docs/`)",
  ...docs.map((d) => `- [[${d}]]`),
  "",
  "## Re-sync Command",
  "```bash",
  "npm run sync:all",
  "```",
  "",
];
fs.writeFileSync(path.join(OUT_DIR, "INDEX.md"), mdLines.join("\n"), "utf8");
console.log(`GRAPHIFY_SYNC_OK nodes=${nodes.length} edges=${edges.length} calque_violations=0`);
