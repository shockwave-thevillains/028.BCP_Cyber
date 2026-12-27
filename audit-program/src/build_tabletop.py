"""Membuat kit tabletop: python3 src/build_tabletop.py <folder-keluaran>
Hasil: kit-tabletop-bcp-cyber.xlsx, kit-tabletop-fasilitator.pdf, kit-tabletop-peserta.pdf."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tt_data import *
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.utils import get_column_letter

outdir = sys.argv[1]
os.makedirs(outdir, exist_ok=True)
F = "Arial"; NAVY = "1F3864"
hdr_font = Font(name=F, bold=True, color="FFFFFF", size=10)
hdr_fill = PatternFill("solid", fgColor=NAVY)
in_fill = PatternFill("solid", fgColor="FFF2CC")
in_hdr = PatternFill("solid", fgColor="BF8F00")
sub_fill = PatternFill("solid", fgColor="D9E2F3")
body = Font(name=F, size=9); bold = Font(name=F, size=9, bold=True)
wrap = Alignment(wrap_text=True, vertical="top")
thin = Side(style="thin", color="A6A6A6"); border = Border(left=thin, right=thin, top=thin, bottom=thin)

def header(ws, row, cols, fills=None):
    for i, c in enumerate(cols, 1):
        x = ws.cell(row, i, c); x.font = hdr_font; x.fill = fills[i - 1] if fills else hdr_fill
        x.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center"); x.border = border

def put(ws, r, vals, inputs=(), boldcols=(1,)):
    for c, v in enumerate(vals, 1):
        x = ws.cell(r, c, v); x.font = bold if c in boldcols else body; x.alignment = wrap; x.border = border
        if c in inputs: x.fill = in_fill

def widths(ws, ws_w):
    for i, w in enumerate(ws_w, 1): ws.column_dimensions[get_column_letter(i)].width = w

def title(ws, t, sub=None):
    ws["A1"] = t; ws["A1"].font = Font(name=F, bold=True, size=14, color=NAVY)
    if sub: ws["A2"] = sub; ws["A2"].font = Font(name=F, italic=True, size=9, color="595959")

wb = Workbook()
# Petunjuk
ws = wb.active; ws.title = "Petunjuk"
title(ws, TT_JUDUL, f"Versi {TT_VERSI}. {PERUSAHAAN}")
header(ws, 4, ["Bagian", "Penjelasan"]); r = 5
for a, b in TT_PETUNJUK: put(ws, r, [a, b]); r += 1
r += 1; ws.cell(r, 1, "Aturan main untuk dibacakan").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
for a in ATURAN: put(ws, r, ["-", a], boldcols=()); r += 1
r += 1; ws.cell(r, 1, "Kolom kuning diisi saat persiapan atau latihan.").font = Font(name=F, italic=True, size=9)
widths(ws, [24, 110])

# Peran dan persiapan
ws = wb.create_sheet("Peran dan Persiapan")
header(ws, 1, ["Peran", "Tugas", "Jumlah", "Nama (diisi)"], [hdr_fill] * 3 + [in_hdr])
for i, row in enumerate(PERAN, 2): put(ws, i, list(row) + [None], inputs=(4,))
r = len(PERAN) + 3
header(ws, r, ["Waktu", "Kegiatan", "PIC", "Selesai (tgl)"], [hdr_fill] * 3 + [in_hdr])
for row in PERSIAPAN:
    r += 1; put(ws, r, list(row) + [None], inputs=(4,)); ws.cell(r, 4).number_format = "dd-mm-yyyy"
r += 2
header(ws, r, ["Waktu (3 jam)", "Agenda hari H", "", ""])
for a, b in AGENDA: r += 1; put(ws, r, [a, b])
widths(ws, [26, 80, 26, 22])

# Tujuan per skenario
ws = wb.create_sheet("Skenario dan Tujuan")
header(ws, 1, ["Skenario", "Judul", "Ringkasan", "Kode tujuan", "Tujuan latihan", "Langkah audit terkait", "Dipakai? (diisi)"], [hdr_fill] * 6 + [in_hdr])
r = 1
for sid, (judul, ring, tujuan, modul) in SKENARIO.items():
    for k, t, ap in tujuan:
        r += 1; put(ws, r, [sid, judul, ring, k, t, ap, None], inputs=(7,))
dv = DataValidation(type="list", formula1='"Ya,Tidak,Diubah"', allow_blank=True); ws.add_data_validation(dv); dv.add(f"G2:G{r}")
widths(ws, [9, 26, 50, 9, 55, 16, 12]); ws.freeze_panes = "D2"

# MSEL
ws = wb.create_sheet("MSEL (Daftar Inject)")
cols = ["No", "Skenario", "Modul", "Waktu skenario", "Inject (dibacakan)", "Dari", "Kepada", "Pertanyaan diskusi",
        "Tindakan yang diharapkan (fasilitator saja)", "Rujukan", "Tujuan", "Jam nyata dibacakan", "Catatan evaluator"]
header(ws, 1, cols, [hdr_fill] * 11 + [in_hdr] * 2); ws.row_dimensions[1].height = 30
for i, row in enumerate(MSEL, 2):
    put(ws, i, list(row) + [None, None], inputs=(12, 13))
widths(ws, [5, 8, 7, 13, 45, 15, 15, 40, 45, 28, 9, 12, 30]); ws.freeze_panes = "E2"
ws.auto_filter.ref = f"A1:M{len(MSEL) + 1}"

# Lembar evaluator
ws = wb.create_sheet("Lembar Evaluator")
title(ws, "Lembar evaluator", "Catat: siapa memutuskan, apa, kapan (waktu skenario), mengapa (pemicu), bagaimana, hasil, PIC dan tenggat. Jangan memberi petunjuk kepada peserta.")
header(ws, 4, ["Kode tujuan", "Tujuan", "Langkah audit", "Kekuatan yang diamati", "Area perbaikan", "Akar penyebab", "Nilai (P/S/M/U)", "Evaluator"],
       [hdr_fill] * 3 + [in_hdr] * 5)
r = 4
for sid, (judul, ring, tujuan, modul) in SKENARIO.items():
    for k, t, ap in tujuan:
        r += 1; put(ws, r, [k, t, ap, None, None, None, None, None], inputs=(4, 5, 6, 7, 8))
dv = DataValidation(type="list", formula1='"P,S,M,U"', allow_blank=True); ws.add_data_validation(dv); dv.add(f"G5:G{r}")
r += 2; ws.cell(r, 1, "Skala penilaian").font = Font(name=F, bold=True, size=11, color=NAVY)
header(ws, r + 1, ["Nilai", "Arti", "Kapan dipakai"])
for j, row in enumerate(SKALA, r + 2): put(ws, j, row)
widths(ws, [10, 50, 14, 32, 32, 28, 10, 14]); ws.freeze_panes = "C5"

# Log keputusan
ws = wb.create_sheet("Log Keputusan")
title(ws, "Log keputusan", "Diisi evaluator selama latihan. Kolom 'Dasar' membedakan keputusan yang mengikuti rencana dari improvisasi.")
header(ws, 4, ["No", "Waktu skenario", "No inject", "Keputusan", "Siapa yang memutuskan", "Dasar (rencana / improvisasi / tidak diatur)", "Hasil dan tindak lanjut", "PIC", "Tenggat"],
       [in_hdr] * 9)
for i in range(5, 45): put(ws, i, [i - 4] + [None] * 8, inputs=range(2, 10), boldcols=())
dv = DataValidation(type="list", formula1='"Rencana,Improvisasi,Tidak diatur"', allow_blank=True); ws.add_data_validation(dv); dv.add("F5:F44")
widths(ws, [5, 13, 9, 40, 20, 18, 34, 14, 11])

# Hot wash
ws = wb.create_sheet("Hot Wash")
title(ws, "Hot wash", "Langsung setelah modul terakhir, 15-20 menit, dipimpin fasilitator.")
header(ws, 4, ["Pertanyaan", "Jawaban peserta"], [hdr_fill, in_hdr])
for i, q in enumerate(HOTWASH, 5): put(ws, i, [q, None], inputs=(2,)); ws.row_dimensions[i].height = 45
r = 6 + len(HOTWASH)
ws.cell(r, 1, "Parking lot (topik di luar tujuan)").font = Font(name=F, bold=True, size=11, color=NAVY)
header(ws, r + 1, ["Topik", "Diangkat oleh / tindak lanjut"], [in_hdr, in_hdr])
for i in range(r + 2, r + 10): put(ws, i, [None, None], inputs=(1, 2))
widths(ws, [60, 80])

# AAR/IP
ws = wb.create_sheet("AAR-IP")
title(ws, "Laporan pasca-latihan dan rencana perbaikan (AAR/IP)", "AAR: apa yang terjadi dan seberapa baik tujuan tercapai. IP: tindakan perbaikan, PIC, tenggat. Draf H+2 minggu, final H+4 minggu.")
info = ["Nama latihan", "Tanggal dan durasi", "Jenis latihan", "Lingkup (layanan, lokasi)", "Sponsor", "Skenario", "Tujuan latihan", "Peserta (jumlah dan unit)", "Fasilitator dan evaluator"]
header(ws, 4, ["Ringkasan latihan", "Isi"], [hdr_fill, in_hdr])
for i, k in enumerate(info, 5): put(ws, i, [k, "Tabletop (diskusi)" if k == "Jenis latihan" else None], inputs=(2,))
r = 5 + len(info) + 1
ws.cell(r, 1, "Analisis per tujuan").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
header(ws, r, ["Kode tujuan", "Nilai (P/S/M/U)", "Kekuatan", "Area perbaikan", "Akar penyebab"], [in_hdr] * 5)
for i in range(r + 1, r + 9): put(ws, i, [None] * 5, inputs=range(1, 6))
r += 10
ws.cell(r, 1, "Rencana perbaikan (IP)").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
header(ws, r, ["No", "Area perbaikan", "Tindakan korektif", "Kode tujuan / langkah audit", "PIC (jabatan)", "Mulai", "Tenggat", "Status", "Bukti selesai"], [in_hdr] * 9)
ip0 = r + 1
for i in range(ip0, ip0 + 12):
    put(ws, i, [i - ip0 + 1] + [None] * 8, inputs=range(2, 10), boldcols=())
    ws.cell(i, 6).number_format = "dd-mm-yyyy"; ws.cell(i, 7).number_format = "dd-mm-yyyy"
dv = DataValidation(type="list", formula1='"Belum mulai,Berjalan,Selesai,Ditunda"', allow_blank=True); ws.add_data_validation(dv); dv.add(f"H{ip0}:H{ip0 + 11}")
r = ip0 + 13
put(ws, r, ["Disetujui sponsor (nama, jabatan, tanggal)", None], inputs=(2,))
widths(ws, [30, 16, 34, 34, 28, 12, 12, 13, 22])

# Umpan balik
ws = wb.create_sheet("Umpan Balik Peserta")
title(ws, "Umpan balik peserta", "1 = sangat tidak setuju, 5 = sangat setuju. Kumpulkan sebelum peserta pulang.")
header(ws, 4, ["Pernyataan", "Nilai 1-5"], [hdr_fill, in_hdr])
for i, q in enumerate(FEEDBACK, 5): put(ws, i, [q, None], inputs=(2,))
dv = DataValidation(type="whole", operator="between", formula1="1", formula2="5", allow_blank=True); ws.add_data_validation(dv); dv.add(f"B5:B{4 + len(FEEDBACK)}")
r = 6 + len(FEEDBACK)
for q in ["Hal paling berguna dari latihan ini:", "Yang perlu diubah untuk latihan berikutnya:", "Kekurangan rencana yang Anda lihat:"]:
    put(ws, r, [q, None], inputs=(2,)); ws.row_dimensions[r].height = 40; r += 1
widths(ws, [60, 50])

# Daftar hadir
ws = wb.create_sheet("Daftar Hadir")
title(ws, "Daftar hadir latihan tabletop", "Bukti pelaksanaan latihan untuk auditor.")
header(ws, 4, ["No", "Nama", "Jabatan / unit", "Peran dalam latihan", "Tanda tangan"], [in_hdr] * 5)
for i in range(5, 25): put(ws, i, [i - 4, None, None, None, None], inputs=range(2, 6), boldcols=()); ws.row_dimensions[i].height = 22
widths(ws, [5, 30, 30, 26, 24])

# Bukti auditor
ws = wb.create_sheet("Bukti untuk Auditor")
title(ws, "Bukti latihan yang biasanya diminta auditor", "Langkah dan PBC merujuk audit-program-bcp-cyber.xlsx.")
header(ws, 4, ["Bukti", "Langkah audit", "PBC", "Tersedia? (diisi)"], [hdr_fill] * 3 + [in_hdr])
for i, row in enumerate(BUKTI, 5): put(ws, i, list(row) + [None], inputs=(4,))
r = 6 + len(BUKTI)
ws.cell(r, 1, "Sumber").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
for a, b, c in TT_SUMBER: put(ws, r, [a, b, c]); r += 1
r += 1; ws.cell(r, 1, "Batasan").font = Font(name=F, bold=True, size=11, color=NAVY); r += 1
for b in TT_BATASAN: put(ws, r, ["-", b], boldcols=()); ws.merge_cells(start_row=r, start_column=2, end_row=r, end_column=4); r += 1
widths(ws, [55, 40, 30, 16])

wb.save(os.path.join(outdir, "kit-tabletop-bcp-cyber.xlsx"))

# ---------------- PDF
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from xml.sax.saxutils import escape
D = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("DV", D + "DejaVuSans.ttf")); pdfmetrics.registerFont(TTFont("DVB", D + "DejaVuSans-Bold.ttf"))
registerFontFamily("DV", normal="DV", bold="DVB", italic="DV", boldItalic="DVB")
NV = colors.HexColor("#1F3864")
sb = ParagraphStyle("b", fontName="DV", fontSize=8.6, leading=11)
ss = ParagraphStyle("s", parent=sb, fontSize=7.8, leading=9.8)
sh = ParagraphStyle("h", parent=sb, fontName="DVB", textColor=colors.white)
sbb = ParagraphStyle("bb", parent=sb, fontName="DVB")
h1 = ParagraphStyle("h1", fontName="DVB", fontSize=18, leading=22, textColor=NV, spaceAfter=6)
h2 = ParagraphStyle("h2", fontName="DVB", fontSize=13, leading=16, textColor=NV, spaceBefore=8, spaceAfter=4)
h3 = ParagraphStyle("h3", fontName="DVB", fontSize=10.5, leading=13, textColor=NV, spaceBefore=6, spaceAfter=3)
sp = ParagraphStyle("p", fontName="DV", fontSize=9.5, leading=13, spaceAfter=3)
box = ParagraphStyle("box", parent=sb, backColor=colors.HexColor("#E2EFDA"), borderPadding=4, spaceBefore=3, spaceAfter=6)

def P(t, st=sb): return Paragraph(escape(str(t)).replace("\n", "<br/>"), st)
def T(data, w, hdr=True):
    t = Table(data, colWidths=w, repeatRows=1 if hdr else 0)
    st = [("GRID", (0, 0), (-1, -1), 0.3, colors.HexColor("#A6A6A6")), ("VALIGN", (0, 0), (-1, -1), "TOP"),
          ("LEFTPADDING", (0, 0), (-1, -1), 3), ("RIGHTPADDING", (0, 0), (-1, -1), 3)]
    if hdr: st.append(("BACKGROUND", (0, 0), (-1, 0), NV))
    t.setStyle(TableStyle(st)); return t

def build(path, fasilitator):
    W = A4[0] - 30 * mm
    def foot(c, d):
        c.saveState(); c.setFont("DV", 7); c.setFillColor(colors.HexColor("#595959"))
        c.drawString(15 * mm, 8 * mm, f"{TT_JUDUL} - versi {'FASILITATOR (jangan dibagikan ke peserta)' if fasilitator else 'PESERTA'} - {TT_VERSI} - fiktif")
        c.drawRightString(A4[0] - 15 * mm, 8 * mm, f"Halaman {d.page}"); c.restoreState()
    doc = SimpleDocTemplate(path, pagesize=A4, leftMargin=15 * mm, rightMargin=15 * mm, topMargin=14 * mm, bottomMargin=15 * mm,
                            title=TT_JUDUL + (" - Fasilitator" if fasilitator else " - Peserta"), author="Repo 028.BCP_Cyber")
    s = [P(TT_JUDUL, h1), P("Versi fasilitator: memuat tindakan yang diharapkan dan rujukan." if fasilitator else "Versi peserta (situation manual): skenario, inject dan pertanyaan diskusi.", sp),
         P(PERUSAHAAN, sp), P("Aturan main", h2)] + [P("- " + a, sp) for a in ATURAN]
    s += [P("Agenda (3 jam)", h2), T([[P("Waktu", sh), P("Kegiatan", sh)]] + [[P(a), P(b)] for a, b in AGENDA], [35 * mm, W - 35 * mm])]
    s += [P("Peran", h2), T([[P("Peran", sh), P("Tugas", sh), P("Jumlah", sh)]] + [[P(a, sbb), P(b, ss), P(c, ss)] for a, b, c in PERAN], [38 * mm, W - 78 * mm, 40 * mm])]
    if fasilitator:
        s += [P("Jadwal persiapan", h2), T([[P("Waktu", sh), P("Kegiatan", sh), P("PIC", sh)]] + [[P(a, sbb), P(b, ss), P(c, ss)] for a, b, c in PERSIAPAN], [30 * mm, W - 75 * mm, 45 * mm])]
    for sid, (judul, ring, tujuan, modul) in SKENARIO.items():
        s += [PageBreak(), P(f"Skenario {sid}: {judul}", h2), P(ring, sp), P("Tujuan latihan", h3)]
        s += [T([[P("Kode", sh), P("Tujuan", sh)] + ([P("Langkah audit", sh)] if fasilitator else [])] +
                [[P(k, sbb), P(t)] + ([P(ap, ss)] if fasilitator else []) for k, t, ap in tujuan],
                [18 * mm, W - 48 * mm, 30 * mm] if fasilitator else [18 * mm, W - 18 * mm])]
        for m, mj in modul.items():
            s += [P(f"Modul {m}: {mj}", h3)]
            for row in [x for x in MSEL if x[1] == sid and x[2] == m]:
                no, _, _, wkt, inj, dari, kpd, q, exp, ruj, tj = row
                s += [Paragraph(f"<b>Inject {no} - {escape(wkt)}</b> (dari {escape(dari)} kepada {escape(kpd)})", sb), P(inj, sp),
                      Paragraph(f"<b>Diskusikan:</b> {escape(q)}", sb)]
                if fasilitator:
                    s += [Paragraph(f"<b>Tindakan yang diharapkan:</b> {escape(exp)}<br/><b>Rujukan:</b> {escape(ruj)} &nbsp; <b>Tujuan:</b> {tj}", box)]
                else:
                    s += [Spacer(1, 4), P("Catatan Anda: ______________________________________________", ss), Spacer(1, 6)]
    s += [PageBreak(), P("Hot wash", h2)] + [P(f"{i}. {q}", sp) for i, q in enumerate(HOTWASH, 1)]
    if fasilitator:
        s += [P("Skala penilaian tujuan", h2), T([[P("Nilai", sh), P("Arti", sh), P("Kapan dipakai", sh)]] + [[P(a, sbb), P(b), P(c, ss)] for a, b, c in SKALA], [15 * mm, 55 * mm, W - 70 * mm])]
        s += [P("Bukti untuk auditor", h2), T([[P("Bukti", sh), P("Langkah audit", sh), P("PBC", sh)]] + [[P(a), P(b, ss), P(c, ss)] for a, b, c in BUKTI], [W - 60 * mm, 35 * mm, 25 * mm])]
        s += [P("Sumber", h2)] + [P(f"- {a}: {b}. {c}", ss) for a, b, c in TT_SUMBER]
        s += [P("Batasan", h2)] + [P("- " + b, ss) for b in TT_BATASAN]
    else:
        s += [P("Umpan balik", h2), P("Isi lembar umpan balik dari fasilitator sebelum pulang. Terima kasih.", sp)]
    doc.build(s, onFirstPage=foot, onLaterPages=foot)

build(os.path.join(outdir, "kit-tabletop-fasilitator.pdf"), True)
build(os.path.join(outdir, "kit-tabletop-peserta.pdf"), False)
print("tabletop ok", len(MSEL), "inject")
