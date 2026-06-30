// sw.js — service worker de StudyFlow AI
// Cachea el "esqueleto" de la app (HTML, manifest, íconos) para que abra
// rápido y funcione aunque haya mala conexión. Los pedidos a /api/ (la IA)
// siempre van a la red: nunca queremos servir una respuesta vieja de la IA.

const CACHE_NAME = 'studyflow-v1';
const APP_SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-512-maskable.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(
        names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // La IA y cualquier llamada a /api/ siempre van a la red.
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(fetch(request));
    return;
  }

  // Solo manejamos pedidos del mismo origen (no tocamos el CDN de Tesseract.js).
  if (url.origin !== self.location.origin) {
    return;
  }

  // App shell: cache primero, con la red como respaldo y actualización en segundo plano.
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
