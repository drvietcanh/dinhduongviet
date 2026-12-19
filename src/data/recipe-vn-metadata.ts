export type RecipeVnCategory =
  | "Món nước"
  | "Cơm & Món mặn"
  | "Canh & Súp"
  | "Rau xào & Gỏi"
  | "Bánh & Ăn sáng"
  | "Cháo"
  | "Ăn vặt & Chè"
  | "Đồ uống"
  | "Món chay";

export type RecipeVnRegion = "bac" | "trung" | "nam" | "pho-bien";

export type RecipeVnMetadata = {
  category: RecipeVnCategory;
  region: RecipeVnRegion;
  regionLabel: string;
};

export const RECIPE_VN_CATEGORIES: readonly RecipeVnCategory[] = [
  "Món nước",
  "Cơm & Món mặn",
  "Canh & Súp",
  "Rau xào & Gỏi",
  "Bánh & Ăn sáng",
  "Cháo",
  "Ăn vặt & Chè",
  "Đồ uống",
  "Món chay",
] as const;

export const RECIPE_VN_REGION_LABELS: Record<RecipeVnRegion, string> = {
  bac: "Miền Bắc",
  trung: "Miền Trung",
  nam: "Miền Nam",
  "pho-bien": "Phổ biến toàn quốc",
};

type RecipeMetadataOverride = {
  category?: RecipeVnCategory;
  region?: RecipeVnRegion;
};

/**
 * Curated Vietnamese culinary overrides keyed by recipe slug.
 * Covers regional specialties (Bắc / Trung / Nam) and edge-case dish names
 * where rule-based classification alone could be ambiguous.
 */
const RECIPE_METADATA_OVERRIDES: Record<string, RecipeMetadataOverride> = {
  // ── Miền Bắc ──
  "pho-bo": { category: "Món nước", region: "bac" },
  "pho-ga": { category: "Món nước", region: "bac" },
  "pho-tai": { category: "Món nước", region: "bac" },
  "pho-nam": { category: "Món nước", region: "bac" },
  "pho-sot-vang": { category: "Món nước", region: "bac" },
  "pho-xao-bo": { category: "Món nước", region: "bac" },
  "pho-cuon": { category: "Bánh & Ăn sáng", region: "bac" },
  "bun-cha": { category: "Món nước", region: "bac" },
  "bun-cha-ha-noi": { category: "Món nước", region: "bac" },
  "bun-thang": { category: "Món nước", region: "bac" },
  "bun-rieu-cua": { category: "Món nước", region: "bac" },
  "bun-rieu-oc": { category: "Món nước", region: "bac" },
  "bun-moc": { category: "Món nước", region: "bac" },
  "bun-dau-mam-tom": { category: "Món nước", region: "bac" },
  "bun-ngan": { category: "Món nước", region: "bac" },
  "bun-ca-ro-dong": { category: "Món nước", region: "bac" },
  "bun-suon-chua": { category: "Món nước", region: "bac" },
  "banh-da-cua-hai-phong": { category: "Món nước", region: "bac" },
  "mien-ngan": { category: "Món nước", region: "bac" },
  "mien-lon": { category: "Món nước", region: "bac" },
  "mien-luon": { category: "Món nước", region: "bac" },
  "lau-rieu-cua-bap-bo": { category: "Món nước", region: "bac" },
  "cha-ca-la-vong": { category: "Cơm & Món mặn", region: "bac" },
  "cha-muc-ha-long": { category: "Cơm & Món mặn", region: "bac" },
  "cha-ruoi": { category: "Cơm & Món mặn", region: "bac" },
  "cha-com": { category: "Cơm & Món mặn", region: "bac" },
  "thit-trau-gac-bep-phan": { category: "Cơm & Món mặn", region: "bac" },
  "vit-om-sau": { category: "Cơm & Món mặn", region: "bac" },
  "oc-buou-nau-chuoi-dau": { category: "Cơm & Món mặn", region: "bac" },
  "ca-chep-om-dua": { category: "Cơm & Món mặn", region: "bac" },
  "ca-chep-kho-tuong": { category: "Cơm & Món mặn", region: "bac" },
  "nem-ran": { category: "Cơm & Món mặn", region: "bac" },
  "com-rang-dua-bo": { category: "Cơm & Món mặn", region: "bac" },
  "cha-ga-ngai-cuu": { category: "Cơm & Món mặn", region: "bac" },
  "de-tai-chanh": { category: "Cơm & Món mặn", region: "bac" },
  "canh-cua-rau-day": { category: "Canh & Súp", region: "bac" },
  "canh-mong-toi-cua": { category: "Canh & Súp", region: "bac" },
  "nom-du-du": { category: "Rau xào & Gỏi", region: "bac" },
  "nom-bo-kho": { category: "Rau xào & Gỏi", region: "bac" },
  "nom-hoa-chuoi": { category: "Rau xào & Gỏi", region: "bac" },
  "nom-rau-muong": { category: "Rau xào & Gỏi", region: "bac" },
  "banh-chung": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-chung-ran": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-cuon": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-cuon-nhan-thit": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-cuon-nong": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-duc-mon": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-duc-nong": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-gio-nhan-thit": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-com": { category: "Bánh & Ăn sáng", region: "bac" },
  "banh-dau-xanh-mon": { category: "Bánh & Ăn sáng", region: "bac" },
  "xoi-xeo": { category: "Bánh & Ăn sáng", region: "bac" },
  "xoi-com": { category: "Bánh & Ăn sáng", region: "bac" },
  "xoi-vo": { category: "Bánh & Ăn sáng", region: "bac" },
  "xoi-gac": { category: "Bánh & Ăn sáng", region: "bac" },
  "chao-suon": { category: "Cháo", region: "bac" },
  "cha-lon-ngai-cuu": { category: "Cháo", region: "bac" },
  "com-chay": { category: "Ăn vặt & Chè", region: "bac" },
  "sua-chua-nep-cam": { category: "Ăn vặt & Chè", region: "bac" },
  "tra-chanh": { category: "Đồ uống", region: "bac" },
  "tra-chanh-tuoi": { category: "Đồ uống", region: "bac" },
  "nuoc-san-day": { category: "Đồ uống", region: "bac" },

  // ── Miền Trung ──
  "bun-bo-hue": { category: "Món nước", region: "trung" },
  "bun-hen-hue": { category: "Món nước", region: "trung" },
  "mi-quang": { category: "Món nước", region: "trung" },
  "mi-quang-ga": { category: "Món nước", region: "trung" },
  "mi-quang-tom-thit": { category: "Món nước", region: "trung" },
  "cao-lau-hoi-an": { category: "Món nước", region: "trung" },
  "mien-luon-nghe-an": { category: "Món nước", region: "trung" },
  "banh-canh-ca-loc-mien-trung": { category: "Món nước", region: "trung" },
  "banh-canh-ca-loc": { category: "Món nước", region: "trung" },
  "banh-canh-cha-ca": { category: "Món nước", region: "trung" },
  "bun-ca-nha-trang": { category: "Món nước", region: "trung" },
  "bun-cha-ca": { category: "Món nước", region: "trung" },
  "bun-ca-thu": { category: "Món nước", region: "trung" },
  "lau-ga-la-e": { category: "Món nước", region: "trung" },
  "com-hen": { category: "Cơm & Món mặn", region: "trung" },
  "com-am-phu": { category: "Cơm & Món mặn", region: "trung" },
  "nem-lui-hue": { category: "Cơm & Món mặn", region: "trung" },
  "nem-nuong-nha-trang": { category: "Cơm & Món mặn", region: "trung" },
  "banh-trang-cuon-thit-heo-da-nang": { category: "Cơm & Món mặn", region: "trung" },
  "ca-bong-song-tra-kho-tieu": { category: "Cơm & Món mặn", region: "trung" },
  "ca-kho-thom-kieu-trung": { category: "Cơm & Món mặn", region: "trung" },
  "ca-nuc-kho-thom": { category: "Cơm & Món mặn", region: "trung" },
  "thit-kho-mam-ruoc": { category: "Cơm & Món mặn", region: "trung" },
  "canh-atiso-bong-he": { category: "Canh & Súp", region: "trung" },
  "canh-hen-nau-chua": { category: "Canh & Súp", region: "trung" },
  "banh-beo": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-beo-nuoc-leo": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-bot-loc": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-nam": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-ram-it": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-xeo-mien-trung": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-can-nuong": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-can-mon": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-uot-thit-nuong": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-hoi-thit-nuong": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-it-la-gai": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-mi-cha-ca": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-mi-cha-ca-thu": { category: "Bánh & Ăn sáng", region: "trung" },
  "banh-trang-nuong": { category: "Ăn vặt & Chè", region: "trung" },
  "che-bap": { category: "Ăn vặt & Chè", region: "trung" },
  "che-hat-sen": { category: "Ăn vặt & Chè", region: "trung" },

  // ── Miền Nam ──
  "hu-tieu-nam-vang": { category: "Món nước", region: "nam" },
  "hutieu-bo-kho": { category: "Món nước", region: "nam" },
  "hu-tieu-my-tho": { category: "Món nước", region: "nam" },
  "hu-tieu-sa-dec": { category: "Món nước", region: "nam" },
  "hu-tieu-go": { category: "Món nước", region: "nam" },
  "hu-tieu-xao": { category: "Món nước", region: "nam" },
  "bun-mam": { category: "Món nước", region: "nam" },
  "bun-mam-mien-tay": { category: "Món nước", region: "nam" },
  "bun-bo-nam-bo": { category: "Món nước", region: "nam" },
  "bun-thit-nuong": { category: "Món nước", region: "nam" },
  "bun-ken-phu-quoc": { category: "Món nước", region: "nam" },
  "bun-quay": { category: "Món nước", region: "nam" },
  "banh-canh-trang-bang": { category: "Món nước", region: "nam" },
  "banh-canh-cua": { category: "Món nước", region: "nam" },
  "mi-vit-tiem": { category: "Món nước", region: "nam" },
  "mi-hoanh-thanh": { category: "Món nước", region: "nam" },
  "lau-mam-mien-tay": { category: "Món nước", region: "nam" },
  "lau-ca-keo-la-giang": { category: "Món nước", region: "nam" },
  "lau-bo-nhung-dam": { category: "Món nước", region: "nam" },
  "com-tam-suon": { category: "Cơm & Món mặn", region: "nam" },
  "com-tam-suon-bi-cha": { category: "Cơm & Món mặn", region: "nam" },
  "ca-kho-to": { category: "Cơm & Món mặn", region: "nam" },
  "ca-loc-kho-to": { category: "Cơm & Món mặn", region: "nam" },
  "ca-basa-kho-to": { category: "Cơm & Món mặn", region: "nam" },
  "ca-keo-kho-rau-ram": { category: "Cơm & Món mặn", region: "nam" },
  "ca-keo-nuong-muoi-ot": { category: "Cơm & Món mặn", region: "nam" },
  "ca-loc-nuong-trui": { category: "Cơm & Món mặn", region: "nam" },
  "ca-loc-hap": { category: "Cơm & Món mặn", region: "nam" },
  "ca-pheo-rim-man": { category: "Cơm & Món mặn", region: "nam" },
  "thit-kho-heo": { category: "Cơm & Món mặn", region: "nam" },
  "thit-ba-chi-kho-tau": { category: "Cơm & Món mặn", region: "nam" },
  "vit-nau-chao": { category: "Cơm & Món mặn", region: "nam" },
  "bo-kho": { category: "Cơm & Món mặn", region: "nam" },
  "bo-ne-op-la": { category: "Cơm & Món mặn", region: "nam" },
  "bo-la-lot": { category: "Cơm & Món mặn", region: "nam" },
  "thit-bo-nuong-la-lot": { category: "Cơm & Món mặn", region: "nam" },
  "bo-nhung-giam": { category: "Cơm & Món mặn", region: "nam" },
  "oc-len-xao-dua": { category: "Cơm & Món mặn", region: "nam" },
  "vu-heo-nuong-chao": { category: "Cơm & Món mặn", region: "nam" },
  "tom-hap-nuoc-dua": { category: "Cơm & Món mặn", region: "nam" },
  "dau-hu-chien-nuoc-mam": { category: "Cơm & Món mặn", region: "nam" },
  "cha-gio-hai-san": { category: "Cơm & Món mặn", region: "nam" },
  "canh-chua-ca": { category: "Canh & Súp", region: "nam" },
  "canh-chua-bong-sung-ca-loc": { category: "Canh & Súp", region: "nam" },
  "canh-chua-bong-dien-dien": { category: "Canh & Súp", region: "nam" },
  "canh-ca-pheo-chua": { category: "Canh & Súp", region: "nam" },
  "canh-chua-tom": { category: "Canh & Súp", region: "nam" },
  "canh-khoai-mo": { category: "Canh & Súp", region: "nam" },
  "canh-kho-qua-nhoi-thit": { category: "Canh & Súp", region: "nam" },
  "canh-chua-chay": { category: "Món chay", region: "nam" },
  "goi-cuon": { category: "Rau xào & Gỏi", region: "nam" },
  "goi-cuon-tom-thit": { category: "Rau xào & Gỏi", region: "nam" },
  "goi-bon-bon-tom-thit": { category: "Rau xào & Gỏi", region: "nam" },
  "goi-buoi-tom-thit": { category: "Rau xào & Gỏi", region: "nam" },
  "goi-nghe-sen": { category: "Rau xào & Gỏi", region: "nam" },
  "goi-ngo-sen-chay": { category: "Món chay", region: "nam" },
  "goi-xoai-ca-kho": { category: "Rau xào & Gỏi", region: "nam" },
  "goi-bo-bop-thau": { category: "Rau xào & Gỏi", region: "nam" },
  "rau-muong-luoc-cham-kho-quet": { category: "Rau xào & Gỏi", region: "nam" },
  "chao-ca-loc": { category: "Cháo", region: "nam" },
  "chao-trang-hot-vit-muoi": { category: "Cháo", region: "nam" },
  "chao-huyet": { category: "Cháo", region: "nam" },
  "banh-xeo": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-xeo-mien-tay": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-khot": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-tet": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-tet-la-cam-phan": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-tam-bi": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-tam-bi-mien-tay": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-tam": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-pia": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-bo": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-bo-nuong": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-da-lon": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-chuoi": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-it-tran": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-mi-bo-kho": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-mi-xiu-mai": { category: "Bánh & Ăn sáng", region: "nam" },
  "banh-trang-tron": { category: "Ăn vặt & Chè", region: "nam" },
  "banh-phong-tom-mon": { category: "Ăn vặt & Chè", region: "nam" },
  "bot-chien": { category: "Ăn vặt & Chè", region: "nam" },
  "bo-bia": { category: "Ăn vặt & Chè", region: "nam" },
  "bi-cuon": { category: "Ăn vặt & Chè", region: "nam" },
  "ca-na-cham-muoi-ot": { category: "Ăn vặt & Chè", region: "nam" },
  "chuoi-chien": { category: "Ăn vặt & Chè", region: "nam" },
  "che-ba-ba": { category: "Ăn vặt & Chè", region: "nam" },
  "che-ba-ba-khoai": { category: "Ăn vặt & Chè", region: "nam" },
  "che-buoi": { category: "Ăn vặt & Chè", region: "nam" },
  "che-buoi-dau-xanh": { category: "Ăn vặt & Chè", region: "nam" },
  "che-thai": { category: "Ăn vặt & Chè", region: "nam" },
  "che-chuoi": { category: "Ăn vặt & Chè", region: "nam" },
  "che-dau-do-banh-lot": { category: "Ăn vặt & Chè", region: "nam" },
  "che-khuc-bach": { category: "Ăn vặt & Chè", region: "nam" },
  "che-khuc-bach-trai-cay": { category: "Ăn vặt & Chè", region: "nam" },
  "sam-bo-luong": { category: "Ăn vặt & Chè", region: "nam" },
  "tau-hu-nuoc-duong": { category: "Ăn vặt & Chè", region: "nam" },
  "nuoc-sam-bo-luong": { category: "Đồ uống", region: "nam" },
  "ca-phe-sua-da": { category: "Đồ uống", region: "nam" },
  "ca-phe-sua-da-mon": { category: "Đồ uống", region: "nam" },
  "tra-tac": { category: "Đồ uống", region: "nam" },

  // ── Edge-case category overrides (Phổ biến toàn quốc) ──
  "cha-o": { category: "Cháo", region: "pho-bien" },
  "chao-sup": { category: "Canh & Súp", region: "pho-bien" },
  "canh-ga-chien-phao": { category: "Canh & Súp", region: "pho-bien" },
  "banh-flan": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "banh-cam": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "banh-cay": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "banh-tieu-ran": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "banh-tieu-chien": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "lu-luoc": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "khoai-lang-luoc": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "khoai-lang-nuong": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "khoai-lang-chien": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "khoai-lang-chien-gion": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "khoai-tay-chien": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "khoai-mon-hap-nuoc-dua": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "bap-nuong-mo-hanh": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "dau-phong-luoc": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "hat-me-kho-xao-dam": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "ca-vien-chien": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "trung-lon": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "thit-xien-nuong": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "dia-trai-cay": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "dua-hau-don-gian": { category: "Ăn vặt & Chè", region: "pho-bien" },
  "dua-mon-an-kem": { category: "Rau xào & Gỏi", region: "pho-bien" },
  "ram-cuon-cai-thao": { category: "Rau xào & Gỏi", region: "pho-bien" },
  "ca-tim-nuong": { category: "Rau xào & Gỏi", region: "pho-bien" },
  "mang-bo-xao-toi": { category: "Rau xào & Gỏi", region: "pho-bien" },
  "sup-lo-xao-tom": { category: "Rau xào & Gỏi", region: "pho-bien" },
  "sup-lo-trang-xao-toi": { category: "Rau xào & Gỏi", region: "pho-bien" },
  "dau-phu-xao-nam": { category: "Món chay", region: "pho-bien" },
  "dau-phu-sot-tuong": { category: "Món chay", region: "pho-bien" },
  "dau-hu-kho-nam": { category: "Món chay", region: "pho-bien" },
  "dau-hu-sot-nam": { category: "Món chay", region: "pho-bien" },
  "dau-hu-xao-sa-ot": { category: "Món chay", region: "pho-bien" },
  "dau-phu-sot-ca-chua": { category: "Cơm & Món mặn", region: "pho-bien" },
  "dau-hu-chien-sa": { category: "Cơm & Món mặn", region: "pho-bien" },
  "dau-hu-nhoi-thit": { category: "Cơm & Món mặn", region: "pho-bien" },
};

function normalizeVi(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

const ANIMAL_OR_FISH_SAUCE_RE =
  /(thit|bo|heo|ga|vit|ngan|ech|de|ca-|ca_|tom|muc|cua|ghe|oc|ngheu|so-|hau|tep|suon|gio-heo|cha-lua|cha-ca|lap-xuong|trung|nuoc-mam|mam-tom|mam-ruoc|nuoc-dung-ga|nuoc-dung-bo|nuoc-dung-xuong|doi-truong|da-heo|pate)/i;

function isPlantBasedByItems(items?: { foodId: string }[]): boolean {
  if (!items || items.length === 0) return false;
  return items.every((item) => !ANIMAL_OR_FISH_SAUCE_RE.test(item.foodId));
}

function classifyCategoryByRules(recipe: {
  slug: string;
  name: string;
  tags?: string[];
  items?: { foodId: string }[];
}): RecipeVnCategory {
  const name = recipe.name.trim();
  const nameLower = name.toLowerCase();
  const norm = normalizeVi(name);
  const slug = recipe.slug.toLowerCase();
  const tags = new Set((recipe.tags ?? []).map((t) => t.toLowerCase()));

  // 1. Explicitly vegetarian ("chay", excluding "cơm cháy") or plant-based tofu mains
  if (/(?:^|\s)chay(?:\s|$)/i.test(nameLower) && !/cơm cháy/i.test(nameLower)) {
    return "Món chay";
  }
  if (
    /^(đậu phụ|đậu hũ)(?:\s|$)/i.test(nameLower) &&
    (tags.has("vegetarian") || tags.has("vegan") || isPlantBasedByItems(recipe.items))
  ) {
    return "Món chay";
  }

  // 2. Cháo (porridge — use Vietnamese diacritic "cháo" to avoid "chao" fermented tofu)
  if (/^cháo(?:\s|$)/i.test(nameLower) || slug.startsWith("chao-")) {
    return "Cháo";
  }

  // 3. Đồ uống (beverages — exclude "chè")
  if (
    !/^chè(?:\s|$)/i.test(nameLower) &&
    (tags.has("drink") ||
      tags.has("juice") ||
      tags.has("smoothie") ||
      tags.has("coffee") ||
      /^(sinh to|nuoc ep|nuoc mia|nuoc chanh|nuoc dau|nuoc san|nuoc sam|sua dau|tra |ca phe)(?:\s|$)/i.test(norm))
  ) {
    return "Đồ uống";
  }

  // 4. Ăn vặt & Chè (chè, kem, rau câu, tàu hũ, snacks)
  if (
    /^chè(?:\s|$)/i.test(nameLower) ||
    /^(kem |rau cau|sam bo luong|tau hu|sua chua|banh trang tron|banh trang nuong|banh flan|banh phong|bot chien|ca vien|trung lon|bo bia|bi cuon|com chay|dia trai cay|dua hau)/i.test(
      norm,
    ) ||
    tags.has("dessert") ||
    tags.has("sweet-soup") ||
    tags.has("snack") ||
    tags.has("fruit")
  ) {
    return "Ăn vặt & Chè";
  }

  // 5. Món nước (phở, bún, hủ tiếu, mì, miến, bánh canh, bánh đa cua, cao lầu, lẩu)
  if (
    /^(pho|bun|hu tieu|mi|mien|banh canh|banh da cua|cao lau|lau)(?:\s|$)/i.test(norm) &&
    !/^pho cuon(?:\s|$)/i.test(norm)
  ) {
    return "Món nước";
  }

  // 6. Canh & Súp (guard against "súp lơ" cauliflower stir-fry)
  if (
    (/^canh(?:\s|$)/i.test(norm) || (/^sup(?:\s|$)/i.test(norm) && !/^sup lo(?:\s|$)/i.test(norm))) ||
    (tags.has("soup") && !norm.includes("lau "))
  ) {
    return "Canh & Súp";
  }

  // 7. Bánh & Ăn sáng (bánh mì, xôi, bánh truyền thống)
  if (/^(banh|xoi)(?:\s|$)/i.test(norm)) {
    return "Bánh & Ăn sáng";
  }

  // 8. Rau xào & Gỏi (gỏi, nộm, salad, rau luộc/xào, nấm xào, củ xào)
  if (
    /^(goi|nom|salad)(?:\s|$)/i.test(norm) ||
    /^(rau |mong toi|cai |sup lo|bong cai|dau que|mang tay|mang bo|nam |su su|su hao|kho qua xao|ca tim|dua mon)/i.test(
      norm,
    ) ||
    tags.has("salad") ||
    tags.has("vegetable")
  ) {
    return "Rau xào & Gỏi";
  }

  // 9. Default: Cơm & Món mặn (cơm, thịt/cá/tôm/mực/gà/vịt/ốc/chả/nem/trứng)
  return "Cơm & Món mặn";
}

function classifyRegionByRules(recipe: {
  slug: string;
  name: string;
  tags?: string[];
}): RecipeVnRegion {
  const norm = normalizeVi(recipe.name);
  const slug = recipe.slug.toLowerCase();
  const tags = new Set((recipe.tags ?? []).map((t) => t.toLowerCase()));

  if (
    tags.has("northern-vietnam") ||
    /\b(ha noi|hai phong|ha long|la vong|tay bac|bac bo|mien bac)\b/.test(norm) ||
    /(ha-noi|hai-phong|ha-long|la-vong|mien-bac)/.test(slug)
  ) {
    return "bac";
  }

  if (
    tags.has("central-vietnam") ||
    /\b(hue|da nang|hoi an|quang|nghe an|nha trang|song tra|trung bo|mien trung)\b/.test(norm) ||
    /(hue|da-nang|hoi-an|mi-quang|nghe-an|nha-trang|mien-trung|kieu-trung)/.test(slug)
  ) {
    return "trung";
  }

  if (
    tags.has("southern-vietnam") ||
    tags.has("southern-bietnam") ||
    tags.has("mien-tay") ||
    /\b(nam bo|nam vang|mien tay|sai gon|my tho|sa dec|trang bang|phu quoc|soc trang|mien nam)\b/.test(norm) ||
    /(nam-bo|nam-vang|mien-tay|my-tho|sa-dec|trang-bang|phu-quoc|mien-nam)/.test(slug)
  ) {
    return "nam";
  }

  return "pho-bien";
}

export function getRecipeVnMetadata(recipe: {
  slug: string;
  name: string;
  tags?: string[];
  items?: { foodId: string }[];
}): RecipeVnMetadata {
  const override = RECIPE_METADATA_OVERRIDES[recipe.slug];
  const category = override?.category ?? classifyCategoryByRules(recipe);
  const region = override?.region ?? classifyRegionByRules(recipe);
  return {
    category,
    region,
    regionLabel: RECIPE_VN_REGION_LABELS[region],
  };
}
