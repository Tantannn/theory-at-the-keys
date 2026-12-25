import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Plugin } from 'vite'

/** Font parts for alphabets the app never shows. */
const UNUSED = /-(greek|cyrillic)-/

/**
 * Runs in the browser. Pages come from the network first, so a new version shows at once; other files from the cache.
 * Hosts that send `Vary: Origin` would hide saved scripts, so that header is ignored.
 * It never calls skipWaiting: an open page keeps the files it was built with.
 */
const workerCode = (cacheName: string, files: readonly string[]) => `const CACHE = ${JSON.stringify(cacheName)}
const FILES = ${JSON.stringify(files)}

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' })))))
})
self.addEventListener('activate', (event) => {
  const isOld = (name) => name.startsWith('theory-') && name !== CACHE
  event.waitUntil(caches.keys().then((names) => Promise.all(names.filter(isOld).map((name) => caches.delete(name)))))
})
self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(
    request.mode === 'navigate'
      ? fetch(request).catch(() => caches.match('index.html'))
      : caches.match(request, { ignoreVary: true }).then((saved) => saved ?? fetch(request)),
  )
})
`

/** Writes `sw.js` with the list of built files, so the whole app works offline after one visit. */
export const offlineWorker = (): Plugin => {
  let publicDir = ''
  return {
    name: 'offline-worker',
    apply: 'build',
    enforce: 'post',
    configResolved: (config) => {
      publicDir = config.publicDir
    },
    generateBundle: {
      order: 'post',
      handler(_, bundle) {
        const page = bundle['index.html']
        if (page?.type !== 'asset') throw new Error('offline-worker: index.html is not in the build yet')
        const publicFiles = readdirSync(publicDir)
        const files = [...Object.keys(bundle), ...publicFiles].filter((file) => !UNUSED.test(file))
        // Built files carry a hash in their name; the page and the public files do not.
        const hash = createHash('sha256').update(files.join()).update(page.source)
        publicFiles.forEach((file) => hash.update(readFileSync(join(publicDir, file))))
        this.emitFile({ type: 'asset', fileName: 'sw.js', source: workerCode(`theory-${hash.digest('hex').slice(0, 12)}`, files) })
      },
    },
  }
}
