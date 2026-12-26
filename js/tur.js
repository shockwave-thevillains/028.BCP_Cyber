// Tur terpandu singkat untuk maket 3D. Muncul sekali, bisa diulang lewat tombol "?".
const STEPS = [
  { sel: null, t: "Selamat datang di maket PT Aplikasi Kita", d: "Perusahaan fiktif yang punya aplikasi di toko aplikasi. Tur ini hanya 6 langkah, sekitar satu menit." },
  { sel: "#zonePanel", t: "Panel kiri: proses dan aset", d: "Proses kritis hasil BIA dengan RTO, RPO, dan MTPD. Tab Backup & Restore berisi uji restore dan checklist bukti audit." },
  { sel: "#stage", t: "Peta 3D", d: "Seret untuk memutar, cubit atau gulir untuk zoom. Label bernomor adalah aset yang sama dengan panel kiri; ketuk untuk detail." },
  { sel: "#simPanel", t: "Meja Simulasi", d: "Pilih skenario, atur kebijakan bertanda W (wajib), A (Annex A), BP (best practice), lalu lihat skor dan temuan audit otomatis." },
  { sel: "[data-misi]", t: "Mode Misi", d: "Pimpin tujuh personel saat ransomware: siapa pergi ke mana, mengerjakan apa. Hasilnya laporan pasca-insiden." },
  { sel: ".kamus-btn", t: "Kamus istilah", d: "Lupa arti RTO atau immutable? Buka kamus kapan saja. Untuk belajar dari nol, mulai dari Jalur Belajar." },
];
export function initTur(force = false) {
  const KEY = "maket_tur_v1";
  try { if (!force && localStorage.getItem(KEY)) return; } catch (e) {}
  let i = 0;
  const hl = document.createElement("div"); hl.className = "tur-hl";
  const box = document.createElement("div"); box.className = "tur-box";
  document.body.appendChild(hl); document.body.appendChild(box);
  const end = () => { hl.remove(); box.remove(); try { localStorage.setItem(KEY, "1"); } catch (e) {} };
  const show = () => {
    const s = STEPS[i];
    const el = s.sel && document.querySelector(s.sel);
    const visible = el && el.offsetParent !== null && getComputedStyle(el).display !== "none";
    if (visible) {
      if (el.scrollIntoView && window.innerWidth <= 900) el.scrollIntoView({ block: "center" });
      const r = el.getBoundingClientRect();
      Object.assign(hl.style, { display: "block", left: r.left - 6 + "px", top: r.top - 6 + "px", width: r.width + 12 + "px", height: r.height + 12 + "px" });
    } else hl.style.display = "none";
    box.innerHTML = `<small>Langkah ${i + 1} dari ${STEPS.length}</small><b>${s.t}</b><p>${s.d}</p>
      <div class="tur-row"><button class="tur-skip">Lewati</button><span></span>${i ? '<button class="tur-prev">←</button>' : ""}<button class="tur-next">${i + 1 < STEPS.length ? "Lanjut →" : "Mulai"}</button></div>`;
    box.querySelector(".tur-skip").onclick = end;
    box.querySelector(".tur-next").onclick = () => { i++; if (i >= STEPS.length) end(); else show(); };
    const pv = box.querySelector(".tur-prev"); if (pv) pv.onclick = () => { i--; show(); };
  };
  show();
}
