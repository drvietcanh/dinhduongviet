import { spawnSync } from "node:child_process";

const steps = [
  { cmd: "node", args: ["scripts/build-redirects.mjs"], label: "Generate public/_redirects from src/data/redirects.mjs" },
  { cmd: "npm", args: ["run", "data:vietnam"], label: "Export Vietnam nutrition API files" },
  { cmd: "npm", args: ["run", "build:astro"], label: "Generate dist/api-foods.json from Astro sources" },
  { cmd: "npm", args: ["run", "data:foods-slim"], label: "Build public/api/foods-slim.json from dist/api-foods.json" },
  { cmd: "npm", args: ["run", "data:foods-full"], label: "Build public/api/foods-full.json from dist/api-foods.json" },
  { cmd: "node", args: ["scripts/build-recipes-slim.mjs"], label: "Build public/api/recipes-slim.json from dist/api-recipes.json" },
  { cmd: "node", args: ["scripts/build-ingredient-map.mjs"], label: "Build public/ingredient-map.json from dist API data" },
  { cmd: "npm", args: ["run", "data:search"], label: "Build public/api/search-index.json from current public API data" },
  { cmd: "npm", args: ["run", "build:astro"], label: "Copy regenerated public API files into dist" },
];

for (const step of steps) {
  console.log(`\n[data:all] ${step.label}`);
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
