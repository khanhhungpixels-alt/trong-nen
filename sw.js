// App đã chuyển sang /vao-nhip/: tự gỡ service worker và bộ nhớ của địa chỉ cũ.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys()) if (k.startsWith('trong-nen-')) await caches.delete(k);
      await self.registration.unregister();
    })(),
  );
});
