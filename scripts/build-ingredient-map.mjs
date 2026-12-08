import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const recipesPath = path.join(root, "dist", "api-recipes.json");
const foodsPath = path.join(root, "dist", "api-foods.json");
const outputPath = path.join(root, "public", "ingredient-map.json");

const CATEGORY_ORDER = [
  "Tinh bột",
  "Gia vị",
  "Thịt",
  "Rau xanh",
  "Trái cây",
  "Củ quả",
  "Hải sản",
  "Cá",
  "Thịt chế biến",
  "Đậu",
  "Dầu mỡ",
  "Trứng",
  "Sữa",
  "Trứng sữa",
  "Đồ uống",
  "Nấm",
  "Hạt",
  "Rau gia vị",
  "Nước dùng",
  "Bánh kẹo",
];

const [recipes, foods] = await Promise.all([
  readFile(recipesPath, "utf8").then(JSON.parse),
  readFile(foodsPath, "utf8").then(JSON.parse),
]);

const foodById = new Map();
for (const food of foods) {
  if (food?.id) foodById.set(food.id, food);
  if (food?.slug && !foodById.has(food.slug)) foodById.set(food.slug, food);
}

const recipeNames = {};
const recipeToIngs = {};
const recipesByIngredient = new Map();

for (const recipe of recipes) {
  if (!recipe?.slug) continue;
  recipeNames[recipe.slug] = recipe.name || recipe.slug;

  const ingIds = [...new Set(
    (recipe.ingredients || [])
      .map((item) => item?.foodId)
      .filter(Boolean),
  )];
  recipeToIngs[recipe.slug] = ingIds;

  for (const foodId of ingIds) {
    let list = recipesByIngredient.get(foodId);
    if (!list) {
      list = [];
      recipesByIngredient.set(foodId, list);
    }
    list.push(recipe.slug);
  }
}

const categoryMap = new Map();
for (const catName of CATEGORY_ORDER) {
  categoryMap.set(catName, []);
}

for (const [foodId, recipeSlugs] of recipesByIngredient.entries()) {
  const food = foodById.get(foodId);
  const category = food?.category || "Khác";
  if (!categoryMap.has(category)) {
    categoryMap.set(category, []);
  }
  categoryMap.get(category).push({
    id: foodId,
    name: food?.name || foodId,
    slug: food?.slug || foodId,
    recipeCount: recipeSlugs.length,
    recipes: recipeSlugs,
  });
}

const categories = [...categoryMap.entries()]
  .filter(([, items]) => items.length > 0)
  .map(([name, items]) => ({
    name,
    items: items.sort((a, b) => {
      if (b.recipeCount !== a.recipeCount) return b.recipeCount - a.recipeCount;
      return a.name.localeCompare(b.name, "vi");
    }),
  }));

const payload = {
  categories,
  recipeNames,
  recipeToIngs,
};

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, JSON.stringify(payload, null, 0), "utf8");

console.log(
  `Written ${path.relative(root, outputPath)}: ${Object.keys(recipeNames).length} recipes, ${recipesByIngredient.size} ingredients across ${categories.length} categories`,
);
