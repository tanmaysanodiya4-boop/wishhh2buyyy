// Keeps a copy of the site so it also opens without internet.
// Only these public files are stored: never the wishlist, login or database answers.
const CACHE_NAME = "my-wishlist-v1";
const FILES = ["./", "style.css", "script.js", "manifest.webmanifest", "icon-192.png"];
const fileUrls = new Set(FILES.map(function (file) {
    return new URL(file, self.location).href;
}));

self.addEventListener("install", function (event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function (cache) {
            return cache.addAll(FILES);
        }).then(function () {
            return self.skipWaiting();
        })
    );
});

self.addEventListener("activate", function (event) {
    event.waitUntil(
        caches.keys().then(function (names) {
            return Promise.all(names.filter(function (name) {
                return name.startsWith("my-wishlist-") && name !== CACHE_NAME;
            }).map(function (name) {
                return caches.delete(name);
            }));
        }).then(function () {
            return self.clients.claim();
        })
    );
});

// The newest version comes first; the stored copy is only for when offline.
async function getFile(url) {
    const cache = await caches.open(CACHE_NAME);
    try {
        const response = await fetch(url, { cache: "no-cache" });
        if (response.ok) {
            await cache.put(url, response.clone());
        }
        return response;
    } catch (error) {
        const stored = await cache.match(url);
        if (stored) {
            return stored;
        }
        throw error;
    }
}

self.addEventListener("fetch", function (event) {
    if (event.request.method !== "GET") {
        return;
    }
    // Text shared from a shopping app is in the part after "?". Leaving it out
    // here means it stays on this device and is not sent to the web server.
    const url = new URL(event.request.url);
    url.search = "";
    url.hash = "";
    if (fileUrls.has(url.href)) {
        event.respondWith(getFile(url.href));
    }
});
