// Isi Jalur Belajar BCP cyber dari nol. Perusahaan contoh fiktif. Isi standar diparafrasekan, bukan kutipan.
import { term as T } from "./kamus.js";

export const LEVELS = [
  {
    id: "L0", badge: "🌱", title: "Apa itu BCP cyber?", goal: "Membedakan IRP, DRP, dan BCP, dan mengenal siklus BCM.",
    explain: `
      <p>Serangan siber seperti ${T("ransomware", "ransomware")}, cloud padam, atau kebocoran data bisa menghentikan layanan. ${T("bcp", "BCP")} menjawab tiga pertanyaan: proses apa yang harus tetap jalan, seberapa cepat harus pulih, dan siapa melakukan apa.</p>
      <p>Ada tiga rencana yang saling menyambung:</p>
      <ul><li>${T("irp", "IRP")}: menangani serangannya (deteksi, isolasi, pemberantasan).</li>
      <li>${T("drp", "DRP")}: memulihkan sistem TI.</li>
      <li>${T("bcp", "BCP")}: menjaga bisnis tetap jalan selama sistem belum pulih, misalnya layanan manual dan komunikasi ke pelanggan.</li></ul>
      <p>BCI Good Practice Guidelines (edisi 7.0) membagi pekerjaan BCM menjadi enam praktik: dua praktik manajemen (membangun ${T("bcms", "BCMS")} dan membudayakan kelangsungan bisnis) dan empat praktik teknis (Analisis, Desain Solusi, Menjalankan Solusi, Validasi).</p>
      <div class="cycle"><span>1 · Bangun BCMS</span><span>2 · Budayakan</span><span>3 · Analisis</span><span>4 · Desain solusi</span><span>5 · Jalankan solusi</span><span>6 · Validasi</span></div>`,
    example: {
      title: "Contoh: Sabtu pagi, ransomware di PT Aplikasi Kita (fiktif)",
      steps: [
        { s: "SOC mendeteksi server terenkripsi dan menjalankan IRP: isolasi server, amankan bukti.", why: "IRP dulu, karena serangan harus dihentikan sebelum pemulihan. Kalau langsung restore, sistem bisa terinfeksi lagi." },
        { s: "Tim TI menjalankan DRP: aktifkan region cadangan, restore database dari backup yang sudah diverifikasi.", why: "DRP fokus ke teknologi. Ia hanya berhasil kalau backup dan DR site sudah disiapkan dan diuji sebelumnya." },
        { s: "Bisnis menjalankan BCP: status page untuk pelanggan, layanan pelanggan menjawab manual, pembayaran dialihkan sementara.", why: "Sambil TI memulihkan sistem, pelanggan tetap dilayani di tingkat minimum yang disepakati." },
      ],
    },
    quiz: [
      { q: "Rencana mana yang fokus memulihkan sistem TI?", o: ["IRP", "DRP", "BCP"], a: 1, e: "DRP memulihkan teknologi. IRP menangani serangan, BCP menjaga bisnis tetap jalan." },
      { q: "Ransomware baru terdeteksi. Rencana yang pertama dipakai untuk menahan serangan adalah…", o: ["IRP", "DRP", "Rencana pemasaran"], a: 0, e: "IRP menangani deteksi, isolasi, dan pemberantasan." },
      { q: "Praktik BCI yang memastikan rencana benar-benar bekerja lewat latihan dan uji adalah…", o: ["Analisis", "Validasi", "Desain solusi"], a: 1, e: "Validasi mencakup latihan, uji, dan peninjauan." },
      { q: "BCP yang baik itu…", o: ["Satu dokumen yang dibuat sekali", "Sistem yang dipelihara, dilatih, dan diperbaiki terus", "Tanggung jawab tim TI saja"], a: 1, e: "Itulah sebabnya ISO 22301 berbentuk sistem manajemen (BCMS)." },
    ],
  },
  {
    id: "L1", badge: "⏱", title: "BIA dan angka waktu", goal: "Memahami MTPD, RTO, RPO dan menghitungnya.",
    explain: `
      <p>${T("bia", "BIA")} mencari proses paling penting dan seberapa cepat dampaknya jadi tidak tertahankan. ISO 22301 klausul 8.2.2 mewajibkannya.</p>
      <ul><li>${T("mtpd", "MTPD")}: batas terlama boleh berhenti.</li>
      <li>${T("rto", "RTO")}: target waktu kembali beroperasi. Selalu lebih pendek dari MTPD supaya ada ruang aman.</li>
      <li>${T("rpo", "RPO")}: batas data yang boleh hilang, dihitung dari salinan terakhir.</li>
      <li>${T("mbco", "MBCO")}: tingkat layanan minimum selama gangguan.</li></ul>
      <p><b>Kunci:</b> RTO menjawab "berapa lama", RPO menjawab "berapa banyak data". Jeda backup harus ≤ RPO.</p>`,
    calc: true,
    example: {
      title: "Contoh BIA: proses Pembayaran di aplikasi",
      steps: [
        { s: "Hitung dampak dari waktu ke waktu: 1 jam berhenti, keluhan naik. 4 jam, kerugian besar dan perhatian regulator.", why: "Dampak dinilai bertahap supaya terlihat kapan menjadi tidak tertahankan." },
        { s: "Tetapkan MTPD = 4 jam, karena di titik itu dampak tidak bisa diterima.", why: "MTPD lahir dari analisis dampak, bukan dari kemampuan TI." },
        { s: "Tetapkan RTO = 1 jam, lebih pendek dari MTPD, supaya ada waktu cadangan.", why: "Kalau RTO = MTPD, keterlambatan sedikit saja langsung melewati batas." },
        { s: "Tetapkan RPO = 15 menit, karena transaksi yang hilang sulit direkonstruksi.", why: "RPO menentukan jeda backup/replikasi: harus 15 menit atau lebih sering." },
      ],
    },
    quiz: [
      { q: "MTPD sebuah proses 8 jam. RTO yang masuk akal adalah…", o: ["12 jam", "4 jam", "24 jam"], a: 1, e: "RTO harus lebih pendek dari MTPD." },
      { q: "Backup berjalan tiap 6 jam, RPO 1 jam. Apakah sesuai?", o: ["Sesuai", "Tidak sesuai"], a: 1, e: "Data bisa hilang sampai 6 jam, melebihi RPO 1 jam." },
      { q: "RPO adalah…", o: ["Waktu untuk pulih", "Batas data yang boleh hilang", "Jumlah server cadangan"], a: 1, e: "Waktu pulih adalah RTO." },
      { q: "Klausul ISO 22301 yang mewajibkan BIA adalah…", o: ["8.2.2", "9.2", "10.1"], a: 0, e: "9.2 audit internal, 10.1 ketidaksesuaian." },
    ],
  },
  {
    id: "L2", badge: "🗄", title: "Strategi, backup, dan restore", goal: "Memilih strategi sesuai RTO/RPO dan memahami backup yang tahan ransomware.",
    explain: `
      <p>ISO 22301 klausul 8.3 mewajibkan strategi dan solusi yang memenuhi hasil BIA. Untuk sistem TI, kontrol ISO 27001 A.8.13 meminta ${T("backup", "backup")} dikelola sesuai kebijakan dan <b>diuji secara rutin</b>.</p>
      <p>Ransomware sering mencari lalu menghapus atau mengenkripsi backup yang bisa dijangkau. Karena itu CISA menganjurkan backup ${T("offline", "offline")} yang terenkripsi, diuji ketersediaan dan integritasnya. Banyak organisasi juga memakai backup ${T("immutable", "immutable")}.</p>
      <p>${T("321", "Pola 3-2-1-1-0")} populer, tapi itu praktik industri, bukan teks ISO atau NIST.</p>
      <p>Backup belum terbukti berguna sampai ${T("restore", "restore")}-nya diuji dan waktunya dibandingkan dengan RTO.</p>`,
    example: {
      title: "Contoh memilih strategi",
      steps: [
        { s: "Pembayaran: RTO 1 jam, RPO 15 menit. Pilih replikasi data dan region cadangan yang selalu siap (failover).", why: "Membangun ulang dari backup butuh berjam-jam, jadi tidak cukup untuk RTO 1 jam." },
        { s: "Notifikasi promo: RTO 72 jam. Cukup dibangun ulang dari backup harian.", why: "Strategi mahal hanya untuk proses yang benar-benar kritis. Ini alasan BIA penting." },
        { s: "Untuk semua backup: satu salinan immutable/offline, kredensial terpisah, uji restore kuartalan dengan waktu tercatat.", why: "Supaya backup selamat saat ransomware dan terbukti memenuhi RTO." },
      ],
    },
    quiz: [
      { q: "Backup berjalan tiap hari tapi tidak pernah diuji restore. Menurut ISO 27001 A.8.13…", o: ["Sesuai, yang penting ada backup", "Belum sesuai, backup harus diuji rutin"], a: 1, e: "Kontrol backup meminta salinan dipelihara dan diuji rutin." },
      { q: "Mengapa backup immutable penting saat ransomware?", o: ["Lebih cepat dibuat", "Tidak bisa diubah atau dihapus penyerang", "Lebih murah"], a: 1, e: "Penyerang sering menghapus backup lebih dulu." },
      { q: "Pola 3-2-1-1-0 berasal dari…", o: ["Teks ISO 27001", "Praktik industri"], a: 1, e: "Bagus dipakai, tapi bukan persyaratan standar." },
      { q: "Saat ransomware, sebelum restore sebaiknya…", o: ["Langsung restore backup terbaru", "Verifikasi integritas dan pindai malware", "Bayar tebusan"], a: 1, e: "NIST CSF 2.0 RC.RP-03: integritas backup diverifikasi sebelum dipakai." },
    ],
  },
  {
    id: "L3", badge: "🧭", title: "Wajib vs best practice, dan peta standar", goal: "Tahu mana yang wajib, mana pedoman, dan bagaimana standar saling terkait.",
    explain: `
      <p>Kesalahan paling umum auditor pemula adalah menyebut best practice sebagai pelanggaran. Ingat tiga label:</p>
      <ul><li><b>Wajib</b>: klausul ${T("shall", "shall")} di ISO 22301 dan ISO 27001 (klausul 4–10).</li>
      <li><b>Wajib lewat SoA</b>: kontrol ${T("annexa", "Annex A")} ISO 27001 wajib dipertimbangkan, boleh dikecualikan dengan alasan di ${T("soa", "SoA")}.</li>
      <li><b>Best practice</b>: ISO/IEC 27031, BCI GPG, NIST SP 800-34, CSF 2.0, SP 800-184. ${T("bp", "Pedoman")}, kecuali regulator atau kontrak mewajibkannya.</li></ul>
      <p>Untuk yang wajib, temuan bisa berupa ${T("nc", "ketidaksesuaian")}. Untuk best practice, gunakan ${T("ofi", "peluang perbaikan")}.</p>
      <div id="stdMap"></div>`,
    example: {
      title: "Contoh menilai satu kondisi",
      steps: [
        { s: "Kondisi: tidak ada backup offline. Kebijakan backup perusahaan tidak memintanya.", why: "Langkah pertama selalu: cari kriteria yang mewajibkan." },
        { s: "Cek ISO 27001 A.8.13: mewajibkan backup dikelola sesuai kebijakan dan diuji. Tidak menyebut offline secara eksplisit.", why: "Jangan menambah isi standar yang tidak tertulis." },
        { s: "Cek pedoman: CISA menganjurkan backup offline terenkripsi. Ini best practice.", why: "Pedoman memperkuat rekomendasi, tapi bukan dasar ketidaksesuaian." },
        { s: "Kesimpulan: peluang perbaikan berisiko tinggi. Kalau kebijakan sendiri memintanya, baru menjadi ketidaksesuaian.", why: "Temuan yang kriterianya tepat tidak bisa dipatahkan auditee." },
      ],
    },
    quiz: [
      { q: "ISO/IEC 27031 adalah…", o: ["Standar yang bisa disertifikasi", "Pedoman"], a: 1, e: "Sertifikasi BCMS memakai ISO 22301." },
      { q: "Kontrol A.5.30 dikecualikan di SoA dengan alasan yang kuat. Boleh?", o: ["Boleh, dengan justifikasi", "Tidak pernah boleh"], a: 0, e: "Annex A wajib dipertimbangkan; pengecualian butuh alasan yang masuk akal." },
      { q: "NIST SP 800-34 wajib bagi…", o: ["Semua perusahaan di Indonesia", "Instansi federal Amerika Serikat"], a: 1, e: "Bagi organisasi lain, ini pedoman." },
      { q: "Tidak ada backup offline, dan kebijakan tidak memintanya. Catat sebagai…", o: ["Ketidaksesuaian", "Peluang perbaikan"], a: 1, e: "Tidak ada kriteria wajib yang dilanggar." },
    ],
  },
  {
    id: "L4", badge: "🔍", title: "Siklus audit BCP (contoh lengkap)", goal: "Melihat satu audit BCP dari perencanaan sampai tindak lanjut.",
    explain: `
      <p>Audit membandingkan ${T("kondisi", "kondisi")} dengan ${T("kriteria", "kriteria")}. Kalau ada selisih, itu temuan. Glosarium IIA Global Internal Audit Standards (2024) mendefinisikan temuan sebagai celah antara kriteria evaluasi dan kondisi, dan ${T("akar", "akar penyebab")} sebagai alasan mendasar dari celah itu.</p>
      <p>Banyak auditor menulis temuan dengan lima unsur: kriteria, kondisi, penyebab, ${T("akibat", "akibat")}, dan rekomendasi.</p>`,
    example: {
      title: "Contoh: audit BCMS layanan aplikasi PT Aplikasi Kita (fiktif)",
      steps: [
        { s: "1 · Perencanaan. Ruang lingkup: BCMS layanan aplikasi. Kriteria: ISO 22301 8.2–8.6, ISO 27001 A.5.29, A.5.30, A.8.13, A.8.14, kebijakan backup internal. Risiko utama: ransomware.", why: "Kriteria harus jelas dari awal, karena hanya kriteria yang bisa melahirkan temuan." },
        { s: "2 · Program audit dan kertas kerja. Tiap kriteria diturunkan jadi langkah uji dan bukti yang diminta: kebijakan, BIA, BCP, laporan latihan, log job backup, laporan uji restore.", why: "Kertas kerja membuat pengujian bisa diulang dan diperiksa orang lain." },
        { s: "3 · Pengujian. Inspeksi dokumen, sampling 30 hari log job backup, observasi tim menjalankan restore, wawancara. Hasil: 4 job gagal tanpa tiket; restore database 6 jam, padahal RTO 4 jam.", why: "Bukti yang diamati langsung lebih kuat daripada pengakuan lisan." },
        { s: "4 · Temuan. Kriteria: ISO 22301 8.3 (solusi harus memenuhi RTO). Kondisi: restore 6 jam vs RTO 4 jam. Penyebab: belum ada runbook, restore manual satu orang. Akibat: data akun bisa tidak tersedia melewati RTO. Rekomendasi: runbook, otomatisasi, uji ulang sampai ≤ RTO, PIC dan tenggat.", why: "Lima unsur membuat temuan jelas, terukur, dan sulit dibantah." },
        { s: "5 · Pelaporan dan tindak lanjut. Bahas dengan auditee, sepakati rencana aksi dan tenggat, lalu verifikasi tindakan korektif (ISO 22301 10.1).", why: "Audit belum selesai sampai perbaikannya terbukti berjalan." },
      ],
    },
    quiz: [
      { q: "Unsur temuan yang menjawab 'apa yang seharusnya' adalah…", o: ["Kondisi", "Kriteria", "Akibat"], a: 1, e: "Kondisi menjawab 'apa yang terjadi'." },
      { q: "Auditor menyaksikan tim menjalankan restore langsung. Teknik ini disebut…", o: ["Observasi", "Wawancara"], a: 0, e: "Observasi atau reperformance memberi bukti yang lebih kuat." },
      { q: "Setelah auditee memperbaiki, auditor…", o: ["Langsung menutup temuan", "Memverifikasi tindakan korektif"], a: 1, e: "ISO 22301 10.1 meminta efektivitas tindakan korektif ditinjau." },
    ],
  },
  {
    id: "L5", badge: "✍", title: "Latihan menulis temuan", goal: "Menyusun temuan lima unsur sendiri dari bukti.",
    explain: `<p>Sekarang giliranmu. Baca bukti, lalu pilih kriteria, kondisi, penyebab, akibat, dan rekomendasi yang paling tepat. Setiap pilihan langsung diberi umpan balik.</p>`,
    practice: true,
    quiz: [],
  },
];

export const FINDING_CASES = [
  {
    id: "F1", title: "Uji restore lebih lama dari RTO",
    ev: "Laporan uji restore kuartal III: database 200 GB pulih dalam 6 jam. BIA: RTO data akun pelanggan 4 jam, MTPD 12 jam. Tidak ada rencana perbaikan. Restore dijalankan manual oleh satu DBA tanpa runbook tertulis.",
    parts: [
      { k: "Kriteria", o: [["ISO 22301 8.3: strategi dan solusi harus memenuhi kebutuhan hasil BIA (RTO 4 jam)", 1, "Tepat. Ini ukuran 'seharusnya'."], ["ISO 27001 A.8.24 tentang kriptografi", 0, "Tidak relevan dengan waktu restore."], ["NIST CSF RS.CO tentang komunikasi", 0, "Itu komunikasi insiden, bukan kemampuan pulih."]] },
      { k: "Kondisi", o: [["Uji restore 6 jam melebihi RTO 4 jam dan tidak ditindaklanjuti", 1, "Tepat. Fakta yang bisa dibuktikan."], ["Backup tidak pernah dilakukan", 0, "Bertentangan dengan bukti: backup ada dan diuji."], ["DBA kurang rajin", 0, "Itu opini, bukan kondisi berbasis bukti."]] },
      { k: "Penyebab", o: [["Belum ada runbook dan restore bergantung pada satu orang secara manual", 1, "Tepat. Akar masalah yang bisa diperbaiki."], ["Ada ransomware", 0, "Tidak ada insiden; ini uji terjadwal."], ["Auditor datang terlambat", 0, "Tidak berhubungan dengan selisih kondisi."]] },
      { k: "Akibat", o: [["Saat insiden, data akun bisa tidak tersedia melewati RTO dan mendekati MTPD", 1, "Tepat. Dampak ke bisnis jelas."], ["Laporan audit menjadi panjang", 0, "Bukan dampak ke organisasi."], ["Tidak ada akibat", 0, "Selisih 2 jam dari RTO adalah risiko nyata."]] },
      { k: "Rekomendasi", o: [["Susun runbook, otomatisasi restore, uji ulang sampai waktu ≤ RTO, tetapkan PIC dan tenggat", 1, "Tepat. Menyasar penyebab dan bisa diverifikasi."], ["Ganti DBA", 0, "Menyalahkan orang tidak memperbaiki proses."], ["Naikkan RTO jadi 8 jam supaya lulus", 0, "RTO berasal dari BIA; mengubahnya untuk menutupi celah itu keliru."]] },
    ],
  },
  {
    id: "F2", title: "Job backup gagal tanpa tindak lanjut",
    ev: "Kebijakan backup: job gagal wajib ditangani dalam 24 jam. Log 30 hari: 4 job database gagal, tidak ada tiket. Alert hanya dikirim ke email pribadi satu admin yang sedang cuti dua minggu.",
    parts: [
      { k: "Kriteria", o: [["Kebijakan backup internal dan ISO 27001 A.8.13: backup dipelihara sesuai kebijakan", 1, "Tepat. Kebijakan internal juga kriteria yang sah."], ["ISO 22301 9.3 tinjauan manajemen", 0, "Tinjauan manajemen bukan soal pemeliharaan job backup."], ["UU PDP Pasal 46", 0, "Itu tentang pemberitahuan kebocoran data."]] },
      { k: "Kondisi", o: [["4 job gagal dalam 30 hari tanpa penanganan", 1, "Tepat. Fakta dari log."], ["Semua job berhasil", 0, "Bertentangan dengan log."], ["Admin malas", 0, "Opini, bukan fakta."]] },
      { k: "Penyebab", o: [["Alert hanya ke satu orang tanpa eskalasi atau jadwal piket", 1, "Tepat. Proses yang bisa diperbaiki."], ["Software backup buatan luar negeri", 0, "Tidak menjelaskan selisih."], ["Server terlalu banyak", 0, "Tidak didukung bukti."]] },
      { k: "Akibat", o: [["Ada hari tanpa salinan yang sah; RPO bisa terlewati bila insiden terjadi", 1, "Tepat."], ["Biaya listrik naik", 0, "Tidak relevan."], ["Tidak ada akibat karena backup lain berhasil", 0, "Satu hari tanpa salinan tetap risiko."]] },
      { k: "Rekomendasi", o: [["Alihkan alert ke grup on-call dengan eskalasi, tinjau status job harian, ukur tingkat keberhasilan", 1, "Tepat."], ["Matikan alert supaya tidak mengganggu", 0, "Memperburuk masalah."], ["Hapus kebijakan 24 jam", 0, "Menurunkan kriteria tidak memperbaiki kondisi."]] },
    ],
  },
];

export const EXTRA_CARDS = [
  { f: "Klausul ISO 22301 yang mewajibkan BIA?", b: "8.2.2" },
  { f: "Klausul ISO 22301 tentang program latihan?", b: "8.5" },
  { f: "Klausul ISO 22301 tentang strategi dan solusi?", b: "8.3" },
  { f: "Klausul ISO 22301 audit internal?", b: "9.2" },
  { f: "Kontrol ISO 27001 tentang backup?", b: "A.8.13" },
  { f: "Kontrol ISO 27001 kesiapan ICT untuk kelangsungan bisnis?", b: "A.5.30" },
  { f: "Kontrol ISO 27001 keamanan informasi saat gangguan?", b: "A.5.29" },
  { f: "Kontrol ISO 27001 redundansi fasilitas?", b: "A.8.14" },
  { f: "Subkategori CSF 2.0: integritas backup diverifikasi sebelum restore?", b: "RC.RP-03" },
  { f: "Subkategori CSF 2.0: backup dibuat, dilindungi, dipelihara, diuji?", b: "PR.DS-11" },
  { f: "Batas waktu pemberitahuan kegagalan pelindungan data di UU PDP?", b: "3 × 24 jam (Pasal 46)" },
  { f: "Urutan aman: MTPD vs RTO?", b: "RTO lebih pendek dari MTPD" },
  { f: "Jeda backup harian, RPO 15 menit. Sesuai?", b: "Tidak. Jeda backup harus ≤ RPO." },
  { f: "Lima unsur temuan audit?", b: "Kriteria, kondisi, penyebab, akibat, rekomendasi" },
];

export const STD_NODES = [
  { id: "22301", x: 30, y: 30, w: 200, label: "ISO 22301:2019", sub: "BCMS · wajib, bisa sertifikasi", c: "w", d: "Persyaratan sistem manajemen kelangsungan bisnis. Klausul 4–10 wajib: konteks, kepemimpinan, BIA (8.2.2), strategi (8.3), rencana (8.4), latihan (8.5), evaluasi (8.6), audit (9.2), perbaikan (10)." },
  { id: "27001", x: 270, y: 30, w: 200, label: "ISO/IEC 27001:2022", sub: "ISMS · wajib, bisa sertifikasi", c: "w", d: "Persyaratan sistem manajemen keamanan informasi. Annex A yang terkait BCP: 5.29 keamanan saat gangguan, 5.30 kesiapan ICT, 8.13 backup, 8.14 redundansi." },
  { id: "27031", x: 270, y: 140, w: 200, label: "ISO/IEC 27031:2025", sub: "pedoman kesiapan ICT", c: "b", d: "Pedoman bagaimana TI siap mendukung kelangsungan bisnis. Cara praktis memenuhi A.5.30." },
  { id: "gpg", x: 30, y: 140, w: 200, label: "BCI GPG 7.0", sub: "pedoman praktisi", c: "b", d: "Good Practice Guidelines dari BCI: enam praktik profesional untuk menjalankan BCM." },
  { id: "csf", x: 510, y: 30, w: 200, label: "NIST CSF 2.0", sub: "framework · Respond & Recover", c: "n", d: "Framework manajemen risiko siber. Respond (RS) dan Recover (RC) paling dekat dengan BCP; PR.DS-11 untuk backup." },
  { id: "80034", x: 510, y: 140, w: 200, label: "NIST SP 800-34 Rev.1", sub: "contingency planning", c: "n", d: "Tujuh langkah contingency planning untuk sistem informasi. Wajib hanya untuk instansi federal AS." },
  { id: "800184", x: 510, y: 250, w: 200, label: "NIST SP 800-184", sub: "pemulihan peristiwa siber", c: "n", d: "Perencanaan pemulihan, playbook, uji, dan metrik setelah serangan siber." },
  { id: "80061", x: 270, y: 250, w: 200, label: "NIST SP 800-61 Rev.3", sub: "respons insiden", c: "n", d: "Rekomendasi respons insiden yang diselaraskan dengan CSF 2.0 (April 2025)." },
  { id: "cp9", x: 510, y: 360, w: 200, label: "NIST SP 800-53 CP-9", sub: "kontrol backup", c: "n", d: "Kontrol backup sistem dan enhancement-nya: uji keandalan, uji restore sampling, penyimpanan terpisah, kriptografi." },
  { id: "pdp", x: 30, y: 250, w: 200, label: "UU PDP No. 27/2022", sub: "regulasi Indonesia", c: "r", d: "Pelindungan data pribadi. Pasal 46: pemberitahuan tertulis kegagalan pelindungan data paling lambat 3 × 24 jam." },
];
export const STD_LINKS = [["22301", "27001"], ["27001", "27031"], ["22301", "gpg"], ["27001", "csf"], ["csf", "80034"], ["80034", "800184"], ["csf", "80061"], ["800184", "cp9"], ["27001", "cp9"], ["22301", "pdp"], ["80061", "pdp"]];
