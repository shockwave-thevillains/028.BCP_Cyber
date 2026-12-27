import sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ap_data import *
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import CellIsRule
from openpyxl.utils import get_column_letter

out = sys.argv[1]
F = "Arial"
NAVY = "1F3864"
hdr_font = Font(name=F, bold=True, color="FFFFFF", size=10)
hdr_fill = PatternFill("solid", fgColor=NAVY)
in_fill = PatternFill("solid", fgColor="FFF2CC")
in_hdr_fill = PatternFill("solid", fgColor="BF8F00")
area_fill = PatternFill("solid", fgColor="D9E2F3")
body = Font(name=F, size=9)
bold = Font(name=F, size=9, bold=True)
wrap = Alignment(wrap_text=True, vertical="top")
thin = Side(style="thin", color="A6A6A6")
border = Border(left=thin, right=thin, top=thin, bottom=thin)
label_fill = {"Wajib": "F8CBAD", "Wajib-SoA": "FFE699", "Best practice": "C6E0B4"}

def header(ws, row, cols, fills=None):
    for i, c in enumerate(cols, 1):
        cell = ws.cell(row=row, column=i, value=c)
        cell.font = hdr_font
        cell.fill = (fills[i - 1] if fills else hdr_fill)
        cell.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
        cell.border = border

def widths(ws, ws_widths):
    for i, w in enumerate(ws_widths, 1):
        ws.column_dimensions[get_column_letter(i)].width = w

def title(ws, text, sub=None):
    ws["A1"] = text
    ws["A1"].font = Font(name=F, bold=True, size=14, color=NAVY)
    if sub:
        ws["A2"] = sub
        ws["A2"].font = Font(name=F, italic=True, size=9, color="595959")

def note_source(krit):
    n = []
    if "ISO" in krit:
        n.append("ISO: parafrase, cocokkan teks resmi.")
    if "CSF" in krit:
        n.append("Teks CSF 2.0 dicek.")
    if "800-53" in krit:
        n.append("Judul CP dicek (katalog FedRAMP).")
    if "UU PDP" in krit or "UU 27/2022" in krit:
        n.append("Pasal UU PDP dibaca dari salinan JDIH.")
    if any(k in krit for k in ("PBI", "PADG", "POJK", "SEOJK", "PP 71", "PP 80", "PP 33", "BSSN")):
        n.append("Regulasi ID: lihat status cek di sheet Regulasi Indonesia.")
    if "CISA" in krit or "industri" in krit:
        n.append("Praktik industri / CISA.")
    return " ".join(n)

wb = Workbook()

# ---------- Petunjuk
ws = wb.active
ws.title = "Petunjuk"
title(ws, JUDUL, f"Template generik, tanpa data klien. Versi {VERSI}. Repo 028.BCP_Cyber.")
header(ws, 4, ["Bagian", "Penjelasan"])
r = 5
for k, v in PETUNJUK:
    ws.cell(r, 1, k).font = bold
    ws.cell(r, 2, v).font = body
    for c in (1, 2):
        ws.cell(r, c).alignment = wrap
        ws.cell(r, c).border = border
    r += 1
r += 1
ws.cell(r, 1, "Legenda warna").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
for txt, fill in [("Kolom isi program (jangan diubah tanpa alasan)", hdr_fill), ("Kolom yang diisi auditor", in_fill),
                  ("Label Wajib", PatternFill("solid", fgColor=label_fill["Wajib"])),
                  ("Label Wajib-SoA", PatternFill("solid", fgColor=label_fill["Wajib-SoA"])),
                  ("Label Best practice", PatternFill("solid", fgColor=label_fill["Best practice"]))]:
    ws.cell(r, 1).fill = fill
    ws.cell(r, 1).border = border
    ws.cell(r, 2, txt).font = body
    r += 1
r += 1
ws.cell(r, 1, "Panduan ukuran sampel (praktik umum audit TI, bukan dari ISO/NIST)").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
header(ws, r, ["Frekuensi kontrol", "Sampel yang lazim"]); r += 1
for a, b in SAMPLING:
    ws.cell(r, 1, a).font = body; ws.cell(r, 2, b).font = body
    ws.cell(r, 1).border = border; ws.cell(r, 2).border = border
    r += 1
ws.cell(r, 1, "Sesuaikan dengan metodologi firma/unit audit. Untuk populasi kecil (kurang dari jumlah sampel), uji seluruhnya.").font = Font(name=F, italic=True, size=9)
r += 2
ws.cell(r, 1, "Contoh pengisian satu baris (fiktif)").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
header(ws, r, ["Kolom", "Contoh isi"]); r += 1
for k, v in CONTOH_ISI.items():
    ws.cell(r, 1, k).font = bold; ws.cell(r, 2, v).font = body
    ws.cell(r, 1).fill = in_fill; ws.cell(r, 2).fill = in_fill
    for c in (1, 2):
        ws.cell(r, c).alignment = wrap; ws.cell(r, c).border = border
    r += 1
widths(ws, [30, 110])

# ---------- Audit Program
ws = wb.create_sheet("Audit Program")
cols = ["No", "ID", "Area", "Sub-area", "Tujuan audit", "Risiko", "Kriteria (rujukan)", "Label",
        "Prosedur pengujian", "Jenis uji", "Bukti (PBC)", "Sampel / pendekatan",
        "Hasil uji", "Status", "Ref KK", "Auditor / tanggal", "Catatan sumber"]
fills = [hdr_fill] * 12 + [in_hdr_fill] * 4 + [hdr_fill]
header(ws, 1, cols, fills)
ws.row_dimensions[1].height = 30
for i, s in enumerate(STEPS, 1):
    sid, sub, tuj, ris, krit, lab, pros, jenis, bukti, samp = s
    vals = [i, sid, AREAS[sid[0]], sub, tuj, ris, krit, lab, pros.replace(" 2) ", "\n2) ").replace(" 3) ", "\n3) ").replace(" 4) ", "\n4) ").replace(" 5) ", "\n5) "),
            jenis, bukti, samp, None, "Belum diuji", None, None, note_source(krit)]
    rr = i + 1
    for c, v in enumerate(vals, 1):
        cell = ws.cell(rr, c, v)
        cell.font = body
        cell.alignment = wrap
        cell.border = border
        if 13 <= c <= 16:
            cell.fill = in_fill
    ws.cell(rr, 2).font = bold
    ws.cell(rr, 8).fill = PatternFill("solid", fgColor=label_fill[lab])
last = len(STEPS) + 1
widths(ws, [5, 6, 20, 20, 32, 30, 30, 11, 55, 14, 11, 26, 40, 16, 14, 14, 22])
ws.freeze_panes = "E2"
ws.auto_filter.ref = f"A1:Q{last}"
dv = DataValidation(type="list", formula1='"' + ",".join(STATUS) + '"', allow_blank=True,
                    showErrorMessage=True, errorTitle="Status", error="Pilih status dari daftar.")
ws.add_data_validation(dv)
dv.add(f"N2:N{last}")
for st, col in [("Sesuai", "C6EFCE"), ("Ketidaksesuaian mayor", "FFC7CE"), ("Ketidaksesuaian minor", "FCE4D6"), ("OFI", "DDEBF7"), ("Tidak berlaku", "EDEDED")]:
    ws.conditional_formatting.add(f"N2:N{last}", CellIsRule(operator="equal", formula=[f'"{st}"'], fill=PatternFill("solid", fgColor=col)))
ws.print_title_rows = "1:1"
ws.page_setup.orientation = "landscape"
ws.page_setup.fitToWidth = 1
ws.page_setup.fitToHeight = 0
ws.sheet_properties.pageSetUpPr.fitToPage = True

# ---------- PBC
ws = wb.create_sheet("Daftar PBC")
cols = ["ID", "Dokumen / data yang diminta", "Keterangan", "Periode", "Untuk langkah", "PIC auditee", "Tanggal diminta", "Tanggal diterima", "Status"]
header(ws, 1, cols, [hdr_fill] * 5 + [in_hdr_fill] * 4)
use = {}
for s in STEPS:
    for p in [x.strip() for x in s[8].split(";")]:
        use.setdefault(p, []).append(s[0])
for i, (pid, doc, ket, per) in enumerate(PBC, 2):
    vals = [pid, doc, ket, per, ", ".join(use.get(pid, [])), None, None, None, "Belum diminta"]
    for c, v in enumerate(vals, 1):
        cell = ws.cell(i, c, v); cell.font = body; cell.alignment = wrap; cell.border = border
        if c >= 6:
            cell.fill = in_fill
    ws.cell(i, 1).font = bold
lp = len(PBC) + 1
dv2 = DataValidation(type="list", formula1='"Belum diminta,Diminta,Diterima sebagian,Diterima,Tidak tersedia"', allow_blank=True)
ws.add_data_validation(dv2); dv2.add(f"I2:I{lp}")
for c in ("G", "H"):
    for r in range(2, lp + 1):
        ws[f"{c}{r}"].number_format = "dd-mm-yyyy"
widths(ws, [6, 55, 32, 16, 26, 16, 13, 13, 16])
ws.freeze_panes = "C2"
ws.auto_filter.ref = f"A1:I{lp}"

# ---------- Pemetaan
ws = wb.create_sheet("Pemetaan ISO-NIST")
cols = ["Topik", "ISO 22301:2019 (Wajib)", "ISO/IEC 27001:2022 (Wajib / Wajib-SoA)", "ISO/IEC 27031:2025 (BP)", "NIST SP 800-34r1 (BP)",
        "NIST CSF 2.0 (BP)", "NIST SP 800-53r5 CP (BP)", "SP 800-184 / 800-61r3 (BP)", "Langkah audit"]
header(ws, 1, cols)
ws.row_dimensions[1].height = 42
for i, row in enumerate(MAPPING, 2):
    for c, v in enumerate(row, 1):
        cell = ws.cell(i, c, v); cell.font = body; cell.alignment = wrap; cell.border = border
    ws.cell(i, 1).font = bold
widths(ws, [26, 18, 20, 14, 22, 24, 24, 26, 12])
ws.freeze_panes = "B2"

# ---------- Regulasi Indonesia
ws = wb.create_sheet("Regulasi Indonesia")
title(ws, "Pemetaan regulasi Indonesia", "Langkah 1: tentukan sektor aplikasi di tabel atas (langkah M01). Langkah 2: isi kolom 'Berlaku untuk klien?' di register.")
header(ws, 4, ["Jenis aplikasi", "Cirinya", "Regulator dan regulasi utama", "Baris register"])
r = 5
for row in SEKTOR:
    for c, v in enumerate(row, 1):
        cell = ws.cell(r, c, v); cell.font = body; cell.alignment = wrap; cell.border = border
    ws.cell(r, 1).font = bold
    r += 1
r += 1
reg_hdr = r
cols = ["ID", "Berlaku bila", "Regulasi", "Pasal", "Kewajiban pokok", "Kaitan BCP / siber", "Langkah AP", "Status cek sumber",
        "Berlaku untuk klien?", "Catatan auditor"]
header(ws, r, cols, [hdr_fill] * 8 + [in_hdr_fill] * 2)
ws.row_dimensions[r].height = 30
for row in REGULASI:
    r += 1
    for c, v in enumerate(list(row) + [None, None], 1):
        cell = ws.cell(r, c, v); cell.font = body; cell.alignment = wrap; cell.border = border
        if c >= 9:
            cell.fill = in_fill
    ws.cell(r, 1).font = bold
dvr = DataValidation(type="list", formula1='"Ya,Tidak,Perlu konfirmasi"', allow_blank=True)
ws.add_data_validation(dvr); dvr.add(f"I{reg_hdr + 1}:I{r}")
widths(ws, [24, 22, 26, 24, 60, 40, 14, 30, 14, 26])
ws.freeze_panes = f"C{reg_hdr + 1}"

# ---------- Matriks Notifikasi
ws = wb.create_sheet("Matriks Notifikasi")
title(ws, "Matriks notifikasi insiden dan kegagalan pelindungan data", "Dipakai di langkah M05. Kolom kuning: isi waktu deteksi dan waktu kirim dari sampel insiden/latihan.")
cols = ["Pemicu", "Penerima", "Batas waktu", "Dasar", "Berlaku untuk", "Waktu diketahui", "Waktu dikirim", "Selisih (jam)", "Tepat waktu?"]
header(ws, 4, cols, [hdr_fill] * 5 + [in_hdr_fill] * 4)
for i, row in enumerate(NOTIFIKASI, 5):
    for c, v in enumerate(row, 1):
        cell = ws.cell(i, c, v); cell.font = body; cell.alignment = wrap; cell.border = border
    for c in (6, 7):
        ws.cell(i, c).number_format = "dd-mm-yyyy hh:mm"
    ws.cell(i, 8, f'=IF(OR(F{i}="",G{i}=""),"",ROUND((G{i}-F{i})*24,1))').number_format = "0.0"
    for c in range(6, 10):
        ws.cell(i, c).fill = in_fill; ws.cell(i, c).border = border; ws.cell(i, c).font = body
dvn = DataValidation(type="list", formula1='"Ya,Tidak,Tidak berlaku"', allow_blank=True)
ws.add_data_validation(dvn); dvn.add(f"I5:I{4 + len(NOTIFIKASI)}")
rn = 6 + len(NOTIFIKASI)
ws.cell(rn, 1, "Catatan: batas 5 hari kerja (OJK) dan 3x24 jam (UU PDP) dinilai auditor sendiri; kolom selisih hanya menghitung jam kalender.").font = Font(name=F, italic=True, size=9)
widths(ws, [30, 30, 24, 32, 26, 16, 16, 12, 13])

# ---------- Template Temuan
ws = wb.create_sheet("Template Temuan")
title(ws, "Template temuan lima unsur", "Kolom B untuk temuan Anda. Kolom C berisi contoh fiktif sebagai acuan bentuk.")
header(ws, 4, ["Unsur", "Isi temuan", "Contoh (fiktif)", "Petunjuk"], [hdr_fill, in_hdr_fill, hdr_fill, hdr_fill])
for i, (k, hint) in enumerate(TEMUAN_FIELDS, 5):
    ws.cell(i, 1, k).font = bold
    ws.cell(i, 2).fill = in_fill
    ws.cell(i, 3, CONTOH_TEMUAN[k]).font = body
    ws.cell(i, 4, hint).font = Font(name=F, size=9, italic=True, color="595959")
    for c in range(1, 5):
        ws.cell(i, c).alignment = wrap; ws.cell(i, c).border = border
    ws.row_dimensions[i].height = 48 if k[0].isdigit() else 22
dv3 = DataValidation(type="list", formula1='"Ketidaksesuaian mayor,Ketidaksesuaian minor,OFI"', allow_blank=True)
ws.add_data_validation(dv3); dv3.add("B8")
widths(ws, [24, 45, 55, 40])

# ---------- Register Temuan (v1.1, sumber data laporan)
ws = wb.create_sheet("Register Temuan")
title(ws, "Register temuan dan rencana tindak lanjut", "Satu baris per temuan. Peringkat risiko dihitung dari dampak x kemungkinan. Sheet 'Data Laporan' dan template Word di laporan-audit/ memakai kolom ini.")
cols = ["No", "Judul temuan", "Langkah audit", "Area", "Klasifikasi", "Dampak (1-3)", "Kemungkinan (1-3)", "Skor", "Peringkat risiko",
        "Kriteria", "Kondisi", "Penyebab", "Akibat", "Rekomendasi", "Tanggapan manajemen", "PIC (jabatan)", "Target selesai",
        "Batas usulan", "Status", "Ref KK"]
calc_fill = PatternFill("solid", fgColor="548235")
header(ws, 4, cols, [in_hdr_fill] * 7 + [calc_fill, calc_fill] + [in_hdr_fill] * 8 + [calc_fill] + [in_hdr_fill] * 2)
ws.row_dimensions[4].height = 30
REG0, REG1 = 5, 54
area_names = list(AREAS.values())
for r in range(REG0, REG1 + 1):
    for c in range(1, 21):
        cell = ws.cell(r, c); cell.font = body; cell.alignment = wrap; cell.border = border
        cell.fill = in_fill
    ws.cell(r, 1, r - REG0 + 1).font = bold
    ws.cell(r, 8, f'=IF(OR(F{r}="",G{r}=""),"",F{r}*G{r})')
    ws.cell(r, 9, f'=IF(H{r}="","",IF(H{r}>=6,"Tinggi",IF(H{r}>=3,"Sedang","Rendah")))')
    ws.cell(r, 18, f'=IF(I{r}="","",IF(I{r}="Tinggi","3 bulan",IF(I{r}="Sedang","6 bulan","12 bulan")))')
    for c in (8, 9, 18):
        ws.cell(r, c).fill = PatternFill("solid", fgColor="E2EFDA"); ws.cell(r, c).font = bold
    ws.cell(r, 17).number_format = "dd-mm-yyyy"
ex = ["CONTOH: Waktu restore database transaksi melebihi RTO", "F06, E03", AREAS["F"], "Ketidaksesuaian minor", 3, 2]
for c, v in enumerate(ex, 2):
    ws.cell(REG0, c, v).fill = PatternFill("solid", fgColor="EDEDED")
for c, k in zip(range(10, 15), ["1. Kriteria", "2. Kondisi", "3. Penyebab", "4. Akibat", "5. Rekomendasi"]):
    ws.cell(REG0, c, CONTOH_TEMUAN[k]).fill = PatternFill("solid", fgColor="EDEDED")
ws.cell(REG0, 19, "Terbuka").fill = PatternFill("solid", fgColor="EDEDED")
ws.cell(REG0, 20, "KK-F06-01").fill = PatternFill("solid", fgColor="EDEDED")
for rng, f1 in [(f"D{REG0}:D{REG1}", "=" + "'Data Laporan'!$A$30:$A$" + str(29 + len(AREAS))),
                (f"E{REG0}:E{REG1}", '"Ketidaksesuaian mayor,Ketidaksesuaian minor,OFI,Temuan regulasi"'),
                (f"F{REG0}:G{REG1}", '"1,2,3"'),
                (f"S{REG0}:S{REG1}", '"Terbuka,Dalam proses,Selesai,Diterima risikonya"')]:
    d = DataValidation(type="list", formula1=f1, allow_blank=True); ws.add_data_validation(d); d.add(rng)
for st, col in [("Tinggi", "FFC7CE"), ("Sedang", "FFEB9C"), ("Rendah", "C6EFCE")]:
    ws.conditional_formatting.add(f"I{REG0}:I{REG1}", CellIsRule(operator="equal", formula=[f'"{st}"'], fill=PatternFill("solid", fgColor=col)))
widths(ws, [5, 34, 11, 22, 16, 9, 11, 7, 10, 30, 30, 26, 26, 30, 26, 16, 12, 10, 13, 12])
ws.freeze_panes = "C5"
RG = "'Register Temuan'"

# ---------- Data Laporan
ws = wb.create_sheet("Data Laporan")
title(ws, "Data untuk laporan audit", "Dihitung otomatis dari Register Temuan dan Audit Program. Salin angka ke template Word (laporan-audit/). Jangan diketik manual.")
header(ws, 4, ["Peringkat risiko", "Jumlah temuan", "Terbuka", "Selesai"])
for i, pr in enumerate(["Tinggi", "Sedang", "Rendah"], 5):
    ws.cell(i, 1, pr).font = bold
    ws.cell(i, 2, f'=COUNTIF({RG}!$I${REG0}:$I${REG1},A{i})')
    ws.cell(i, 3, f'=COUNTIFS({RG}!$I${REG0}:$I${REG1},A{i},{RG}!$S${REG0}:$S${REG1},"Terbuka")')
    ws.cell(i, 4, f'=COUNTIFS({RG}!$I${REG0}:$I${REG1},A{i},{RG}!$S${REG0}:$S${REG1},"Selesai")')
    for c in range(1, 5): ws.cell(i, c).border = border; ws.cell(i, c).font = body if c > 1 else bold
ws.cell(8, 1, "Total").font = bold
for c, L in [(2, "B"), (3, "C"), (4, "D")]:
    ws.cell(8, c, f"=SUM({L}5:{L}7)").font = bold
header(ws, 10, ["Klasifikasi", "Jumlah"])
for i, k in enumerate(["Ketidaksesuaian mayor", "Ketidaksesuaian minor", "OFI", "Temuan regulasi"], 11):
    ws.cell(i, 1, k).font = bold; ws.cell(i, 2, f'=COUNTIF({RG}!$E${REG0}:$E${REG1},A{i})')
    ws.cell(i, 1).border = border; ws.cell(i, 2).border = border
ws.cell(16, 1, "Usulan kesimpulan keseluruhan").font = Font(name=F, bold=True, size=11, color=NAVY)
ws.cell(17, 1, '=IF(COUNTIFS(' + RG + f'!$I${REG0}:$I${REG1},"Tinggi",' + RG + f'!$E${REG0}:$E${REG1},"Ketidaksesuaian mayor")>0,"Tidak memadai",IF(B5>0,"Perlu perbaikan signifikan",IF(B6>0,"Memadai dengan perbaikan","Memadai")))')
ws.cell(17, 1).font = Font(name=F, bold=True, size=12, color="C00000")
ws.cell(18, 1, "Aturan usulan: ada temuan Tinggi yang juga Ketidaksesuaian mayor = Tidak memadai; ada temuan Tinggi = Perlu perbaikan signifikan; ada temuan Sedang = Memadai dengan perbaikan; selain itu Memadai. Ini hanya usulan; kesimpulan akhir adalah pertimbangan profesional auditor.").font = Font(name=F, italic=True, size=9)
ws.merge_cells("A18:F18"); ws.cell(18, 1).alignment = wrap; ws.row_dimensions[18].height = 40
ws.cell(20, 1, "Matriks peringkat (dampak x kemungkinan)").font = Font(name=F, bold=True, size=11, color=NAVY)
header(ws, 21, ["Dampak / Kemungkinan", "1 Jarang", "2 Mungkin", "3 Sering"])
for i, (d, lab) in enumerate([(3, "3 Tinggi"), (2, "2 Sedang"), (1, "1 Rendah")], 22):
    ws.cell(i, 1, lab).font = bold; ws.cell(i, 1).border = border
    for k in (1, 2, 3):
        sc = d * k; pr = "Tinggi" if sc >= 6 else ("Sedang" if sc >= 3 else "Rendah")
        cell = ws.cell(i, 1 + k, f"{pr} ({sc})"); cell.border = border; cell.font = body
        cell.fill = PatternFill("solid", fgColor={"Tinggi": "FFC7CE", "Sedang": "FFEB9C", "Rendah": "C6EFCE"}[pr])
ws.cell(25, 1, "Batas tindak lanjut usulan: Tinggi 3 bulan, Sedang 6 bulan, Rendah 12 bulan (praktik umum; sesuaikan dengan kebijakan unit audit).").font = Font(name=F, italic=True, size=9)
header(ws, 29, ["Area", "Langkah", "Sudah diuji", "Sesuai", "Jumlah temuan", "Temuan Tinggi"])
APr = "'Audit Program'"
for i, (k, nm) in enumerate(AREAS.items(), 30):
    ws.cell(i, 1, nm).font = body
    ws.cell(i, 2, f'=COUNTIF({APr}!$C$2:$C${last},A{i})')
    ws.cell(i, 3, f'=B{i}-COUNTIFS({APr}!$C$2:$C${last},A{i},{APr}!$N$2:$N${last},"Belum diuji")')
    ws.cell(i, 4, f'=COUNTIFS({APr}!$C$2:$C${last},A{i},{APr}!$N$2:$N${last},"Sesuai")')
    ws.cell(i, 5, f'=COUNTIF({RG}!$D${REG0}:$D${REG1},A{i})')
    ws.cell(i, 6, f'=COUNTIFS({RG}!$D${REG0}:$D${REG1},A{i},{RG}!$I${REG0}:$I${REG1},"Tinggi")')
    for c in range(1, 7): ws.cell(i, c).border = border
widths(ws, [48, 14, 14, 12, 14, 14])

# ---------- Ringkasan
ws = wb.create_sheet("Ringkasan")
title(ws, "Ringkasan otomatis", "Dihitung dari sheet Audit Program (kolom Area, Label, Status). Jangan diketik manual.")
cols = ["Area", "Jumlah langkah"] + STATUS + ["% sudah diuji"]
header(ws, 4, cols)
AP = "'Audit Program'"
rng_area = f"{AP}!$C$2:$C${last}"
rng_stat = f"{AP}!$N$2:$N${last}"
rng_lab = f"{AP}!$H$2:$H${last}"
r = 5
for key, name in AREAS.items():
    ws.cell(r, 1, name).font = body
    ws.cell(r, 2, f"=COUNTIF({rng_area},A{r})")
    for j, st in enumerate(STATUS):
        col = get_column_letter(3 + j)
        ws.cell(r, 3 + j, f'=COUNTIFS({rng_area},$A{r},{rng_stat},"{st}")')
    pc = ws.cell(r, 3 + len(STATUS), f"=IF(B{r}=0,0,(B{r}-C{r})/B{r})")
    pc.number_format = "0%"
    for c in range(1, 4 + len(STATUS)):
        ws.cell(r, c).border = border
        if c > 1: ws.cell(r, c).font = body
    r += 1
tot = r
ws.cell(tot, 1, "Total").font = bold
for c in range(2, 3 + len(STATUS)):
    L = get_column_letter(c)
    ws.cell(tot, c, f"=SUM({L}5:{L}{tot-1})").font = bold
pc = ws.cell(tot, 3 + len(STATUS), f"=IF(B{tot}=0,0,(B{tot}-C{tot})/B{tot})")
pc.number_format = "0%"; pc.font = bold
for c in range(1, 4 + len(STATUS)):
    ws.cell(tot, c).border = border
    ws.cell(tot, c).fill = area_fill
r = tot + 2
ws.cell(r, 1, "Per label").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
header(ws, r, ["Label", "Jumlah langkah"]); r += 1
for lab in LABELS:
    ws.cell(r, 1, lab).font = body
    ws.cell(r, 1).fill = PatternFill("solid", fgColor=label_fill[lab])
    ws.cell(r, 2, f"=COUNTIF({rng_lab},A{r})").font = body
    ws.cell(r, 1).border = border; ws.cell(r, 2).border = border
    r += 1
widths(ws, [46, 10, 11, 9, 14, 14, 8, 10, 10])
ws.row_dimensions[4].height = 30

# ---------- Glosarium
ws = wb.create_sheet("Glosarium")
header(ws, 1, ["Istilah", "Arti"])
for i, (k, v) in enumerate(GLOSARIUM, 2):
    ws.cell(i, 1, k).font = bold; ws.cell(i, 2, v).font = body
    for c in (1, 2):
        ws.cell(i, c).alignment = wrap; ws.cell(i, c).border = border
widths(ws, [24, 100]); ws.freeze_panes = "A2"

# ---------- Sumber
ws = wb.create_sheet("Sumber dan Batasan")
title(ws, "Sumber dan batasan")
header(ws, 3, ["Sumber", "Tautan", "Yang dicek"])
r = 4
for a, b, c in SUMBER:
    for j, v in enumerate((a, b, c), 1):
        cell = ws.cell(r, j, v); cell.font = body; cell.alignment = wrap; cell.border = border
    ws.cell(r, 2).hyperlink = b
    ws.cell(r, 2).font = Font(name=F, size=9, color="0563C1", underline="single")
    r += 1
r += 1
ws.cell(r, 1, "Batasan").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
for b in BATASAN:
    ws.cell(r, 1, "-").font = body
    ws.cell(r, 2, b).font = body; ws.cell(r, 2).alignment = wrap
    ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=3)
    ws.row_dimensions[r].height = 28
    r += 1
widths(ws, [42, 60, 45])

wb.save(out)
print("saved", out, "steps", len(STEPS), "pbc", len(PBC))
