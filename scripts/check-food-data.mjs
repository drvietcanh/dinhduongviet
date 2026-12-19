import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const reportPath = path.join(root, "test-results", "food-data-qa.json");

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function hasVietnameseMarks(value) {
  return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(String(value || ""));
}

function hasPhrase(haystack, phrase) {
  const normalizedHaystack = ` ${normalize(haystack)} `;
  const normalizedPhrase = normalize(phrase).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(` ${normalizedPhrase} `).test(normalizedHaystack);
}

function normalizeWithMarks(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function hasPhraseWithMarks(haystack, phrase) {
  const normalizedHaystack = ` ${normalizeWithMarks(haystack)} `;
  const normalizedPhrase = normalizeWithMarks(phrase).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(` ${normalizedPhrase} `, "u").test(normalizedHaystack);
}

function nameTokens(value) {
  return normalize(value)
    .split(" ")
    .filter((token) => token.length >= 2);
}

function tokenOverlapRatio(left, right) {
  const leftTokens = new Set(nameTokens(left));
  const rightTokens = new Set(nameTokens(right));
  if (leftTokens.size === 0 || rightTokens.size === 0) return 0;
  const overlap = [...leftTokens].filter((token) => rightTokens.has(token)).length;
  return overlap / Math.min(leftTokens.size, rightTokens.size);
}

async function readJson(relativePath) {
  return JSON.parse(await readFile(path.join(root, relativePath), "utf8"));
}

async function readCompatAliases() {
  const source = await readFile(path.join(root, "src/lib/food-slug-aliases.ts"), "utf8");
  return [...source.matchAll(/"([^"]+)":\s*"([^"]+)"/g)].map((match) => ({
    from: match[1],
    to: match[2],
  }));
}

async function readVnMicronutrientOverrideSlugs() {
  const source = await readFile(path.join(root, "src/data/food-vn-micronutrient-overrides.ts"), "utf8");
  return new Set([...source.matchAll(/^\s+"([^"]+)":/gm)].map((match) => match[1]));
}

function groupBy(items, keyFn) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    if (!key) continue;
    const bucket = map.get(key) || [];
    bucket.push(item);
    map.set(key, bucket);
  }
  return [...map.entries()].filter(([, values]) => values.length > 1);
}

function fullToFood(row) {
  return {
    slug: row[0],
    name: row[1],
    category: row[2],
    kcal: row[3],
    protein: row[4],
    glucid: row[5],
    lipid: row[6],
    fiber: row[7],
    sodium: row[8],
    potassium: row[9],
    tags: row[10],
    gi: row[11],
  };
}

function issue(severity, payload) {
  return { severity, ...payload };
}

function classifyDuplicate(entries) {
  const names = new Set(entries.map((item) => normalize(item.name)));
  const categories = new Set(entries.map((item) => item.category));
  const macros = new Set(entries.map((item) => [item.kcal, item.protein, item.glucid, item.lipid].join("|")));
  if (names.size === 1 && categories.size === 1 && macros.size === 1) {
    return "same_food_keep_one_log_merged";
  }
  if (names.size > 1 || categories.size > 1) {
    return "slug_collision_needs_descriptor";
  }
  return "uncertain_report_only";
}

function duplicateSeverity(action) {
  if (action === "same_food_keep_one_log_merged") return "info";
  if (action === "slug_collision_needs_descriptor") return "error";
  return "warning";
}

function findAliasWarnings(foods, searchFoods) {
  // Review aliases against the canonical/full catalog. The public search index
  // intentionally excludes foods awaiting specialist review, so using it here
  // would create false "missing alias" warnings for those hidden records.
  const bySlug = new Map();
  for (const item of foods) bySlug.set(item.slug, { ...item, aliases: Array.isArray(item.aliases) ? item.aliases : [] });
  for (const item of searchFoods) {
    const current = bySlug.get(item.slug) || { ...item, aliases: [] };
    current.aliases = [...new Set([...(current.aliases || []), ...(item.aliases || [])])];
    bySlug.set(item.slug, current);
  }
  // “Gạo lật” is retained on the raw VDD entry. The cooked entry already
  // carries an explicit “cơm gạo lứt” descriptor so the alias is intentionally
  // not duplicated across raw/cooked states in the search index.
  const ignoredRegionalNameSlugs = new Set(["banh-da-lon", "com-gao-lut"]);
  const synonymPairs = [
    { left: "heo", right: "lợn", group: "regional-name" },
    { left: "đậu phộng", right: "lạc", group: "regional-name" },
    { left: "gạo lứt", right: "gạo lật", group: "regional-name" },
    { left: "nước dùng", right: "nước hầm", group: "missing-common-alias" },
    { left: "phô mai", right: "pho mai", group: "diacritic" },
    { left: "tôm sú", right: "tom su", group: "spelling" },
    { left: "cà phê", right: "ca phe", group: "spelling" },
  ];

  const warnings = [];
  for (const food of foods) {
    const searchItem = bySlug.get(food.slug) || {};
    const aliases = Array.isArray(searchItem.aliases) ? searchItem.aliases : [];
    const haystack = normalize([food.name, food.slug, ...aliases].join(" "));
    const aliasNorms = new Set(aliases.map(normalize));
    const nameNorm = normalize(food.name);
    const slugNorm = normalize(food.slug.replace(/-/g, " "));

    if (hasVietnameseMarks(food.name) && nameNorm !== slugNorm && !aliasNorms.has(nameNorm)) {
      warnings.push({
        type: "diacritic",
        subtype: "missing_unaccented_alias",
        slug: food.slug,
        name: food.name,
        suggestedAlias: nameNorm,
      });
    }

    for (const { left, right, group } of synonymPairs) {
      if (group === "regional-name" && ignoredRegionalNameSlugs.has(food.slug)) continue;
      const phraseMatcher = group === "regional-name" || group === "missing-common-alias"
        ? hasPhraseWithMarks
        : hasPhrase;
      const phraseHaystack = phraseMatcher === hasPhraseWithMarks
        ? [food.name, food.slug.replace(/-/g, " "), ...aliases].join(" ")
        : haystack;

      if (phraseMatcher(phraseHaystack, left) && !phraseMatcher(phraseHaystack, right)) {
        warnings.push({ type: group, subtype: "missing_common_alias", slug: food.slug, name: food.name, present: left, suggestedAlias: right });
      }
      if (phraseMatcher(phraseHaystack, right) && !phraseMatcher(phraseHaystack, left)) {
        warnings.push({ type: group, subtype: "missing_common_alias", slug: food.slug, name: food.name, present: right, suggestedAlias: left });
      }
    }
  }

  // A search alias must identify one canonical food only. Keep this check
  // separate from the regional-name warnings above: a shared alias can be
  // valid in natural language, but it is ambiguous for the search index.
  const aliasOwners = new Map();
  for (const item of searchFoods) {
    const candidates = Array.isArray(item.aliases) ? item.aliases : [];
    for (const alias of candidates) {
      // Preserve Vietnamese tone marks here. The search index may accept an
      // unaccented query, but `dừa` and `dứa` are different foods and should
      // not be reported as the same editorial alias.
      const key = normalizeWithMarks(alias);
      if (!key) continue;
      const owners = aliasOwners.get(key) || new Map();
      owners.set(item.slug, alias);
      aliasOwners.set(key, owners);
    }
  }
  for (const [key, owners] of aliasOwners) {
    if (owners.size < 2) continue;
    warnings.push({
      type: "ambiguous-alias",
      subtype: "shared_search_term",
      normalizedTerm: key,
      entries: [...owners.entries()].map(([slug, alias]) => ({ slug, alias })),
    });
  }
  return warnings;
}

function isRawCookedClear(sourceFood) {
  if (!sourceFood) return false;
  const text = normalize([sourceFood.name, sourceFood.slug, sourceFood.state, sourceFood.basis, sourceFood.edibleNote, sourceFood.note].join(" "));
  const hasState = sourceFood.state === "raw" || sourceFood.state === "cooked";
  const hasRawDescriptor = hasPhrase(text, "khô") || hasPhrase(text, "chưa nấu") || hasPhrase(text, "hạt khô") || hasPhrase(text, "raw");
  const hasCookedDescriptor = hasPhrase(text, "cơm") || hasPhrase(text, "đã nấu") || hasPhrase(text, "nấu chín") || hasPhrase(text, "cooked");
  return hasState && (hasRawDescriptor || hasCookedDescriptor);
}

const slim = await readJson("public/api/foods-slim.json");
const fullRows = await readJson("public/api/foods-full.json");
const searchIndex = await readJson("public/api/search-index.json");
const sourceFoods = await readJson("dist/api-foods.json");
const nutritionSourceText = await readFile(path.join(root, "src", "data", "nutrition.ts"), "utf8");
const registeredSourceIds = new Set([...nutritionSourceText.matchAll(/id:\s*["']([^"']+)["']/g)].map((match) => match[1]));
const unregisteredSourceIds = [...new Set(sourceFoods.map((food) => food.source).filter((source) => source && source !== "label" && !registeredSourceIds.has(source)))];
const vnCrossref = await readJson("public/api/vn-crossref.json");
const vietnamFoods = await readJson("public/api/vietnam-foods.json");
const compatAliases = await readCompatAliases();
const vnMicronutrientOverrideSlugs = await readVnMicronutrientOverrideSlugs();
const fullFoods = fullRows.map(fullToFood);
const searchFoods = searchIndex.filter((item) => item.type === "food");
const sourceBySlug = new Map(sourceFoods.map((item) => [item.slug, item]));
const fullRowBySlug = new Map(fullRows.map((item) => [item[0], item]));
const slimBySlug = new Map(slim.map((item) => [item.slug, item]));
const compatAliasTargets = new Map(compatAliases.map(({ from, to }) => [from, to]));
const decisionTableSlugs = [
  "tai-heo",
  "com-nep",
  "suon-heo-nuong",
  "nem-lui",
  "banh-chung",
  "banh-troi",
  "banh-chay",
  "banh-gio",
  "banh-mi-pate",
  "banh-mi-cha-ca",
  "banh-mi-cha-lua",
  "nem-nuong",
  "thit-bacon",
  "thit-bacon-chien",
  "xuc-xich-duc",
  "xuc-xich-my",
  "xuc-xich-bo",
];

const duplicateSlugs = groupBy(slim, (item) => item.slug).map(([slug, entries]) => ({
  severity: duplicateSeverity(classifyDuplicate(entries)),
  slug,
  count: entries.length,
  action: classifyDuplicate(entries),
  entries,
}));

const duplicateDisplayNames = groupBy(slim, (item) => normalize(item.name)).map(([key, entries]) => ({
  severity: "info",
  key,
  displayName: entries[0].name,
  count: entries.length,
  entries: entries.map((item) => ({ slug: item.slug, name: item.name, category: item.category, kcal: item.kcal })),
}));

const suspiciousSlugRules = [
  { slug: "ca-pha", reason: "Tên hiển thị là Cà phê đen; slug có vẻ thiếu 'phe'." },
  { slug: "ca-pha-sua-da", reason: "Tên hiển thị là Cà phê sữa đá; slug có vẻ thiếu 'phe'." },
  { slug: "tom-sudo", reason: "Tên hiển thị là Tôm sú; slug có vẻ dính 'do'." },
];

const suspiciousSlugs = [];
const rawCookedAmbiguity = [];
for (const rule of suspiciousSlugRules) {
  const item = slim.find((food) => food.slug === rule.slug);
  if (item) suspiciousSlugs.push(issue("warning", { ...rule, name: item.name, category: item.category, suggestion: "canonical_slug_or_alias_redirect" }));
}
for (const food of fullFoods) {
  const name = String(food.name || "");
  const nameNorm = normalize(name);
  const sourceFood = sourceBySlug.get(food.slug);
  if (nameNorm.startsWith("gao ") && Number(food.kcal) > 0 && Number(food.kcal) < 250 && !isRawCookedClear(sourceFood)) {
    rawCookedAmbiguity.push(issue("warning", {
      slug: food.slug,
      name: food.name,
      reason: "Tên là gạo nhưng năng lượng thấp hơn gạo sống thông thường; cần xác nhận sống/chín trong tên/basis.",
      kcal: food.kcal,
      state: sourceFood?.state,
      basis: sourceFood?.basis,
      suggestion: "clarify_raw_or_cooked",
    }));
  }
  if (/^Cơm\s/i.test(name) && !/^Cơm\s+(cháy|dừa)/i.test(name) && Number(food.kcal) > 250 && !isRawCookedClear(sourceFood)) {
    rawCookedAmbiguity.push(issue("warning", {
      slug: food.slug,
      name: food.name,
      reason: "Tên là cơm nhưng năng lượng cao; cần xác nhận sống/chín hoặc khẩu phần.",
      kcal: food.kcal,
      state: sourceFood?.state,
      basis: sourceFood?.basis,
      suggestion: "clarify_raw_or_cooked",
    }));
  }
}

const mainFoodCategories = new Set(["Tinh bột", "Rau xanh", "Củ quả", "Trái cây", "Thịt", "Cá", "Hải sản", "Trứng", "Sữa", "Trứng sữa", "Đậu", "Hạt", "Nấm"]);
const categoryNameRules = [
  {
    names: new Set(["tai heo", "tai lon", "la sach bo", "sach bo"]),
    expectedCategories: new Set(["Thịt"]),
    reason: "Phụ phẩm động vật bị rơi vào nhóm rau do tên không có tiền tố thịt hoặc bắt đầu bằng 'lá'.",
  },
  {
    pattern: /^cá viên(?:\s|$)/i,
    expectedCategories: new Set(["Hải sản"]),
    reason: "Cá viên là sản phẩm cá chế biến, được lập chỉ mục trong nhóm Hải sản.",
  },
  {
    pattern: /^(?:cá(?! viên\b)|khô cá|lươn|ruốc cá)(?:\s|$)/i,
    expectedCategories: new Set(["Cá"]),
    reason: "Tên rõ ràng là cá/lươn hoặc sản phẩm cá nhưng bị rơi vào nhóm Hải sản chung.",
  },
  {
    pattern: /^(?:khoai\s|củ sắn(?:\s|$)|sắn củ|bột khoai|bột sắn)/i,
    expectedCategories: new Set(["Tinh bột"]),
    reason: "Khoai/sắn và bột tương ứng là nhóm tinh bột, cần thống nhất khỏi Củ quả.",
  },
  {
    pattern: /^nấm(?:\s|$)/i,
    expectedCategories: new Set(["Nấm"]),
    reason: "Tên bắt đầu bằng nấm phải được lập chỉ mục trong nhóm Nấm.",
  },
  {
    pattern: /^hạt đậu(?:\s|$)/i,
    expectedCategories: new Set(["Đậu"]),
    reason: "Hạt của các loại đậu cần thống nhất trong nhóm Đậu, không tách thành Hạt.",
  },
  {
    pattern: /^cùi dừa(?:\s|$)/i,
    expectedCategories: new Set(["Hạt"]),
    reason: "Cùi dừa tươi/khô được lập chỉ mục cùng nhóm Hạt và dừa, không để ở nhóm Hạt, đậu.",
  },
  {
    pattern: /^(?:cơm dừa nạo|dừa cơm non|dừa cơm già)(?:\s|$)/i,
    expectedCategories: new Set(["Hạt"]),
    reason: "Cơm/thịt dừa là phần giàu chất béo tương đương cùi dừa, cần đồng bộ trong nhóm Hạt.",
  },
  {
    pattern: /^dưa gang(?:\s|$)/i,
    expectedCategories: new Set(["Củ quả"]),
    reason: "Dưa gang non là quả dùng như rau; không được nhận nhầm vào nhóm Thịt do khớp chuỗi 'gan'.",
  },
  {
    pattern: /^(?:bánh hỏi|bánh ướt|bánh đa đỏ|bánh khoái|bánh khúc|bánh tẻ|bánh quẩy|bánh bao nhân thịt trứng cút|bánh chay)(?:\s|$)/i,
    expectedCategories: new Set(["Tinh bột"]),
    reason: "Bánh từ gạo/bột và món bột mặn là thực phẩm giàu tinh bột, không phải nhóm bánh kẹo.",
  },
  {
    pattern: /^(?:dưa cải muối|măng chua)(?:\s|$)/i,
    expectedCategories: new Set(["Rau xanh"]),
    reason: "Rau cải và măng vẫn thuộc nhóm rau dù đã muối/chua; cách bảo quản không đổi nhóm nguyên liệu.",
  },
  {
    pattern: /^(?:mướp hương|mướp|bí xanh)(?:\s|$)/i,
    expectedCategories: new Set(["Củ quả"]),
    reason: "Mướp và bí xanh là quả họ bầu bí, cần đồng bộ với các biến thể mướp luộc/bí đao.",
  },
  {
    pattern: /^măng (?:tươi|khô)(?:\s|$)/i,
    expectedCategories: new Set(["Rau xanh"]),
    reason: "Măng là chồi rau; trạng thái tươi hay khô không làm thay đổi nhóm nguyên liệu.",
  },
  {
    pattern: /^bắp non(?:\s|$)/i,
    expectedCategories: new Set(["Rau xanh"]),
    reason: "Ngô non được dùng như rau, đồng bộ với biến thể trái bắp non baby.",
  },
  {
    pattern: /^(?:đậu đũa|đậu rồng|giá đậu tương tươi)$/i,
    expectedCategories: new Set(["Rau xanh"]),
    reason: "Quả đậu non và giá đậu là rau tươi; chỉ hạt khô/tách hạt mới thuộc nhóm Đậu.",
  },
  {
    pattern: /^(?:gừng tươi|nghệ tươi|riềng|sả cây|ớt hiểm|ớt sừng|ớt đỏ to, tươi|ớt xanh to, tươi|hành tím|củ nén)(?:\s|$)/i,
    expectedCategories: new Set(["Rau gia vị"]),
    reason: "Rễ, củ thơm và ớt cay được dùng chủ yếu để nêm, nên thuộc nhóm Rau gia vị.",
  },
  {
    pattern: /^tỏi tây(?:\s|$)/i,
    expectedCategories: new Set(["Rau xanh"]),
    reason: "Tỏi tây là rau ăn thân/lá; không áp dụng quy tắc gia vị dành cho hành tím và củ thơm.",
  },
  {
    pattern: /^nước dưa chua(?:\s|$)/i,
    expectedCategories: new Set(["Gia vị"]),
    reason: "Nước muối dưa là nước ngâm đậm natri dùng như gia vị/nền nấu, không phải nước dùng độc lập.",
  },
  {
    pattern: /^cà pháo muối(?:\s|$)/i,
    expectedCategories: new Set(["Củ quả"]),
    reason: "Cà pháo muối vẫn là quả cà được bảo quản, không phải gia vị cô đặc.",
  },
  {
    pattern: /^chân gà sả tắc(?:\s|$)/i,
    expectedCategories: new Set(["Thịt chế biến"]),
    reason: "Chân gà sả tắc là món gà đã tẩm ướp/chế biến sẵn, cần tách khỏi nhóm thịt tươi.",
  },
  {
    pattern: /^tóp mỡ(?:\s|$)/i,
    expectedCategories: new Set(["Dầu mỡ"]),
    reason: "Tóp mỡ là phần mỡ heo đã rán, thuộc nhóm chất béo thay vì thịt chế biến.",
  },
  {
    pattern: /^cơm cháy chà bông(?:\s|$)/i,
    expectedCategories: new Set(["Tinh bột"]),
    reason: "Cơm cháy chà bông có nền cơm/gạo là thành phần chính, nên thuộc nhóm Tinh bột.",
  },
  {
    pattern: /^thịt lợn hộp(?:\s|$)/i,
    expectedCategories: new Set(["Đồ hộp"]),
    reason: "Thịt lợn hộp là sản phẩm đóng hộp, cần đồng bộ với nhóm Đồ hộp.",
  },
  {
    pattern: /^(?:thịt kho hộp \(lon\)|paté sông)(?:\s|$)/i,
    expectedCategories: new Set(["Đồ hộp"]),
    reason: "Tên sản phẩm chỉ rõ dạng thịt/patê đóng hộp, cần giữ trong nhóm Đồ hộp.",
  },
  {
    pattern: /^(?:cá viên|chả mực|chả cá|tôm viên)(?:\s|$)/i,
    expectedCategories: new Set(["Hải sản"]),
    reason: "Sản phẩm chế biến từ cá/mực/tôm cần nằm trong nhóm Hải sản, không phải Thịt chế biến.",
  },
];
const categoryNameMismatches = fullFoods
  .filter((food) => {
    const normalizedName = normalize(food.name);
    return categoryNameRules.some((rule) => {
      const matches = rule.pattern ? rule.pattern.test(food.name) : rule.names.has(normalizedName);
      return matches && !rule.expectedCategories.has(food.category);
    });
  })
  .map((food) => {
    const rule = categoryNameRules.find((candidate) => {
      return candidate.pattern ? candidate.pattern.test(food.name) : candidate.names.has(normalize(food.name));
    });
    return issue("error", {
      type: "category-name",
      slug: food.slug,
      name: food.name,
      category: food.category,
      expectedCategory: [...(rule?.expectedCategories ?? [])],
      reason: rule?.reason,
      suggestion: "fix_category_or_add_explicit_food_override",
    });
  });
const missingCoreNutrients = fullFoods
  .filter((food) => mainFoodCategories.has(food.category))
  .filter((food) => [food.kcal, food.protein, food.lipid, food.glucid].some((value) => value === null || value === undefined || value === ""))
  .map((food) => issue("error", { slug: food.slug, name: food.name, category: food.category, kcal: food.kcal, protein: food.protein, lipid: food.lipid, glucid: food.glucid }));

// Missing values must survive compact API generation as null, never as zero.
// This protects clinical filters from treating unmeasured minerals as safe.
const nutrientNullabilityErrors = sourceFoods.flatMap((food) => {
  const row = fullRowBySlug.get(food.slug);
  if (!row) return [];
  const nutrients = food.nutrients || {};
  const checks = [
    ["fiberG", 7, null],
    ["sodiumMg", 8, "low-sodium"],
    ["potassiumMg", 9, "low-potassium"],
  ];
  return checks.flatMap(([key, index, unsafeTag]) => {
    const issues = [];
    if (nutrients[key] == null && row[index] !== null) {
      issues.push(issue("error", { type: "nutrient-nullability", slug: food.slug, name: food.name, nutrient: key, compactValue: row[index], suggestion: "preserve_missing_as_null" }));
    }
    if (nutrients[key] == null && unsafeTag && String(row[10] || "").split(" ").includes(unsafeTag)) {
      issues.push(issue("error", { type: "nutrient-nullability", slug: food.slug, name: food.name, nutrient: key, unsafeTag, suggestion: "omit_safety_tag_when_nutrient_is_unknown" }));
    }
    return issues;
  });
});
const unsupportedNutrientTagErrors = sourceFoods.flatMap((food) => {
  const row = fullRowBySlug.get(food.slug);
  if (!row) return [];
  const nutrients = food.nutrients || {};
  const tags = new Set(String(row[10] || "").split(" ").filter(Boolean));
  const issues = [];
  const giTags = ["glycemic-index-low", "glycemic-index-medium", "glycemic-index-high", "glycemic-load-low", "glycemic-load-medium", "glycemic-load-high"];
  if (nutrients.glycemicIndex == null && giTags.some((tag) => tags.has(tag))) {
    issues.push(issue("error", { type: "nutrient-nullability", slug: food.slug, name: food.name, nutrient: "glycemicIndex", unsafeTags: giTags.filter((tag) => tags.has(tag)), suggestion: "do_not_infer_gi_or_gl_without_measured_gi" }));
  }
  if (nutrients.glycemicIndex != null && nutrients.carbG == null && giTags.slice(3).some((tag) => tags.has(tag))) {
    issues.push(issue("error", { type: "nutrient-nullability", slug: food.slug, name: food.name, nutrient: "carbG", unsafeTags: giTags.slice(3).filter((tag) => tags.has(tag)), suggestion: "do_not_compute_glycemic_load_when_carbohydrate_is_unknown" }));
  }
  if (nutrients.fatG == null && tags.has("low-fat")) {
    issues.push(issue("error", { type: "nutrient-nullability", slug: food.slug, name: food.name, nutrient: "fatG", unsafeTag: "low-fat", suggestion: "do_not_treat_missing_fat_as_zero" }));
  }
  const purineTags = ["low-purine", "moderate-purine", "high-purine", "very-high-purine"].filter((tag) => tags.has(tag));
  if (purineTags.length && nutrients.purineMg == null && !food.purineTier) {
    issues.push(issue("error", { type: "nutrient-nullability", slug: food.slug, name: food.name, nutrient: "purineMg", unsupportedPurineTags: purineTags, suggestion: "do_not_use_protein_as_a_purine_measurement" }));
  }
  return issues;
});
nutrientNullabilityErrors.push(...unsupportedNutrientTagErrors);

const aliasWarnings = findAliasWarnings(sourceFoods, searchFoods).map((warning) => issue("info", warning));
const aliasCollisions = aliasWarnings.filter((warning) => warning.type === "ambiguous-alias");
const aliasWarningsByType = aliasWarnings.reduce((totals, item) => {
  totals[item.type] = (totals[item.type] || 0) + 1;
  return totals;
}, {});
const compatAliasStatus = compatAliases.map(({ from, to }) => issue("info", {
  from,
  to,
  sourceExists: slimBySlug.has(from),
  targetExists: slimBySlug.has(to),
  action: "static_route_redirect_to_canonical",
}));
const cookedHighEnergyReview = sourceFoods
  .filter((food) => food.state === "cooked" && Number(food.nutrients?.energyKcal) > 180)
  // A direct, documented cooked-100g source is already resolved. Keep the
  // queue focused on records whose basis/source still needs a decision.
  .filter((food) => !["source_verified", "reviewed_keep_current"].includes(food.sourceReviewStatus) || !food.reviewNote)
  .map((food) => issue("info", {
    slug: food.slug,
    name: food.name,
    kcal: food.nutrients.energyKcal,
    basis: food.basis,
    source: food.sourceId || food.source,
    confidence: food.confidence,
    suggestion: "review_cooked_basis_or_source",
  }));
const riceSourceReview = ["com-nep", "com-gao-lut-do", "com-gao-lut-den"]
  .map((slug) => sourceBySlug.get(slug))
  .filter(Boolean)
  // Chỉ đưa vào cảnh báo các mục chưa có nguồn cooked-100g. Cơm nếp đã
  // được đối chiếu trực tiếp với USDA FDC 169711 và không còn là mục cần rà.
  .filter((food) => food.sourceId === "recipe-estimate-v1" || food.source === "recipe-estimate-v1")
  .map((food) => issue("info", {
    slug: food.slug,
    id: food.id,
    name: food.name,
    state: food.state,
    basis: food.basis,
    kcal: food.nutrients?.energyKcal,
    protein: food.nutrients?.proteinG,
    lipid: food.nutrients?.fatG,
    glucid: food.nutrients?.carbG,
    source: food.sourceId || food.source,
    confidence: food.confidence,
    note: food.note,
    suggestion: food.sourceId === "recipe-estimate-v1" || food.source === "recipe-estimate-v1" ? "needs_source_review" : "source_present",
  }));
const foodsWithDataQuality = sourceFoods.filter((food) => Boolean(food.dataQuality));
const foodsWithSourceReviewStatus = sourceFoods.filter((food) => Boolean(food.sourceReviewStatus));
const foodsNeedingExternalSource = sourceFoods.filter((food) => food.needsExternalSource === true);
const foodsNeedingDietitianReview = sourceFoods.filter((food) => food.needsDietitianReview === true);
const sourceReviewStatusCounts = foodsWithSourceReviewStatus.reduce((totals, food) => {
  totals[food.sourceReviewStatus] = (totals[food.sourceReviewStatus] || 0) + 1;
  return totals;
}, {});
const dataQualityCounts = foodsWithDataQuality.reduce((totals, food) => {
  totals[food.dataQuality] = (totals[food.dataQuality] || 0) + 1;
  return totals;
}, {});
const decisionTableMissingMetadata = decisionTableSlugs
  .map((slug) => sourceBySlug.get(slug))
  .filter((food) => !food || !food.sourceReviewStatus || !food.dataQuality || !food.reviewNote)
  .map((food) => issue("info", {
    slug: food?.slug || "missing-food",
    name: food?.name || "-",
    reason: "Decision table item is missing dataQuality/sourceReviewStatus/reviewNote metadata.",
  }));
const cookedHighEnergyWithoutReviewMetadata = cookedHighEnergyReview
  .filter((item) => {
    const food = sourceBySlug.get(item.slug);
    return !food?.sourceReviewStatus || !food?.reviewNote;
  })
  .map((item) => issue("info", {
    slug: item.slug,
    name: item.name,
    reason: "Cooked high energy item has no source review metadata yet.",
  }));

const intentionallySkippedVnMicronutrientCandidates = [
  {
    slug: "bo-trai",
    name: "Bơ",
    matchedVnName: "Bơ",
    reason: "Nguồn match có cholesterol/B12 như bơ sữa, không đủ chắc cho quả bơ.",
  },
  {
    slug: "ca-moi",
    name: "Cá mòi",
    matchedVnName: "Cá mối",
    reason: "Khác loài/tên; không dùng dữ liệu cá mối cho cá mòi.",
  },
  {
    slug: "tuong-ot",
    name: "Tương ớt",
    matchedVnName: "Tương ớt",
    reason: "Giá trị natri nguồn không phù hợp kỳ vọng gia vị mặn; cần nguồn nhãn hàng hoặc xác minh lại.",
  },
  {
    slug: "la-lot",
    name: "Lá lốt",
    matchedVnName: "Lá lốt",
    reason: "Phosphorus 980 mg/100g bất thường với rau lá; cần xác minh nguồn trước khi nhập.",
  },
  {
    slug: "luu",
    name: "Lựu",
    matchedVnName: "Lùu",
    reason: "Tên nguồn có lỗi chính tả/mapping nhập nhằng; giữ lại chờ xác minh.",
  },
  {
    slug: "gan-bo",
    name: "Gân bò",
    matchedVnName: "Gan bò",
    reason: "Khác bộ phận; không dùng dữ liệu gan bò cho gân bò.",
  },
  {
    slug: "mut-dua",
    name: "Mứt dừa",
    matchedVnName: "Mứt dứa",
    reason: "Khác thực phẩm; không dùng dữ liệu mứt dứa cho mứt dừa.",
  },
].map((item) => issue("info", {
  ...item,
  action: vnMicronutrientOverrideSlugs.has(item.slug) ? "review_existing_override" : "skip_until_verified",
}));

const allowedVnCrossrefTransformSlugs = new Set([
  "com-trang",
  "com-gao-lut",
  "com-nep",
  "gao-te",
  "bot-gao",
  "bot-nghe",
  "lap-xuong",
  "thit-ga-ta",
  "thit-lon-nac",
  "xi-dau",
  "cha-bong",
]);

function findVnCrossrefSuspiciousEntries(crossref) {
  const entries = Object.entries(crossref || {});
  const warnings = [];
  for (const [slug, match] of entries) {
    const food = slimBySlug.get(slug) || sourceBySlug.get(slug);
    const appName = food?.name || slug.replace(/-/g, " ");
    const matchedName = match?.name || "";
    const normalizedAppName = normalize(appName);
    const normalizedMatchedName = normalize(matchedName);
    const markedAppName = normalizeWithMarks(appName);
    const markedMatchedName = normalizeWithMarks(matchedName);
    const overlap = tokenOverlapRatio(appName, matchedName);

    if (!food && compatAliasTargets.has(slug)) {
      warnings.push(issue("warning", {
        type: "vn_crossref",
        subtype: "noncanonical_alias_slug_key",
        slug,
        canonicalSlug: compatAliasTargets.get(slug),
        matchedCode: match?.code,
        matchedName,
        suggestion: "move_crossref_mapping_to_canonical_slug",
      }));
      continue;
    }

    if (!matchedName || /^\d+$/.test(String(matchedName).trim())) {
      warnings.push(issue("warning", {
        type: "vn_crossref",
        subtype: "missing_or_numeric_name",
        slug,
        name: appName,
        matchedCode: match?.code,
        matchedName,
        suggestion: "verify_vietnam_fct_mapping_before_reuse",
      }));
      continue;
    }

    if (allowedVnCrossrefTransformSlugs.has(slug)) continue;

    if (normalizedAppName === normalizedMatchedName && markedAppName !== markedMatchedName) {
      warnings.push(issue("warning", {
        type: "vn_crossref",
        subtype: "diacritic_near_miss",
        slug,
        name: appName,
        matchedCode: match?.code,
        matchedName,
        suggestion: "verify_name_with_tones_marks_species_or_food_part",
      }));
      continue;
    }

    if (overlap < 0.5) {
      warnings.push(issue("info", {
        type: "vn_crossref",
        subtype: "low_name_token_overlap",
        slug,
        name: appName,
        matchedCode: match?.code,
        matchedName,
        tokenOverlapRatio: Number(overlap.toFixed(2)),
        suggestion: "manual_review_before_importing_micronutrients",
      }));
    }
  }
  return warnings;
}

const vnCrossrefEntries = Object.entries(vnCrossref || {});
const vietnamFoodCodes = new Set(vietnamFoods.map((item) => String(item.code)));
const vietnamFoodMalformedNames = vietnamFoods
  .filter((item) => {
    const name = String(item?.name_vi || "").trim();
    return !name || /^\d+$/.test(name);
  })
  .map((item) => issue("info", {
    type: "vietnam_source",
    subtype: "malformed_display_name",
    code: String(item?.code || ""),
    stt: item?.stt,
    name: item?.name_vi || "",
    action: "hide_from_lookup_ui_until_source_name_is_repaired",
  }));
const vietnamFoodDuplicateCodes = groupBy(vietnamFoods, (item) => String(item?.code || ""))
  .map(([code, entries]) => issue("info", {
    type: "vietnam_source",
    subtype: "duplicate_source_code",
    code,
    entries: entries.map((item) => ({ stt: item?.stt, name: item?.name_vi || "" })),
    action: "keep_first_named_row_in_lookup_ui",
  }));
const vnCrossrefInvalid = vnCrossrefEntries.flatMap(([slug, match]) => {
  const issues = [];
  if (!slimBySlug.has(slug) && !sourceBySlug.has(slug)) {
    issues.push(issue("error", {
      type: "vn_crossref",
      subtype: "noncanonical_slug",
      slug,
      suggestion: "remove_or_move_mapping_to_canonical_food_slug",
    }));
  }
  if (!match?.code || !vietnamFoodCodes.has(String(match.code))) {
    issues.push(issue("error", {
      type: "vn_crossref",
      subtype: "unknown_source_code",
      slug,
      matchedCode: match?.code,
      suggestion: "use_a_code_present_in_vietnam_foods_json",
    }));
  }
  if (!String(match?.name || "").trim()) {
    issues.push(issue("error", {
      type: "vn_crossref",
      subtype: "missing_source_name",
      slug,
      matchedCode: match?.code,
      suggestion: "include_the_vietnamese_source_name",
    }));
  }
  return issues;
});
const vnCrossrefSuspicious = findVnCrossrefSuspiciousEntries(vnCrossref);

const watchedDuplicates = ["nuoc-dung-ga", "nuoc-dung-nam", "nam-bao-ngu", "nam-linh-chi-nau", "vu-sua", "bo-vien", "bi-dao", "bot-san-day"];
const watchedDuplicateStatus = watchedDuplicates.map((slug) => duplicateSlugs.find((item) => item.slug === slug) || { slug, count: 0, action: "not_found_as_duplicate" });

const sourceNotes = [
  "public/api/foods-slim.json is consumed by scripts/build-search-index.py.",
  "scripts/build-foods-slim.mjs reads dist/api-foods.json and writes public/api/foods-slim.json.",
  "scripts/build-foods-full.py reads dist/api-foods.json and writes public/api/foods-full.json.",
  "scripts/build-data-all.mjs runs an Astro build before food API generation, then runs a final Astro build to copy regenerated public API files into dist.",
  "src/pages/api-foods.json.ts exports full food data from src/data/nutrition.ts at build time.",
  "No nutrition values or source data were changed by this QA script.",
  "Vietnam micronutrient overlays are intentionally conservative; skipped candidates must be verified before import.",
  "public/api/vn-crossref.json is an auxiliary, canonical-only Vietnam FCT mapping; ambiguous mappings are removed until a code/name match is verified.",
  "Malformed or duplicate rows in the upstream Vietnam FCT export are reported separately; the lookup UI applies curated display-name corrections where the source record is unambiguous and hides unresolved rows, while the raw API is preserved for provenance.",
];

const allIssues = [
  ...unregisteredSourceIds.map((source) => issue("error", {
    source,
    reason: "Food source is not registered in src/data/nutrition.ts.",
    action: "register_source_before_release",
  })),
  ...duplicateSlugs,
  ...duplicateDisplayNames,
  ...suspiciousSlugs,
  ...rawCookedAmbiguity,
  ...categoryNameMismatches,
  ...missingCoreNutrients,
  ...nutrientNullabilityErrors,
  ...aliasWarnings,
  ...compatAliasStatus,
  ...cookedHighEnergyReview,
  ...riceSourceReview,
  ...decisionTableMissingMetadata,
  ...cookedHighEnergyWithoutReviewMetadata,
  ...intentionallySkippedVnMicronutrientCandidates,
  ...vietnamFoodMalformedNames,
  ...vietnamFoodDuplicateCodes,
  ...vnCrossrefInvalid,
  ...vnCrossrefSuspicious,
];
const issuesBySeverity = allIssues.reduce((totals, item) => {
  totals[item.severity] = (totals[item.severity] || 0) + 1;
  return totals;
}, {});

const report = {
  generatedAt: new Date().toISOString(),
  counts: {
    foodsSlim: slim.length,
    foodsFull: fullFoods.length,
    searchFoods: searchFoods.length,
    duplicateSlugs: duplicateSlugs.length,
    duplicateDisplayNames: duplicateDisplayNames.length,
    suspiciousSlugs: suspiciousSlugs.length,
    rawCookedAmbiguity: rawCookedAmbiguity.length,
    categoryNameMismatches: categoryNameMismatches.length,
    missingCoreNutrients: missingCoreNutrients.length,
    nutrientNullabilityErrors: nutrientNullabilityErrors.length,
    aliasWarnings: aliasWarnings.length,
    aliasCollisions: aliasCollisions.length,
    compatAliases: compatAliasStatus.length,
    cookedHighEnergyReview: cookedHighEnergyReview.length,
    riceSourceReview: riceSourceReview.length,
    dataQuality: foodsWithDataQuality.length,
    sourceReviewStatus: foodsWithSourceReviewStatus.length,
    unregisteredSourceIds: unregisteredSourceIds.length,
    needsExternalSource: foodsNeedingExternalSource.length,
    needsDietitianReview: foodsNeedingDietitianReview.length,
    cookedHighEnergyWithoutReviewMetadata: cookedHighEnergyWithoutReviewMetadata.length,
    decisionTableMissingMetadata: decisionTableMissingMetadata.length,
    vnMicronutrientOverrides: vnMicronutrientOverrideSlugs.size,
    intentionallySkippedVnMicronutrientCandidates: intentionallySkippedVnMicronutrientCandidates.length,
    vnCrossrefMappings: vnCrossrefEntries.length,
    vnCrossrefInvalid: vnCrossrefInvalid.length,
    vnCrossrefSuspicious: vnCrossrefSuspicious.length,
    vietnamSourceMalformedNames: vietnamFoodMalformedNames.length,
    vietnamSourceDuplicateCodes: vietnamFoodDuplicateCodes.length,
  },
  dataQualityCounts,
  sourceReviewStatusCounts,
  aliasWarningsByType,
  issuesBySeverity,
  sourceNotes,
  watchedDuplicateStatus,
  compatAliasStatus,
  duplicateSlugs,
  duplicateDisplayNames,
  suspiciousSlugs,
  rawCookedAmbiguity,
  categoryNameMismatches,
  cookedHighEnergyReview,
  riceSourceReview,
  foodQualityMetadata: foodsWithSourceReviewStatus.map((food) => ({
    severity: "info",
    slug: food.slug,
    name: food.name,
    dataQuality: food.dataQuality,
    sourceReviewStatus: food.sourceReviewStatus,
    needsExternalSource: food.needsExternalSource === true,
    needsDietitianReview: food.needsDietitianReview === true,
    hasBasisNote: Boolean(food.basisNote),
    hasReviewNote: Boolean(food.reviewNote),
    candidateSource: food.candidateSource,
  })),
  decisionTableMissingMetadata,
  cookedHighEnergyWithoutReviewMetadata,
  intentionallySkippedVnMicronutrientCandidates,
  vietnamSourceMalformedNames: vietnamFoodMalformedNames,
  vietnamSourceDuplicateCodes: vietnamFoodDuplicateCodes,
  vnCrossrefInvalid,
  vnCrossrefSuspicious: vnCrossrefSuspicious.slice(0, 200),
  missingCoreNutrients,
  nutrientNullabilityErrors,
  aliasWarnings: aliasWarnings.slice(0, 200),
  aliasCollisions,
};

await mkdir(path.dirname(reportPath), { recursive: true });
await writeFile(reportPath, JSON.stringify(report, null, 2), "utf8");

console.log("Food data QA report written:", path.relative(root, reportPath));
console.log(JSON.stringify(report.counts, null, 2));
if (duplicateSlugs.length > 0) {
  console.log("Duplicate slugs:", duplicateSlugs.map((item) => `${item.slug}(${item.count})`).join(", "));
}
if ((issuesBySeverity.error || 0) > 0) {
  console.error(`Food data QA failed with ${issuesBySeverity.error} error(s).`);
  process.exit(1);
}
