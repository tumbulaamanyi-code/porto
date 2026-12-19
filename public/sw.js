/* Simple service worker for the portfolio PWA. */
const CACHE_NAME = 'sr-portfolio-v4';
const BASE = '/porto/';

const PRECACHE_URLS = [
  BASE,
  BASE + 'index.html',
  BASE + 'about.html',
  BASE + 'services.html',
  BASE + 'projects.html',
  BASE + 'skills.html',
  BASE + 'experience.html',
  BASE + 'contact.html',
  BASE + 'favicon.svg',
  BASE + 'icons.svg',
  BASE + 'manifest.webmanifest',
  BASE + 'icon-192.png',
  BASE + 'icon-512.png',
  BASE + 'profile.svg',
  BASE + 'logo.svg',
  BASE + 'Sande-Ronald-CV.pdf',
  BASE + 'sande-1.jpg',
  BASE + 'sande-2.jpg',
  BASE + 'sande-3.jpg',
  BASE + 'sande-4.jpg',
  BASE + 'sande-5.jpg',
  BASE + 'sande-6.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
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
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((r) => r || caches.match(BASE + 'index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (!response || response.status !== 200) return response;
        const copy = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        return response;
      });
    })
  );
});
