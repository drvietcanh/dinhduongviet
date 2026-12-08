/**
 * Canonical redirect rules and sitemap exclusions for Dinh dưỡng Việt.
 * Consumed by scripts/build-redirects.mjs (generates public/_redirects)
 * and astro.config.mjs (static redirects + sitemap filter).
 */

const EXISTING_MYTH_SLUGS = [
  "dung-tin-ngay-trai-cay-thay-com",
  "dung-tin-ngay-nhin-an-giam-can",
  "dung-tin-ngay-mat-ong-tieu-duong",
  "dung-tin-ngay-gao-lut-tieu-duong",
  "dung-tin-ngay-duong-phen",
  "dung-tin-ngay-chanh-giam-mo-mau",
];

const MOVED_MYTH_SLUGS = [
  "an-nhat-muoi",
  "com-tieu-duong",
  "gan-bo-gan",
  "giam-can-nhanh",
  "gout-dam",
  "nuoc-ep-trai-cay",
  "nuoc-ham-xuong",
  "sua-hat-dam",
  "suy-than-kieng",
  "thuc-pham-chuc-nang",
];

export const REDIRECT_RULES = [
  // IA (1)
  { from: "/ban-do-benh", to: "/theo-benh#tat-ca", status: 301, group: "ia" },

  // Tools (14)
  { from: "/thong-ke", to: "/cong-cu/nhat-ky?tab=week", status: 301, group: "tool" },
  { from: "/cong-cu/muc-tieu-can-nang", to: "/cong-cu/muc-tieu-dinh-duong", status: 301, group: "tool" },
  { from: "/cong-cu/tinh-nang-luong", to: "/cong-cu/muc-tieu-dinh-duong?tab=energy", status: 301, group: "tool" },
  { from: "/cong-cu/tinh-macro", to: "/cong-cu/muc-tieu-dinh-duong?tab=macro", status: 301, group: "tool" },
  { from: "/cong-cu/ti-le-mo-co-the", to: "/cong-cu/bmi#vong-eo", status: 301, group: "tool" },
  { from: "/cong-cu/so-sanh-bua-an", to: "/cong-cu/so-sanh-thuc-pham?tab=meals", status: 301, group: "tool" },
  { from: "/cong-cu/so-sanh", to: "/cong-cu/so-sanh-thuc-pham", status: 301, group: "tool" },
  { from: "/cong-cu/bang-xep-hang", to: "/cong-cu/loc-thuc-pham?sort=protein-desc", status: 301, group: "tool" },
  { from: "/cong-cu/khau-phan-viet-clinical", to: "/cong-cu/danh-gia-bua-an", status: 301, group: "tool" },
  { from: "/cong-cu/tinh-carb", to: "/cong-cu/tinh-gl-bua-an?tab=carb", status: 301, group: "tool" },
  { from: "/cong-cu/tinh-duong-tu-do", to: "/cong-cu/duong-do-uong#duong-tu-do", status: 301, group: "tool" },
  { from: "/cong-cu/khau-phan-don-gian", to: "/cong-cu/dia-an-lanh-manh#khau-phan", status: 301, group: "tool" },
  { from: "/cong-cu/ke-hoach-bua-an", to: "/cong-cu/lap-thuc-don-tuan?mode=day", status: 301, group: "tool" },
  { from: "/cong-cu/tuong-tac-thuoc", to: "/cong-cu/tuong-tac-thuoc-thuc-pham", status: 301, group: "tool" },

  // Myths (16)
  ...EXISTING_MYTH_SLUGS.map((slug) => ({
    from: `/kien-thuc-dinh-duong/${slug}`,
    to: `/dung-tin-ngay/${slug}`,
    status: 301,
    group: "myth",
  })),
  ...MOVED_MYTH_SLUGS.map((slug) => ({
    from: `/kien-thuc-dinh-duong/canh-bao-hieu-lam-${slug}`,
    to: `/dung-tin-ngay/canh-bao-hieu-lam-${slug}`,
    status: 301,
    group: "myth",
  })),

  // Existing recipe alias (1)
  { from: "/mon-an/khoai-lang-luoc-mon-an", to: "/mon-an/khoai-lang-luoc", status: 301, group: "recipe" },
];

const MERGED_ARTICLE_STUBS = [
  "/kien-thuc-dinh-duong/chon-dau-an-lanh-manh",
  "/kien-thuc-dinh-duong/dau-da-day-nen-an-gi",
  "/kien-thuc-dinh-duong/dinh-duong-benh-phoi-copd",
  "/kien-thuc-dinh-duong/dinh-duong-benh-vay-nen-psoriasis",
  "/kien-thuc-dinh-duong/dinh-duong-lupus-ban-do",
];

const FOOD_SLUG_ALIASES = [
  "/thuc-pham/cai-bap-do-tuoi-vdd",
  "/thuc-pham/khoai-lang-nghe-tuoi-vdd",
  "/thuc-pham/ca-pha",
  "/thuc-pham/ca-pha-sua-da",
  "/thuc-pham/tom-sudo",
  "/thuc-pham/sua-ong-tho",
  "/thuc-pham/gao-nep",
  "/thuc-pham/gao-lut-do",
  "/thuc-pham/gao-lut-den",
];

function addWithAndWithoutSlash(set, path) {
  const clean = path.replace(/\/+$/, "") || "/";
  set.add(clean);
  if (clean !== "/") {
    set.add(`${clean}/`);
  }
}

export const SITEMAP_EXCLUDED_PATHS = new Set();

for (const rule of REDIRECT_RULES) {
  addWithAndWithoutSlash(SITEMAP_EXCLUDED_PATHS, rule.from);
}
for (const path of MERGED_ARTICLE_STUBS) {
  addWithAndWithoutSlash(SITEMAP_EXCLUDED_PATHS, path);
}
for (const path of FOOD_SLUG_ALIASES) {
  addWithAndWithoutSlash(SITEMAP_EXCLUDED_PATHS, path);
}
