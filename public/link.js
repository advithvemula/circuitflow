// Asks a board's chip who it is. Same steps as reader.js, but in plain JavaScript, so it runs on Windows, macOS, Linux and in Chrome.
// io: { open({baud, parity}), close(), write(bytes), signals(dtr, rts) } and it calls link.push(bytes) with what arrives. Nothing here writes to flash.
const nap = ms => new Promise(r => setTimeout(r, ms));
const le = v => { v = Number(v); return [v % 256, Math.floor(v / 256) % 256, Math.floor(v / 65536) % 256, Math.floor(v / 16777216) % 256]; };
const u32 = (a, i) => a[i] + a[i + 1] * 256 + a[i + 2] * 65536 + a[i + 3] * 16777216;
const hx = (v, n) => Math.floor(v).toString(16).toUpperCase().padStart(n, "0");
class ChipLink {
  constructor(io) { this.io = io; this.q = []; this.wake = null; this.isOpen = false; }
  push(b) { for (const x of b) this.q.push(x); this.wake?.(); }
  async open(baud, parity = "none") { await this.close(); this.q = []; await this.io.open({ baud, parity }); this.isOpen = true; }
  async close() { if (this.isOpen) { this.isOpen = false; await this.io.close().catch(() => { }); await nap(60); } }
  async lines(d, r) { await this.io.signals(d, r).catch(() => { }); }
  async byte(ms) { const end = Date.now() + ms; while (!this.q.length) { const left = end - Date.now(); if (left <= 0) return -1; await new Promise(r => { this.wake = r; setTimeout(r, Math.min(left, 50)); }); } return this.q.shift(); }
  async drain() { await nap(50); this.q = []; }
  send(a) { return this.io.write(Uint8Array.from(a)); }
  async text(ms) { await nap(ms); const t = new TextDecoder().decode(Uint8Array.from(this.q)); this.q = []; return t; }

  // Espressif boot ROM
  async frame(ms) { const end = Date.now() + ms; let on = false, o = []; while (Date.now() < end) { let c = await this.byte(60); if (c < 0) continue; if (!on) { on = c === 192; continue; } if (c === 192) { if (o.length) return o; continue; } if (c === 219) { const d = await this.byte(60); c = d === 220 ? 192 : d === 221 ? 219 : c; } o.push(c); } return null; }
  async call(op, data = [], ms = 600) { const f = [192]; for (const x of [0, op, data.length & 255, data.length >> 8, 0, 0, 0, 0, ...data]) x === 192 ? f.push(219, 220) : x === 219 ? f.push(219, 221) : f.push(x); await this.send([...f, 192]); const end = Date.now() + ms; while (Date.now() < end) { const a = await this.frame(end - Date.now()); if (!a) return null; if (a.length >= 10 && a[0] === 1 && a[1] === op) return { val: u32(a, 4), data: a.slice(8) }; } return null; }
  async reg(a) { const r = await this.call(10, le(a)); if (!r) throw Error("no register reply"); return r.val; }
  set(a, v) { return this.call(9, [...le(a), ...le(v), ...le(4294967295), ...le(0)]); }
  async flash(chip, b) {
    const old = chip === "esp8266", [u, u1, u2, w0, md] = old ? [28, 32, 36, 64, 0] : chip === "esp32" ? [28, 32, 36, 128, 44] : [24, 28, 32, 88, 40];
    if (old) { if (!await this.call(2, [...le(0), ...le(0), ...le(1024), ...le(0)], 1500)) return ""; } else await this.call(13, Array(8).fill(0), 1500);
    const s = await this.reg(b + u), s2 = await this.reg(b + u2); old ? await this.set(b + u1, 23 * 256) : await this.set(b + md, 23);
    await this.set(b + u, 2415919104); await this.set(b + u2, 1879048351); await this.set(b + w0, 0); await this.set(b, 262144); for (let i = 0; i < 10; i++) if (!(Math.floor(await this.reg(b) / 262144) & 1)) break;
    const id = await this.reg(b + w0); await this.set(b + u, s); await this.set(b + u2, s2); return hx(id % 16777216, 6);
  }
  async esp(native) {
    await this.open(115200); let ok = false;
    for (let k = 0; k < 2 && !ok; k++) {
      if (native) { await this.lines(false, false); await nap(100); await this.lines(true, false); await nap(100); await this.lines(true, true); await this.lines(false, true); await nap(100); await this.lines(false, false); }
      else { await this.lines(false, true); await nap(100); await this.lines(true, false); await nap(50); await this.lines(false, false); }
      await nap(60); await this.drain(); for (let i = 0; i < 4 && !ok; i++) ok = !!await this.call(8, [7, 7, 18, 32, ...Array(32).fill(85)], 170);
    }
    if (!ok) return null; await this.drain(); let chip = ""; const s = await this.call(20, [], 500);
    if (s && s.data.length >= 20) chip = { 2: "esp32s2", 5: "esp32c3", 9: "esp32s3", 12: "esp32c2", 13: "esp32c6", 16: "esp32h2", 18: "esp32p4", 20: "esp32c61", 23: "esp32c5" }[u32(s.data, 12)] || "";
    if (!chip) { await this.drain(); const m = hx(await this.reg(0x40001000), 8); chip = { FFF0C101: "esp8266", "00F01D83": "esp32", "000007C6": "esp32s2", "6921506F": "esp32c3", "1B31506F": "esp32c3", "00000009": "esp32s3" }[m]; if (!chip) return { kind: "esp", chip: "unknown", magic: m }; }
    const o = { kind: "esp", chip, mac: "", flash: "", w3: "" };
    try {
      if (chip === "esp8266") { const a = await this.reg(0x3ff00050), b = await this.reg(0x3ff00054), c = await this.reg(0x3ff0005c); o.mac = (c ? hx(c % 16777216, 6) : (Math.floor(b / 65536) & 255) === 0 ? "18FE34" : "ACD074") + hx(b % 65536, 4) + hx(Math.floor(a / 16777216), 2); }
      else { const e = { esp32: 0x3FF5A004, esp32s2: 0x3F41A044, esp32c3: 0x60008844, esp32s3: 0x60007044, esp32c2: 0x60008840, esp32c6: 0x600B0844, esp32h2: 0x600B0844, esp32p4: 0x5012D044, esp32c5: 0x600B4844 }[chip]; if (e) { const a = await this.reg(e), b = await this.reg(e + 4); o.mac = hx(b % 65536, 4) + hx(a, 8); } if (chip === "esp32") o.w3 = hx(await this.reg(0x3FF5A00C), 8); }
    } catch { }
    try { const b = { esp8266: 0x60000200, esp32: 0x3FF42000, esp32s2: 0x3F402000, esp32s3: 0x60002000, esp32c3: 0x60002000, esp32c2: 0x60002000, esp32c6: 0x60003000, esp32h2: 0x60003000 }[chip]; if (b) o.flash = await this.flash(chip, b); } catch { }
    await this.lines(false, true); await nap(100); await this.lines(false, false); return o;
  }

  // Arduino boot loaders
  async kick() { await this.lines(false, false); await nap(100); await this.lines(true, true); await nap(80); await this.drain(); }
  async avr() { for (const baud of [115200, 57600]) { await this.open(baud); await this.kick(); for (let i = 0; i < 6; i++) { await this.send([48, 32]); if (await this.byte(180) === 20 && await this.byte(100) === 16) { await this.drain(); await this.send([117, 32]); const a = []; for (let j = 0; j < 5; j++) a.push(await this.byte(200)); if (a[0] === 20 && a[4] === 16) { await this.send([81, 32]); return { kind: "avr", sig: hx(a[1], 2) + hx(a[2], 2) + hx(a[3], 2), baud, boot: "stk500v1" }; } } } } return null; }
  async v2(seq, body) { const m = [27, seq, 0, body.length, 14, ...body]; await this.send([...m, m.reduce((x, y) => x ^ y, 0)]); let c = 0; for (let i = 0; i < 40; i++) { c = await this.byte(250); if (c < 0) return null; if (c === 27) break; } if (c !== 27) return null; const h = []; for (let i = 0; i < 4; i++) h.push(await this.byte(150)); if (h[3] !== 14) return null; const n = h[1] * 256 + h[2], d = []; for (let i = 0; i < n && i < 600; i++) d.push(await this.byte(150)); await this.byte(100); return d; }
  async avr2() { await this.open(115200); await this.kick(); let ok = false; for (let i = 1; i < 5 && !ok; i++) { const r = await this.v2(i, [1]); ok = !!r && r[0] === 1 && r[1] === 0; } if (!ok) return null; let sig = ""; for (let k = 0; k < 3; k++) { const r = await this.v2(10 + k, [29, 4, 4, 0, 48, 0, k, 0]); if (r && r.length >= 6) sig += hx(r[5], 2); } await this.v2(20, [17, 1, 1]); return { kind: "avr", sig, baud: 115200, boot: "stk500v2" }; }
  async py() { await this.open(115200); await this.lines(true, true); await nap(150); await this.send([3, 3]); await nap(250); this.q = []; await this.send([2]); const m = /((?:Micro|Circuit)Python [^\r\n]+)/.exec(await this.text(500)); await this.send([4]); return m ? { kind: "py", banner: m[1] } : null; }
  async stm() {
    await this.open(115200, "even"); await this.lines(false, false); await nap(60); await this.drain(); let ok = false; for (let i = 0; i < 3 && !ok; i++) { await this.send([127]); ok = [121, 31].includes(await this.byte(250)); } if (!ok) return null;
    await this.drain(); await this.send([2, 253]); if (await this.byte(300) !== 121) return null; const n = await this.byte(200), h = await this.byte(200), l = await this.byte(200); await this.byte(200); if (n !== 1) return null; const id = hx(h * 256 + l, 3); let kb = 0;
    const reg = { "410": 0x1FFFF7E0, "412": 0x1FFFF7E0, "414": 0x1FFFF7E0, "418": 0x1FFFF7E0, "420": 0x1FFFF7E0, "440": 0x1FFFF7CC, "444": 0x1FFFF7CC, "422": 0x1FFFF7CC, "413": 0x1FFF7A22, "423": 0x1FFF7A22, "431": 0x1FFF7A22, "433": 0x1FFF7A22 }[id];
    if (reg) { const a = le(reg).reverse(); await this.send([17, 238]); if (await this.byte(300) === 121) { await this.send([...a, a.reduce((x, y) => x ^ y)]); if (await this.byte(300) === 121) { await this.send([1, 254]); if (await this.byte(300) === 121) kb = await this.byte(200) + await this.byte(200) * 256; } } } return { kind: "stm", id, kb };
  }
  async at() { for (const baud of [115200, 9600, 38400]) { await this.open(baud); await this.lines(true, true); await nap(80); this.q = []; const say = t => this.send(new TextEncoder().encode(t + "\r\n")); await say("AT"); if (/(^|\s)OK/.test(await this.text(350))) { let info = ""; for (const q of ["AT+GMR", "ATI", "AT+VERSION"]) { await say(q); const z = await this.text(400); if (!/ERROR/.test(z) && z.trim().length > 6) { info = z.replace(/\s+/g, " ").trim().slice(0, 160); break; } } return { kind: "at", baud, info }; } } return null; }

  async run(tries, step = () => { }) {
    let first = true; try {
      for (const t of tries) { step(t); try { const r = t === "esp" || t === "espusb" ? await this.esp(t === "espusb") : await this[{ avr: "avr", avr2: "avr2", py: "py", stm: "stm", at: "at" }[t]](); if (r) return r; } catch (e) { if (first && !this.isOpen) return { kind: "error", msg: String(e.message || e) }; } first = false; } return { kind: "none" };
    } finally { await this.close(); }
  }
}

// Web Serial: lets the website talk to a USB board in Chrome or Edge on a computer
function webIo(port) {
  const io = { link: null, reader: null, loop: null, on: null };
  io.open = async ({ baud, parity }) => { await port.open({ baudRate: baud, parity, bufferSize: 4096 }); io.live = true; io.loop = (async () => { while (io.live && port.readable) { io.reader = port.readable.getReader(); try { for (; ;) { const { value, done } = await io.reader.read(); if (done) break; io.link?.push(value); io.on?.(value); } } catch { } finally { io.reader.releaseLock(); } } })(); };
  io.close = async () => { io.live = false; await io.reader?.cancel().catch(() => { }); await io.loop; await port.close(); };
  io.write = async b => { const w = port.writable.getWriter(); try { await w.write(b); } finally { w.releaseLock(); } };
  io.signals = (dtr, rts) => port.setSignals({ dataTerminalReady: dtr, requestToSend: rts }); return io;
}
if (typeof module !== "undefined") module.exports = { ChipLink, webIo };
