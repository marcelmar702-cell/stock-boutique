/* Service worker Dukyo : réseau d'abord, toujours la version la plus récente quand il y a Internet.
   Hors connexion : la dernière version reçue. Changer CACHE vide les anciennes copies. */
var CACHE = "dukyo-v4";
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) { return; }
  e.respondWith(
    fetch(r, { cache: "no-store" }).then(function (res) {
      if (res && res.ok) {
        var c = res.clone(), u = new URL(r.url);
        caches.open(CACHE).then(function (ca) {
          /* une seule copie par fichier : on retire les anciennes versions (?v=...) du même fichier */
          ca.keys().then(function (ks) {
            ks.forEach(function (k) { var ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) { ca.delete(k); } });
          });
          ca.put(r, c);
        });
      }
      return res;
    }).catch(function () {
      return caches.match(r).then(function (m) {
        return m || caches.match(r, { ignoreSearch: true });
      }).then(function (m) { return m || caches.match(new URL("./", location).href); });
    })
  );
});
