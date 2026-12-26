// Draws the talk with RoboCode and Volty: messages, live steps, buttons and cards. Used by the computer app and the phone page.
function Chat(box, act, opt = {}) {
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const el = (tag, cls = "", html = "") => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
  const span = s => esc(s).replace(/`([^`\n]+)`/g, "<code>$1</code>").replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>").replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,!?]|$)/g, "$1$2");
  // Small, safe Markdown: paragraphs, lists, bold, code
  function md(t) {
    return String(t ?? "").split(/```/).map((s, i) => {
      if (i % 2) return `<pre>${esc(s.replace(/^[\w+-]*\n/, ""))}</pre>`; const out = []; let list = ""; const end = () => { if (list) { out.push(`</${list}>`); list = ""; } };
      for (const l of s.split("\n")) { let m; if (!l.trim()) { end(); continue; } if ((m = /^\s*(?:[-*•]|(\d+)[.)])\s+(.*)$/.exec(l))) { const k = m[1] ? "ol" : "ul"; if (list !== k) { end(); out.push(m[1] && +m[1] > 1 ? `<ol start="${+m[1]}">` : `<${k}>`); list = k; } out.push(`<li>${span(m[2])}</li>`); } else { end(); out.push((m = /^#+\s*(.+)$/.exec(l)) ? `<p><b>${span(m[1].replace(/\*\*/g, ""))}</b></p>` : `<p>${span(l)}</p>`); } } end(); return out.join("");
    }).join("");
  }
  // It scrolls along while the person is at the end, and stays put when they have scrolled up. On a phone the whole page scrolls.
  let steps = null, follow = true; const sc = () => opt.page ? document.scrollingElement : box; (opt.page ? window : box).addEventListener("scroll", () => { if (opt.page && !box.isConnected) return; const e = sc(); follow = e.scrollHeight - e.scrollTop - e.clientHeight < 80; }, { passive: true });
  const down = force => { if (force) follow = true; if (follow && box.isConnected) sc().scrollTop = 1e9; }, put = e => { box.append(e); down(); return e; };
  const btn = (label, cls, f) => { const b = el("button", cls); b.type = "button"; b.textContent = label; b.onclick = f; return b; };
  const fold = (name, code) => { const d = el("details", "fold"), s = el("summary"); s.textContent = name; const p = el("pre"); p.textContent = code; d.append(s, p); return d; };
  const copy = async (b, text) => { const was = b.textContent; try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; } catch { b.textContent = "Copying is blocked here"; } setTimeout(() => { b.textContent = was; }, 1800); };
  const CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7"/></svg>', CROSS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>';

  function me(t, pics = []) { steps = null; const m = el("div", "msg me"); for (const p of pics) { const i = el("img"); i.src = p; i.alt = "Your photo"; m.append(i); } if (t) m.append(document.createTextNode(t)); put(m); down(true); return m; }
  function say(t) {
    steps = null; const m = el("div", "msg"), body = el("div", "body"), foot = el("div", "row foot"); m.append(body); if (t) body.innerHTML = md(t); else m.hidden = true; put(m);
    const show = () => { m.hidden = false; down(); }, H = {
      text(x) { m.classList.remove("wait"); body.innerHTML = md(x); show(); }, wait() { m.classList.add("wait"); body.innerHTML = '<i class="dots" role="status" aria-label="Thinking"><i></i><i></i><i></i></i>'; show(); }, remove() { m.remove(); },
      button(label, f) { if (!foot.isConnected) m.append(foot); foot.append(btn(label, "", e => act(f(), e.currentTarget))); show(); }, note(x) { m.append(el("p", "note2", span(x))); show(); }, list(h, L) { m.append(el("p", "note2", `<b>${esc(h)}:</b> ${L.map(span).join(", ")}`)); show(); },
      links(L) { const d = el("p", "note2"); d.append("From: "); L.forEach(([n, u, w], i) => { if (i) d.append(", "); if (/^https:\/\//.test(u)) { const a = el("a"); a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = `${n} (${w})`; d.append(a); } else d.append(n); }); m.append(d); show(); },
      wires(W) { for (const [n, R] of W) { const t = el("table", "wtab"); t.innerHTML = `<caption>${esc(n)}</caption>` + R.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join(""); m.append(t); } show(); },
      codeBlock(c, kind) { const d = fold("Show the code", c), b = btn("Copy the code", "", e => copy(e.currentTarget, c)); m.append(d); if (!foot.isConnected) m.append(foot); foot.append(b); if (opt.toPC) foot.append(btn("Send to my computer", "", e => act({ toPC: c }, e.currentTarget))); show(); },
      plan(P) { m.append(planCard(P)); m.hidden = false; follow = false; m.scrollIntoView({ block: "start" }); }
    }; return H;
  }
  function planCard(P) {
    const c = el("div", "plan"); c.append(el("h3", "", esc(P.title))); if (P.time) c.append(el("p", "note2", `${["", "Easy", "Some practice", "Hard"][P.lvl] || ""}${P.lvl ? ". " : ""}${esc(P.time[0].toUpperCase() + P.time.slice(1))}.`));
    const L = el("ol", "psteps"); P.steps.forEach(([t, w]) => L.append(el("li", "", `<b>${esc(t)}</b><span>${esc(w)}</span>`))); c.append(L, btn("Start step 1", "go", e => act({ project: P.id }, e.currentTarget)));
    const d = el("details", "fold"), s = el("summary"); s.textContent = `Parts to get (${P.parts.length})`; d.append(s); const t = el("table", "wtab"); t.innerHTML = P.parts.map(([n, w, q]) => `<tr><td>${esc(n)}${q > 1 ? ` <b>x ${q}</b>` : ""}${w ? `<br><span>${esc(w[0].toUpperCase() + w.slice(1))}</span>` : ""}</td></tr>`).join(""); d.append(t, btn("Copy the list", "", e => copy(e.currentTarget, P.title + "\n" + P.parts.map(([n, w, q]) => `- ${q > 1 ? q + " x " : ""}${n}`).join("\n")))); c.append(d);
    if (P.care?.length) { const k = el("div", "care"); k.innerHTML = "<b>Stay safe</b><ul>" + P.care.map(x => `<li>${esc(x)}</li>`).join("") + "</ul>"; c.append(k); } return c;
  }
  // One line of work that changes while it runs
  function step(t) {
    if (!steps?.isConnected || steps !== box.lastElementChild) steps = put(el("ul", "steps")); const li = el("li"), i = el("i", "mark"), s = el("span"); s.textContent = t; li.append(i, s); li.dataset.s = "run"; steps.append(li); down(); let pre = null;
    const set = (k, x) => { li.dataset.s = k; if (x) s.textContent = x; i.innerHTML = k === "ok" ? CHECK : k === "bad" ? CROSS : ""; pre?.remove(); pre = null; down(); };
    return { text(x) { s.textContent = x; }, done(x) { set("ok", x); }, fail(x) { set("bad", x); }, remove() { li.remove(); if (steps && !steps.children.length) { steps.remove(); steps = null; } }, code(c) { if (!pre) { pre = el("pre", "live"); li.append(pre); } pre.textContent = c.split("\n").slice(-7).join("\n"); down(); } };
  }
  function ask({ title, text = "", yes = "Yes", no = "No", code = "" }, signal) { // a question with two buttons, inside the talk
    return new Promise(res => { steps = null; const c = el("div", "msg askc"), r = el("div", "row foot"); c.append(el("p", "", `<b>${esc(title)}</b>`)); if (text) c.append(el("p", "", esc(text))); if (code) c.append(fold("Look at the code first", code)); const end = v => { r.remove(); c.append(el("p", "note2", `<b>${esc(v ? yes : no)}</b>`)); signal?.removeEventListener("abort", stop); res(v); }, stop = () => end(false); const y = btn(yes, "go", () => end(true)); r.append(y, btn(no, "", () => end(false))); c.append(r); put(c); down(true); signal?.addEventListener("abort", stop); if (!opt.quiet) y.focus({ preventScroll: true }); });
  }
  // After a stop: nothing keeps spinning
  function halt() { for (const l of box.querySelectorAll('li[data-s="run"]')) { l.dataset.s = "bad"; l.querySelector(".mark").innerHTML = CROSS; l.querySelector(".live")?.remove(); } for (const m of box.querySelectorAll(".msg.wait")) m.remove(); steps = null; }
  return { me, say, step, ask, md, put, down, halt, clear() { box.replaceChildren(); steps = null; } };
}
