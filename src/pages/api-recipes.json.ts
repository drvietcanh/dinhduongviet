import { recipes, type Recipe } from "../data/nutrition";
import { getRecipeVnMetadata } from "../data/recipe-vn-metadata";
import { calculateRecipe, foodById, recipePublicNote } from "../lib/nutrition";

function computeRecipeConfidence(recipe: Recipe): Recipe["confidence"] {
  if (recipe.items.length === 0) return "low";
  const allVerified = recipe.items.every((item) => {
    const food = foodById(item.foodId);
    return food !== undefined && food.sourceId !== "recipe-estimate-v1" && food.confidence !== "low";
  });
  if (!allVerified) return "low";
  return recipe.confidence === "high" ? "high" : "medium";
}

export async function GET() {
  const items = recipes.map((r) => {
    const nutrients = calculateRecipe(r);
    const meta = getRecipeVnMetadata(r);
    const confidence = computeRecipeConfidence(r);
    return {
      id: r.id, slug: r.slug, name: r.name, aliases: r.aliases,
      category: meta.category, region: meta.region, regionLabel: meta.regionLabel,
      servingName: r.servingName, servingWeightG: r.servingWeightG,
      tags: r.tags, portionNote: r.portionNote, weightNote: r.weightNote,
      nutrients: Object.fromEntries(Object.entries(nutrients).filter(([, v]) => v !== undefined)),
      ingredients: r.items.map((i) => ({ foodId: i.foodId, amountG: i.amountG, note: i.note })),
      source: r.sourceId, confidence, note: recipePublicNote(r, nutrients),
    };
  });
  return new Response(JSON.stringify(items, null, 2), {
    headers: { "Content-Type": "application/json" },
  });
}
