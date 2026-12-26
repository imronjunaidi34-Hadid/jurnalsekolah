// push-sw.js: service worker khusus notifikasi push.
// Letakkan di folder yang sama dengan index.html. Tidak mengubah sw.js yang sudah ada.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("push", function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = { t: "Jurnal Sekolah", b: e.data ? e.data.text() : "" }; }
  e.waitUntil(self.registration.showNotification(d.t || "Jurnal Sekolah", {
    body: d.b || "",
    tag: d.tag || undefined,
    renotify: !!d.tag,
    vibrate: [120, 60, 120],
    data: { url: d.url || "" }
  }).then(tandai));
});

// Angka/titik pada ikon aplikasi = jumlah notifikasi yang belum dibuka.
function tandai() {
  return self.registration.getNotifications().then(function (l) {
    try {
      if (!self.navigator.setAppBadge) return;
      return l.length ? self.navigator.setAppBadge(l.length) : self.navigator.clearAppBadge();
    } catch (x) {}
  });
}
self.addEventListener("notificationclose", function (e) { e.waitUntil(tandai()); });

self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  tandai();
  var base = self.registration.scope.replace(/push\/$/, "");
  var target = base + ((e.notification.data && e.notification.data.url) || "");
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var c = list[i];
      if (c.url.indexOf(base) === 0 && "focus" in c) {
        return c.focus().then(function (w) { try { if (w && w.navigate) return w.navigate(target); } catch (x) {} });
      }
    }
    return self.clients.openWindow(target);
  }));
});
