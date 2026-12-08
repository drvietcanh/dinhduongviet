// Service Worker v6
const CACHE = "ddv-v6";
const FALLBACK = "/offline/";

// Core pages cached on install; other pages are cached after a successful visit.
const PRECACHE_PAGES = [
  "/",
  "/thuc-pham/",
  "/mon-an/",
  "/kien-thuc-dinh-duong/",
  "/cong-cu/",
  "/cong-cu/nhat-ky/",
  "/cong-cu/theo-doi-suc-khoe/",
  "/cong-cu/tuong-tac-thuoc-thuc-pham/",
  "/cong-cu/danh-gia-bua-an/",
  "/cong-cu/muc-tieu-dinh-duong/",
  "/offline/",
];

// Small shared assets and offline search/fallback data.
const PRECACHE = [
  ...PRECACHE_PAGES,
  "/api/foods-slim.json",
  "/api/recipes-slim.json",
  "/api/search-index.json",
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

function normalizePageKey(pathname) {
  if (!pathname || pathname === "/") return "/";
  if (pathname.endsWith("/") || /\.[a-z0-9]+$/i.test(pathname)) return pathname;
  return pathname + "/";
}

async function cacheAllSettled(cache, urls) {
  await Promise.allSettled(
    urls.map(async function(url) {
      var response = await fetch(url, { cache: "reload" });
      if (response.ok) {
        await cache.put(url, response);
      }
    })
  );
}

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE).then(async function(cache) {
      await cacheAllSettled(cache, PRECACHE);

      // The Astro build hashes CSS/JS paths. Read the cached core pages to discover
      // their current assets so the offline shell stays complete across deployments.
      const assets = new Set();
      const assetPattern = /(?:href|src)=["'](\/_astro\/[^"']+\.(?:css|js))["']/g;
      for (const page of PRECACHE_PAGES) {
        const response = await cache.match(page);
        if (!response) continue;
        const html = await response.text();
        for (const match of html.matchAll(assetPattern)) assets.add(match[1]);
      }

      if (assets.size) await cacheAllSettled(cache, [...assets]);
    }).then(function() {
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(
        keys.filter(function(k) { return k !== CACHE; }).map(function(k) { return caches.delete(k); })
      );
    }).then(function() {
      return self.clients.claim();
    })
  );
});

// Network-first for HTML, cache-first for assets
self.addEventListener("fetch", function(event) {
  var url = new URL(event.request.url);
  var sameOrigin = url.origin === self.location.origin;

  if (!sameOrigin) return;

  var isStaticAsset =
    url.pathname.startsWith("/icons/") ||
    url.pathname.startsWith("/fonts/") ||
    url.pathname.startsWith("/og/") ||
    url.pathname.startsWith("/_astro/") ||
    /\.(?:json|svg|png|jpe?g|webp|woff2?|css|js|ico|xml|txt)$/i.test(url.pathname);

  // Offline-capable JSON APIs & data: network-first with cache fallback
  if (
    url.pathname.startsWith("/api/") ||
    url.pathname === "/api-foods.json" ||
    url.pathname === "/api-recipes.json" ||
    url.pathname === "/ingredient-map.json"
  ) {
    event.respondWith(
      fetch(event.request).then(function(response) {
        if (response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE).then(function(cache) { cache.put(event.request, copy); });
        }
        return response;
      }).catch(function() {
        return caches.match(event.request).then(function(cached) {
          return cached || new Response("[]", { status: 503, headers: { "Content-Type": "application/json" } });
        });
      })
    );
    return;
  }

  // Other /api-foods* or /api-recipes* routes - network only
  if (url.pathname.startsWith("/api-foods") || url.pathname.startsWith("/api-recipes")) {
    return;
  }

  // HTML pages - network first, fallback to cache, fallback to offline page
  if (!isStaticAsset && (event.request.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname === "/" || url.pathname.match(/^\/[a-z]/i))) {
    var pageKey = normalizePageKey(url.pathname);
    event.respondWith(
      fetch(event.request).then(function(response) {
        // Cache successful responses
        if (response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE).then(function(cache) { cache.put(pageKey, copy); });
        }
        return response;
      }).catch(function() {
        return caches.match(pageKey).then(function(cached) {
          return cached || caches.match(FALLBACK) || new Response("Offline", { status: 503 });
        });
      })
    );
    return;
  }

  // Static assets (images, icons, scripts, styles) - cache first
  event.respondWith(
    caches.match(event.request).then(function(cached) {
      return cached || fetch(event.request).then(function(response) {
        if (response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE).then(function(cache) { cache.put(event.request, copy); });
        }
        return response;
      });
    }).catch(function() {
      // Last resort for images
      if (event.request.destination === "image") {
        return caches.match("/icons/icon-192.png");
      }
      return new Response("", { status: 404 });
    })
  );
});
