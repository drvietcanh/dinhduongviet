import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const inputPath = path.join(root, "dist", "api-recipes.json");
const foodsInputPath = path.join(root, "dist", "api-foods.json");
const outputPath = path.join(root, "public", "api", "recipes-slim.json");

function availableCarbOfFood(food) {
  const carb = food?.nutrients?.carbG;
  if (!Number.isFinite(carb) || carb < 0) return null;
  if (carb === 0) return 0;
  const source = String(food?.source || "");
  if (source === "vn-fct-2007") return carb;
  if (source.startsWith("usda-fdc-")) {
    const fiber = food?.nutrients?.fiberG;
    if (!Number.isFinite(fiber) || fiber < 0 || fiber > carb) return null;
    return Math.max(0, carb - fiber);
  }
  return null;
}

function recipeAvailableCarbPer100g(recipe, foodAvailMap) {
  const servingWeightG = recipe.servingWeightG;
  if (!Number.isFinite(servingWeightG) || servingWeightG <= 0) return null;
  const items = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  if (items.length === 0) return null;
  let total = 0;
  for (const item of items) {
    if (!foodAvailMap.has(item.foodId)) return null;
    const avail = foodAvailMap.get(item.foodId);
    if (avail == null) return null;
    total += (avail * item.amountG) / 100;
  }
  return Number(((total * 100) / servingWeightG).toFixed(1));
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

function aliasesOf(recipe) {
  const aliases = Array.isArray(recipe.aliases) ? recipe.aliases : [];
  const normalizedName = normalizeAlias(recipe.name);
  if (!normalizedName) return aliases;
  const seen = new Set(aliases.map(normalizeAlias));
  return seen.has(normalizedName) ? aliases : [...aliases, normalizedName];
}

function computeNutrientTags(n = {}) {
  const tags = [];
  const gi = n.glycemicIndex;
  if (gi != null) {
    if (gi <= 55) tags.push("glycemic-index-low");
    else if (gi <= 69) tags.push("glycemic-index-medium");
    else tags.push("glycemic-index-high");

    if (n.carbG != null) {
      const gl = (gi * n.carbG) / 100;
      if (gl <= 10) tags.push("glycemic-load-low");
      else if (gl <= 19) tags.push("glycemic-load-medium");
      else tags.push("glycemic-load-high");
    }
  }

  if (n.sodiumMg != null) {
    if (n.sodiumMg > 400) tags.push("high-sodium");
    else if (n.sodiumMg > 100) tags.push("moderate-sodium");
    else tags.push("low-sodium");
  }

  if (n.potassiumMg != null) {
    if (n.potassiumMg > 400) tags.push("high-potassium");
    else if (n.potassiumMg > 150) tags.push("moderate-potassium");
    else tags.push("low-potassium");
  }

  if (n.fatG != null) {
    if (n.fatG > 20) tags.push("high-fat");
    else if (n.fatG <= 5) tags.push("low-fat");
  }

  return tags;
}

const foodAvailMap = new Map();
try {
  const rawFoods = JSON.parse(await readFile(foodsInputPath, "utf8"));
  for (const f of rawFoods) {
    foodAvailMap.set(f.id, availableCarbOfFood(f));
  }
} catch {}

const recipes = JSON.parse(await readFile(inputPath, "utf8"));
const slim = recipes.map((r) => {
  const n = r.nutrients || {};
  const kcal = Number.isFinite(n.energyKcal) ? Math.round(n.energyKcal) : 0;
  const protein = Number.isFinite(n.proteinG) ? Number(n.proteinG.toFixed(1)) : 0;
  const carb = Number.isFinite(n.carbG) ? Number(n.carbG.toFixed(1)) : 0;
  const fat = Number.isFinite(n.fatG) ? Number(n.fatG.toFixed(1)) : 0;
  const fiberG = Number.isFinite(n.fiberG) ? Number(n.fiberG.toFixed(1)) : null;
  const fiber = fiberG ?? 0;
  const sodium = Number.isFinite(n.sodiumMg) ? Math.round(n.sodiumMg) : null;
  const sodiumMg = sodium;
  const potassiumMg = Number.isFinite(n.potassiumMg) ? Math.round(n.potassiumMg) : null;
  const phosphorusMg = Number.isFinite(n.phosphorusMg) ? Math.round(n.phosphorusMg) : null;
  const glycemicIndex = Number.isFinite(n.glycemicIndex) ? Number(n.glycemicIndex.toFixed(1)) : null;
  const sugar = Number.isFinite(n.sugarG) ? Number(n.sugarG.toFixed(1)) : null;
  const satFat = Number.isFinite(n.saturatedFatG) ? Number(n.saturatedFatG.toFixed(1)) : null;
  const cholesterol = Number.isFinite(n.cholesterolMg) ? Math.round(n.cholesterolMg) : null;
  const availableCarbPer100g = recipeAvailableCarbPer100g(r, foodAvailMap);

  const baseTags = Array.isArray(r.tags) ? r.tags : [];
  const tags = [...new Set([...baseTags, ...computeNutrientTags(n)])];
  const confidence = r.confidence || "low";
  const clinicallyReviewed = confidence === "high" && r.source !== "recipe-estimate-v1";

  const profiles = {
    diabetes: clinicallyReviewed && (tags.includes("glycemic-load-low") || tags.includes("glycemic-index-low")),
    hypertension: clinicallyReviewed && sodium !== null && Number.isFinite(sodium) && sodium <= 600,
    weight: kcal <= 500,
  };

  const portionNote = r.portionNote
    ? r.portionNote.length > 75
      ? `${r.portionNote.slice(0, 72)}...`
      : r.portionNote
    : "";

  return {
    slug: r.slug,
    name: r.name,
    aliases: aliasesOf(r),
    category: r.category || "",
    region: r.region || "pho-bien",
    regionLabel: r.regionLabel || "",
    servingName: r.servingName || "",
    servingWeightG: Number.isFinite(r.servingWeightG) ? Math.round(r.servingWeightG) : null,
    kcal,
    protein,
    carb,
    fat,
    fiber,
    fiberG,
    sodium,
    sodiumMg,
    potassiumMg,
    phosphorusMg,
    glycemicIndex,
    sugar,
    satFat,
    cholesterol,
    availableCarbPer100g,
    source: r.source || "",
    tags,
    confidence,
    clinicallyReviewed,
    portionNote,
    mealContexts: Array.isArray(r.mealContexts) ? r.mealContexts : [],
    profiles,
  };
});

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, JSON.stringify(slim, null, 0), "utf8");

console.log(`Written ${path.relative(root, outputPath)}: ${slim.length} recipes`);
