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

// Direct final targets for moved myth slugs that were subsequently merged into knowledge pillars (avoid 2-hop chains).
const MOVED_MYTH_DIRECT_TARGETS = {
  "an-nhat-muoi": "/kien-thuc-dinh-duong/sai-lam-an-nhat",
  "com-tieu-duong": "/kien-thuc-dinh-duong/tieu-duong-an-com-duoc-khong",
  "gout-dam": "/kien-thuc-dinh-duong/gout",
  "nuoc-ep-trai-cay": "/kien-thuc-dinh-duong/nuoc-ep-khong-nhu-trai-cay",
  "nuoc-ham-xuong": "/kien-thuc-dinh-duong/nuoc-ham-xuong-canxi",
};

const ARTICLE_MERGES = [
  // Legacy JS-timeout merged stubs (5)
  { from: "/kien-thuc-dinh-duong/chon-dau-an-lanh-manh", to: "/kien-thuc-dinh-duong/chon-dau-an" },
  { from: "/kien-thuc-dinh-duong/dau-da-day-nen-an-gi", to: "/kien-thuc-dinh-duong/dau-da-day" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-benh-phoi-copd", to: "/kien-thuc-dinh-duong/dinh-duong-benh-copd" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-benh-vay-nen-psoriasis", to: "/kien-thuc-dinh-duong/dinh-duong-vay-nen-psoriasis" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-lupus-ban-do", to: "/kien-thuc-dinh-duong/lupus-ban-do-he-thong" },

  // Content cleanup merged clusters (87)
  { from: "/kien-thuc-dinh-duong/dinh-duong-benh-than-man-ckd", to: "/kien-thuc-dinh-duong/suy-than" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-suy-than", to: "/kien-thuc-dinh-duong/suy-than" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-benh-gout-axit-uric", to: "/kien-thuc-dinh-duong/gout" },
  { from: "/kien-thuc-dinh-duong/gout-khong-chi-kieng-thit-do", to: "/kien-thuc-dinh-duong/gout" },
  { from: "/kien-thuc-dinh-duong/sai-lam-gout-chi-do-thit", to: "/kien-thuc-dinh-duong/gout" },
  { from: "/dung-tin-ngay/canh-bao-hieu-lam-gout-dam", to: "/kien-thuc-dinh-duong/gout" },
  { from: "/kien-thuc-dinh-duong/tang-acid-uric-chua-gout", to: "/kien-thuc-dinh-duong/tang-acid-uric" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-da-day-trao-nguoc", to: "/kien-thuc-dinh-duong/trao-nguoc-da-day" },
  { from: "/kien-thuc-dinh-duong/o-nong-nong-rat-nguc", to: "/kien-thuc-dinh-duong/trao-nguoc-da-day" },
  { from: "/kien-thuc-dinh-duong/trao-nguoc-da-day-ban-dem-an-gi", to: "/kien-thuc-dinh-duong/trao-nguoc-ban-dem" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-benh-da-day-nen-an-gi", to: "/kien-thuc-dinh-duong/dau-da-day" },
  { from: "/kien-thuc-dinh-duong/dau-da-day-di-lam-dung-thuoc", to: "/kien-thuc-dinh-duong/dau-da-day-hp-ca-phe-thuoc-giam-dau" },
  { from: "/kien-thuc-dinh-duong/thuc-don-tieu-duong-binh-dan", to: "/kien-thuc-dinh-duong/thuc-don-tieu-duong" },
  { from: "/kien-thuc-dinh-duong/thuc-don-tieu-duong-ban-ron", to: "/kien-thuc-dinh-duong/thuc-don-tieu-duong" },
  { from: "/kien-thuc-dinh-duong/thuc-don-tieu-duong-nguoi-gia", to: "/kien-thuc-dinh-duong/thuc-don-tieu-duong" },
  { from: "/kien-thuc-dinh-duong/thuc-don-gout-binh-dan", to: "/kien-thuc-dinh-duong/thuc-don-gout" },
  { from: "/kien-thuc-dinh-duong/thuc-don-gout-ban-ron", to: "/kien-thuc-dinh-duong/thuc-don-gout" },
  { from: "/kien-thuc-dinh-duong/thuc-don-gout-nguoi-gia", to: "/kien-thuc-dinh-duong/thuc-don-gout" },
  { from: "/kien-thuc-dinh-duong/thuc-don-da-day-binh-dan", to: "/kien-thuc-dinh-duong/thuc-don-da-day" },
  { from: "/kien-thuc-dinh-duong/thuc-don-da-day-ban-ron", to: "/kien-thuc-dinh-duong/thuc-don-da-day" },
  { from: "/kien-thuc-dinh-duong/thuc-don-da-day-nguoi-gia", to: "/kien-thuc-dinh-duong/thuc-don-da-day" },
  { from: "/kien-thuc-dinh-duong/thuc-don-gan-nhiem-mo-binh-dan", to: "/kien-thuc-dinh-duong/thuc-don-gan-nhiem-mo" },
  { from: "/kien-thuc-dinh-duong/thuc-don-gan-nhiem-mo-ban-ron", to: "/kien-thuc-dinh-duong/thuc-don-gan-nhiem-mo" },
  { from: "/kien-thuc-dinh-duong/thuc-don-gan-nhiem-mo-nguoi-gia", to: "/kien-thuc-dinh-duong/thuc-don-gan-nhiem-mo" },
  { from: "/kien-thuc-dinh-duong/thuc-don-huyet-ap-binh-dan", to: "/kien-thuc-dinh-duong/thuc-don-tang-huyet-ap" },
  { from: "/kien-thuc-dinh-duong/thuc-don-huyet-ap-ban-ron", to: "/kien-thuc-dinh-duong/thuc-don-tang-huyet-ap" },
  { from: "/kien-thuc-dinh-duong/thuc-don-huyet-ap-nguoi-gia", to: "/kien-thuc-dinh-duong/thuc-don-tang-huyet-ap" },
  { from: "/kien-thuc-dinh-duong/sai-lam-tieu-duong-bo-com", to: "/kien-thuc-dinh-duong/tieu-duong-an-com-duoc-khong" },
  { from: "/dung-tin-ngay/canh-bao-hieu-lam-com-tieu-duong", to: "/kien-thuc-dinh-duong/tieu-duong-an-com-duoc-khong" },
  { from: "/kien-thuc-dinh-duong/tieu-duong-thai-ky-an-uong-theo-doi-duong-huyet", to: "/kien-thuc-dinh-duong/tieu-duong-thai-ky-gestational" },
  { from: "/kien-thuc-dinh-duong/che-do-an-lanh-manh-khi-mang-thai", to: "/kien-thuc-dinh-duong/phu-nu-mang-thai" },
  { from: "/kien-thuc-dinh-duong/vitamin-va-khoang-chat-thai-ky-folate-sat-vitamin-d", to: "/kien-thuc-dinh-duong/phu-nu-mang-thai" },
  { from: "/kien-thuc-dinh-duong/buon-non-non-nhieu-khi-mang-thai", to: "/kien-thuc-dinh-duong/om-nghen-thai-an-gi" },
  { from: "/kien-thuc-dinh-duong/nuoi-con-bang-sua-me-va-dinh-duong-me-sau-sinh", to: "/kien-thuc-dinh-duong/dinh-duong-cho-con-bu" },
  { from: "/kien-thuc-dinh-duong/an-dam-tu-6-thang-responsive-feeding", to: "/kien-thuc-dinh-duong/dinh-duong-an-dam" },
  { from: "/kien-thuc-dinh-duong/an-dam-an-toan-phong-hoc-va-soc", to: "/kien-thuc-dinh-duong/dinh-duong-an-dam" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-tre-tu-ky-adhd", to: "/kien-thuc-dinh-duong/tre-tu-ky-tang-dong-adhd" },
  { from: "/kien-thuc-dinh-duong/tre-tu-ky-an-uong-cam-giac-va-an-toan", to: "/kien-thuc-dinh-duong/tre-tu-ky-tang-dong-adhd" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-basedow-cuong-giap", to: "/kien-thuc-dinh-duong/cuong-giap-basedow" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-suy-giap", to: "/kien-thuc-dinh-duong/suy-giap-hypothyroidism" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-pcos-buong-trung-da-nang", to: "/kien-thuc-dinh-duong/buong-trung-da-nang-pcos" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-soi-than", to: "/kien-thuc-dinh-duong/soi-than-dinh-duong" },
  { from: "/kien-thuc-dinh-duong/soi-than-tai-phat-ke-hoach-phong-ngua", to: "/kien-thuc-dinh-duong/soi-than-dinh-duong" },
  { from: "/kien-thuc-dinh-duong/viem-gan-b-man-tinh", to: "/kien-thuc-dinh-duong/dinh-duong-viem-gan-b-man-tinh" },
  { from: "/kien-thuc-dinh-duong/viem-gan-virus-an-toan-thuc-pham-va-ruou-bia", to: "/kien-thuc-dinh-duong/dinh-duong-viem-gan-b-man-tinh" },
  { from: "/kien-thuc-dinh-duong/viem-da-co-dia-eczema", to: "/kien-thuc-dinh-duong/dinh-duong-eczema-viem-da-co-dia" },
  { from: "/kien-thuc-dinh-duong/eczema-va-kieng-an-khong-can-thiet", to: "/kien-thuc-dinh-duong/dinh-duong-eczema-viem-da-co-dia" },
  { from: "/kien-thuc-dinh-duong/viem-da-co-dia-thuc-pham-bo-sung-va-kiem-chung", to: "/kien-thuc-dinh-duong/dinh-duong-eczema-viem-da-co-dia" },
  { from: "/kien-thuc-dinh-duong/phuc-hoi-nhoi-mau-co-tim-stent", to: "/kien-thuc-dinh-duong/dinh-duong-sau-nhau-mau-co-tim" },
  { from: "/kien-thuc-dinh-duong/song-lau-dai-sau-dat-stent", to: "/kien-thuc-dinh-duong/dinh-duong-sau-nhau-mau-co-tim" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-sau-dot-quy", to: "/kien-thuc-dinh-duong/dot-quy-dinh-duong" },
  { from: "/kien-thuc-dinh-duong/nuot-kho-sau-dot-quy-an-uong-an-toan", to: "/kien-thuc-dinh-duong/roi-loan-nuot-dysphagia" },
  { from: "/kien-thuc-dinh-duong/nuot-kho-nguoi-cao-tuoi-danh-gia-va-an-toan", to: "/kien-thuc-dinh-duong/roi-loan-nuot-dysphagia" },
  { from: "/kien-thuc-dinh-duong/kho-mieng-kho-nuot-tai-mui-hong", to: "/kien-thuc-dinh-duong/roi-loan-nuot-dysphagia" },
  { from: "/kien-thuc-dinh-duong/sau-phau-thuat-an-gi-lanh-nhanh", to: "/kien-thuc-dinh-duong/dinh-duong-sau-phau-thuat" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-lanh-vet-thuong-sau-mo", to: "/kien-thuc-dinh-duong/dinh-duong-sau-phau-thuat" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-truoc-ngay-phau-thuat", to: "/kien-thuc-dinh-duong/dinh-duong-phau-thuat" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-phuc-hoi-sau-mo-lon-ke-hoach-xuat-vien", to: "/kien-thuc-dinh-duong/an-uong-sau-xuat-vien-phau-thuat" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-sau-cat-doan-ruot", to: "/kien-thuc-dinh-duong/hoi-chung-ruot-ngan-ostomy" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-sau-cat-ruot-non", to: "/kien-thuc-dinh-duong/hoi-chung-ruot-ngan-ostomy" },
  { from: "/kien-thuc-dinh-duong/ha-bach-cau-an-toan-thuc-pham-khi-hoa-tri", to: "/kien-thuc-dinh-duong/giam-bach-cau-an-toan-thuc-pham" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-truoc-hoa-tri-ke-hoach-bua-an", to: "/kien-thuc-dinh-duong/chuan-bi-dinh-duong-truoc-dieu-tri-ung-thu" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-sau-xa-tri-vung-dau-co", to: "/kien-thuc-dinh-duong/ung-thu-dau-co-thuc-quan-kho-nuot" },
  { from: "/kien-thuc-dinh-duong/buon-non-loet-mieng-ung-thu", to: "/kien-thuc-dinh-duong/dinh-duong-hoa-tri" },
  { from: "/kien-thuc-dinh-duong/ung-thu-vu-va-dau-nanh", to: "/dung-tin-ngay/dung-tin-ngay-sua-dau-nanh-ung-thu" },
  { from: "/kien-thuc-dinh-duong/tang-triglyceride-nang-an-uong-phong-viem-tuy", to: "/kien-thuc-dinh-duong/tang-triglyceride-nang" },
  { from: "/kien-thuc-dinh-duong/di-ung-thuc-pham-an-ngoai-doc-nhan", to: "/kien-thuc-dinh-duong/di-ung-thuc-pham-nguoi-lon-an-uong-an-toan" },
  { from: "/kien-thuc-dinh-duong/di-ung-thuc-pham-doc-nhan-va-an-toan-khi-an-ngoai", to: "/kien-thuc-dinh-duong/di-ung-thuc-pham-nguoi-lon-an-uong-an-toan" },
  { from: "/kien-thuc-dinh-duong/di-ung-thuc-pham-khi-du-lich-an-ngoai", to: "/kien-thuc-dinh-duong/di-ung-thuc-pham-nguoi-lon-an-uong-an-toan" },
  { from: "/kien-thuc-dinh-duong/di-ung-thuc-pham-ke-hoach-phan-ve-tai-nha", to: "/kien-thuc-dinh-duong/phan-ve-do-an-xu-tri-khan-cap" },
  { from: "/kien-thuc-dinh-duong/sot-xuat-huyet-bu-nuoc-an-uong-tai-nha", to: "/kien-thuc-dinh-duong/dinh-duong-sot-xuat-huyet" },
  { from: "/kien-thuc-dinh-duong/sot-xuat-huyet-uong-nuoc-dau-hieu-nang", to: "/kien-thuc-dinh-duong/dinh-duong-sot-xuat-huyet" },
  { from: "/kien-thuc-dinh-duong/lao-phoi-thuoc-va-an-uong-ho-tro", to: "/kien-thuc-dinh-duong/lao-phoi-an-uong-khi-dung-thuoc" },
  { from: "/dung-tin-ngay/canh-bao-hieu-lam-an-nhat-muoi", to: "/kien-thuc-dinh-duong/sai-lam-an-nhat" },
  { from: "/dung-tin-ngay/canh-bao-hieu-lam-nuoc-ham-xuong", to: "/kien-thuc-dinh-duong/nuoc-ham-xuong-canxi" },
  { from: "/dung-tin-ngay/canh-bao-hieu-lam-nuoc-ep-trai-cay", to: "/kien-thuc-dinh-duong/nuoc-ep-khong-nhu-trai-cay" },
  { from: "/kien-thuc-dinh-duong/phong-chong-loang-xuong", to: "/kien-thuc-dinh-duong/loang-xuong" },
  { from: "/kien-thuc-dinh-duong/sai-lam-loang-xuong-chi-canxi", to: "/kien-thuc-dinh-duong/loang-xuong" },
  { from: "/kien-thuc-dinh-duong/che-do-dash-tang-huyet-ap", to: "/kien-thuc-dinh-duong/cao-huyet-ap-dash-diet" },
  { from: "/kien-thuc-dinh-duong/thieu-sat-thieu-mau-bo-sung-tu-dau", to: "/kien-thuc-dinh-duong/thieu-mau" },
  { from: "/kien-thuc-dinh-duong/sai-lam-thieu-mau-uong-sat", to: "/kien-thuc-dinh-duong/thieu-mau" },
  { from: "/kien-thuc-dinh-duong/tao-bon-ibs", to: "/kien-thuc-dinh-duong/dinh-duong-hoi-chung-tieu-hoa-ibs" },
  { from: "/kien-thuc-dinh-duong/ibs-an-ngoai-low-fodmap-kieu-viet", to: "/kien-thuc-dinh-duong/low-fodmap-kieu-viet-cho-ibs" },
  { from: "/kien-thuc-dinh-duong/dinh-duong-tuoi-day-thi", to: "/kien-thuc-dinh-duong/tang-chieu-cao-tuoi-day-thi" },
  { from: "/kien-thuc-dinh-duong/bua-sang-lanh-manh", to: "/kien-thuc-dinh-duong/bua-sang-lanh-manh-kieu-viet" },
  { from: "/kien-thuc-dinh-duong/trao-nguoc-thanh-quan-giong-noi-va-thoi-quen-an-uong", to: "/kien-thuc-dinh-duong/trao-nguoc-thanh-quan-an-uong-giam-kich-ung" },
  { from: "/kien-thuc-dinh-duong/doc-nhan-dinh-duong", to: "/kien-thuc-dinh-duong/doc-nhan-thuc-pham" },
];

const RAW_REDIRECT_RULES = [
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
    to: MOVED_MYTH_DIRECT_TARGETS[slug] || `/dung-tin-ngay/canh-bao-hieu-lam-${slug}`,
    status: 301,
    group: "myth",
  })),

  // Existing recipe alias (1)
  { from: "/mon-an/khoai-lang-luoc-mon-an", to: "/mon-an/khoai-lang-luoc", status: 301, group: "recipe" },

  // Renamed food slugs (2)
  { from: "/thuc-pham/long-den-trung-ga", to: "/thuc-pham/long-do-trung-ga", status: 301, group: "food" },
  { from: "/thuc-pham/pathe-son", to: "/thuc-pham/pate-dong-hop", status: 301, group: "food" },

  // Merged articles (92)
  ...ARTICLE_MERGES.map((rule) => ({
    ...rule,
    status: 301,
    group: "article",
  })),
];

function withTrailingSlash(target) {
  const match = target.match(/^([^?#]+)(.*)$/);
  if (!match) return target;
  const [, path, rest] = match;
  if (path === "/" || path.endsWith("/") || /\.[a-z0-9]{1,5}$/i.test(path)) {
    return target;
  }
  return `${path}/${rest}`;
}

export const REDIRECT_RULES = RAW_REDIRECT_RULES.map((rule) => ({
  ...rule,
  to: withTrailingSlash(rule.to),
}));

const EXTRA_SITEMAP_EXCLUDED_PATHS = [
  "/cong-cu/nhat-ky",
  "/cong-cu/them-thuc-pham-dong-goi",
  "/du-lieu-cua-toi",
  "/offline",
];

const THIN_ARTICLE_PATHS = [
  "/kien-thuc-dinh-duong/copd-kho-mieng-oxy-an-uong-de-de-chiu",
  "/kien-thuc-dinh-duong/benh-than-do-thuoc-giam-dau-nsaid",
  "/kien-thuc-dinh-duong/cham-soc-giong-noi-khi-khan-tieng-keo-dai",
  "/kien-thuc-dinh-duong/rung-nhi-chong-dong-va-thuc-pham",
  "/kien-thuc-dinh-duong/thuc-pham-bo-sung-o-nguoi-co-di-ung",
  "/kien-thuc-dinh-duong/nhiem-trung-tieu-tai-dien-phong-ngua",
  "/kien-thuc-dinh-duong/phuc-hoi-dinh-duong-sau-viem-phoi",
  "/kien-thuc-dinh-duong/thieu-sat-tre-nho-thuc-pham-va-bo-sung",
  "/kien-thuc-dinh-duong/bua-an-hoc-duong-va-tang-truong-tre",
  "/kien-thuc-dinh-duong/hen-suyen-thuc-pham-kich-hoat-va-nhat-ky",
  "/kien-thuc-dinh-duong/an-chay-va-tap-suc-manh-du-dam",
  "/kien-thuc-dinh-duong/may-day-man-va-nhat-ky-thuc-an",
  "/kien-thuc-dinh-duong/tieu-chay-man-kem-hap-thu-can-danh-gia-gi",
  "/kien-thuc-dinh-duong/caffeine-thuc-pham-bo-sung-the-thao-an-toan",
  "/kien-thuc-dinh-duong/dong-kinh-thuoc-va-thuc-pham-tuong-tac",
  "/kien-thuc-dinh-duong/vay-nen-an-uong-va-kiem-soat-can-nang",
  "/kien-thuc-dinh-duong/dinh-duong-ho-tro-lanh-vet-thuong-da",
  "/kien-thuc-dinh-duong/dinh-duong-sau-ghep-than-tacrolimus-an-toan",
  "/kien-thuc-dinh-duong/phan-ve-do-an-ket-hop-van-dong",
  "/kien-thuc-dinh-duong/hiv-an-toan-thuc-pham-va-tuong-tac-thuoc",
  "/kien-thuc-dinh-duong/benh-meniere-giam-muoi-va-theo-doi-chong-mat",
  "/kien-thuc-dinh-duong/bua-an-truoc-tap-cho-nguoi-moi-bat-dau",
  "/kien-thuc-dinh-duong/tre-an-chon-loc-va-cach-mo-rong-thuc-pham",
  "/kien-thuc-dinh-duong/mun-trung-ca-va-che-do-an-chi-so-duong-huyet-thap",
  "/kien-thuc-dinh-duong/da-thuoc-nguoi-cao-tuoi-ra-soat-thuoc-va-bua-an",
  "/kien-thuc-dinh-duong/kho-tho-khi-an-chia-bua-va-tu-the",
  "/kien-thuc-dinh-duong/tap-luyen-khi-co-benh-man-tinh",
  "/kien-thuc-dinh-duong/dai-thao-duong-bien-chung-mat-than-kinh-an-uong",
  "/kien-thuc-dinh-duong/tao-bon-sau-phau-thuat",
  "/kien-thuc-dinh-duong/viem-hong-an-uong-khi-dau",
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
  "/thuc-pham/long-den-trung-ga",
  "/thuc-pham/pathe-son",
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
for (const path of EXTRA_SITEMAP_EXCLUDED_PATHS) {
  addWithAndWithoutSlash(SITEMAP_EXCLUDED_PATHS, path);
}
for (const path of THIN_ARTICLE_PATHS) {
  addWithAndWithoutSlash(SITEMAP_EXCLUDED_PATHS, path);
}
