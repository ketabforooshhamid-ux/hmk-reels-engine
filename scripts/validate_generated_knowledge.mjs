import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const manifestPath = process.argv[2] || "content/build_manifest.json";
const repoRoot = process.cwd();
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const files = [...new Set((manifest.jobs || []).map((job) => job.knowledge_file).filter(Boolean))];
if (!files.length) throw new Error("BLOCKED: every generated topic must include a scientific knowledge file.");

const tmpOut = "/tmp/hmk_generated_knowledge";
fs.rmSync(tmpOut, { recursive: true, force: true });
fs.mkdirSync(tmpOut, { recursive: true });
fs.symlinkSync(path.join(repoRoot, "node_modules"), path.join(tmpOut, "node_modules"));

const tsconfig = path.join(tmpOut, "tsconfig.json");
fs.writeFileSync(tsconfig, JSON.stringify({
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
}, null, 2));

execFileSync("npx", ["tsc", "-p", tsconfig], { stdio: "inherit" });
const { validateKnowledgeConcept } = await import(path.join(tmpOut, "index.js"));

for (const file of files) {
  if (!fs.existsSync(file)) throw new Error("BLOCKED: scientific knowledge file missing: " + file);
  const knowledge = JSON.parse(fs.readFileSync(file, "utf8"));
  const result = validateKnowledgeConcept(knowledge);
  if (!result.valid) {
    throw new Error("BLOCKED: scientific knowledge invalid in " + file + ":\n" + result.errors.join("\n"));
  }
  if (result.traceabilityReport.unreferencedSourceIds.length) {
    throw new Error("BLOCKED: unused sources in " + file + ": " + result.traceabilityReport.unreferencedSourceIds.join(", "));
  }
  console.log("PASS_KNOWLEDGE:", file, JSON.stringify(result.traceabilityReport));
}
console.log("PASS: all generated scientific briefs satisfy HMK schema and source-to-claim traceability.");
