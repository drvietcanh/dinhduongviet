import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const rootDir = process.cwd();
const tempDir = await mkdtemp(join(tmpdir(), "malnutrition-screening-"));

try {
  const source = await readFile(
    join(rootDir, "src", "lib", "malnutrition-screening.ts"),
    "utf8"
  );
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const modulePath = join(tempDir, "malnutrition-screening.mjs");
  await writeFile(modulePath, output, "utf8");

  const { evaluateMalnutritionScreening, GLIM_NON_DIAGNOSTIC_DISCLAIMER } = await import(
    pathToFileURL(modulePath).href
  );

  // Adult < 70 with BMI 19.0 (not low) and no weight loss -> low risk
  const adultNormal = evaluateMalnutritionScreening({
    age: 45,
    heightCm: 170,
    currentWeightKg: 55, // BMI ~19.03
    previousWeightKg: 56,
    hasIntakeOrAbsorptionIssue: false,
    hasInflammation: false,
  });
  assert.equal(adultNormal.ok, true);
  assert.equal(adultNormal.lowBmi, false);
  assert.equal(adultNormal.riskLevel, "low");
  assert.equal(adultNormal.disclaimer, GLIM_NON_DIAGNOSTIC_DISCLAIMER);

  // Older adult >= 70 with BMI 19.0 (< 20 threshold) + etiologic factor -> high risk
  const elderlyLowBmi = evaluateMalnutritionScreening({
    age: 72,
    heightCm: 170,
    currentWeightKg: 55, // BMI ~19.03 (< 20 for age >= 70)
    previousWeightKg: 55,
    hasIntakeOrAbsorptionIssue: true,
    hasInflammation: false,
  });
  assert.equal(elderlyLowBmi.ok, true);
  assert.equal(elderlyLowBmi.lowBmi, true);
  assert.equal(elderlyLowBmi.phenotypicMet, true);
  assert.equal(elderlyLowBmi.etiologicMet, true);
  assert.equal(elderlyLowBmi.riskLevel, "high");
  assert.equal(elderlyLowBmi.resultClass, "result-high");

  // Weight loss > 5% without etiologic factor -> watch
  const weightLossOnly = evaluateMalnutritionScreening({
    age: 40,
    heightCm: 165,
    currentWeightKg: 60,
    previousWeightKg: 65, // ~7.69% loss
    hasIntakeOrAbsorptionIssue: false,
    hasInflammation: false,
  });
  assert.equal(weightLossOnly.ok, true);
  assert.equal(weightLossOnly.significantWeightLoss, true);
  assert.equal(weightLossOnly.phenotypicMet, true);
  assert.equal(weightLossOnly.etiologicMet, false);
  assert.equal(weightLossOnly.riskLevel, "watch");
  assert.equal(weightLossOnly.resultClass, "result-watch");

  // Inflammation only without phenotypic -> watch
  const inflammationOnly = evaluateMalnutritionScreening({
    age: 50,
    heightCm: 165,
    currentWeightKg: 62,
    previousWeightKg: 62,
    hasIntakeOrAbsorptionIssue: false,
    hasInflammation: true,
  });
  assert.equal(inflammationOnly.ok, true);
  assert.equal(inflammationOnly.riskLevel, "watch");

  // Invalid bounds
  assert.equal(
    evaluateMalnutritionScreening({
      age: 16,
      heightCm: 165,
      currentWeightKg: 60,
      previousWeightKg: 60,
      hasIntakeOrAbsorptionIssue: false,
      hasInflammation: false,
    }).ok,
    false
  );

  console.log("Malnutrition screening tests passed.");
} finally {
  await rm(tempDir, { recursive: true, force: true });
}
