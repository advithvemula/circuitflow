// Looks things up for RoboCode when it is not sure: a short piece of a Wikipedia article, and the best answer from Stack Exchange.
// Only the few search words leave this computer.
const UA = { "User-Agent": "CircuitFlow/1.3 (https://circuitflow.onrender.com)", Accept: "application/json" };
const plain = h => String(h).replace(/<pre[\s\S]*?<\/pre>/g, " ").replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const cut = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "..." : s, words = q => [...new Set(q.toLowerCase().split(/[^a-z0-9.+#-]+/).filter(w => w.length > 2))];
const close = (q, t) => { const W = words(q), low = t.toLowerCase(); return W.length && W.filter(w => low.includes(w.replace(/(ing|ers?|es|s)$/, ""))).length >= Math.ceil(W.length * .6); };
module.exports = function make(fetch) {
  const get = async u => { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(7000) }); if (!r.ok) throw Error("The website answered " + r.status); return r.json(); };
  async function wiki(q) {
    const j = await get("https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&generator=search&gsrlimit=3&prop=extracts&exintro=1&explaintext=1&exlimit=3&gsrsearch=" + encodeURIComponent(q)); const P = (j.query?.pages || []).sort((a, b) => a.index - b.index).filter(p => p.extract?.length > 80 && !/may refer to/.test(p.extract.slice(0, 160))); const p = P.find(p => close(q, p.title)) || P.find(p => close(q, p.title + " " + p.extract.slice(0, 700)));
    return p ? [{ from: "Wikipedia", title: p.title, url: "https://en.wikipedia.org/?curid=" + p.pageid, text: cut(p.extract.replace(/\s+/g, " "), 900) }] : [];
  }
  async function stack(q) {
    const site = /raspberry|\bpi\b/i.test(q) ? "raspberrypi" : /arduino|esp|sketch|library|serial|upload|ide\b/i.test(q) ? "arduino" : "electronics", api = "https://api.stackexchange.com/2.3/";
    const j = await get(`${api}search/advanced?order=desc&sort=relevance&answers=1&pagesize=4&site=${site}&q=${encodeURIComponent(q)}`), x = (j.items || []).find(i => close(q, plain(i.title))); if (!x) return [];
    const a = (await get(`${api}questions/${x.question_id}/answers?order=desc&sort=votes&pagesize=1&filter=withbody&site=${site}`)).items?.[0]; return a ? [{ from: "Stack Exchange", title: plain(x.title), url: x.link, text: cut(plain(a.body), 900) }] : [];
  }
  return async q => { q = String(q || "").replace(/\s+/g, " ").trim().slice(0, 120); if (q.length < 3) return []; const R = await Promise.allSettled([wiki(q), stack(q)]); if (R.every(r => r.status === "rejected")) throw Error("No internet"); return R.flatMap(r => r.status === "fulfilled" ? r.value : []); };
};
