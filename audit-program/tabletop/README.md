# Kit Latihan Tabletop BCP Cyber

Paket siap pakai untuk latihan tabletop (diskusi berbasis skenario) di perusahaan aplikasi digital. Perusahaan, orang, sistem dan angka **fiktif** (PT Aplikasi Kita, sama dengan maket 3D). Sesuaikan dengan BIA dan rencana organisasi sebelum dipakai, dan simpan versi yang sudah disesuaikan di tempat internal, bukan di repo publik ini.

## File
- `kit-tabletop-bcp-cyber.xlsx` — versi kerja. Sheet: Petunjuk (termasuk aturan main), Peran dan Persiapan (peran, jadwal T-6 minggu sampai H+4 minggu, agenda 3 jam), Skenario dan Tujuan, MSEL (25 inject), Lembar Evaluator (skala P/S/M/U), Log Keputusan, Hot Wash dan parking lot, AAR-IP (laporan pasca-latihan dan rencana perbaikan), Umpan Balik Peserta, Daftar Hadir, Bukti untuk Auditor.
- `kit-tabletop-fasilitator.pdf` — memuat tindakan yang diharapkan dan rujukan per inject. **Jangan dibagikan ke peserta** sebelum latihan selesai.
- `kit-tabletop-peserta.pdf` — situation manual: skenario, inject dan pertanyaan diskusi saja.
- Dibuat dari `../src/tt_data.py` dengan `python3 src/build_tabletop.py tabletop`.

## Tiga skenario
| Skenario | Fokus | Modul | Inject |
|---|---|---|---|
| S1 Ransomware dan pencurian data di malam libur | Eskalasi di luar jam kerja, backup bersih, urutan pulih vs RTO/MTPD, notifikasi BI 1 jam, UU PDP 3x24 jam, media | 3 | 13 |
| S2 Kebocoran data lewat vendor layanan pelanggan | Pengendali vs prosesor (UU PDP Pasal 51), isi notifikasi Pasal 46, layanan alternatif, evaluasi vendor | 2 | 6 |
| S3 Region cloud utama padam | Kriteria failover, RPO replikasi, kapasitas cadangan, lokasi DRC (BI/OJK), rekonstitusi | 2 | 6 |

Inject yang hanya berlaku bila organisasi diatur BI atau OJK ditandai "(Hanya bila ...)". Hapus bila tidak berlaku.

## Alur singkat
1. T-6 minggu: sponsor, tujuan (maks. 3-5), lingkup.
2. T-5 s.d. T-4: pilih skenario, sesuaikan inject dengan trusted agent.
3. T-1: briefing fasilitator dan evaluator.
4. Hari H: 3 jam, diakhiri hot wash.
5. H+2 minggu draf AAR/IP, H+4 minggu final disetujui sponsor, tindakan masuk register tindakan korektif.

## Kaitan dengan audit program
Bukti yang dihasilkan kit ini menjawab langkah J01-J05 (latihan dan pengujian), G03 (eskalasi), H02-H06 (komunikasi dan akses rencana) dan M05 (notifikasi) di `../audit-program-bcp-cyber.xlsx`, dengan PBC P34. Bila belum pernah ada insiden nyata, waktu notifikasi dari latihan bisa dipakai auditor untuk menguji M05.

## Sumber
- ISO 22301:2019 klausul 8.5 (parafrase, teks resmi berbayar).
- [NIST SP 800-84](https://csrc.nist.gov/pubs/sp/800/84/final) (September 2006, final): kerangka test, training and exercise untuk rencana TI.
- [CISA Tabletop Exercise Packages](https://cisa.gov/cisa-tabletop-exercises-packages) dan [CTEP Facilitator/Evaluator Handbook](https://www.cisa.gov/sites/default/files/publications/3%20-%20CTEP%20Facilitator%20Evaluator%20Handbook%20%282020%29%20FINAL_508.pdf): peran fasilitator dan evaluator, isi catatan, pertanyaan hot wash, three ups/three downs, AAR/IP.
- Batas waktu lapor dari `../regulasi-indonesia.md`.

## Batasan
- Skala P/S/M/U mengikuti praktik umum HSEEP; dokumen doktrin HSEEP 2020 tidak berhasil dibaca di sesi ini.
- Isi ISO diparafrasekan; batas waktu regulator perlu dicocokkan dengan teks resmi.
