import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const inputPath = path.join(root, "dist", "api-foods.json");
const outputPath = path.join(root, "public", "api", "foods-slim.json");

function kcalOf(food) {
  const value = food?.nutrients?.energyKcal;
  return Number.isFinite(value) ? Math.round(value) : 0;
}

function numOrZero(value, digits = 1) {
  return Number.isFinite(value) ? Number(value.toFixed(digits)) : 0;
}

function numOrNull(value, digits = 1) {
  if (!Number.isFinite(value)) return null;
  return digits === 0 ? Math.round(value) : Number(value.toFixed(digits));
}

function availableCarbOf(food) {
  const carb = food?.nutrients?.carbG;
  if (!Number.isFinite(carb) || carb < 0) return null;
  if (carb === 0) return 0;
  const source = String(food?.source || "");
  if (source === "vn-fct-2007") return Number(carb.toFixed(1));
  if (source.startsWith("usda-fdc-")) {
    const fiber = food?.nutrients?.fiberG;
    if (!Number.isFinite(fiber) || fiber < 0 || fiber > carb) return null;
    return Number(Math.max(0, carb - fiber).toFixed(1));
  }
  return null;
}

function normalizeAlias(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function aliasesOf(food) {
  const aliases = Array.isArray(food.aliases) ? food.aliases : [];
  const normalizedName = normalizeAlias(food.name);
  if (!normalizedName) return aliases;
  const seen = new Set(aliases.map(normalizeAlias));
  return seen.has(normalizedName) ? aliases : [...aliases, normalizedName];
}

const foods = JSON.parse(await readFile(inputPath, "utf8"));
const slim = foods.map((food) => {
  const n = food.nutrients || {};
  return {
    id: food.id,
    slug: food.slug,
    name: food.name,
    aliases: aliasesOf(food),
    category: food.category,
    kcal: kcalOf(food),
    protein: numOrZero(n.proteinG),
    fat: numOrZero(n.fatG),
    carb: numOrZero(n.carbG),
    fiber: numOrNull(n.fiberG),
    sodium: numOrNull(n.sodiumMg, 0),
    sugar: numOrNull(n.sugarG),
    satFat: numOrNull(n.saturatedFatG),
    cholesterol: numOrNull(n.cholesterolMg, 0),
    calcium: numOrNull(n.calciumMg),
    iron: numOrNull(n.ironMg),
    potassium: numOrNull(n.potassiumMg, 0),
    phosphorus: numOrNull(n.phosphorusMg, 0),
    purineMg: numOrNull(n.purineMg, 0),
    purineTier: food.purineTier || null,
    servingWeightG: numOrNull(food.servingWeightG, 0),
    servingLabel: food.servingLabel || "",
    availableCarbG: availableCarbOf(food),
    state: food.state,
    basis: food.basis,
    edibleNote: food.edibleNote || "",
    source: food.source || "",
    confidence: food.confidence || "",
    sourceConfidence: food.sourceConfidence ?? food.confidence ?? "",
    dataQuality: food.dataQuality || "",
    sourceReviewStatus: food.sourceReviewStatus || "",
    needsExternalSource: Boolean(food.needsExternalSource),
    needsDietitianReview: Boolean(food.needsDietitianReview),
  };
});

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, JSON.stringify(slim, null, 0), "utf8");

console.log(`Written ${path.relative(root, outputPath)}: ${slim.length} foods`);
