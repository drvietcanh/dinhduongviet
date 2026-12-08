import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const rootDir = process.cwd();
const tempDir = await mkdtemp(join(tmpdir(), "bmi-calculator-"));

try {
  const source = await readFile(join(rootDir, "src", "lib", "bmi-calculator.ts"), "utf8");
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const modulePath = join(tempDir, "bmi-calculator.mjs");
  await writeFile(modulePath, output, "utf8");

  const { calculateBmi, normalizeBmiNumber, WHO_GLOBAL_NOTE, ASIAN_STANDARD_NOTE } =
    await import(pathToFileURL(modulePath).href);

  assert.equal(normalizeBmiNumber("65,5"), 65.5);
  assert.equal(normalizeBmiNumber(" 170.2 "), 170.2);
  assert.ok(Number.isNaN(normalizeBmiNumber("")));

  // Asia-Pacific IDI/WPRO classification thresholds: <18.5, 18.5-22.9, 23-24.9, 25-29.9, >=30
  const underweight = calculateBmi(45, 165); // ~16.53
  assert.equal(underweight.ok, true);
  assert.equal(underweight.categoryId, "underweight");
  assert.equal(underweight.alertClass, "status-blue");

  const normal = calculateBmi(60, 170); // ~20.76
  assert.equal(normal.ok, true);
  assert.equal(normal.categoryId, "normal");
  assert.equal(normal.alertClass, "status-green");
  assert.equal(normal.bmiFormatted, "20.8");

  const overweight = calculateBmi(67, 170); // ~23.18
  assert.equal(overweight.ok, true);
  assert.equal(overweight.categoryId, "overweight");
  assert.equal(overweight.alertClass, "status-orange");

  const obese1 = calculateBmi(75, 170); // ~25.95
  assert.equal(obese1.ok, true);
  assert.equal(obese1.categoryId, "obese_1");
  assert.equal(obese1.alertClass, "status-red");

  const obese2 = calculateBmi(90, 170); // ~31.14
  assert.equal(obese2.ok, true);
  assert.equal(obese2.categoryId, "obese_2");
  assert.equal(obese2.alertClass, "status-red");

  // Notes present
  assert.ok(normal.asianStandardNote.includes("IDI/WPRO"));
  assert.ok(normal.whoGlobalNote.includes("WHO"));
  assert.equal(normal.asianStandardNote, ASIAN_STANDARD_NOTE);
  assert.equal(normal.whoGlobalNote, WHO_GLOBAL_NOTE);

  // Bounds validation
  assert.equal(calculateBmi(Number.NaN, 170).ok, false);
  assert.equal(calculateBmi(0, 170).ok, false);
  assert.equal(calculateBmi(19.9, 150).ok, false);
  assert.equal(calculateBmi(20, 150).ok, true);
  assert.equal(calculateBmi(60, 0).ok, false);
  assert.equal(calculateBmi(501, 170).ok, false);
  assert.equal(calculateBmi(60, 301).ok, false);
  assert.equal(calculateBmi(60, 49).ok, false);

  console.log("BMI calculator tests passed.");
} finally {
  await rm(tempDir, { recursive: true, force: true });
}
