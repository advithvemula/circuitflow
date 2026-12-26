// CircuitFlow web server: serves the preview site and a small board search API. No packages needed.
const http = require("http"), fs = require("fs"), path = require("path"), zlib = require("zlib");
const ROOT = path.join(__dirname, "public"), PORT = process.env.PORT || 3000;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8", ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".webmanifest": "application/manifest+json" };

// Every file is read once at start, so a request can only ever reach a file in this list
const FILES = new Map();
for (const name of fs.readdirSync(ROOT)) {
  const ext = path.extname(name); if (!TYPES[ext]) continue;
  const body = fs.readFileSync(path.join(ROOT, name)), tag = '"' + require("crypto").createHash("sha1").update(body).digest("hex").slice(0, 16) + '"';
  FILES.set("/" + name, { body, gz: /jpg|png|webp/.test(ext) ? null : zlib.gzipSync(body), type: TYPES[ext], tag });
}
for (const n of ["index.html", "app.js", "reader.js", "link.js", "qrcode.js", "simulator.html", "ad-arm.jpg", "ad-circuit.jpg", "ad-robot.jpg"]) FILES.delete("/" + n); FILES.set("/", FILES.get("/download.html")); FILES.set("/index.html", FILES.get("/download.html")); // the computer app is only in the Windows installer
FILES.set("/mobile", FILES.get("/mobile.html")); FILES.set("/download", FILES.get("/download.html"));

const clean = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
const BOARDS = JSON.parse(FILES.get("/all.json").body).map(b => ({ name: b[0], maker: b[1], chip: b[2], mhz: b[3], flashKB: b[4], memoryKB: b[5], wireless: b[6], usb: b[7], key: clean(b[0] + b[1] + b[2]) }));
function search(q) {
  const words = q.toLowerCase().split(/\s+/).map(clean).filter(Boolean).slice(0, 8); if (!words.length) return [];
  return BOARDS.filter(b => words.every(w => b.key.includes(w))).slice(0, 50).map(({ key, ...b }) => b);
}

const server = http.createServer((req, res) => {
  const base = { "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", "X-Frame-Options": "SAMEORIGIN" };
  const send = (code, type, body, extra = {}) => { res.writeHead(code, { ...base, "Content-Type": type, "Content-Length": Buffer.byteLength(body), ...extra }); res.end(req.method === "HEAD" ? undefined : body); };
  const json = (code, o) => send(code, TYPES[".json"], JSON.stringify(o), { "Cache-Control": "no-store" });
  if (req.method !== "GET" && req.method !== "HEAD") return json(405, { error: "Only GET is supported" });
  let u; try { u = new URL(req.url, "http://x"); } catch { return json(400, { error: "Bad address" }); }
  if (u.pathname === "/health") return json(200, { ok: true, boards: BOARDS.length });
  if (u.pathname === "/api/boards") return json(200, { results: search((u.searchParams.get("q") || "").slice(0, 100)) });
  const f = FILES.get(u.pathname); if (!f) return send(404, "text/plain; charset=utf-8", "Page not found");
  const head = { ETag: f.tag, "Cache-Control": "no-cache", Vary: "Accept-Encoding" };
  if (req.headers["if-none-match"] === f.tag) { res.writeHead(304, { ...base, ...head }); return res.end(); }
  if (f.gz && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) return send(200, f.type, f.gz, { ...head, "Content-Encoding": "gzip" });
  send(200, f.type, f.body, head);
});
server.listen(PORT, "0.0.0.0", () => console.log("CircuitFlow is running on port " + PORT));
process.on("SIGTERM", () => server.close(() => process.exit(0)));
