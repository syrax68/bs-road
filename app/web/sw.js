// Copie tout le site sur le téléphone pour qu'il marche sans réseau.
//
// tools/build_web.py remplace FILES par la liste des fichiers et leur empreinte
// SHA-256. Un fichier est rangé sous « chemin?v=empreinte » : une mise à jour
// ne télécharge que ce qui a changé, et l'ancienne version reste entière tant
// que la nouvelle n'est pas complète.
const FILES = {/*FILES*/};
const CACHE = 'bs-road';
const ROOT = new URL('./', self.location).href;
const keyOf = (path) => `${ROOT}${path}?v=${FILES[path].hash}`;

async function tell(message) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  for (const c of clients) c.postMessage(message);
}

async function sha256(buffer) {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

// Vérifie l'empreinte : un portail Wi-Fi d'hôtel répond souvent sa propre page
// à la place du fichier demandé.
async function download(cache, path) {
  for (let attempt = 0; ; attempt++) {
    try {
      const r = await fetch(keyOf(path), { cache: 'no-store' });
      if (!r.ok) throw new Error(`${path} : ${r.status}`);
      const body = await r.arrayBuffer();
      if ((await sha256(body)) !== FILES[path].hash) throw new Error(`${path} : contenu inattendu`);
      const type = r.headers.get('content-type') ?? 'application/octet-stream';
      await cache.put(keyOf(path), new Response(body, { headers: { 'content-type': type } }));
      return;
    } catch (e) {
      if (attempt >= 2) throw e;
      await new Promise((ok) => setTimeout(ok, 1000 * (attempt + 1)));
    }
  }
}

async function install() {
  const first = !self.registration.active;
  try {
    const cache = await caches.open(CACHE);
    const have = new Set((await cache.keys()).map((r) => r.url));
    const paths = Object.keys(FILES);
    const total = paths.reduce((n, p) => n + FILES[p].size, 0);
    const queue = paths.filter((p) => !have.has(keyOf(p)));
    let done = total - queue.reduce((n, p) => n + FILES[p].size, 0);
    await tell({ type: 'progress', first, done, total });
    const worker = async () => {
      for (let p = queue.shift(); p; p = queue.shift()) {
        await download(cache, p);
        done += FILES[p].size;
        await tell({ type: 'progress', first, done, total });
      }
    };
    await Promise.all([worker(), worker(), worker()]);
    await tell({ type: 'ready', first });
  } catch (e) {
    await tell({ type: 'failed', first });
    throw e;
  }
}

async function activate() {
  const cache = await caches.open(CACHE);
  const wanted = new Set(Object.keys(FILES).map(keyOf));
  for (const r of await cache.keys()) if (!wanted.has(r.url)) await cache.delete(r);
  await self.clients.claim();
}

async function respond(request) {
  const url = new URL(request.url);
  let path = decodeURIComponent(url.href.slice(ROOT.length).split(/[?#]/)[0]);
  if (request.mode === 'navigate' || path === '') path = 'index.html';
  if (!Object.hasOwn(FILES, path)) return fetch(request);
  const cached = await (await caches.open(CACHE)).match(keyOf(path));
  return cached ?? fetch(request);
}

self.addEventListener('install', (e) => e.waitUntil(install()));
self.addEventListener('activate', (e) => e.waitUntil(activate()));
self.addEventListener('fetch', (e) => {
  if (e.request.method === 'GET' && e.request.url.startsWith(ROOT)) e.respondWith(respond(e.request));
});
