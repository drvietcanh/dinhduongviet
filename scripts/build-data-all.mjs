import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import path from "node:path";

const root = process.cwd();

function syncJsonDir(srcDir, destDir, removeAllStaleFiles = false) {
  mkdirSync(destDir, { recursive: true });
  const srcFiles = existsSync(srcDir)
    ? readdirSync(srcDir, { withFileTypes: true })
        .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
        .map((entry) => entry.name)
        .sort()
    : [];
  const srcSet = new Set(srcFiles);

  let removed = 0;
  for (const entry of readdirSync(destDir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    const isTarget = removeAllStaleFiles || entry.name.endsWith(".json");
    if (isTarget && !srcSet.has(entry.name)) {
      rmSync(path.join(destDir, entry.name));
      removed += 1;
    }
  }

  for (const fileName of srcFiles) {
    copyFileSync(path.join(srcDir, fileName), path.join(destDir, fileName));
  }

  return { copied: srcFiles.length, removed };
}

function syncPublicDataToDist() {
  const publicDir = path.join(root, "public");
  const distDir = path.join(root, "dist");
  mkdirSync(distDir, { recursive: true });

  const rootFiles = ["_redirects", "ingredient-map.json"];
  for (const fileName of rootFiles) {
    const srcPath = path.join(publicDir, fileName);
    if (!existsSync(srcPath)) {
      throw new Error(`Expected regenerated file missing: public/${fileName}`);
    }
    copyFileSync(srcPath, path.join(distDir, fileName));
  }

  const apiResult = syncJsonDir(path.join(publicDir, "api"), path.join(distDir, "api"), false);
  const shardResult = syncJsonDir(
    path.join(publicDir, "api", "vietnam-nutrients"),
    path.join(distDir, "api", "vietnam-nutrients"),
    true,
  );

  console.log(
    `[data:all] Synced to dist/: ${rootFiles.length} root files, ${apiResult.copied} api JSON files (${apiResult.removed} stale removed), ${shardResult.copied} vietnam-nutrients shards (${shardResult.removed} stale removed).`,
  );
}

const steps = [
  { cmd: "node", args: ["scripts/build-redirects.mjs"], label: "Generate public/_redirects from src/data/redirects.mjs" },
  { cmd: "npm", args: ["run", "data:vietnam"], label: "Export Vietnam nutrition API files" },
  { cmd: "npm", args: ["run", "build:astro"], label: "Build Astro site and generate dist/api-foods.json & dist/api-recipes.json" },
  { cmd: "npm", args: ["run", "data:foods-slim"], label: "Build public/api/foods-slim.json from dist/api-foods.json" },
  { cmd: "npm", args: ["run", "data:foods-full"], label: "Build public/api/foods-full.json from dist/api-foods.json" },
  { cmd: "node", args: ["scripts/build-recipes-slim.mjs"], label: "Build public/api/recipes-slim.json from dist/api-recipes.json" },
  { cmd: "node", args: ["scripts/build-ingredient-map.mjs"], label: "Build public/ingredient-map.json from dist API data" },
  { cmd: "npm", args: ["run", "data:search"], label: "Build public/api/search-index.json from current public API data" },
  { fn: syncPublicDataToDist, label: "Sync regenerated public data and redirects into dist (deterministic copy)" },
];

for (const step of steps) {
  console.log(`\n[data:all] ${step.label}`);
  if (step.fn) {
    try {
      step.fn();
    } catch (err) {
      console.error(`[data:all] ${err instanceof Error ? err.message : String(err)}`);
      process.exit(1);
    }
    continue;
  }

  const useShell = process.platform === "win32" && step.cmd === "npm";
  const result = useShell
    ? spawnSync(`${step.cmd} ${step.args.join(" ")}`, { shell: true, stdio: "inherit" })
    : spawnSync(step.cmd, step.args, { stdio: "inherit" });

  if (result.status !== 0) {
    if (result.error) console.error(`[data:all] ${result.error.message}`);
    console.error(`[data:all] Failed at ${step.cmd} ${step.args.join(" ")}`);
    process.exit(result.status || 1);
  }
}

console.log("\n[data:all] Public and dist API data are up to date.");
