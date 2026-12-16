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
  if (!Array.isArray(knowledge.sources) || knowledge.sources.length < 2) {
    throw new Error("BLOCKED: at least two research sources are required in " + file);
  }
  for (const source of knowledge.sources) {
    const url = new URL(source.url);
    if (url.hostname !== "doi.org" && url.hostname !== "www.doi.org") {
      throw new Error("BLOCKED: research source must resolve through DOI for independent verification: " + source.url);
    }
    const doi = decodeURIComponent(url.pathname.replace(/^\//, ""));
    if (!/^10\.\d{4,9}\/[^\s]+$/.test(doi) || /example|xxxx|placeholder/i.test(doi)) {
      throw new Error("BLOCKED: invalid or placeholder DOI: " + doi);
    }
    let response = null;
    let lastNetworkError = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        response = await fetch("https://api.crossref.org/works/doi/" + doi, {
          headers: { "User-Agent": "HMK-Reels-Engine/1.0 (scientific-reference-verification)" },
          signal: AbortSignal.timeout(20000),
        });
        if (response.ok) break;
        if (![429, 500, 502, 503, 504].includes(response.status)) {
          throw new Error("Crossref DOI lookup returned HTTP " + response.status);
        }
        lastNetworkError = "HTTP " + response.status;
      } catch (error) {
        lastNetworkError = String(error);
      }
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)));
    }
    if (!response || !response.ok) {
      throw new Error("BLOCKED: Crossref could not verify DOI " + doi + " after retries: " + lastNetworkError);
    }
    const metadata = (await response.json()).message;
    const years = [
      ...(metadata["published-print"]?.["date-parts"] || []),
      ...(metadata["published-online"]?.["date-parts"] || []),
      ...(metadata.published?.["date-parts"] || []),
      ...(metadata.issued?.["date-parts"] || []),
    ].map((parts) => Number(parts[0]));
    if (!years.includes(Number(source.year))) {
      throw new Error("BLOCKED: year mismatch for DOI " + doi + "; supplied=" + source.year + ", Crossref=" + years.join(","));
    }
    const title = (metadata.title || [""])[0].toLowerCase().replace(/[^a-z0-9 ]/g, " ");
    const citation = String(source.citation || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ");
    const titleTokens = title.split(/\s+/).filter((token) => token.length > 3);
    const matched = titleTokens.filter((token) => citation.includes(token)).length;
    if (titleTokens.length && matched / titleTokens.length < 0.5) {
      throw new Error("BLOCKED: supplied citation title does not match Crossref metadata for DOI " + doi);
    }
    const firstFamily = metadata.author?.[0]?.family?.toLowerCase();
    const authorText = String(source.authors || "").toLowerCase();
    if (firstFamily && !authorText.includes(firstFamily)) {
      throw new Error("BLOCKED: first-author mismatch for DOI " + doi + "; Crossref=" + firstFamily);
    }
    console.log("PASS_DOI:", doi, "year", source.year, "title", (metadata.title || [""])[0]);
  }
  if (result.traceabilityReport.unreferencedSourceIds.length) {
    throw new Error("BLOCKED: unused sources in " + file + ": " + result.traceabilityReport.unreferencedSourceIds.join(", "));
  }
  console.log("PASS_KNOWLEDGE:", file, JSON.stringify(result.traceabilityReport));
}
console.log("PASS: all generated scientific briefs satisfy HMK schema and source-to-claim traceability.");
