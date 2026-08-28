// Only caches the small app shell (HTML/manifest/icons) for offline app loading.
// Deliberately does NOT touch model weight downloads (large, cross-origin) —
// WebLLM manages caching those itself. Intercepting those here would cause
// conflicts and break the multi-GB streamed download.

const CACHE_NAME = 'mimi-code-shell-v1';
const SHELL_FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const isShellFile = SHELL_FILES.some((f) => url.pathname.endsWith(f.replace('./', '')));
  const isSameOrigin = url.origin === self.location.origin;

  if (isSameOrigin && isShellFile) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request))
    );
  }
  // everything else (model downloads, the esm.run import, etc.) — let the
  // browser handle normally, untouched by this service worker
});
