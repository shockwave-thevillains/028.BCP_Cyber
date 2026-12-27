# Template Kerja Auditee BCP Cyber

Template untuk auditee (pemilik proses, TI, tim BCM) supaya tahu bentuk bukti yang diminta auditor. Generik; baris abu-abu bertanda CONTOH berisi data fiktif (PT Aplikasi Kita) yang bisa dihapus.

## File
- `template-kerja-auditee.xlsx`:
  - **Petunjuk**: urutan pengisian, definisi MTPD/RTO/RPO/MBCO, langkah audit yang memakai tiap sheet.
  - **Skala Dampak**: arti nilai 1-5 untuk keuangan, operasional, pelanggan, reputasi, hukum dan regulasi, plus ambang "tidak dapat diterima" (contoh, sesuaikan).
  - **BIA**: dampak tiap proses pada 1 jam, 4 jam, 8 jam, 24 jam, 72 jam dan 1 minggu. MTPD dihitung otomatis dari titik waktu pertama dampak mencapai ambang; RTO dicek harus lebih kecil dari MTPD. Kolom dependensi (sistem, data, vendor, SDM, lokasi), cara manual sementara, persetujuan pemilik.
  - **Kalkulator RTO-RPO**: per sistem, jumlahkan waktu deteksi, mobilisasi, penyiapan infrastruktur, restore (ukuran data dibagi kecepatan restore), verifikasi dan pengalihan trafik, lalu bandingkan dengan RTO. Kehilangan data terburuk (interval backup + jeda) dibandingkan dengan RPO.
  - **Laporan Uji Restore**: informasi uji, kronologi per tahap dengan durasi otomatis, status terhadap RTO dan RPO, tujuh pemeriksaan verifikasi, masalah dan tindak lanjut, kesimpulan.
  - **Kerangka DRP**: 11 bagian minimum DRP dengan rujukan, untuk diperiksa ada atau tidak di dokumen auditee.
- `kerangka-drp.md`: template isian DRP untuk satu sistem dengan pertanyaan pemandu per bagian.
- Dibuat dari `../src/build_auditee.py` dengan `python3 src/build_auditee.py template-auditee`.

## Kaitan dengan audit program
| Sheet | Langkah audit | PBC |
|---|---|---|
| Skala Dampak, BIA | C01-C05 | P14 |
| Kalkulator RTO-RPO | E03, F03 | P17, P19 |
| Laporan Uji Restore | F05-F07, J03 | P23 |
| Kerangka DRP | H04, I01-I05, J03, M03, M04 | P27, P29 |

## Sumber
- [NIST SP 800-34 Rev.1](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf): tiga langkah BIA dan definisi MTD, RTO, RPO (bagian 3.2); struktur rencana kontinjensi sistem (bagian 4.1-4.4: informasi pendukung, aktivasi dan notifikasi, pemulihan, rekonstitusi). Dicek.
- SEOJK 22/SEOJK.05/2021: isi rencana pemulihan bencana (prosedur tanggap darurat, pemulihan sistem, sinkronisasi data) dan uji coba. Lihat `../regulasi-indonesia.md`.
- ISO 22301:2019 8.2 (BIA) dan 8.3 (solusi): parafrase, teks resmi berbayar.

## Batasan
- Skala dampak dan ambang adalah contoh; sesuaikan dengan selera risiko organisasi.
- Rumus MTPD memakai titik waktu pertama dampak mencapai ambang; organisasi bisa memakai metode lain asal konsisten dan terdokumentasi.
- Daftar lampiran DRP mengikuti praktik umum template rencana kontinjensi; belum dicocokkan dengan bagian 4.5 NIST SP 800-34 Rev.1.
