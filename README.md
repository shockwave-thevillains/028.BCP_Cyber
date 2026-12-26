# 028 · BCP Cyber

Bahan belajar audit Business Continuity (BCP) untuk risiko siber, berdasarkan ISO dan NIST, untuk pemula.

## Isi
- `index.html` — **BCP Quest**, web game statis (HTML/CSS/JS murni, tanpa build). Empat bab:
  0. Kamus Awam (istilah BCP dengan analogi sederhana)
  1. Wajib atau Best Practice? (kuis sortir requirement)
  2. Simulasi Ransomware (jadi koordinator BCM, kejar RTO/RPO)
  3. Mode Auditor (nilai bukti: sesuai, ketidaksesuaian, atau peluang perbaikan)
- `simulasi-3d.html` — **Bab 4: Maket BCP Siber 3D** untuk perusahaan aplikasi digital **fiktif** (PT Aplikasi Kita). Sembilan zona aset (kantor pusat, cloud region utama dan cadangan, brankas backup, API gateway, CI/CD & rilis aplikasi, SOC, vendor pembayaran & OTP, layanan pelanggan), panel kiri berisi proses kritis hasil BIA beserta RTO/RPO/MTPD, panel kanan berisi enam skenario (ransomware, region padam, DDoS, rilis gagal, kebocoran data, vendor gagal), sebelas kebijakan bertanda Wajib / Annex A / Best practice, skor ISO 22301 / ISO 27001 / NIST CSF, dan temuan audit otomatis. Tab **Backup & Restore** berisi uji restore yang bisa dijalankan dan checklist 25 bukti audit backup. **Mode Misi**: pimpin tujuh personel (IC, SOC, Admin Backup, DBA, Engineer Cloud/DR, Humas & CS, Petugas Pelindungan Data) yang berjalan antar zona saat ransomware, dengan jam T+, kejadian acak, keputusan darurat, dan laporan pasca-insiden yang memetakan tiap langkah ke ISO/NIST/UU PDP (`js/misi.js`, `css/misi.css`). Kode: `js/app-model.js`, `js/app3d.js`, `js/backup-audit.js`, `css/app3d.css`.
- `kota-tangguh.html` — versi maket sebelumnya (kota diorama), tetap disimpan. Kode: `js/model.js`, `js/kota3d.js`, `css/kota3d.css`.
- `vendor/three/` — three.js r170 (MIT), disalin supaya situs tidak bergantung pada CDN.
- `analisis-requirement.md` — pemetaan requirement wajib (ISO 22301:2019, ISO/IEC 27001:2022) vs best practice (ISO/IEC 27031:2025, NIST SP 800-34 Rev.1, NIST CSF 2.0, NIST SP 800-184, NIST SP 800-61 Rev.3).

## Menjalankan
- Online: GitHub Pages, branch `main`, folder root.
- Lokal: buka `index.html` langsung di browser. Progres tersimpan di localStorage browser.

## Catatan
Isi requirement ISO diparafrasekan, bukan kutipan teks resmi. Perusahaan dan kota dalam simulasi fiktif. Angka di maket 3D adalah model edukatif, bukan perhitungan risiko sungguhan.
