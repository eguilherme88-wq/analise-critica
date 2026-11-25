/* Service worker do Partner — Análise Crítica da Diretoria.
   Fica restrito à pasta /analise-critica/ e só mexe nos caches com o
   prefixo "partner-acd-", para não interferir nos outros apps publicados no
   mesmo domínio (eguilherme88-wq.github.io). */
const VERSAO = "1.1.0";
const PREFIXO = "partner-acd-";
const CACHE_APP = PREFIXO + "app-" + VERSAO;
const CACHE_FONTES = PREFIXO + "fontes";
const ESCOPO = self.registration.scope;
const ARQUIVOS = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "firebase-config.js",
  "lib/firebase/firebase-app-compat.js",
  "lib/firebase/firebase-auth-compat.js",
  "lib/firebase/firebase-firestore-compat.js",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/maskable-192.png",
  "icons/maskable-512.png",
  "icons/apple-touch-icon.png",
  "icons/favicon-32.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_APP).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(
        nomes.filter((n) => n.startsWith(PREFIXO) && n !== CACHE_APP && n !== CACHE_FONTES).map((n) => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Fontes do Google: cache próprio, atualizado em segundo plano.
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(
      caches.open(CACHE_FONTES).then(async (c) => {
        const hit = await c.match(req);
        const rede = fetch(req).then((r) => { if (r && (r.ok || r.type === "opaque")) c.put(req, r.clone()); return r; }).catch(() => hit);
        return hit || rede;
      })
    );
    return;
  }

  // Fora da pasta do app: não intercepta (outros apps do mesmo domínio).
  if (!req.url.startsWith(ESCOPO)) return;

  // Páginas: rede primeiro, cópia local quando estiver sem internet.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((r) => { const copia = r.clone(); caches.open(CACHE_APP).then((c) => c.put("index.html", copia)); return r; })
        .catch(() => caches.match("index.html", { cacheName: CACHE_APP }))
    );
    return;
  }

  // Configuração do Firebase: rede primeiro, para valer logo após publicar.
  if (url.pathname.endsWith("/firebase-config.js")) {
    e.respondWith(
      fetch(req)
        .then((r) => { if (r && r.ok) { const copia = r.clone(); caches.open(CACHE_APP).then((c) => c.put(req, copia)); } return r; })
        .catch(() => caches.match(req, { cacheName: CACHE_APP, ignoreSearch: true }))
    );
    return;
  }

  // Demais arquivos do app: cache primeiro, atualizando em segundo plano.
  e.respondWith(
    caches.open(CACHE_APP).then(async (c) => {
      const hit = await c.match(req, { ignoreSearch: true });
      const rede = fetch(req).then((r) => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || rede;
    })
  );
});
