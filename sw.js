// Name of your cache
const CACHE_NAME = 'tijis-cache-v1';
// Files to cache (your main assets)
const ASSETS = [
  '/',
  '/index.html',
  '/styles.css',  // if you have separate CSS
  '/script.js',   // if you have separate JS
  // Add other assets (images, fonts, etc.)
  'https://placehold.co/192x192.png',
  'https://placehold.co/512x512.png'
];

// Install event - caches important files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Caching important files');
        return cache.addAll(ASSETS);
      })
  );
});

// Fetch event - serves cached files when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached file if found, otherwise fetch from network
        return response || fetch(event.request);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== CACHE_NAME) {
            return caches.delete(cache);
          }
        })
      );
    })
  );
});
