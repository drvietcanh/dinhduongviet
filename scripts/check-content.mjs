import fs from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

let tsHooksRegistered = false;
function ensureExtensionlessTsResolution() {
  if (tsHooksRegistered) return;
  tsHooksRegistered = true;
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (
        (specifier.startsWith("./") || specifier.startsWith("../")) &&
        !path.extname(specifier) &&
        context.parentURL?.startsWith("file:")
      ) {
        const parentPath = fileURLToPath(context.parentURL);
        for (const ext of [".ts", ".mts", ".mjs", ".js"]) {
          const candidate = path.resolve(path.dirname(parentPath), `${specifier}${ext}`);
          if (fs.existsSync(candidate)) {
            return nextResolve(pathToFileURL(candidate).href, context);
          }
        }
      }
      return nextResolve(specifier, context);
    },
  });
}

const root = process.cwd();

function parseArgs(argv) {
  let strict = false;
  let slugs = null;
  for (const arg of argv) {
    if (arg === "--strict") {
      strict = true;
    } else if (arg.startsWith("--slugs=")) {
      const raw = arg.slice("--slugs=".length);
      const list = raw
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      if (list.length > 0) {
        slugs = new Set(list);
      }
    }
  }
  return { strict, slugs };
}

function walkHtmlIndex(baseDir) {
  if (!fs.existsSync(baseDir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const indexPath = path.join(baseDir, entry.name, "index.html");
    if (fs.existsSync(indexPath)) {
      out.push({ slug: entry.name, file: indexPath });
    }
  }
  return out;
}

function extractArticleBodyHtml(html) {
  const match = html.match(/<div\b[^>]*class="[^"]*\barticle-body\b[^"]*"[^>]*>/i);
  if (!match || match.index === undefined) return null;

  const startIdx = match.index + match[0].length;
  const tagRe = /<\/?div\b[^>]*>/gi;
  tagRe.lastIndex = startIdx;
  let depth = 1;
  let m;
  while ((m = tagRe.exec(html)) !== null) {
    if (m[0].startsWith("</")) {
      depth--;
      if (depth === 0) {
        return html.slice(startIdx, m.index);
      }
    } else if (!m[0].endsWith("/>")) {
      depth++;
    }
  }
  return null;
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function stripTagsToText(html) {
  const noScripts = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ");
  return decodeHtmlEntities(noScripts.replace(/<[^>]+>/g, " "));
}

function extractAstroBody(slug) {
  const candidates = [
    path.join(root, "src", "pages", "dung-tin-ngay", `${slug}.astro`),
    path.join(root, "src", "pages", "kien-thuc-dinh-duong", `${slug}.astro`),
  ];
  const filePath = candidates.find((p) => fs.existsSync(p));
  if (!filePath) return null;

  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const fmMatch = raw.match(/^\s*---\n[\s\S]*?\n---/);
  const afterFm = fmMatch ? raw.slice(fmMatch[0].length) : raw;
  const openIdx = afterFm.search(/<ArticleLayout\b/);
  if (openIdx === -1) return afterFm;

  const closeIdx = afterFm.lastIndexOf("</ArticleLayout>");
  const tagEnd = afterFm.indexOf(">", openIdx);
  if (tagEnd === -1 || closeIdx === -1 || closeIdx <= tagEnd) return afterFm;
  return afterFm.slice(tagEnd + 1, closeIdx);
}

function isValidIsoDate(val) {
  if (typeof val !== "string") return false;
  const trimmed = val.trim();
  if (!/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return false;
  return !Number.isNaN(Date.parse(trimmed));
}

function countWords(text) {
  return text
    .replace(/[#*_`>|[\]()]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function countTemplateParts(article, qa, bodyHtmlOrSrc, bodyText, sources) {
  let parts = 0;
  // 1. Intro / story
  if (countWords(bodyText) >= 40) parts++;
  // 2. TL;DR / summary
  const hasTldr = (Array.isArray(article.tldr) && article.tldr.length > 0) || Boolean(qa?.summary);
  if (hasTldr) parts++;
  // 3. Mechanism / core explanation (h2)
  if (/<h2\b|^## /im.test(bodyHtmlOrSrc)) parts++;
  // 4. Eat / should eat
  if ((Array.isArray(article.eat) && article.eat.length > 0) || /nên ăn|thực phẩm nên|ưu tiên|nên chọn/i.test(bodyText)) parts++;
  // 5. Limit / avoid
  if ((Array.isArray(article.limit) && article.limit.length > 0) || /hạn chế|cần tránh|không nên|kiêng|giảm bớt/i.test(bodyText)) parts++;
  // 6. Portion guide
  if ((Array.isArray(article.portion) && article.portion.length > 0) || /bao nhiêu|khẩu phần|định lượng|1 phần|gram|g\/ngày/i.test(bodyText)) parts++;
  // 7. Sample menu
  if ((Array.isArray(article.menu) && article.menu.length > 0) || /thực đơn|gợi ý.*ngày|bữa sáng.*trưa/i.test(bodyText)) parts++;
  // 8. Tips & Red flags
  if ((Array.isArray(article.redFlags) && article.redFlags.length > 0) || /khi nào cần (?:đi )?khám|dấu hiệu cảnh báo|dấu hiệu nguy hiểm|cấp cứu|mẹo|lưu ý/i.test(bodyText)) parts++;
  // 9. Sources
  if (sources.length > 0) parts++;
  return parts;
}

export async function runContentChecks({ strict = false, slugs = null, silent = false } = {}) {
  ensureExtensionlessTsResolution();
  const articlesMod = await import(pathToFileURL(path.join(root, "src", "data", "articles.ts")).href);
  const practicalQaMod = await import(pathToFileURL(path.join(root, "src", "data", "practical-qa.ts")).href);
  const articles = articlesMod.articles || [];
  const getEffectiveSources = articlesMod.getEffectiveSources || ((a) => a.sources || []);
  const practicalQA = practicalQaMod.default || {};

  const hardFailures = [];
  const warnings = [];

  let rawMarkdownCount = 0;
  let emojiH2Count = 0;
  let featuredWithoutReviewCount = 0;
  let realTldrCount = 0;
  let internalLinksArticlesCount = 0;

  // 1 & 3: Dist HTML checks (raw markdown leak + emoji h2)
  const distDir = path.join(root, "dist");
  const distBodyBySlug = new Map();

  if (!fs.existsSync(distDir)) {
    hardFailures.push("dist/ is missing. Run npm run build before running content checks.");
  } else {
    const htmlTargets = [
      ...walkHtmlIndex(path.join(distDir, "kien-thuc-dinh-duong")),
      ...walkHtmlIndex(path.join(distDir, "dung-tin-ngay")),
    ].filter((item) => !slugs || slugs.has(item.slug));

    for (const { slug, file } of htmlTargets) {
      const html = fs.readFileSync(file, "utf8");
      const bodyHtml = extractArticleBodyHtml(html);
      if (bodyHtml === null) continue;
      distBodyBySlug.set(slug, bodyHtml);

      const textOnly = stripTagsToText(bodyHtml);
      if (/(?:^|\s)#{2,3}\s/.test(textOnly) || /\|---/.test(textOnly)) {
        rawMarkdownCount++;
        hardFailures.push(`Raw Markdown leak in ${path.relative(root, file)} (.article-body contains ## / ### / |---)`);
      }

      const h2Re = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
      let h2Match;
      let fileHasEmojiH2 = false;
      while ((h2Match = h2Re.exec(bodyHtml)) !== null) {
        const headingText = stripTagsToText(h2Match[1]).trim();
        if (/^\p{Extended_Pictographic}/u.test(headingText)) {
          fileHasEmojiH2 = true;
          hardFailures.push(`Decorative emoji at start of <h2> in ${path.relative(root, file)}: "${headingText.slice(0, 60)}"`);
        }
      }
      if (fileHasEmojiH2) emojiH2Count++;
    }
  }

  // 2 & warning checks across articles.ts
  const targetArticles = slugs ? articles.filter((a) => slugs.has(a.slug)) : articles;

  for (const article of targetArticles) {
    const slug = article.slug;
    const hasValidReview = isValidIsoDate(article.reviewedAt);

    if ((article.featured === true || article.reviewStatus === "approved") && !hasValidReview) {
      featuredWithoutReviewCount++;
      hardFailures.push(
        `Article "${slug}" has featured=${Boolean(article.featured)} / reviewStatus="${article.reviewStatus || ""}" without a valid reviewedAt date`
      );
    }

    const qa = practicalQA[slug] || null;
    const hasRealTldr = (Array.isArray(article.tldr) && article.tldr.length > 0) || Boolean(qa?.summary);
    if (hasRealTldr) realTldrCount++;

    const distBodyHtml = distBodyBySlug.get(slug);
    const srcBody = extractAstroBody(slug);
    const bodyForAnalysis = distBodyHtml ?? srcBody ?? "";
    const bodyText = stripTagsToText(bodyForAnalysis);

    // Body word count
    const words = countWords(bodyText);
    if (words < 300) {
      warnings.push(`[${slug}] Body word count is ${words} (< 300 words)`);
    }

    // Sources count
    const sources = getEffectiveSources(article);
    if (!Array.isArray(sources) || sources.length < 3) {
      warnings.push(`[${slug}] Only ${Array.isArray(sources) ? sources.length : 0} sources (< 3 sources)`);
    }

    // Template parts (< 7/9)
    const parts = countTemplateParts(article, qa, bodyForAnalysis, bodyText, Array.isArray(sources) ? sources : []);
    if (parts < 7) {
      warnings.push(`[${slug}] Template coverage is ${parts}/9 (< 7/9 parts)`);
    }

    // Red flag check on disease/special
    if (article.category === "disease" || article.category === "special") {
      const hasRedFlag =
        (Array.isArray(article.redFlags) && article.redFlags.length > 0) ||
        /khi nào cần (?:đi )?khám|cần đi khám ngay|dấu hiệu cảnh báo|dấu hiệu nguy hiểm|cấp cứu|liên hệ bác sĩ/i.test(bodyText);
      if (!hasRedFlag) {
        warnings.push(`[${slug}] Missing red-flag / seek-care section for category="${article.category}"`);
      }
    }

    // Internal links count (body + relatedFoods/relatedRecipes/relatedTools)
    const bodyToScanLinks = srcBody ?? distBodyHtml ?? "";
    const bodyInternalLinks = [...bodyToScanLinks.matchAll(/href="(\/[^"#?]+)(?:[#?][^"]*)?"/g)].length;
    const relatedCount =
      (Array.isArray(article.relatedFoods) ? article.relatedFoods.length : 0) +
      (Array.isArray(article.relatedRecipes) ? article.relatedRecipes.length : 0) +
      (Array.isArray(article.relatedTools) ? article.relatedTools.length : 0);
    const totalInternalLinks = bodyInternalLinks + relatedCount;
    if (totalInternalLinks > 0) {
      internalLinksArticlesCount++;
    }
    if (totalInternalLinks < 3) {
      warnings.push(`[${slug}] Only ${totalInternalLinks} internal links (body=${bodyInternalLinks}, related=${relatedCount}; < 3)`);
    }
  }

  const strictMode = strict || Boolean(slugs);
  const effectiveFailures = strictMode ? [...hardFailures, ...warnings] : hardFailures;

  if (!silent) {
    console.log("\n=== Content Quality Summary ===");
    console.table([
      { Metric: "Total articles checked", Count: targetArticles.length },
      { Metric: "Raw Markdown leaks (.article-body)", Count: rawMarkdownCount },
      { Metric: "Emoji <h2> headings (.article-body)", Count: emojiH2Count },
      { Metric: "Featured/Approved without reviewedAt", Count: featuredWithoutReviewCount },
      { Metric: "Articles with real TL;DR", Count: realTldrCount },
      { Metric: "Articles with >=1 internal link", Count: internalLinksArticlesCount },
      { Metric: "Content warnings", Count: warnings.length },
    ]);

    if (warnings.length > 0 && !strictMode) {
      console.log(`Warnings (${warnings.length}, non-fatal in default mode; use --strict to enforce):`);
      for (const w of warnings.slice(0, 20)) {
        console.log(`  - ${w}`);
      }
      if (warnings.length > 20) {
        console.log(`  ... and ${warnings.length - 20} more warnings`);
      }
    }

    if (effectiveFailures.length > 0) {
      console.error(`\n[qa:content] FAIL (${effectiveFailures.length} failure(s)):`);
      for (const f of effectiveFailures.slice(0, 50)) {
        console.error(`  - ${f}`);
      }
      if (effectiveFailures.length > 50) {
        console.error(`  ... and ${effectiveFailures.length - 50} more failures`);
      }
    } else {
      console.log(`\n[qa:content] PASS (${targetArticles.length} articles checked, ${warnings.length} warnings).`);
    }
  }

  return {
    totalArticles: targetArticles.length,
    rawMarkdownCount,
    emojiH2Count,
    featuredWithoutReviewCount,
    realTldrCount,
    internalLinksArticlesCount,
    hardFailures,
    warnings,
    effectiveFailures,
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { strict, slugs } = parseArgs(process.argv.slice(2));
  const result = await runContentChecks({ strict, slugs });
  if (result.effectiveFailures.length > 0) {
    process.exit(1);
  }
}
