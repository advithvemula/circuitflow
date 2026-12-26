const { contextBridge, ipcRenderer: ipc } = require("electron"); const EV = new Map(), early = [];
ipc.on("cf:ev", (_, id, t, x) => { const f = EV.get(id); if (!f) return early.push([id, t, x]); f(t, x); if (t === "end") EV.delete(id); });
contextBridge.exposeInMainWorld("cf", {
  call: (n, ...a) => ipc.invoke("cf:call", n, ...a),
  start: async (kind, name, p, f) => { const id = await ipc.invoke("cf:start", kind, name, p); EV.set(id, f); for (let i = 0; i < early.length;) if (early[i][0] === id) { const [, t, x] = early.splice(i, 1)[0]; f(t, x); if (t === "end") EV.delete(id); } else i++; return id; },
  to: (id, what, data) => ipc.invoke("cf:to", id, what, data),
  onAsk: f => ipc.on("cf:ask", (_, id, kind, d) => f(id, kind, d)), onPhone: f => ipc.on("cf:phone", (_, p) => f(p)), onBle: f => ipc.on("cf:ble", (_, l) => f(l))
});
