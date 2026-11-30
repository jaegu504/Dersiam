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
- **Amil Q23, Ma'mul Q33**: خاشا menjadi حاشا. **Amil Q30**: خِذَاءَ menjadi حِذَاءَ. **Amil Q52**: زم menjadi ذم.
- **Amil Q34**: judul "حذف ايصل" dibaca "حذف ايصال".
- **Ma'mul (mubtada')**: "باشه كجمه سدر" dibaca "باشه گچمه سيدر" (didahulukan).
- **Ma'mul Q53**: satu baris tambahan yang tidak ada di file asli dihapus.
- **Ma'mul Q48** (tabel dhamir):
  - "صَرَا صَرُوا" diganti "نَصَرَا، نَصَرُوا";
  - baris muannats: "أَنْتِ", "لَكِ";
  - "إِيَّاهُمَا", "إِيَّايَ".

## Pemeriksaan kedua

Setelah konversi, 162 soal dibandingkan sekali lagi satu per satu dengan file asli. Pemeriksaan ini membetulkan:

- sekitar 50 terjemahan Indonesia yang meleset, misalnya:
  - "عددلنمك" diterjemahkan "dihitung", padahal artinya berbilang;
  - "ويه" (veya, atau) diterjemahkan "dan";
  - tamyiz bilangan "11 sampai 19", padahal sumbernya 11 sampai 99;
  - "كحل مسئله سنك طيشينده" diterjemahkan "dalam masalah kuhl", padahal artinya di luar masalah kuhl;
- ejaan asli hoca yang sempat diganti, dan kini dikembalikan: ويا (sempat menjadi ياخود), اولوجى, ايلك, اونجه, dan كيمه.

## Mohon dicek hoca (belum pasti)

**Amil**
- Q15: "وزنلشتغى ايجون" dibaca "karena sama wazannya (harakat dan sukun)".
- Q21: huruf jar "كيمه" dibiarkan seperti aslinya. Mungkin maksudnya كَيْ atau كَيْمَهْ.
- Q34: "ايكى اولكيلريك غيرسكده" dibaca "selain dua tempat pertama".
- Q67 (syarat masdar): "حاله ياقين اولمايه جق" diterjemahkan apa adanya. Maksud syarat ini belum jelas.
- Q75: "تام قابالى اولور" diterjemahkan "menjadi tam (sempurna, sehingga tidak dapat di-idhafah-kan lagi)".
- Salah ketik matan yang dibiarkan: "يَذْكُرَ" (Q47), "مُبْتَدَاءِ" (Q55), "وَسْطٍ" (Q30).

**Ma'mul**
- Q38: "شرط فاسز" dibaca "فاءسز" (tanpa fa'), sehingga terjemahannya "jawab mudhari' tanpa fa'". Mungkin maksud hoca جزا, bukan شرط.
- Isim maushul jamak muannats "اَلَّتِينَ" ditulis "اللَّاتِي".
- Q51: "ماء استفحاميدن" dibaca "ما استفهامدن".

**I'rab**
- "حركه مخصه / حروف مخصه" dipahami sebagai محضة (murni). Ejaan hoca tetap dipakai.
- Nomor 8 tidak ada di file asli, sementara nomor 9 muncul dua kali. Keduanya tetap dimuat sebagai soal terpisah.

Harakat ayat dan matan disalin dari file Word apa adanya. Yang diubah hanya salah ketik yang jelas, misalnya يَضْرْبُ menjadi يَضْرِبُ dan لَكَارِهوُنَ menjadi لَكَارِهُونَ.
