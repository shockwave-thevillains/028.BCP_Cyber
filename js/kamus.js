// Kamus mengambang + popover istilah. Dipakai di semua halaman.
import { GLOSARIUM, G } from "./glosarium.js";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function initKamus(opts = {}) {
  const btn = document.createElement("button");
  btn.className = "kamus-btn"; btn.textContent = "📖 Kamus"; btn.title = "Buka kamus istilah";
  if (opts.position) btn.classList.add(opts.position);
  const drawer = document.createElement("aside");
  drawer.className = "kamus-drawer hidden";
  drawer.innerHTML = `<div class="kd-head"><b>Kamus istilah</b><button class="kd-x" aria-label="Tutup">✕</button></div>
    <input class="kd-q" type="search" placeholder="Cari: RTO, backup, temuan…" aria-label="Cari istilah">
    <ul class="kd-list"></ul>`;
  document.body.appendChild(btn); document.body.appendChild(drawer);
  const list = drawer.querySelector(".kd-list"), q = drawer.querySelector(".kd-q");
  const draw = () => {
    const s = q.value.trim().toLowerCase();
    list.innerHTML = GLOSARIUM.filter((g) => !s || (g.t + g.d).toLowerCase().includes(s))
      .map((g) => `<li><b>${esc(g.t)}</b><span>${esc(g.d)}</span><em>Analogi: ${esc(g.a)}</em></li>`).join("");
  };
  q.oninput = draw; draw();
  btn.onclick = () => { drawer.classList.toggle("hidden"); if (!drawer.classList.contains("hidden")) q.focus(); };
  drawer.querySelector(".kd-x").onclick = () => drawer.classList.add("hidden");

  // popover untuk <span class="term" data-k="...">
  const pop = document.createElement("div"); pop.className = "term-pop hidden"; document.body.appendChild(pop);
  document.addEventListener("click", (e) => {
    const el = e.target.closest && e.target.closest(".term");
    if (!el) { if (!e.target.closest || !e.target.closest(".term-pop")) pop.classList.add("hidden"); return; }
    const g = G[el.dataset.k]; if (!g) return;
    pop.innerHTML = `<b>${esc(g.t)}</b><span>${esc(g.d)}</span><em>Analogi: ${esc(g.a)}</em>`;
    const r = el.getBoundingClientRect();
    pop.classList.remove("hidden");
    const w = Math.min(300, window.innerWidth - 20);
    pop.style.width = w + "px";
    pop.style.left = Math.max(10, Math.min(window.innerWidth - w - 10, r.left + r.width / 2 - w / 2)) + "px";
    pop.style.top = r.bottom + window.scrollY + 8 + "px";
  });
  return { open: () => drawer.classList.remove("hidden") };
}
export const term = (k, label) => `<span class="term" data-k="${k}" tabindex="0">${esc(label || (G[k] ? G[k].t : k))}</span>`;
