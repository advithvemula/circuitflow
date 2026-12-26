// Pictures and 3D scenes, shared by the computer app and the phone app.
// The 3D engine is gfx.js. It loads after the page is on screen, and pictures take its place on computers without 3D.
const Look = (() => {
  const KEY = "cf.gfx", LV = ["max", "mid", "low"], read = () => { try { const v = JSON.parse(localStorage.getItem(KEY)); return LV.includes(v) ? v : ""; } catch { return ""; } };
  const css = `.g3{position:relative;overflow:hidden;border-radius:22px;outline-offset:-3px}.g3 .gfx{opacity:0;transition:opacity .7s}.g3.live .gfx{opacity:1}.g3.turn{cursor:grab}.g3.turn.grab{cursor:grabbing}
.g3>.still{transition:opacity .5s}.g3.live>.still{opacity:0;pointer-events:none}.g3{container-type:size}.g3>.th.still,.g3>.sc.still{position:absolute;inset:0;margin:auto;width:min(92cqw,440px,148cqh);height:fit-content}
.th,.sc{display:block;background-repeat:no-repeat}.th{aspect-ratio:400/255;background-image:url(boards-3d.webp);background-size:900% 800%}.sc{aspect-ratio:400/250;background-image:url(scenes-3d.webp);background-size:500% 200%}
.g3tags button,.g3pin{position:absolute;left:0;top:0;min-height:0;padding:3px 10px;border-radius:9px;background:var(--panel);color:var(--ink);font-size:16px;font-weight:600;line-height:1.35;white-space:nowrap;box-shadow:0 1px 5px #0004;transition:none}.g3tags button[aria-pressed=true]{background:var(--blue);color:#fff}
.g3tags.dots button{width:44px;height:44px;padding:0;background:none;box-shadow:none;display:grid;place-items:center}.g3tags.dots span{width:20px;height:20px;border-radius:50%;background:var(--blue);border:3px solid #fff;box-shadow:0 1px 5px #0006;font-size:0}.g3tags.dots button[aria-pressed=true] span{background:#f59e0b;width:26px;height:26px}
.g3pin{pointer-events:none;font-weight:700}.g3lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.g3lines path{stroke:var(--sub);stroke-width:1.3;fill:none;opacity:.65}
.g3info{position:absolute;left:14px;top:14px;max-width:min(340px,calc(100% - 28px));background:var(--panel);color:var(--ink);border-radius:18px;padding:14px 18px;box-shadow:0 4px 18px #0003}.g3info b{display:block;font-size:19px;margin-bottom:2px}
.g3bar{position:absolute;right:14px;bottom:14px;display:flex;gap:8px;visibility:hidden}.g3.live .g3bar{visibility:visible}.g3bar button{background:var(--panel);color:var(--ink);box-shadow:0 1px 5px #0003}`;
  document.head.append(Object.assign(document.createElement("style"), { textContent: css }));

  const cell = (i, cols, rows) => `background-position:${i % cols / (cols - 1) * 100}% ${Math.floor(i / cols) / (rows - 1) * 100}%`, clean = t => String(t || "board").replace(/["<>&]/g, "");
  // Every board has its own picture. The closest still one shows first, and the real one is drawn when it comes on screen.
  const thumb = (b, cls = "") => `<span class="th ${cls}" role="img" aria-label="Picture of ${b.mystery ? "a board that has not been read yet" : clean(b.n)}"${b.good || b.mystery ? "" : ` data-pic="${clean(b.id)}"`} style="${cell(Form.still(b), 9, 8)}"></span>`;
  const shots = new Map(), line = []; let busy = false; const later = f => "requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 250 }) : setTimeout(f, 40);
  const io = new IntersectionObserver(L => { for (const e of L) { const i = line.indexOf(e.target); if (e.isIntersecting && i < 0) line.push(e.target); else if (!e.isIntersecting && i >= 0) line.splice(i, 1); } pump(); }, { rootMargin: "160px" });
  function pump() {
    if (busy || !line.length || !ready()) return; busy = true; later(() => {
      busy = false; const el = line.shift(); if (el?.isConnected && ready()) { io.unobserve(el); const id = el.dataset.pic; try { let u = shots.get(id); if (!u) { u = G().snap(boardById(id), null, 330, 210, Math.min(2, Math.max(1, devicePixelRatio || 1))).toDataURL("image/webp", .86); shots.set(id, u); if (shots.size > 600) shots.delete(shots.keys().next().value); } el.style.cssText = `background-image:url(${u});background-size:contain;background-position:center`; } catch (x) { console.warn("picture", x); } } pump();
    });
  }
  const find = n => { if (n.nodeType !== 1) return; if (n.dataset.pic) io.observe(n); for (const e of n.querySelectorAll("[data-pic]")) io.observe(e); }; new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) find(n); }).observe(document.documentElement, { childList: true, subtree: true });
  // Order of scenes-3d.webp: the five missions, Volty, ESP32, LED, screen, servo
  const scene = (i, cls = "") => `<span class="sc ${cls}" aria-hidden="true" style="${cell(i, 5, 2)}"></span>`;

  const want = []; let level = read() || (matchMedia("(pointer:coarse)").matches && (navigator.deviceMemory || 8) < 6 ? "mid" : "max"), state = "", loading = null, tries = 0, cur = null, on = false, slowed = ""; const tell = new Set(), say = () => { for (const f of tell) f(); };
  const G = () => window.Gfx, ready = () => state === "on" && G()?.ok, script = () => loading || (loading = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "gfx.js"; s.onload = ok; s.onerror = () => { loading = null; no(Error("not loaded")); }; document.head.append(s); }));
  function put(h) { if (!ready() || h.v || !h.el.isConnected) return; try { h.v = G().mount(h.kind, h.el, h.opts); h.ready?.(h.v, h); } catch (e) { console.warn("3D scene", e); if (h.v) G().drop(h.v); h.v = null; } }
  function flat(s) { state = s; for (const h of want) h.v = null; G()?.stop?.(); say(); }
  async function start() {
    if (level === "low") return flat("low"); if (state === "on" || state === "wait") return; state = "wait";
    try { await script(); } catch { state = "off"; return say(); } if (level === "low") return flat("low"); const Gx = G();
    Gx.onLost = () => { flat("off"); if (tries++ < 2) setTimeout(() => { if (state === "off") start(); }, 1500); }; Gx.onSlow = l => { slowed = l; if (l === "max") { Gx.quality("mid"); say(); } else flat("slow"); };
    if (!Gx.start(slowed ? "mid" : level, !!read())) { state = "none"; return say(); } state = "on"; Gx.on(on); if (cur) Gx.board(...cur); for (const h of want) put(h); say(); pump();
  }
  return {
    thumb, scene, watch: f => tell.add(f), get level() { return level; }, get state() { return state; }, get slowed() { return slowed; },
    // Opens the 3D scenes once the page has settled
    go() { const f = () => start(); if ("requestIdleCallback" in window) requestIdleCallback(f, { timeout: 1200 }); else setTimeout(f, 300); },
    set(l) { level = l; slowed = ""; tries = 0; try { localStorage.setItem(KEY, JSON.stringify(l)); } catch { } if (l === "low") return flat("low"); if (ready()) { G().quality(l); say(); } else { state = ""; start(); } },
    // Puts a scene in a box as soon as 3D is there. ready(v) runs each time the scene opens.
    mount(kind, el, opts = {}, ready1) { this.tidy(); const h = { kind, el, opts, ready: ready1, v: null }; want.push(h); put(h); return h; },
    drop(h) { const i = want.indexOf(h); if (i >= 0) want.splice(i, 1); if (h.v && ready()) G().drop(h.v); h.v = null; }, tidy() { for (const h of [...want]) if (!h.el.isConnected) this.drop(h); },
    board(b) { cur = [b, typeof LAYOUT === "object" ? LAYOUT[b.id] : null]; if (ready()) try { G().board(...cur); } catch (e) { console.warn("3D board", e); } },
    // Returns true when the pin places are guessed, null when there is no 3D
    wire(h, b, part, rows, opts) { if (!h?.v || !ready() || !G().has(part)) return null; try { return G().wire(h.v, b, typeof LAYOUT === "object" ? LAYOUT[b.id] : null, "", part, rows, opts); } catch (e) { console.warn("3D wires", e); return null; } },
    event(m) { if (ready()) G().event(m); }, serial() { if (ready()) G().serial(); }, on(x) { on = !!x; if (ready()) G().on(on); }
  };
})();
