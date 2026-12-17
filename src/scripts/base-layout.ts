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
  const themeKey = "ddv-theme";
  let storedTheme: string | null = null;
  try {
    storedTheme = localStorage.getItem(themeKey);
  } catch {
    storedTheme = null;
  }

  function applyTheme(theme: "dark" | "light"): void {
    document.documentElement.setAttribute("data-theme", theme);
    const toggle = document.getElementById("theme-toggle");
    const isDark = theme === "dark";
    toggle?.setAttribute("aria-pressed", String(isDark));
    toggle?.setAttribute("aria-label", isDark ? "Bật giao diện sáng" : "Bật giao diện tối");
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", isDark ? "#0f172a" : "#047857");
  }

  applyTheme(storedTheme === "dark" ? "dark" : "light");

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next: "dark" | "light" = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(themeKey, next);
    } catch {
      // ignore storage quota / privacy mode errors
    }
  });

  // Service Worker Registration (PWA)
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }
}

initBaseLayout();
