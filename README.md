# 028 · BCP Cyber

Bahan belajar audit Business Continuity (BCP) untuk risiko siber, berdasarkan ISO dan NIST, untuk pemula.

## Isi
- `index.html` — **BCP Quest**, web game statis (HTML/CSS/JS murni, tanpa build). Empat bab:
  0. Kamus Awam (istilah BCP dengan analogi sederhana)
  1. Wajib atau Best Practice? (kuis sortir requirement)
  2. Simulasi Ransomware (jadi koordinator BCM, kejar RTO/RPO)
  3. Mode Auditor (nilai bukti: sesuai, ketidaksesuaian, atau peluang perbaikan)
- `simulasi-3d.html` — **Bab 4: Maket Kota Tangguh 3D** (three.js). Tujuh zona (kantor pusat, data center, DR site, brankas backup, SOC, vendor/cloud, menara komunikasi), slider kebijakan bertanda Wajib / Annex A / Best practice, empat skenario (uji kesiapan, ransomware, banjir DC, cloud padam), skor ISO 22301 / ISO 27001 / NIST CSF, dan temuan audit otomatis. Kode: `js/model.js` (model skor), `js/kota3d.js` (scene), `css/kota3d.css`.
- `vendor/three/` — three.js r170 (MIT), disalin supaya situs tidak bergantung pada CDN.
- `analisis-requirement.md` — pemetaan requirement wajib (ISO 22301:2019, ISO/IEC 27001:2022) vs best practice (ISO/IEC 27031:2025, NIST SP 800-34 Rev.1, NIST CSF 2.0, NIST SP 800-184, NIST SP 800-61 Rev.3).

## Menjalankan
- Online: GitHub Pages, branch `main`, folder root.
- Lokal: buka `index.html` langsung di browser. Progres tersimpan di localStorage browser.

## Catatan
Isi requirement ISO diparafrasekan, bukan kutipan teks resmi. Perusahaan dan kota dalam simulasi fiktif. Angka di maket 3D adalah model edukatif, bukan perhitungan risiko sungguhan.
