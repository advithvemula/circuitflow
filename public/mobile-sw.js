// Keeps the phone app working without internet. Newest files are used whenever there is a connection.
const C = "circuitflow-mobile-1", F = ["mobile.html", "mobile.js", "boards.js", "kit.js", "all.json", "desk.jpg", "icon-192.png", "icon-512.png", "mobile.webmanifest"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("circuitflow-") && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || !F.includes(u.pathname.slice(1))) return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(u.pathname, k)); } return r; }).catch(() => caches.match(u.pathname))); });
