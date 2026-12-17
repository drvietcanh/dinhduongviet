import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const reportPath = path.join(root, "test-results", "data-consistency.json");
const apiFiles = [
  "foods-slim.json",
  "foods-full.json",
  "recipes-slim.json",
  "search-index.json",
  "vietnam-foods.json",
  "vietnamese-nutrition-needs-2026.json",
  "vn-crossref.json",
];

function hashFile(filePath) {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex").toUpperCase();
}

function listJsonFiles(dirPath) {
  if (!existsSync(dirPath)) return [];
  return readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .map((entry) => entry.name)
    .sort();
}

function checkPair(label, publicPath, distPath) {
  const publicExists = existsSync(publicPath);
  const distExists = existsSync(distPath);
  const publicHash = publicExists ? hashFile(publicPath) : null;
  const distHash = distExists ? hashFile(distPath) : null;

  return {
    file: label,
    publicExists,
    distExists,
    publicHash,
    distHash,
    matches: publicExists && distExists && publicHash === distHash,
  };
}

const checks = apiFiles.map((fileName) =>
  checkPair(
    fileName,
    path.join(root, "public", "api", fileName),
    path.join(root, "dist", "api", fileName),
  ),
);

const publicShardDir = path.join(root, "public", "api", "vietnam-nutrients");
const distShardDir = path.join(root, "dist", "api", "vietnam-nutrients");
const publicShards = listJsonFiles(publicShardDir);
const distShards = listJsonFiles(distShardDir);
const allShards = [...new Set([...publicShards, ...distShards])].sort();

const shardChecks = allShards.map((fileName) =>
  checkPair(
    `vietnam-nutrients/${fileName}`,
    path.join(publicShardDir, fileName),
    path.join(distShardDir, fileName),
  ),
);

const extraFailures = [];
if (publicShards.length === 0) {
  extraFailures.push("public/api/vietnam-nutrients/ has no JSON shard files.");
}
if (publicShards.length !== distShards.length) {
  extraFailures.push(
    `Shard count mismatch: public/api/vietnam-nutrients has ${publicShards.length} JSON files, dist/api/vietnam-nutrients has ${distShards.length}.`,
  );
}
if (existsSync(path.join(root, "public", "api", "vietnam-nutrients.json"))) {
  extraFailures.push("Legacy monolithic public/api/vietnam-nutrients.json should not exist.");
}
if (existsSync(path.join(root, "dist", "api", "vietnam-nutrients.json"))) {
  extraFailures.push("Legacy monolithic dist/api/vietnam-nutrients.json should not exist.");
}

const allChecks = [...checks, ...shardChecks];
const failures = allChecks.filter((check) => !check.matches);
const report = {
  generatedAt: new Date().toISOString(),
  filesChecked: allChecks.length,
  apiFilesChecked: checks.length,
  publicShardCount: publicShards.length,
  distShardCount: distShards.length,
  failures: failures.length + extraFailures.length,
  extraFailures,
  checks: allChecks,
};

mkdirSync(path.dirname(reportPath), { recursive: true });
writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf8");

console.log("Data consistency report written:", path.relative(root, reportPath));
console.log(`Checked ${checks.length} API files + ${shardChecks.length} vietnam-nutrients shards (public=${publicShards.length}, dist=${distShards.length}).`);
for (const check of allChecks) {
  const status = check.matches ? "OK" : "FAIL";
  console.log(`${status} ${check.file}`);
}

if (failures.length > 0 || extraFailures.length > 0) {
  console.error("Data consistency failed:");
  for (const failure of failures) {
    console.error(`- ${failure.file}: publicExists=${failure.publicExists}, distExists=${failure.distExists}, publicHash=${failure.publicHash}, distHash=${failure.distHash}`);
  }
  for (const msg of extraFailures) {
    console.error(`- ${msg}`);
  }
  process.exit(1);
}
