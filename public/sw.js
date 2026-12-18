/* Service worker SIMSKUL — cache shell aplikasi, bukan data API. */
const CACHE = 'simskul-shell-v1'
const BASE_URL = self.registration.scope

const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'favicon.png',
  'favicon-192.png',
  'favicon-512.png',
  'favicon-maskable-512.png',
  'apple-touch-icon-180.png',
].map((path) => new URL(path, BASE_URL).toString())

const INDEX_URL = new URL('index.html', BASE_URL).toString()

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  if (request.method !== 'GET') return
  if (url.origin !== self.location.origin) return

  // Data tetap berasal dari server: /api/* tidak pernah di-cache.
  if (url.pathname.startsWith('/api/')) return

  // Navigasi (HashRouter): coba jaringan dulu, fallback ke shell saat offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(INDEX_URL, copy))
          }
          return response
        })
        .catch(() => caches.match(INDEX_URL)),
    )
    return
  }

  // Aset statis: pakai cache, lalu perbarui di latar belakang.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok && response.type === 'basic') {
            const copy = response.clone()
            caches.open(CACHE).then((cache) => cache.put(request, copy))
          }
          return response
        })
        .catch(() => cached)

      return cached || network
    }),
  )
})
