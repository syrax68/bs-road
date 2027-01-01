// Copie tout le site sur le téléphone pour qu'il marche sans réseau.
//
// tools/build_web.py remplace FILES par la liste des fichiers et leur empreinte
// SHA-256. Un fichier est rangé sous « chemin?v=empreinte » : une mise à jour
// ne télécharge que ce qui a changé, et l'ancienne version reste entière tant
// que la nouvelle n'est pas complète.
const FILES = {"assets/AssetManifest.bin": {"hash": "d01c78c4596c485b9c1272bc59cbda20342a5a831ac957af7b6a54e307cc880b", "size": 1850}, "assets/AssetManifest.bin.json": {"hash": "a2844892126a2b2b0a4f4bca56c76f957ee27b3fd3a3b697cf2ed6b5e3345875", "size": 2470}, "assets/FontManifest.json": {"hash": "eb7c1e30858a201c69fc0d5902487187b2462b88789ae3f2bd521a4385fbc3fd", "size": 321}, "assets/NOTICES": {"hash": "46478a1efa86cedf48be903aa6c6e8a93afd1323299bab61a312d6ddae78862b", "size": 1464203}, "assets/assets/catalog/catalog.json.gz": {"hash": "5fbbaa47315971e8a7a7963687b6c8a16de93e310a1f5e653bca7f27f63064fe", "size": 21213}, "assets/assets/fonts/NotoSansSC-Regular.ttf": {"hash": "8034c7092712d40bfdca733bb8c920e18a6608bd06cb82008e44770af78a426f", "size": 3163116}, "assets/assets/fonts/NotoSansSC_OFL.txt": {"hash": "1c05c68c34f9708415aada51f17e1b0092d2cea709bf4a94cd38114f9e73d7d9", "size": 4388}, "assets/assets/fonts/NotoSerifSC-Black.ttf": {"hash": "73d337c35c7fba4a7e704ac33050edca67bc390cdcee31cc6c5c359168f9dda5", "size": 128792}, "assets/assets/fonts/NotoSerifSC_OFL.txt": {"hash": "5e0da210fb04058a8c0087985d2d456b931c2579811a49655721d3cf0c36b6d6", "size": 4350}, "assets/assets/fonts/Roboto-Black.ttf": {"hash": "3872e9b39760a1b59ac1e192633dbb3b58e595b4d423930ac7ded525e9ae25e0", "size": 171480}, "assets/assets/fonts/Roboto-Bold.ttf": {"hash": "7d0b991ee3e0be7af01ad7ea8cd2beea6c00a25e679a0226b6737f079aafff86", "size": 170760}, "assets/assets/fonts/Roboto-Medium.ttf": {"hash": "f205cc511821ea56078a105557fcea6253129404d411c997e1866fbd006abb68", "size": 172064}, "assets/assets/fonts/Roboto-Regular.ttf": {"hash": "79e851404657dac2106b3d22ad256d47824a9a5765458edb72c9102a45816d95", "size": 171676}, "assets/assets/fonts/Roboto_LICENSE.txt": {"hash": "cfc7749b96f63bd31c3c42b5c471bf756814053e847c10f3eb003417bc523d30", "size": 11358}, "assets/assets/map_styles/README.md": {"hash": "3a250080d9e92017adc33ccbd40098cc2f984fb0f5acfe7fe8392733dbb15081", "size": 330}, "assets/assets/map_styles/protomaps-dark.json": {"hash": "9ee82f02abae209e78a7fb38ef3c441c0e417cbf727b0bae65bc10865a3afed7", "size": 58113}, "assets/assets/map_styles/protomaps-light.json": {"hash": "766d713da457621dd1429d69ca3e0ab281a6cdad11f6460a2991d9c19899572b", "size": 58114}, "assets/assets/maps/README.md": {"hash": "690713c1d0042221b30efb48368c29df9bacc1e25ec8237b03fa2d5d6dc2669d", "size": 327}, "assets/assets/maps/chine.pmtiles": {"hash": "48807920d54b0fbf78c3443dea33b27c0efd16770d4d216c3410ddccc8e931b6", "size": 9541490}, "assets/assets/maps/guangzhou.pmtiles": {"hash": "ffb8b31d2642735d1c716ccc72c9316285abb3ae1f30203be543cd9ec9e747cd", "size": 7590164}, "assets/fonts/MaterialIcons-Regular.otf": {"hash": "30ccd77ebebc22775af4d403091c510d31e4f8c2e7f297508bbe6a9046c40f25", "size": 6464}, "assets/packages/flutter_map/lib/assets/flutter_map_logo.png": {"hash": "6051ae42fb505931a833e58f9209a9f96669a4d0e4b3f06f6d82cde12a0e0401", "size": 2424}, "assets/packages/flutter_map_vector_tiles/shaders/hillshade.frag": {"hash": "c13ca4ead4bb2bd35f0a61fe5e55fa7112efe3cb34eda55efb099107ae966841", "size": 12083}, "assets/packages/flutter_map_vector_tiles/shaders/hillshade_prepare.frag": {"hash": "9f23249ff69b9278d5c6d5cf7cf4ca428531f8dab8d04cbb4f6ce42d21225994", "size": 2632}, "assets/packages/material_ui/shaders/ink_sparkle.frag": {"hash": "2dca5ab93d4ec29e963f996f3916320ba60825e9537dfb149a68008c7a16b026", "size": 8890}, "assets/shaders/ink_sparkle.frag": {"hash": "2dca5ab93d4ec29e963f996f3916320ba60825e9537dfb149a68008c7a16b026", "size": 8890}, "assets/shaders/stretch_effect.frag": {"hash": "ab412f07a5b9b50b67a885b24dbe16929738ae28630407d6490c924caf0a3220", "size": 6737}, "canvaskit/canvaskit.js": {"hash": "4719b51c8e2a4e2371c3b35286db039efdf76dcf7459fb810bf5fccaa22ee36c", "size": 87031}, "canvaskit/canvaskit.wasm": {"hash": "f3c2ff164f324217ebe1d84900110e425c0195fc63f34e8b58de842a047e0c1c", "size": 7315452}, "drift_worker.js": {"hash": "48c950cd8e3bc3cddb34816c860e228be8832bef07a297c27e9907c057ff8162", "size": 363283}, "favicon.png": {"hash": "45fffbd3783494fca61357ad9f9b0d4b5bfce3fb71033d193c4da629c5002091", "size": 1540}, "flutter.js": {"hash": "d2e7708f08b4a5b2a1bcd9671d2ff96f07daa0fd58e847d073d4e4ebff96f98f", "size": 13169}, "flutter_bootstrap.js": {"hash": "61b9a10eb5e8c79be591b1bb6a4bb661e5b86edca6bdf550da35b49d3c2c6bcf", "size": 14269}, "icons/Icon-192.png": {"hash": "cf04b8202cdeee6e51b2cbc118b1053f7b6bc2594c6d9a735680eb055cac967c", "size": 8406}, "icons/Icon-512.png": {"hash": "c41f028b6f06d1c9b693d658fa69ee236226bc2ecfd28202723c8abd4b05e087", "size": 26882}, "icons/Icon-maskable-192.png": {"hash": "5c995240541f190c123df8a66b15f3d40397cf40a3e762d8574d34df22dd432e", "size": 5524}, "icons/Icon-maskable-512.png": {"hash": "86264d4145a8131d687ab0e08753d9bb1667bb484a1f340584eaec6a7f8c63f4", "size": 17439}, "icons/apple-touch-icon.png": {"hash": "b03495c29ed424f714e19dce0beb9be5b6e30910fa34dc813103245fe607280a", "size": 5710}, "index.html": {"hash": "9c6dae1f3698d7d4e4bfc03bb5ce320efa3052b56caefca653d38077ab6304b9", "size": 2032}, "main.dart.js": {"hash": "0b70158e90c3a94889bc6d9cdd03083200d3610ab00f61322c543ebc36a63b5c", "size": 4040064}, "manifest.json": {"hash": "7196164c3bd2e3345ed6094b39aa987f06ae3cd67ebf26ae4bf549b0180b785c", "size": 711}, "offline.js": {"hash": "f59b08605d6042e245bf7ddc041c076140143d88583706f00deb9e57937842ce", "size": 1307}, "sqlite3.wasm": {"hash": "e7451780e78c56ff864fe9317a0fbcd6aeb2e8de3beba7f5efd963202f7ec3d9", "size": 758836}, "version.json": {"hash": "9f70e2566b9e4abafa11cca8c01b6305f66cfa1c5dc5b92d081e059dafb1007e", "size": 84}};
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
