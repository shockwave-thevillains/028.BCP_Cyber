"""Template laporan audit BCP cyber (Word): python3 src/build_laporan.py <folder-keluaran>
Teks dalam [kurung siku] diganti auditor. Contoh isi fiktif ditandai CONTOH."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ap_data import AREAS, CONTOH_TEMUAN
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

outdir = sys.argv[1]; os.makedirs(outdir, exist_ok=True)
NAVY = RGBColor(0x1F, 0x38, 0x64); GREY = RGBColor(0x59, 0x59, 0x59)
doc = Document()
st = doc.styles["Normal"]; st.font.name = "Arial"; st.font.size = Pt(10)
st.element.rPr.rFonts.set(qn("w:eastAsia"), "Arial")
for s in ("Heading 1", "Heading 2", "Heading 3"):
    doc.styles[s].font.name = "Arial"; doc.styles[s].font.color.rgb = NAVY
for sec in doc.sections:
    sec.left_margin = sec.right_margin = Cm(2.2); sec.top_margin = sec.bottom_margin = Cm(2)
    fp = sec.footer.paragraphs[0]; fp.text = "RAHASIA - [Nama klien] - Laporan Audit BCP Cyber - [versi]"; fp.runs[0].font.size = Pt(8); fp.runs[0].font.color.rgb = GREY

def shade(cell, hexcol):
    tcPr = cell._tc.get_or_add_tcPr(); shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear"); shd.set(qn("w:color"), "auto"); shd.set(qn("w:fill"), hexcol); tcPr.append(shd)

def table(headers, rows, widths=None, head_fill="1F3864"):
    t = doc.add_table(rows=1, cols=len(headers)); t.style = "Table Grid"; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, h in enumerate(headers):
        c = t.rows[0].cells[i]; c.text = ""; r = c.paragraphs[0].add_run(h); r.bold = True; r.font.size = Pt(9)
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF); shade(c, head_fill)
    for row in rows:
        cells = t.add_row().cells
        for i, v in enumerate(row):
            cells[i].text = ""; run = cells[i].paragraphs[0].add_run(str(v)); run.font.size = Pt(9)
    if widths:
        t.autofit = False
        for i, w in enumerate(widths): t.columns[i].width = Cm(w)
        for row in t.rows:
            for i, w in enumerate(widths): row.cells[i].width = Cm(w)
    doc.add_paragraph()
    return t

def note(text):
    p = doc.add_paragraph(); r = p.add_run(text); r.italic = True; r.font.size = Pt(8.5); r.font.color.rgb = GREY

def para(text, bold=False):
    p = doc.add_paragraph(); r = p.add_run(text); r.bold = bold; return p

def bullets(items):
    for it in items: doc.add_paragraph(it, style="List Bullet")

# ---- Sampul
for _ in range(4): doc.add_paragraph()
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("LAPORAN AUDIT\nKELANGSUNGAN USAHA DAN KETAHANAN SIBER (BCP CYBER)"); r.bold = True; r.font.size = Pt(20); r.font.color.rgb = NAVY
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.add_run("[Nama klien]\n[Nama layanan / aplikasi dalam lingkup]\n\nPeriode audit: [tanggal mulai] s.d. [tanggal selesai]\nTanggal laporan: [tanggal]\nVersi: [draf / final, nomor]").font.size = Pt(12)
doc.add_paragraph()
p = doc.add_paragraph(); p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("Klasifikasi: RAHASIA. Hanya untuk penerima dalam daftar distribusi."); r.bold = True; r.font.color.rgb = RGBColor(0xC0, 0x00, 0x00)
doc.add_page_break()

doc.add_heading("Cara memakai template ini", 1)
bullets(["Ganti semua teks dalam [kurung siku]. Hapus bagian ini dan semua contoh bertanda CONTOH sebelum laporan dikirim.",
         "Angka di Ringkasan Eksekutif dan Lampiran A diambil dari sheet 'Data Laporan' di audit-program-bcp-cyber.xlsx. Temuan rinci diambil dari sheet 'Register Temuan', satu temuan satu subbagian.",
         "Peringkat risiko: dampak x kemungkinan (masing-masing 1-3). Skor 6-9 Tinggi, 3-4 Sedang, 1-2 Rendah. Klasifikasi mayor/minor/OFI tetap dicantumkan untuk kesesuaian terhadap standar.",
         "Kutipan ISO dan pasal regulasi di file sumber adalah parafrase. Cocokkan dengan teks resmi sebelum dikutip di laporan final.",
         "Jangan menyimpan laporan berisi data klien di repo publik."])
doc.add_page_break()

# ---- Distribusi dan riwayat
doc.add_heading("Daftar distribusi dan riwayat dokumen", 1)
table(["Nama", "Jabatan", "Keperluan"], [["[nama]", "[Direktur Utama]", "Persetujuan"], ["[nama]", "[Komite Audit]", "Informasi"], ["[nama]", "[Pemilik BCMS]", "Tindak lanjut"]], [5, 6, 5])
table(["Versi", "Tanggal", "Perubahan", "Oleh"], [["0.1", "[tanggal]", "Draf untuk tanggapan manajemen", "[auditor]"], ["1.0", "[tanggal]", "Final", "[auditor]"]], [2, 3, 8, 3])

# ---- 1. Ringkasan eksekutif
doc.add_heading("1. Ringkasan eksekutif", 1)
doc.add_heading("1.1 Kesimpulan keseluruhan", 2)
para("Kesimpulan: [Memadai / Memadai dengan perbaikan / Perlu perbaikan signifikan / Tidak memadai]", bold=True)
para("[Dua sampai tiga kalimat: apakah organisasi mampu memulihkan layanan kritis dalam target waktu dan memenuhi kewajiban hukum, dan apa alasan utamanya.]")
note("Usulan kesimpulan dihitung di sheet 'Data Laporan'. Kesimpulan akhir adalah pertimbangan profesional auditor.")
table(["Kesimpulan", "Arti"], [
    ["Memadai", "Kontrol kelangsungan usaha dirancang dan berjalan efektif; tidak ada temuan Tinggi atau Sedang."],
    ["Memadai dengan perbaikan", "Kontrol umumnya efektif; ada temuan Sedang yang perlu diperbaiki dalam 6 bulan."],
    ["Perlu perbaikan signifikan", "Ada temuan Tinggi; kemampuan pulih atau kepatuhan terancam bila tidak segera diperbaiki."],
    ["Tidak memadai", "Ada temuan Tinggi yang juga ketidaksesuaian mayor; layanan kritis kemungkinan besar tidak bisa dipulihkan sesuai target."]], [5, 11])
doc.add_heading("1.2 Jumlah temuan", 2)
table(["Peringkat risiko", "Jumlah", "Terbuka", "Selesai saat laporan"], [["Tinggi", "[ ]", "[ ]", "[ ]"], ["Sedang", "[ ]", "[ ]", "[ ]"], ["Rendah", "[ ]", "[ ]", "[ ]"], ["Total", "[ ]", "[ ]", "[ ]"]], [5, 3, 3, 4])
doc.add_heading("1.3 Kemampuan pulih layanan kritis", 2)
table(["Layanan", "RTO target", "Waktu pulih terbukti", "RPO target", "Kehilangan data terbukti", "Status"],
      [["CONTOH Pembayaran di aplikasi", "2 jam", "4,7 jam (uji restore 10-10-2026)", "15 menit", "40 menit", "Tidak memenuhi"],
       ["[layanan]", "[ ]", "[ ]", "[ ]", "[ ]", "[ ]"]], [3.5, 2, 3.5, 2, 3, 2.5])
note("Sumber: Kalkulator RTO-RPO dan Laporan Uji Restore di template-auditee. Tulis 'belum diuji' bila tidak ada uji nyata.")
doc.add_heading("1.4 Temuan utama", 2)
bullets(["[T-01, Tinggi] [judul temuan dalam satu kalimat dan akibat bisnisnya]", "[T-02, Tinggi] [ ]", "[T-03, Sedang] [ ]"])
doc.add_heading("1.5 Kepatuhan regulasi", 2)
table(["Kewajiban", "Dasar", "Status"], [
    ["Pusat data dan DRC di Indonesia", "[mis. PBI 23/6/PBI/2021 Pasal 48 atau POJK 4/POJK.05/2021 Pasal 23]", "[Patuh / Tidak patuh / Tidak berlaku]"],
    ["Uji DRP sesuai frekuensi", "[dasar]", "[ ]"],
    ["Notifikasi insiden dan kegagalan PDP tepat waktu", "[PBI 2/2024, POJK 4/POJK.05/2021, UU 27/2022 Pasal 46]", "[ ]"]], [5, 7, 4])
doc.add_heading("1.6 Tindakan prioritas", 2)
bullets(["[Tindakan 1, PIC, tenggat]", "[Tindakan 2, PIC, tenggat]", "[Tindakan 3, PIC, tenggat]"])

# ---- 2. Latar belakang
doc.add_heading("2. Latar belakang, tujuan dan ruang lingkup", 1)
doc.add_heading("2.1 Latar belakang", 2); para("[Mengapa audit ini dilakukan: rencana audit tahunan, permintaan komite, persyaratan regulator, insiden sebelumnya.]")
doc.add_heading("2.2 Tujuan", 2)
bullets(["Menilai apakah sistem manajemen kelangsungan usaha dirancang sesuai kriteria dan berjalan efektif.",
         "Menilai apakah layanan kritis dapat dipulihkan dalam RTO dan RPO yang ditetapkan, khususnya terhadap skenario siber.",
         "Menilai kepatuhan terhadap regulasi Indonesia yang berlaku bagi organisasi."])
doc.add_heading("2.3 Ruang lingkup", 2)
table(["Item", "Isi"], [["Layanan dan sistem", "[ ]"], ["Lokasi / region cloud", "[ ]"], ["Periode yang diuji", "[ ]"], ["Di luar lingkup", "[ ] dan alasannya"]], [5, 11])
doc.add_heading("2.4 Kriteria", 2)
bullets(["ISO 22301:2019 klausul 4-10 (Wajib)", "ISO/IEC 27001:2022 klausul 4-10 dan Annex A terkait (Wajib / Wajib-SoA)",
         "Regulasi yang berlaku menurut langkah M01: [UU 27/2022, PP 71/2019, PBI/POJK terkait]",
         "Pedoman praktik baik sebagai pembanding: ISO/IEC 27031:2025, NIST SP 800-34 Rev.1, NIST CSF 2.0",
         "Kebijakan dan prosedur internal: [ ]"])
doc.add_heading("2.5 Metodologi", 2)
para("Audit dijalankan dengan audit program BCP cyber ([jumlah] langkah dalam 13 area). Pengujian memakai wawancara, inspeksi dokumen, observasi, dan pengulangan kontrol oleh auditor (reperformance), termasuk menyaksikan uji restore. Sampel dipilih oleh auditor. [Sebut uji khusus, mis. restore disaksikan, latihan tabletop yang diamati.]")
doc.add_heading("2.6 Batasan", 2); para("[Dokumen yang tidak tersedia, sistem yang tidak bisa diuji, keterbatasan waktu. Tulis 'Tidak ada' bila tidak ada.]")

# ---- 3. Peringkat
doc.add_heading("3. Cara memberi peringkat temuan", 1)
para("Peringkat risiko = dampak x kemungkinan, masing-masing dinilai 1 (rendah) sampai 3 (tinggi).")
t = table(["Dampak / Kemungkinan", "1 Jarang", "2 Mungkin", "3 Sering"],
          [["3 Tinggi", "Sedang (3)", "Tinggi (6)", "Tinggi (9)"], ["2 Sedang", "Rendah (2)", "Sedang (4)", "Tinggi (6)"], ["1 Rendah", "Rendah (1)", "Rendah (2)", "Sedang (3)"]], [4, 4, 4, 4])
col = {"Tinggi": "FFC7CE", "Sedang": "FFEB9C", "Rendah": "C6EFCE"}
for row in t.rows[1:]:
    for c in row.cells[1:]:
        shade(c, col[c.text.split()[0]])
table(["Peringkat", "Batas tindak lanjut usulan"], [["Tinggi", "3 bulan"], ["Sedang", "6 bulan"], ["Rendah", "12 bulan"]], [5, 6])
note("Matriks dan batas waktu adalah praktik umum audit internal, bukan dari ISO atau IIA. Sesuaikan dengan kebijakan unit audit.")
table(["Klasifikasi", "Arti"], [
    ["Ketidaksesuaian mayor", "Persyaratan tidak dipenuhi sama sekali atau kegagalan sistemik."],
    ["Ketidaksesuaian minor", "Persyaratan dipenuhi sebagian; kegagalan terisolasi."],
    ["OFI", "Peluang perbaikan, bukan ketidaksesuaian."],
    ["Temuan regulasi", "Kewajiban hukum tidak dipenuhi; sebut pasal dan dasar berlakunya."]], [5, 11])

# ---- 4. Temuan rinci
doc.add_heading("4. Temuan rinci", 1)
para("Satu subbagian per temuan, urut dari peringkat tertinggi. Unsur temuan: kriteria, kondisi, penyebab, akibat, rekomendasi.")
doc.add_heading("T-01 (CONTOH): " + CONTOH_TEMUAN["Judul"], 2)
table(["Unsur", "Isi"], [
    ["Peringkat risiko", "Tinggi (dampak 3 x kemungkinan 2)"], ["Klasifikasi", CONTOH_TEMUAN["Peringkat"]],
    ["Langkah audit", CONTOH_TEMUAN["Langkah audit terkait"]],
    ["Kriteria", CONTOH_TEMUAN["1. Kriteria"]], ["Kondisi", CONTOH_TEMUAN["2. Kondisi"]], ["Penyebab", CONTOH_TEMUAN["3. Penyebab"]],
    ["Akibat", CONTOH_TEMUAN["4. Akibat"]], ["Rekomendasi", CONTOH_TEMUAN["5. Rekomendasi"]],
    ["Tanggapan manajemen", "[Setuju / tidak setuju, dengan alasan dan rencana tindakan]"], ["PIC dan target", "[jabatan, tanggal]"], ["Ref KK", CONTOH_TEMUAN["Ref KK"]]], [4, 12])
doc.add_heading("T-02: [judul temuan]", 2)
table(["Unsur", "Isi"], [[k, "[ ]"] for k in ["Peringkat risiko", "Klasifikasi", "Langkah audit", "Kriteria", "Kondisi", "Penyebab", "Akibat", "Rekomendasi", "Tanggapan manajemen", "PIC dan target", "Ref KK"]], [4, 12])

# ---- 5. Hal positif
doc.add_heading("5. Hal yang sudah berjalan baik", 1)
bullets(["[Praktik baik 1, mis. salinan backup immutable di akun terpisah sudah diterapkan dan diuji]", "[Praktik baik 2]"])

# ---- 6. Rencana tindak lanjut
doc.add_heading("6. Rencana tindak lanjut", 1)
table(["No", "Temuan", "Peringkat", "Tindakan", "PIC", "Target", "Status"],
      [["T-01", "CONTOH Restore melebihi RTO", "Tinggi", "Salinan cepat untuk DB ber-RTO ketat; ukur waktu di setiap uji restore", "[Kepala TI]", "[tanggal]", "Terbuka"],
       ["T-02", "[ ]", "[ ]", "[ ]", "[ ]", "[ ]", "[ ]"]], [1.3, 3.3, 2.2, 4.8, 2, 2, 1.8])
para("Auditor akan memantau tindak lanjut [setiap triwulan] dan melaporkan statusnya kepada [Komite Audit].")

# ---- 7. Ringkasan per area
doc.add_heading("7. Ringkasan hasil per area", 1)
table(["Area", "Langkah", "Sudah diuji", "Sesuai", "Temuan", "Temuan Tinggi"], [[v, "[ ]", "[ ]", "[ ]", "[ ]", "[ ]"] for v in AREAS.values()], [7, 1.8, 2, 1.8, 1.8, 2.2])
note("Salin dari sheet 'Data Laporan' baris area.")

# ---- Pengesahan
doc.add_heading("8. Pengesahan", 1)
table(["Peran", "Nama", "Tanggal", "Paraf"], [["Disusun oleh (auditor)", "[ ]", "[ ]", ""], ["Ditinjau oleh", "[ ]", "[ ]", ""], ["Disetujui oleh", "[ ]", "[ ]", ""]], [5, 5, 3, 3])

# ---- Lampiran
doc.add_heading("Lampiran", 1)
doc.add_heading("A. Daftar langkah audit dan status", 2); para("[Ekspor sheet 'Audit Program' kolom ID, Sub-area, Status, Ref KK.]")
doc.add_heading("B. Dokumen yang diperiksa", 2); para("[Ekspor sheet 'Daftar PBC' kolom ID, Dokumen, Tanggal diterima.]")
doc.add_heading("C. Regulasi yang berlaku bagi organisasi", 2); para("[Baris sheet 'Regulasi Indonesia' dengan 'Berlaku untuk klien? = Ya'.]")
doc.add_heading("D. Pihak yang diwawancarai dan rapat penutupan", 2)
table(["Nama", "Jabatan", "Tanggal"], [["[ ]", "[ ]", "[ ]"]], [6, 6, 4])
doc.add_heading("E. Glosarium", 2); para("[Salin istilah yang dipakai dari sheet 'Glosarium'.]")

doc.save(os.path.join(outdir, "template-laporan-audit-bcp-cyber.docx"))
print("laporan ok")
