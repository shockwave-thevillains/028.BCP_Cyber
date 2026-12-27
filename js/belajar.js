import { initKamus } from "./kamus.js";
import { GLOSARIUM } from "./glosarium.js";
import { LEVELS, FINDING_CASES, EXTRA_CARDS, STD_NODES, STD_LINKS } from "./belajar-data.js";

const KEY = "bcpjalur_v1";
let st = {};
try { st = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { st = {}; }
st = { passed: {}, best: {}, cards: {}, session: 0, cases: {}, ...st };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const app = $("app");

const CARDS = [
  ...GLOSARIUM.map((g) => ({ id: "g_" + g.k, f: g.t, b: g.d })),
  ...EXTRA_CARDS.map((c, i) => ({ id: "x_" + i, f: c.f, b: c.b })),
];

/* ---------- header progress ---------- */
function header() {
  const n = LEVELS.filter((l) => st.passed[l.id]).length;
  const mastered = CARDS.filter((c) => (st.cards[c.id] || 1) >= 4).length;
  $("prog").innerHTML = `<div class="pbar"><div style="width:${(n / LEVELS.length) * 100}%"></div></div>
    <span>${n}/${LEVELS.length} level · ${mastered} kartu dikuasai</span>
    <span class="badges">${LEVELS.map((l) => `<i class="${st.passed[l.id] ? "on" : ""}" title="${esc(l.title)}">${l.badge}</i>`).join("")}${Object.keys(st.cases).length === FINDING_CASES.length ? '<i class="on" title="Penulis temuan">🏅</i>' : ""}</span>`;
}
function tabs(active) {
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.v === active));
}
const unlocked = (i) => i === 0 || st.passed[LEVELS[i - 1].id];

/* ---------- jalur ---------- */
function home() {
  tabs("jalur"); header();
  app.innerHTML = `<section class="intro"><h2>Mulai dari nol</h2>
    <p>Jalur ini dirancang bertahap: <b>pahami</b> konsep dengan analogi, <b>lihat contoh</b> yang dikerjakan langkah demi langkah, lalu <b>uji diri</b> dengan kuis singkat. Level berikutnya terbuka setelah kuis level sebelumnya lulus (nilai ≥ 75%).</p>
    <p class="muted">Ketuk kata bergaris titik-titik untuk melihat artinya. Kamus lengkap ada di tombol 📖.</p></section>
    <ol class="levels">${LEVELS.map((l, i) => {
      const open = unlocked(i), done = st.passed[l.id];
      return `<li class="${done ? "done" : ""} ${open ? "" : "lock"}" data-i="${i}"><span class="lb">${l.badge}</span>
        <div><b>Level ${i} · ${esc(l.title)}</b><small>${esc(l.goal)}</small></div>
        <em>${done ? "✓ lulus" : open ? "mulai →" : "🔒"}</em></li>`;
    }).join("")}</ol>
    <section class="next"><h3>Setelah level 5</h3><p>Praktikkan di <a href="index.html">BCP Quest</a> (kuis, simulasi, mode auditor) dan <a href="simulasi-3d.html">Maket 3D</a> (Mode Misi dan checklist backup & restore).</p></section>`;
  app.querySelectorAll(".levels li").forEach((li) => { li.onclick = () => { const i = +li.dataset.i; if (unlocked(i)) level(i); }; });
}

function level(i, part = "explain") {
  const L = LEVELS[i];
  const parts = [["explain", "1 · Pahami"], ...(L.example ? [["example", "2 · Contoh"]] : []), ...(L.practice ? [["practice", "2 · Latihan"]] : []), ...(L.quiz.length ? [["quiz", "3 · Uji diri"]] : [])];
  app.innerHTML = `<button class="back" id="back">← Semua level</button>
    <h2>${L.badge} Level ${i} · ${esc(L.title)}</h2><p class="muted">Tujuan: ${esc(L.goal)}</p>
    <nav class="steps">${parts.map(([k, n]) => `<button data-p="${k}" class="${k === part ? "on" : ""}">${n}</button>`).join("")}</nav>
    <section id="body" class="card"></section>`;
  $("back").onclick = home;
  app.querySelectorAll(".steps button").forEach((b) => (b.onclick = () => level(i, b.dataset.p)));
  const body = $("body");
  const nextBtn = (p, label) => `<div class="row"><button class="primary" id="nx">${label}</button></div>`;
  const idx = parts.findIndex((p) => p[0] === part), nxt = parts[idx + 1];

  if (part === "explain") {
    body.innerHTML = L.explain + (L.calc ? calcHtml() : "") + (nxt ? nextBtn(nxt[0], "Lanjut: " + nxt[1].slice(4) + " →") : "");
    if (L.calc) calcBind();
    if (body.querySelector("#stdMap")) drawMap(body.querySelector("#stdMap"));
  } else if (part === "example") {
    const ex = L.example;
    body.innerHTML = `<h3>${esc(ex.title)}</h3><p class="muted">Baca tiap langkah. Sebelum membuka alasannya, coba jawab sendiri: <b>kenapa langkah ini perlu?</b></p>
      <ol class="we">${ex.steps.map((s, k) => `<li><p>${esc(s.s)}</p><button class="mini" data-k="${k}">Kenapa?</button><p class="why hidden" id="why${k}">${esc(s.why)}</p></li>`).join("")}</ol>` + (nxt ? nextBtn(nxt[0], "Lanjut: " + nxt[1].slice(4) + " →") : "");
    body.querySelectorAll(".we .mini").forEach((b) => (b.onclick = () => { $("why" + b.dataset.k).classList.remove("hidden"); b.remove(); }));
  } else if (part === "practice") {
    practice(body, i);
    return;
  } else if (part === "quiz") {
    quiz(body, i);
    return;
  }
  if (nxt) $("nx").onclick = () => level(i, nxt[0]);
}

/* ---------- kalkulator RPO ---------- */
function calcHtml() {
  return `<div class="calc"><h4>Coba hitung: data yang hilang</h4>
    <label>Jeda backup: <b id="cX"></b><input type="range" id="rX" min="1" max="24" value="6"></label>
    <label>Serangan terjadi … setelah backup terakhir: <b id="cY"></b><input type="range" id="rY" min="0" max="24" value="5"></label>
    <label>RPO hasil BIA: <b id="cR"></b><input type="range" id="rR" min="1" max="24" value="1"></label>
    <div class="timeline" id="tl"></div><p id="cOut"></p></div>`;
}
function calcBind() {
  const f = () => {
    const X = +$("rX").value; let Y = +$("rY").value; const R = +$("rR").value;
    $("rY").max = X; if (Y > X) { Y = X; $("rY").value = X; }
    $("cX").textContent = X + " jam"; $("cY").textContent = Y + " jam"; $("cR").textContent = R + " jam";
    $("tl").innerHTML = `<div class="tlbar"><span class="bk" style="left:0">backup</span><span class="lost" style="left:0;width:${(Y / 24) * 100}%"></span><span class="hit" style="left:${(Y / 24) * 100}%">serangan</span><span class="rpo" style="left:0;width:${(R / 24) * 100}%"></span></div>`;
    $("cOut").innerHTML = `Data yang hilang = <b>${Y} jam</b> (paling buruk ${X} jam, tepat sebelum backup berikutnya). ${X <= R ? "✓ Jeda backup ≤ RPO, jadi selalu aman." : "✗ Jeda backup lebih panjang dari RPO, jadi RPO bisa terlewati."}`;
  };
  ["rX", "rY", "rR"].forEach((k) => ($(k).oninput = f)); f();
}

/* ---------- peta standar ---------- */
function drawMap(el) {
  const W = 740, H = 410, C = { w: "var(--green)", b: "var(--ok)", n: "var(--navy)", r: "var(--bad)" };
  const N = Object.fromEntries(STD_NODES.map((n) => [n.id, n]));
  const cx = (n) => n.x + n.w / 2, cy = (n) => n.y + 24;
  el.innerHTML = `<div class="mapwrap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Peta hubungan standar">
    ${STD_LINKS.map(([a, b]) => `<line x1="${cx(N[a])}" y1="${cy(N[a])}" x2="${cx(N[b])}" y2="${cy(N[b])}" style="stroke:var(--x-e6dfcd,#b9ae93)" stroke-width="2"/>`).join("")}
    ${STD_NODES.map((n) => `<g class="node" data-id="${n.id}" tabindex="0"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="48" rx="9" style="fill:var(--x-fff,#fff);stroke:${C[n.c]}" stroke-width="2"/>
      <text x="${cx(n)}" y="${n.y + 21}" text-anchor="middle" font-size="13" font-weight="700" style="fill:var(--ink)">${esc(n.label)}</text>
      <text x="${cx(n)}" y="${n.y + 38}" text-anchor="middle" font-size="11" style="fill:${C[n.c]}">${esc(n.sub)}</text></g>`).join("")}
  </svg></div><p class="legend2"><i style="background:var(--green)"></i>persyaratan wajib <i style="background:var(--ok)"></i>pedoman ISO/BCI <i style="background:var(--navy)"></i>NIST (pedoman) <i style="background:var(--bad)"></i>regulasi</p>
  <p id="mapInfo" class="mapinfo">Ketuk kotak untuk melihat penjelasannya.</p>`;
  el.querySelectorAll(".node").forEach((g) => (g.onclick = () => { const n = N[g.dataset.id]; $("mapInfo").innerHTML = `<b>${esc(n.label)}</b>: ${esc(n.d)}`; }));
}

/* ---------- kuis ---------- */
function quiz(body, i) {
  const L = LEVELS[i]; let k = 0, right = 0;
  const show = () => {
    if (k >= L.quiz.length) {
      const pct = Math.round((right / L.quiz.length) * 100), pass = pct >= 75;
      st.best[L.id] = Math.max(st.best[L.id] || 0, pct);
      if (pass) st.passed[L.id] = true; save(); header();
      body.innerHTML = `<h3>${pass ? L.badge + " Lulus!" : "Belum lulus"}</h3><p>Nilai ${pct}% (${right}/${L.quiz.length}).</p>
        <p class="muted">${pass ? "Lencana level ini sudah tersimpan di browser ini." : "Baca lagi bagian Pahami dan Contoh, lalu coba lagi. Mengulang kuis adalah bagian dari belajar."}</p>
        <div class="row"><button id="qAgain">Ulangi kuis</button>${pass && LEVELS[i + 1] ? `<button class="primary" id="qNext">Level ${i + 1} →</button>` : `<button class="primary" id="qHome">Semua level</button>`}</div>`;
      $("qAgain").onclick = () => quiz(body, i);
      if ($("qNext")) $("qNext").onclick = () => level(i + 1);
      if ($("qHome")) $("qHome").onclick = home;
      return;
    }
    const q = L.quiz[k];
    body.innerHTML = `<p class="muted">Soal ${k + 1} dari ${L.quiz.length}</p><h3>${esc(q.q)}</h3>
      <div class="opts">${q.o.map((o, j) => `<button data-j="${j}">${esc(o)}</button>`).join("")}</div><div id="fb"></div>`;
    body.querySelectorAll(".opts button").forEach((b) => (b.onclick = () => {
      const ok = +b.dataset.j === q.a; if (ok) right++;
      body.querySelectorAll(".opts button").forEach((x) => { x.disabled = true; if (+x.dataset.j === q.a) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      $("fb").innerHTML = `<div class="fb ${ok ? "good" : "bad"}"><b>${ok ? "Benar." : "Belum tepat."}</b> ${esc(q.e)}</div><div class="row"><button class="primary" id="qn">Lanjut →</button></div>`;
      $("qn").onclick = () => { k++; show(); };
    }));
  };
  show();
}

/* ---------- latihan temuan ---------- */
function practice(body, i) {
  let c = 0;
  const show = () => {
    const C = FINDING_CASES[c], pick = {};
    body.innerHTML = `<p class="muted">Kasus ${c + 1} dari ${FINDING_CASES.length}</p><h3>${esc(C.title)}</h3>
      <div class="ev"><b>Bukti:</b> ${esc(C.ev)}</div>
      ${C.parts.map((p, pi) => `<div class="part" id="pt${pi}"><h4>${pi + 1} · ${esc(p.k)}</h4>
        <div class="opts">${p.o.map((o, oi) => `<button data-p="${pi}" data-o="${oi}">${esc(o[0])}</button>`).join("")}</div><div class="pfb"></div></div>`).join("")}
      <div id="final"></div>`;
    body.querySelectorAll(".part button").forEach((b) => (b.onclick = () => {
      const p = C.parts[+b.dataset.p], o = p.o[+b.dataset.o], box = $("pt" + b.dataset.p);
      box.querySelector(".pfb").innerHTML = `<div class="fb ${o[1] ? "good" : "bad"}">${esc(o[2])}</div>`;
      box.querySelectorAll("button").forEach((x) => x.classList.remove("wrong"));
      if (o[1]) { pick[b.dataset.p] = o[0]; box.querySelectorAll("button").forEach((x) => (x.disabled = true)); b.classList.add("right"); }
      else b.classList.add("wrong");
      if (Object.keys(pick).length === C.parts.length) {
        st.cases[C.id] = true;
        if (Object.keys(st.cases).length === FINDING_CASES.length) st.passed.L5 = true;
        save(); header();
        $("final").innerHTML = `<div class="finding"><h4>Temuanmu, siap masuk laporan</h4>${C.parts.map((p, pi) => `<p><b>${esc(p.k)}:</b> ${esc(pick[pi])}.</p>`).join("")}</div>
          <div class="row">${c + 1 < FINDING_CASES.length ? '<button class="primary" id="cn">Kasus berikutnya →</button>' : '<button class="primary" id="ch">Selesai: lihat lencana</button>'}</div>`;
        if ($("cn")) $("cn").onclick = () => { c++; show(); };
        if ($("ch")) $("ch").onclick = home;
      }
    }));
  };
  show();
}

/* ---------- kartu hafalan (Leitner) ---------- */
const INTERVAL = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 }; // muncul tiap n sesi
function cardsView() {
  tabs("kartu"); header();
  st.session = (st.session || 0) + 1; save();
  const due = CARDS.filter((c) => { const b = st.cards[c.id] || 1; return st.session % INTERVAL[b] === 0 || b === 1; });
  const deck = due.sort(() => Math.random() - 0.5).slice(0, 12);
  let k = 0;
  const box = (b) => [1, 2, 3, 4, 5].map((n) => `<span class="${n <= b ? "on" : ""}"></span>`).join("");
  const counts = [1, 2, 3, 4, 5].map((n) => CARDS.filter((c) => (st.cards[c.id] || 1) === n).length);
  const show = () => {
    if (k >= deck.length) {
      app.innerHTML = `<section class="card"><h3>Sesi selesai</h3><p>Kartu yang kamu jawab "tahu" naik kotak dan akan muncul lebih jarang. Kartu "belum" kembali ke kotak 1 dan muncul lagi sesi berikutnya.</p>
        <div class="boxes">${counts.map((n, i) => `<div><b>${n}</b><small>Kotak ${i + 1}</small></div>`).join("")}</div>
        <div class="row"><button class="primary" id="again">Sesi baru</button></div></section>`;
      $("again").onclick = cardsView; return;
    }
    const c = deck[k], b = st.cards[c.id] || 1;
    app.innerHTML = `<section class="intro"><h2>Kartu hafalan</h2><p class="muted">Metode Leitner: tebak dulu jawabannya di kepala, baru buka. Latihan mengingat (retrieval) dan jeda berulang termasuk teknik belajar yang paling efektif menurut kajian Dunlosky dkk. (2013).</p></section>
      <div class="flash" id="flash"><small>Kartu ${k + 1}/${deck.length} · kotak ${b} <span class="lt">${box(b)}</span></small><h3>${esc(c.f)}</h3><p class="ans hidden" id="fb2">${esc(c.b)}</p>
      <div class="row" id="fr"><button class="primary" id="flip">Buka jawaban</button></div></div>`;
    $("flip").onclick = () => {
      $("fb2").classList.remove("hidden");
      $("fr").innerHTML = `<button id="no">Belum hafal</button><button class="primary" id="yes">Sudah tahu</button>`;
      $("no").onclick = () => { st.cards[c.id] = 1; save(); k++; show(); };
      $("yes").onclick = () => { st.cards[c.id] = Math.min(5, b + 1); save(); k++; show(); };
    };
  };
  show();
}

/* ---------- peta standar (tab) ---------- */
function mapView() {
  tabs("peta"); header();
  app.innerHTML = `<section class="intro"><h2>Peta hubungan standar</h2><p class="muted">Hijau tua: persyaratan yang bisa disertifikasi. Hijau: pedoman ISO/BCI. Biru: pedoman NIST. Merah: regulasi Indonesia.</p></section><section class="card" id="mapc"></section>`;
  drawMap($("mapc"));
}

document.querySelectorAll("#tabs button").forEach((b) => (b.onclick = () => ({ jalur: home, kartu: cardsView, peta: mapView, temuan: () => { tabs("temuan"); header(); level(5, "practice"); } })[b.dataset.v]()));
$("reset").onclick = () => { if (confirm("Hapus semua progres jalur belajar di browser ini?")) { st = { passed: {}, best: {}, cards: {}, session: 0, cases: {} }; save(); home(); } };
initKamus();
home();
window.__belajar = { st, LEVELS, level, home, cardsView, mapView };
