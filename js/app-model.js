// Model edukatif BCP cyber untuk perusahaan aplikasi digital FIKTIF.
// Semua nama, proses, dan angka adalah contoh untuk belajar, bukan data perusahaan nyata.

export const COMPANY = { name: "PT Aplikasi Kita", app: "aplikasi Kita", note: "perusahaan fiktif" };

/* Zona = lokasi/aset di maket 3D */
export const ZONES = [
  { id: "01", key: "hq", name: "Kantor Pusat", std: ["iso22301"], tipe: "wajib",
    ref: "ISO 22301 5.3, 8.2.2, 8.4.2", desc: "Kantor pusat dan tim krisis. BIA disusun dan tim krisis dipimpin di sini. Prioritas pemulihan diputuskan di sini." },
  { id: "02", key: "cloud", name: "Cloud Utama", std: ["iso27001"], tipe: "soa",
    ref: "ISO 27001 A.5.23, A.8.14", desc: "Backend aplikasi dan database pelanggan berjalan di sini." },
  { id: "03", key: "dr", name: "Cloud Cadangan (DR)", std: ["iso27001", "iso22301"], tipe: "soa",
    ref: "ISO 27001 A.5.30; ISO 22301 8.3", desc: "Region kedua di lokasi berbeda. Siap atau tidaknya menentukan RTO tercapai." },
  { id: "04", key: "vault", name: "Brankas Backup", std: ["iso27001", "nist"], tipe: "soa",
    ref: "ISO 27001 A.8.13; NIST CSF PR.DS-11, RC.RP-03", desc: "Backup database. Jeda backup menentukan RPO, salinan immutable melindungi dari ransomware." },
  { id: "05", key: "gateway", name: "API Gateway", std: ["iso27001", "nist"], tipe: "soa",
    ref: "ISO 27001 A.8.6, A.8.20; NIST CSF PR.IR-03/04", desc: "Gerbang semua permintaan dari aplikasi di ponsel pengguna. Sasaran DDoS." },
  { id: "06", key: "cicd", name: "CI/CD & Rilis", std: ["iso27001"], tipe: "soa",
    ref: "ISO 27001 A.8.31, A.8.32", desc: "Jalur build dan rilis ke toko aplikasi. Penentu cepatnya hotfix dan rollback." },
  { id: "07", key: "soc", name: "SOC", std: ["nist", "iso27001"], tipe: "bp",
    ref: "NIST CSF RS.MA, RS.MI; SP 800-61r3; ISO 27001 A.5.26, A.5.29", desc: "Pusat respons insiden: mendeteksi, menahan, dan memberantas serangan." },
  { id: "08", key: "vendor", name: "Vendor Bayar & OTP", std: ["iso22301", "iso27001"], tipe: "wajib",
    ref: "ISO 22301 8.1, 8.6; ISO 27001 A.5.19–A.5.22", desc: "Payment gateway dan penyedia SMS OTP. Kalau mereka jatuh, login dan pembayaran ikut jatuh." },
  { id: "09", key: "cs", name: "Layanan Pelanggan", std: ["iso22301", "nist"], tipe: "wajib",
    ref: "ISO 22301 8.4.3; NIST CSF RS.CO, RC.CO", desc: "Pusat kontak dan komunikasi krisis: status page, notifikasi ke pengguna serta regulator." },
];

/* Proses bisnis kritis hasil BIA (contoh). Waktu dalam jam. */
export const PROCESSES = [
  { key: "login", name: "Login & OTP", rto: 2, rpo: null, mtpd: 8, deps: ["gateway", "cloud", "vendor"] },
  { key: "bayar", name: "Pembayaran di aplikasi", rto: 1, rpo: 0.25, mtpd: 4, deps: ["gateway", "cloud", "vendor"] },
  { key: "data", name: "Data akun pelanggan", rto: 4, rpo: 0.25, mtpd: 12, deps: ["cloud", "vault"] },
  { key: "cs", name: "Layanan pelanggan", rto: 8, rpo: null, mtpd: 24, deps: ["cs", "hq"] },
  { key: "rilis", name: "Rilis & hotfix aplikasi", rto: 24, rpo: null, mtpd: 72, deps: ["cicd"] },
  { key: "promo", name: "Notifikasi & promo", rto: 72, rpo: null, mtpd: 168, deps: ["cloud"] },
];

export const SCENARIOS = {
  ransom: { name: "Ransomware", sub: "server terenkripsi", hit: ["cloud", "vault", "hq"], kind: "avail",
    desc: "Server backend, sebagian backup, dan laptop kantor dienkripsi penyerang." },
  region: { name: "Region Padam", sub: "cloud utama mati", hit: ["cloud"], kind: "avail",
    desc: "Seluruh cloud region utama tidak bisa diakses berjam-jam." },
  ddos: { name: "DDoS", sub: "API dibanjiri", hit: ["gateway"], kind: "avail",
    desc: "API gateway dibanjiri lalu lintas palsu. Aplikasi di ponsel tidak bisa memuat data." },
  rilis: { name: "Rilis Gagal", sub: "aplikasi crash", hit: ["cicd", "gateway"], kind: "avail",
    desc: "Versi baru aplikasi crash saat dibuka. Pengguna tidak bisa login." },
  bocor: { name: "Kebocoran Data", sub: "data pribadi", hit: ["cloud", "soc"], kind: "breach",
    desc: "Data pribadi pelanggan disalin keluar oleh penyerang." },
  vendor: { name: "Vendor Gagal", sub: "payment & OTP", hit: ["vendor"], kind: "avail",
    desc: "Payment gateway dan penyedia OTP tidak bisa dihubungi." },
};

/* Jeda backup dalam jam, slider memilih indeks */
export const BACKUP_STEPS = [0.083, 0.25, 1, 4, 12, 24];
export const RESTORE_STEPS = [0, 1, 2, 4, 12];
export const fmtJam = (h) => (h == null ? "–" : h < 1 ? Math.round(h * 60) + " mnt" : (Math.round(h * 10) / 10) + " jam");

export const LEVERS = [
  { key: "bia", label: "Kemutakhiran BIA", tipe: "wajib", ref: "ISO 22301 8.2.2", min: 0, max: 100, step: 5, unit: "%" },
  { key: "latihan", label: "Latihan BCP per tahun", tipe: "wajib", ref: "ISO 22301 8.5", min: 0, max: 4, step: 1, unit: "x" },
  { key: "vendor", label: "Evaluasi BC vendor", tipe: "wajib", ref: "ISO 22301 8.6", min: 0, max: 100, step: 5, unit: "%" },
  { key: "komunikasi", label: "Komunikasi krisis", tipe: "wajib", ref: "ISO 22301 8.4.3", min: 0, max: 100, step: 5, unit: "%" },
  { key: "dr", label: "Kesiapan region cadangan", tipe: "soa", ref: "ISO 27001 A.5.30, A.8.14", min: 0, max: 100, step: 5, unit: "%" },
  { key: "backup", label: "Jeda backup database", tipe: "soa", ref: "ISO 27001 A.8.13", min: 0, max: 5, step: 1, steps: BACKUP_STEPS, invert: true },
  { key: "ujiRestore", label: "Uji restore per tahun", tipe: "soa", ref: "ISO 27001 A.8.13; NIST SP 800-53 CP-9(1)", min: 0, max: 4, step: 1, steps: RESTORE_STEPS, fmt: (v) => v + "x" },
  { key: "aksesBackup", label: "Pembatasan akses backup", tipe: "soa", ref: "ISO 27001 A.8.2; NIST SP 800-53 CP-9(7)", min: 0, max: 100, step: 5, unit: "%" },
  { key: "darurat", label: "Keamanan saat darurat", tipe: "soa", ref: "ISO 27001 A.5.29", min: 0, max: 100, step: 5, unit: "%" },
  { key: "kapasitas", label: "Kapasitas & proteksi DDoS", tipe: "soa", ref: "ISO 27001 A.8.6, A.8.20", min: 0, max: 100, step: 5, unit: "%" },
  { key: "rollback", label: "Rollback & rilis darurat", tipe: "soa", ref: "ISO 27001 A.8.32", min: 0, max: 100, step: 5, unit: "%" },
  { key: "immutable", label: "Backup immutable/offline", tipe: "bp", ref: "NIST CSF PR.DS-11, RC.RP-03", min: 0, max: 100, step: 5, unit: "%" },
  { key: "playbook", label: "Playbook pemulihan siber", tipe: "bp", ref: "NIST SP 800-184, SP 800-61r3", min: 0, max: 100, step: 5, unit: "%" },
];

export const DEFAULTS = { bia: 40, latihan: 0, vendor: 30, komunikasi: 35, dr: 30, backup: 5, ujiRestore: 0, aksesBackup: 25, darurat: 30, kapasitas: 35, rollback: 30, immutable: 20, playbook: 20 };
export const PRESET_BAIK = { bia: 95, latihan: 4, vendor: 90, komunikasi: 90, dr: 100, backup: 1, ujiRestore: 3, aksesBackup: 95, darurat: 95, kapasitas: 90, rollback: 95, immutable: 100, playbook: 90 };

const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const r1 = (x) => Math.max(0.1, Math.round(x * 10) / 10);
export const NOTIF_UUPDP = 72; // UU PDP Pasal 46: pemberitahuan tertulis paling lambat 3 x 24 jam

export function backupHours(p) { return BACKUP_STEPS[p.backup]; }
export function backupScore(p) {
  const f = [100, 95, 75, 50, 30, 15][p.backup];
  const u = [0, 45, 70, 100, 100][p.ujiRestore ?? 0];
  return Math.round(0.35 * f + 0.25 * p.immutable + 0.25 * u + 0.15 * (p.aksesBackup ?? 0));
}
/* faktor ketidakpastian restore: backup yang jarang diuji butuh waktu lebih lama dipulihkan */
export const restoreFactor = (p) => [1.35, 1.15, 1.05, 1, 0.95][p.ujiRestore ?? 0];

/* Uji restore database pelanggan (200 GB, contoh) ke lingkungan uji */
export function restoreTest(p) {
  const gb = 200, rto = 4, rpo = 0.25;
  const thr = 20 + 60 * p.dr / 100 + 40 * p.playbook / 100; // GB per jam
  const hours = Math.round((gb / thr) * restoreFactor(p) * 10) / 10;
  const integrityOk = backupScore(p) >= 50;
  const loss = BACKUP_STEPS[p.backup];
  return { gb, hours, rto, rpo, loss, integrityOk, rtoOk: hours <= rto, rpoOk: loss <= rpo, ok: integrityOk && hours <= rto && loss <= rpo };
}

/* Waktu pulih dasar (jam) untuk layanan yang terdampak */
function baseRecovery(p, sc) {
  const lat = 1 - 0.3 * p.latihan / 4, pb = 1 - 0.2 * p.playbook / 100, bia = p.bia < 50 ? 1.3 : 1;
  let h;
  switch (sc) {
    case "ransom": h = 36 * (1 - 0.8 * p.dr / 100) * (1 + 0.6 * (1 - p.darurat / 100)) + 12 * (1 - p.immutable / 100); break;
    case "region": h = 30 * (1 - 0.95 * p.dr / 100); break;
    case "ddos": h = 14 * (1 - 0.85 * p.kapasitas / 100); break;
    case "rilis": h = 30 * (1 - 0.9 * p.rollback / 100); break;
    case "vendor": h = 24 * (1 - 0.8 * p.vendor / 100); break;
    case "bocor": h = 10 * (1 - 0.5 * p.darurat / 100); break; // gangguan layanan selama penahanan
    default: h = 0;
  }
  if (sc === "ransom" || sc === "region") h *= restoreFactor(p);
  return h * lat * pb * bia + (p.komunikasi < 50 ? 0.5 : 0);
}

export function evaluate(p, scKey) {
  const sc = SCENARIOS[scKey];
  const hit = sc.hit.filter((k) => !(k === "vault" && p.immutable >= 50));
  const base = baseRecovery(p, scKey);
  const bkp = backupHours(p);
  let dataLoss = 0;
  if (scKey === "ransom") dataLoss = bkp + 24 * (1 - p.immutable / 100) + (p.immutable < 50 ? 12 * (1 - (p.aksesBackup ?? 0) / 100) : 0);
  else if (scKey === "region") dataLoss = p.dr >= 50 ? Math.min(bkp, 0.083) : bkp;

  // Prioritas BIA: kalau BIA mutakhir, proses paling kritis dipulihkan dulu
  const biaGood = p.bia >= 70;
  const proc = PROCESSES.map((pr) => {
    const affected = pr.deps.some((d) => hit.includes(d));
    let rec = 0;
    if (affected) {
      rec = base;
      if (biaGood) rec *= pr.rto <= 1 ? 0.4 : pr.rto <= 2 ? 0.6 : pr.rto <= 8 ? 0.85 : 1.2;
      else rec *= pr.rto <= 2 ? 1.1 : 1;
      rec = r1(rec);
    }
    const dl = affected && pr.rpo != null ? Math.round(dataLoss * 100) / 100 : 0;
    return { ...pr, affected, rec, dl, rtoOk: !affected || rec <= pr.rto, rpoOk: pr.rpo == null || dl <= pr.rpo, mtpdOk: !affected || rec <= pr.mtpd };
  });
  const aff = proc.filter((x) => x.affected);
  const metRto = proc.filter((x) => x.rtoOk).length;
  const worstMtpd = aff.some((x) => !x.mtpdOk);

  // Kebocoran data: waktu penahanan dan pemberitahuan
  let contain = null, notif = null;
  if (sc.kind === "breach") {
    contain = r1(48 * (1 - 0.6 * p.darurat / 100) * (1 - 0.3 * p.latihan / 4) * (1 - 0.3 * p.playbook / 100));
    notif = r1(contain * 0.5 + 96 * (1 - p.komunikasi / 100) + 8);
  }

  const lat = (p.latihan / 4) * 100;
  const allRto = metRto === proc.length;
  const scores = {
    iso22301: Math.round(avg([p.bia, lat, p.vendor, p.komunikasi, allRto ? 100 : worstMtpd ? 20 : 55])),
    iso27001: Math.round(avg([p.dr, backupScore(p), p.darurat, p.kapasitas, p.rollback])),
    nist: Math.round(avg([p.immutable, p.playbook, p.darurat, p.komunikasi, lat])),
  };
  const total = Math.round(avg([scores.iso22301, scores.iso27001, scores.nist]));
  const grade = total >= 85 ? "A" : total >= 70 ? "B" : total >= 55 ? "C" : total >= 40 ? "D" : "E";

  const health = {
    hq: Math.round(avg([p.bia, lat])), cloud: Math.round(avg([p.darurat, p.dr])), dr: p.dr,
    vault: backupScore(p), gateway: p.kapasitas, cicd: p.rollback, soc: Math.round(avg([p.darurat, p.playbook, lat])),
    vendor: p.vendor, cs: p.komunikasi,
  };

  const f = [];
  if (p.bia < 50) f.push({ lv: "nc", t: "BIA tidak mutakhir, jadi RTO/RPO per proses dan urutan pemulihan tidak bisa dipercaya.", ref: "ISO 22301 8.2.2" });
  if (p.latihan === 0) f.push({ lv: "nc", t: "Tidak ada latihan BCP dalam setahun.", ref: "ISO 22301 8.5" });
  const late = aff.filter((x) => !x.rtoOk);
  if (late.length) f.push({ lv: "nc", t: `Proses melewati RTO: ${late.map((x) => `${x.name} (${fmtJam(x.rec)} vs ${fmtJam(x.rto)})`).join(", ")}. Strategi belum memenuhi hasil BIA.`, ref: "ISO 22301 8.3; ISO 27001 A.5.30" });
  const lost = aff.filter((x) => !x.rpoOk);
  if (lost.length) f.push({ lv: "nc", t: `Data hilang ${fmtJam(dataLoss)} melewati RPO ${fmtJam(0.25)} untuk ${lost.map((x) => x.name).join(" dan ")}.`, ref: "ISO 22301 8.3; ISO 27001 A.8.13" });
  if (p.vendor < 50) f.push({ lv: "nc", t: "Kemampuan BC vendor pembayaran dan OTP belum dievaluasi.", ref: "ISO 22301 8.6; ISO 27001 A.5.22" });
  if (p.komunikasi < 50) f.push({ lv: "nc", t: "Prosedur peringatan dan komunikasi krisis lemah (pengguna, regulator, media).", ref: "ISO 22301 8.4.3" });
  if (p.darurat < 50) f.push({ lv: "nc", t: "Belum ada rencana menjaga keamanan saat gangguan (bila A.5.29 dipilih di SoA).", ref: "ISO 27001 A.5.29" });
  if (p.kapasitas < 50) f.push({ lv: "nc", t: "Kapasitas dan proteksi API belum memadai (bila A.8.6 dipilih di SoA).", ref: "ISO 27001 A.8.6, A.8.20" });
  if (p.rollback < 50) f.push({ lv: "ofi", t: "Rilis belum punya prosedur rollback yang teruji. ISO/IEC 27002 menyarankan prosedur fallback dalam manajemen perubahan.", ref: "ISO 27001 A.8.32" });
  if ((p.ujiRestore ?? 0) === 0) f.push({ lv: "nc", t: "Backup tidak pernah diuji restore dalam setahun, jadi belum terbukti bisa dipulihkan.", ref: "ISO 27001 A.8.13" });
  const rt = restoreTest(p);
  if ((p.ujiRestore ?? 0) > 0 && !rt.rtoOk) f.push({ lv: "nc", t: `Uji restore database butuh ${fmtJam(rt.hours)}, lewat RTO data akun ${fmtJam(rt.rto)}.`, ref: "ISO 22301 8.3, 8.6" });
  if ((p.aksesBackup ?? 0) < 50) f.push({ lv: "nc", t: "Akses ke sistem backup terlalu luas (hak hapus, tanpa pemisahan akun/MFA).", ref: "ISO 27001 A.8.2" });
  if (p.immutable < 50) f.push({ lv: "ofi", t: "Belum ada backup immutable/offline. Bukan pelanggaran ISO, tapi berisiko saat ransomware.", ref: "NIST CSF PR.DS-11, RC.RP-03" });
  if (p.playbook < 50) f.push({ lv: "ofi", t: "Belum ada playbook pemulihan per skenario siber.", ref: "NIST SP 800-184" });
  if (notif != null && notif > NOTIF_UUPDP) f.push({ lv: "nc", t: `Pemberitahuan kebocoran diperkirakan ${fmtJam(notif)}, lewat batas 3×24 jam.`, ref: "UU PDP Pasal 46" });
  if (f.length === 0) f.push({ lv: "ok", t: "Tidak ada temuan. Simpan bukti latihan, uji restore, dan uji failover untuk auditor.", ref: "ISO 22301 9.2" });

  return { sc: scKey, kind: sc.kind, hit, base: r1(base), dataLoss, proc, metRto, worstMtpd, contain, notif, scores, total, grade, health, findings: f,
    runHours: sc.kind === "breach" ? Math.max(contain, notif) : Math.max(0.5, ...aff.map((x) => x.rec), 0.5) };
}
