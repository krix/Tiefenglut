// Offline-Speicher: Jede Fassung liegt vollständig in einem eigenen Speicher. Kennung und Dateiliste setzt tools/web_bauen.sh.
const STAND = 'tiefenglut-27158fbed722';
const DATEIEN = ['./', 'index.js', 'index.wasm', 'index.pck', 'index.audio.position.worklet.js', 'index.audio.worklet.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'musik/boss.ogg', 'musik/finale.ogg', 'musik/menu.ogg', 'musik/world0.ogg', 'musik/world1.ogg', 'musik/world2.ogg', 'musik/world3.ogg', 'musik/world4.ogg', 'musik/world5.ogg'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(STAND).then((c) =>
	Promise.all(DATEIEN.map((d) => fetch(d, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(d); return c.put(d, r); }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) =>
	Promise.all(k.filter((n) => n.startsWith('tiefenglut-') && n !== STAND).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', (e) => { if (e.data === 'uebernehmen') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
	const u = new URL(e.request.url);
	if (e.request.method !== 'GET' || u.origin !== location.origin) return;
	e.respondWith(caches.open(STAND).then((c) => c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })).then((r) => r || fetch(e.request)));
});
