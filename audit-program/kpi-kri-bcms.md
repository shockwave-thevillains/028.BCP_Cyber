# KPI dan KRI Pemantauan BCMS Siber (ISO 22301:2019 klausul 9.1)

Daftar indikator untuk memantau kinerja dan risiko sistem manajemen kelangsungan usaha (BCMS) dengan fokus siber, plus langkah uji audit klausul 9.1. Generik, tanpa data klien. Disusun 30 Desember 2026.

## Cara membaca

- **KPI** (key performance indicator) mengukur apakah BCMS berjalan dan efektif. **KRI** (key risk indicator) memberi sinyal dini bahwa risiko gangguan naik.
- **Jenis ukuran** memakai pembagian NIST SP 800-55 Vol. 1 (2024): *implementasi* (seberapa jauh kontrol terpasang), *efektivitas* (apakah kontrol mencapai hasilnya), *efisiensi* (seberapa cepat), *dampak* (kaitan ke misi organisasi).
- **Ambang** semuanya **usulan praktik baik dari penyusun, bukan persyaratan ISO atau NIST.** ISO 22301 membiarkan organisasi menetapkan sendiri apa yang diukur dan targetnya. Kalibrasi ambang dengan selera risiko, BIA dan regulasi sektor.
- **Rujukan** menunjukkan klausul atau kontrol yang didukung indikator. Status Wajib/Wajib-SoA/Best practice mengikuti `analisis-requirement.md`.
- Hijau/Kuning/Merah: hijau = sesuai target, kuning = perlu perhatian di tinjauan berikutnya, merah = eskalasi ke pemilik risiko dan masuk register tindakan korektif.

## Apa yang diminta klausul 9.1 (parafrase)

Teks ISO 22301:2019 berbayar, jadi bagian ini parafrase, bukan kutipan. Cocokkan dengan dokumen resmi sebelum menulis temuan.

1. Organisasi menentukan **apa** yang dipantau dan diukur.
2. Organisasi menentukan **metode** pemantauan, pengukuran, analisis dan evaluasi yang menghasilkan hasil yang valid.
3. Organisasi menentukan **kapan** pemantauan dan pengukuran dilakukan, dan **kapan** hasilnya dianalisis dan dievaluasi.
4. Organisasi **menyimpan informasi terdokumentasi** sebagai bukti hasilnya.
5. Organisasi **mengevaluasi kinerja** BC dan **efektivitas** BCMS.

Catatan perubahan: di edisi 2012, evaluasi prosedur BC ada di 9.1.2. Di edisi 2019 bagian itu pindah dan diperluas menjadi **8.6 Evaluasi dokumentasi dan kemampuan BC**, termasuk kemampuan pemasok dan mitra (NQA Transition Gap Guide). Karena itu indikator di bawah banyak merujuk 9.1 bersama 8.6.

## Ringkasan indikator

| ID | Indikator | Jenis | Ambang hijau (usulan) |
|---|---|---|---|
| KPI-01 | Cakupan BIA terkini | Implementasi | 100% |
| KPI-02 | Rencana pemulihan sistem kritikal terkini | Implementasi | 100% |
| KPI-03 | Tingkat keberhasilan backup | Efektivitas | ≥ 98% |
| KPI-04 | Tingkat lulus uji restore | Efektivitas | ≥ 95% |
| KPI-05 | Sistem kritikal dengan restore teruji dalam RTO | Efektivitas | 100% |
| KPI-06 | Penyelesaian program latihan | Implementasi | 100% |
| KPI-07 | Cakupan skenario siber yang dilatihkan | Implementasi | 100% |
| KPI-08 | Kompetensi tim respons dan pemulihan | Implementasi | ≥ 95% |
| KPI-09 | Insiden nyata yang pulih dalam RTO | Dampak | 100% |
| KPI-10 | Pemasok kritikal yang kemampuan BC-nya dievaluasi | Implementasi | 100% |
| KPI-11 | Tindakan korektif ditutup tepat waktu | Efisiensi | ≥ 90% |
| KPI-12 | Tinjauan manajemen memakai hasil pemantauan | Implementasi | Sesuai jadwal |
| KRI-01 | Pelanggaran RPO | Risiko | 0 |
| KRI-02 | Sistem kritikal tanpa salinan backup terisolasi | Risiko | 0 |
| KRI-03 | Umur uji restore terlama | Risiko | ≤ 365 hari |
| KRI-04 | Temuan risiko tinggi lewat jatuh tempo | Risiko | 0 |
| KRI-05 | Layanan kritikal dengan titik kegagalan tunggal | Risiko | 0 tanpa penerimaan risiko |
| KRI-06 | Perubahan signifikan belum tercermin di BIA/DRP | Risiko | 0 lewat 30 hari |

## KPI

### KPI-01 Cakupan BIA terkini
- **Definisi:** proses kritikal yang punya BIA disetujui pemilik proses dan ditinjau dalam 12 bulan terakhir.
- **Rumus:** proses kritikal dengan BIA terkini ÷ seluruh proses kritikal × 100%.
- **Sumber data/bukti:** register proses kritikal, dokumen BIA bertanda tangan dan bertanggal, notulen persetujuan.
- **Frekuensi:** kuartalan.
- **Ambang (usulan):** hijau 100%; kuning 90–99%; merah < 90%.
- **Mendukung:** ISO 22301:2019 8.2.2, 8.6, 9.1; NIST CSF 2.0 GV.OC-04. Wajib.

### KPI-02 Rencana pemulihan sistem kritikal terkini
- **Definisi:** sistem kritikal (tier 1) yang punya rencana pemulihan atau runbook DRP yang ditinjau dalam 12 bulan dan setelah perubahan besar.
- **Rumus:** sistem tier 1 dengan DRP terkini ÷ seluruh sistem tier 1 × 100%.
- **Sumber data/bukti:** daftar sistem tier 1 dari BIA, DRP dengan riwayat versi, catatan tinjauan.
- **Frekuensi:** kuartalan.
- **Ambang (usulan):** hijau 100%; kuning 90–99%; merah < 90%.
- **Mendukung:** ISO 22301:2019 8.4, 8.6; ISO/IEC 27001:2022 A.5.30; NIST CSF 2.0 ID.IM-04. Contoh kebijakan di NIST SP 800-34 Rev.1 meminta rencana ditinjau tahunan. Wajib (ISO), best practice (NIST).

### KPI-03 Tingkat keberhasilan backup
- **Definisi:** job backup sistem kritikal yang selesai sukses tanpa galat, dibanding yang dijadwalkan.
- **Rumus:** job sukses ÷ job terjadwal × 100%, per bulan. Job yang gagal lalu sukses saat diulang dihitung gagal di rumus ini, tetapi dicatat terpisah.
- **Sumber data/bukti:** laporan konsol backup (ekspor mentah, bukan tangkapan layar dasbor), tiket job gagal.
- **Frekuensi:** harian dipantau, bulanan dilaporkan.
- **Ambang (usulan):** hijau ≥ 98%; kuning 95–97,9%; merah < 95%.
- **Mendukung:** NIST CSF 2.0 PR.DS-11; ISO/IEC 27001:2022 A.8.13; ISO 22301:2019 8.3, 9.1. Langkah audit F04. Wajib-SoA.

### KPI-04 Tingkat lulus uji restore
- **Definisi:** uji restore yang lulus kriteria (data utuh, aplikasi berjalan, integritas dicek) dibanding seluruh uji restore yang dilakukan.
- **Rumus:** uji restore lulus ÷ uji restore dilakukan × 100%, per kuartal.
- **Sumber data/bukti:** laporan uji restore (template di `template-auditee/`), hash atau checksum, tanda tangan pemilik aplikasi.
- **Frekuensi:** kuartalan.
- **Ambang (usulan):** hijau ≥ 95%; kuning 85–94%; merah < 85%. Setiap kegagalan tetap butuh tindakan korektif.
- **Mendukung:** NIST CSF 2.0 PR.DS-11, RC.RP-03; ISO/IEC 27001:2022 A.8.13; ISO 22301:2019 8.5, 8.6. Langkah audit F05, F14. Wajib-SoA.

### KPI-05 Sistem kritikal dengan restore teruji dalam RTO
- **Definisi:** sistem tier 1 yang dalam 12 bulan terakhir berhasil dipulihkan (uji restore penuh atau failover) dengan waktu terukur di bawah RTO-nya.
- **Rumus:** sistem tier 1 dengan waktu restore teruji ≤ RTO ÷ seluruh sistem tier 1 × 100%.
- **Sumber data/bukti:** laporan uji restore dengan jam mulai dan selesai, RTO dari BIA, kalkulator RTO/RPO di `template-auditee/`.
- **Frekuensi:** kuartalan (posisi bergulir 12 bulan).
- **Ambang (usulan):** hijau 100%; kuning 90–99%; merah < 90%.
- **Mendukung:** NIST CSF 2.0 RC.RP-05; ISO 22301:2019 8.5, 8.6; NIST SP 800-34 Rev.1 (contoh kebijakan: kemampuan pemulihan diuji tahunan). Langkah audit F06, F07, F19. Wajib (8.5), best practice (frekuensi).

### KPI-06 Penyelesaian program latihan
- **Definisi:** latihan BC/DR yang terlaksana sesuai program tahunan, lengkap dengan laporan pasca-latihan.
- **Rumus:** latihan terlaksana dengan laporan ÷ latihan terencana × 100%, per tahun.
- **Sumber data/bukti:** program latihan tahunan, laporan latihan, daftar hadir, AAR (kit di `tabletop/`).
- **Frekuensi:** kuartalan dipantau, tahunan dievaluasi.
- **Ambang (usulan):** hijau 100%; kuning 80–99%; merah < 80%.
- **Mendukung:** ISO 22301:2019 8.5; NIST CSF 2.0 ID.IM-02; BCI GPG 7.0 PP6 Validasi. Langkah audit J01, J02. Wajib.

### KPI-07 Cakupan skenario siber yang dilatihkan
- **Definisi:** skenario siber prioritas dari penilaian risiko (mis. ransomware, kebocoran data, region cloud padam, pemasok gagal) yang dilatihkan dalam 12 bulan, minimal satu bersama pemasok kritikal.
- **Rumus:** skenario prioritas yang dilatihkan ÷ seluruh skenario prioritas × 100%.
- **Sumber data/bukti:** register risiko gangguan, skenario latihan, laporan latihan.
- **Frekuensi:** tahunan.
- **Ambang (usulan):** hijau 100% dan ada latihan dengan pemasok; kuning 75–99%; merah < 75% atau tanpa latihan pemasok.
- **Mendukung:** NIST CSF 2.0 ID.IM-02 (menyebut latihan bersama pemasok); ISO 22301:2019 8.2.3, 8.5; BCI GPG 7.0 PP6 (latihan mencakup pemasok kunci). Best practice.

### KPI-08 Kompetensi tim respons dan pemulihan
- **Definisi:** anggota tim respons insiden, BC dan DR (termasuk cadangan) yang mengikuti pelatihan peran atau latihan dalam 12 bulan.
- **Rumus:** anggota terlatih ÷ seluruh anggota yang ditunjuk × 100%.
- **Sumber data/bukti:** daftar tim di BCP, catatan pelatihan, daftar hadir latihan.
- **Frekuensi:** semesteran.
- **Ambang (usulan):** hijau ≥ 95%; kuning 80–94%; merah < 80% atau ada peran kunci tanpa cadangan terlatih.
- **Mendukung:** ISO 22301:2019 7.2, 7.3; NIST SP 800-34 Rev.1 (personel dilatih menjalankan prosedur kontinjensi); NIST SP 800-53 Rev.5 CP-3. Langkah audit J05. Wajib (ISO).

### KPI-09 Insiden nyata yang pulih dalam RTO
- **Definisi:** insiden yang mengganggu layanan kritikal dan layanannya pulih dalam RTO.
- **Rumus:** insiden pulih ≤ RTO ÷ seluruh insiden yang mengganggu layanan kritikal × 100%, bergulir 12 bulan. Waktu dihitung dari gangguan terdeteksi sampai pemulihan dinyatakan selesai.
- **Sumber data/bukti:** register insiden, linimasa insiden, laporan pasca-insiden, deklarasi akhir pemulihan.
- **Frekuensi:** per insiden, dilaporkan kuartalan.
- **Ambang (usulan):** hijau 100%; kuning satu insiden lewat RTO tetapi di bawah MTPD; merah ada insiden lewat MTPD.
- **Mendukung:** NIST CSF 2.0 RC.RP-05, RC.RP-06; ISO 22301:2019 8.4, 9.1, 10.1; BCI GPG 7.0 PP6 (tinjauan pasca-insiden). Wajib (evaluasi), best practice (ukuran).

### KPI-10 Pemasok kritikal yang kemampuan BC-nya dievaluasi
- **Definisi:** pemasok ICT kritikal (cloud, pusat data, payment gateway, SaaS inti) yang kemampuan BC-nya dibuktikan dan dievaluasi dalam 12 bulan.
- **Rumus:** pemasok kritikal dengan evaluasi terkini ÷ seluruh pemasok kritikal × 100%.
- **Sumber data/bukti:** register pemasok, laporan uji DR pemasok, laporan audit pihak ketiga (mis. SOC 2), kuesioner yang sudah diverifikasi.
- **Frekuensi:** semesteran.
- **Ambang (usulan):** hijau 100%; kuning 80–99%; merah < 80%.
- **Mendukung:** ISO 22301:2019 8.6; ISO/IEC 27001:2022 A.5.22; NIST CSF 2.0 GV.SC-07. Langkah audit K03. Wajib.

### KPI-11 Tindakan korektif ditutup tepat waktu
- **Definisi:** tindakan korektif dari audit, latihan dan insiden yang ditutup dengan bukti sebelum tanggal target.
- **Rumus:** tindakan ditutup ≤ target ÷ tindakan jatuh tempo di periode × 100%. Laporkan juga umur rata-rata tindakan terbuka (hari).
- **Sumber data/bukti:** register temuan dan tindakan korektif (sheet Register Temuan di Excel audit program), bukti penutupan.
- **Frekuensi:** bulanan.
- **Ambang (usulan):** hijau ≥ 90%; kuning 75–89%; merah < 75%.
- **Mendukung:** ISO 22301:2019 10.1; NIST CSF 2.0 ID.IM-01. Langkah audit J04, L05. Wajib.

### KPI-12 Tinjauan manajemen memakai hasil pemantauan
- **Definisi:** tinjauan manajemen terlaksana sesuai jadwal dan membahas hasil indikator, tren dan keputusan atas indikator merah.
- **Rumus:** ya/tidak per tinjauan; laporkan jumlah indikator merah yang mendapat keputusan ÷ jumlah indikator merah × 100%.
- **Sumber data/bukti:** notulen tinjauan manajemen, paket laporan indikator.
- **Frekuensi:** sesuai jadwal tinjauan (umumnya tahunan atau semesteran).
- **Ambang (usulan):** hijau terlaksana dan 100% indikator merah diputuskan; merah tidak terlaksana atau ada indikator merah tanpa keputusan.
- **Mendukung:** ISO 22301:2019 9.1, 9.3; NIST CSF 2.0 GV.OV-03. Langkah audit L04. Wajib.

## KRI

### KRI-01 Pelanggaran RPO
- **Definisi:** sistem tier 1 yang jarak antara saat ini dan backup sukses terakhirnya melebihi RPO.
- **Rumus:** jumlah sistem tier 1 dengan (waktu sekarang − waktu backup sukses terakhir) > RPO, diambil harian. Laporkan juga jumlah hari-sistem pelanggaran per bulan.
- **Sumber data/bukti:** laporan konsol backup, RPO dari BIA.
- **Frekuensi:** harian.
- **Ambang (usulan):** hijau 0; kuning 1 sistem kurang dari 2× RPO; merah lebih dari 1 sistem atau ada yang ≥ 2× RPO.
- **Mendukung:** NIST CSF 2.0 PR.DS-11; ISO/IEC 27001:2022 A.8.13; ISO 22301:2019 8.2.2, 8.3. Langkah audit F03. Wajib-SoA.

### KRI-02 Sistem kritikal tanpa salinan backup terisolasi
- **Definisi:** sistem tier 1 yang tidak punya salinan backup offline, immutable, atau di akun/lokasi terpisah yang tidak bisa dihapus dengan kredensial produksi.
- **Rumus:** jumlah sistem tier 1 tanpa salinan terisolasi.
- **Sumber data/bukti:** arsitektur backup, konfigurasi immutability/object lock, matriks akses akun backup.
- **Frekuensi:** bulanan.
- **Ambang (usulan):** hijau 0; merah ≥ 1.
- **Mendukung:** NIST CSF 2.0 PR.DS-11; ISO/IEC 27001:2022 A.8.13; CISA #StopRansomware Guide (backup offline terenkripsi). Langkah audit F11–F13. Best practice.

### KRI-03 Umur uji restore terlama
- **Definisi:** jumlah hari sejak uji restore terakhir yang lulus, untuk sistem tier 1 yang paling lama tidak diuji.
- **Rumus:** maks(tanggal hari ini − tanggal uji restore lulus terakhir) di semua sistem tier 1.
- **Sumber data/bukti:** register uji restore.
- **Frekuensi:** bulanan.
- **Ambang (usulan):** hijau ≤ 365 hari; kuning 366–450 hari; merah > 450 hari atau ada sistem tier 1 yang belum pernah diuji.
- **Mendukung:** NIST CSF 2.0 PR.DS-11; ISO 22301:2019 8.5, 8.6; NIST SP 800-34 Rev.1 (uji tahunan dalam contoh kebijakan). Langkah audit F05. Best practice.

### KRI-04 Temuan risiko tinggi lewat jatuh tempo
- **Definisi:** temuan BCMS berperingkat tinggi atau kritis yang belum ditutup setelah tanggal target.
- **Rumus:** jumlah temuan tinggi/kritis lewat jatuh tempo, plus umur keterlambatan terlama (hari).
- **Sumber data/bukti:** register temuan.
- **Frekuensi:** bulanan.
- **Ambang (usulan):** hijau 0; kuning 1 temuan terlambat ≤ 30 hari; merah > 1 temuan atau terlambat > 30 hari.
- **Mendukung:** ISO 22301:2019 10.1, 9.3; NIST CSF 2.0 ID.IM-01, GV.OV-03. Wajib.

### KRI-05 Layanan kritikal dengan titik kegagalan tunggal
- **Definisi:** layanan kritikal yang bergantung pada satu komponen, satu region cloud, atau satu pemasok tanpa alternatif yang teruji.
- **Rumus:** jumlah layanan kritikal dengan titik kegagalan tunggal yang belum diterima secara formal oleh pemilik risiko.
- **Sumber data/bukti:** peta ketergantungan dari BIA, arsitektur, register risiko dan penerimaan risiko.
- **Frekuensi:** kuartalan.
- **Ambang (usulan):** hijau 0 tanpa penerimaan risiko; merah ≥ 1.
- **Mendukung:** ISO 22301:2019 8.2.3, 8.3; ISO/IEC 27001:2022 A.5.30; NIST CSF 2.0 PR.IR-03. Langkah audit E dan K04. Wajib (8.3), best practice (ukuran).

### KRI-06 Perubahan signifikan belum tercermin di BIA/DRP
- **Definisi:** perubahan besar (sistem baru, migrasi cloud, pemasok kritikal baru, reorganisasi) yang belum diikuti pembaruan BIA, DRP atau kontak darurat.
- **Rumus:** jumlah perubahan signifikan yang lebih dari 30 hari belum tercermin di dokumen BC.
- **Sumber data/bukti:** register perubahan (change management), daftar proyek, riwayat versi BIA dan DRP.
- **Frekuensi:** bulanan.
- **Ambang (usulan):** hijau 0 lewat 30 hari; kuning 1–2; merah > 2 atau menyangkut sistem tier 1.
- **Mendukung:** ISO 22301:2019 8.6 (evaluasi saat perubahan signifikan); NIST CSF 2.0 ID.IM-04. Langkah audit L01. Wajib.

## Langkah uji audit klausul 9.1

Melengkapi langkah L02 di `audit-program-bcp-cyber.xlsx`.

1. **Penetapan pemantauan (inspeksi).** Minta dokumen yang menetapkan indikator BCMS. Cek tiap indikator punya: apa yang diukur, metode dan rumus, frekuensi pengukuran, kapan dianalisis dan dievaluasi, penanggung jawab, sumber data, dan target. Pembanding praktik baik: isian definisi ukuran NIST SP 800-55 Vol. 1. Temuan bila indikator hanya berupa nama tanpa rumus atau jadwal.
2. **Hitung ulang (reperformance).** Pilih 2 indikator, satu KPI dan satu KRI (usul: KPI-03 dan KRI-01). Ambil data mentah satu periode dari sistem sumber (ekspor konsol backup, register uji restore), hitung ulang, bandingkan dengan angka di laporan atau dasbor. Selisih yang tidak terjelaskan berarti metode tidak menghasilkan hasil yang valid.
3. **Bukti tersimpan (inspeksi).** Cek informasi terdokumentasi hasil pemantauan tersimpan untuk seluruh periode audit sesuai frekuensi yang ditetapkan, termasuk bukti analisis (bukan hanya angka).
4. **Penelusuran ke tindakan (penelusuran).** Ambil semua indikator merah atau kuning di periode audit. Telusuri ke tindakan korektif (10.1) dan ke input tinjauan manajemen (9.3). Temuan bila indikator merah tidak menghasilkan keputusan atau tindakan.
5. **Evaluasi efektivitas (inspeksi dan inquiry).** Cek ada kesimpulan berkala tentang kinerja BC dan efektivitas BCMS secara keseluruhan, yang memakai hasil indikator, latihan (8.5), evaluasi 8.6, audit internal (9.2) dan insiden nyata. Tanyakan ke pemilik BCMS bagaimana kesimpulan itu dipakai untuk mengubah program.

Sampel: ukuran sampel di atas adalah praktik umum audit TI, bukan dari ISO atau NIST.

## Sumber dan batasan

- ISO 22301:2019 klausul 9.1 dan 8.6: diparafrasekan dari ringkasan sekunder, **bukan dibaca dari teks resmi** (berbayar). Perpindahan 9.1.2 (2012) ke 8.6 (2019) dari NQA ISO 22301 Transition Gap Guide dan TechTarget. Unsur "metode yang menghasilkan hasil valid" dan "mengevaluasi kinerja dan efektivitas" mengikuti struktur standar sistem manajemen ISO; belum dicocokkan kata per kata.
- NIST CSF 2.0 (CSWP 29): teks subkategori GV.OV-01..03, ID.IM-01..04, PR.DS-11, PR.IR-03/04, RC.RP-01..06, GV.SC-07 dibaca dari dokumen NIST. GV.OC-04 dicek di pekerjaan sebelumnya.
- NIST SP 800-55 Vol. 1 (Desember 2024): jenis ukuran dan isian definisi ukuran dibaca dari dokumen NIST.
- NIST SP 800-34 Rev.1: hanya contoh pernyataan kebijakan (tinjau tahunan, uji tahunan, personel dilatih) yang dibaca; Tabel 3-5 dan bagian 3.5 tidak terbaca utuh.
- BCI GPG 7.0 PP6 Validasi: dari artikel BCI; dokumen GPG lengkap tidak dibaca. Artikel itu tidak menyebut KPI tertentu.
- Situs BSI "Measurement Matters" tidak bisa dibaca (robots).
- **Semua ambang adalah usulan penyusun**, bukan angka dari standar mana pun.
- NIST wajib hanya bagi instansi federal AS; di Indonesia berlaku sebagai best practice kecuali diminta regulator atau kontrak.
