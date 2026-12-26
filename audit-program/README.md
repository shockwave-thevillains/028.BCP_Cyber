# Audit Program BCP Cyber (ISO dan NIST)

Template audit program generik untuk mengaudit kelangsungan usaha dengan fokus risiko siber. Tidak memuat data klien.

## File
- `audit-program-bcp-cyber.xlsx` — versi kerja. Sheet: Petunjuk, Audit Program (80 langkah uji, header beku, filter, daftar pilihan status), Daftar PBC (36 dokumen), Pemetaan ISO-NIST, Template Temuan (lima unsur + contoh fiktif), Ringkasan (dihitung otomatis), Glosarium, Sumber dan Batasan.
- `audit-program-bcp-cyber.pdf` — versi cetak lanskap A4, 22 halaman.
- `src/` — skrip Python yang membuat kedua file (`ap_data.py` berisi seluruh isi; `build_xlsx.py`, `build_pdf.py`). Ubah isi di `ap_data.py`, lalu jalankan `python3 src/build_xlsx.py out.xlsx` dan `python3 src/build_pdf.py out.pdf` (butuh openpyxl dan reportlab).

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
| **Total** | **80** (44 Wajib, 23 Wajib-SoA, 13 Best practice) |

Langkah F01–F19 sejalan dengan checklist bukti B1–B25 di tab Backup & Restore maket 3D dan bagian 8 `analisis-requirement.md`.

## Rujukan
ISO 22301:2019 klausul 4–10; ISO/IEC 27001:2022 klausul 4–10 dan Annex A 5.19–5.31, 5.33, 5.37, 8.2, 8.5, 8.9, 8.10, 8.13, 8.14, 8.16, 8.24; ISO/IEC 27031:2025; NIST SP 800-34 Rev.1; NIST CSF 2.0 (GV, ID.IM, PR.DS-11, PR.IR, RS, RC); NIST SP 800-53 Rev.5 keluarga CP; NIST SP 800-184; NIST SP 800-61 Rev.3.

## Batasan
- Teks ISO diparafrasekan. Nomor klausul dan judul kontrol dicek, tetapi kata per kata belum dicocokkan dengan teks resmi (berbayar). Cocokkan sebelum menulis temuan.
- Teks subkategori NIST CSF 2.0 dan judul kontrol SP 800-53 CP yang dirujuk sudah dicek.
- NIST wajib hanya bagi instansi federal AS; di Indonesia berlaku sebagai best practice kecuali diminta regulator atau kontrak.
- Pasal UU PDP dan regulasi sektoral (OJK, BI) belum dicocokkan atau dipetakan.
- Ukuran sampel adalah praktik umum audit TI, bukan dari ISO/NIST.
