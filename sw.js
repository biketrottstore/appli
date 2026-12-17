// Appli client Bike Trott Store : installation sur le téléphone.
// On garde une copie de l'appli pour qu'elle s'ouvre vite, mais on prend toujours la version la plus récente si internet marche.
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({ apiKey: "AIzaSyDOieMul7rE31bjbZTeG4WyvCBFW3-wGNw", authDomain: "biketrottstore2212.firebaseapp.com", projectId: "biketrottstore2212",
  storageBucket: "biketrottstore2212.firebasestorage.app", messagingSenderId: "518863129572", appId: "1:518863129572:web:6083c370106486717355f1" });
firebase.messaging(); // affiche les notifications quand l'appli est fermée
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = new URL("./", self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((l) => {
    for (const c of l) if (c.url.startsWith(url) && "focus" in c) return c.focus();
    return clients.openWindow(url);
  }));
});
const CACHE = "bts-client-v2";
const FILES = ["./", "index.html", "logo.png", "manifest.webmanifest", "icon-192.png"];
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).catch(() => {})); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match("./"))));
});
