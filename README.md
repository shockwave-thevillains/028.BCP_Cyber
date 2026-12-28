# 028 · BCP Cyber

Bahan belajar audit Business Continuity (BCP) untuk risiko siber, berdasarkan ISO dan NIST, untuk pemula.

## Isi
- `audit-program/` — **Audit Program BCP Cyber** (Excel + PDF): 90 langkah uji dalam 13 area berbasis ISO 22301, ISO/IEC 27001, ISO/IEC 27031, NIST dan regulasi Indonesia (UU PDP, PP 71/2019, PP 80/2019, BI, OJK, BSSN), dengan daftar PBC, pemetaan ISO-NIST, pemetaan regulasi per sektor dan matriks notifikasi (`audit-program/regulasi-indonesia.md`), kit latihan tabletop siap pakai (`audit-program/tabletop/`), template kerja auditee untuk BIA, RTO/RPO, uji restore dan DRP (`audit-program/template-auditee/`), template laporan audit Word yang terhubung dengan register temuan (`audit-program/laporan-audit/`), template temuan lima unsur, glosarium dan ringkasan otomatis. Fokus khusus backup dan restore (19 langkah).
- `belajar.html` — **Jalur Belajar dari Nol** (mulai di sini kalau baru belajar). Level 0–5: apa itu BCP cyber, BIA dan angka waktu (dengan kalkulator RPO), strategi backup dan restore, wajib vs best practice dengan peta hubungan standar, contoh satu siklus audit BCP penuh, dan latihan menulis temuan lima unsur dengan umpan balik. Ditambah kartu hafalan metode Leitner, lencana, dan progres yang tersimpan di browser. Kode: `js/belajar.js`, `js/belajar-data.js`, `css/belajar.css`.
- `js/kamus.js` + `js/glosarium.js` — kamus 36 istilah dengan analogi, tersedia sebagai tombol 📖 di semua halaman dan sebagai popover pada istilah bergaris titik-titik.
- `js/tur.js` — tur terpandu 6 langkah saat pertama membuka maket 3D (bisa diulang lewat tombol ?).
- `index.html` — **BCP Quest**, web game statis (HTML/CSS/JS murni, tanpa build). Empat bab:
  0. Kamus Awam (istilah BCP dengan analogi sederhana)
  1. Wajib atau Best Practice? (kuis sortir requirement)
  2. Simulasi Ransomware (jadi koordinator BCM, kejar RTO/RPO)
  3. Mode Auditor (nilai bukti: sesuai, ketidaksesuaian, atau peluang perbaikan)
- `simulasi-3d.html` — **Bab 4: Maket BCP Siber 3D** untuk perusahaan aplikasi digital **fiktif** (PT Aplikasi Kita). Sembilan zona aset (kantor pusat, cloud region utama dan cadangan, brankas backup, API gateway, CI/CD & rilis aplikasi, SOC, vendor pembayaran & OTP, layanan pelanggan), panel kiri berisi proses kritis hasil BIA beserta RTO/RPO/MTPD, panel kanan berisi enam skenario (ransomware, region padam, DDoS, rilis gagal, kebocoran data, vendor gagal), sebelas kebijakan bertanda Wajib / Annex A / Best practice, skor ISO 22301 / ISO 27001 / NIST CSF, dan temuan audit otomatis. Tab **Backup & Restore** berisi uji restore yang bisa dijalankan dan checklist 25 bukti audit backup. **Mode Misi**: pimpin tujuh personel (IC, SOC, Admin Backup, DBA, Engineer Cloud/DR, Humas & CS, Petugas Pelindungan Data) yang berjalan antar zona saat ransomware, dengan jam T+, kejadian acak, keputusan darurat, dan laporan pasca-insiden yang memetakan tiap langkah ke ISO/NIST/UU PDP (`js/misi.js`, `css/misi.css`). Kode: `js/app-model.js`, `js/app3d.js`, `js/backup-audit.js`, `css/app3d.css`.
- `alur-insiden.html` — **Bab 5: Penjelajah Alur Insiden**. Lima skenario pada perusahaan fiktif yang sama: ransomware, cloud region padam, kebocoran data dengan hitungan 3×24 jam UU PDP Pasal 46, vendor pembayaran gagal, dan rilis aplikasi yang memicu crash. Tiap skenario dipecah menjadi langkah bernomor (deteksi, eskalasi, aktivasi BCP, penahanan, komunikasi, pemulihan, kembali normal, tinjauan). Diagram peta dan diagram urutan menganimasikan siapa bergerak ke mana; panel kanan menjelaskan langkah dengan bahasa awam, fakta kunci, dan "yang dicek auditor"; linimasa di bawah terisi baris demi baris (waktu, dari, ke, jenis, kejadian, rujukan ISO/NIST/UU PDP) dengan tombol putar, jeda, maju, mundur, kecepatan, dan ulang. Diakhiri dua soal cek pemahaman per skenario. Pendekatan (bukan isi atau tampilan) terinspirasi dari penjelajah protokol jaringan interaktif. Kode: `js/alur.js`, `js/alur-data.js`, `css/alur.css`.
- `kota-tangguh.html` — versi maket sebelumnya (kota diorama), tetap disimpan. Kode: `js/model.js`, `js/kota3d.js`, `css/kota3d.css`.
- `vendor/three/` — three.js r170 (MIT), disalin supaya situs tidak bergantung pada CDN.
- `analisis-requirement.md` — pemetaan requirement wajib (ISO 22301:2019, ISO/IEC 27001:2022) vs best practice (ISO/IEC 27031:2025, NIST SP 800-34 Rev.1, NIST CSF 2.0, NIST SP 800-184, NIST SP 800-61 Rev.3).

## Menjalankan
- Online: GitHub Pages, branch `main`, folder root.
- Lokal: buka `index.html` langsung di browser. Progres tersimpan di localStorage browser.

## Catatan
Isi requirement ISO diparafrasekan, bukan kutipan teks resmi. Perusahaan dan kota dalam simulasi fiktif. Angka di maket 3D adalah model edukatif, bukan perhitungan risiko sungguhan.

## Dasar desain pembelajaran
- **Scaffolding dan worked example**: tiap level mulai dari penjelasan dan contoh yang dikerjakan langkah demi langkah, dengan pertanyaan "kenapa langkah ini perlu?" (self-explanation), lalu dukungan dikurangi di latihan menulis temuan. Contoh yang dikerjakan membantu pemula karena mengurangi beban memori kerja dibanding coba-coba (lihat ringkasan MIT Teaching + Learning Lab tentang worked examples).
- **Latihan mengingat dan jeda berulang**: kuis tiap level dan kartu hafalan Leitner. Dunlosky dkk. (2013) menilai practice testing dan distributed practice sebagai teknik belajar dengan utilitas tertinggi.
- **Siklus BCM**: mengikuti enam praktik profesional BCI Good Practice Guidelines 7.0.
- **Format temuan**: kriteria, kondisi, penyebab, akibat, rekomendasi. Definisi temuan, kriteria, dan akar penyebab merujuk glosarium IIA Global Internal Audit Standards (2024).

## Tema terang dan gelap
Setiap halaman punya tombol 🌙 Gelap / ☀️ Terang di bagian atas. Pilihan disimpan di browser (`localStorage`, kunci `bcp_tema`) dan berlaku di semua halaman; bawaannya terang. Kode: `js/tema.js` (dimuat di `<head>` supaya tidak berkedip) dan `css/tema.css` (nilai warna gelap). Warna terang di CSS lama ditulis sebagai `var(--x-…, #warna-asli)`, jadi tampilan terang tidak berubah. Di maket 3D, tema gelap juga menggelapkan latar adegan.
