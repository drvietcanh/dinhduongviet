import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const rootDir = process.cwd();
const tempDir = await mkdtemp(join(tmpdir(), "nutrition-core-"));

try {
  // Mock ../data/nutrition so calculateRecipe runs deterministically in isolation
  const mockDataModule = `
export const sources = [{ id: "src-1", name: "Mock Source" }];
export const recipes = [];
export const foods = [
  {
    id: "rice",
    slug: "rice",
    name: "Cơm trắng",
    category: "Ngũ cốc",
    aliases: [],
    nutrients: {
      energyKcal: 130,
      proteinG: 2.7,
      carbG: 28,
      fatG: 0.3,
      fiberG: 0.4,
      sodiumMg: 1,
      glycemicIndex: 70
    }
  },
  {
    id: "beans",
    slug: "beans",
    name: "Đậu đen",
    category: "Đậu",
    aliases: [],
    nutrients: {
      energyKcal: 132,
      proteinG: 8.9,
      carbG: 24,
      fatG: 0.5,
      // fiberG intentionally omitted to test missing optional nutrient omission
      sodiumMg: 2,
      glycemicIndex: 30
    }
  }
];
`;
  await writeFile(join(tempDir, "mock-nutrition-data.mjs"), mockDataModule, "utf8");

  const nutritionSource = await readFile(join(rootDir, "src", "lib", "nutrition.ts"), "utf8");
  const nutritionOutput = ts
    .transpileModule(nutritionSource, {
      compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
    })
    .outputText.replace(/["']\.\.\/data\/nutrition["']/, '"./mock-nutrition-data.mjs"');
  const nutritionPath = join(tempDir, "nutrition.mjs");
  await writeFile(nutritionPath, nutritionOutput, "utf8");

  const audienceSource = await readFile(join(rootDir, "src", "utils", "audience.ts"), "utf8");
  const audienceOutput = ts.transpileModule(audienceSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const audiencePath = join(tempDir, "audience.mjs");
  await writeFile(audiencePath, audienceOutput, "utf8");

  const { calculateRecipe, computeNutrientTags, tagLabel, allTags } = await import(
    pathToFileURL(nutritionPath).href
  );
  const { canonicalAudienceList } = await import(pathToFileURL(audiencePath).href);

  const aliasSource = await readFile(join(rootDir, "src", "lib", "food-slug-aliases.ts"), "utf8");
  const aliasOutput = ts.transpileModule(aliasSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const aliasPath = join(tempDir, "food-slug-aliases.mjs");
  await writeFile(aliasPath, aliasOutput, "utf8");
  const { foodSlugAliases } = await import(pathToFileURL(aliasPath).href);

  const enrichmentSource = await readFile(join(rootDir, "src", "data", "food-vn-enrichment.ts"), "utf8");
  const enrichmentOutput = ts.transpileModule(enrichmentSource, {
    compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  const enrichmentPath = join(tempDir, "food-vn-enrichment.mjs");
  await writeFile(enrichmentPath, enrichmentOutput, "utf8");
  const { foodVnEnrichment } = await import(pathToFileURL(enrichmentPath).href);

  // 1. calculateRecipe: optional-nutrient omission when an ingredient lacks a nutrient + carb-weighted GI
  const recipeResult = calculateRecipe({
    id: "test-recipe",
    slug: "test-recipe",
    name: "Cơm đậu",
    items: [
      { foodId: "rice", amountG: 100 }, // 28g carb, GI 70
      { foodId: "beans", amountG: 100 }, // 24g carb, GI 30, no fiberG
    ],
  });

  // fiberG is missing in beans, so aggregate fiberG must be omitted (not treated as 0)
  assert.equal("fiberG" in recipeResult, false, "missing optional nutrient must be omitted");
  assert.equal("purineMg" in recipeResult, false, "missing purineMg must be omitted");
  // sodiumMg is present in both, so it must be summed
  assert.equal(recipeResult.sodiumMg, 3);
  // Carb-weighted GI: (70 * 28 + 30 * 24) / (28 + 24) = (1960 + 720) / 52 = 51.538... -> 51.5
  assert.equal(recipeResult.glycemicIndex, 51.5);

  // 2. computeNutrientTags: null-safety & no protein-inferred purine tags
  const giWithoutCarbTags = computeNutrientTags({
    energyKcal: 100,
    proteinG: 25,
    carbG: undefined,
    fatG: 2,
    glycemicIndex: 60,
  });
  assert.ok(giWithoutCarbTags.includes("glycemic-index-medium"));
  assert.equal(
    giWithoutCarbTags.some((t) => t.startsWith("glycemic-load-")),
    false,
    "missing carbG must not produce a glycemic-load tag"
  );
  assert.equal(
    giWithoutCarbTags.some((t) => t.includes("purine")),
    false,
    "must not generate purine tags from protein"
  );

  // 2b. Purine tags from measured purineMg or explicit purineTier + Vietnamese labels
  assert.ok(computeNutrientTags({ energyKcal: 150, proteinG: 13, carbG: 1, fatG: 10, purineMg: 2 }).includes("low-purine"));
  assert.ok(computeNutrientTags({ energyKcal: 165, proteinG: 23, carbG: 0, fatG: 4, purineMg: 141 }).includes("moderate-purine"));
  assert.ok(computeNutrientTags({ energyKcal: 180, proteinG: 20, carbG: 0, fatG: 8, purineMg: 195 }).includes("high-purine"));
  assert.ok(computeNutrientTags({ energyKcal: 140, proteinG: 22, carbG: 1, fatG: 5, purineMg: 345 }).includes("very-high-purine"));
  assert.ok(allTags({ nutrients: { energyKcal: 43, proteinG: 0.5, carbG: 3.6, fatG: 0, purineMg: 15 }, purineTier: "high" }).includes("high-purine"));
  assert.equal(tagLabel("low-purine"), "Ít purin");
  assert.equal(tagLabel("very-high-purine"), "Rất nhiều purin");

  // 3. Schema cleanliness: zero vitaminDUg and zero vitaminMg in core files
  const nutritionDataText = await readFile(join(rootDir, "src", "data", "nutrition.ts"), "utf8");
  const foodsExtra7Text = await readFile(join(rootDir, "src", "data", "foods-extra7.ts"), "utf8");
  assert.equal(/\bvitaminMg\b/.test(nutritionDataText), false, "nutrition.ts must not contain typo field vitaminMg");
  assert.equal(/\bvitaminMg\b/.test(nutritionSource), false, "lib/nutrition.ts must not contain typo field vitaminMg");
  assert.equal(/\bvitaminDUg\b/.test(foodsExtra7Text), false, "foods-extra7.ts must unify vitaminDUg -> vitaminDMcg");

  // 4. Slug compatibility alias for renamed long-den-trung-ga
  assert.equal(foodSlugAliases["long-den-trung-ga"], "long-do-trung-ga");

  // 5. Enrichment overlay sanity: dau-an recipe unblocker & beer gout safety
  assert.equal(foodVnEnrichment["dau-an"]?.nutrients?.sodiumMg, 0);
  assert.equal(foodVnEnrichment["dau-an"]?.nutrients?.potassiumMg, 0);
  assert.equal(foodVnEnrichment["dau-an"]?.nutrients?.fiberG, 0);
  assert.equal(foodVnEnrichment["dau-an"]?.nutrients?.phosphorusMg, 0);
  assert.equal(foodVnEnrichment["bia"]?.purineTier, "high", "beer must never be tagged low-purine");

  // 6. canonicalAudienceList
  assert.deepEqual(canonicalAudienceList(undefined), []);
  assert.deepEqual(
    canonicalAudienceList(["Đái tháo đường", "tiểu đường", "Tăng huyết áp", "gout", "  "]),
    ["diabetes", "hypertension", "gout"]
  );

  console.log("Nutrition core and audience tests passed.");
} finally {
  await rm(tempDir, { recursive: true, force: true });
}
