# Analisis Requirement BCP Cyber berdasarkan ISO dan NIST

Disusun 26 Desember 2026 untuk Master Loki. Status: draf kerja v1.

## 0. Cara membaca dokumen ini

Ada tiga tingkat "kewajiban". Bedanya penting, karena auditor yang salah menyebut tingkat ini temuannya mudah dipatahkan auditee.

| Label | Arti | Contoh |
|---|---|---|
| **WAJIB** | Klausul "shall" di standar yang bisa disertifikasi. Kalau tidak dipenuhi dan organisasi mengklaim sesuai standar itu, itu ketidaksesuaian. | ISO 22301:2019 klausul 4–10, ISO/IEC 27001:2022 klausul 4–10 |
| **WAJIB-SoA** | Kontrol Annex A ISO/IEC 27001:2022. Wajib *dipertimbangkan* (klausul 6.1.3), wajib diterapkan bila relevan dengan risiko, boleh dikecualikan hanya dengan justifikasi di Statement of Applicability (SoA). | A.5.29, A.5.30, A.8.13, A.8.14 |
| **BEST PRACTICE** | Pedoman ("should"/guidance). Tidak bisa disertifikasi, tidak menimbulkan ketidaksesuaian sendiri, kecuali regulator atau kontrak mewajibkannya. | ISO/IEC 27031:2025, NIST SP 800-34, NIST CSF 2.0, NIST SP 800-184, NIST SP 800-61r3 |

Catatan penting: dokumen NIST wajib hanya untuk instansi federal Amerika Serikat (lewat FISMA dan katalog kontrol SP 800-53). Untuk organisasi di Indonesia, NIST adalah best practice, kecuali regulator atau kontrak merujuknya. ISO/IEC 27031 juga pedoman, bukan standar sertifikasi.

## 1. Peta standar

| Standar | Jenis | Bisa disertifikasi? | Edisi berlaku (dicek 26 Des 2026) |
|---|---|---|---|
| ISO 22301 | Requirements BCMS | Ya | 2019, plus Amd 1:2024 (perubahan iklim di 4.1 dan 4.2) |
| ISO/IEC 27001 | Requirements ISMS | Ya | 2022, plus Amd 1:2024 (perubahan iklim) |
| ISO/IEC 27031 | Guidance kesiapan ICT untuk kelangsungan bisnis (IRBC) | Tidak | Edisi 2, terbit Mei 2025 |
| ISO 22313 | Guidance penerapan ISO 22301 | Tidak | Disebut untuk referensi, belum saya cek edisinya |
| NIST SP 800-34 Rev. 1 | Contingency Planning Guide untuk sistem informasi | Tidak (wajib bagi federal AS) | Mei 2010, update Nov 2010, masih final |
| NIST CSF 2.0 (CSWP 29) | Framework manajemen risiko siber | Tidak (sukarela, atau lewat mandat pemerintah) | Feb 2024 |
| NIST SP 800-184 | Guide for Cybersecurity Event Recovery | Tidak | Des 2016, masih final |
| NIST SP 800-61 Rev. 3 | Rekomendasi respons insiden, selaras CSF 2.0 | Tidak | April 2025 |

## 2. Requirement WAJIB — ISO 22301:2019 (BCMS)

Struktur klausul dicek dari daftar isi resmi. Isi requirement di bawah adalah parafrase saya, bukan kutipan teks ISO (berbayar dan berhak cipta). Kolom "bukti" adalah apa yang biasanya diminta auditor.

| Klausul | Inti requirement (parafrase) | Bukti yang dicari auditor |
|---|---|---|
| 4.1 | Pahami isu internal dan eksternal organisasi. Sejak Amd 1:2024: tentukan apakah perubahan iklim isu yang relevan. | Analisis konteks (mis. SWOT/PESTLE) yang menyebut risiko siber dan iklim |
| 4.2 | Tentukan pihak berkepentingan, kebutuhannya, dan persyaratan hukum/regulasi (4.2.2 dipelihara terdokumentasi). | Daftar stakeholder, register regulasi (mis. UU PDP, aturan OJK bila relevan) |
| 4.3 | Tetapkan ruang lingkup BCMS, terdokumentasi, termasuk alasan pengecualian. | Dokumen ruang lingkup |
| 4.4 | Bangun, terapkan, pelihara, dan perbaiki BCMS. | Keberadaan sistem secara keseluruhan |
| 5.1 | Manajemen puncak menunjukkan kepemimpinan dan komitmen. | Notulen direksi, alokasi anggaran |
| 5.2 | Kebijakan BC ditetapkan, terdokumentasi, dikomunikasikan. | Kebijakan BC yang disetujui |
| 5.3 | Peran, tanggung jawab, wewenang ditetapkan. | SK tim BCM, RACI |
| 6.1 | Tangani risiko dan peluang terhadap BCMS itu sendiri. | Register risiko BCMS |
| 6.2 | Tetapkan sasaran BC yang terukur, dipantau, terdokumentasi, plus rencana mencapainya. | Daftar sasaran BC dan progresnya |
| 6.3 | Rencanakan perubahan BCMS secara terkendali. | Catatan manajemen perubahan |
| 7.1–7.4 | Sumber daya, kompetensi (dengan bukti), kesadaran, komunikasi. | Matriks kompetensi, sertifikat pelatihan, materi awareness |
| 7.5 | Informasi terdokumentasi dibuat dan dikendalikan (versi, persetujuan, distribusi). | Kontrol dokumen BCP (versi terkini, siapa yang menyetujui) |
| 8.1 | Rencanakan dan kendalikan proses operasional, termasuk proses yang dialihdayakan. | Kontrol atas proses vendor/outsourcing |
| 8.2.2 | **BIA**: tentukan kriteria dampak, kegiatan yang mendukung produk/layanan prioritas, dampak dari waktu ke waktu, kerangka waktu prioritas (memunculkan MTPD dan RTO), sumber daya dan ketergantungan, termasuk pemasok. | Laporan BIA dengan MTPD, RTO, RPO, MBCO per proses/sistem |
| 8.2.3 | **Penilaian risiko gangguan** terhadap kegiatan dan sumber daya prioritas, termasuk menentukan yang perlu ditangani. | Register risiko gangguan (ransomware, kegagalan pusat data, dsb.) |
| 8.3 | **Strategi dan solusi BC** dipilih berdasarkan BIA dan risiko; kebutuhan sumber daya (orang, informasi dan data, infrastruktur, ICT, pemasok, dana) ditentukan; solusi diterapkan. | Dokumen strategi, bukti solusi (DR site, backup, kontrak vendor) yang mampu memenuhi RTO/RPO |
| 8.4.2 | Struktur respons: tim dengan peran, wewenang, dan kompetensi yang jelas. | Struktur tim krisis, daftar kontak terkini |
| 8.4.3 | Prosedur peringatan dan komunikasi internal/eksternal, termasuk dengan pihak berwenang dan media, serta pencatatannya. | Prosedur komunikasi krisis, log komunikasi saat insiden/latihan |
| 8.4.4 | Rencana BC terdokumentasi untuk merespons dan melanjutkan kegiatan prioritas. | Dokumen BCP |
| 8.4.5 | Proses terdokumentasi untuk pemulihan dan kembali dari langkah sementara ke operasi normal. | DRP / prosedur kembali normal |
| 8.5 | **Program latihan (exercise)**: berkala dan saat ada perubahan signifikan, berbasis skenario yang sesuai, menghasilkan laporan pasca-latihan dan perbaikan. | Jadwal latihan, laporan latihan, tindak lanjut |
| 8.6 | Evaluasi kecukupan dan efektivitas BIA, risiko, strategi, rencana, prosedur, termasuk kemampuan BC pemasok/mitra, secara berkala, setelah insiden, dan saat ada perubahan signifikan. | Catatan evaluasi, review pemasok kritikal |
| 9.1 | Pemantauan, pengukuran, analisis, evaluasi. | Indikator kinerja BCMS |
| 9.2 | **Audit internal** terencana, auditor objektif dan imparsial. | Program audit, laporan audit, independensi auditor |
| 9.3 | **Tinjauan manajemen** dengan input dan output yang ditetapkan. | Notulen tinjauan manajemen |
| 10.1 | Ketidaksesuaian ditangani dengan tindakan korektif dan analisis akar masalah. | Register ketidaksesuaian dan tindakan korektif |
| 10.2 | Perbaikan berkelanjutan. | Bukti perbaikan dari latihan, insiden, audit |

## 3. Requirement ISO/IEC 27001:2022 yang menyentuh BCP cyber

Klausul 4–10 ISO 27001 juga WAJIB (pola sama dengan ISO 22301). Yang khas untuk BCP cyber ada di Annex A (label WAJIB-SoA). Teks kontrol di bawah adalah parafrase saya dari ingatan, **belum dicek ulang ke teks resmi**.

| Kontrol | Judul | Inti (parafrase) | Hubungan ke BCP |
|---|---|---|---|
| A.5.24–5.28 | Manajemen insiden keamanan informasi | Perencanaan, penilaian, respons, pembelajaran, pengumpulan bukti | Jembatan antara deteksi insiden siber dan aktivasi BCP |
| **A.5.29** | Keamanan informasi selama gangguan | Rencanakan cara menjaga keamanan informasi tetap memadai saat gangguan | Saat darurat, jangan "matikan" kontrol keamanan demi cepat |
| **A.5.30** | Kesiapan ICT untuk kelangsungan bisnis | Kesiapan ICT direncanakan, diterapkan, dipelihara, dan diuji berdasarkan sasaran BC dan kebutuhan kelangsungan ICT | Inti BCP cyber: RTO/RPO sistem harus bisa dicapai dan diuji |
| **A.8.13** | Backup informasi | Backup informasi, perangkat lunak, dan sistem dipelihara dan diuji rutin sesuai kebijakan backup | Restore yang tidak pernah diuji = backup yang belum terbukti |
| **A.8.14** | Redundansi fasilitas pengolahan informasi | Redundansi cukup untuk memenuhi kebutuhan ketersediaan | Mendukung pencapaian RTO |

Poin audit: kalau organisasi mengecualikan A.5.30 di SoA padahal layanannya bergantung pada sistem TI, justifikasinya lemah dan itu bisa menjadi temuan terhadap klausul 6.1.3.

## 4. BEST PRACTICE — pedoman yang memperkaya

### ISO/IEC 27031:2025 (edisi 2, guidance)
- Fokus pada ICT readiness for business continuity (IRBC): bagaimana TI siap mendukung sasaran BC untuk mencegah, merespons, dan pulih dari gangguan ICT.
- Berguna sebagai "cara" memenuhi A.5.30 ISO 27001 dan klausul 8.3–8.5 ISO 22301.
- Isi klausul per klausul edisi 2025 belum saya baca (dokumen berbayar), jadi saya tidak menyebut nomor klausulnya.

### NIST SP 800-34 Rev. 1 — 7 langkah contingency planning
1. Kebijakan contingency planning
2. BIA
3. Kontrol pencegahan
4. Strategi pemulihan
5. Rencana contingency sistem informasi (ISCP)
6. Uji, pelatihan, dan latihan rencana
7. Pemeliharaan rencana

Juga membedakan jenis rencana (BCP, COOP, ISCP, DRP, IRP, crisis communications plan) dan tiga fase ISCP: aktivasi dan notifikasi, pemulihan, rekonstitusi.

### NIST CSF 2.0 — fungsi Respond dan Recover (teks resmi dicek)
- RS.MA: rencana respons insiden dijalankan; laporan ditriase; insiden dikategorikan, diprioritaskan, dieskalasi; kriteria untuk memulai pemulihan diterapkan (RS.MA-05).
- RS.AN: analisis akar masalah; catatan dan data insiden dijaga integritas dan asal-usulnya (penting untuk forensik).
- RS.CO: stakeholder internal dan eksternal dinotifikasi sesuai hukum, regulasi, kebijakan.
- RS.MI: insiden dikendalikan (contained) dan diberantas (eradicated).
- RC.RP-01 s.d. 06: bagian pemulihan dijalankan; aksi pemulihan dipilih dan diprioritaskan; **integritas backup diverifikasi sebelum dipakai (RC.RP-03)**; norma operasi pasca-insiden ditetapkan; integritas aset yang dipulihkan diverifikasi; akhir pemulihan dinyatakan berdasarkan kriteria dan dokumentasi dilengkapi.
- RC.CO-03/04: progres pemulihan dikomunikasikan; pembaruan publik lewat metode dan pesan yang disetujui.
- Pendukung: PR.DS-11 (backup dibuat, dilindungi, dipelihara, diuji), PR.IR-03/04 (mekanisme ketahanan dan kapasitas), ID.IM-02/04 (perbaikan dari latihan; rencana respons insiden dipelihara dan diperbaiki), GV.OC-04 (layanan kritikal yang diandalkan pihak luar dipahami).

### NIST SP 800-184 — Guide for Cybersecurity Event Recovery
- Pemulihan siber dimasukkan ke manajemen risiko; sumber daya diidentifikasi dan diprioritaskan.
- Perencanaan pemulihan, pengembangan playbook per skenario, uji realistis, metrik, dan perbaikan dari peristiwa sendiri maupun organisasi lain. Dokumen memuat contoh skenario dan metrik.

### NIST SP 800-61 Rev. 3 (April 2025)
- Respons insiden ditempatkan dalam kerangka CSF 2.0. Dipakai sebagai acuan modern untuk jembatan IRP ke BCP.

### Praktik industri (bukan teks ISO/NIST)
- Backup 3-2-1 (atau 3-2-1-1-0 dengan salinan immutable/offline), backup terisolasi dari jaringan produksi, latihan tabletop khusus ransomware.

## 5. Matriks pemetaan topik

| Topik | ISO 22301 (wajib) | ISO 27001 (wajib/SoA) | ISO 27031 (BP) | NIST (BP) |
|---|---|---|---|---|
| Konteks, lingkup, kepemimpinan | 4, 5 | 4, 5 | — | CSF GV |
| BIA (MTPD, RTO, RPO) | 8.2.2 | (input untuk A.5.30) | IRBC | SP 800-34 langkah 2 |
| Penilaian risiko gangguan | 8.2.3 | 6.1.2, 8.2 | IRBC | CSF ID.RA |
| Strategi dan solusi | 8.3 | A.5.30, A.8.14 | IRBC | SP 800-34 langkah 4 |
| Backup | 8.3 (sumber daya data) | A.8.13 | IRBC | CSF PR.DS-11, RC.RP-03 |
| Struktur dan rencana respons | 8.4.2, 8.4.4 | A.5.24, A.5.26 | IRBC | CSF RS.MA, SP 800-61r3 |
| Komunikasi krisis | 8.4.3 | 7.4, A.5.24 | — | CSF RS.CO, RC.CO |
| Keamanan saat gangguan | — | A.5.29 | IRBC | CSF PR.IR |
| Pemulihan dan kembali normal | 8.4.5 | A.5.30 | IRBC | CSF RC.RP, SP 800-184 |
| Latihan dan uji | 8.5 | A.5.30 (diuji) | IRBC | SP 800-34 langkah 6, SP 800-184 |
| Evaluasi, audit, tinjauan | 8.6, 9.2, 9.3 | 9.2, 9.3 | — | CSF ID.IM |
| Pembelajaran pasca-insiden | 10.1, 10.2 | A.5.27, 10 | — | CSF ID.IM-04, RC.RP-06 |

## 6. Checklist minimal audit BCP cyber (yang WAJIB ditanyakan)

1. Ruang lingkup BCMS terdokumentasi dan mencakup layanan digital kritikal.
2. Kebijakan BC disetujui manajemen puncak.
3. Peran dan wewenang tim krisis jelas, daftar kontak terkini.
4. BIA ada, mutakhir, dan memuat MTPD, RTO, RPO per proses/sistem kritikal.
5. Penilaian risiko gangguan memasukkan skenario siber (ransomware, DDoS, kegagalan cloud/vendor).
6. Strategi dan solusi terbukti mampu memenuhi RTO/RPO (bukan hanya di atas kertas).
7. Backup diuji restore secara rutin dan ada bukti hasilnya (A.8.13).
8. Kesiapan ICT direncanakan dan diuji (A.5.30); kalau dikecualikan di SoA, justifikasinya masuk akal.
9. Ada prosedur menjaga keamanan saat darurat (A.5.29).
10. Prosedur komunikasi krisis termasuk ke regulator dan subjek data bila relevan.
11. Program latihan berjalan dengan laporan pasca-latihan dan tindak lanjut.
12. Evaluasi kemampuan BC pemasok kritikal.
13. Audit internal oleh auditor yang objektif dan imparsial.
14. Tinjauan manajemen dilaksanakan.
15. Ketidaksesuaian dan temuan latihan ditindaklanjuti dengan tindakan korektif.

## 7. Batas analisis dan hal yang belum saya yakini

- Teks kontrol Annex A ISO 27001:2022 dan isi tiap subklausul ISO 22301 di atas adalah parafrase dari ingatan; struktur nomornya sudah dicek, isinya belum dicocokkan kata per kata dengan teks resmi.
- Isi edisi 2025 ISO/IEC 27031 belum dibaca.
- Regulasi Indonesia (mis. POJK/SEOJK untuk sektor jasa keuangan, PBI untuk sistem pembayaran, UU PDP) belum dipetakan. Menunggu arahan Master.

## 8. Fokus audit: backup dan restore

Bagian ini ditambahkan 26 Des 2026. Label sama dengan bagian 0. Di maket 3D, checklist ini ada di tab **Backup & Restore** (zona 04 Brankas Backup).

| No | Yang diperiksa | Label | Bukti yang diminta | Rujukan |
|---|---|---|---|---|
| 1 | Kebijakan backup disetujui (cakupan, frekuensi, retensi, enkripsi, jadwal uji) | WAJIB-SoA | Dokumen kebijakan, persetujuan | ISO 27001 A.8.13 |
| 2 | Cakupan backup sesuai aset kritis hasil BIA (data, konfigurasi, perangkat lunak, sistem) | WAJIB-SoA + WAJIB | Inventaris backup vs daftar aset BIA | ISO 27001 A.8.13; ISO 22301 8.3.4 |
| 3 | Jeda backup/replikasi memenuhi RPO | WAJIB | Log job, jadwal, RPO di BIA | ISO 22301 8.3; ISO 27001 A.8.13 |
| 4 | Job gagal dipantau dan ditindaklanjuti | WAJIB-SoA | Laporan job, tiket tindak lanjut | ISO 27001 A.8.13, A.8.16 |
| 5 | Uji restore berkala sesuai kebijakan | WAJIB-SoA | Laporan uji restore, sampel yang dipulihkan | ISO 27001 A.8.13; NIST SP 800-53 CP-9(1), CP-9(2) |
| 6 | Waktu restore terbukti di bawah RTO, dan kegagalan ditindaklanjuti | WAJIB | Hasil uji vs RTO, rencana perbaikan | ISO 22301 8.3, 8.6, 10.1 |
| 7 | Retensi sesuai kebijakan dan kebutuhan rekaman | WAJIB-SoA | Konfigurasi retensi di konsol | ISO 27001 A.8.13, A.5.33 |
| 8 | Backup data sensitif dienkripsi, kunci terpisah | WAJIB-SoA | Konfigurasi enkripsi, pengelolaan kunci | ISO 27001 A.8.24; NIST SP 800-53 CP-9(8) |
| 9 | Akses istimewa ke sistem backup dibatasi (akun terpisah, MFA, hak hapus terbatas) | WAJIB-SoA | Daftar pengguna dan hak, konfigurasi MFA | ISO 27001 A.8.2, A.5.15; NIST SP 800-53 CP-9(7) |
| 10 | Salinan di lokasi/akun terpisah | BEST PRACTICE (jadi wajib bila kebijakan sendiri memintanya) | Lokasi penyimpanan salinan | NIST SP 800-53 CP-9(3); CISA #StopRansomware Guide |
| 11 | Salinan immutable/offline untuk ransomware | BEST PRACTICE | Konfigurasi object lock / salinan offline | CISA #StopRansomware Guide; NIST CSF PR.DS-11 |
| 12 | Integritas backup diverifikasi sebelum restore | BEST PRACTICE | Playbook restore, catatan pemindaian/checksum | NIST CSF RC.RP-03; NIST SP 800-184 |
| 13 | Latihan BCP mencakup uji teknis restore/failover | WAJIB minimum (latihan ada) + BEST PRACTICE (uji teknis) | Laporan latihan | ISO 22301 8.5; NIST SP 800-34 |
| 14 | Data di layanan SaaS ikut dibackup, tanggung jawab jelas | WAJIB-SoA | Daftar SaaS, kontrak, bukti backup | ISO 27001 A.8.13, A.5.23 |
| 15 | Kunci enkripsi backup dan secrets punya salinan terpisah | WAJIB-SoA (aturan manajemen kunci) | Prosedur kunci, lokasi salinan kunci | ISO 27001 A.8.24 |
| 16 | Sistem backup terpisah dari domain/identitas produksi | BEST PRACTICE | Arsitektur identitas backup | CISA #StopRansomware Guide |
| 17 | Login konsol backup dengan MFA dan log ditinjau | WAJIB-SoA | Konfigurasi MFA, log login | ISO 27001 A.8.5, A.8.2 |
| 18 | Alert job gagal sampai ke tim yang bertugas, ada eskalasi | WAJIB-SoA | Konfigurasi alert, jadwal piket | ISO 27001 A.8.16 |
| 19 | Ada uji restore penuh, bukan hanya sampel | BEST PRACTICE | Laporan uji restore penuh | NIST SP 800-53 CP-9(2) |
| 20 | Uji restore di lingkungan terisolasi dan dipindai malware | WAJIB-SoA + BEST PRACTICE | Catatan lingkungan uji, hasil pemindaian | ISO 27001 A.8.31; NIST CSF RC.RP-03 |
| 21 | Runbook restore tertulis, tidak bergantung pada satu orang | WAJIB | Runbook restore | ISO 22301 8.4.4, 8.4.5; ISO 27001 A.5.37 |
| 22 | Urutan restore mengikuti prioritas dan dependensi BIA | WAJIB | Runbook vs hasil BIA | ISO 22301 8.2.2, 8.4.5 |
| 23 | Backup kedaluwarsa dimusnahkan sesuai retensi | WAJIB-SoA | Prosedur dan catatan pemusnahan | ISO 27001 A.8.10; prinsip UU PDP |
| 24 | Uji bare-metal (bangun ulang dari nol) dan failover region | WAJIB-SoA | Laporan uji dengan waktu tercatat | ISO 27001 A.5.30; ISO 22301 8.5 |
| 25 | Verifikasi checksum otomatis setiap job | BEST PRACTICE | Laporan verifikasi | NIST SP 800-53 CP-9(1) |

Catatan:
- NIST SP 800-53 CP-9 wajib hanya untuk sistem federal AS. Di sini dipakai sebagai acuan praktik terbaik. Enhancement yang dirujuk: CP-9(1) uji keandalan dan integritas, CP-9(2) uji restore dengan sampling, CP-9(3) penyimpanan terpisah untuk informasi kritis, CP-9(7) otorisasi ganda untuk penghapusan, CP-9(8) perlindungan kriptografi.
- Panduan CISA #StopRansomware (dicek di cisa.gov): simpan backup offline yang terenkripsi, uji ketersediaan dan integritasnya secara rutin, karena banyak ransomware mencari lalu menghapus atau mengenkripsi backup yang bisa dijangkau. CISA juga mencatat penyimpanan immutable perlu dipakai hati-hati karena tidak memenuhi kriteria kepatuhan regulasi tertentu.
- Pola 3-2-1 / 3-2-1-1-0 adalah praktik industri, bukan teks ISO atau NIST.
- Rincian panduan ISO/IEC 27002:2022 klausul 8.13 belum saya baca kata per kata (dokumen berbayar), jadi tidak saya kutip.

Sumber tambahan:
- NIST SP 800-53 Rev. 5: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- CISA #StopRansomware Guide: https://www.cisa.gov/stopransomware/ransomware-guide

## Sumber

- ISO 22301:2019, daftar isi (pratinjau ANSI): https://webstore.ansi.org/preview-pages/ISO/preview_ISO%252B22301-2019.pdf
- ISO 22301:2019/Amd 1:2024: https://www.iso.org/standard/88412.html
- ISO/IEC 27031:2025: https://www.iso.org/standard/80975.html
- NIST CSF 2.0 (CSWP 29): https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
- NIST SP 800-34 Rev. 1: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
- NIST SP 800-184: https://csrc.nist.gov/pubs/sp/800/184/final
- NIST SP 800-61 Rev. 3: https://csrc.nist.gov/pubs/sp/800/61/r3/final
