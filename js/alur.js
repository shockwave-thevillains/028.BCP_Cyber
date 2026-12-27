// Bab 5: Penjelajah Alur Insiden
import { NODES, LINKS, TYPES, STATUS, SCENARIOS } from "./alur-data.js";
import { term } from "./kamus.js";

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// {{kunci}} atau {{kunci|label}} menjadi istilah yang bisa diketuk
const md = (s) => String(s).split(/(\{\{[^}]+\}\})/).map((part) => {
  const m = part.match(/^\{\{([^|}]+)(?:\|([^}]+))?\}\}$/);
  return m ? term(m[1], m[2]) : esc(part);
}).join("");
const STORE = "alur_v1";
const loadDone = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
const saveDone = (d) => { try { localStorage.setItem(STORE, JSON.stringify(d)); } catch {} };

const S = { sc: 0, p: 0, playing: false, speed: 1, view: "peta", timer: null, anim: null, done: loadDone(), quiz: {} };
const sc = () => SCENARIOS[S.sc];
let FLAT = [];
const buildFlat = () => { FLAT = sc().steps.flatMap((st, si) => st.ev.map((e, ei) => ({ ...e, si, ei }))); };
const stepIdx = () => (S.p === 0 ? -1 : FLAT[S.p - 1].si);
const lastOfStep = (k) => { let n = 0; for (let i = 0; i <= k; i++) n += sc().steps[i].ev.length; return n; };
const statusAt = (p) => {
  const st = {}; Object.entries(NODES).forEach(([k, n]) => { if (n.kind === "sistem" || k === "vendor") st[k] = "ok"; });
  for (let i = 0; i < p; i++) Object.assign(st, FLAT[i].set || {});
  return st;
};

// ---------- tata letak ----------
const W = 960, H = 570;
function layout() {
  const narrow = ($("#dia").clientWidth || 900) < 620;
  if (!narrow) return { w: W, h: H, bw: 176, bh: 44, fs: 13, short: false, pos: Object.fromEntries(Object.entries(NODES).map(([k, n]) => [k, { x: n.x, y: n.y }])) };
  const cols = { orang: 62, sistem: 200, luar: 338 }, pos = {};
  for (const kind of Object.keys(cols)) {
    const ks = Object.keys(NODES).filter((k) => NODES[k].kind === kind);
    const top = 58, bottom = 600, step = ks.length > 1 ? (bottom - top) / (ks.length - 1) : 0;
    ks.forEach((k, i) => { pos[k] = { x: cols[kind], y: ks.length > 1 ? top + i * step : (top + bottom) / 2 }; });
  }
  return { w: 400, h: 630, bw: 116, bh: 40, fs: 12, short: true, pos };
}
const curve = (a, b) => {
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  const k = Math.min(60, len * 0.18);
  return { cx: mx - (dy / len) * k, cy: my + (dx / len) * k };
};
// titik di tepi kotak simpul, supaya kepala panah tidak tertutup kotak
const edgePt = (p, toward, L) => {
  const dx = toward.x - p.x, dy = toward.y - p.y, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
  const d = Math.min(Math.abs(ux) > 1e-6 ? (L.bw / 2) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-6 ? (L.bh / 2) / Math.abs(uy) : 1e9) + 3;
  return { x: p.x + ux * d, y: p.y + uy * d };
};
const qpt = (a, c, b, t) => ({ x: (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.cx + t * t * b.x, y: (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.cy + t * t * b.y });

// ---------- render ----------
function renderLegend() {
  $("#legend").innerHTML = Object.entries(TYPES).map(([k, t]) => `<span><i style="background:var(--ty-${k})"></i>${esc(t.label)}</span>`).join("");
}

function renderList() {
  const cur = stepIdx(), total = FLAT.length;
  $("#list").innerHTML = SCENARIOS.map((s, i) => {
    const on = i === S.sc;
    const steps = on ? `<ol class="steps">${s.steps.map((st, k) => {
      const end = lastOfStep(k), cls = S.p >= end && k !== cur ? "past" : k === cur ? "cur" : "";
      return `<li data-step="${k}" class="${cls}" tabindex="0"><span class="dot">${S.p >= end && k !== cur ? "✓" : k + 1}</span><b>${esc(st.t)}</b><small>${esc(st.s)}</small></li>`;
    }).join("")}</ol>` : "";
    return `<div class="sc ${on ? "on" : ""}"><button data-sc="${i}" aria-expanded="${on}"><span class="si">${s.ic}</span><span><b>${esc(s.title)}</b><small>${esc(s.sub)}</small></span>${S.done[s.key] ? `<span class="done">✓ tuntas</span>` : ""}</button>${steps}</div>`;
  }).join("");
  $("#count").textContent = `${S.p}/${total} kejadian`;
}

function renderDetail() {
  const s = sc(), k = stepIdx();
  if (k < 0) {
    $("#detail").innerHTML = `<div class="kick">Ringkasan skenario</div><h2>${esc(s.title)}</h2><p class="sub">${esc(s.sub)}</p>
      <p>${md(s.overview)}</p>
      <div class="ph" style="margin-top:12px">Proses kritis (hasil ${term("bia", "BIA")})</div>
      <ul class="ov-proc">${s.proses.map(([n, v]) => `<li><b>${esc(n)}</b><small>${esc(v)}</small></li>`).join("")}</ul>
      <p><b>Target:</b> ${md(s.goal)}</p>
      <p class="sub">Tekan <b>Putar</b> untuk menonton, atau <b>Maju</b> untuk melangkah sendiri. Setiap kejadian muncul di linimasa beserta rujukan standarnya.</p>
      <button class="btn primary" data-act="play">▶ Mulai skenario</button>`;
    return;
  }
  const st = s.steps[k];
  const refs = [...new Set(st.ev.flatMap((e) => e.r.split(" · ")))];
  const finished = S.p >= FLAT.length;
  $("#detail").innerHTML = `<div class="kick">Langkah ${k + 1} dari ${s.steps.length}</div><h2>${esc(st.t)}</h2><p class="sub">${esc(st.s)}</p>
    <p>${md(st.ex)}</p>
    <table class="facts">${st.facts.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${md(b)}</td></tr>`).join("")}</table>
    <div class="aud"><b>🔎 Yang dicek auditor</b>${md(st.audit)}</div>
    <div class="ph" style="margin:10px 0 4px">Rujukan langkah ini</div><div class="refs">${refs.map((r) => `<span>${esc(r)}</span>`).join("")}</div>
    ${finished ? renderQuiz() : ""}`;
}

function renderQuiz() {
  const s = sc(), ans = S.quiz[s.key] || {};
  return `<div class="quiz"><div class="kick">Cek pemahaman</div>${s.quiz.map((q, qi) => {
    const picked = ans[qi];
    return `<p class="q">${qi + 1}. ${esc(q.q)}</p><div class="o">${q.o.map((o, oi) => {
      const cls = picked === undefined ? "" : oi === q.a ? "right" : oi === picked ? "wrong" : "";
      return `<button data-q="${qi}" data-o="${oi}" class="${cls}" ${picked !== undefined ? "disabled" : ""}>${esc(o)}</button>`;
    }).join("")}</div>${picked !== undefined ? `<p class="why">${picked === q.a ? "Benar. " : "Belum tepat. "}${esc(q.why)}</p>` : ""}`;
  }).join("")}
  <button class="btn" data-act="next">Skenario berikutnya →</button></div>`;
}

// perkiraan lebar teks; bila terlalu panjang, dipadatkan agar tetap di dalam kotak
const fit = (label, L) => { const avail = L.bw - 32 - 14; return label.length * L.fs * 0.56 > avail ? ` textLength="${avail}" lengthAdjust="spacingAndGlyphs"` : ""; };
function nodeSvg(k, L, st, hot, src, dimOthers) {
  const n = NODES[k], p = L.pos[k], x = p.x - L.bw / 2, y = p.y - L.bh / 2;
  const cls = ["node", n.kind, hot.has(k) ? "hot" : dimOthers ? "dim" : "", src === k ? "src" : ""].join(" ");
  const label = L.short ? n.sh : n.label;
  const dot = st[k] ? `<circle class="st-${st[k]}" cx="${x + L.bw - 8}" cy="${y + 8}" r="5"><title>${STATUS[st[k]]}</title></circle>` : "";
  return `<g class="${cls}" data-node="${k}"><rect x="${x}" y="${y}" width="${L.bw}" height="${L.bh}" rx="9"/>
    <text x="${x + 10}" y="${p.y + 5}" font-size="${L.fs + 3}">${n.ic}</text>
    <text class="lbl" x="${x + 32}" y="${p.y + 4}" font-size="${L.fs}"${fit(label, L)}>${esc(label)}</text>${dot}
    <title>${esc(n.label)}${st[k] ? " · " + STATUS[st[k]] : ""}</title></g>`;
}

function renderMap() {
  const L = layout(), st = statusAt(S.p), k = stepIdx();
  const evs = k < 0 ? [] : FLAT.slice(0, S.p).filter((e) => e.si === k);
  const hot = new Set(evs.flatMap((e) => [e.f, e.to]));
  const last = S.p ? FLAT[S.p - 1] : null;
  const heads = L.short
    ? [["ORANG", 62], ["SISTEM", 200], ["PIHAK LUAR", 338]]
    : [["ORANG", 100], ["SISTEM", 480], ["PIHAK LUAR", 860]];
  let s = `<svg viewBox="0 0 ${L.w} ${L.h + 14}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peta orang dan sistem">`;
  s += heads.map(([t, x]) => `<text class="colhead" x="${x}" y="14" text-anchor="middle">${t}</text>`).join("");
  s += `<g transform="translate(0,14)">`;
  s += LINKS.map(([a, b]) => `<line class="link" x1="${L.pos[a].x}" y1="${L.pos[a].y}" x2="${L.pos[b].x}" y2="${L.pos[b].y}"/>`).join("");
  evs.forEach((e) => {
    const a = L.pos[e.f], b = L.pos[e.to], col = `var(--ty-${e.ty})`, old = e !== last;
    if (e.f === e.to) s += `<circle class="pulse ev-line ${old ? "old" : ""}" cx="${a.x}" cy="${a.y}" r="${L.bw / 2 + 8}" style="stroke:${col}"/>`;
    else { const c = curve(a, b), cp = { x: c.cx, y: c.cy }, a2 = edgePt(a, cp, L), b2 = edgePt(b, cp, L); s += `<path class="ev-line ${old ? "old" : ""}" d="M${a2.x.toFixed(1)},${a2.y.toFixed(1)} Q${c.cx.toFixed(1)},${c.cy.toFixed(1)} ${b2.x.toFixed(1)},${b2.y.toFixed(1)}" style="stroke:${col}" marker-end="url(#ah-${e.ty})"/>`; }
  });
  s += Object.keys(NODES).map((n) => nodeSvg(n, L, st, hot, last && last.si === k ? last.f : null, k >= 0)).join("");
  s += `<circle id="tok" r="7" fill="none" opacity="0"/></g>`;
  s += `<defs>${Object.entries(TYPES).map(([t, v]) => `<marker id="ah-${t}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ty-${t})"/></marker>`).join("")}</defs></svg>`;
  $("#dia").className = "dia";
  $("#dia").innerHTML = s;
  return L;
}

function renderSeq() {
  const seen = []; FLAT.forEach((e) => { [e.f, e.to].forEach((k) => { if (!seen.includes(k)) seen.push(k); }); });
  const lw = 118, top = 58, rh = 44, w = Math.max(seen.length * lw + 20, 600), shown = FLAT.slice(0, S.p);
  const h = top + Math.max(shown.length, 1) * rh + 30, X = (k) => 10 + lw / 2 + seen.indexOf(k) * lw;
  let s = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram urutan">`;
  s += `<defs>${Object.entries(TYPES).map(([t, v]) => `<marker id="sq-${t}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--ty-${t})"/></marker>`).join("")}</defs>`;
  seen.forEach((k) => { const x = X(k); s += `<line class="lane-line" x1="${x}" y1="${top - 8}" x2="${x}" y2="${h - 10}"/><g class="lane-head"><rect x="${x - lw / 2 + 6}" y="8" width="${lw - 12}" height="34" rx="8"/><text x="${x}" y="30" text-anchor="middle">${NODES[k].ic} ${esc(NODES[k].sh)}</text></g>`; });
  shown.forEach((e, i) => {
    const y = top + i * rh + 22, a = X(e.f), b = X(e.to), col = `var(--ty-${e.ty})`, cur = i === S.p - 1;
    const info = e.i.length > 46 ? e.i.slice(0, 44) + "…" : e.i;
    s += `<g class="seq-row ${cur ? "cur" : ""}" data-row="${i}"><rect class="bg" x="0" y="${y - 22}" width="${w}" height="${rh}" fill="transparent"/>`;
    s += `<text class="t" x="4" y="${y - 8}">${esc(e.t)}</text>`;
    if (a === b) s += `<path d="M${a},${y - 6} h26 v14 h-24" fill="none" style="stroke:${col}" stroke-width="2" marker-end="url(#sq-${e.ty})"/><text x="${a + 32}" y="${y + 4}">${esc(info)}</text>`;
    else {
      const tx = Math.min(a, b) + 6;
      s += `<line x1="${a}" y1="${y + 4}" x2="${b}" y2="${y + 4}" style="stroke:${col}" stroke-width="${cur ? 2.6 : 1.8}" marker-end="url(#sq-${e.ty})"/>`;
      s += `<text x="${tx}" y="${y - 3}">${esc(info)}</text>`;
    }
    s += `<circle cx="${a}" cy="${y + 4}" r="9" style="fill:${col}"/><text class="no" x="${a}" y="${y + 7.5}" text-anchor="middle">${i + 1}</text></g>`;
  });
  if (!shown.length) s += `<text x="${w / 2}" y="${top + 26}" text-anchor="middle" style="fill:var(--muted)" font-size="13">Tekan Putar atau Maju untuk mulai.</text>`;
  s += `</svg>`;
  $("#dia").className = "dia seq";
  $("#dia").innerHTML = s;
  const cur = document.querySelector(".seq-row.cur");
  if (cur && cur.scrollIntoView) { const d = $("#dia"); const y = top + (S.p - 1) * rh; if (d.scrollTo) d.scrollTo({ top: Math.max(0, y - d.clientHeight / 2), behavior: "smooth" }); }
}

function renderCaption() {
  const e = S.p ? FLAT[S.p - 1] : null;
  $("#caption").innerHTML = e
    ? `<span class="pill" style="background:var(--ty-${e.ty})">${esc(TYPES[e.ty].label)}</span><b>${esc(e.t)}</b> · ${esc(NODES[e.f].label)}${e.f !== e.to ? " → " + esc(NODES[e.to].label) : ""}: ${esc(e.i)}`
    : `<span class="sub">Belum ada kejadian. Diagram menunjukkan semua orang, sistem, dan pihak luar yang bisa terlibat.</span>`;
}

function renderFlow(fresh) {
  const rows = FLAT.slice(0, S.p);
  const tb = $("#flow tbody");
  tb.innerHTML = rows.length ? rows.map((e, i) => {
    const col = `var(--ty-${e.ty})`;
    return `<tr data-row="${i}" class="${i === S.p - 1 ? "cur" : ""} ${fresh && i === S.p - 1 ? "fresh" : ""}">
      <td><span class="no" style="background:${col}">${i + 1}</span></td><td class="t" data-h="Waktu">${esc(e.t)}</td>
      <td data-h="Dari">${esc(NODES[e.f].label)}</td><td data-h="Ke">${esc(e.f === e.to ? "(internal)" : NODES[e.to].label)}</td>
      <td><span class="pill" style="background:${col}">${esc(TYPES[e.ty].label)}</span></td><td data-h="Apa">${esc(e.i)}</td><td class="r" data-h="Rujukan">${esc(e.r)}</td></tr>`;
  }).join("") : `<tr><td colspan="7" class="empty">Linimasa masih kosong.</td></tr>`;
  const cur = tb.querySelector("tr.cur"), wrap = document.querySelector(".tbl-wrap");
  if (cur && wrap && wrap.scrollHeight > wrap.clientHeight && wrap.scrollTo) wrap.scrollTo({ top: Math.max(0, cur.offsetTop - wrap.clientHeight + 40), behavior: "smooth" });
}

function renderButtons() {
  $("#bPlay").textContent = S.playing ? "⏸ Jeda" : S.p >= FLAT.length ? "↺ Putar ulang" : "▶ Putar";
  $("#bBack").disabled = S.p === 0;
  $("#bStep").disabled = S.p >= FLAT.length;
}

function animateToken(L) {
  if (S.anim) cancelAnimationFrame(S.anim);
  const e = S.p ? FLAT[S.p - 1] : null, tok = document.getElementById("tok");
  if (!e || !tok || !L || typeof requestAnimationFrame !== "function") return;
  const a = L.pos[e.f], b = L.pos[e.to], c = curve(a, b), dur = 900 / S.speed;
  tok.style.fill = `var(--ty-${e.ty})`; tok.setAttribute("opacity", "1");
  const t0 = performance.now();
  const tick = (now) => {
    const t = Math.min(1, (now - t0) / dur);
    if (e.f === e.to) { tok.setAttribute("cx", a.x); tok.setAttribute("cy", a.y - L.bh / 2 - 8); tok.setAttribute("r", 4 + 6 * Math.sin(t * Math.PI)); }
    else { const q = qpt(a, c, b, t); tok.setAttribute("cx", q.x); tok.setAttribute("cy", q.y); }
    if (t < 1) S.anim = requestAnimationFrame(tick); else tok.setAttribute("opacity", "0");
  };
  S.anim = requestAnimationFrame(tick);
}

function render(opts = {}) {
  renderList(); renderDetail(); renderCaption(); renderFlow(opts.fresh); renderButtons();
  if (S.view === "peta") animateToken(opts.animate ? renderMap() : (renderMap(), null));
  else renderSeq();
  if (S.p >= FLAT.length && FLAT.length && !S.done[sc().key]) { S.done[sc().key] = true; saveDone(S.done); renderList(); }
}

// ---------- kendali ----------
function goTo(p, animate) { S.p = Math.max(0, Math.min(FLAT.length, p)); render({ fresh: animate, animate }); }
function stop() { S.playing = false; clearTimeout(S.timer); renderButtons(); }
function tickPlay() {
  if (!S.playing) return;
  if (S.p >= FLAT.length) { stop(); return; }
  const prevStep = stepIdx();
  goTo(S.p + 1, true);
  const pause = stepIdx() !== prevStep ? 2600 : 1700; // jeda lebih lama saat masuk langkah baru, supaya penjelasan sempat dibaca
  S.timer = setTimeout(tickPlay, pause / S.speed);
}
function play() {
  if (S.playing) { stop(); return; }
  if (S.p >= FLAT.length) S.p = 0;
  S.playing = true; renderButtons(); tickPlay();
}
function selectScenario(i, keepHash) {
  stop(); S.sc = i; S.p = 0; buildFlat();
  if (!keepHash && history.replaceState) history.replaceState(null, "", "#" + sc().key);
  render();
}

function bind() {
  $("#bPlay").onclick = play;
  $("#bStep").onclick = () => { stop(); goTo(S.p + 1, true); };
  $("#bBack").onclick = () => { stop(); goTo(S.p - 1, true); };
  $("#bReset").onclick = () => { stop(); goTo(0); };
  $("#speed").onchange = (e) => { S.speed = Number(e.target.value) || 1; };
  document.querySelectorAll(".seg button").forEach((b) => { b.onclick = () => {
    S.view = b.dataset.view; document.querySelectorAll(".seg button").forEach((x) => x.classList.toggle("on", x === b)); render();
  }; });
  $("#list").onclick = (e) => {
    const scb = e.target.closest("[data-sc]"); if (scb) { const i = Number(scb.dataset.sc); if (i !== S.sc) selectScenario(i); return; }
    const li = e.target.closest("[data-step]"); if (li) { stop(); goTo(lastOfStep(Number(li.dataset.step)), true); }
  };
  $("#list").onkeydown = (e) => { if (e.key === "Enter" && e.target.dataset && e.target.dataset.step !== undefined) e.target.click(); };
  $("#flow").onclick = (e) => { const tr = e.target.closest("tr[data-row]"); if (tr) { stop(); goTo(Number(tr.dataset.row) + 1, true); } };
  $("#dia").onclick = (e) => { const r = e.target.closest && e.target.closest("[data-row]"); if (r) { stop(); goTo(Number(r.dataset.row) + 1, true); } };
  $("#detail").onclick = (e) => {
    const act = e.target.closest("[data-act]");
    if (act && act.dataset.act === "play") play();
    if (act && act.dataset.act === "next") selectScenario((S.sc + 1) % SCENARIOS.length);
    const ob = e.target.closest("[data-q]");
    if (ob) { const key = sc().key; S.quiz[key] = S.quiz[key] || {}; S.quiz[key][Number(ob.dataset.q)] = Number(ob.dataset.o); renderDetail(); }
  };
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (["input", "select", "textarea", "button"].includes(tag)) return;
    if (e.key === " ") { e.preventDefault(); play(); }
    else if (e.key === "ArrowRight") { stop(); goTo(S.p + 1, true); }
    else if (e.key === "ArrowLeft") { stop(); goTo(S.p - 1, true); }
  });
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (S.view === "peta") renderMap(); }, 150); });
}

const fromHash = SCENARIOS.findIndex((s) => "#" + s.key === location.hash);
renderLegend(); bind(); selectScenario(fromHash >= 0 ? fromHash : 0, true);
window.__alur = { S, FLAT: () => FLAT, goTo, selectScenario, play, stop };
