// Offline support for the browser-only build (GitHub Pages).
//
// Everything is network-first, so an online visit always gets the current
// page and Rust core; the cache is only the fallback when offline. Files under
// assets/ carry a content hash in their names and are served cache-first.
// Requests to the in-page API (handled by the WebAssembly backend) are never
// touched.

const CACHE = 'tatara-v1'
const SHELL = ['./', 'tatara.wasm', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']
const scope = new URL(self.registration.scope)
const at = (rel) => new URL(rel, scope).href

/** Hashed bundles that a page's HTML refers to. */
const bundles = (html) => [...html.matchAll(/(?:src|href)="\.?\/?(assets\/[^"]+)"/g)].map((m) => at(m[1]))

async function cacheShell() {
  const cache = await caches.open(CACHE)
  const page = await fetch(at('./'), { cache: 'no-cache' })
  if (!page.ok) throw new Error(`shell ${page.status}`)
  const html = await page.clone().text()
  await cache.put(at('./'), page)
  await cache.addAll([...SHELL.slice(1).map(at), ...bundles(html)])
}

/** Drop hashed bundles that the current page no longer uses. */
async function prune(html) {
  const keep = new Set(bundles(html))
  const cache = await caches.open(CACHE)
  for (const req of await cache.keys()) if (req.url.startsWith(at('assets/')) && !keep.has(req.url)) await cache.delete(req)
}

self.addEventListener('install', (event) => {
  event.waitUntil(cacheShell().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('tatara-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== scope.origin || !url.href.startsWith(scope.href) || url.pathname.includes('/api/')) return
  const navigate = req.mode === 'navigate'
  // Pages are cached under the bare scope URL, whatever their query string.
  const key = navigate ? at('./') : url.origin + url.pathname
  if (url.href.startsWith(at('assets/'))) {
    event.respondWith(
      caches.match(key).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) caches.open(CACHE).then((c) => c.put(key, res.clone()))
            return res
          }),
      ),
    )
    return
  }
  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === 'basic') {
          const copy = res.clone()
          event.waitUntil(
            caches.open(CACHE).then(async (c) => {
              await c.put(key, copy.clone())
              if (navigate) await prune(await copy.text())
            }),
          )
        }
        return res
      })
      .catch(async () => (await caches.match(key)) || Response.error()),
  )
})
