import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ap_regulasi import *

def cell(x):
    return str(x).replace("|", "/").replace("\n", " ")

L = ["# Pemetaan Regulasi Indonesia untuk Audit BCP Cyber", "",
     "Pelengkap `audit-program-bcp-cyber.xlsx` (area M, sheet Regulasi Indonesia dan Matriks Notifikasi). Generik dan fiktif, tanpa data klien. Dibuat dari `src/ap_regulasi.py` dengan `python3 src/build_md_regulasi.py regulasi-indonesia.md`.", "",
     "## Cara pakai", "",
     "1. Tentukan jenis aplikasi klien di tabel penentuan sektor (langkah M01).",
     "2. Pakai baris register yang sesuai sebagai kriteria; baris lain diberi status Tidak berlaku.",
     "3. Uji batas waktu lapor dengan matriks notifikasi (langkah M05).",
     "4. Baca kolom status cek: pasal dibaca dari salinan resmi lewat ekstraksi teks dan diparafrasekan. Cocokkan kata per kata sebelum dikutip di laporan.", "",
     "## Temuan penting dari pemetaan", "",
     "- **PP 71/2019 Pasal 20 ayat (1)** mewajibkan rencana keberlangsungan kegiatan untuk PSE Lingkup Publik. Untuk aplikasi swasta, kewajiban BCP datang dari regulasi sektor (BI, OJK), standar yang diadopsi, atau kontrak. Jangan menulis temuan 'melanggar Pasal 20' untuk PSE privat.",
     "- **Batas waktu lapor berbeda jauh**: BI 1 jam (notifikasi awal) dan 3 hari kalender (laporan), OJK 5 hari kerja, UU PDP 3x24 jam, PP 71/2019 'kesempatan pertama'. Satu insiden bisa memicu beberapa sekaligus.",
     "- **Lokasi DRC**: PJP dan LPBBTI wajib menempatkan pusat data dan pusat pemulihan bencana di Indonesia, kecuali disetujui regulator. Region cloud cadangan di luar negeri perlu dicek.",
     "- **Frekuensi uji DRP**: PJP sistemik paling sedikit 1 kali setahun (PBI 23/6/PBI/2021 Pasal 71). OJK menyerahkan frekuensi ke kebijakan tertulis penyelenggara (POJK 4/POJK.05/2021 Pasal 16 ayat (5)), jadi kebijakan itu yang diuji.",
     "- **PP 33/2026** (pelaksanaan UU PDP) berlaku 16 Januari 2027, menurut ringkasan sekunder. Siapkan pencatatan internal kegagalan PDP dan bukti waktu (log, forensik).", "",
     "## Penentuan sektor", "",
     "| Jenis aplikasi | Cirinya | Regulator dan regulasi utama | Baris |", "|---|---|---|---|"]
L += [f"| {cell(a)} | {cell(b)} | {cell(c)} | {cell(d)} |" for a, b, c, d in SEKTOR]
L += ["", "## Register regulasi", ""]
grp = {"R01": "### PSE umum (PP 71/2019)", "R07": "### BSSN", "R08": "### Pelindungan data pribadi", "R14": "### E-commerce",
       "R15": "### Pembayaran (Bank Indonesia)", "R21": "### Pinjaman daring (OJK)"}
for rid, bila, reg, pasal, kew, kait, lang, st in REGULASI:
    if rid in grp:
        L += [grp[rid], ""]
    L += [f"**{rid}. {reg}** ({pasal})", "",
          f"- Berlaku bila: {bila}",
          f"- Kewajiban: {kew}",
          f"- Kaitan BCP/siber: {kait}",
          f"- Langkah audit: {lang}",
          f"- Status cek: {st}", ""]
L += ["## Matriks notifikasi", "", "| Pemicu | Penerima | Batas waktu | Dasar | Berlaku untuk |", "|---|---|---|---|---|"]
L += ["| " + " | ".join(cell(x) for x in row) + " |" for row in NOTIFIKASI]
L += ["", "## Langkah uji area M", "", "| ID | Sub-area | Kriteria |", "|---|---|---|"]
L += [f"| {s[0]} | {cell(s[1])} | {cell(s[4])} |" for s in STEPS_M]
L += ["", "Prosedur lengkap, bukti PBC (P37-P42) dan sampel ada di Excel dan PDF.", "", "## Sumber", ""]
L += [f"- [{a}]({b}): {c}" for a, b, c in SUMBER_REG]
L += ["", "## Batasan", ""] + [f"- {b}" for b in BATASAN_REG] + [""]
open(sys.argv[1], "w", encoding="utf-8").write("\n".join(L))
print("md ok")
