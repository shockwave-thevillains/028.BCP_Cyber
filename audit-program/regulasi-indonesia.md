# Pemetaan Regulasi Indonesia untuk Audit BCP Cyber

Pelengkap `audit-program-bcp-cyber.xlsx` (area M, sheet Regulasi Indonesia dan Matriks Notifikasi). Generik dan fiktif, tanpa data klien. Dibuat dari `src/ap_regulasi.py` dengan `python3 src/build_md_regulasi.py regulasi-indonesia.md`.

## Cara pakai

1. Tentukan jenis aplikasi klien di tabel penentuan sektor (langkah M01).
2. Pakai baris register yang sesuai sebagai kriteria; baris lain diberi status Tidak berlaku.
3. Uji batas waktu lapor dengan matriks notifikasi (langkah M05).
4. Baca kolom status cek: pasal dibaca dari salinan resmi lewat ekstraksi teks dan diparafrasekan. Cocokkan kata per kata sebelum dikutip di laporan.

## Temuan penting dari pemetaan

- **PP 71/2019 Pasal 20 ayat (1)** mewajibkan rencana keberlangsungan kegiatan untuk PSE Lingkup Publik. Untuk aplikasi swasta, kewajiban BCP datang dari regulasi sektor (BI, OJK), standar yang diadopsi, atau kontrak. Jangan menulis temuan 'melanggar Pasal 20' untuk PSE privat.
- **Batas waktu lapor berbeda jauh**: BI 1 jam (notifikasi awal) dan 3 hari kalender (laporan), OJK 5 hari kerja, UU PDP 3x24 jam, PP 71/2019 'kesempatan pertama'. Satu insiden bisa memicu beberapa sekaligus.
- **Lokasi DRC**: PJP dan LPBBTI wajib menempatkan pusat data dan pusat pemulihan bencana di Indonesia, kecuali disetujui regulator. Region cloud cadangan di luar negeri perlu dicek.
- **Frekuensi uji DRP**: PJP sistemik paling sedikit 1 kali setahun (PBI 23/6/PBI/2021 Pasal 71). OJK menyerahkan frekuensi ke kebijakan tertulis penyelenggara (POJK 4/POJK.05/2021 Pasal 16 ayat (5)), jadi kebijakan itu yang diuji.
- **PP 33/2026** (pelaksanaan UU PDP) berlaku 16 Januari 2027, menurut ringkasan sekunder. Siapkan pencatatan internal kegagalan PDP dan bukti waktu (log, forensik).

## Penentuan sektor

| Jenis aplikasi | Cirinya | Regulator dan regulasi utama | Baris |
|---|---|---|---|
| Semua aplikasi digital (PSE Lingkup Privat) | Punya aplikasi atau situs daring untuk transaksi, jual beli, komunikasi, atau memproses data pribadi pengguna. | Komdigi (PP 71/2019), BSSN (Peraturan BSSN 8/2020), lembaga PDP (UU PDP, PP 33/2026) | R01-R13 |
| E-commerce / marketplace (PPMSE) | Menjual barang atau jasa, atau mempertemukan penjual dan pembeli, lewat sistem elektronik. | Kemendag (PP 80/2019) ditambah semua baris PSE | R01-R14 |
| Pembayaran (PJP: dompet elektronik, payment gateway, transfer dana) | Memegang izin atau persetujuan Bank Indonesia sebagai Penyedia Jasa Pembayaran. | Bank Indonesia (PBI 10/2025 jo. PADG 32/2025 mulai 31 Maret 2026; sebelumnya PBI 23/6/PBI/2021; PBI 2/2024, PADG 24/2024 jo. PADG 29/2026) ditambah semua baris PSE | R01-R13, R15-R20, R26 |
| Pinjaman daring (LPBBTI / fintech lending) | Memegang izin OJK sebagai penyelenggara Layanan Pendanaan Bersama Berbasis Teknologi Informasi. | OJK (POJK 40/2024, POJK 4/POJK.05/2021, SEOJK 22/SEOJK.05/2021, POJK 42/2024, SEOJK 19/SEOJK.06/2025) ditambah semua baris PSE | R01-R13, R21-R25 |
| Inovasi teknologi sektor keuangan lain (ITSK) | Mis. agregator, credit scoring, atau penyedia teknologi untuk lembaga keuangan, terdaftar di OJK. | OJK (POJK 30/2025, PADK 16/2026). BELUM DIPETAKAN: teks belum dibaca di sesi ini. | R01-R13 dan baca POJK 30/2025 |
| Bank atau BPR | Di luar lingkup template ini. | OJK (mis. POJK 11/POJK.03/2022 untuk bank umum). BELUM DIPETAKAN. | - |

## Register regulasi

### PSE umum (PP 71/2019)

**R01. PP 71/2019 Penyelenggaraan Sistem dan Transaksi Elektronik** (Pasal 2 ayat (5); Pasal 6 ayat (1))

- Berlaku bila: Semua PSE privat
- Kewajiban: Aplikasi daring untuk perdagangan, layanan transaksi keuangan, komunikasi, atau pemrosesan data pribadi termasuk PSE Lingkup Privat. Setiap PSE wajib mendaftar.
- Kaitan BCP/siber: Status PSE menentukan regulasi mana yang berlaku. Tanpa pendaftaran, layanan berisiko diblokir, dan itu juga gangguan layanan.
- Langkah audit: M01
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R02. PP 71/2019** (Pasal 3 ayat (1)-(2); Pasal 4 huruf b)

- Berlaku bila: Semua PSE
- Kewajiban: PSE wajib menyelenggarakan sistem elektronik secara andal dan aman, bertanggung jawab atas sistemnya, dan melindungi ketersediaan, keutuhan, keotentikan, kerahasiaan dan keteraksesan informasi elektronik.
- Kaitan BCP/siber: Dasar hukum umum bahwa ketersediaan layanan adalah kewajiban, bukan pilihan.
- Langkah audit: M02; E01-E06
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R03. PP 71/2019** (Pasal 13; Pasal 19 ayat (1); Pasal 22)

- Berlaku bila: Semua PSE
- Kewajiban: PSE harus punya kebijakan tata kelola, prosedur kerja pengoperasian dan mekanisme audit; menerapkan tata kelola yang baik dan akuntabel; menyediakan rekam jejak audit atas seluruh kegiatan.
- Kaitan BCP/siber: Log dan rekam jejak dibutuhkan untuk investigasi insiden dan pembuktian waktu deteksi.
- Langkah audit: M02; G01-G07; L01-L06
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R04. PP 71/2019** (Pasal 24 ayat (1)-(4))

- Berlaku bila: Semua PSE
- Kewajiban: PSE wajib punya prosedur dan sarana pengamanan, sistem pencegahan dan penanggulangan ancaman. Bila terjadi kegagalan atau gangguan serius akibat perbuatan pihak lain, PSE wajib mengamankan informasi dan segera melapor dalam kesempatan pertama kepada aparat penegak hukum dan Kementerian atau Lembaga terkait. Ayat (4) merujuk peraturan lembaga keamanan siber (BSSN).
- Kaitan BCP/siber: Insiden siber yang berdampak serius (mis. ransomware) memicu kewajiban lapor ke penegak hukum dan K/L. Tidak ada angka jam; 'kesempatan pertama'.
- Langkah audit: M05; G01-G07
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R05. PP 71/2019** (Pasal 20 ayat (1)-(2); Pasal 21)

- Berlaku bila: Catatan untuk PSE privat
- Kewajiban: Kewajiban eksplisit 'rencana keberlangsungan kegiatan' di Pasal 20 ayat (1) ditujukan kepada PSE Lingkup Publik. PSE Lingkup Privat boleh mengelola dan menyimpan data di luar Indonesia (Pasal 21) dengan syarat pengawasan dan penegakan hukum tetap efektif.
- Kaitan BCP/siber: Bagi aplikasi swasta, kewajiban BCP tertulis datang dari regulasi sektor (BI, OJK), standar yang diadopsi (ISO 22301/27001), atau kontrak, bukan dari Pasal 20. Jangan menulis temuan 'melanggar PP 71 Pasal 20' untuk PSE privat.
- Langkah audit: M01; M03
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R06. PP 71/2019** (Pasal 14 ayat (5))

- Berlaku bila: Semua PSE
- Kewajiban: Bila terjadi kegagalan pelindungan data pribadi, PSE wajib memberitahukan secara tertulis kepada pemilik data.
- Kaitan BCP/siber: Kini diatur lebih rinci oleh UU PDP Pasal 46 (3x24 jam). Gunakan UU PDP sebagai kriteria utama.
- Langkah audit: M05
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

### BSSN

**R07. Peraturan BSSN 8/2020 Sistem Pengamanan dalam Penyelenggaraan Sistem Elektronik** (Pasal 6-11; Pasal 26-28; Pasal 33-34)

- Berlaku bila: PSE yang dikategorikan
- Kewajiban: Sistem elektronik dikategorikan strategis, tinggi atau rendah lewat penilaian mandiri yang dilaporkan dan diverifikasi BSSN. Strategis wajib SNI ISO/IEC 27001 ditambah standar BSSN dan K/L; tinggi SNI ISO/IEC 27001 dan/atau standar BSSN; rendah SNI ISO/IEC 27001 atau standar BSSN. Sertifikat SMPI berlaku paling lama 3 tahun, audit pengawasan minimal sekali setahun, audit khusus bila terjadi insiden.
- Kaitan BCP/siber: Kategori sistem menentukan seberapa ketat SMKI, termasuk kontrol kelangsungan A.5.29, A.5.30, A.8.13, A.8.14.
- Langkah audit: M08; A06
- Status cek: Dibaca dari pasal.id (penyaji teks pihak ketiga). Status berlaku belum dicek ke JDIH BSSN.

### Pelindungan data pribadi

**R08. UU 27/2022 Pelindungan Data Pribadi** (Pasal 35; Pasal 38; Pasal 39 ayat (1)-(3))

- Berlaku bila: Semua yang memproses data pribadi
- Kewajiban: Pengendali wajib melindungi dan memastikan keamanan data pribadi dengan langkah teknis operasional dan tingkat keamanan sesuai sifat dan risiko data; melindungi dari pemrosesan tidak sah; mencegah akses tidak sah dengan sistem keamanan yang andal, aman dan bertanggung jawab.
- Kaitan BCP/siber: Backup dan salinan DR juga berisi data pribadi: enkripsi dan kontrol akses backup ikut tunduk pada pasal ini.
- Langkah audit: F09; F10; F13; M05
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R09. UU 27/2022** (Pasal 46 ayat (1)-(3))

- Berlaku bila: Semua yang memproses data pribadi
- Kewajiban: Bila terjadi kegagalan pelindungan data pribadi, pengendali wajib memberitahukan secara tertulis paling lambat 3x24 jam kepada subjek data pribadi dan lembaga. Isi minimal: data pribadi yang terungkap, kapan dan bagaimana terungkap, upaya penanganan dan pemulihan. Dalam hal tertentu wajib memberitahu masyarakat.
- Kaitan BCP/siber: Notifikasi PDP berjalan paralel dengan pemulihan layanan. Rencana komunikasi krisis harus memuatnya.
- Langkah audit: M05; H03
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R10. UU 27/2022** (Pasal 47; Pasal 51 ayat (1)-(6))

- Berlaku bila: Semua yang memproses data pribadi
- Kewajiban: Pengendali bertanggung jawab dan wajib dapat membuktikan kepatuhan. Prosesor memproses sesuai perintah pengendali; tanggung jawab tetap pada pengendali; prosesor yang melibatkan prosesor lain wajib mendapat persetujuan tertulis pengendali.
- Kaitan BCP/siber: Penyedia cloud, backup-as-a-service dan vendor DR adalah prosesor. Kontraknya harus mengatur pemulihan dan notifikasi.
- Langkah audit: M07; K01-K04
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R11. UU 27/2022** (Pasal 53 ayat (1); Pasal 74)

- Berlaku bila: Bila memenuhi kriteria
- Kewajiban: Pengendali dan prosesor wajib menunjuk pejabat atau petugas pelindungan data bila memproses untuk pelayanan publik, melakukan pemantauan sistematis berskala besar, atau memproses data spesifik/tindak pidana berskala besar. Masa penyesuaian 2 tahun sejak diundangkan (sudah berakhir Oktober 2024).
- Kaitan BCP/siber: Petugas pelindungan data adalah peran dalam tim krisis saat kebocoran data.
- Langkah audit: M06
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan. Catatan: Putusan MK 151/PUU-XXII/2024 disebut mengubah 'dan' menjadi 'dan/atau' di Pasal 53 (sumber sekunder, belum dibaca).

**R12. PP 33/2026 Peraturan Pelaksanaan UU PDP** (Pasal 114-119 (kegagalan pelindungan); Pasal 120-122 (penilaian dampak); Pasal 123, 130 (keamanan); Pasal 142-147 (pejabat PDP))

- Berlaku bila: Semua yang memproses data pribadi (mulai 16 Jan 2027)
- Kewajiban: Notifikasi tertulis kepada subjek data dan Lembaga paling lambat 3x24 jam, terhitung sejak kegagalan pelindungan diketahui secara pasti, patut dan wajar; isi minimal: data yang terungkap, kapan dan bagaimana, upaya penanganan dan pemulihan, ditambah kontak pejabat PDP atau narahubung (Pasal 114). Pemberitahuan kepada masyarakat bila mengganggu pelayanan publik dan/atau berdampak serius terhadap kepentingan masyarakat (Pasal 115). Dokumentasi kegagalan disampaikan kepada Lembaga (Pasal 116). Prosesor melapor kepada pengendali pada kesempatan pertama (Pasal 118). Penilaian dampak wajib sebelum pemrosesan berisiko tinggi (Pasal 120-121). Langkah keamanan antara lain pseudonimisasi, enkripsi dan pengujian berkala (Pasal 123).
- Kaitan BCP/siber: Log dan laporan forensik menjadi bukti kapan jam 3x24 mulai berjalan. Kontrak vendor harus mewajibkan laporan insiden ke pengendali pada kesempatan pertama.
- Langkah audit: M05; M06; M07
- Status cek: Pasal dibaca dari salinan teks PP yang diunggah pemerintahdigital.id (bukan situs resmi pemerintah). Tanggal berlaku 16 Januari 2027 dari ringkasan sekunder; bagian penutup tidak terbaca.

**R13. UU 27/2022 dan PP 33/2026** (Lembaga PDP)

- Berlaku bila: Semua yang memproses data pribadi
- Kewajiban: Lembaga penerima notifikasi menurut UU PDP belum terbentuk per berita September 2026 (sumber sekunder). Pastikan prosedur notifikasi menyebut cara menentukan penerima sampai lembaga terbentuk.
- Kaitan BCP/siber: Prosedur notifikasi tidak boleh berhenti hanya karena alamat lembaga belum ada; subjek data tetap harus diberi tahu.
- Langkah audit: M05
- Status cek: Sumber sekunder (ringkasan pihak ketiga). Baca teks resmi dulu.

### E-commerce

**R14. PP 80/2019 Perdagangan Melalui Sistem Elektronik** (Pasal 24 ayat (1)-(3); Pasal 25 ayat (1)-(2); Pasal 30 ayat (2); Pasal 59 ayat (2) huruf g dan h)

- Berlaku bila: E-commerce (PPMSE)
- Kewajiban: PPMSE wajib menjaga sistem elektronik yang aman, andal dan bertanggung jawab dengan prosedur dan sistem pencegahan dan penanggulangan. Data transaksi keuangan disimpan paling singkat 10 tahun, data nonkeuangan paling singkat 5 tahun. Metode harus menjamin keutuhan bukti transaksi. Wajib sistem pengamanan yang patut untuk mencegah kebocoran data pribadi.
- Kaitan BCP/siber: Retensi 10/5 tahun berlaku juga untuk backup dan arsip: restore data lama harus mungkin. PP 80/2019 tidak mengatur rencana keberlangsungan secara eksplisit.
- Langkah audit: M09; F08; F14
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

### Pembayaran (Bank Indonesia)

**R15. PBI 23/6/PBI/2021 Penyedia Jasa Pembayaran** (Pasal 29 huruf d; Pasal 47 ayat (1) huruf a, d, e)

- Berlaku bila: PJP (izin BI)
- Kewajiban: PJP harus punya prosedur, mekanisme dan infrastruktur penanganan kesinambungan kegiatan usaha (business continuity); kebijakan dan prosedur tertulis sistem informasi; pengamanan data; audit sistem informasi secara berkala.
- Kaitan BCP/siber: Dasar wajib BCP dan audit SI untuk aplikasi pembayaran.
- Langkah audit: M02; M08; A02
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan. Status per 29 Desember 2026: halaman BI dan JDIH BPK mencatat PBI 23/6/PBI/2021 Berlaku tanpa catatan pencabutan atau perubahan; JDIH BPK mencatat PBI 10/2025 hanya mencabut PBI 22/23/PBI/2020. Firma hukum menyebut sebagian aspeknya diganti PBI 10/2025. Mulai 31 Maret 2026 pakai juga PBI 10/2025 jo. PADG 32/2025 (lihat R26); bila bertentangan, ikuti kerangka baru. Ketentuan penutup PBI 10/2025 belum terbaca, jadi pasal yang tergantikan belum bisa dipastikan.

**R16. PBI 23/6/PBI/2021** (Pasal 48 ayat (2)-(4), (6))

- Berlaku bila: PJP (izin BI)
- Kewajiban: Sistem elektronik pemrosesan transaksi (inisiasi, otorisasi, kliring, penyelesaian akhir) ditempatkan pada pusat data dan pusat pemulihan bencana di wilayah NKRI. Pemrosesan di luar negeri hanya dengan persetujuan Bank Indonesia.
- Kaitan BCP/siber: Region cloud cadangan di luar negeri tanpa persetujuan BI tidak memenuhi syarat sebagai DRC.
- Langkah audit: M03; E05
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan. Status per 29 Desember 2026: halaman BI dan JDIH BPK mencatat PBI 23/6/PBI/2021 Berlaku tanpa catatan pencabutan atau perubahan; JDIH BPK mencatat PBI 10/2025 hanya mencabut PBI 22/23/PBI/2020. Firma hukum menyebut sebagian aspeknya diganti PBI 10/2025. Mulai 31 Maret 2026 pakai juga PBI 10/2025 jo. PADG 32/2025 (lihat R26); bila bertentangan, ikuti kerangka baru. Ketentuan penutup PBI 10/2025 belum terbaca, jadi pasal yang tergantikan belum bisa dipastikan. Belum dicek apakah syarat pemrosesan dan DRC di wilayah NKRI dipertahankan di kerangka baru.

**R17. PBI 23/6/PBI/2021** (Pasal 71 ayat (1) huruf d, e, g, h (PJP sistemik); ayat (2) dan (3) untuk PJP kritikal dan umum)

- Berlaku bila: PJP (izin BI), menurut klasifikasi
- Kewajiban: PJP sistemik wajib punya pusat data dan pusat pemulihan bencana pada lokasi terpisah, uji coba rencana pemulihan bencana paling sedikit 1 kali setahun, audit TI oleh auditor independen eksternal paling sedikit 1 kali setahun, dan pengujian keamanan (penetration test) paling sedikit 1 kali setahun. PJP kritikal dan umum punya ketentuan serupa yang disesuaikan; PJP umum boleh memakai auditor TI independen internal.
- Kaitan BCP/siber: Frekuensi uji DRP dan audit TI menjadi kriteria hukum, bukan hanya praktik baik.
- Langkah audit: M03; M04; M08; J01-J05
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan. Frekuensi untuk PJP kritikal dan umum belum dicocokkan. Status per 29 Desember 2026: halaman BI dan JDIH BPK mencatat PBI 23/6/PBI/2021 Berlaku tanpa catatan pencabutan atau perubahan; JDIH BPK mencatat PBI 10/2025 hanya mencabut PBI 22/23/PBI/2020. Firma hukum menyebut sebagian aspeknya diganti PBI 10/2025. Mulai 31 Maret 2026 pakai juga PBI 10/2025 jo. PADG 32/2025 (lihat R26); bila bertentangan, ikuti kerangka baru. Ketentuan penutup PBI 10/2025 belum terbaca, jadi pasal yang tergantikan belum bisa dipastikan.

**R18. PBI 2/2024 Keamanan Sistem Informasi dan Ketahanan Siber** (Pasal 5; Pasal 11; Pasal 17 ayat (2); Pasal 24; Pasal 37 ayat (1) dan (3); Pasal 38 ayat (1)-(3); Pasal 39)

- Berlaku bila: PJP dan pihak lain yang diatur BI
- Kewajiban: Ditetapkan 18 April 2024. Penyelenggara wajib punya fungsi manajemen KKS, manajemen risiko siber dan audit KKS (internal dan/atau eksternal independen); analisis dampak bisnis; rencana penanganan dan pemulihan insiden siber termasuk sasaran waktu dan titik pemulihan; tim tanggap insiden siber; simulasi dan uji coba yang komprehensif dan berkala (rincian di PADG); evaluasi dan perbaikan rencana dari hasil uji.
- Kaitan BCP/siber: Mewajibkan BIA dan RTO/RPO untuk insiden siber, serta uji pemulihan berkala.
- Langkah audit: M02; M04; C01-C05; G01-G07; J01-J05
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R19. PBI 2/2024; PADG 24/2024 jo. PADG 29/2026** (PBI 2/2024 Pasal 40 huruf b; Pasal 54 ayat (4); Pasal 55 ayat (3). PADG 29/2026 (25 September 2026))

- Berlaku bila: PJP dan pihak lain yang diatur BI
- Kewajiban: Notifikasi awal insiden siber paling lama 1 jam setelah diketahui; laporan insiden siber paling lama 3 hari kalender setelah insiden terjadi; laporan kemajuan penanganan dan pemulihan. FAQ BI: tidak ada pengecualian untuk libur panjang atau cuti bersama. Denda Rp5.000.000 per laporan yang terlambat atau tidak disampaikan. PADG 29/2026: laporan tahunan paling lambat 31 Januari.
- Kaitan BCP/siber: Batas 1 jam berarti eskalasi ke pejabat pelapor harus bisa berjalan malam hari dan hari libur.
- Langkah audit: M05; M10; G03
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan. Isi PADG 29/2026 dibaca dari halaman BI.

**R20. PBI 2/2024; PBI 10/2025 Pengaturan Industri Sistem Pembayaran** (PBI 2/2024 Pasal 10 ayat (1) huruf b, Pasal 27 huruf a, Pasal 38 ayat (2); PBI 10/2025 Pasal 70 ayat (2) huruf c)

- Berlaku bila: PJP dan pihak lain yang diatur BI
- Kewajiban: Pengamanan pihak ketiga di setiap tahap siklus kerja; uji pemulihan boleh melibatkan pihak lain. Perjanjian dengan penyelenggara penunjang yang kritikal atau penting memuat rencana keberlangsungan bisnis dan rencana pemulihan bencana.
- Kaitan BCP/siber: Kontrak vendor OTP, cloud, dan payment switch harus memuat BCP/DRP.
- Langkah audit: M07; K01-K04
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan. PBI 10/2025 ditetapkan 24 Desember 2025, berlaku 31 Maret 2026 (halaman BI, JDIH BPK). Menurut JDIH BPK, peraturan yang dicabut: PBI 22/23/PBI/2020. Teks ketentuan penutup belum terbaca langsung.

**R26. PBI 10/2025 Pengaturan Industri Sistem Pembayaran jo. PADG 32/2025** (PBI 10/2025 Pasal 23 dan ketentuan penutup (masa penyesuaian); PADG 32/2025 menurut FAQ resmi BI nomor 16, 18, 20-22, 27)

- Berlaku bila: PSP (izin BI), mulai 31 Maret 2026
- Kewajiban: PBI 10/2025 berlaku 31 Maret 2026; PSP yang belum memenuhi persyaratan diberi waktu penyesuaian paling lama 3 tahun (dapat diperpanjang BI paling lama 2 tahun). Menurut FAQ PADG 32/2025: business continuity management mencakup data center dan disaster recovery center pada lokasi terpisah dengan kapasitas setara memperhatikan analisis dampak bisnis; rencana pemulihan bencana aplikasi dan infrastruktur diuji ke DRC paling sedikit 1 kali setahun; audit TI oleh auditor internal independen atau auditor eksternal terdaftar; laporan audit sistem informasi paling lambat 10 hari kerja setelah audit selesai; Penyelenggara Penunjang kritikal dan penting wajib terdaftar. PADG 32/2025 mencabut PADG 24/7/PADG/2022.
- Kaitan BCP/siber: Kriteria DC/DRC, uji DRP tahunan dan audit TI untuk audit atas periode setelah 31 Maret 2026. Untuk periode sebelumnya pakai R15-R17.
- Langkah audit: M03; M04; M07; M08; J01-J05
- Status cek: Tanggal berlaku dan masa penyesuaian dari halaman PBI 10/2025 di bi.go.id; isi PADG dari FAQ resmi BI (FAQ menyebut nomor 32 dan sekali 35, cocokkan). Pasal PADG 32/2025 belum dibaca langsung.

### Pinjaman daring (OJK)

**R21. POJK 40/2024 Layanan Pendanaan Bersama Berbasis Teknologi Informasi** (Pasal 11 ayat (1) dan (3); Pasal 52; Pasal 56 ayat (3)-(7))

- Berlaku bila: LPBBTI (izin OJK)
- Kewajiban: Wajib mendaftar sebagai PSE paling lambat 30 hari kalender sejak izin usaha terbit, dan dilarang melakukan pendanaan sebelum terdaftar. Wajib punya tenaga ahli TI (database, jaringan, keamanan sistem elektronik, pemrograman). Operasional TI (pengelolaan akses pengguna dan pangkalan data) tidak boleh dialihdayakan; pada alih daya pengembangan, kode sumber dan akses server production dimiliki penyelenggara; pihak ketiga berbadan hukum Indonesia.
- Kaitan BCP/siber: Pemulihan database dan akses darurat tidak boleh bergantung sepenuhnya pada vendor alih daya.
- Langkah audit: M01; M07; F10
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R22. POJK 4/POJK.05/2021 Manajemen Risiko Penggunaan TI oleh LJKNB** (Pasal 2 huruf d angka 3; Pasal 16; Pasal 19; Pasal 22; Pasal 23; Pasal 31; Pasal 34 ayat (2))

- Berlaku bila: LPBBTI (izin OJK)
- Kewajiban: Ditetapkan 9 Maret 2021, mencakup penyelenggara pinjam meminjam uang berbasis TI. Wajib punya Rencana Pemulihan Bencana, diuji coba berkala untuk aplikasi inti dan infrastruktur kritikal dengan melibatkan satuan kerja pengguna; jangka waktu uji dan kaji ulang ditetapkan di kebijakan tertulis. Pusat data dan pusat pemulihan bencana menurut total aset (di atas Rp1 triliun, atau mayoritas usaha memakai TI: wajib keduanya), di wilayah Indonesia, lokasi berbeda; di luar negeri dilarang kecuali disetujui OJK (permohonan paling lambat 3 bulan sebelumnya). Audit intern TI berkala. Laporan kejadian kritis, penyalahgunaan atau kejahatan TI paling lambat 5 hari kerja setelah diketahui; terlambat didenda Rp500.000 per hari, maksimal Rp25.000.000.
- Kaitan BCP/siber: Kriteria utama untuk DRP, DRC, uji DRP dan pelaporan insiden pada fintech lending.
- Langkah audit: M03; M04; M05; M08; E05; J01-J05
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan. Status per 29 Desember 2026: JDIH BPK mencatat Berlaku tanpa peraturan yang mencabut atau mengubahnya; halaman OJK tanpa catatan pencabutan. POJK 28/2025 (manajemen risiko perasuransian, penjamin, dana pensiun) mencabut POJK 44/POJK.05/2020, bukan POJK ini. Pasal 16, 23, 31 dan 34 dicocokkan ulang 29 Desember 2026.

**R23. SEOJK 22/SEOJK.05/2021** (Romawi V angka 24-25, 30-40; Romawi VIII angka 1)

- Berlaku bila: LPBBTI (izin OJK)
- Kewajiban: Ditetapkan 24 Agustus 2021, berlaku untuk penyelenggara pinjam meminjam uang berbasis TI. Rencana pemulihan bencana memuat prosedur tanggap darurat, pemulihan sistem dan sinkronisasi data; komponen SDM, TI dan aplikasi inti, komunikasi. Uji coba mencakup frekuensi, ruang lingkup, skenario, dan laporan hasil; melibatkan penyedia jasa TI bila dipakai; RPB dikinikan. Pusat pemulihan bencana tidak di wilayah rawan gempa, banjir atau petir, dan terhubung ke infrastruktur komunikasi dan listrik yang berbeda dari pusat data. Laporan kejadian kritis disampaikan daring lewat sistem OJK.
- Kaitan BCP/siber: Daftar isi minimum DRP dan laporan uji DRP yang bisa dipakai auditor sebagai checklist.
- Langkah audit: M03; M04; E05; J03
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R24. POJK 42/2024 Penerapan Manajemen Risiko bagi PVML** (Pasal 1 angka 1; Pasal 4 ayat (3); Pasal 12 ayat (1) huruf e; Pasal 33-35; Pasal 41 huruf b)

- Berlaku bila: LPBBTI (izin OJK)
- Kewajiban: Ditetapkan 24 Desember 2024, mencakup LPBBTI. Wajib manajemen risiko paling sedikit risiko kredit, operasional, strategis, hukum, kepatuhan dan reputasi; rencana darurat dalam kondisi terburuk (contingency plan); penilaian sendiri profil risiko tahunan, disampaikan paling lambat 15 Februari tahun berikutnya; laporan profil risiko lain paling lambat 1 bulan setelah kondisi berpotensi kerugian signifikan diketahui.
- Kaitan BCP/siber: Risiko gangguan TI masuk risiko operasional; contingency plan harus konsisten dengan BCP/DRP.
- Langkah audit: M10; D01-D04
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

**R25. SEOJK 19/SEOJK.06/2025 Penyelenggaraan LPBBTI** (Romawi II angka 5; Romawi IV angka 3, 7-11; Romawi VII angka 7, 9, 12)

- Berlaku bila: LPBBTI (izin OJK)
- Kewajiban: Ditetapkan 31 Juli 2025. Penyelenggara mengoperasikan penuh sistem elektroniknya; operasional TI tidak dialihdayakan; wajib menjaga kerahasiaan, keamanan, keutuhan dan ketersediaan data pribadi, data transaksi dan data keuangan sejak diperoleh sampai dimusnahkan; mencegah akses tidak sah.
- Kaitan BCP/siber: Ketersediaan data transaksi sampai dimusnahkan berarti backup dan arsip termasuk lingkup.
- Langkah audit: M07; F01-F19
- Status cek: Dibaca dari salinan resmi (ekstraksi teks). Cocokkan kata per kata sebelum dikutip di laporan.

## Matriks notifikasi

| Pemicu | Penerima | Batas waktu | Dasar | Berlaku untuk |
|---|---|---|---|---|
| Insiden siber | Pengawas Bank Indonesia (notifikasi awal) | Paling lama 1 jam setelah diketahui | PBI 2/2024 Pasal 40 huruf b; FAQ PBI 2/2024 | PJP dan pihak lain yang diatur BI |
| Insiden siber | Pengawas Bank Indonesia (laporan insiden) | Paling lama 3 hari kalender setelah terjadi | PBI 2/2024 Pasal 40 huruf b | PJP dan pihak lain yang diatur BI |
| Kejadian kritis, penyalahgunaan atau kejahatan TI | OJK (direktorat pengawas) | Paling lambat 5 hari kerja setelah diketahui | POJK 4/POJK.05/2021 Pasal 31 ayat (2) | LPBBTI |
| Kegagalan pelindungan data pribadi | Subjek data dan lembaga PDP (masyarakat dalam hal tertentu) | Paling lambat 3x24 jam, sejak diketahui secara pasti, patut dan wajar | UU 27/2022 Pasal 46; PP 33/2026 Pasal 114-116 (mulai 16 Jan 2027) | Semua pengendali data pribadi |
| Kegagalan pelindungan data pribadi di sisi prosesor (vendor) | Pengendali data | Pada kesempatan pertama | PP 33/2026 Pasal 118 (mulai 16 Jan 2027) | Prosesor data, mis. penyedia cloud dan SaaS |
| Kegagalan atau gangguan serius akibat perbuatan pihak lain | Aparat penegak hukum dan K/L terkait | Segera, dalam kesempatan pertama | PP 71/2019 Pasal 24 ayat (3) | Semua PSE |
| Kegagalan pelindungan data pribadi | Pemilik data pribadi | Tertulis (tanpa angka waktu) | PP 71/2019 Pasal 14 ayat (5) | Semua PSE; kini diatur lebih rinci oleh UU PDP |

## Langkah uji area M

| ID | Sub-area | Kriteria |
|---|---|---|
| M01 | Penentuan sektor dan status PSE | PP 71/2019 Pasal 2 ayat (5), Pasal 6 ayat (1); POJK 40/2024 Pasal 11; ISO 22301:2019 4.2.2 |
| M02 | Register regulasi lengkap | ISO 22301:2019 4.2.2; ISO/IEC 27001:2022 A.5.31; PP 71/2019 Pasal 3, 13, 19; PBI 23/6/PBI/2021 Pasal 29 huruf d; PBI 2/2024 |
| M03 | Lokasi pusat data dan pusat pemulihan bencana | PBI 23/6/PBI/2021 Pasal 48 ayat (4) dan (6), Pasal 71 (sampai 30 Maret 2026); PBI 10/2025 jo. PADG 32/2025 (mulai 31 Maret 2026); POJK 4/POJK.05/2021 Pasal 22-23; SEOJK 22/SEOJK.05/2021 Romawi V angka 24-25; PP 71/2019 Pasal 21 |
| M04 | Uji DRP memenuhi frekuensi regulator | PBI 23/6/PBI/2021 Pasal 71 (PJP sistemik: paling sedikit 1 kali setahun); PADG 32/2025 (uji DRP ke DRC paling sedikit 1 kali setahun, mulai 31 Maret 2026); PBI 2/2024 Pasal 38-39; POJK 4/POJK.05/2021 Pasal 16; SEOJK 22/SEOJK.05/2021 Romawi V angka 38-40 |
| M05 | Matriks notifikasi insiden dan kegagalan PDP | PBI 2/2024 Pasal 40 huruf b (1 jam / 3 hari kalender); POJK 4/POJK.05/2021 Pasal 31 (5 hari kerja); UU 27/2022 Pasal 46 (3x24 jam); PP 71/2019 Pasal 24 ayat (3); ISO/IEC 27001:2022 A.5.24, A.5.26 |
| M06 | Pejabat pelindungan data dan DPIA | UU 27/2022 Pasal 53 ayat (1); PP 33/2026 Pasal 120-122 (penilaian dampak) dan Pasal 142-147 (pejabat PDP), berlaku 16 Januari 2027 |
| M07 | Pihak ketiga, alih daya dan prosesor data | PBI 10/2025 Pasal 70 ayat (2) huruf c; PP 33/2026 Pasal 118; PBI 2/2024 Pasal 10, 27; POJK 40/2024 Pasal 56; SEOJK 19/SEOJK.06/2025 Romawi IV; UU 27/2022 Pasal 51 |
| M08 | Audit TI, uji keamanan dan sertifikasi | PBI 23/6/PBI/2021 Pasal 47 ayat (1) huruf e, Pasal 71; PADG 32/2025 (audit TI, laporan 10 hari kerja); PBI 2/2024 Pasal 17 ayat (2); POJK 4/POJK.05/2021 Pasal 19; Peraturan BSSN 8/2020 Pasal 6-11, 26-28 |
| M09 | Retensi dan restore data transaksi | PP 80/2019 Pasal 25 ayat (1) (10 tahun data transaksi keuangan, 5 tahun nonkeuangan), Pasal 30 ayat (2); SEOJK 19/SEOJK.06/2025 Romawi VII angka 9 |
| M10 | Pelaporan berkala ke regulator | PADG 24/2024 jo. PADG 29/2026 (laporan tahunan KKS paling lambat 31 Januari); POJK 42/2024 Pasal 33-34 (penilaian sendiri profil risiko, paling lambat 15 Februari) |

Prosedur lengkap, bukti PBC (P37-P42) dan sampel ada di Excel dan PDF.

## Sumber

- [UU 27/2022 Pelindungan Data Pribadi (JDIH Kemenkeu)](https://jdih.kemenkeu.go.id/download/46c17b53-4a45-411c-9b76-c6799e5769fc/UU_Nomor_27_Tahun_2022%20Perlindungan%20Data%20Pribadi.pdf): Pasal 35, 38, 39, 46, 47, 51, 53 ayat (1), 74.
- [PP 71/2019 PSTE (JDIH Kemenkeu)](https://jdih.kemenkeu.go.id/FullText/2019/71TAHUN2019PP.pdf): Pasal 2-4, 6, 13, 14, 19-26.
- [PP 80/2019 PMSE (peraturan.go.id)](https://peraturan.go.id/files/pp80-2019bt.pdf): Pasal 14, 21, 24, 25, 28, 30, 57-59.
- [Peraturan BSSN 8/2020 (pasal.id, pihak ketiga)](https://pasal.id/peraturan/perban/peraturan-bssn-no-8-tahun-2020): Pasal 4-11, 26-34. Status berlaku belum dicek ke JDIH BSSN.
- [PBI 23/6/PBI/2021 Penyedia Jasa Pembayaran (bi.go.id)](https://www.bi.go.id/elicensing/helps/PBI_230621%20Penyedia%20Jasa%20Pembayaran.pdf): Pasal 26, 29, 45-48, 50, 71, 72. Teks terpotong setelah Pasal 108.
- [PBI 2/2024 Keamanan Sistem Informasi dan Ketahanan Siber (peraturan.go.id)](https://peraturan.go.id/files/peraturan-bi-no-2-tahun-2024.pdf): Pasal 5, 7-19, 20-45, 54-55, 62-63.
- [FAQ PBI 2/2024 (bi.go.id)](https://www.bi.go.id/id/publikasi/peraturan/Documents/FAQ_PBI_022024.pdf): Batas waktu notifikasi, tanpa pengecualian hari libur.
- [PADG 29/2026 perubahan PADG 24/2024 (bi.go.id)](https://www.bi.go.id/id/publikasi/peraturan/Pages/PADG-292026.aspx): Halaman ringkasan: tanggal, laporan tahunan, denda.
- [PBI 10/2025 Pengaturan Industri Sistem Pembayaran (bi.go.id)](https://www.bi.go.id/id/publikasi/peraturan/Documents/PBI-102025.pdf): Pasal 45, 70, 103. Ketentuan penutup tidak terbaca.
- [POJK 40/2024 LPBBTI (peraturan.go.id)](https://peraturan.go.id/files/peraturan-ojk-no-40-tahun-2024.pdf): Pasal 11, 50-59. Tidak memuat pusat data atau DRP.
- [POJK 4/POJK.05/2021 (ojk.go.id)](https://ojk.go.id/id/regulasi/Documents/Pages/Penerapan-Manajemen-Risiko-dalam-Penggunaan-Teknologi-Informasi-oleh-Lembaga-Jasa-Keuangan-Nonbank/pojk%204-2021.pdf): Pasal 2, 16, 18-23, 25, 31, 34.
- [SEOJK 22/SEOJK.05/2021 (ojk.go.id)](https://ojk.go.id/id/regulasi/Documents/Pages/Penerapan-Manajemen-Risiko-Dalam-Penggunaan-TI-Oleh-LJK-Nonbank/SEOJK%2022%20-%2005%20-%202021.pdf): Romawi I, II, V, VIII.
- [POJK 42/2024 Manajemen Risiko PVML (peraturan.go.id)](https://peraturan.go.id/files/peraturan-ojk-no-42-tahun-2024.pdf): Pasal 1, 4, 12, 15, 17, 21, 33-36, 41, 44-46.
- [SEOJK 19/SEOJK.06/2025 Penyelenggaraan LPBBTI (ojk.go.id)](https://www.ojk.go.id/id/regulasi/Documents/Pages/SEOJK-19-SEOJK06-2025-Penyelenggaraan-LPBBTI/SEOJK%2019-SEOJK06-2025%20Penyelenggaraan%20Layanan%20Pendanaan%20Bersama%20Berbasis%20Teknologi%20Informasi.pdf): Romawi I, II, IV, VII, XIII.
- [PP 33/2026 Pelaksanaan UU PDP (salinan teks di pemerintahdigital.id)](https://pemerintahdigital.id/assets/resources/PP33_2026-PeraturanPelaksanaanUU27_2022_PerlindunganDataPribadi.pdf): Pasal 114-123, 130, 142-147. Bagian penutup tidak terbaca.
- [PP 33/2026 (ringkasan SIP Law Firm, sekunder)](https://siplawfirm.id/resources/pp-33-2026-pelindungan-data-pribadi): Tanggal diundangkan dan berlaku.
- [Halaman PBI 10/2025 (bi.go.id)](https://www.bi.go.id/id/publikasi/peraturan/Pages/PBI_102025.aspx): Berlaku 31 Maret 2026, masa penyesuaian.
- [FAQ PADG 32/2025 (bi.go.id)](https://www.bi.go.id/id/publikasi/peraturan/Documents/FAQ-PADG-322025.pdf): FAQ 16, 18, 20-22, 27: DC/DRC, uji DRP, audit TI, penunjang, pencabutan PADG 24/7/PADG/2022.
- [Hadiputranto Hadinoto & Partners, alert 2026 (sekunder)](https://www.hhp.co.id/en/alerts/2026/an-updated-regulatory-architecture-for-payment-system-industry): Menyebut PBI 22/23/PBI/2020 dicabut, PBI 23/6/PBI/2021 dan 23/7/PBI/2021 diganti sebagian.
- [JDIH BPK: PBI 10/2025](https://peraturan.bpk.go.id/Details/342569/peraturan-bi-no-10-tahun-2025): Ditetapkan 24 Desember 2025, berlaku 31 Maret 2026; status: mencabut PBI 22/23/PBI/2020.
- [JDIH BPK: PBI 23/6/PBI/2021](https://peraturan.bpk.go.id/Details/219348/peraturan-bi-no-236pbi2021): Status Berlaku; tidak ada catatan dicabut atau diubah.
- [Halaman PBI 23/6/PBI/2021 (bi.go.id)](https://www.bi.go.id/id/publikasi/peraturan/Pages/PBI_230621.aspx): Berlaku; tanpa catatan pengganti atau perubahan.
- [JDIH BPK: POJK 4/POJK.05/2021](https://peraturan.bpk.go.id/Details/227125): Status Berlaku; tidak ada pencabut atau pengubah; mencabut POJK 38/POJK.05/2020.
- [Baker McKenzie, Januari 2026 (sekunder)](https://www.bakermckenzie.com/en/insight/publications/2026/01/indonesia-updated-payment-system-regulatory-architecture): PBI 10/2025 mencabut PBI 22/23/PBI/2020 dan menggantikan beberapa aspek PBI 23/6/PBI/2021; izin lama tetap sah sepanjang sesuai kerangka baru.

## Batasan

- Pasal regulasi Indonesia dibaca dari salinan resmi lewat ekstraksi teks otomatis dan dikutip pendek atau diparafrasekan. Cocokkan kata per kata dengan teks resmi sebelum mengutip di laporan.
- Pasal PP 33/2026 dibaca dari salinan teks di situs non-pemerintah; tanggal berlaku 16 Januari 2027 dari ringkasan sekunder. Putusan MK 151/PUU-XXII/2024 hanya dari ringkasan sekunder.
- PBI 23/6/PBI/2021 (dicek 29 Desember 2026): halaman BI dan JDIH BPK mencatatnya Berlaku tanpa pencabut atau pengubah, dan JDIH BPK mencatat PBI 10/2025 hanya mencabut PBI 22/23/PBI/2020. Dua firma hukum menyebut sebagian aspeknya digantikan PBI 10/2025. Teks ketentuan penutup PBI 10/2025 tetap tidak terbaca (salinan BI terpotong, unduhan langsung diblokir), jadi pasal PBI 23/6/PBI/2021 mana yang tergantikan belum pasti. Untuk periode audit setelah 31 Maret 2026, uji terhadap PBI 10/2025 jo. PADG 32/2025 (R26) dan pakai PBI 23/6/PBI/2021 sebagai kriteria pelengkap yang tidak bertentangan.
- POJK 4/POJK.05/2021 (dicek 29 Desember 2026): JDIH BPK mencatat Berlaku tanpa pencabut atau pengubah; halaman OJK tanpa catatan pencabutan; pencarian tidak menemukan POJK pengganti. POJK 28/2025 mencabut POJK 44/POJK.05/2020, bukan POJK ini. OJK sedang menyusun RPOJK penyelenggaraan TI untuk sektor PMDK (masih rancangan, belum dibaca). Pasal yang dipakai tetap Pasal 16 (DRP, frekuensi uji di kebijakan tertulis), 23 (pusat data dan DRC di Indonesia), 31 ayat (2) (kejadian kritis 5 hari kerja) dan 34 ayat (2) (denda Rp500.000 per hari, maksimal Rp25.000.000).
- Peraturan BSSN 8/2020 dibaca dari situs pihak ketiga; status berlakunya belum dicek ke JDIH BSSN.
- POJK 30/2025 (ITSK), regulasi bank (mis. POJK 11/POJK.03/2022) dan Perpres 82/2022 (infrastruktur informasi vital) belum dipetakan.
