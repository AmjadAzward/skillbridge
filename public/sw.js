// Only public learning material and the offline screen are cached.
const cacheName = "skillbridge-offline-v2";
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(["/offline.html", "/offline-study"]))
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (key.startsWith("skillbridge-offline-") && key !== cacheName) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.mode !== "navigate" || req.method !== "GET") return;
  const url = new URL(req.url);
  const lesson = url.origin === self.location.origin && url.pathname === "/offline-study";
  event.respondWith(
    (async () => {
      try {
        const response = await fetch(req);
        if (
          lesson &&
          response.ok &&
          !response.redirected &&
          response.headers.get("content-type")?.includes("text/html")
        ) {
          const copy = response.clone();
          await caches
            .open(cacheName)
            .then((c) => c.put("/offline-study", copy))
            .catch(() => {});
        }
        return response;
      } catch {
        return (
          (lesson && (await caches.match("/offline-study"))) ||
          (await caches.match("/offline.html")) ||
          Response.error()
        );
      }
    })(),
  );
});
