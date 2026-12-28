// The production build replaces both placeholders with its public file list and digest.
const prefix = 'uvl-labs-' + self.registration.scope + '-'
const name = prefix + 'BUILD_VERSION'
const files = new Set(['BUILD_FILES'].map((file) => new URL(file, self.registration.scope).href))
const home = new URL('index.html', self.registration.scope).href

async function install() {
  const cache = await caches.open(name)
  try {
    // Limit parallel requests and reject SPA fallback pages for missing chunks.
    const urls = [...files]
    for (let i = 0; i < urls.length; i += 8) {
      const responses = await Promise.all(
        urls.slice(i, i + 8).map(async (url) => {
          const response = await fetch(url, { cache: 'reload', credentials: 'omit' })
          if (
            !response.ok ||
            response.redirected ||
            (url !== home && response.headers.get('Content-Type')?.includes('text/html'))
          )
            throw Error('Missing lab asset')
          return [url, response]
        }),
      )
      await Promise.all(responses.map(([url, response]) => cache.put(url, response)))
    }
  } catch (error) {
    await caches.delete(name)
    throw error
  }
}

self.addEventListener('install', (event) => event.waitUntil(install()))
// Keep the previous release alive until its last tab closes.
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith(prefix) && key !== name) await caches.delete(key)
      await self.clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  url.hash = ''
  const key = url.href === self.registration.scope ? home : url.href
  if (files.has(key))
    event.respondWith(caches.match(key, { cacheName: name }).then((hit) => hit ?? fetch(request)))
})
