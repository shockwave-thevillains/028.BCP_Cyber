import sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ap_data import *
from reportlab.lib.pagesizes import A4, landscape
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, Table, TableStyle,
                                PageBreak, KeepTogether)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from xml.sax.saxutils import escape

D = "/usr/share/fonts/truetype/dejavu/"
pdfmetrics.registerFont(TTFont("DV", D + "DejaVuSans.ttf"))
pdfmetrics.registerFont(TTFont("DVB", D + "DejaVuSans-Bold.ttf"))
pdfmetrics.registerFont(TTFont("DVI", "/usr/share/fonts/truetype/liberation/LiberationSans-Italic.ttf"))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily("DV", normal="DV", bold="DVB", italic="DVI", boldItalic="DVB")

out = sys.argv[1]
NAVY = colors.HexColor("#1F3864")
LAB = {"Wajib": "#F8CBAD", "Wajib-SoA": "#FFE699", "Best practice": "#C6E0B4"}
s_body = ParagraphStyle("b", fontName="DV", fontSize=7.2, leading=9)
s_small = ParagraphStyle("s", parent=s_body, fontSize=6.6, leading=8.2)
s_hdr = ParagraphStyle("h", parent=s_body, fontName="DVB", textColor=colors.white, fontSize=7.2)
s_bold = ParagraphStyle("bb", parent=s_body, fontName="DVB")
s_h1 = ParagraphStyle("h1", fontName="DVB", fontSize=18, leading=22, textColor=NAVY, spaceAfter=6)
s_h2 = ParagraphStyle("h2", fontName="DVB", fontSize=12, leading=15, textColor=NAVY, spaceBefore=6, spaceAfter=4)
s_p = ParagraphStyle("p", fontName="DV", fontSize=9, leading=12, spaceAfter=3)
s_it = ParagraphStyle("i", parent=s_p, fontName="DVI", fontSize=8, textColor=colors.HexColor("#595959"))

def P(t, st=s_body):
    return Paragraph(escape(str(t)).replace("\n", "<br/>"), st)

def table(data, widths, hdr=True, extra=None):
    t = Table(data, colWidths=widths, repeatRows=1 if hdr else 0)
    style = [("GRID", (0, 0), (-1, -1), 0.3, colors.HexColor("#A6A6A6")),
             ("VALIGN", (0, 0), (-1, -1), "TOP"),
             ("LEFTPADDING", (0, 0), (-1, -1), 3), ("RIGHTPADDING", (0, 0), (-1, -1), 3),
             ("TOPPADDING", (0, 0), (-1, -1), 2), ("BOTTOMPADDING", (0, 0), (-1, -1), 2)]
    if hdr:
        style.append(("BACKGROUND", (0, 0), (-1, 0), NAVY))
    t.setStyle(TableStyle(style + (extra or [])))
    return t

def footer(canv, doc):
    canv.saveState()
    canv.setFont("DV", 7)
    canv.setFillColor(colors.HexColor("#595959"))
    canv.drawString(12 * mm, 7 * mm, f"{JUDUL} - {VERSI} - template generik, teks ISO dan pasal regulasi diparafrasekan")
    canv.drawRightString(landscape(A4)[0] - 12 * mm, 7 * mm, f"Halaman {doc.page}")
    canv.restoreState()

PW, PH = landscape(A4)
doc = BaseDocTemplate(out, pagesize=landscape(A4), leftMargin=12 * mm, rightMargin=12 * mm,
                      topMargin=12 * mm, bottomMargin=13 * mm, title=JUDUL, author="Repo 028.BCP_Cyber",
                      subject="Audit program BCP cyber ISO 22301, ISO/IEC 27001, NIST")
frame = Frame(doc.leftMargin, doc.bottomMargin, PW - 24 * mm, PH - 25 * mm, id="f")
doc.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=footer)])
W = PW - 24 * mm
story = []

# Cover + petunjuk
story += [P(JUDUL, s_h1),
          P(f"Versi {VERSI}. Template generik untuk audit kelangsungan usaha dengan fokus risiko siber, termasuk pemetaan regulasi Indonesia. Tidak memuat data klien.", s_p),
          P(f"Isi: {len(STEPS)} langkah uji dalam {len(AREAS)} area, {len(PBC)} dokumen PBC, pemetaan silang ISO-NIST, pemetaan regulasi Indonesia ({len(REGULASI)} baris) dan matriks notifikasi, template temuan lima unsur, glosarium. "
            "Versi Excel (audit-program-bcp-cyber.xlsx) berisi kolom isian, daftar pilihan status dan ringkasan otomatis.", s_p),
          Spacer(1, 4), P("Petunjuk penggunaan", s_h2)]
story.append(table([[P("Bagian", s_hdr), P("Penjelasan", s_hdr)]] + [[P(k, s_bold), P(v)] for k, v in PETUNJUK], [45 * mm, W - 45 * mm]))
story += [Spacer(1, 6), P("Panduan ukuran sampel (praktik umum audit TI, bukan dari ISO/NIST)", s_h2)]
story.append(table([[P("Frekuensi kontrol", s_hdr), P("Sampel yang lazim", s_hdr)]] + [[P(a), P(b)] for a, b in SAMPLING], [60 * mm, 120 * mm]))
story.append(P("Sesuaikan dengan metodologi firma/unit audit. Untuk populasi kecil, uji seluruhnya.", s_it))

# Ringkasan jumlah langkah
story += [PageBreak(), P("Ringkasan langkah uji per area", s_h2)]
from collections import Counter
cnt = Counter(s[0][0] for s in STEPS)
labc = {k: Counter(s[5] for s in STEPS if s[0][0] == k) for k in AREAS}
rows = [[P(h, s_hdr) for h in ["Area", "Langkah", "Wajib", "Wajib-SoA", "Best practice", "ID"]]]
for k, name in AREAS.items():
    ids = [s[0] for s in STEPS if s[0][0] == k]
    rows.append([P(name), P(cnt[k]), P(labc[k]["Wajib"]), P(labc[k]["Wajib-SoA"]), P(labc[k]["Best practice"]), P(f"{ids[0]}-{ids[-1]}")])
tl = Counter(s[5] for s in STEPS)
rows.append([P("Total", s_bold), P(len(STEPS), s_bold), P(tl["Wajib"], s_bold), P(tl["Wajib-SoA"], s_bold), P(tl["Best practice"], s_bold), P("")])
story.append(table(rows, [90 * mm, 20 * mm, 20 * mm, 22 * mm, 25 * mm, 25 * mm],
                   extra=[("BACKGROUND", (0, len(rows) - 1), (-1, len(rows) - 1), colors.HexColor("#D9E2F3"))]))
story += [Spacer(1, 6), P("Label kewajiban", s_h2),
          table([[P("Label", s_hdr), P("Arti", s_hdr)],
                 [P("Wajib", s_bold), P("Klausul 'shall' standar yang bisa disertifikasi (ISO 22301, ISO/IEC 27001 klausul 4-10) atau kewajiban hukum. Bila tidak dipenuhi dan organisasi mengklaim sesuai, itu ketidaksesuaian.")],
                 [P("Wajib-SoA", s_bold), P("Kontrol Annex A ISO/IEC 27001:2022. Wajib dipertimbangkan (6.1.3), wajib diterapkan bila relevan; boleh dikecualikan hanya dengan justifikasi di SoA.")],
                 [P("Best practice", s_bold), P("Pedoman (ISO/IEC 27031, NIST). Tidak menjadi ketidaksesuaian sendiri; laporkan sebagai OFI kecuali kebijakan internal, kontrak atau regulator mewajibkannya.")]],
                [35 * mm, W - 35 * mm],
                extra=[("BACKGROUND", (0, i), (0, i), colors.HexColor(LAB[l])) for i, l in enumerate(LABELS, 1)])]

# Audit program per area
cw = [11 * mm, 40 * mm, 32 * mm, 36 * mm, 66 * mm, 21 * mm, 14 * mm, 25 * mm, 28 * mm]
for k, name in AREAS.items():
    story += [PageBreak(), P(name, s_h2)]
    rows = [[P(h, s_hdr) for h in ["ID", "Sub-area dan tujuan audit", "Risiko", "Kriteria (rujukan) dan label",
                                   "Prosedur pengujian", "Jenis uji", "Bukti (PBC)", "Sampel / pendekatan", "Hasil / status / ref KK"]]]
    extra = []
    for s in [x for x in STEPS if x[0][0] == k]:
        sid, sub, tuj, ris, krit, lab, pros, jenis, bukti, samp = s
        pros = pros.replace(" 2) ", "\n2) ").replace(" 3) ", "\n3) ").replace(" 4) ", "\n4) ").replace(" 5) ", "\n5) ")
        kp = Paragraph(escape(krit) + f'<br/><font name="DVB" backColor="{LAB[lab]}"> {lab} </font>', s_small)
        rows.append([P(sid, s_bold), Paragraph(f"<b>{escape(sub)}</b><br/>{escape(tuj)}", s_small), P(ris, s_small), kp,
                     P(pros, s_small), P(jenis, s_small), P(bukti, s_small), P(samp, s_small), P("")])
    story.append(table(rows, cw, extra=[("BACKGROUND", (8, 1), (8, -1), colors.HexColor("#FFF2CC"))]))

# PBC
story += [PageBreak(), P("Daftar permintaan dokumen (PBC)", s_h2)]
use = {}
for s in STEPS:
    for p in [x.strip() for x in s[8].split(";")]:
        use.setdefault(p, []).append(s[0])
rows = [[P(h, s_hdr) for h in ["ID", "Dokumen / data", "Keterangan", "Periode", "Untuk langkah", "Diterima (tgl)"]]]
for pid, d, ket, per in PBC:
    rows.append([P(pid, s_bold), P(d), P(ket), P(per), P(", ".join(use.get(pid, [])), s_small), P("")])
story.append(table(rows, [12 * mm, 95 * mm, 55 * mm, 28 * mm, 50 * mm, 25 * mm],
                   extra=[("BACKGROUND", (5, 1), (5, -1), colors.HexColor("#FFF2CC"))]))

# Mapping
story += [PageBreak(), P("Pemetaan silang ISO dan NIST", s_h2),
          P("BP = best practice. Kolom ISO 27001 memuat klausul (Wajib) dan kontrol Annex A (Wajib-SoA).", s_it)]
hd = ["Topik", "ISO 22301:2019", "ISO/IEC 27001:2022", "ISO/IEC 27031:2025", "SP 800-34r1", "CSF 2.0", "SP 800-53r5 CP", "SP 800-184 / 800-61r3", "Langkah"]
rows = [[P(h, s_hdr) for h in hd]] + [[P(r[0], s_bold)] + [P(x, s_small) for x in r[1:]] for r in MAPPING]
story.append(table(rows, [38 * mm, 27 * mm, 27 * mm, 20 * mm, 30 * mm, 38 * mm, 38 * mm, 36 * mm, 19 * mm]))

# Regulasi Indonesia
story += [PageBreak(), P("Pemetaan regulasi Indonesia", s_h2),
          P("Mulai dari langkah M01: pilih jenis aplikasi, lalu pakai baris register yang sesuai. Status cek sumber tercantum per baris.", s_it)]
rows = [[P(h, s_hdr) for h in ["Jenis aplikasi", "Cirinya", "Regulator dan regulasi utama", "Baris"]]]
rows += [[P(a, s_bold), P(b, s_small), P(c, s_small), P(d, s_small)] for a, b, c, d in SEKTOR]
story.append(table(rows, [55 * mm, 80 * mm, 105 * mm, W - 240 * mm]))
story += [Spacer(1, 6)]
rows = [[P(h, s_hdr) for h in ["ID", "Berlaku bila", "Regulasi dan pasal", "Kewajiban pokok", "Kaitan BCP / siber", "Langkah", "Status cek"]]]
for rid, bila, reg, pasal, kew, kait, lang, st in REGULASI:
    rows.append([P(rid, s_bold), P(bila, s_small), Paragraph(f"<b>{escape(reg)}</b><br/>{escape(pasal)}", s_small),
                 P(kew, s_small), P(kait, s_small), P(lang, s_small), P(st, s_small)])
story.append(table(rows, [10 * mm, 24 * mm, 42 * mm, 88 * mm, 50 * mm, 18 * mm, W - 232 * mm]))
story += [PageBreak(), P("Matriks notifikasi insiden dan kegagalan pelindungan data", s_h2)]
rows = [[P(h, s_hdr) for h in ["Pemicu", "Penerima", "Batas waktu", "Dasar", "Berlaku untuk"]]]
rows += [[P(x, s_small) for x in row] for row in NOTIFIKASI]
story.append(table(rows, [55 * mm, 60 * mm, 45 * mm, 60 * mm, W - 220 * mm]))

# Template temuan
story += [PageBreak(), P("Template temuan lima unsur", s_h2),
          P("Kolom tengah untuk diisi. Kolom kanan contoh fiktif sebagai acuan bentuk.", s_it)]
rows = [[P(h, s_hdr) for h in ["Unsur", "Isi temuan", "Contoh (fiktif)"]]]
for k, hint in TEMUAN_FIELDS:
    rows.append([Paragraph(f"<b>{escape(k)}</b><br/><i>{escape(hint)}</i>", s_small), P(""), P(CONTOH_TEMUAN[k], s_small)])
story.append(table(rows, [60 * mm, 95 * mm, W - 155 * mm], extra=[("BACKGROUND", (1, 1), (1, -1), colors.HexColor("#FFF2CC"))]))

# Glosarium
story += [PageBreak(), P("Glosarium", s_h2)]
rows = [[P("Istilah", s_hdr), P("Arti", s_hdr)]] + [[P(a, s_bold), P(b)] for a, b in GLOSARIUM]
story.append(table(rows, [45 * mm, W - 45 * mm]))

# Sumber
story += [PageBreak(), P("Sumber dan batasan", s_h2)]
rows = [[P("Sumber", s_hdr), P("Tautan", s_hdr), P("Yang dicek", s_hdr)]] + [[P(a), P(b, s_small), P(c)] for a, b, c in SUMBER]
story.append(table(rows, [75 * mm, 110 * mm, W - 185 * mm]))
story += [Spacer(1, 6), P("Batasan", s_h2)] + [P("- " + b, s_p) for b in BATASAN]

doc.build(story)
print("pdf ok", out)
