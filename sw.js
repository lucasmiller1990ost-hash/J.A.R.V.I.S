/* Jarvis Offline-Speicher: App-Dateien bleiben verfügbar, auch ohne Netz. */
const CACHE = 'jarvis-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // Wetter, Wikipedia, KI-Modell: direkt aus dem Netz
  // Erst Netz (damit Updates ankommen), sonst Offline-Kopie
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
