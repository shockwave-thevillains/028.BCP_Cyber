# Audit Program BCP Cyber (ISO, NIST dan regulasi Indonesia)

Template audit program generik untuk mengaudit kelangsungan usaha dengan fokus risiko siber. Tidak memuat data klien.

## File
- `audit-program-bcp-cyber.xlsx` — versi kerja. Sheet: Petunjuk, Audit Program (90 langkah uji, header beku, filter, daftar pilihan status), Daftar PBC (42 dokumen), Pemetaan ISO-NIST, Regulasi Indonesia (penentuan sektor + register 26 baris), Matriks Notifikasi (batas waktu lapor + hitung selisih jam), Template Temuan (lima unsur + contoh fiktif), Register Temuan (peringkat risiko otomatis dari dampak x kemungkinan), Data Laporan (angka untuk laporan dan usulan kesimpulan), Ringkasan (dihitung otomatis), Glosarium, Sumber dan Batasan.
- `audit-program-bcp-cyber.pdf` — versi cetak lanskap A4, 31 halaman.
- `tabletop/` — kit latihan tabletop: tiga skenario (ransomware, kebocoran data lewat vendor, region cloud padam), 25 inject, versi fasilitator dan peserta, lembar evaluator, log keputusan, hot wash, AAR/IP, umpan balik, daftar hadir. Lihat `tabletop/README.md`.
- `template-auditee/` — template kerja auditee: Skala Dampak, BIA dengan MTPD otomatis, kalkulator RTO/RPO per sistem, laporan uji restore dengan status RTO/RPO otomatis, kerangka DRP (sheet dan `kerangka-drp.md`). Lihat `template-auditee/README.md`.
- `laporan-audit/` — template laporan audit Word (ringkasan eksekutif sampai rencana tindak lanjut) dan pratinjau PDF, terhubung dengan sheet Register Temuan dan Data Laporan. Lihat `laporan-audit/README.md`.
- `kpi-kri-bcms.md` — 12 KPI dan 6 KRI untuk memantau BCMS siber (definisi, rumus, sumber bukti, ambang usulan praktik baik, rujukan ISO 22301 9.1/8.6 dan NIST CSF 2.0) plus 5 langkah uji audit klausul 9.1 yang melengkapi langkah L02.
- `regulasi-indonesia.md` — pemetaan regulasi Indonesia dalam bentuk bacaan: penentuan sektor (PSE umum, e-commerce, pembayaran BI, pinjaman daring OJK), register pasal, matriks notifikasi, sumber dan batasan.
- `src/` — skrip Python yang membuat file di atas (`ap_data.py` dan `ap_regulasi.py` berisi seluruh isi; `build_xlsx.py`, `build_pdf.py`, `build_md_regulasi.py`). Ubah isi di `ap_data.py`, lalu jalankan `python3 src/build_xlsx.py out.xlsx` dan `python3 src/build_pdf.py out.pdf` (butuh openpyxl dan reportlab).

## Langkah uji per area
| Area | Langkah |
|---|---|
| A. Tata kelola, konteks dan ruang lingkup | 7 |
| B. Perencanaan dan dukungan BCMS | 6 |
| C. Business Impact Analysis (BIA) | 5 |
| D. Penilaian risiko gangguan | 4 |
| E. Strategi, solusi dan kesiapan ICT | 6 |
| F. Backup dan restore (fokus) | 19 |
| G. Respons insiden dan jembatan ke BCP | 7 |
| H. Rencana BC, komunikasi dan keamanan saat gangguan | 6 |
| I. Pemulihan dan kembali normal | 5 |
| J. Latihan dan pengujian | 5 |
| K. Pemasok, outsourcing dan cloud | 4 |
| L. Evaluasi, audit internal, tinjauan dan perbaikan | 6 |
| M. Kepatuhan regulasi Indonesia | 10 |
| **Total** | **90** (54 Wajib, 23 Wajib-SoA, 13 Best practice) |

Langkah F01–F19 sejalan dengan checklist bukti B1–B25 di tab Backup & Restore maket 3D dan bagian 8 `analisis-requirement.md`.

## Rujukan
UU 27/2022 (PDP) dan PP 33/2026; PP 71/2019; PP 80/2019; Peraturan BSSN 8/2020; PBI 23/6/PBI/2021, PBI 10/2025 jo. PADG 32/2025, PBI 2/2024, PADG 24/2024 jo. PADG 29/2026; POJK 40/2024, POJK 4/POJK.05/2021, SEOJK 22/SEOJK.05/2021, POJK 42/2024, SEOJK 19/SEOJK.06/2025; ISO 22301:2019 klausul 4–10; ISO/IEC 27001:2022 klausul 4–10 dan Annex A 5.19–5.31, 5.33, 5.37, 8.2, 8.5, 8.9, 8.10, 8.13, 8.14, 8.16, 8.24; ISO/IEC 27031:2025; NIST SP 800-34 Rev.1; NIST CSF 2.0 (GV, ID.IM, PR.DS-11, PR.IR, RS, RC); NIST SP 800-53 Rev.5 keluarga CP; NIST SP 800-184; NIST SP 800-61 Rev.3.

## Batasan
- Teks ISO diparafrasekan. Nomor klausul dan judul kontrol dicek, tetapi kata per kata belum dicocokkan dengan teks resmi (berbayar). Cocokkan sebelum menulis temuan.
- Teks subkategori NIST CSF 2.0 dan judul kontrol SP 800-53 CP yang dirujuk sudah dicek.
- NIST wajib hanya bagi instansi federal AS; di Indonesia berlaku sebagai best practice kecuali diminta regulator atau kontrak.
- Pasal regulasi Indonesia dibaca dari salinan resmi lewat ekstraksi teks dan diparafrasekan; cocokkan kata per kata sebelum dikutip. Pasal PP 33/2026 dibaca dari salinan teks di situs non-pemerintah. Status PBI 23/6/PBI/2021 dan POJK 4/POJK.05/2021 dicek 29 Desember 2026: keduanya tercatat Berlaku di JDIH BPK tanpa pencabut atau pengubah; PBI 10/2025 menurut JDIH BPK hanya mencabut PBI 22/23/PBI/2020, tetapi teks ketentuan penutupnya belum terbaca, jadi pasal PBI 23/6/PBI/2021 yang tergantikan belum pasti. POJK 30/2025 (ITSK), regulasi bank dan Perpres 82/2022 belum dipetakan.
- Ukuran sampel adalah praktik umum audit TI, bukan dari ISO/NIST.
