// Offline support: try the network first (so updates show up), fall back to the saved copy.
const C = "founder-v13", STATE = "founder-state";
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(["./", "index.html", "lessons.js", "terms.js", "activities.js", "prizes.js", "manifest.json"]))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C && k !== STATE).map(k => caches.delete(k)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;
  e.respondWith(fetch(e.request.url, { cache: "no-cache" }).then(r => { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request)));
});

// Daily reminder (Android Chrome, installed app only): the page saves a tiny state file; this checks it now and then.
self.addEventListener("periodicsync", e => { if (e.tag === "remind") e.waitUntil(remind()); });
async function remind() {
  const c = await caches.open(STATE), r = await c.match("state"), s = r ? await r.json() : {};
  const now = new Date(), t = now.toLocaleDateString("en-CA");
  if (s.last === t || s.notified === t || now.getHours() < (s.hour || 0) || now.getHours() >= 23) return;
  if (self.navigator.setAppBadge) self.navigator.setAppBadge(1);
  await self.registration.showNotification("🔥 Founder Training", { body: `Day ${s.day || ""} is waiting.${s.streak ? ` Don't lose your ${s.streak}-day streak.` : ""}`, icon: "icon-192.png", tag: "remind" });
  s.notified = t; await c.put("state", new Response(JSON.stringify(s)));
}
self.addEventListener("notificationclick", e => { e.notification.close(); e.waitUntil(clients.openWindow("./")); });
