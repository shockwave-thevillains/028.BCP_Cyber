# Ringkasan Pekerjaan · 028 BCP Cyber

Ringkasan semua yang sudah dibangun di repo ini (26–28 Desember 2026). Semua isi generik dan fiktif; tidak ada data klien.

## Yang dibangun

### Analisis
- `analisis-requirement.md` — pemetaan requirement **wajib** (ISO 22301:2019 klausul 4–10, ISO/IEC 27001:2022 A.5.29, A.5.30, A.8.13, A.8.14) vs **best practice** (ISO/IEC 27031:2025, NIST SP 800-34 Rev.1, NIST CSF 2.0, NIST SP 800-184, NIST SP 800-61 Rev.3), plus bagian 8 khusus backup dan restore (25 poin bukti).

### Situs belajar dan web game (GitHub Pages, root `main`)
- `index.html` — **BCP Quest**: Bab 0 Kamus Awam, Bab 1 Wajib atau Best Practice?, Bab 2 Simulasi Ransomware, Bab 3 Mode Auditor, kartu "Mulai dari sini".
- `simulasi-3d.html` — **Bab 4: Maket BCP Siber 3D** untuk PT Aplikasi Kita (fiktif): 9 zona aset, panel BIA (6 proses dengan RTO/RPO/MTPD), 6 skenario, 11 kebijakan, skor ISO/NIST, temuan otomatis, tab **Backup & Restore** (uji restore + checklist 25 bukti B1–B25), **Mode Misi** dengan 7 personel dan laporan pasca-insiden, tur terpandu.
- `alur-insiden.html` — **Bab 5: Penjelajah Alur Insiden**: 5 skenario langkah demi langkah, diagram peta dan urutan, linimasa dengan kontrol putar, rujukan ISO/NIST/UU PDP, kuis.
- `belajar.html` — **Jalur Belajar** Level 0–5: kalkulator RPO, peta standar, contoh siklus audit, latihan menulis temuan lima unsur, kartu hafalan Leitner.
- `kota-tangguh.html` — versi maket kota diorama sebelumnya.
- Pendukung: kamus 36 istilah (`js/kamus.js`, `js/glosarium.js`), tema terang/gelap di semua halaman (`js/tema.js`, `css/tema.css`), three.js r170 lokal (`vendor/three/`).

### Paket audit (`audit-program/`)
- `audit-program-bcp-cyber.xlsx` + `.pdf` — **90 langkah uji** dalam 13 area (A–M, area M = regulasi Indonesia), 42 item PBC, pemetaan ISO-NIST, register temuan berperingkat risiko, data laporan otomatis.
- `kpi-kri-bcms.md` — **18 indikator** (12 KPI, 6 KRI) pemantauan BCMS siber untuk klausul 9.1, ambang berlabel usulan praktik baik, dan 5 langkah uji audit 9.1 (30 Des 2026).
- `regulasi-indonesia.md` — pemetaan UU PDP, PP 71/2019, PP 80/2019, PP 33/2026, PBI 2/2024, PBI 10/2025 jo. PADG 32/2025, PBI 23/6/2021, POJK 4/2021, POJK 40/2024, BSSN; matriks notifikasi insiden per sektor.
- `tabletop/` — kit latihan tabletop: Excel 11 sheet, PDF fasilitator dan PDF peserta, 3 skenario (ransomware, vendor bocor, region padam).
- `template-auditee/` — template kerja auditee: skala dampak, BIA dengan MTPD otomatis, kalkulator RTO/RPO, laporan uji restore, kerangka DRP.
- `laporan-audit/` — template laporan audit Word + pratinjau PDF, terhubung dengan register temuan.
- `src/` — skrip Python pembuat semua berkas di atas.

## Keputusan penting
- Isi standar ISO **diparafrasekan**, bukan kutipan teks resmi.
- Perusahaan, kota, dan angka simulasi **fiktif** karena repo publik.
- Pembagian tegas **Wajib / Wajib-SoA / Best practice** di semua bahan.
- Situs statis tanpa build dan tanpa CDN supaya jalan di github.io dan lokal.
- Tema bawaan terang; tema gelap pilihan dan diingat browser.
- Desain belajar berbasis worked example, practice testing dan spaced repetition (Dunlosky dkk. 2013), siklus BCI GPG 7.0, format temuan merujuk glosarium IIA GIAS 2024.

## Masih terbuka (menunggu Master)
- **Sektor klien** belum disebut, jadi pemetaan regulasi masih per sektor umum.
- **PBI 23/6/2021**: tercatat Berlaku (BI, JDIH BPK, dicek 29 Des 2026); PBI 10/2025 hanya mencabut PBI 22/23/2020 menurut JDIH BPK, tetapi teks ketentuan penutupnya belum terbaca, jadi pasal yang tergantikan belum pasti. **POJK 4/POJK.05/2021**: Berlaku, tanpa pengganti (JDIH BPK).
- Tanggal berlaku PP 33/2026 (16 Januari 2027) masih dari sumber sekunder.
- Teks ISO belum dicocokkan dengan dokumen resmi (berbayar).
- Tampilan di Android dan sebagian render 3D belum diuji langsung; uji dilakukan dengan Node dan DOM tiruan.
