export type FontScale = "md" | "lg" | "xl";

interface FontScaleMeta {
  readonly label: string;
  readonly pct: string;
  readonly short: string;
}

const THEME_KEY = "ddv-theme";
const FONT_SCALE_KEY = "ddv-font-scale";
const THEME_COLOR_LIGHT = "#0f766e";
const THEME_COLOR_DARK = "#0e1614";
const FONT_SCALE_ORDER: readonly FontScale[] = ["md", "lg", "xl"];

const FONT_SCALE_META: Readonly<Record<FontScale, FontScaleMeta>> = {
  md: { label: "Vừa", pct: "100%", short: "Aa" },
  lg: { label: "Lớn", pct: "115%", short: "A+" },
  xl: { label: "Rất lớn", pct: "130%", short: "A++" },
};

function normalizeFontScale(value: string | null | undefined): FontScale {
  if (value === "lg" || value === "xl") return value;
  return "md";
}

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore storage quota / privacy mode errors
  }
}

let initialized = false;

export function initBaseLayout(): void {
  if (initialized) return;
  initialized = true;

  // Scroll to top button
  const scrollBtn = document.getElementById("scroll-top-btn");
  if (scrollBtn) {
    window.addEventListener("scroll", () => {
      scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });
    scrollBtn.addEventListener("click", () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  // Nav: Hamburger + Bottom Bar + Footer Accordion
  const ham = document.getElementById("hamburger-btn");
  const bottomMenuBtn = document.getElementById("bottom-bar-menu-btn");
  const wrapper = ham?.closest(".wrapper") ?? null;

  function setNavOpen(open: boolean): void {
    if (!wrapper) return;
    wrapper.classList.toggle("nav-open", open);
    document.body.classList.toggle("menu-is-open", open);
    if (ham) {
      ham.setAttribute("aria-expanded", String(open));
      ham.setAttribute("aria-label", open ? "Đóng menu điều hướng" : "Mở menu điều hướng");
    }
    if (bottomMenuBtn) {
      bottomMenuBtn.setAttribute("aria-expanded", String(open));
    }
  }

  if (ham && wrapper) {
    ham.addEventListener("click", () => {
      setNavOpen(!wrapper.classList.contains("nav-open"));
    });
  }

  if (bottomMenuBtn && wrapper) {
    bottomMenuBtn.addEventListener("click", () => {
      const next = !wrapper.classList.contains("nav-open");
      setNavOpen(next);
      if (next) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    });
  }

  document.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Escape" && wrapper && wrapper.classList.contains("nav-open")) {
      setNavOpen(false);
      ham?.focus();
    }
  });

  document.querySelectorAll<HTMLDetailsElement>(".nav-group").forEach((group) => {
    group.addEventListener("toggle", () => {
      if (!group.open) return;
      document.querySelectorAll<HTMLDetailsElement>(".nav-group").forEach((other) => {
        if (other !== group) other.removeAttribute("open");
      });
    });
    group.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        group.removeAttribute("open");
        group.querySelector<HTMLElement>("summary")?.focus();
      }
    });
  });

  document.querySelectorAll<HTMLAnchorElement>(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      setNavOpen(false);
    });
  });

  document.addEventListener("click", (e: MouseEvent) => {
    const target = e.target as Node | null;
    if (!wrapper || (target && wrapper.contains(target))) return;
    if (bottomMenuBtn && target && bottomMenuBtn.contains(target)) return;
    setNavOpen(false);
    document.querySelectorAll<HTMLDetailsElement>(".nav-group[open]").forEach((group) => {
      group.removeAttribute("open");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) {
      setNavOpen(false);
    }
  });

  document.querySelectorAll<HTMLButtonElement>(".footer-col-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.innerWidth > 1024) return;
      const col = btn.closest(".footer-col");
      if (!col) return;
      const isOpen = col.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
  document.querySelectorAll<HTMLAnchorElement>(".nav-links a, .mobile-bottom-bar a").forEach((link) => {
    const linkPath = new URL(link.href, window.location.origin).pathname.replace(/\/$/, "") || "/";
    if (linkPath === currentPath || (linkPath !== "/" && currentPath.indexOf(linkPath + "/") === 0)) {
      link.setAttribute("aria-current", "page");
    }
  });
  document.querySelectorAll<HTMLDetailsElement>(".nav-group").forEach((group) => {
    const isCurrentGroup = Array.from(group.querySelectorAll<HTMLAnchorElement>("a")).some((link) => {
      const linkPath = new URL(link.href, window.location.origin).pathname.replace(/\/$/, "") || "/";
      return linkPath !== "/" && (currentPath === linkPath || currentPath.indexOf(linkPath + "/") === 0);
    });
    if (isCurrentGroup) group.querySelector("summary")?.setAttribute("aria-current", "location");
  });

  // Theme Toggle (head inline script already set initial data-theme to prevent FOUC)
  function applyTheme(theme: "dark" | "light"): void {
    document.documentElement.setAttribute("data-theme", theme);
    const toggle = document.getElementById("theme-toggle");
    const isDark = theme === "dark";
    toggle?.setAttribute("aria-pressed", String(isDark));
    toggle?.setAttribute("aria-label", isDark ? "Bật giao diện sáng" : "Bật giao diện tối");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? THEME_COLOR_DARK : THEME_COLOR_LIGHT);
  }

  applyTheme(readStorage(THEME_KEY) === "dark" ? "dark" : "light");

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next: "dark" | "light" = current === "dark" ? "light" : "dark";
    applyTheme(next);
    writeStorage(THEME_KEY, next);
  });

  // Elderly Font-Scale Control (head inline script already set initial data-font-scale)
  function applyFontScale(scale: FontScale, persist: boolean): void {
    const meta = FONT_SCALE_META[scale];
    const currentIndex = FONT_SCALE_ORDER.indexOf(scale);
    const nextScale = FONT_SCALE_ORDER[(currentIndex + 1) % FONT_SCALE_ORDER.length];
    const nextMeta = FONT_SCALE_META[nextScale];

    document.documentElement.setAttribute("data-font-scale", scale);
    if (persist) {
      writeStorage(FONT_SCALE_KEY, scale);
    }

    document.querySelectorAll<HTMLElement>("[data-font-scale-group]").forEach((group) => {
      group.setAttribute("data-current-scale", scale);
    });

    document.querySelectorAll<HTMLElement>("[data-font-scale-set]").forEach((btn) => {
      const targetScale = normalizeFontScale(btn.getAttribute("data-font-scale-set"));
      const isActive = targetScale === scale;
      btn.setAttribute("aria-pressed", String(isActive));
      btn.classList.toggle("is-active", isActive);
    });

    document.querySelectorAll<HTMLElement>('[data-font-scale-action="reset"]').forEach((btn) => {
      const isDefault = scale === "md";
      btn.setAttribute("aria-pressed", String(isDefault));
      btn.classList.toggle("is-active", isDefault);
      btn.setAttribute("aria-label", `Cỡ chữ hiện tại: ${meta.label} (${meta.pct}). Nhấn để đặt lại mặc định`);
      btn.setAttribute("title", `Cỡ chữ: ${meta.label} (${meta.pct})`);
    });

    document.querySelectorAll<HTMLButtonElement>('[data-font-scale-action="dec"]').forEach((btn) => {
      const atMin = scale === "md";
      btn.disabled = atMin;
      btn.setAttribute("aria-disabled", String(atMin));
    });

    document.querySelectorAll<HTMLButtonElement>('[data-font-scale-action="inc"]').forEach((btn) => {
      const atMax = scale === "xl";
      btn.disabled = atMax;
      btn.setAttribute("aria-disabled", String(atMax));
    });

    document.querySelectorAll<HTMLElement>('[data-font-scale-action="cycle"]').forEach((btn) => {
      const isEnlarged = scale !== "md";
      btn.setAttribute("aria-pressed", String(isEnlarged));
      btn.classList.toggle("is-active", isEnlarged);
      btn.setAttribute(
        "aria-label",
        `Cỡ chữ: ${meta.label} (${meta.pct}). Nhấn để chuyển sang ${nextMeta.label} (${nextMeta.pct})`
      );
      btn.setAttribute("title", `Cỡ chữ: ${meta.label} (${meta.pct})`);
      const labelEl = btn.querySelector<HTMLElement>(".font-scale-cycle-label");
      if (labelEl) {
        labelEl.textContent = meta.short;
      }
    });

    document.querySelectorAll<HTMLElement>("[data-font-scale-status]").forEach((el) => {
      el.textContent = `${meta.label} (${meta.pct})`;
    });

    window.dispatchEvent(
      new CustomEvent("ddv:font-scale-change", {
        detail: { scale, label: meta.label, pct: meta.pct },
      })
    );
  }

  const initialFontScale = normalizeFontScale(
    readStorage(FONT_SCALE_KEY) ?? document.documentElement.getAttribute("data-font-scale")
  );
  applyFontScale(initialFontScale, false);

  document.addEventListener("click", (e: MouseEvent) => {
    const target = e.target as Element | null;
    if (!target) return;

    const setBtn = target.closest<HTMLElement>("[data-font-scale-set]");
    if (setBtn) {
      const next = normalizeFontScale(setBtn.getAttribute("data-font-scale-set"));
      applyFontScale(next, true);
      return;
    }

    const actionBtn = target.closest<HTMLElement>("[data-font-scale-action]");
    if (!actionBtn) return;
    if (actionBtn instanceof HTMLButtonElement && actionBtn.disabled) return;

    const action = actionBtn.getAttribute("data-font-scale-action");
    const current = normalizeFontScale(document.documentElement.getAttribute("data-font-scale"));
    const idx = FONT_SCALE_ORDER.indexOf(current);

    if (action === "dec") {
      applyFontScale(FONT_SCALE_ORDER[Math.max(0, idx - 1)], true);
    } else if (action === "inc") {
      applyFontScale(FONT_SCALE_ORDER[Math.min(FONT_SCALE_ORDER.length - 1, idx + 1)], true);
    } else if (action === "reset") {
      applyFontScale("md", true);
    } else if (action === "cycle") {
      applyFontScale(FONT_SCALE_ORDER[(idx + 1) % FONT_SCALE_ORDER.length], true);
    }
  });

  window.addEventListener("storage", (e: StorageEvent) => {
    if (e.key === THEME_KEY) {
      applyTheme(e.newValue === "dark" ? "dark" : "light");
    } else if (e.key === FONT_SCALE_KEY) {
      applyFontScale(normalizeFontScale(e.newValue), false);
    }
  });

  // Service Worker Registration (PWA)
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
}

initBaseLayout();
