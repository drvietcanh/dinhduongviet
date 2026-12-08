#!/usr/bin/env node
/**
 * Scans surviving article bodies against canonical food & recipe names
 * (>=4 chars, accented Vietnamese whole-phrase match) and specialty-to-tool
 * mapping (using ONLY the 27 canonical Wave-2 tool slugs), attaches
 * relatedFoods (up to 6), relatedRecipes (up to 4), relatedTools (up to 3)
 * onto src/data/articles.ts, and cleans Wave-2 retired URLs in article bodies.
 */
import fs from "node:fs";
import path from "node:path";

const CANONICAL_TOOLS = new Set([
  "bmi",
  "chi-so-gi",
  "danh-gia-bua-an",
  "danh-sach-di-cho",
  "dia-an-lanh-manh",
  "dinh-duong-thai-ky",
  "doi-don-vi",
  "duong-do-uong",
  "lap-thuc-don-tuan",
  "loc-thuc-pham",
  "muc-tieu-dinh-duong",
  "nhat-ky",
  "nhu-cau-dinh-duong-tre-em",
  "nuoc-muoi-mon-an",
  "nuoc-uong",
  "sang-loc-suy-dinh-duong",
  "so-sanh-thuc-pham",
  "them-thuc-pham-dong-goi",
  "theo-doi-suc-khoe",
  "tim-mon-tu-nguyen-lieu",
  "tinh-calo-tieu-thu",
  "tinh-chat-xo",
  "tinh-gl-bua-an",
  "tinh-nhu-cau-dam",
  "tra-cuu-nhu-cau-dinh-duong",
  "tra-cuu-thuc-pham-viet",
  "tuong-tac-thuoc-thuc-pham",
]);

const SPECIALTY_TOOLS = {
  "noi-tiet": ["tinh-gl-bua-an", "chi-so-gi", "muc-tieu-dinh-duong"],
  "tim-mach": ["nuoc-muoi-mon-an", "danh-gia-bua-an", "so-sanh-thuc-pham"],
  "than-tiet-nieu": ["nuoc-muoi-mon-an", "tinh-nhu-cau-dam", "tra-cuu-thuc-pham-viet"],
  "tieu-hoa": ["tinh-chat-xo", "danh-gia-bua-an", "lap-thuc-don-tuan"],
  "co-xuong-khop": ["tra-cuu-nhu-cau-dinh-duong", "loc-thuc-pham", "bmi"],
  "ung-thu": ["sang-loc-suy-dinh-duong", "tinh-nhu-cau-dam", "muc-tieu-dinh-duong"],
  "lao-khoa": ["sang-loc-suy-dinh-duong", "tinh-nhu-cau-dam", "nhat-ky"],
  "nhi-khoa": ["nhu-cau-dinh-duong-tre-em", "tra-cuu-nhu-cau-dinh-duong", "dia-an-lanh-manh"],
  "san-khoa": ["dinh-duong-thai-ky", "tra-cuu-nhu-cau-dinh-duong", "dia-an-lanh-manh"],
  "ngoai-khoa": ["tinh-nhu-cau-dam", "sang-loc-suy-dinh-duong", "lap-thuc-don-tuan"],
  "dinh-duong-the-thao": ["tinh-calo-tieu-thu", "tinh-nhu-cau-dam", "muc-tieu-dinh-duong"],
  "dinh-duong-tong-quat": ["dia-an-lanh-manh", "bmi", "danh-gia-bua-an"],
  "huyet-hoc": ["loc-thuc-pham", "tra-cuu-thuc-pham-viet", "tra-cuu-nhu-cau-dinh-duong"],
  "than-kinh": ["danh-gia-bua-an", "tuong-tac-thuoc-thuc-pham", "nuoc-uong"],
  "ho-hap": ["sang-loc-suy-dinh-duong", "tinh-nhu-cau-dam", "muc-tieu-dinh-duong"],
  "da-lieu": ["tra-cuu-thuc-pham-viet", "nuoc-uong", "dia-an-lanh-manh"],
  "di-ung": ["them-thuc-pham-dong-goi", "tra-cuu-thuc-pham-viet", "tim-mon-tu-nguyen-lieu"],
  "tai-mui-hong": ["nuoc-uong", "danh-gia-bua-an", "dia-an-lanh-manh"],
  "truyen-nhiem": ["nuoc-uong", "tinh-nhu-cau-dam", "sang-loc-suy-dinh-duong"],
};

const RETIRED_TOOL_URLS = [
  ["/cong-cu/tinh-carb", "/cong-cu/tinh-gl-bua-an?tab=carb"],
  ["/cong-cu/khau-phan-viet-clinical", "/cong-cu/danh-gia-bua-an"],
  ["/cong-cu/ke-hoach-bua-an", "/cong-cu/lap-thuc-don-tuan?mode=day"],
  ["/ban-do-benh", "/theo-benh#tat-ca"],
  ["/thong-ke", "/cong-cu/nhat-ky?tab=week"],
];

const EXCLUDED_FOOD_SLUGS = new Set([
  "cai-bap-do-tuoi-vdd",
  "khoai-lang-nghe-tuoi-vdd",
  "ca-pha",
  "ca-pha-sua-da",
  "tom-sudo",
  "sua-ong-tho",
  "gao-nep",
  "gao-lut-do",
  "gao-lut-den",
]);

function extractSlugNamePairs(filePath) {
  const txt = fs.readFileSync(filePath, "utf8");
  const pairs = [];
  // Match objects that have slug: "..." and name: "..."
  const re = /slug:\s*"([^"]+)"[\s\S]{0,300}?name:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(txt)) !== null) {
    pairs.push({ slug: m[1], name: m[2] });
  }
  return pairs;
}

function loadFoodsAndRecipes() {
  const dataDir = "src/data";
  const foodFiles = fs
    .readdirSync(dataDir)
    .filter((f) => f.startsWith("foods-extra") && f.endsWith(".ts"));
  const recipeFiles = fs
    .readdirSync(dataDir)
    .filter((f) => f.startsWith("recipes-extra") && f.endsWith(".ts"));

  const nutritionTxt = fs.readFileSync(path.join(dataDir, "nutrition.ts"), "utf8");
  const recipesIdx = nutritionTxt.indexOf("export const recipes");
  const foodsPart = recipesIdx !== -1 ? nutritionTxt.slice(0, recipesIdx) : nutritionTxt;
  const recipesPart = recipesIdx !== -1 ? nutritionTxt.slice(recipesIdx) : "";

  const extractFromTxt = (txt) => {
    const out = [];
    const re = /slug:\s*"([^"]+)"[\s\S]{0,300}?name:\s*"([^"]+)"/g;
    let m;
    while ((m = re.exec(txt)) !== null) out.push({ slug: m[1], name: m[2] });
    return out;
  };

  const rawFoods = [
    ...extractFromTxt(foodsPart),
    ...foodFiles.flatMap((f) => extractSlugNamePairs(path.join(dataDir, f))),
  ];
  const rawRecipes = [
    ...extractFromTxt(recipesPart),
    ...recipeFiles.flatMap((f) => extractSlugNamePairs(path.join(dataDir, f))),
  ];

  const dedup = (arr, excluded) => {
    const map = new Map();
    for (const item of arr) {
      if (excluded && excluded.has(item.slug)) continue;
      const cleanName = item.name.replace(/\s*\([^)]*\)\s*$/, "").trim().toLowerCase();
      if (cleanName.length < 4) continue;
      if (!map.has(item.slug)) {
        map.set(item.slug, { slug: item.slug, phrase: cleanName });
      }
    }
    return [...map.values()].sort((a, b) => b.phrase.length - a.phrase.length);
  };

  return {
    foods: dedup(rawFoods, EXCLUDED_FOOD_SLUGS),
    recipes: dedup(rawRecipes, null),
  };
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildPhraseMatchers(items) {
  return items.map((item) => ({
    slug: item.slug,
    phrase: item.phrase,
    re: new RegExp(`(?:^|[^\\p{L}\\p{N}])${escapeRegex(item.phrase)}(?=[^\\p{L}\\p{N}]|$)`, "iu"),
  }));
}

function extractBodyText(slug) {
  const kt = path.join("src/pages/kien-thuc-dinh-duong", `${slug}.astro`);
  const dt = path.join("src/pages/dung-tin-ngay", `${slug}.astro`);
  const fp = fs.existsSync(kt) ? kt : fs.existsSync(dt) ? dt : null;
  if (!fp) return { fp: null, text: "" };

  let raw = fs.readFileSync(fp, "utf8");
  let changed = false;
  for (const [oldUrl, newUrl] of RETIRED_TOOL_URLS) {
    if (raw.includes(oldUrl)) {
      const escaped = escapeRegex(oldUrl);
      const re = new RegExp(escaped + '(?=["\'#?)/]|$)', "g");
      const next = raw.replace(re, newUrl);
      if (next !== raw) {
        raw = next;
        changed = true;
      }
    }
  }
  if (changed) fs.writeFileSync(fp, raw, "utf8");

  const m = raw.match(/<ArticleLayout[^>]*>([\s\S]*)<\/ArticleLayout>/);
  const body = (m ? m[1] : raw.replace(/^---[\s\S]*?---/, ""))
    .replace(/<(style|script)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

  return { fp, text: body };
}

function pickTools(article, bodyText) {
  const tools = new Set();
  if (article.slug.includes("thuoc") || bodyText.includes("warfarin") || bodyText.includes("tương tác thuốc")) {
    tools.add("tuong-tac-thuoc-thuc-pham");
  }
  if (article.slug.includes("duong") || article.slug.includes("com") || article.slug.includes("ngot")) {
    tools.add("tinh-gl-bua-an");
  }
  if (article.slug.includes("nuoc-ep") || article.slug.includes("tra-sua") || article.slug.includes("do-uong")) {
    tools.add("duong-do-uong");
  }
  if (article.slug.includes("muoi") || article.slug.includes("natri") || article.slug.includes("huyet-ap")) {
    tools.add("nuoc-muoi-mon-an");
  }
  if (article.displayCategory === "thuc-don") {
    tools.add("lap-thuc-don-tuan");
    tools.add("danh-sach-di-cho");
  }
  const specTools = SPECIALTY_TOOLS[article.specialty] || ["dia-an-lanh-manh", "bmi", "danh-gia-bua-an"];
  for (const t of specTools) {
    if (CANONICAL_TOOLS.has(t)) tools.add(t);
  }
  return [...tools].filter((t) => CANONICAL_TOOLS.has(t)).slice(0, 3);
}

const { foods, recipes } = loadFoodsAndRecipes();
const foodMatchers = buildPhraseMatchers(foods);
const recipeMatchers = buildPhraseMatchers(recipes);

const ts = fs.readFileSync("src/data/articles.ts", "utf8").replace(/\r\n/g, "\n");
const startMarker = "export const articles: ArticleMeta[] = [";
const endMarker = "\n];\n";
const sIdx = ts.indexOf(startMarker);
const eIdx = ts.indexOf(endMarker, sIdx);
const arrayCode = ts.slice(sIdx + startMarker.length - 1, eIdx + 2);
const articles = new Function("return (" + arrayCode.replace(/;\s*$/, "") + ")")();

let withFoods = 0;
let withRecipes = 0;
let withTools = 0;
let withAny = 0;

for (const a of articles) {
  const { text } = extractBodyText(a.slug);
  const fullText = `${a.title.toLowerCase()} ${text}`;

  const matchedFoods = [];
  for (const fm of foodMatchers) {
    if (fm.re.test(fullText)) {
      matchedFoods.push(fm.slug);
      if (matchedFoods.length >= 6) break;
    }
  }

  const matchedRecipes = [];
  for (const rm of recipeMatchers) {
    if (rm.re.test(fullText)) {
      matchedRecipes.push(rm.slug);
      if (matchedRecipes.length >= 4) break;
    }
  }

  const matchedTools = pickTools(a, fullText);

  if (matchedFoods.length) {
    a.relatedFoods = matchedFoods;
    withFoods++;
  } else {
    delete a.relatedFoods;
  }

  if (matchedRecipes.length) {
    a.relatedRecipes = matchedRecipes;
    withRecipes++;
  } else {
    delete a.relatedRecipes;
  }

  if (matchedTools.length) {
    a.relatedTools = matchedTools;
    withTools++;
  }

  if (matchedFoods.length || matchedRecipes.length || matchedTools.length) {
    withAny++;
  }
}

const serializedArticles = articles.map((a) => "  " + JSON.stringify(a)).join(",\n");
const updatedTs = ts.slice(0, sIdx + startMarker.length) + "\n" + serializedArticles + "\n" + ts.slice(eIdx + 1);
fs.writeFileSync("src/data/articles.ts", updatedTs, "utf8");

console.log({
  totalArticles: articles.length,
  canonicalFoodsLoaded: foods.length,
  canonicalRecipesLoaded: recipes.length,
  withFoods,
  withRecipes,
  withTools,
  withAny,
});
