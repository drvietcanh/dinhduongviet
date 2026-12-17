interface RawSearchItem {
  name: string;
  slug: string;
  aliases?: string[];
  type: string;
  url?: string;
  series?: string;
  kcal?: number;
}

interface SearchEntry {
  n: string;
  s: string;
  a: string[];
  t: string;
  u: string;
  k: number;
}

let initialized = false;
let payload: SearchEntry[] = [];
let payloadPromise: Promise<void> | null = null;

function itemUrl(item: RawSearchItem): string {
  if (item.url) return item.url;
  if (item.type === "food") return "/thuc-pham/" + item.slug;
  if (item.type === "recipe") return "/mon-an/" + item.slug;
  if (item.type === "tool") return "/cong-cu/" + item.slug;
  if (item.type === "hub") return "/theo-benh/" + item.slug;
  if (
    item.series === "dung-tin-ngay" ||
    item.slug.indexOf("dung-tin-ngay-") === 0 ||
    item.slug.indexOf("canh-bao-hieu-lam-") === 0
  ) {
    return "/dung-tin-ngay/" + item.slug;
  }
  return "/kien-thuc-dinh-duong/" + item.slug;
}

function loadPayload(): Promise<void> {
  if (payloadPromise) return payloadPromise;
  payloadPromise = fetch("/api/search-index.json")
    .then((res) => {
      if (!res.ok) throw new Error("search-index");
      return res.json() as Promise<RawSearchItem[]>;
    })
    .then((items) => {
      payload = (Array.isArray(items) ? items : []).map((item) => ({
        n: item.name,
        s: item.slug,
        a: item.aliases || [],
        t:
          item.type === "food"
            ? "thực phẩm"
            : item.type === "recipe"
              ? "món ăn"
              : item.type === "tool"
                ? "công cụ"
                : item.type === "hub"
                  ? "theo bệnh"
                  : "bài viết",
        u: itemUrl(item),
        k: Math.round(item.kcal || 0),
      }));
    })
    .catch(() => {
      payload = [];
    });
  return payloadPromise;
}

function escapeHtml(text: string): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function highlightHtml(text: string, q: string): string {
  const safeText = escapeHtml(text);
  if (!q) return safeText;
  try {
    const safeQ = escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp("(" + safeQ + ")", "gi");
    return safeText.replace(regex, "<mark>$1</mark>");
  } catch {
    return safeText;
  }
}

function normalize(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function matchesSearchText(text: string, q: string): boolean {
  if (!q) return true;
  if (q.length <= 3 || q.indexOf(" ") !== -1) {
    return (" " + text + " ").indexOf(" " + q + " ") !== -1;
  }
  return text.indexOf(q) !== -1;
}

function fieldScore(value: string, q: string, rawQ: string): number {
  const raw = String(value || "").toLowerCase();
  const text = normalize(raw);
  if (!text || !q) return 0;
  if (text === q || raw === rawQ) return 120;
  if (text.indexOf(q + " ") === 0 || raw.indexOf(rawQ) === 0) return 90;
  if ((" " + text + " ").indexOf(" " + q + " ") !== -1) return 70;
  if (text.indexOf(q) !== -1) return 35;
  return 0;
}

function aliasIntentBonus(rawText: string, q: string, rawQ: string): number {
  const raw = String(rawText || "").toLowerCase();
  if (q === "ngo" && rawQ.indexOf("ngò") !== -1) {
    return raw.indexOf("ngò") !== -1 ? 32 : raw.indexOf("ngô") !== -1 ? -35 : 0;
  }
  if (q === "ngo") {
    return raw.indexOf("ngô") !== -1 ? 32 : raw.indexOf("ngò") !== -1 ? -35 : 0;
  }
  if (q === "bap") {
    return raw.indexOf("bắp cải") !== -1 || raw.indexOf("đậu bắp") !== -1
      ? -20
      : raw.indexOf("bắp") !== -1 || raw.indexOf("ngô") !== -1
        ? 24
        : 0;
  }
  if (q === "lon") {
    return raw.indexOf("lợn") !== -1
      ? 36
      : raw.indexOf("lòng") !== -1 || raw.indexOf("lộn") !== -1
        ? -45
        : 0;
  }
  if (q === "lac") {
    return raw.indexOf("lạc") !== -1 || raw.indexOf("đậu phộng") !== -1
      ? 32
      : raw.indexOf("lắc") !== -1
        ? -35
        : 0;
  }
  if (q === "ca phe") {
    return raw.indexOf("cà phê") !== -1 || raw.indexOf("cafe") !== -1 ? 32 : 0;
  }
  if (q === "tom su") {
    return raw.indexOf("tôm sú") !== -1 ? 32 : 0;
  }
  if (q === "gao lat" || q === "gao lut" || q === "com gao lut") {
    return raw.indexOf("gạo lứt") !== -1 || raw.indexOf("gạo lật") !== -1 ? 24 : 0;
  }
  return 0;
}

function searchScore(item: SearchEntry, q: string, rawQ: string): number {
  if (!q) return 1;
  const fields = [item.n, item.s].concat(item.a || []);
  let best = 0;
  for (let i = 0; i < fields.length; i++) {
    const fieldBonus = i === 0 ? 8 : i === 1 ? 2 : 0;
    best = Math.max(best, fieldScore(fields[i], q, rawQ) + fieldBonus);
  }
  const rawText = fields.join(" ");
  best += aliasIntentBonus(rawText, q, rawQ);
  if (item.t === "thực phẩm") best += 3;
  return best;
}

function filterItems(q: string): SearchEntry[] {
  const lower = normalize(q);
  const rawQ = String(q || "").toLowerCase().trim();
  const results: Array<{ item: SearchEntry; score: number }> = [];
  for (let i = 0; i < payload.length; i++) {
    const item = payload[i];
    const haystack = normalize([item.n, item.s].concat(item.a || []).join(" "));
    const score = searchScore(item, lower, rawQ);
    if (score > 0 && (matchesSearchText(haystack, lower) || score >= 70)) {
      results.push({ item, score });
    }
  }
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.n.localeCompare(b.item.n, "vi");
  });
  return results.slice(0, 8).map((row) => row.item);
}

function initInstance(el: HTMLElement): void {
  if (el.dataset.acInit === "true") return;
  el.dataset.acInit = "true";

  const variant = el.getAttribute("data-variant") || "hero";
  const input = el.querySelector<HTMLInputElement>(".ac-input");
  const dropdown = el.querySelector<HTMLElement>(".ac-dropdown");
  const backdrop = el.querySelector<HTMLElement>(".ac-backdrop");
  const clearBtn = el.querySelector<HTMLButtonElement>(".ac-clear");
  const submitBtn = el.querySelector<HTMLButtonElement>(".ac-submit");
  if (!input || !dropdown) return;

  let activeIndex = -1;

  function closeDropdown(): void {
    if (!dropdown || !input) return;
    dropdown.style.display = "none";
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    if (backdrop) backdrop.style.display = "none";
    activeIndex = -1;
  }

  function showDropdown(results: SearchEntry[]): void {
    if (!dropdown || !input) return;
    activeIndex = -1;
    input.removeAttribute("aria-activedescendant");
    if (results.length === 0) {
      closeDropdown();
      return;
    }
    let html = "";
    for (let i = 0; i < results.length; i++) {
      const r = results[i];
      const kcalHtml = r.k > 0 ? `<span class="ac-item-kcal">${r.k} kcal</span>` : "";
      const typeClass =
        r.t === "bài viết"
          ? "bai-viet"
          : r.t === "công cụ"
            ? "cong-cu"
            : r.t === "theo bệnh"
              ? "theo-benh"
              : "";
      html +=
        `<a class="ac-item" id="ac-option-${escapeHtml(variant)}-${i}" role="option" aria-selected="false" href="${escapeHtml(r.u)}">` +
        `<span class="ac-item-name">${highlightHtml(r.n, input.value.trim())}</span>` +
        `<span class="ac-item-meta">` +
        `<span class="ac-item-type ${typeClass}">${escapeHtml(r.t)}</span>` +
        kcalHtml +
        `</span></a>`;
    }
    dropdown.innerHTML = html;
    dropdown.style.display = "block";
    input.setAttribute("aria-expanded", "true");
    if (backdrop) backdrop.style.display = "block";
  }

  function setActiveOption(index: number): void {
    if (!dropdown || !input) return;
    const options = Array.from(dropdown.querySelectorAll<HTMLElement>('[role="option"]'));
    if (!options.length) return;
    activeIndex = (index + options.length) % options.length;
    options.forEach((option, optionIndex) => {
      const selected = optionIndex === activeIndex;
      option.setAttribute("aria-selected", String(selected));
      option.classList.toggle("is-active", selected);
    });
    const active = options[activeIndex];
    if (active) {
      input.setAttribute("aria-activedescendant", active.id);
      active.scrollIntoView({ block: "nearest" });
    }
  }

  input.addEventListener("focus", () => {
    void loadPayload();
  }, { once: true });

  input.addEventListener("input", () => {
    const q = input.value.trim();
    if (clearBtn) clearBtn.style.display = q.length > 0 ? "flex" : "none";
    if (q.length < 1) {
      closeDropdown();
      return;
    }
    void loadPayload().then(() => {
      showDropdown(filterItems(q));
    });
  });

  input.addEventListener("keydown", (e: KeyboardEvent) => {
    const options = dropdown.querySelectorAll<HTMLElement>('[role="option"]');
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && options.length) {
      e.preventDefault();
      setActiveOption(activeIndex + (e.key === "ArrowDown" ? 1 : -1));
      return;
    }
    if (e.key === "Escape") {
      closeDropdown();
      input.blur();
      return;
    }
    if (e.key === "Enter") {
      if (activeIndex >= 0 && options[activeIndex]) {
        e.preventDefault();
        options[activeIndex].click();
        return;
      }
      closeDropdown();
      const q = input.value.trim();
      if (q) {
        window.location.href = "/tim-kiem?q=" + encodeURIComponent(q);
      }
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      closeDropdown();
      clearBtn.style.display = "none";
      input.focus();
    });
  }

  document.addEventListener("click", (e: MouseEvent) => {
    const target = e.target as Node | null;
    if (target && !el.contains(target)) {
      closeDropdown();
    }
  });

  if (backdrop) {
    backdrop.addEventListener("click", closeDropdown);
  }

  el.querySelectorAll<HTMLButtonElement>(".ac-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      window.location.href = "/tim-kiem?q=" + encodeURIComponent(chip.dataset.q || "");
    });
  });

  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      const q = input.value.trim();
      if (q) {
        window.location.href = "/tim-kiem?q=" + encodeURIComponent(q);
      }
    });
  }
}

export function initAutoSearch(): void {
  document.querySelectorAll<HTMLElement>("autocomplete-search").forEach(initInstance);

  if (initialized) return;
  initialized = true;

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      const heroInput = document.querySelector<HTMLInputElement>('autocomplete-search[data-variant="hero"] .ac-input');
      const navInput = document.querySelector<HTMLInputElement>('autocomplete-search[data-variant="nav"] .ac-input');
      const target = heroInput && heroInput.offsetParent !== null ? heroInput : navInput || heroInput;
      if (target) target.focus();
    }
  });
}

initAutoSearch();
