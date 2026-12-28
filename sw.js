const CACHE = "entrena-con-milo-v11";
const ARCHIVOS = ["index.html", "style.css", "app.js", "manifest.json"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); }));
});
self.addEventListener("fetch", function (e) {
  e.respondWith(
    fetch(e.request).then(function (r) {
      const copia = r.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, copia); });
      return r;
    }).catch(function () { return caches.match(e.request); })
  );
});
