/* ICP site: Caddy supplies isolation; resources come straight from the network.
 * This tiny worker replaces the previously installed Workbox worker at /wzq/sw.js. */
self.addEventListener('install', function (event) { event.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try {
      var names = await caches.keys();
      var scope = self.registration.scope;
      await Promise.all(names.filter(function (name) {
        return name.indexOf('workbox-precache') === 0 && name.indexOf(scope) !== -1;
      }).map(function (name) { return caches.delete(name); }));
    } catch (_) { /* Cache cleanup is optional; network-first activation is not. */ }
    await self.clients.claim();
  })());
});
