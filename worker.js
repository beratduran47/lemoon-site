// Lemoon: statik siteyi güvenlik başlıklarıyla sunar; www ve http'yi https://lemoontr.com adresine yönlendirir.
const ANA = "lemoontr.com";
const BASLIK = {
  "strict-transport-security": "max-age=31536000",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "cross-origin-opener-policy": "same-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  "content-security-policy": "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; manifest-src 'self'; connect-src 'none'; form-action 'none'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'",
};
const ekle = r => { const h = new Headers(r.headers); for (const [k, v] of Object.entries(BASLIK)) h.set(k, v); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const http = url.protocol === "http:" || (req.headers.get("cf-visitor") || "").includes('"http"');
    if (!env.YEREL && (url.hostname !== ANA || http)) { url.hostname = ANA; url.protocol = "https:"; return ekle(new Response(null, { status: 301, headers: { location: url.toString() } })); }
    if (req.method !== "GET" && req.method !== "HEAD") return ekle(new Response("İzin verilmiyor", { status: 405, headers: { allow: "GET, HEAD" } }));
    if (url.pathname === "/") { url.pathname = "/index.html"; req = new Request(url, req); }
    return ekle(await env.ASSETS.fetch(req));
  },
};
