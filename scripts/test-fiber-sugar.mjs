import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const rootDir = process.cwd();
const tempDir = await mkdtemp(join(tmpdir(), "fiber-sugar-"));

try {
  const source = await readFile(
    join(rootDir, "src", "lib", "fiber-sugar-calculators.ts"),
    "utf8"
  );
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const modulePath = join(tempDir, "fiber-sugar-calculators.mjs");
  await writeFile(modulePath, output, "utf8");

  const {
    calculateFreeSugarPercentage,
    calculateFiberGoalProgress,
    DEFAULT_FIBER_GOAL_G,
  } = await import(pathToFileURL(modulePath).href);

  // Free sugar: 2000 kcal -> 5% is 25g, 10% is 50g
  const below5 = calculateFreeSugarPercentage(2000, 20); // 4%
  assert.equal(below5.ok, true);
  assert.equal(below5.threshold, "below_5");
  assert.equal(below5.percentOfEnergy, 4);
  assert.equal(below5.limit5G, 25);
  assert.equal(below5.limit10G, 50);

  const below10 = calculateFreeSugarPercentage(2000, 25); // 5% -> below 10%
  assert.equal(below10.ok, true);
  assert.equal(below10.threshold, "below_10");

  const at10 = calculateFreeSugarPercentage(2000, 50); // 10% -> at or above 10%
  assert.equal(at10.ok, true);
  assert.equal(at10.threshold, "at_or_above_10");

  // Invalid free sugar inputs
  assert.equal(calculateFreeSugarPercentage(799, 20).ok, false);
  assert.equal(calculateFreeSugarPercentage(2000, -1).ok, false);
  assert.equal(calculateFreeSugarPercentage(Number.NaN, 20).ok, false);

  // Fiber goal progress: default 25 g/day
  const emptyFiber = calculateFiberGoalProgress([]);
  assert.equal(emptyFiber.goalG, DEFAULT_FIBER_GOAL_G);
  assert.equal(emptyFiber.totalG, 0);
  assert.equal(emptyFiber.progressPercent, 0);
  assert.equal(emptyFiber.goalMet, false);

  const partialFiber = calculateFiberGoalProgress([
    { fiberPer100g: 5, grams: 200 }, // 10 g
    { fiberPer100g: 2.5, grams: 100 }, // 2.5 g
  ]);
  assert.equal(partialFiber.totalG, 12.5);
  assert.equal(partialFiber.progressPercent, 50);
  assert.equal(partialFiber.goalMet, false);

  // Custom goal and cap at 100% progress bar width
  const customMet = calculateFiberGoalProgress(
    [{ fiberPer100g: 10, grams: 300 }], // 30 g
    20
  );
  assert.equal(customMet.goalG, 20);
  assert.equal(customMet.rawPercent, 150);
  assert.equal(customMet.progressPercent, 100);
  assert.equal(customMet.goalMet, true);

  console.log("Fiber and free-sugar calculator tests passed.");
} finally {
  await rm(tempDir, { recursive: true, force: true });
}
