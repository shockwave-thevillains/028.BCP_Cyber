# Template Laporan Audit BCP Cyber

Template laporan untuk hasil audit program BCP cyber. Generik; contoh isi fiktif ditandai CONTOH.

## File
- `template-laporan-audit-bcp-cyber.docx` — template Word yang bisa diedit. Isi: sampul dengan klasifikasi RAHASIA, daftar distribusi dan riwayat dokumen, (1) ringkasan eksekutif: kesimpulan keseluruhan dengan empat tingkat, jumlah temuan per peringkat, tabel kemampuan pulih layanan kritis (RTO/RPO target vs terbukti), temuan utama, status kepatuhan regulasi, tindakan prioritas; (2) latar belakang, tujuan, ruang lingkup, kriteria, metodologi, batasan; (3) cara memberi peringkat (matriks dampak x kemungkinan, batas tindak lanjut, klasifikasi mayor/minor/OFI/temuan regulasi); (4) temuan rinci lima unsur; (5) hal yang sudah berjalan baik; (6) rencana tindak lanjut; (7) ringkasan per area A-M; (8) pengesahan; lampiran A-E.
- `template-laporan-audit-bcp-cyber.pdf` — pratinjau 7 halaman dari file Word.
- Dibuat dari `../src/build_laporan.py` dengan `python3 src/build_laporan.py laporan-audit`.

## Dari Excel ke laporan
Di `../audit-program-bcp-cyber.xlsx` ada dua sheet baru:
- **Register Temuan**: satu baris per temuan, isi dampak dan kemungkinan 1-3. Skor, peringkat risiko (Tinggi/Sedang/Rendah) dan batas tindak lanjut usulan dihitung otomatis. Kolomnya sama dengan unsur temuan di bagian 4 laporan.
- **Data Laporan**: jumlah temuan per peringkat dan status, per klasifikasi, per area A-M (langkah, sudah diuji, sesuai, temuan, temuan Tinggi), dan usulan kesimpulan keseluruhan.

| Bagian laporan | Sumber di Excel |
|---|---|
| 1.1 Kesimpulan keseluruhan | Data Laporan, sel A17 (usulan) |
| 1.2 Jumlah temuan | Data Laporan, baris 5-8 |
| 1.3 Kemampuan pulih | template-auditee: Kalkulator RTO-RPO dan Laporan Uji Restore |
| 1.5 Kepatuhan regulasi | Audit Program area M dan sheet Regulasi Indonesia |
| 4 Temuan rinci, 6 Rencana tindak lanjut | Register Temuan |
| 7 Ringkasan per area | Data Laporan, baris 30-42 |
| Lampiran A-C | Audit Program, Daftar PBC, Regulasi Indonesia |

## Batasan
- Matriks peringkat dampak x kemungkinan, batas tindak lanjut (3/6/12 bulan) dan aturan usulan kesimpulan adalah praktik umum audit internal, bukan ketentuan ISO atau IIA. Sesuaikan dengan kebijakan unit audit.
- Unsur temuan (kriteria, kondisi, penyebab, akibat, rekomendasi) mengikuti praktik umum; definisi temuan dan kriteria merujuk glosarium IIA Global Internal Audit Standards 2024. Teks Standard 14.3-15.1 tidak berhasil dibaca di sesi ini.
- Jangan menyimpan laporan berisi data klien di repo publik.
