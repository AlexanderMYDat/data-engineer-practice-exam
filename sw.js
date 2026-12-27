// Network first, with a saved copy so the app opens without a connection.
// Increase the number in CACHE when the list of files changes.
const PREFIX = 'de-practice-exam-', CACHE = PREFIX + '1'
const FILES = ['./', 'styles.css', 'questions.js', 'app.js', 'manifest.webmanifest', 'icon-192.png']

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()))
})

// All the GitHub Pages projects of a user share one origin, so only delete caches of this app.
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(names => Promise.all(names.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()))
})

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && !r.redirected) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))) }
    return r
  }).catch(async () => {
    const cache = await caches.open(CACHE)
    return (await cache.match(e.request, { ignoreSearch: true })) ?? Response.error()
  }))
})
