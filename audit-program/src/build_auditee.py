"""Template kerja auditee: python3 src/build_auditee.py <folder-keluaran>
Hasil: template-kerja-auditee.xlsx dan kerangka-drp.md. Contoh isi fiktif (PT Aplikasi Kita)."""
import sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule, FormulaRule
from openpyxl.utils import get_column_letter

outdir = sys.argv[1]; os.makedirs(outdir, exist_ok=True)
VERSI = "v1.0 (27 Desember 2026)"
F = "Arial"; NAVY = "1F3864"
hf = Font(name=F, bold=True, color="FFFFFF", size=10); hfill = PatternFill("solid", fgColor=NAVY)
inf = PatternFill("solid", fgColor="FFF2CC"); inh = PatternFill("solid", fgColor="BF8F00")
calc = PatternFill("solid", fgColor="E2EFDA"); calch = PatternFill("solid", fgColor="548235")
ex = PatternFill("solid", fgColor="EDEDED")
body = Font(name=F, size=9); bold = Font(name=F, size=9, bold=True); ital = Font(name=F, size=9, italic=True, color="595959")
wrap = Alignment(wrap_text=True, vertical="top")
thin = Side(style="thin", color="A6A6A6"); bd = Border(left=thin, right=thin, top=thin, bottom=thin)
RED = PatternFill("solid", fgColor="FFC7CE"); GREEN = PatternFill("solid", fgColor="C6EFCE")

def header(ws, r, cols, fills):
    for i, (c, f) in enumerate(zip(cols, fills), 1):
        x = ws.cell(r, i, c); x.font = hf; x.fill = f; x.border = bd
        x.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")

def cellset(ws, r, c, v, fill=None, font=body, fmt=None):
    x = ws.cell(r, c, v); x.font = font; x.alignment = wrap; x.border = bd
    if fill: x.fill = fill
    if fmt: x.number_format = fmt
    return x

def title(ws, t, sub):
    ws["A1"] = t; ws["A1"].font = Font(name=F, bold=True, size=14, color=NAVY)
    ws["A2"] = sub; ws["A2"].font = ital

def widths(ws, w):
    for i, v in enumerate(w, 1): ws.column_dimensions[get_column_letter(i)].width = v

wb = Workbook()
# ---------------- Petunjuk
ws = wb.active; ws.title = "Petunjuk"
title(ws, "Template Kerja Auditee: BIA, RTO/RPO, Uji Restore, Kerangka DRP", f"Versi {VERSI}. Generik. Baris abu-abu bertanda CONTOH berisi data fiktif (PT Aplikasi Kita); hapus atau timpa.")
rows = [
("Untuk siapa", "Tim auditee (pemilik proses, TI, BCM) yang menyiapkan bukti untuk audit BCP cyber. Bentuk bukti di sini sama dengan yang diuji auditor di audit-program-bcp-cyber.xlsx."),
("Warna kolom", "Kuning = diisi auditee. Hijau = dihitung otomatis (jangan diketik). Abu-abu = contoh fiktif."),
("Urutan pengisian", "1) Skala Dampak: sepakati arti nilai 1-5 dan ambang 'tidak dapat diterima'. 2) BIA: nilai dampak tiap proses dari waktu ke waktu; MTPD keluar otomatis; tetapkan RTO, RPO, MBCO dan dependensi. 3) Kalkulator RTO-RPO: per sistem, bandingkan perkiraan waktu pulih dan kehilangan data dengan target. 4) Laporan Uji Restore: buktikan angka kalkulator dengan uji nyata. 5) Kerangka DRP: periksa rencana pemulihan memuat semua bagian minimum."),
("Definisi", "MTPD: waktu terlama gangguan sebelum dampaknya tidak bisa diterima. RTO: target waktu pulih, harus lebih kecil dari MTPD. RPO: titik data yang bisa dipulihkan, diukur mundur dari saat gangguan; RPO bukan bagian dari MTPD. MBCO: tingkat layanan minimum yang bisa diterima saat gangguan. (Mengacu definisi NIST SP 800-34 Rev.1 bagian 3.2 dan istilah ISO 22301.)"),
("Langkah BIA", "Mengikuti tiga langkah BIA NIST SP 800-34 Rev.1: tentukan proses dan tingkat kekritisannya, identifikasi kebutuhan sumber daya, tentukan prioritas pemulihan sumber daya sistem."),
("Yang diperiksa auditor", "BIA: langkah C01-C05 (PBC P14). Kalkulator dan uji restore: E03, F03, F05-F07 (P19, P23). DRP: H04, I01-I05, J03 (P27, P29). Regulasi: M03, M04 (lokasi DRC, frekuensi uji DRP)."),
("Bukti yang kuat", "Angka kemampuan pulih diambil dari uji nyata dengan waktu tercatat, bukan perkiraan. Setiap BIA dan DRP punya tanggal persetujuan pemilik. Simpan ekspor log asli sebagai lampiran."),
("Catatan", "Ambang MTPD dan skala dampak adalah contoh; sesuaikan dengan selera risiko organisasi. Rumus MTPD mengambil titik waktu pertama nilai dampak mencapai ambang."),
]
header(ws, 4, ["Bagian", "Penjelasan"], [hfill, hfill])
for i, (a, b) in enumerate(rows, 5):
    cellset(ws, i, 1, a, font=bold); cellset(ws, i, 2, b)
widths(ws, [24, 120])

# ---------------- Skala Dampak
ws = wb.create_sheet("Skala Dampak")
title(ws, "Skala dampak (contoh, sesuaikan)", "Nilai dampak tertinggi dari semua kategori dipakai di sheet BIA.")
cats = ["Keuangan", "Operasional", "Pelanggan", "Reputasi", "Hukum dan regulasi"]
scale = [
(1, "Sangat rendah", "< 1% pendapatan harian", "Gangguan kecil, ada jalan lain", "Segelintir pengguna terdampak", "Tidak ada pemberitaan", "Tidak ada kewajiban lapor"),
(2, "Rendah", "1-5% pendapatan harian", "Sebagian fungsi lambat", "< 1% pengguna aktif", "Keluhan di media sosial", "Pelanggaran kontrak kecil"),
(3, "Sedang", "5-20% pendapatan harian", "Fungsi penting terganggu", "1-10% pengguna aktif", "Pemberitaan lokal", "Wajib lapor ke regulator"),
(4, "Tinggi (tidak dapat diterima)", "20-50% pendapatan harian", "Fungsi inti berhenti", "10-50% pengguna aktif", "Pemberitaan nasional", "Sanksi administratif atau denda"),
(5, "Sangat tinggi", "> 50% pendapatan harian", "Seluruh layanan berhenti", "> 50% pengguna aktif", "Kepercayaan publik runtuh", "Pencabutan izin atau tuntutan"),
]
header(ws, 4, ["Nilai", "Label"] + cats, [hfill] * 7)
for i, row in enumerate(scale, 5):
    for c, v in enumerate(row, 1):
        cellset(ws, i, c, v, fill=inf if c > 2 else None, font=bold if c <= 2 else body)
ws.cell(11, 1, "Ambang tidak dapat diterima (dipakai rumus MTPD):").font = bold
cellset(ws, 11, 4, 4, fill=inf, font=bold)
widths(ws, [7, 22, 22, 24, 22, 22, 24])
THR = "'Skala Dampak'!$D$11"

# ---------------- BIA
ws = wb.create_sheet("BIA")
title(ws, "Business Impact Analysis per proses", "Isi nilai dampak tertinggi (1-5) dari Skala Dampak pada tiap titik waktu. MTPD dan cek RTO dihitung otomatis.")
times = [("1 jam", 1), ("4 jam", 4), ("8 jam", 8), ("24 jam", 24), ("72 jam", 72), ("1 minggu", 168)]
cols = (["ID", "Proses / layanan", "Pemilik proses (jabatan)", "Deskripsi singkat", "Periode puncak"] +
        [f"Dampak setelah {t}" for t, _ in times] +
        ["MTPD (jam)", "RTO usulan (jam)", "Cek RTO < MTPD", "RPO (menit)", "MBCO (layanan minimum)",
         "Sistem / aplikasi pendukung", "Data penting", "Vendor / pihak ketiga", "SDM minimum", "Lokasi / kerja jarak jauh",
         "Cara manual sementara", "Disetujui oleh (jabatan)", "Tanggal persetujuan"])
fills = [inh] * 11 + [calch, inh, calch] + [inh] * 10
header(ws, 4, cols, fills); ws.row_dimensions[4].height = 42
examples = [
("CONTOH P1", "Pembayaran di aplikasi", "Kepala Produk Pembayaran", "Pengguna membayar tagihan dan top up", "Tanggal gajian, akhir bulan", 3, 4, 5, 5, 5, 5, 2, 15, "Pembayaran ke 3 biller utama", "API pembayaran, DB transaksi, gateway mitra", "Transaksi, saldo", "Mitra pembayaran, vendor OTP", "2 engineer, 1 DBA", "Cloud region utama/cadangan", "Tutup fitur top up, proses biller utama saja", "Direktur Operasional", "15-11-2026"),
("CONTOH P2", "Login dan OTP", "Kepala Keamanan Aplikasi", "Masuk aplikasi dan verifikasi OTP", "Setiap hari", 3, 4, 4, 5, 5, 5, 2, 60, "Login pengguna lama tanpa OTP baru", "Layanan identitas, vendor OTP", "Profil pengguna", "Vendor OTP", "1 engineer", "Cloud", "Perpanjang sesi aktif", "Direktur Operasional", "15-11-2026"),
("CONTOH P3", "Layanan pelanggan", "Kepala Layanan Pelanggan", "Menjawab keluhan lewat chat dan email", "Senin pagi", 1, 2, 2, 3, 4, 4, 48, 1440, "Keluhan pembayaran dijawab", "Aplikasi helpdesk SaaS", "Tiket pelanggan", "Vendor helpdesk", "3 agen", "Kerja jarak jauh", "Email bersama dan spreadsheet", "Direktur Operasional", "15-11-2026"),
]
first = 5; last = first + len(examples) + 15 - 1
for r in range(first, last + 1):
    vals = examples[r - first] if r - first < len(examples) else [None] * 24
    isx = r - first < len(examples)
    # columns: 1-5 text, 6-11 dampak, 12 MTPD calc, 13 RTO, 14 cek, 15 RPO, 16.. rest
    data = list(vals[:11]) + [None, vals[11], None, vals[12]] + list(vals[13:])
    for c, v in enumerate(data, 1):
        cellset(ws, r, c, v, fill=ex if isx else inf)
    F_, K_ = "F", "K"
    ws.cell(r, 12, f'=IF(COUNT(F{r}:K{r})=0,"",IF(F{r}>={THR},1,IF(G{r}>={THR},4,IF(H{r}>={THR},8,IF(I{r}>={THR},24,IF(J{r}>={THR},72,IF(K{r}>={THR},168,"> 168")))))))').fill = calc
    ws.cell(r, 14, f'=IF(OR(L{r}="",M{r}=""),"",IF(ISNUMBER(L{r}),IF(M{r}<L{r},"OK","RTO harus < MTPD"),"OK"))').fill = calc
    for c in (12, 14): ws.cell(r, c).font = bold; ws.cell(r, c).border = bd
    ws.cell(r, 24).number_format = "dd-mm-yyyy"
dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5", allow_blank=True, error="Nilai 1-5")
ws.add_data_validation(dv); dv.add(f"F{first}:K{last}")
ws.conditional_formatting.add(f"F{first}:K{last}", CellIsRule(operator="greaterThanOrEqual", formula=[THR], fill=RED))
ws.conditional_formatting.add(f"N{first}:N{last}", CellIsRule(operator="equal", formula=['"RTO harus < MTPD"'], fill=RED))
ws.conditional_formatting.add(f"N{first}:N{last}", CellIsRule(operator="equal", formula=['"OK"'], fill=GREEN))
widths(ws, [11, 22, 20, 26, 16] + [9] * 6 + [9, 9, 13, 9, 24, 26, 16, 20, 16, 18, 26, 18, 12])
ws.freeze_panes = "C5"

# ---------------- Kalkulator RTO-RPO
ws = wb.create_sheet("Kalkulator RTO-RPO")
title(ws, "Kalkulator kemampuan pulih per sistem", "Bandingkan perkiraan waktu pulih dan kehilangan data dengan target dari BIA. Ambil kecepatan restore dari laporan uji restore, bukan dari brosur vendor.")
cols = ["Sistem", "Proses (ID BIA)", "Target RTO (jam)", "Target RPO (menit)",
        "Deteksi dan keputusan aktivasi (jam)", "Mobilisasi tim (jam)", "Penyiapan infrastruktur (jam)", "Ukuran data (GB)",
        "Kecepatan restore (GB/jam)", "Waktu restore data (jam)", "Verifikasi dan rekonsiliasi (jam)", "Uji fungsi dan pengalihan trafik (jam)",
        "Total perkiraan waktu pulih (jam)", "Status RTO", "Interval backup / replikasi (menit)", "Lama job / jeda replikasi (menit)",
        "Kehilangan data terburuk (menit)", "Status RPO", "Sumber angka", "Catatan"]
fills = [inh] * 9 + [calch] + [inh] * 2 + [calch, calch] + [inh] * 2 + [calch, calch] + [inh] * 2
header(ws, 4, cols, fills); ws.row_dimensions[4].height = 54
exs = [
("CONTOH DB transaksi", "P1", 2, 15, 0.5, 0.5, 0.5, 200, 50, None, 0.5, 0.5, None, None, 5, 10, None, None, "Uji restore 10-10-2026", "Restore dari arsip lambat"),
("CONTOH Layanan identitas", "P2", 2, 60, 0.25, 0.25, 0.25, 20, 40, None, 0.25, 0.25, None, None, 15, 5, None, None, "Estimasi tim", "Belum pernah diuji"),
("CONTOH Helpdesk SaaS", "P3", 48, 1440, 1, 1, 0, 0, 1, None, 1, 1, None, None, 1440, 60, None, None, "Kontrak vendor", "Pemulihan di sisi vendor"),
]
f0 = 5; l0 = f0 + len(exs) + 12 - 1
for r in range(f0, l0 + 1):
    isx = r - f0 < len(exs)
    vals = exs[r - f0] if isx else [None] * 20
    for c, v in enumerate(vals, 1):
        cellset(ws, r, c, v, fill=ex if isx else inf)
    ws.cell(r, 10, f'=IF(OR(H{r}="",I{r}="",I{r}=0),"",H{r}/I{r})')
    ws.cell(r, 13, f'=IF(COUNT(E{r}:G{r},K{r}:L{r})=0,"",SUM(E{r}:G{r})+N(J{r})+SUM(K{r}:L{r}))')
    ws.cell(r, 14, f'=IF(OR(C{r}="",M{r}=""),"",IF(M{r}<=C{r},"Memenuhi","Melebihi "&TEXT(M{r}-C{r},"0.0")&" jam"))')
    ws.cell(r, 17, f'=IF(COUNT(O{r}:P{r})=0,"",N(O{r})+N(P{r}))')
    ws.cell(r, 18, f'=IF(OR(D{r}="",Q{r}=""),"",IF(Q{r}<=D{r},"Memenuhi","Melebihi "&TEXT(Q{r}-D{r},"0")&" menit"))')
    for c in (10, 13, 14, 17, 18):
        x = ws.cell(r, c); x.fill = calc; x.font = bold; x.border = bd; x.alignment = wrap
    for c in (10, 13): ws.cell(r, c).number_format = "0.00"
for col in ("N", "R"):
    ws.conditional_formatting.add(f"{col}{f0}:{col}{l0}", FormulaRule(formula=[f'LEFT({col}{f0},8)="Melebihi"'], fill=RED))
    ws.conditional_formatting.add(f"{col}{f0}:{col}{l0}", CellIsRule(operator="equal", formula=['"Memenuhi"'], fill=GREEN))
widths(ws, [24, 10, 9, 9, 11, 10, 11, 9, 10, 10, 11, 11, 11, 16, 11, 11, 11, 16, 20, 26])
ws.freeze_panes = "B5"

# ---------------- Laporan Uji Restore
ws = wb.create_sheet("Laporan Uji Restore")
title(ws, "Laporan uji restore", "Satu sheet per uji (salin sheet ini). Catat jam nyata tiap tahap. Lampirkan ekspor log asli.")
info = [("ID uji", "CONTOH UR-2026-04"), ("Tanggal uji", "10-10-2026"), ("Sistem", "CONTOH DB transaksi"),
        ("Jenis uji", "Restore database"), ("Lingkungan tujuan", "Lingkungan uji terisolasi"),
        ("Sumber backup", "Salinan immutable di akun backup terpisah"), ("Titik waktu backup yang dipakai", None),
        ("Waktu gangguan yang disimulasikan", None), ("Ukuran data (GB)", 200), ("Target RTO (jam)", 2), ("Target RPO (menit)", 15),
        ("Pelaksana", "DBA (jabatan)"), ("Saksi", "Auditor internal (jabatan)")]
r = 4
header(ws, r, ["A. Informasi uji", "Isi", "", "", ""], [hfill, inh, inh, inh, inh])
for k, v in info:
    r += 1; cellset(ws, r, 1, k, font=bold); cellset(ws, r, 2, v, fill=inf)
    ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=5)
from datetime import datetime
ws["B11"] = datetime(2026, 10, 10, 3, 0); ws["B11"].number_format = "dd-mm-yyyy hh:mm"
ws["B12"] = datetime(2026, 10, 10, 3, 40); ws["B12"].number_format = "dd-mm-yyyy hh:mm"
ws.cell(4, 4).value = None
dvj = DataValidation(type="list", formula1='"Restore file,Restore database,Restore sistem penuh,Failover region,Failover pusat data"', allow_blank=True)
ws.add_data_validation(dvj); dvj.add("B8")
r += 2; kr = r
header(ws, r, ["B. Kronologi tahap", "Mulai", "Selesai", "Durasi (menit)", "Catatan"], [hfill, inh, inh, calch, inh])
stages = [("Permintaan dan persetujuan", "09:00", "09:05"), ("Penyiapan lingkungan", "09:05", "09:30"), ("Pengambilan salinan backup", "09:30", "09:45"),
          ("Restore data", "09:45", "13:10"), ("Verifikasi integritas", "13:10", "13:30"), ("Uji fungsi aplikasi", "13:30", "13:40"), ("Selesai dan serah terima", "13:40", "13:40")]
for s, a, b in stages:
    r += 1
    cellset(ws, r, 1, s, font=bold)
    ha, ma = map(int, a.split(":")); hb, mb = map(int, b.split(":"))
    cellset(ws, r, 2, datetime(2026, 10, 10, ha, ma), fill=ex, fmt="hh:mm"); cellset(ws, r, 3, datetime(2026, 10, 10, hb, mb), fill=ex, fmt="hh:mm")
    cellset(ws, r, 4, f'=IF(OR(B{r}="",C{r}=""),"",ROUND((C{r}-B{r})*1440,0))', fill=calc, font=bold)
    cellset(ws, r, 5, None, fill=inf)
s0, s1 = kr + 1, r
r += 1
cellset(ws, r, 1, "Total waktu pulih (jam)", font=bold)
cellset(ws, r, 4, f'=IF(COUNT(D{s0}:D{s1})=0,"",ROUND(SUM(D{s0}:D{s1})/60,2))', fill=calc, font=bold, fmt="0.00")
tot = r; r += 1
cellset(ws, r, 1, "Status terhadap RTO", font=bold)
cellset(ws, r, 4, f'=IF(OR(D{tot}="",B14=""),"",IF(D{tot}<=B14,"Memenuhi RTO","Melebihi RTO "&TEXT(D{tot}-B14,"0.0")&" jam"))', fill=calc, font=bold)
rt = r; r += 1
cellset(ws, r, 1, "Kehilangan data (menit) = waktu gangguan - titik backup", font=bold)
cellset(ws, r, 4, '=IF(OR(B11="",B12=""),"",ROUND((B12-B11)*1440,0))', fill=calc, font=bold)
dl = r; r += 1
cellset(ws, r, 1, "Status terhadap RPO", font=bold)
cellset(ws, r, 4, f'=IF(OR(D{dl}="",B15=""),"",IF(D{dl}<=B15,"Memenuhi RPO","Melebihi RPO "&TEXT(D{dl}-B15,"0")&" menit"))', fill=calc, font=bold)
rp = r
for rr in (rt, rp):
    ws.conditional_formatting.add(f"D{rr}", FormulaRule(formula=[f'LEFT(D{rr},8)="Melebihi"'], fill=RED))
    ws.conditional_formatting.add(f"D{rr}", FormulaRule(formula=[f'LEFT(D{rr},8)="Memenuhi"'], fill=GREEN))
r += 2
header(ws, r, ["C. Verifikasi", "Hasil", "Bukti / angka", "", ""], [hfill, inh, inh, inh, inh])
checks = ["Hash atau checksum backup cocok dengan catatan saat backup dibuat", "Jumlah baris/record cocok dengan sumber pada titik backup",
          "Transaksi terakhir sebelum titik backup ditemukan", "Aplikasi bisa login dan menjalankan transaksi uji",
          "Backup dipindai malware sebelum dipakai", "Kunci enkripsi dan kredensial yang dibutuhkan tersedia tanpa sistem produksi",
          "Hak akses pasca-restore sesuai (tidak ada akun asing)"]
vr0 = r + 1
for c in checks:
    r += 1; cellset(ws, r, 1, c); cellset(ws, r, 2, None, fill=inf); cellset(ws, r, 3, None, fill=inf)
    ws.merge_cells(start_row=r, start_column=3, end_row=r, end_column=5)
dvh = DataValidation(type="list", formula1='"Ya,Tidak,Tidak berlaku"', allow_blank=True); ws.add_data_validation(dvh); dvh.add(f"B{vr0}:B{r}")
r += 2
header(ws, r, ["D. Masalah dan tindak lanjut", "PIC (jabatan)", "Tenggat", "Status", ""], [hfill, inh, inh, inh, inh])
for _ in range(4):
    r += 1
    for c in range(1, 5): cellset(ws, r, c, None, fill=inf)
r += 2
header(ws, r, ["E. Kesimpulan", "Isi", "", "", ""], [hfill, inh, inh, inh, inh])
for k in ["Hasil uji", "Pelajaran utama", "Disetujui pemilik sistem (jabatan, tanggal)"]:
    r += 1; cellset(ws, r, 1, k, font=bold); cellset(ws, r, 2, None, fill=inf)
    ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=5)
dvk = DataValidation(type="list", formula1='"Berhasil,Berhasil dengan catatan,Gagal"', allow_blank=True); ws.add_data_validation(dvk); dvk.add(f"B{r - 2}")
widths(ws, [52, 20, 20, 16, 30])

# ---------------- Kerangka DRP
DRP = [
("1. Informasi pendukung", "Tujuan, lingkup sistem, asumsi, kaitan dengan BCP dan rencana respons insiden, pemilik, persetujuan, riwayat versi.", "NIST SP 800-34r1 4.1"),
("2. Deskripsi sistem dan arsitektur", "Komponen, lokasi pusat data, DRC atau region cloud, dependensi internal dan pihak ketiga, diagram.", "SP 800-34r1 4.1; PBI 23/6/PBI/2021 Pasal 48; POJK 4/POJK.05/2021 Pasal 22-23"),
("3. Target pemulihan dan prioritas", "RTO, RPO dan MTPD per sistem dari BIA; urutan pemulihan.", "SP 800-34r1 3.2, 4.3.1; ISO 22301 8.2 (parafrase)"),
("4. Peran, wewenang dan kontak", "Struktur tim pemulihan, siapa berwenang mengaktifkan, pengganti, daftar kontak internal dan vendor.", "SP 800-34r1 4.1; SEOJK 22/SEOJK.05/2021 (komponen SDM)"),
("5. Fase aktivasi dan notifikasi", "Kriteria aktivasi, prosedur notifikasi internal dan eksternal (lihat matriks notifikasi regulator), penilaian gangguan.", "SP 800-34r1 4.2.1-4.2.3; PBI 2/2024 Pasal 40; UU 27/2022 Pasal 46"),
("6. Fase pemulihan", "Urutan kegiatan, prosedur teknis per komponen (runbook), prosedur tanggap darurat, eskalasi dan notifikasi selama pemulihan.", "SP 800-34r1 4.3.1-4.3.3; SEOJK 22/SEOJK.05/2021 Romawi V angka 32"),
("7. Sinkronisasi dan validasi data", "Rekonsiliasi transaksi setelah titik backup, pemeriksaan integritas, sumber data pembanding (mis. mitra).", "SEOJK 22/SEOJK.05/2021 Romawi V angka 32 (sinkronisasi data)"),
("8. Keamanan selama pemulihan", "Verifikasi backup bersih sebelum restore, identitas break-glass terpisah, perlindungan data pribadi pada salinan.", "NIST SP 800-184; ISO/IEC 27001 A.5.29 (parafrase)"),
("9. Fase rekonstitusi", "Uji dan validasi kemampuan dan fungsi sistem, deklarasi pulih, kembali ke operasi normal atau lokasi utama, persiapan menghadapi gangguan berikutnya.", "SP 800-34r1 4.4"),
("10. Pengujian, pelatihan dan pemeliharaan", "Jadwal uji (sesuai frekuensi regulator), cakupan, skenario, pelibatan penyedia jasa TI, kaji ulang dan pembaruan.", "PBI 23/6/PBI/2021 Pasal 71; POJK 4/POJK.05/2021 Pasal 16; SEOJK 22/SEOJK.05/2021 Romawi V angka 38-40"),
("11. Lampiran", "Kontak personel dan vendor, runbook rinci, prosedur pemrosesan alternatif, rencana uji validasi, diagram, inventaris, interkoneksi, jadwal uji, rencana terkait, BIA, riwayat perubahan.", "Praktik umum template ISCP; daftar lampiran belum dicocokkan dengan SP 800-34r1 4.5"),
]
ws = wb.create_sheet("Kerangka DRP")
title(ws, "Kerangka rencana pemulihan bencana (DRP)", "Periksa apakah DRP per sistem memuat bagian minimum ini. Versi isian ada di kerangka-drp.md.")
header(ws, 4, ["Bagian", "Isi minimum", "Rujukan", "Ada di DRP?", "Lokasi / halaman", "Catatan"], [hfill] * 3 + [inh] * 3)
for i, (a, b, c) in enumerate(DRP, 5):
    cellset(ws, i, 1, a, font=bold); cellset(ws, i, 2, b); cellset(ws, i, 3, c)
    for cc in (4, 5, 6): cellset(ws, i, cc, None, fill=inf)
dvd = DataValidation(type="list", formula1='"Ada,Sebagian,Tidak ada"', allow_blank=True); ws.add_data_validation(dvd); dvd.add(f"D5:D{4 + len(DRP)}")
r = 6 + len(DRP)
ws.cell(r, 1, "Jumlah bagian 'Ada':").font = bold
ws.cell(r, 4, f'=COUNTIF(D5:D{4 + len(DRP)},"Ada")&" dari {len(DRP)}"').font = bold; ws.cell(r, 4).fill = calc
widths(ws, [32, 60, 40, 12, 18, 26])

wb.save(os.path.join(outdir, "template-kerja-auditee.xlsx"))

# ---------------- kerangka-drp.md
L = ["# Kerangka Rencana Pemulihan Bencana (DRP)", "",
     "Template isian untuk satu sistem. Ganti teks dalam [kurung siku]. Struktur mengikuti fase rencana kontinjensi sistem NIST SP 800-34 Rev.1 (aktivasi dan notifikasi, pemulihan, rekonstitusi) dan isi minimum rencana pemulihan bencana SEOJK 22/SEOJK.05/2021 (prosedur tanggap darurat, pemulihan sistem, sinkronisasi data). Generik dan fiktif.", "",
     "| Item | Isi |", "|---|---|", "| Sistem | [nama sistem] |", "| Pemilik sistem | [jabatan] |", "| Versi dan tanggal | [v1.0, tanggal] |",
     "| Disetujui oleh | [jabatan, tanggal] |", "| Kaji ulang berikutnya | [tanggal] |", ""]
prompts = {
"1. Informasi pendukung": ["Tujuan rencana: [memulihkan sistem X dalam RTO ... jam]", "Lingkup: [komponen yang tercakup dan yang tidak]", "Asumsi: [mis. salinan backup immutable tersedia, tim inti bisa dihubungi]", "Kaitan: [BCP proses ..., rencana respons insiden, rencana komunikasi krisis]"],
"2. Deskripsi sistem dan arsitektur": ["Komponen: [aplikasi, database, antrean, penyimpanan]", "Lokasi produksi: [pusat data / region]", "Lokasi pemulihan: [DRC / region cadangan] — pastikan sesuai syarat regulator sektor", "Dependensi: [layanan internal, vendor, kunci dan secrets]", "Diagram: [tautan internal]"],
"3. Target pemulihan dan prioritas": ["| Komponen | RTO | RPO | Urutan |", "|---|---|---|---|", "| [DB transaksi] | [2 jam] | [15 menit] | [1] |", "| [API] | [...] | [...] | [2] |"],
"4. Peran, wewenang dan kontak": ["Berwenang mengaktifkan DRP: [jabatan], pengganti: [jabatan]", "Tim pemulihan: [peran dan tugas]", "Kontak: lihat Lampiran A (internal) dan B (vendor). Simpan salinan di luar sistem utama."],
"5. Fase aktivasi dan notifikasi": ["Kriteria aktivasi: [mis. layanan tidak tersedia > 30 menit atau indikasi ransomware]", "Notifikasi internal: [urutan dan saluran]", "Notifikasi eksternal: [regulator, mitra, subjek data — lihat matriks notifikasi]", "Penilaian gangguan: [penyebab, cakupan, perkiraan durasi]"],
"6. Fase pemulihan": ["Prosedur tanggap darurat: [langkah pertama yang aman]", "Urutan kegiatan: [1. ..., 2. ..., 3. ...]", "Prosedur teknis per komponen: [tautan runbook]", "Eskalasi bila RTO terancam: [ke siapa, kapan]"],
"7. Sinkronisasi dan validasi data": ["Rekonsiliasi transaksi setelah titik backup: [sumber pembanding, cara]", "Pemeriksaan integritas: [hash, jumlah record, sampel transaksi]"],
"8. Keamanan selama pemulihan": ["Verifikasi backup bersih: [pemindaian, titik waktu sebelum kompromi]", "Identitas darurat: [akun break-glass terpisah]", "Perlindungan data pribadi pada salinan: [enkripsi, akses]"],
"9. Fase rekonstitusi": ["Uji validasi data dan fungsi: [daftar uji]", "Deklarasi pulih oleh: [jabatan]", "Kembali ke lokasi utama: [syarat, jendela waktu, verifikasi]", "Setelah pulih: [backup ulang, pemantauan, laporan pasca-insiden]"],
"10. Pengujian, pelatihan dan pemeliharaan": ["Jadwal uji: [frekuensi; minimal sesuai regulator bila berlaku]", "Jenis uji: [restore, failover, tabletop]", "Pelatihan tim: [jadwal]", "Pemicu pembaruan: [perubahan arsitektur, hasil uji, insiden]"],
"11. Lampiran": ["A. Kontak personel", "B. Kontak vendor dan nomor kontrak", "C. Runbook rinci", "D. Prosedur pemrosesan alternatif", "E. Rencana uji validasi sistem", "F. Diagram dan inventaris", "G. Interkoneksi", "H. Jadwal uji dan pemeliharaan", "I. Rencana terkait dan BIA", "J. Riwayat perubahan"],
}
for a, b, c in DRP:
    L += [f"## {a}", "", f"_Isi minimum: {b} Rujukan: {c}._", ""]
    L += [("" if p.startswith("|") else "- ") + p for p in prompts[a]] + [""]
L += ["## Batasan", "", "- Daftar lampiran mengikuti praktik umum template rencana kontinjensi sistem; belum dicocokkan dengan bagian 4.5 NIST SP 800-34 Rev.1.",
      "- Rujukan ISO diparafrasekan; pasal regulasi perlu dicocokkan dengan teks resmi sebelum dikutip.", ""]
open(os.path.join(outdir, "kerangka-drp.md"), "w", encoding="utf-8").write("\n".join(L))
print("auditee ok")
