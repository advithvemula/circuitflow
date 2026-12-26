// Copies the shared pages from ../public and downloads the Arduino build tool for each target. Every download is checked against Arduino's published checksums.
const fs = require("fs"), path = require("path"), crypto = require("crypto"), { execFileSync } = require("child_process");
const VER = "1.1.1", SITE = path.join(__dirname, "..", "public"), WWW = path.join(__dirname, "www"), BIN = path.join(__dirname, "bin");
const PAGES = ["index.html", "app.js", "boards.js", "kit.js", "forms.js", "look.js", "gfx.js", "boards-3d.webp", "scenes-3d.webp", "know.js", "flownet.js", "flow.js", "builds.js", "robo.js", "chat.js", "mobile.html", "mobile.js", "link.js", "reader.js", "qrcode.js", "all.json", "simulator.html", "bench.webp", "ad-robot.jpg", "ad-circuit.jpg", "ad-arm.jpg", "icon-192.png"];
const TOOLS = { win32: [["win-x64", "Windows_64bit.zip"]], darwin: [["mac-arm64", "macOS_ARM64.tar.gz"], ["mac-x64", "macOS_64bit.tar.gz"]], linux: [["linux-x64", "Linux_64bit.tar.gz"], ["linux-arm64", "Linux_ARM64.tar.gz"]] }[process.platform];
(async () => {
  fs.rmSync(WWW, { recursive: true, force: true }); fs.mkdirSync(WWW, { recursive: true }); for (const f of PAGES) fs.copyFileSync(path.join(SITE, f), path.join(WWW, f));
  const base = `https://github.com/arduino/arduino-cli/releases/download/v${VER}/`, get = async f => { const r = await fetch(base + f); if (!r.ok) throw Error(f + ": " + r.status); return Buffer.from(await r.arrayBuffer()); }; const sums = (await get(`${VER}-checksums.txt`)).toString();
  for (const [dir, end] of TOOLS) {
    const f = `arduino-cli_${VER}_${end}`, out = path.join(BIN, dir), exe = path.join(out, "arduino-cli" + (process.platform === "win32" ? ".exe" : "")); if (fs.existsSync(exe)) continue; const buf = await get(f), sum = crypto.createHash("sha256").update(buf).digest("hex");
    if (!sums.split("\n").some(l => l.startsWith(sum) && l.trim().endsWith(f))) throw Error("Checksum does not match for " + f); fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(path.join(out, f), buf); execFileSync(process.platform === "win32" ? path.join(process.env.SystemRoot, "System32", "tar.exe") : "tar", ["-xf", f], { cwd: out }); fs.rmSync(path.join(out, f)); for (const x of fs.readdirSync(out)) if (!x.startsWith("arduino-cli")) fs.rmSync(path.join(out, x)); console.log("Ready:", dir);
  }
  if (process.platform === "win32") await require("./engine.js")(path.join(BIN, "ai-win-x64"));
})().catch(e => { console.error(e); process.exit(1); });
