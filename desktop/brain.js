// RoboCode's brain: an open language model that runs on this computer. It is downloaded once, started when needed, and closed when nobody uses it.
// Everything talks to 127.0.0.1 only. Nothing a person types leaves the computer from here.
const path = require("path"), fs = require("fs"), fsp = fs.promises, os = require("os"), net = require("net"), http = require("http"), crypto = require("crypto"), { spawn } = require("child_process");
const WIN = process.platform === "win32", EXE = WIN ? ".exe" : "", HF = "https://huggingface.co/";
// Exact files, checked by size and SHA-256 after the download
const GEMMA = HF + "ggml-org/gemma-4-E2B-it-GGUF/resolve/2a8538c2e2d4687953a86c422c7c623cfd022880/", QWEN = HF + "unsloth/Qwen3.5-2B-GGUF/resolve/f6d5376be1edb4d416d56da11e5397a961aca8ae/";
const FILES = {
  mind: { file: "gemma-4-e2b-q4.gguf", url: GEMMA + "gemma-4-E2B-it-Q4_0.gguf", size: 2841481184, sha: "8e30dff3ac4c8434c49a7036fa15564bdbb6044e42bf04550bf1a096ad7e6a52" },
  boost: { file: "gemma-4-e2b-boost.gguf", url: GEMMA + "mtp-gemma-4-E2B-it-Q8_0.gguf", size: 97817696, sha: "c4fba8d43b40c9fab8c3db15ca6ef00fd28192208753f1f038269c176437068a" }, // guesses the next words, so writing is faster
  senses: { file: "gemma-4-e2b-senses.gguf", url: GEMMA + "mmproj-gemma-4-E2B-it-Q8_0.gguf", size: 557368096, sha: "042cc2561806cd3b5cb5efb25cab76911e3100c43cc09d854904f921924b1429" }, // photos and speech
  lite: { file: "qwen3.5-2b-q4.gguf", url: QWEN + "Qwen3.5-2B-Q4_K_M.gguf", size: 1280835840, sha: "aaf42c8b7c3cab2bf3d69c355048d4a0ee9973d48f16c731c0520ee914699223" }
};
// What a person can choose: the files of each part, and which brain it belongs to
const SETS = { smart: { name: "Gemma 4", files: ["mind", "boost"] }, small: { name: "Qwen 3.5", files: ["lite"] }, senses: { files: ["senses"] } };
const LICENSE = { smart: "Apache 2.0", small: "Apache 2.0" };
let O = { dir: "", bin: "", fetch: (...a) => fetch(...a) }, srv = null, starting = null, idle = null, gpu = undefined, getting = null, busy = 0, chosen = null;
const init = o => { O = { ...O, ...o }; }, at = k => path.join(O.dir, FILES[k].file), sizeOf = f => { try { return fs.statSync(f).size; } catch { return 0; } }, haveFile = k => sizeOf(at(k)) === FILES[k].size, have = k => SETS[k].files.every(haveFile);
const tool = n => path.join(O.bin, n + EXE), canRun = () => fs.existsSync(tool("llama-server")), noteFile = () => path.join(O.dir, "choice.json");
const choice = () => { if (chosen === null) try { chosen = JSON.parse(fs.readFileSync(noteFile(), "utf8")).brain; } catch { chosen = ""; } return chosen; };
const brain = () => SETS[choice()] && choice() !== "senses" && have(choice()) ? choice() : have("smart") ? "smart" : have("small") ? "small" : "";
async function use(k) { if (k !== "smart" && k !== "small") throw Error("Unknown"); chosen = k; await fsp.mkdir(O.dir, { recursive: true }); await fsp.writeFile(noteFile(), JSON.stringify({ brain: k })); if (srv && srv.brain !== brain()) await stop(); }
const doneOf = k => SETS[k].files.reduce((n, f) => n + (haveFile(f) ? FILES[f].size : Math.min(FILES[f].size, sizeOf(at(f) + ".part"))), 0), sizeOfSet = k => SETS[k].files.reduce((n, f) => n + FILES[f].size, 0);
async function status() { let free = 0; try { await fsp.mkdir(O.dir, { recursive: true }); const s = await fsp.statfs(O.dir); free = s.bavail * s.bsize; } catch { } const b = brain(); return { can: canRun(), brain: b, name: SETS[b]?.name || "", parts: Object.fromEntries(Object.keys(SETS).map(k => [k, { have: have(k), done: doneOf(k), size: sizeOfSet(k), name: SETS[k].name || "", license: LICENSE[k] || "" }])), senses: b === "smart" && have("senses"), getting: getting?.kind || "", last: getting?.last || null, running: !!srv?.ok, gpu: srv?.gpu || "", ram: os.totalmem(), freeRam: os.freemem(), free }; }

/* ---------- the one-time download ---------- */
async function get({ kind }, emit, handle) {
  const S = SETS[kind]; if (!S) throw Error("Unknown"); if (have(kind)) return 0; if (getting) throw Error("A download is already running."); const ctl = new AbortController(); getting = { kind }; handle({ kill() { ctl.abort(); } }); const all = sizeOfSet(kind);
  try {
    await fsp.mkdir(O.dir, { recursive: true }); const left = all - doneOf(kind), s = await fsp.statfs(O.dir), room = s.bavail * s.bsize; if (room < left + 5e8) throw Error(`This computer needs ${((left + 5e8) / 1e9).toFixed(1)} GB of free space, and has ${(room / 1e9).toFixed(1)} GB.`);
    let before = 0; for (const f of S.files) { if (!haveFile(f)) { const b = before, tell = (n, x = {}) => emit("p", getting.last = { kind, done: b + n, size: all, ...x }); if (await one(f, tell, ctl)) return 1; } before += FILES[f].size; }
    emit("p", getting.last = { kind, done: all, size: all, ok: 1 }); if (kind === "senses" || !choice()) { if (srv) await stop(); } return 0;
  } finally { getting = null; }
}
// One file: goes on where it stopped, waits when the internet drops, and is checked at the end. Returns 1 when stopped by the person.
async function one(k, tell, ctl) {
  const F = FILES[k], part = at(k) + ".part"; let done = sizeOf(part), tries = 0; if (done > F.size) { await fsp.rm(part); done = 0; } tell(done);
  while (done < F.size) {
    let out = null; try {
      const r = await O.fetch(F.url, { headers: done ? { Range: `bytes=${done}-` } : {}, signal: ctl.signal }); if (done && r.status === 200) { done = 0; await fsp.rm(part, { force: true }); } else if (r.status !== 200 && r.status !== 206) throw Error("The download server answered " + r.status + ".");
      out = fs.createWriteStream(part, { flags: done ? "a" : "w" }); const rd = r.body.getReader(); let seen = Date.now(), was = done;
      for (; ;) { const { done: end, value } = await rd.read(); if (end) break; if (!out.write(value)) await new Promise((y, n) => { out.once("drain", y); out.once("error", n); }); done += value.length; tries = 0; const t = Date.now(); if (t - seen > 500) { tell(done, { speed: (done - was) / (t - seen) * 1000 }); seen = t; was = done; } }
      await new Promise((y, n) => out.end(e => e ? n(e) : y()));
    } catch (e) { out?.destroy(); if (ctl.signal.aborted) return 1; await new Promise(y => setTimeout(y, 200)); done = sizeOf(part); if (/ENOSPC/.test(e.code + e.message)) throw Error("The disk is full."); if (++tries > 6) throw Error("The internet connection keeps dropping. Press Download again and it goes on from here."); tell(done, { wait: 1 }); await new Promise(y => setTimeout(y, 1500 * tries)); if (ctl.signal.aborted) return 1; }
  }
  tell(done, { check: 1 }); const h = crypto.createHash("sha256"); for await (const c of fs.createReadStream(part, { highWaterMark: 1 << 20 })) { h.update(c); if (ctl.signal.aborted) return 1; } if (h.digest("hex") !== F.sha) { await fsp.rm(part, { force: true }); throw Error("The file arrived damaged, so I removed it. Please download it again."); }
  await fsp.rename(part, at(k)); return 0;
}
async function remove(kind) { if (!SETS[kind]) throw Error("Unknown"); if (getting?.kind === kind) throw Error("It is still downloading. Stop the download first."); await stop(); for (const f of SETS[kind].files) { await fsp.rm(at(f), { force: true }); await fsp.rm(at(f) + ".part", { force: true }); } }

/* ---------- the engine ---------- */
const run = (f, a, ms = 20000) => new Promise(y => { let t = ""; const c = spawn(f, a, { cwd: O.bin, windowsHide: true, env: ENV() }); const k = setTimeout(() => c.kill(), ms); c.stdout.on("data", d => t += d); c.stderr.on("data", d => t += d); c.on("error", () => { clearTimeout(k); y(""); }); c.on("close", () => { clearTimeout(k); y(t); }); });
const ENV = (x = {}) => ({ ...process.env, ...(WIN ? {} : { LD_LIBRARY_PATH: O.bin }), ...x });
// Only a real graphics card helps. The small ones built into the processor are slower than the processor itself.
async function card() { if (gpu !== undefined) return gpu; const note = path.join(O.dir, "gpu.json"); try { const j = JSON.parse(await fsp.readFile(note, "utf8")); if (j.bin === sizeOf(tool("llama-server"))) return gpu = j.gpu; } catch { } const t = await run(tool("llama-server"), ["--list-devices"]); const m = [...t.matchAll(/^\s*(Vulkan\d+|CUDA\d+|Metal\d*|MTL\d*): (.+?) \((\d+) MiB/gm)].find(x => /NVIDIA|GeForce|RTX|GTX|Quadro|Radeon (RX|Pro)|\bArc\b|Apple/i.test(x[2]) && +x[3] > 2500); gpu = m ? { id: m[1], name: m[2] } : null; try { await fsp.writeFile(note, JSON.stringify({ bin: sizeOf(tool("llama-server")), gpu })); } catch { } return gpu; }
const freePort = () => new Promise((y, n) => { const s = net.createServer(); s.on("error", n); s.listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => y(p)); }); });
const threads = () => String(Math.max(2, Math.min(8, Math.floor(os.cpus().length / 2))));
// senses: photos and speech need one more file in memory, so it is loaded only when somebody uses them
async function start({ senses = false } = {}) {
  clearTimeout(idle); if (starting) await starting.catch(() => { }); const b = brain(); if (srv?.ok && srv.brain === b && (srv.senses || !senses)) return srv; if (starting) return starting;
  return starting = (async () => {
    if (!canRun()) throw Error("The AI engine is missing. Please install CircuitFlow again."); if (!b) throw Error("RoboCode's brain is not downloaded yet."); if (senses && !(b === "smart" && have("senses"))) throw Error("Eyes and ears are not downloaded yet."); await stop();
    let g = await card(); for (let go = 0; go < 2; go++) {
      const port = await freePort(), key = crypto.randomBytes(24).toString("hex");
      // Three seats: sorting messages, talking, and writing code. Each keeps what it has read, so nothing is read twice.
      const a = ["-m", at(b === "smart" ? "mind" : "lite"), ...(b === "smart" ? ["--lazy-mode", "on", "-md", at("boost"), "--spec-type", "ngram-simple,draft-mtp", "--spec-draft-n-max", "3", "--spec-draft-ngl", g ? "99" : "0"] : ["--spec-type", "ngram-simple"]), ...(senses ? ["--mmproj", at("senses"), "--image-max-tokens", "280"] : []), "--host", "127.0.0.1", "--port", String(port), "-c", "10240", "-np", "3", "-kvu", "-t", threads(), "--no-ui", "--cache-ram", "0", "-cms", "32", ...(g ? ["--device", g.id, "-ngl", "99"] : ["--device", "none"])];
      const c = spawn(tool("llama-server"), a, { cwd: O.bin, windowsHide: true, env: ENV({ LLAMA_API_KEY: key }), stdio: ["ignore", "pipe", "pipe"] }); let tail = "", gone = false; const me = { c, port, key, brain: b, senses, ok: false, gpu: g?.name || "" }; const keep = d => { tail = (tail + d).slice(-4000); me.tail = tail; }; c.stdout.on("data", keep); c.stderr.on("data", keep); c.on("error", e => { gone = true; tail += e.message; }); c.on("exit", () => { gone = true; me.ok = false; if (srv === me) srv = null; });
      try { os.setPriority(c.pid, os.constants.priority.PRIORITY_BELOW_NORMAL); } catch { }
      for (let i = 0; i < 900 && !gone; i++) { await new Promise(y => setTimeout(y, 200)); if (await ping(port)) { me.ok = true; srv = me; return me; } }
      c.kill(); if (g) { g = gpu = null; continue; } throw Error(/bad_alloc|failed to allocate|out of memory|Cannot allocate|not enough/i.test(tail) ? "There is not enough free memory. Close some other programs and try again." : "The AI engine did not start. " + (tail.trim().split("\n").filter(l => /error|fail/i.test(l)).pop() || "").slice(0, 200));
    }
  })().finally(() => { starting = null; });
}
const ping = port => new Promise(y => { const r = http.get({ host: "127.0.0.1", port, path: "/health", timeout: 1500 }, s => { s.resume(); y(s.statusCode === 200); }); r.on("error", () => y(false)); r.on("timeout", () => { r.destroy(); y(false); }); });
async function stop() { clearTimeout(idle); const s = srv; srv = null; if (s && s.c.exitCode === null) { const end = new Promise(y => s.c.once("exit", y)); s.c.kill(); await Promise.race([end, new Promise(y => setTimeout(y, 3000))]); } }
const rest = () => { clearTimeout(idle); if (!busy) idle = setTimeout(() => { if (!busy) stop(); }, 10 * 60000); idle?.unref?.(); };

const SEAT = { sort: 0, talk: 1, code: 2 };
async function chat(p, emit, handle) {
  let req = null, dead = false; handle({ kill() { dead = true; req?.destroy(); } }); busy++;
  try {
    const senses = p.messages.some(m => Array.isArray(m.content)), s = await start({ senses }); if (dead) return 1; const small = s.brain === "small";
    const body = JSON.stringify({ messages: p.messages, max_tokens: Math.min(2600, p.n || 400), temperature: p.temp ?? .3, top_p: .95, min_p: .02, ...(small && p.slot !== "code" ? { repeat_penalty: 1.05, repeat_last_n: 128 } : {}), stream: true, cache_prompt: true, id_slot: SEAT[p.slot] ?? 1, chat_template_kwargs: { enable_thinking: false }, ...(p.grammar ? { grammar: p.grammar } : {}), ...(p.schema ? { response_format: { type: "json_schema", json_schema: { name: "answer", strict: true, schema: p.schema } } } : {}) });
    await new Promise((y, n) => {
      req = http.request({ host: "127.0.0.1", port: s.port, path: "/v1/chat/completions", method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + s.key, "Content-Length": Buffer.byteLength(body) } }, r => {
        r.setEncoding("utf8"); let buf = "", bad = "";
        r.on("data", d => { if (r.statusCode !== 200) { bad += d; return; } buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!l.startsWith("data: ") || l === "data: [DONE]") continue; try { const j = JSON.parse(l.slice(6)); if (j.error) { bad = l; continue; } const t = j.choices?.[0]?.delta?.content; if (t) emit("out", t); if (j.timings) emit("t", { n: j.timings.predicted_n, speed: j.timings.predicted_per_second, read: j.timings.prompt_n, kept: j.timings.cache_n, readSpeed: j.timings.prompt_per_second }); } catch { } } });
        r.on("end", () => bad ? n(Error(/exceed|context/i.test(bad) ? "That was too long for me. Try a shorter message or a shorter program." : "The AI could not answer that. " + bad.slice(0, 160))) : y()); r.on("error", n);
      }); req.on("error", e => n(dead ? e : srv?.ok ? e : Error("The AI stopped by itself. Your computer may be low on memory. Close some programs and ask again."))); req.end(body);
    }); return 0;
  } catch (e) { if (dead) return 1; throw e; } finally { busy--; rest(); }
}

/* ---------- ears: speech to text ---------- */
const TONGUE = { en: "English", hinglish: "Hindi mixed with English", hi: "Hindi", te: "Telugu", ta: "Tamil", kn: "Kannada", ml: "Malayalam", mr: "Marathi", bn: "Bengali", gu: "Gujarati", pa: "Punjabi", ur: "Urdu", es: "Spanish", fr: "French", de: "German", pt: "Portuguese", ar: "Arabic", id: "Indonesian" };
async function hear(p, emit, handle) {
  const wav = String(p.wav || ""); if (wav.length < 3000 || wav.length > 3e6 || !wav.startsWith("UklGR")) throw Error("I heard nothing. Check the microphone.");
  const say = p.lang === "hinglish" ? "Write exactly what the person says. They speak Hindi mixed with English. Write everything in English letters, the way people type Hindi in a chat." : `Transcribe the following speech segment in ${TONGUE[p.lang] || "its original language"}.`;
  return chat({ messages: [{ role: "user", content: [{ type: "input_audio", input_audio: { data: wav, format: "wav" } }, { type: "text", text: say + " It is about electronics: Arduino, ESP32, LED, sensor, servo, code. Only output the transcription, with no newlines. Write numbers as digits." }] }], n: 200, temp: 0 }, emit, handle);
}
module.exports = { init, status, use, get, remove, start, stop, chat, hear, FILES, SETS };
