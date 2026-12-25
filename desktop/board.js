// Board access for the desktop app, on Windows, macOS and Linux. Each helper answers in the same form as the PowerShell scripts in reader.js.
const { SerialPort } = require("serialport"), { ChipLink } = require("./www/link.js"), PS = require("./www/reader.js");
const { spawn, execFile } = require("child_process"), fs = require("fs"), os = require("os"), path = require("path"), net = require("net");
const WIN = process.platform === "win32", MAC = process.platform === "darwin";
const isPort = p => /^COM\d+$/.test(p) || /^\/dev\/(cu|tty|pts\/)[\w.-]*$/.test(p);
const sh = (cmd, args, ms = 15000) => new Promise(r => execFile(cmd, args, { timeout: ms, maxBuffer: 8e6, windowsHide: true }, (e, out) => r(String(out || ""))));
const psRun = (script, ms) => sh("powershell.exe", ["-NoProfile", "-NonInteractive", "-InputFormat", "None", "-Command", script], ms);

function serialIo(p) {
  const io = { sp: null, link: null, on: null, gone: null };
  io.open = ({ baud, parity }) => new Promise((ok, no) => { io.sp = new SerialPort({ path: p, baudRate: baud, parity, autoOpen: false }); io.sp.on("data", d => { io.link?.push(d); io.on?.(d); }); io.sp.on("close", () => io.gone?.()); io.sp.on("error", () => { }); io.sp.open(e => e ? no(e) : ok()); });
  io.close = () => new Promise(r => io.sp?.isOpen ? io.sp.close(() => r()) : r());
  io.write = b => new Promise((ok, no) => io.sp.write(Buffer.from(b), e => e ? no(e) : ok()));
  io.signals = (dtr, rts) => new Promise((ok, no) => io.sp.set({ dtr, rts }, e => e ? no(e) : ok()));
  return io;
}
async function drives() {
  const roots = []; const add = d => { try { for (const n of fs.readdirSync(d)) roots.push(path.join(d, n)); } catch { } }; if (MAC) add("/Volumes"); else { add("/media/" + os.userInfo().username); add("/run/media/" + os.userInfo().username); }
  const out = []; for (const root of roots) for (const f of ["INFO_UF2.TXT", "DETAILS.TXT"]) try { out.push({ root, label: path.basename(root), info: fs.readFileSync(path.join(root, f), "utf8").split(/\r?\n/).slice(0, 20).join("|") }); break; } catch { } return out;
}
async function scan({ vids }) {
  if (WIN) return psRun(PS.scan.split("__VIDS__").join(String(vids).replace(/[^0-9A-F|]/g, "")), 60000);
  const dev = [], id = (v, p, s) => `USB\\VID_${v.toUpperCase().padStart(4, "0")}&PID_${p.toUpperCase().padStart(4, "0")}\\${s || ""}`, seen = new Set(), names = {};
  if (MAC) for (const t of ["SPUSBDataType", "SPUSBHostDataType"]) try { const walk = L => { for (const x of L || []) { const v = /0x([0-9a-f]{4})/i.exec(x.vendor_id || x.USBDeviceKeyVendorID || ""), p = /0x([0-9a-f]{4})/i.exec(x.product_id || x.USBDeviceKeyProductID || ""); if (v && p) names[(v[1] + p[1]).toUpperCase()] = x._name; walk(x._items); } }; walk(JSON.parse(await sh("system_profiler", [t, "-json"]))[t]); } catch { }
  else for (const m of (await sh("lsusb", [])).matchAll(/ID ([0-9a-f]{4}):([0-9a-f]{4}) ?(.*)/gi)) names[(m[1] + m[2]).toUpperCase()] = m[3];
  for (const p of await SerialPort.list()) { if (!p.vendorId || !p.productId) continue; const k = (p.vendorId.padStart(4, "0") + p.productId.padStart(4, "0")).toUpperCase(), said = /^usb-(.+)-if\d+/.exec(p.pnpId || ""); seen.add(k); dev.push({ name: p.path, com: MAC ? p.path.replace("/dev/tty.", "/dev/cu.") : p.path, id: id(p.vendorId, p.productId, p.serialNumber || "&" + (p.locationId || p.path)), cls: "Ports", err: 0, desc: (MAC ? names[k] : said ? said[1].replace(p.serialNumber ? "_" + p.serialNumber : /$^/, "").replace(/_/g, " ") : names[k]) || "" }); }
  for (const k in names) if (!seen.has(k)) dev.push({ name: names[k], id: id(k.slice(0, 4), k.slice(4), ""), cls: "", err: 0, desc: names[k] });
  return JSON.stringify({ dev, drv: await drives() });
}
async function wifi() {
  if (WIN) return psRun(PS.wifi, 40000);
  const me = Object.values(os.networkInterfaces()).flat().find(a => a && a.family === "IPv4" && !a.internal && /^(10|192\.168|172\.(1[6-9]|2\d|3[01]))\./.test(a.address))?.address; if (!me) return '{"me":"","list":[]}';
  const b = me.replace(/\d+$/, ""); await Promise.all(Array.from({ length: 254 }, (_, i) => new Promise(r => { const s = net.connect({ host: b + (i + 1), port: 80, timeout: 900 }); const end = () => { s.destroy(); r(); }; s.on("connect", end); s.on("error", end); s.on("timeout", end); })));
  const t = MAC ? await sh("arp", ["-an"]) : (() => { try { return fs.readFileSync("/proc/net/arp", "utf8"); } catch { return ""; } })(), list = [];
  for (const l of t.split("\n")) { const ip = /(\d+\.\d+\.\d+\.\d+)/.exec(l), m = /((?:[0-9a-f]{1,2}:){5}[0-9a-f]{1,2})/i.exec(l); if (ip && m && ip[1].startsWith(b) && m[1] !== "00:00:00:00:00:00") list.push({ ip: ip[1], mac: m[1].split(":").map(x => x.padStart(2, "0")).join("") }); } return JSON.stringify({ me, list });
}
const lan = ip => /^(10|127|169\.254|192\.168|172\.(1[6-9]|2\d|3[01]))\./.test(ip) && net.isIPv4(ip);
// name -> run(params, emit, handle). emit(type, text); handle gets {write, end, kill}
const HELPERS = {
  scan: async (p, emit) => emit("out", await scan(p)), wifi: async (p, emit) => emit("out", await wifi()),
  ble: async (p, emit) => emit("out", WIN ? await psRun(PS.ble, 100000) : '{"error":"use the picker"}'),
  bleInfo: async (p, emit) => { if (!/^BluetoothLE#[\w:.#-]+$/i.test(p.id)) throw Error("Bad device"); emit("out", await psRun(PS.bleInfo.split("__ID__").join(p.id), 100000)); },
  probe: async (p, emit) => { if (!isPort(p.port)) throw Error("Bad port"); const io = serialIo(p.port), L = new ChipLink(io); io.link = L; const r = await L.run(String(p.try).split(","), t => emit("out", "#" + t + "\n")); emit("out", JSON.stringify(r) + "\n"); },
  serial: (p, emit, handle) => new Promise(async (done, no) => {
    if (!isPort(p.port) || !(+p.baud > 0)) return no(Error("Bad port")); const io = serialIo(p.port), dec = new TextDecoder(); let over = false; const stop = async () => { if (over) return; over = true; await io.close(); done(); };
    io.on = d => emit("out", dec.decode(d, { stream: true })); io.gone = () => { if (!over) { over = true; emit("err", "The board was unplugged."); done(); } }; handle({ write: t => io.sp?.isOpen && io.write(Buffer.from(t, p.raw ? "base64" : "utf8")).catch(() => { }), end: stop, kill: stop });
    try { await io.open({ baud: +p.baud, parity: "none" }); await io.signals(true, true).catch(() => { }); } catch (e) { over = true; no(e); }
  }),
  http: async (p, emit) => { if (!lan(p.ip) || !/^(boardlink|blink)$/.test(p.path)) throw Error("Only boards on your own network"); const r = await fetch(`http://${p.ip}/${p.path}`, { signal: AbortSignal.timeout(5000), redirect: "error" }); emit("out", (await r.text()).slice(0, 5000)); },
  models: async (p, emit) => emit("out", await (await fetch("http://127.0.0.1:11434/api/tags", { signal: AbortSignal.timeout(3000) })).text()),
  chat: async (p, emit, handle) => { const c = new AbortController(); handle({ write() { }, end() { }, kill: () => c.abort() }); const r = await fetch("http://127.0.0.1:11434/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: String(p.body), signal: c.signal }), dec = new TextDecoder(); for await (const b of r.body) emit("out", dec.decode(b, { stream: true })); }
};
module.exports = { HELPERS, isPort, lan, serialIo };
