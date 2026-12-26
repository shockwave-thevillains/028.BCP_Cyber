// Model edukatif BCP cyber untuk Maket Kota Tangguh 3D.
// Angka di sini ilustrasi untuk belajar, bukan perhitungan risiko sungguhan.

export const TARGET = { rto: 8, rpo: 1, mtpd: 24 };

export const ZONES = [
  { id: "01", key: "hq", name: "Kantor Pusat & Tim Krisis", std: ["iso22301"], tipe: "wajib",
    ref: "ISO 22301 5.3, 8.2.2, 8.4.2",
    desc: "Tempat BIA disusun dan tim krisis dipimpin. Kalau BIA usang, semua prioritas pemulihan ikut salah." },
  { id: "02", key: "dc", name: "Data Center Utama", std: ["iso27001"], tipe: "soa",
    ref: "ISO 27001 A.8.14 (redundansi)",
    desc: "Sistem pesanan dan data pelanggan berjalan di sini. Sasaran utama ransomware dan rawan banjir." },
  { id: "03", key: "dr", name: "DR Site (Lokasi Cadangan)", std: ["iso27001", "iso22301"], tipe: "soa",
    ref: "ISO 27001 A.5.30; ISO 22301 8.3",
    desc: "Lokasi cadangan di seberang sungai. Kesiapannya menentukan apakah RTO bisa dicapai." },
  { id: "04", key: "vault", name: "Brankas Backup", std: ["iso27001", "nist"], tipe: "soa",
    ref: "ISO 27001 A.8.13; NIST CSF PR.DS-11, RC.RP-03",
    desc: "Salinan data. Frekuensi backup menentukan RPO, salinan terisolasi melindungi dari ransomware." },
  { id: "05", key: "soc", name: "SOC (Pusat Respons)", std: ["nist", "iso27001"], tipe: "bp",
    ref: "NIST CSF RS.MA, RS.MI; SP 800-61r3; ISO 27001 A.5.26, A.5.29",
    desc: "Mendeteksi, mengisolasi, dan memberantas insiden. Menjaga keamanan tetap ketat saat darurat." },
  { id: "06", key: "vendor", name: "Vendor & Cloud", std: ["iso22301"], tipe: "wajib",
    ref: "ISO 22301 8.1, 8.6",
    desc: "Layanan pihak ketiga. Kemampuan BC vendor kritikal wajib dievaluasi." },
  { id: "07", key: "comms", name: "Menara Komunikasi", std: ["iso22301", "nist"], tipe: "wajib",
    ref: "ISO 22301 8.4.3; NIST CSF RS.CO, RC.CO",
    desc: "Peringatan internal, notifikasi regulator dan pelanggan, serta pembaruan publik yang disetujui." },
];

export const SCENARIOS = {
  normal: { name: "Uji Kesiapan", sub: "tanpa insiden", base: 40, hit: ["dc"],
    desc: "Perkiraan bila data center utama padam hari ini." },
  ransom: { name: "Ransomware", sub: "serangan siber", base: 36, hit: ["dc", "vault", "hq"],
    desc: "Server dan sebagian backup dienkripsi penyerang." },
  banjir: { name: "Banjir DC", sub: "bencana fisik", base: 48, hit: ["dc"],
    desc: "Data center utama terendam dan mati total." },
  vendor: { name: "Cloud Padam", sub: "pihak ketiga", base: 24, hit: ["vendor"],
    desc: "Penyedia cloud pembayaran tidak bisa diakses." },
};

// tipe: wajib = ISO 22301 klausul shall; soa = Annex A ISO 27001; bp = best practice
export const LEVERS = [
  { key: "bia", label: "Kemutakhiran BIA", tipe: "wajib", ref: "ISO 22301 8.2.2", min: 0, max: 100, step: 5, unit: "%" },
  { key: "latihan", label: "Latihan BCP per tahun", tipe: "wajib", ref: "ISO 22301 8.5", min: 0, max: 4, step: 1, unit: "x" },
  { key: "vendor", label: "Evaluasi BC vendor", tipe: "wajib", ref: "ISO 22301 8.6", min: 0, max: 100, step: 5, unit: "%" },
  { key: "komunikasi", label: "Prosedur komunikasi krisis", tipe: "wajib", ref: "ISO 22301 8.4.3", min: 0, max: 100, step: 5, unit: "%" },
  { key: "dr", label: "Kesiapan DR site", tipe: "soa", ref: "ISO 27001 A.5.30, A.8.14", min: 0, max: 100, step: 5, unit: "%" },
  { key: "backupJam", label: "Jeda antar-backup", tipe: "soa", ref: "ISO 27001 A.8.13", min: 1, max: 48, step: 1, unit: " jam", invert: true },
  { key: "darurat", label: "Keamanan saat darurat", tipe: "soa", ref: "ISO 27001 A.5.29", min: 0, max: 100, step: 5, unit: "%" },
  { key: "offline", label: "Backup terisolasi (offline)", tipe: "bp", ref: "NIST CSF PR.DS-11, RC.RP-03", min: 0, max: 100, step: 5, unit: "%" },
];

export const DEFAULTS = { bia: 40, latihan: 0, vendor: 30, komunikasi: 35, dr: 30, backupJam: 24, darurat: 30, offline: 20 };
export const PRESET_TANGGUH = { bia: 95, latihan: 4, vendor: 90, komunikasi: 90, dr: 100, backupJam: 1, darurat: 95, offline: 100 };

const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length;

export function backupScore(p) {
  const f = p.backupJam <= 1 ? 100 : p.backupJam <= 4 ? 80 : p.backupJam <= 12 ? 55 : p.backupJam <= 24 ? 35 : 15;
  return Math.round(0.6 * f + 0.4 * p.offline);
}

export function evaluate(p, scKey) {
  const sc = SCENARIOS[scKey];
  const lat = (p.latihan / 4) * 100;
  let rto;
  if (scKey === "vendor") {
    rto = sc.base * (1 - 0.65 * p.vendor / 100) * (1 - 0.25 * p.dr / 100);
  } else {
    rto = sc.base * (1 - 0.8 * p.dr / 100);
  }
  rto *= 1 - 0.3 * p.latihan / 4;
  if (p.bia < 50) rto *= 1.3;
  if (scKey === "ransom") {
    rto *= 1 + 0.6 * (1 - p.darurat / 100);
    rto += 12 * (1 - p.offline / 100);
  }
  if (p.komunikasi < 50) rto += 1;
  rto = Math.max(1, Math.round(rto * 10) / 10);

  let rpo = p.backupJam;
  if (scKey === "ransom") rpo += Math.round(24 * (1 - p.offline / 100));
  if (scKey === "banjir") rpo += Math.round(12 * (1 - p.offline / 100));
  if (scKey === "vendor") rpo = Math.max(0.5, Math.round(p.backupJam * 0.5 * 10) / 10);

  const rtoOk = rto <= TARGET.rto, rpoOk = rpo <= TARGET.rpo;
  const bScore = backupScore(p);
  const scores = {
    iso22301: Math.round(avg([p.bia, lat, p.vendor, p.komunikasi, rtoOk ? 100 : rto <= TARGET.mtpd ? 55 : 20])),
    iso27001: Math.round(avg([p.dr, bScore, p.darurat, rpoOk ? 100 : 40])),
    nist: Math.round(avg([p.offline, p.darurat, p.komunikasi, lat, rtoOk ? 100 : 45])),
  };
  const total = Math.round(avg([scores.iso22301, scores.iso27001, scores.nist]));
  const grade = total >= 85 ? "A" : total >= 70 ? "B" : total >= 55 ? "C" : total >= 40 ? "D" : "E";

  const health = {
    hq: Math.round(avg([p.bia, lat])),
    dc: Math.round(avg([p.darurat, p.dr])),
    dr: p.dr,
    vault: bScore,
    soc: Math.round(avg([p.darurat, lat])),
    vendor: p.vendor,
    comms: p.komunikasi,
  };

  const f = [];
  if (p.bia < 50) f.push({ lv: "nc", t: "BIA tidak mutakhir, jadi RTO dan prioritas pemulihan tidak bisa dipercaya.", ref: "ISO 22301 8.2.2" });
  if (p.latihan === 0) f.push({ lv: "nc", t: "Tidak ada latihan BCP dalam setahun.", ref: "ISO 22301 8.5" });
  if (!rtoOk) f.push({ lv: "nc", t: `Perkiraan pulih ${rto} jam melewati RTO ${TARGET.rto} jam${rto > TARGET.mtpd ? ", bahkan melewati MTPD 24 jam" : ""}. Strategi belum memenuhi hasil BIA.`, ref: "ISO 22301 8.3; ISO 27001 A.5.30" });
  if (!rpoOk) f.push({ lv: "nc", t: `Data hilang ${rpo} jam melewati RPO ${TARGET.rpo} jam.`, ref: "ISO 22301 8.3; ISO 27001 A.8.13" });
  if (p.vendor < 50) f.push({ lv: "nc", t: "Kemampuan BC vendor kritikal belum dievaluasi.", ref: "ISO 22301 8.6" });
  if (p.komunikasi < 50) f.push({ lv: "nc", t: "Prosedur peringatan dan komunikasi krisis lemah.", ref: "ISO 22301 8.4.3" });
  if (p.darurat < 50) f.push({ lv: "nc", t: "Belum ada rencana menjaga keamanan saat gangguan (bila A.5.29 dipilih di SoA).", ref: "ISO 27001 A.5.29" });
  if (p.offline < 50) f.push({ lv: "ofi", t: "Belum ada salinan backup terisolasi. Bukan pelanggaran ISO, tapi berisiko saat ransomware.", ref: "NIST CSF PR.DS-11, RC.RP-03" });
  if (p.latihan > 0 && p.latihan < 2) f.push({ lv: "ofi", t: "Latihan hanya sekali setahun. Pertimbangkan skenario siber tersendiri.", ref: "NIST SP 800-184" });
  if (f.length === 0) f.push({ lv: "ok", t: "Tidak ada temuan. Simpan bukti latihan dan uji restore untuk auditor.", ref: "ISO 22301 9.2" });

  return { rto, rpo, rtoOk, rpoOk, mtpdOk: rto <= TARGET.mtpd, scores, total, grade, health, findings: f, hit: sc.hit };
}
