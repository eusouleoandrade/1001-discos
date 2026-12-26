// Permite abrir o site sem internet. Com internet, a página vem sempre da rede.
const APP = "app-v1";
const COVERS = "covers-v1";
const MAX_COVERS = 400;
const PAGE = new URL("./", self.location).href;
const FILES = [PAGE, "manifest.webmanifest", "favicon.svg?v=2", "icons/icon-192.png", "icons/icon-180.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (/^(app|covers)-v/.test(name) && name !== APP && name !== COVERS) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

const isPage = (url) => url.origin === self.location.origin && (url.href.split(/[?#]/)[0] === PAGE || url.href.split(/[?#]/)[0] === PAGE + "index.html");
const isCover = (url) => url.hostname === "cdn-images.dzcdn.net" || url.hostname.endsWith(".mzstatic.com");
const isAsset = (url) => url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com"
  || (url.href.startsWith(PAGE) && /\.(png|svg|webmanifest)$/.test(url.pathname));

async function trimCovers(cache) {
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - MAX_COVERS)).map(k => cache.delete(k)));
}

async function download(url, cacheName) {
  const res = await fetch(url, { mode: "cors", credentials: "omit" });
  if (res.ok) {
    try {
      const cache = await caches.open(cacheName);
      await cache.put(url, res.clone());
      if (cacheName === COVERS) await trimCovers(cache);
    } catch {} // aparelho sem espaço: segue sem guardar
  }
  return res;
}

// Rede primeiro; se falhar ou passar de 4 s, abre a cópia guardada
async function openPage(e) {
  const network = fetch(e.request).then(async (res) => {
    if (res.ok) {
      const copy = res.clone();
      try { await (await caches.open(APP)).put(PAGE, copy); } catch {}
    }
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  const saved = await caches.match(PAGE);
  if (!saved) return network;
  const slow = new Promise(resolve => setTimeout(() => resolve(saved), 4000));
  return Promise.race([network.catch(() => saved), slow]);
}

async function openStored(e, cacheName) {
  const saved = await (await caches.open(cacheName)).match(e.request.url);
  if (saved) return saved;
  return download(e.request.url, cacheName).catch(() => fetch(e.request));
}

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (e.request.mode === "navigate") {
    if (isPage(url)) e.respondWith(openPage(e));
  } else if (isCover(url)) e.respondWith(openStored(e, COVERS));
  else if (isAsset(url)) e.respondWith(openStored(e, APP));
});

self.addEventListener("message", (e) => {
  const urls = (e.data?.keep || []).map(u => new URL(u)).filter(u => isCover(u) || isAsset(u));
  e.waitUntil(Promise.allSettled(urls.map(u => download(u.href, isCover(u) ? COVERS : APP))));
});
