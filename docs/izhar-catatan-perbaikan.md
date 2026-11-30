# İzhâr: catatan perapian dari file Word hoca

Sumber: tiga file Word dari hoca, yaitu 1. İZHAR - ÂMİL BAHSİ, 2. İZHAR - MA'MÛL BAHSİ dan 3. İZHAR - İ'RAB BAHSİ.
Hasilnya 162 soal di situs (`src/data/izhar.js`, dibangun oleh `scripts/build_izhar.py`):

| Bab | Soal |
|-----|------|
| Mukadimah | 12 |
| Amil sima'i | 35 |
| Amil qiyasi | 31 |
| Amil ma'nawi | 1 |
| Ma'mul | 57 |
| I'rab | 26 |

Teks Utsmani hoca tetap dipakai. Yang diubah hanya:

- nomor yang dobel atau bolong;
- salah ketik yang jelas dari konteksnya;
- spasi;
- jawaban panjang dalam satu baris, yang dipecah menjadi poin-poin;
- 41 pembagian (taksim), yang diberi diagram pohon.

Terjemahan Indonesia ditambahkan untuk semua soal.

## Salah salin yang dibetulkan (isi berubah)

- **Ma'mul Q45**: jawaban berbunyi "صفت، موصوفونه بش يرده مطابقت ايدر" (tersalin dari Q44), padahal yang ditanyakan متعلق. Sekarang: "صفت، متعلقنه بش يرده".
- **I'rab Q5**: jawaban حروف مخصه dimulai dengan "حركه مخصه" (tersalin dari Q4). Sekarang: "حروف مخصه".
- **Amil Q48, Q68**: "اسم مضاعف" diganti "اسم مضاف".
- **Amil Q54**: nomor daftar 2 dan 3 tertukar. Urutannya sekarang: 2 افعال قلوب, 3 ملحق.
- **Amil Q63**: definisi Arab "مَا لاَيَدُلُّ ... الْقُرْبِ" bertentangan dengan terjemahan Turkinya (دلالت ايدن). Sekarang: "مَا يَدُلُّ".
- **Ma'mul Q48** (tabel dhamir):
  - "صَرَا صَرُوا" diganti "نَصَرَا، نَصَرُوا";
  - baris muannats: "أَنْتِ", "لَكِ";
  - "إِيَّاهُمَا", "إِيَّايَ".

## Mohon dicek hoca (belum pasti)

**Amil**
- Q15: "وزنلشتغى ايجون" dibiarkan seperti aslinya.
- Q21: "كيمه: (تعليل)" dibaca "كى: (تعليل)".
- Q21: "تحصص" diganti "تخصيص".
- Q25: "(اكل)" setelah زيد فى الدار dibiarkan tanpa penjelasan.
- Q28: "نه ره لردن" dibaca "نه يرلردن".
- Q40: "عددلنيجينك" dibiarkan seperti aslinya.
- Q47: "قائدء كليه" dibaca "قاعده كليه", dan "خدودسز" dibaca "حدودسز".
- Q76: "بين" diterjemahkan 1000.
- Q77: istilah "isim nisbat" dan "isim musta'ar" adalah padanan Indonesia dari penerjemah.

**Ma'mul**
- Q8: "اولوجى" dibaca "اولان".
- Q21: "كجمه" dibaca "كلمه".
- Q33: "خاشا" dibiarkan (mungkin maksudnya حاشا).
- Q38: "شرط فاسز" dibiarkan, kata yang dimaksud belum diketahui.
- Q51: "ماء استفحاميدن" dibaca "ما استفهامدن".
- Q54: contoh "جائنى" ditulis "جَاءَنِي".

**I'rab**
- Q5: "اسماء سته معتله" (mungkin salah ketik).
- Q11 butir 7: "حرف و سَسْ معناسنى" dibiarkan seperti aslinya.
- Q25: "ويه الفِ نُدْبَه" dibiarkan seperti aslinya.
- Nomor 8 tidak ada di file asli, sementara nomor 9 muncul dua kali. Keduanya tetap dimuat sebagai soal terpisah.

Harakat ayat dan matan disalin dari file Word apa adanya. Yang diubah hanya salah ketik yang jelas, misalnya يَضْرْبُ menjadi يَضْرِبُ dan لَكَارِهوُنَ menjadi لَكَارِهُونَ.
