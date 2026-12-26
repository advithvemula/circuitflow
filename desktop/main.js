// CircuitFlow desktop app. The page runs in a sandbox and can only ask for the actions listed here.
const { app, BrowserWindow, ipcMain, protocol, session, shell, dialog, net: enet, Menu } = require("electron");
const path = require("path"), fs = require("fs"), fsp = fs.promises, os = require("os"), { spawn } = require("child_process"), { pathToFileURL } = require("url");
const { HELPERS, lan } = require("./board.js"), brain = require("./brain.js"), makeLook = require("./online.js"), makePhone = require("./phone.js");
const WIN = process.platform === "win32", MAC = process.platform === "darwin", WWW = path.join(__dirname, "www"), REPO = "advithvemula/circuitflow";
const DOCS = () => path.join(app.getPath("documents"), "CircuitFlow"), PACK = WIN ? path.join(os.homedir(), "AppData", "Local", "Arduino15") : MAC ? path.join(os.homedir(), "Library", "Arduino15") : path.join(os.homedir(), ".arduino15");
const CLI = path.join(app.isPackaged ? process.resourcesPath : path.join(__dirname, "bin", (MAC ? "mac" : WIN ? "win" : "linux") + "-" + process.arch), "arduino-cli" + (WIN ? ".exe" : ""));

// RoboCode's brain: the engine comes with the app, the model files are downloaded once by the person
const LOCAL = () => WIN ? path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local"), "CircuitFlow") : app.getPath("userData"), DEV = n => app.isPackaged ? "" : process.env[n] || "";
const setUpBrain = () => brain.init({ dir: DEV("CF_BRAIN") || path.join(LOCAL(), "brain"), bin: DEV("CF_ENGINE") || (app.isPackaged ? path.join(process.resourcesPath, "ai") : path.join(__dirname, "bin", "ai-" + (WIN ? "win" : MAC ? "mac" : "linux") + "-" + process.arch)), fetch: (...a) => enet.fetch(...a) });
const LOOK = makeLook((...a) => enet.fetch(...a)), AI = { brainChat: brain.chat, brainGet: brain.get, brainHear: brain.hear }; let phone = null;
const phoneNote = () => path.join(app.getPath("userData"), "phone.json"), phoneOf = () => phone = phone || makePhone({ www: WWW, keyFile: path.join(app.getPath("userData"), "phone-code.json"), brain, look: LOOK, onCode: p => { if (win) { win.webContents.send("cf:phone", p); win.show(); } } });

protocol.registerSchemesAsPrivileged([{ scheme: "app", privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true, codeCache: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();
let win = null; app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });

const PAGE = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-src app://simulator; connect-src 'self'; object-src 'none'; base-uri 'none'";
function serve(req) { // app://circuitflow is the app; app://simulator is CirkitBot, kept on its own origin so it cannot reach board access
  const u = new URL(req.url), name = decodeURIComponent(u.pathname).replace(/^\//, "") || "index.html"; if (!/^[\w.-]+$/.test(name) || !fs.existsSync(path.join(WWW, name)) || (u.host === "simulator") !== (name === "simulator.html")) return new Response("Not found", { status: 404 });
  return enet.fetch(pathToFileURL(path.join(WWW, name)).href).then(r => { const h = new Headers(r.headers); if (u.host === "circuitflow") h.set("Content-Security-Policy", PAGE); h.set("Cache-Control", "no-cache"); return new Response(r.body, { status: r.status, headers: h }); });
}

/* ---------- what the page may do ---------- */
const mine = e => { if (!e.senderFrame || !e.senderFrame.url.startsWith("app://circuitflow/") || e.senderFrame.parent) throw Error("Not allowed"); };
const inside = (root, p) => { const a = path.resolve(root), b = path.resolve(p); return b === a || b.startsWith(a + path.sep); };
const own = p => { if (!inside(DOCS(), p)) throw Error("Only the CircuitFlow folder can be changed"); return path.resolve(p); }, look = p => inside(PACK, p) ? path.resolve(p) : own(p);
const entry = d => ({ name: d.name, isFile: d.isFile(), isDirectory: d.isDirectory(), isSymbolicLink: d.isSymbolicLink() });
const FS = {
  readFile: (p, enc) => fsp.readFile(own(p), enc === "base64" ? "base64" : "utf8"), writeFile: (p, d, enc) => fsp.writeFile(own(p), d, enc === "base64" ? "base64" : "utf8"),
  readdir: async p => (await fsp.readdir(look(p), { withFileTypes: true })).map(entry), exists: async p => fs.existsSync(look(p)), mkdir: async p => { await fsp.mkdir(own(p), { recursive: true }); }, rm: p => { p = own(p); if (!/\.(bin|hex)$/.test(p)) throw Error("Only an unfinished backup can be removed"); return fsp.rm(p, { force: true }); }
};
const CALLS = {
  fs: (f, ...a) => { if (!Object.hasOwn(FS, f)) throw Error("Unknown"); return FS[f](...a); },
  reveal: p => { shell.showItemInFolder(own(p)); },
  info: () => ({ platform: process.platform, arch: process.arch, version: app.getVersion(), docs: path.dirname(DOCS()), sep: path.sep, pack: PACK, exe: WIN ? ".exe" : "", cli: fs.existsSync(CLI) ? CLI : "" }),
  update: async () => { try { const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { signal: AbortSignal.timeout(6000), headers: { Accept: "application/vnd.github+json" } }), j = await r.json(), n = v => String(v).replace(/^v/, "").split(".").reduce((s, x) => s * 1000 + (+x || 0), 0); return n(j.tag_name) > n(app.getVersion()) ? j.tag_name : ""; } catch { return ""; } },
  brain: (f, k) => { if (f === "use" || f === "remove") return brain[f](String(k)); if (f === "status" || f === "stop") return brain[f](); throw Error("Unknown"); },
  look: q => LOOK(q),
  phone: async f => { if (!["state", "on", "off", "renew"].includes(f)) throw Error("Unknown"); const r = await phoneOf()[f](); if (f === "on" || f === "off") fs.writeFileSync(phoneNote(), JSON.stringify({ on: f === "on" })); return r; },
  answer: (id, v) => { ASK.get(id)?.(v); ASK.delete(id); }
};
const ASK = new Map(); let asks = 0; const askPage = (kind, data) => new Promise(r => { const id = ++asks; ASK.set(id, r); win.webContents.send("cf:ask", id, kind, data); });
ipcMain.handle("cf:call", (e, name, ...a) => { mine(e); if (!Object.hasOwn(CALLS, name)) throw Error("Unknown"); return CALLS[name](...a); });

const RUNS = new Map(); let runs = 0;
const cliOk = a => { const v = a[0] === "--config-file" ? a.slice(2) : a; return ["compile", "upload", "core", "lib", "board"].includes(v[0]); };
function runProgram({ cmd, args }, emit, handle) {
  return new Promise((done, no) => {
    args = args.map(String); const b = path.basename(cmd).replace(/\.exe$/, ""), ok = path.resolve(cmd) === path.resolve(CLI) ? cliOk(args) : ["esptool", "avrdude"].includes(b) && inside(PACK, cmd); if (!ok) return no(Error("This program is not allowed"));
    const c = spawn(cmd, args, { windowsHide: true }); for (const k of ["stdout", "stderr"]) { c[k].setEncoding("utf8"); c[k].on("data", d => emit(k === "stdout" ? "out" : "err", d)); }
    c.on("error", no); c.on("close", code => done(code ?? 1)); handle({ write() { }, end() { }, kill() { if (WIN) spawn("taskkill", ["/pid", String(c.pid), "/T", "/F"], { windowsHide: true }); else c.kill(); } });
  });
}
function sshRead({ ip, user, cmd }, emit) { // password goes straight to the board, and is never stored
  return new Promise((done, no) => {
    if (!lan(ip) || !/^[a-z_][a-z0-9_-]{0,31}$/i.test(user)) return no(Error("Only boards on your own network")); const { Client } = require("ssh2"), c = new Client(), seen = path.join(app.getPath("userData"), "known-boards.json"); let known = {}; try { known = JSON.parse(fs.readFileSync(seen, "utf8")); } catch { }
    c.on("ready", () => c.exec(cmd, (e, s) => { if (e) return no(e); s.on("data", d => emit("out", d.toString())); s.stderr.on("data", () => { }); s.on("close", () => { c.end(); done(0); }); })); c.on("error", e => no(Error(/authentication/i.test(e.message) ? "denied" : e.message)));
    c.connect({ host: ip, username: user, readyTimeout: 60000, tryKeyboard: false, hostHash: "sha256", authHandler: (left, partial, next) => { if (left === null) return next("none"); if (c.tried) return next(false); c.tried = 1; askPage("password", { user }).then(v => v ? next({ type: "password", username: user, password: v }) : next(false)); }, hostVerifier: (h, ok) => { if (known[ip] === h) return ok(true); askPage(known[ip] ? "changed" : "newkey", { code: h }).then(y => { if (y) { known[ip] = h; fs.writeFileSync(seen, JSON.stringify(known)); } ok(!!y); }); } });
  });
}
ipcMain.handle("cf:start", (e, kind, name, p) => {
  mine(e); const id = ++runs, to = e.sender, emit = (t, x) => { if (!to.isDestroyed()) to.send("cf:ev", id, t, x); }, keep = h => RUNS.set(id, h);
  const job = kind === "run" ? runProgram(p, emit, keep) : kind === "ssh" ? sshRead(p, emit) : Object.hasOwn(HELPERS, name) ? HELPERS[name](p || {}, emit, keep) : Object.hasOwn(AI, name) ? AI[name](p || {}, emit, keep) : Promise.reject(Error("Unknown"));
  Promise.resolve(job).then(c => emit("end", typeof c === "number" ? c : 0), x => { emit("err", String(x?.message || x)); emit("end", -1); }).finally(() => RUNS.delete(id)); return id;
});
ipcMain.handle("cf:to", (e, id, what, data) => { mine(e); const h = RUNS.get(id); if (h && ["write", "end", "kill"].includes(what)) h[what]?.(data); });
const stopAll = () => { for (const h of RUNS.values()) try { h.kill?.(); } catch { } RUNS.clear(); };

/* ---------- window ---------- */
function open() {
  win = new BrowserWindow({ width: 1280, height: 860, minWidth: 380, minHeight: 560, title: "CircuitFlow", backgroundColor: "#fdfbff", icon: path.join(__dirname, "icon.png"), show: false, webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false } });
  win.once("ready-to-show", () => win.show()); win.webContents.on("did-start-navigation", d => { if (d.isMainFrame && !d.isSameDocument) stopAll(); }); win.on("closed", () => { stopAll(); brain.stop(); win = null; }); win.loadURL("app://circuitflow/index.html");
  win.webContents.on("select-bluetooth-device", (e, list, cb) => { e.preventDefault(); win.webContents.send("cf:ble", list.map(d => ({ id: d.deviceId, name: d.deviceName }))); if (!open.ble) { open.ble = true; askPage("ble").then(v => { open.ble = false; open.cb(v || ""); }); } open.cb = cb; });
}
app.on("web-contents-created", (_, c) => {
  c.setWindowOpenHandler(({ url }) => { if (/^https:\/\//.test(url)) shell.openExternal(url); return { action: "deny" }; });
  c.on("will-navigate", (e, url) => { if (!url.startsWith("app://circuitflow/")) { e.preventDefault(); if (/^https:\/\//.test(url)) shell.openExternal(url); } }); c.on("will-attach-webview", e => e.preventDefault());
});
app.whenReady().then(() => {
  protocol.handle("app", serve); Menu.setApplicationMenu(MAC ? Menu.buildFromTemplate([{ role: "appMenu" }, { role: "editMenu" }, { role: "windowMenu" }]) : null);
  const okd = new Set(), plain = ["fullscreen", "clipboard-sanitized-write", "pointerLock"], from = (wc, d) => (d?.requestingUrl || d?.securityOrigin || "") + "";
  session.defaultSession.setPermissionCheckHandler((wc, p, origin, d) => plain.includes(p) || p === "media" && (origin.startsWith("app://circuitflow") ? d?.mediaType === "audio" : okd.has(p) && origin.startsWith("app://simulator")));
  session.defaultSession.setPermissionRequestHandler(async (wc, p, cb, d) => { if (plain.includes(p)) return cb(true); if (p === "media" && from(wc, d).startsWith("app://circuitflow")) return cb((d.mediaTypes || []).length > 0 && d.mediaTypes.every(t => t === "audio")); /* the microphone button beside the chat */ if (p !== "media" || !from(wc, d).startsWith("app://simulator")) return cb(false); if (okd.has(p)) return cb(true); const r = await dialog.showMessageBox(win, { type: "question", message: "Let CirkitBot use the camera or microphone?", detail: "The simulator uses it only for its camera and voice projects.", buttons: ["Allow", "Not now"], defaultId: 1, cancelId: 1 }); if (r.response === 0) okd.add(p); cb(r.response === 0); });
  setUpBrain(); try { if (JSON.parse(fs.readFileSync(phoneNote(), "utf8")).on) phoneOf().on().catch(() => { }); } catch { }
  open(); app.on("activate", () => { if (!BrowserWindow.getAllWindows().length) open(); });
});
app.on("will-quit", () => { stopAll(); brain.stop(); phone?.off(); });
app.on("window-all-closed", () => { if (!MAC) app.quit(); });
