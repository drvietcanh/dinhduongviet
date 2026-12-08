const SITE_ORIGIN = "https://dinh-duong-viet.pages.dev";

export interface ArticleOgMeta {
  category?: string;
  specialty?: string;
  series?: string;
  slug?: string;
}

const SPECIALTY_OG_MAP: Record<string, string> = {
  "noi-tiet": "/og/og-noi-tiet.png",
  "tim-mach": "/og/og-tim-mach.png",
  "than-tiet-nieu": "/og/og-than.png",
  than: "/og/og-than.png",
  "tieu-hoa": "/og/og-tieu-hoa.png",
  "ung-thu": "/og/og-ung-thu.png",
};

/**
 * Resolve the absolute specialty-specific Open Graph image URL for an article.
 */
export function getArticleOgImage(meta: ArticleOgMeta): string {
  if (
    meta.series === "dung-tin-ngay" ||
    meta.category === "dung-tin-ngay" ||
    meta.slug?.startsWith("dung-tin-ngay")
  ) {
    return `${SITE_ORIGIN}/og/og-dung-tin-ngay.png`;
  }

  if (meta.specialty && SPECIALTY_OG_MAP[meta.specialty]) {
    return `${SITE_ORIGIN}${SPECIALTY_OG_MAP[meta.specialty]}`;
  }

  return `${SITE_ORIGIN}/og/og-tong-quat.png`;
}
