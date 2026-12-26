// Mode Misi: tanggap insiden ransomware di PT Aplikasi Kita (perusahaan fiktif).
// Pemain memberi perintah ke personel: siapa pergi ke zona mana dan mengerjakan apa.
import * as THREE from "three";

const ROLES = [
  { key: "ic", short: "IC", name: "Incident Commander", color: 0x22291f, css: "#22291f" },
  { key: "soc", short: "SOC", name: "Analis SOC", color: 0x2c4a6e, css: "#2c4a6e" },
  { key: "bkp", short: "BKP", name: "Admin Backup", color: 0x2f8f86, css: "#2f8f86" },
  { key: "dba", short: "DBA", name: "Database Admin", color: 0x7a4fa0, css: "#7a4fa0" },
  { key: "cld", short: "CLD", name: "Engineer Cloud/DR", color: 0x3f7a5c, css: "#3f7a5c" },
  { key: "kom", short: "KOM", name: "Humas & Layanan Pelanggan", color: 0xc98a1b, css: "#c98a1b" },
  { key: "dpo", short: "DPO", name: "Petugas Pelindungan Data", color: 0xc4553f, css: "#c4553f" },
];

/* Tugas. dur(p) dalam jam permainan, req = tugas yang harus selesai dulu */
function makeTasks(ctx) {
  const { restoreFactor, backupScore } = ctx;
  return [
    { id: "T1", zone: "hq", roles: ["ic"], title: "Nyatakan insiden & aktifkan tim krisis", dur: () => 0.5, req: [], ref: "ISO 22301 8.4.2; NIST CSF RS.MA-01" },
    { id: "T2", zone: "cloud", roles: ["soc", "cld"], title: "Isolasi server yang terinfeksi", dur: () => 1, req: ["T1"], ref: "NIST CSF RS.MI-01" },
    { id: "T3", zone: "soc", roles: ["soc"], title: "Amankan bukti forensik (log & image)", dur: () => 1, req: ["T1"], ref: "NIST CSF RS.AN-07; ISO 27001 A.5.28" },
    { id: "T8", zone: "hq", roles: ["ic"], title: "Tetapkan urutan restore sesuai BIA", dur: () => 0.5, req: ["T1"], ref: "ISO 22301 8.2.2, 8.4.5" },
    { id: "T4", zone: "vault", roles: ["bkp"], title: "Ambil salinan backup dari brankas", dur: () => 1, req: (st) => (st.p.immutable >= 50 ? ["T1"] : ["T1", "T2"]), ref: "ISO 27001 A.8.13; NIST CSF PR.DS-11",
      note: (p) => (p.immutable >= 50 ? "Salinan immutable bisa diambil tanpa menunggu isolasi." : "Tanpa salinan immutable, tunggu server diisolasi dulu.") },
    { id: "T14", zone: "hq", roles: ["bkp", "dba"], title: "Ambil kunci dekripsi backup dari brankas kunci", dur: (p) => (backupScore(p) >= 50 ? 1 : 3), req: ["T4"], hidden: true, ref: "ISO 27001 A.8.24" },
    { id: "T5", zone: "vault", roles: ["bkp", "soc"], title: "Verifikasi integritas backup (scan + checksum)", dur: (p) => 1 - 0.5 * p.playbook / 100, req: ["T4"], ref: "NIST CSF RC.RP-03; NIST SP 800-53 CP-9(1)" },
    { id: "T6", zone: "dr", roles: ["cld"], title: "Aktifkan region cadangan (failover)", dur: (p) => (p.dr === 0 ? 6 : 1.5 * (1.6 - p.dr / 100)), req: ["T1"], ref: "ISO 27001 A.5.30; ISO 22301 8.3" },
    { id: "T7", zone: "dr", roles: ["dba"], title: "Restore database di region cadangan", dur: (p, st) => 3 * restoreFactor(p) * (1.4 - 0.7 * p.dr / 100) * (1 - 0.3 * p.playbook / 100) * (st.done.T8 ? 0.8 : 1), req: (st) => ["T4", "T6"].concat(st.keyMissing ? ["T14"] : []), ref: "ISO 27001 A.8.13; ISO 22301 8.4.5" },
    { id: "T9", zone: "hq", roles: ["dpo"], title: "Nilai kebocoran data & siapkan pemberitahuan", dur: () => 1.5, req: ["T1"], ref: "UU PDP Pasal 46; ISO 22301 4.2.2" },
    { id: "T10", zone: "cs", roles: ["kom"], title: "Pasang status page & info pelanggan yang disetujui", dur: () => 0.5, req: ["T1"], ref: "ISO 22301 8.4.3; NIST CSF RC.CO-04" },
    { id: "T11", zone: "vendor", roles: ["kom", "ic"], title: "Koordinasi dengan vendor pembayaran & OTP", dur: (p) => 1.5 - p.vendor / 100, req: ["T1"], ref: "ISO 22301 8.6; ISO 27001 A.5.22" },
    { id: "T12", zone: "cloud", roles: ["ic"], title: "Validasi layanan pulih & nyatakan pemulihan selesai", dur: () => 0.3, req: (st) => ["T7"].concat(st.vendorSilent ? ["T11"] : []), ref: "NIST CSF RC.RP-05, RC.RP-06" },
  ];
}

const SPEED_U_PER_H = 90; // kecepatan jalan dalam unit peta per jam permainan
const SEC_PER_H = 4; // detik nyata per jam permainan pada kecepatan 1x

export function initMisi(ctx) {
  const { scene, POS, ZN, labels, stage, camera, $, esc, fmtJam, S } = ctx;
  const TASKS = makeTasks(ctx);
  const TK = Object.fromEntries(TASKS.map((t) => [t.id, t]));
  const hud = $("misiHud"), modal = $("misiModal");
  let M = null;

  /* ---------- tokoh 3D ---------- */
  function makePerson(role) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 1.5, 10), new THREE.MeshStandardMaterial({ color: role.color, roughness: 0.7 }));
    body.position.y = 0.95; body.castShadow = true; g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), new THREE.MeshStandardMaterial({ color: 0xe2c19e, roughness: 0.8 }));
    head.position.y = 2.05; head.castShadow = true; g.add(head);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.9, 24), new THREE.MeshBasicMaterial({ color: role.color, side: THREE.DoubleSide, transparent: true, opacity: 0.9 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.12; ring.visible = false; g.add(ring);
    g.userData.ring = ring;
    scene.add(g);
    const tag = document.createElement("div");
    tag.className = "pp"; tag.style.background = role.css; tag.textContent = role.short;
    tag.onclick = () => selectPerson(role.key);
    labels.appendChild(tag);
    return { role, g, tag, pos: new THREE.Vector3(), path: [], task: null, work: 0, state: "idle" };
  }
  const people = ROLES.map(makePerson);
  people.forEach((p) => { p.g.visible = false; p.tag.style.display = "none"; });

  function zonePoint(key, i = 0) {
    const [x, z] = POS[key]; const a = (i / 7) * Math.PI * 2;
    return new THREE.Vector3(x + Math.cos(a) * 3.2, 0, z + 4.5 + Math.sin(a) * 1.2);
  }
  function routeTo(person, target) {
    const c = person.pos, y = -4; // jalan utama timur-barat di z = -4
    person.path = [new THREE.Vector3(c.x, 0, y), new THREE.Vector3(target.x, 0, y), target.clone()];
  }

  /* ---------- HUD ---------- */
  function openMisi() {
    if (S.run || S.restore) return;
    ctx.setMissionMode(true);
    M = { t: 0, speed: 1, paused: true, done: {}, active: {}, log: [], sel: "ic", findings: [], events: {}, keyMissing: false, vendorSilent: false, dataLossExtra: 0, mfaOff: false, p: { ...S.p }, over: false };
    people.forEach((pp, i) => { pp.pos.copy(zonePoint("hq", i)); pp.g.position.copy(pp.pos); pp.path = []; pp.task = null; pp.state = "idle"; pp.g.visible = true; pp.tag.style.display = "flex"; });
    hud.classList.remove("hidden");
    showIntro();
    render();
  }
  function closeMisi() {
    M = null; hud.classList.add("hidden"); modal.classList.add("hidden");
    people.forEach((pp) => { pp.g.visible = false; pp.tag.style.display = "none"; });
    ctx.setMissionMode(false);
  }
  function showIntro() {
    const p = M.p;
    modal.innerHTML = `<div class="mcard"><h3>Misi: Sabtu 02.00, ransomware menyerang</h3>
      <p>Server backend PT Aplikasi Kita (fiktif) terenkripsi. Pengguna tidak bisa login dan membayar. Kamu memimpin tujuh personel.</p>
      <ul><li><b>Target:</b> Pembayaran pulih sebelum MTPD 4 jam, Login sebelum MTPD 8 jam.</li>
      <li><b>Cara main:</b> pilih personel, lalu pilih tugas. Personel berjalan ke zona dan mengerjakannya. Urutan yang salah menambah waktu atau memunculkan temuan audit.</li>
      <li><b>Kesiapan kamu saat ini</b> (dari Meja Simulasi): region cadangan ${p.dr}%, backup immutable ${p.immutable}%, playbook ${p.playbook}%, uji restore ${[0, 1, 2, 4, 12][p.ujiRestore]}x/tahun. Persiapan sebelum insiden menentukan cepatnya pemulihan.</li></ul>
      <div class="mrow"><button class="run" id="mStart">Mulai misi</button><button class="mini" id="mQuit">Batal</button></div></div>`;
    modal.classList.remove("hidden");
    $("mStart").onclick = () => { modal.classList.add("hidden"); M.paused = false; log("T+0.0", "Insiden dimulai. Pilih personel dan beri tugas."); render(); };
    $("mQuit").onclick = closeMisi;
  }
  function reqOf(t) { return typeof t.req === "function" ? t.req(M) : t.req; }
  function durOf(t) { return Math.max(0.2, t.dur(M.p, M)); }
  function available(t) { return !M.done[t.id] && !M.active[t.id] && (!t.hidden || (t.id === "T14" && M.keyMissing)); }
  function selectPerson(k) { if (!M) return; M.sel = k; render(); }
  function assign(taskId) {
    const t = TK[taskId], pp = people.find((x) => x.role.key === M.sel);
    if (!t || !pp || pp.task) return;
    const missing = reqOf(t).filter((r) => !M.done[r]);
    if (missing.length) return;
    pp.task = t; pp.state = "walk"; pp.work = 0; M.active[t.id] = pp.role.key;
    const target = zonePoint(t.zone, ROLES.indexOf(pp.role));
    routeTo(pp, target);
    log(tStr(), `${pp.role.short} berangkat ke ${ZN[t.zone].id} ${ZN[t.zone].name}: ${t.title}.`);
    // urutan yang berisiko dicatat sebagai temuan
    if (t.id === "T7" && !M.done.T3) addFinding("Restore dimulai sebelum bukti forensik diamankan; jejak serangan bisa hilang.", "NIST CSF RS.AN-07; ISO 27001 A.5.28");
    if (t.id === "T7" && !M.done.T5) addFinding("Restore dimulai tanpa verifikasi integritas backup.", "NIST CSF RC.RP-03");
    render();
  }
  function addFinding(t, ref) { if (!M.findings.some((f) => f.t === t)) M.findings.push({ t, ref }); }
  const tStr = () => "T+" + M.t.toFixed(1);
  function log(ts, msg) { M.log.unshift({ ts, msg }); M.log = M.log.slice(0, 40); }

  function render() {
    if (!M) return;
    const sel = people.find((x) => x.role.key === M.sel);
    const chips = people.map((pp) => {
      const st = pp.task ? (pp.state === "walk" ? "jalan" : "kerja") : "siap";
      return `<button class="pc ${pp.role.key === M.sel ? "on" : ""}" data-k="${pp.role.key}"><i style="background:${pp.role.css}">${pp.role.short}</i><span>${esc(pp.role.name)}<small>${st}${pp.task ? " · " + pp.task.id : ""}</small></span></button>`;
    }).join("");
    const tasks = TASKS.filter((t) => t.roles.includes(M.sel) && (!t.hidden || M.keyMissing)).map((t) => {
      const miss = reqOf(t).filter((r) => !M.done[r]);
      const state = M.done[t.id] ? `<span class="tst ok">selesai ${M.done[t.id]}</span>` : M.active[t.id] ? `<span class="tst">dikerjakan ${M.active[t.id].toUpperCase()}</span>` : miss.length ? `<span class="tst na">butuh ${miss.join(", ")}</span>` : `<span class="tst go">± ${fmtJam(durOf(t))}</span>`;
      const can = available(t) && !miss.length && sel && !sel.task;
      return `<li class="${can ? "can" : ""}" data-t="${t.id}"><div><b>${t.id} · ${esc(t.title)}</b> ${state}</div><small>${ZN[t.zone].id} ${esc(ZN[t.zone].name)} · ${esc(t.ref)}${t.note ? " · " + esc(t.note(M.p)) : ""}</small></li>`;
    }).join("");
    const doneN = Object.keys(M.done).length;
    hud.innerHTML = `<div class="mh-top"><b class="mclock">⏱ ${tStr()} jam</b>
      <span class="mstat">${doneN} tugas selesai · ${M.findings.length} temuan</span>
      <span class="mctl"><button data-c="pause">${M.paused ? "▶" : "⏸"}</button><button data-c="speed">${M.speed}x</button><button data-c="quit">✕</button></span></div>
      <div class="pcs">${chips}</div>
      <div class="mtasks"><div class="mlbl">Tugas untuk ${esc(sel ? sel.role.name : "")}${sel && sel.task ? " (sedang bertugas)" : ""}</div><ul>${tasks || "<li>Tidak ada tugas untuk peran ini.</li>"}</ul></div>
      <div class="mlog">${M.log.slice(0, 3).map((l) => `<div><b>${l.ts}</b> ${esc(l.msg)}</div>`).join("")}</div>`;
    hud.querySelectorAll(".pc").forEach((b) => (b.onclick = () => selectPerson(b.dataset.k)));
    hud.querySelectorAll("li.can").forEach((li) => (li.onclick = () => assign(li.dataset.t)));
    hud.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => {
      if (b.dataset.c === "pause") M.paused = !M.paused;
      if (b.dataset.c === "speed") M.speed = M.speed === 1 ? 2 : M.speed === 2 ? 4 : 1;
      if (b.dataset.c === "quit") return closeMisi();
      render();
    }));
  }

  /* ---------- kejadian ---------- */
  function decision(title, text, opts) {
    M.paused = true;
    modal.innerHTML = `<div class="mcard"><h3>${esc(title)}</h3><p>${esc(text)}</p><div class="mopts">${opts.map((o, i) => `<button class="mini" data-i="${i}">${esc(o.label)}</button>`).join("")}</div></div>`;
    modal.classList.remove("hidden");
    modal.querySelectorAll("[data-i]").forEach((b) => (b.onclick = () => { modal.classList.add("hidden"); opts[+b.dataset.i].go(); M.paused = false; render(); }));
  }
  function events() {
    const p = M.p, E = M.events;
    if (!E.spread && M.t >= 2) {
      E.spread = true;
      if (!M.done.T2 && p.immutable < 50) {
        M.dataLossExtra = 24;
        log(tStr(), "Ransomware menyebar ke backup terbaru karena server belum diisolasi. Harus pakai backup kemarin.");
        addFinding("Isolasi terlambat; backup terbaru ikut terenkripsi.", "NIST CSF RS.MI-01; ISO 27001 A.8.13");
      } else if (!M.done.T2) log(tStr(), "Ransomware mencoba menyentuh brankas, tapi salinan immutable aman.");
    }
    if (!E.mfa && M.t >= 1.5) {
      E.mfa = true;
      decision("Permintaan vendor", "Engineer vendor minta akses admin tanpa MFA supaya pemulihan lebih cepat. Apa keputusanmu?", [
        { label: "Beri akses sementara dengan MFA dan dicatat", go: () => { log(tStr(), "Akses darurat diberikan dengan MFA dan dicatat (A.5.29)."); } },
        { label: "Matikan MFA supaya cepat", go: () => { M.mfaOff = true; addFinding("MFA dimatikan saat insiden; keamanan tidak dijaga selama gangguan.", "ISO 27001 A.5.29"); log(tStr(), "MFA dimatikan. Risiko akses ulang penyerang naik."); } },
      ]);
    }
    if (!E.media && M.t >= 4) {
      E.media = true;
      if (!M.done.T10) { addFinding("Pelanggan mengetahui gangguan dari media sebelum ada informasi resmi.", "ISO 22301 8.4.3"); log(tStr(), "Wartawan menelepon. Belum ada informasi resmi untuk pelanggan."); }
    }
    if (!E.vendor && M.t >= 3) {
      E.vendor = true;
      if (Math.random() > p.vendor / 100) { M.vendorSilent = true; log(tStr(), "Vendor OTP tidak merespons. Login baru bisa pulih setelah koordinasi vendor (T11)."); }
    }
    if (M.mfaOff && !E.reentry && M.t >= 5) {
      E.reentry = true;
      if (Math.random() < 0.5) { M.t += 2; log(tStr(), "Penyerang masuk lagi lewat akun tanpa MFA. Tim kehilangan 2 jam."); }
    }
    if (!E.pdp && M.t >= 72 && !M.done.T9) { E.pdp = true; addFinding("Pemberitahuan kebocoran belum dikirim dalam 3×24 jam.", "UU PDP Pasal 46"); }
  }
  function onTaskDone(pp) {
    const t = pp.task; M.done[t.id] = tStr(); delete M.active[t.id];
    log(tStr(), `${pp.role.short} selesai: ${t.title}.`);
    if (t.id === "T4" && (M.p.aksesBackup < 50 || Math.random() < 0.35)) {
      M.keyMissing = true; log(tStr(), "Kunci dekripsi backup tidak ditemukan di tempat biasa. Ada tugas baru T14.");
    }
    if (t.id === "T7" && !M.done.T5) {
      M.t += 3; log(tStr(), "Database yang dipulihkan ternyata masih berisi malware. Restore diulang, +3 jam.");
    }
    if (t.id === "T7") M.restoredAt = M.t;
    if (t.id === "T12") finish();
    pp.task = null; pp.state = "idle";
  }

  /* ---------- akhir misi ---------- */
  function finish() {
    M.over = true; M.paused = true;
    const end = M.t, p = M.p;
    if (!M.done.T9) addFinding("Penilaian dan pemberitahuan kebocoran data belum dilakukan.", "UU PDP Pasal 46");
    if (!M.done.T3) addFinding("Bukti forensik tidak diamankan.", "NIST CSF RS.AN-07");
    if (!M.done.T8) addFinding("Urutan restore tidak ditetapkan berdasarkan BIA.", "ISO 22301 8.4.5");
    if (!M.done.T10) addFinding("Tidak ada komunikasi resmi ke pelanggan selama insiden.", "ISO 22301 8.4.3");
    const loss = [0.083, 0.25, 1, 4, 12, 24][p.backup] + M.dataLossExtra;
    const payOk = end <= 4, loginOk = end <= 8;
    const score = Math.max(0, 100 - M.findings.length * 8 - Math.max(0, end - 4) * 3 + (payOk ? 10 : 0));
    const grade = score >= 85 ? "A" : score >= 70 ? "B" : score >= 55 ? "C" : score >= 40 ? "D" : "E";
    const steps = TASKS.filter((t) => M.done[t.id]).sort((a, b) => parseFloat(M.done[a.id].slice(2)) - parseFloat(M.done[b.id].slice(2)));
    modal.innerHTML = `<div class="mcard wide"><h3>Laporan pasca-insiden · nilai ${grade} (${Math.round(score)})</h3>
      <div class="mres"><div class="${payOk ? "ok" : "bad"}"><small>Layanan pulih</small><b>${fmtJam(end)}</b><em>${payOk ? "dalam MTPD Pembayaran 4 jam" : loginOk ? "lewat MTPD Pembayaran, dalam MTPD Login 8 jam" : "lewat MTPD Login 8 jam"}</em></div>
      <div class="${loss <= 0.25 ? "ok" : "bad"}"><small>Data hilang</small><b>${fmtJam(loss)}</b><em>RPO 15 menit</em></div></div>
      <h4>Langkah yang diambil</h4><ol class="msteps">${steps.map((t) => `<li><b>${M.done[t.id]}</b> ${esc(t.title)} <i>${esc(t.ref)}</i></li>`).join("")}</ol>
      <h4>Temuan audit</h4><ul class="mfind">${M.findings.length ? M.findings.map((f) => `<li>${esc(f.t)} <i>${esc(f.ref)}</i></li>`).join("") : "<li>Tidak ada temuan. Simpan log ini sebagai bukti untuk ISO 22301 8.6 dan 10.1.</li>"}</ul>
      <p class="note">Laporan seperti ini adalah bukti evaluasi pasca-insiden (ISO 22301 8.6, 10.1; ISO 27001 A.5.27). Coba lagi dengan kebijakan di Meja Simulasi yang lebih siap, lalu bandingkan hasilnya.</p>
      <div class="mrow"><button class="run" id="mAgain">Main lagi</button><button class="mini" id="mClose">Tutup</button></div></div>`;
    modal.classList.remove("hidden");
    $("mAgain").onclick = () => { closeMisi(); openMisi(); };
    $("mClose").onclick = closeMisi;
  }

  /* ---------- loop ---------- */
  const v = new THREE.Vector3();
  let last = performance.now(), lastRender = 0;
  function tick(now) {
    const dtReal = Math.min(0.1, (now - last) / 1000); last = now;
    if (M) {
      const dh = M.paused || M.over ? 0 : (dtReal * M.speed) / SEC_PER_H;
      M.t += dh;
      for (const pp of people) {
        if (!pp.task) { pp.g.userData.ring.visible = pp.role.key === M.sel; continue; }
        pp.g.userData.ring.visible = true;
        if (pp.state === "walk") {
          let step = dh * SPEED_U_PER_H;
          while (step > 0 && pp.path.length) {
            const tgt = pp.path[0], d = pp.pos.distanceTo(tgt);
            if (d <= step) { pp.pos.copy(tgt); pp.path.shift(); step -= d; } else { pp.pos.add(v.copy(tgt).sub(pp.pos).setLength(step)); step = 0; }
          }
          if (pp.path[0]) pp.g.rotation.y = Math.atan2(pp.path[0].x - pp.pos.x, pp.path[0].z - pp.pos.z);
          pp.g.position.set(pp.pos.x, Math.abs(Math.sin(now / 120)) * 0.25, pp.pos.z);
          if (!pp.path.length) { pp.state = "work"; pp.workNeed = durOf(pp.task); pp.work = 0; render(); }
        } else if (pp.state === "work") {
          pp.work += dh; pp.g.position.y = 0; pp.g.rotation.y += dtReal * 2;
          if (pp.work >= pp.workNeed) { onTaskDone(pp); render(); }
        }
      }
      if (!M.paused && !M.over) events();
      if (now - lastRender > 500 && !M.paused) { lastRender = now; const c = hud.querySelector(".mclock"); if (c) c.textContent = `⏱ ${tStr()} jam`; }
      // label tokoh
      const rect = stage.getBoundingClientRect(), oy = rect.top + (window.scrollY || 0);
      for (const pp of people) {
        v.set(pp.g.position.x, 3.1, pp.g.position.z).project(camera);
        if (v.z > 1) { pp.tag.style.display = "none"; continue; }
        pp.tag.style.display = "flex";
        pp.tag.style.left = rect.left + (v.x * 0.5 + 0.5) * rect.width + "px";
        pp.tag.style.top = oy + (-v.y * 0.5 + 0.5) * rect.height + "px";
        pp.tag.classList.toggle("on", pp.role.key === M.sel);
        pp.tag.classList.toggle("busy", !!pp.task);
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  document.querySelectorAll("[data-misi]").forEach((b) => (b.onclick = openMisi));
  return { openMisi, closeMisi, get state() { return M; }, assign, selectPerson, people };
}
