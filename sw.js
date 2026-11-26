/* Hanzi Hearth offline support. Bump VERSION when the list of app files changes. */
const VERSION = "hh-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "cards.json", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== "hh-fonts").map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

/* Serve from the cache straight away and refresh it in the background, so the app opens offline and updates on the next launch. */
function staleWhileRevalidate(req, cacheName) {
  return caches.open(cacheName).then((cache) => cache.match(req, { ignoreSearch: true }).then((hit) => {
    const fresh = fetch(req).then((res) => {
      if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
      return res;
    }).catch(() => hit || (req.mode === "navigate" ? cache.match("index.html") : undefined));
    return hit || fresh;
  }));
}
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (FONT_HOSTS.includes(url.hostname)) { e.respondWith(staleWhileRevalidate(req, "hh-fonts")); return; }
  if (url.origin === self.location.origin) e.respondWith(staleWhileRevalidate(req, VERSION));
});
