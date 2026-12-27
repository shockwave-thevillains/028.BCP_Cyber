# Kerangka Rencana Pemulihan Bencana (DRP)

Template isian untuk satu sistem. Ganti teks dalam [kurung siku]. Struktur mengikuti fase rencana kontinjensi sistem NIST SP 800-34 Rev.1 (aktivasi dan notifikasi, pemulihan, rekonstitusi) dan isi minimum rencana pemulihan bencana SEOJK 22/SEOJK.05/2021 (prosedur tanggap darurat, pemulihan sistem, sinkronisasi data). Generik dan fiktif.

| Item | Isi |
|---|---|
| Sistem | [nama sistem] |
| Pemilik sistem | [jabatan] |
| Versi dan tanggal | [v1.0, tanggal] |
| Disetujui oleh | [jabatan, tanggal] |
| Kaji ulang berikutnya | [tanggal] |

## 1. Informasi pendukung

_Isi minimum: Tujuan, lingkup sistem, asumsi, kaitan dengan BCP dan rencana respons insiden, pemilik, persetujuan, riwayat versi. Rujukan: NIST SP 800-34r1 4.1._

- Tujuan rencana: [memulihkan sistem X dalam RTO ... jam]
- Lingkup: [komponen yang tercakup dan yang tidak]
- Asumsi: [mis. salinan backup immutable tersedia, tim inti bisa dihubungi]
- Kaitan: [BCP proses ..., rencana respons insiden, rencana komunikasi krisis]

## 2. Deskripsi sistem dan arsitektur

_Isi minimum: Komponen, lokasi pusat data, DRC atau region cloud, dependensi internal dan pihak ketiga, diagram. Rujukan: SP 800-34r1 4.1; PBI 23/6/PBI/2021 Pasal 48; POJK 4/POJK.05/2021 Pasal 22-23._

- Komponen: [aplikasi, database, antrean, penyimpanan]
- Lokasi produksi: [pusat data / region]
- Lokasi pemulihan: [DRC / region cadangan] — pastikan sesuai syarat regulator sektor
- Dependensi: [layanan internal, vendor, kunci dan secrets]
- Diagram: [tautan internal]

## 3. Target pemulihan dan prioritas

_Isi minimum: RTO, RPO dan MTPD per sistem dari BIA; urutan pemulihan. Rujukan: SP 800-34r1 3.2, 4.3.1; ISO 22301 8.2 (parafrase)._

| Komponen | RTO | RPO | Urutan |
|---|---|---|---|
| [DB transaksi] | [2 jam] | [15 menit] | [1] |
| [API] | [...] | [...] | [2] |

## 4. Peran, wewenang dan kontak

_Isi minimum: Struktur tim pemulihan, siapa berwenang mengaktifkan, pengganti, daftar kontak internal dan vendor. Rujukan: SP 800-34r1 4.1; SEOJK 22/SEOJK.05/2021 (komponen SDM)._

- Berwenang mengaktifkan DRP: [jabatan], pengganti: [jabatan]
- Tim pemulihan: [peran dan tugas]
- Kontak: lihat Lampiran A (internal) dan B (vendor). Simpan salinan di luar sistem utama.

## 5. Fase aktivasi dan notifikasi

_Isi minimum: Kriteria aktivasi, prosedur notifikasi internal dan eksternal (lihat matriks notifikasi regulator), penilaian gangguan. Rujukan: SP 800-34r1 4.2.1-4.2.3; PBI 2/2024 Pasal 40; UU 27/2022 Pasal 46._

- Kriteria aktivasi: [mis. layanan tidak tersedia > 30 menit atau indikasi ransomware]
- Notifikasi internal: [urutan dan saluran]
- Notifikasi eksternal: [regulator, mitra, subjek data — lihat matriks notifikasi]
- Penilaian gangguan: [penyebab, cakupan, perkiraan durasi]

## 6. Fase pemulihan

_Isi minimum: Urutan kegiatan, prosedur teknis per komponen (runbook), prosedur tanggap darurat, eskalasi dan notifikasi selama pemulihan. Rujukan: SP 800-34r1 4.3.1-4.3.3; SEOJK 22/SEOJK.05/2021 Romawi V angka 32._

- Prosedur tanggap darurat: [langkah pertama yang aman]
- Urutan kegiatan: [1. ..., 2. ..., 3. ...]
- Prosedur teknis per komponen: [tautan runbook]
- Eskalasi bila RTO terancam: [ke siapa, kapan]

## 7. Sinkronisasi dan validasi data

_Isi minimum: Rekonsiliasi transaksi setelah titik backup, pemeriksaan integritas, sumber data pembanding (mis. mitra). Rujukan: SEOJK 22/SEOJK.05/2021 Romawi V angka 32 (sinkronisasi data)._

- Rekonsiliasi transaksi setelah titik backup: [sumber pembanding, cara]
- Pemeriksaan integritas: [hash, jumlah record, sampel transaksi]

## 8. Keamanan selama pemulihan

_Isi minimum: Verifikasi backup bersih sebelum restore, identitas break-glass terpisah, perlindungan data pribadi pada salinan. Rujukan: NIST SP 800-184; ISO/IEC 27001 A.5.29 (parafrase)._

- Verifikasi backup bersih: [pemindaian, titik waktu sebelum kompromi]
- Identitas darurat: [akun break-glass terpisah]
- Perlindungan data pribadi pada salinan: [enkripsi, akses]

## 9. Fase rekonstitusi

_Isi minimum: Uji dan validasi kemampuan dan fungsi sistem, deklarasi pulih, kembali ke operasi normal atau lokasi utama, persiapan menghadapi gangguan berikutnya. Rujukan: SP 800-34r1 4.4._

- Uji validasi data dan fungsi: [daftar uji]
- Deklarasi pulih oleh: [jabatan]
- Kembali ke lokasi utama: [syarat, jendela waktu, verifikasi]
- Setelah pulih: [backup ulang, pemantauan, laporan pasca-insiden]

## 10. Pengujian, pelatihan dan pemeliharaan

_Isi minimum: Jadwal uji (sesuai frekuensi regulator), cakupan, skenario, pelibatan penyedia jasa TI, kaji ulang dan pembaruan. Rujukan: PBI 23/6/PBI/2021 Pasal 71; POJK 4/POJK.05/2021 Pasal 16; SEOJK 22/SEOJK.05/2021 Romawi V angka 38-40._

- Jadwal uji: [frekuensi; minimal sesuai regulator bila berlaku]
- Jenis uji: [restore, failover, tabletop]
- Pelatihan tim: [jadwal]
- Pemicu pembaruan: [perubahan arsitektur, hasil uji, insiden]

## 11. Lampiran

_Isi minimum: Kontak personel dan vendor, runbook rinci, prosedur pemrosesan alternatif, rencana uji validasi, diagram, inventaris, interkoneksi, jadwal uji, rencana terkait, BIA, riwayat perubahan. Rujukan: Praktik umum template ISCP; daftar lampiran belum dicocokkan dengan SP 800-34r1 4.5._

- A. Kontak personel
- B. Kontak vendor dan nomor kontrak
- C. Runbook rinci
- D. Prosedur pemrosesan alternatif
- E. Rencana uji validasi sistem
- F. Diagram dan inventaris
- G. Interkoneksi
- H. Jadwal uji dan pemeliharaan
- I. Rencana terkait dan BIA
- J. Riwayat perubahan

## Batasan

- Daftar lampiran mengikuti praktik umum template rencana kontinjensi sistem; belum dicocokkan dengan bagian 4.5 NIST SP 800-34 Rev.1.
- Rujukan ISO diparafrasekan; pasal regulasi perlu dicocokkan dengan teks resmi sebelum dikutip.
