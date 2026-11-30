/**
 * Books Registry and Consolidated Datasets
 * 5 Classical Madrasah Textbooks (+ Kitab Al-Maqshud):
 * 1. quduri - Mukhtasar al-Quduri (Fikih)
 * 2. talhis - Talkhis al-Miftah (Balaghah)
 * 3. kafiye - Al-Kafiyah (Nahwu)
 * 4. menar  - Manar al-Anwar (Ushul Fiqh)
 * 5. akaid  - Matn al-'Aqa'id (Akidah & Kalam)
 * 6. maksud - Kitab al-Maqsud (Sarf & I'lal)
 * 7. fathul - Fathul Mu'in (Fikih Syafi'i)
 * 8. avamil - Kitab al-'Awamil (Nahwu)
 * 9. izhar  - Izhar al-Asrar (Nahwu)
 *
 * Zero emojis - 100% Bilingual
 */

import { fathulMeta } from './fathul/meta.js';

export const booksMetadata = {
  quduri: {
    id: "quduri",
    titleTr: "Muhtasarü'l-Kudûrî",
    titleId: "Mukhtashar al-Quduri",
    titleAr: "مختصر القدوري",
    categoryTr: "Fıkıh",
    categoryId: "Fikih",
    descTr: "Hanefî mezhebinin temel metinlerinden meşhur fıkıh muhtasarı.",
    descId: "Ringkasan fikih madzhab Hanafi yang sangat populer dan otoritatif.",
    totalChapters: 9,
    totalQuestions: 268, // checked against the data in tests/data.test.js
    authorTr: "Ebû'l-Hasan el-Kudûrî",
    authorId: "Abul Hasan al-Quduri",
    themeColor: "#059669"
  },
  talhis: {
    id: "talhis",
    titleTr: "Telhîsu'l-Miftâh",
    titleId: "Talkhis al-Miftah",
    titleAr: "تلخيص المفتاح",
    categoryTr: "Belâgat",
    categoryId: "Balaghah",
    descTr: "Meânî, beyân ve bedî' ilimlerini cem eden belâgat şaheseri.",
    descId: "Karya agung balaghah yang merangkum ilmu ma'ani, bayan, dan badi'.",
    totalChapters: 10,
    totalQuestions: 144, // checked against the data in tests/data.test.js
    authorTr: "Hatîb el-Kazvînî",
    authorId: "Khatib al-Qazwini",
    themeColor: "#4F46E5"
  },
  kafiye: {
    id: "kafiye",
    titleTr: "el-Kâfiye",
    titleId: "Al-Kafiyah",
    titleAr: "الكافية",
    categoryTr: "Nahiv",
    categoryId: "Nahwu",
    descTr: "İbnü'l-Hâcib'in Arapça gramer ve nahiv kaidelerini toplayan eseri.",
    descId: "Karya Ibnu al-Hajib tentang kaidah tata bahasa nahwu bahasa Arab.",
    totalChapters: 8,
    totalQuestions: 200, // checked against the data in tests/data.test.js
    authorTr: "İbnü'l-Hâcib",
    authorId: "Ibnu al-Hajib",
    themeColor: "#D97706"
  },
  menar: {
    id: "menar",
    titleTr: "Menâru'l-Envâr",
    titleId: "Manar al-Anwar",
    titleAr: "منار الأنوار",
    categoryTr: "Fıkıh Usûlü",
    categoryId: "Ushul Fiqh",
    descTr: "İmam Nesefî'nin Hanefî fıkıh usûlüne dair muteber metni.",
    descId: "Karya Imam an-Nasafi tentang pokok-pokok ushul fiqh madzhab Hanafi.",
    totalChapters: 10,
    totalQuestions: 60, // checked against the data in tests/data.test.js
    authorTr: "Hâfızüddîn en-Nesefî",
    authorId: "Hafizhud Din an-Nasafi",
    themeColor: "#0284C7"
  },
  akaid: {
    id: "akaid",
    titleTr: "Metn-i Akāid",
    titleId: "Matn al-'Aqa'id",
    titleAr: "متن العقائد",
    categoryTr: "Akāid & Kelâm",
    categoryId: "Akidah & Kalam",
    descTr: "Necmeddîn en-Nesefî'nin Ehl-i Sünnet akîdesini özetleyen temel metni.",
    descId: "Matan akidah Ahlus Sunnah wal Jama'ah ringkas karya Najmuddin an-Nasafi.",
    totalChapters: 5,
    totalQuestions: 56, // checked against the data in tests/data.test.js
    authorTr: "Necmeddîn Ömer en-Nesefî",
    authorId: "Najmuddin Umar an-Nasafi",
    themeColor: "#7C3AED"
  },
  maksud: {
    id: "maksud",
    titleTr: "Kitâbü'l-Maksûd",
    titleId: "Kitab Al-Maqshud",
    titleAr: "كتاب المقصود",
    categoryTr: "Sarf",
    categoryId: "Sharaf",
    descTr: "Arapça sarf ve morfoloji ilmini, fiil bablarını ve i'lâl kaidelerini öğreten temel metin.",
    descId: "Kitab induk ilmu sharaf dan morfologi bahasa Arab, bab bina', serta kaidah i'lal yang otoritatif.",
    totalChapters: 4,
    totalQuestions: 58, // checked against the data in tests/data.test.js
    authorTr: "İmâm-ı Âzam Ebû Hanîfe",
    authorId: "Al-Imam Al-A'zham Abu Hanifah",
    themeColor: "#0D9488"
  },
  fathul: {
    id: "fathul",
    titleTr: "Fethu'l-Muîn",
    titleId: "Fathul Mu'in",
    titleAr: "فتح المعين",
    categoryTr: "Şâfiî Fıkhı",
    categoryId: "Fikih Syafi'i",
    descTr: "Zeynüddîn el-Melîbârî'nin Şâfiî fıkhına dair Kurretü'l-Ayn şerhi.",
    descId: "Syarah Qurratul 'Ain karya Zainuddin al-Malibari, rujukan fikih madzhab Syafi'i.",
    totalChapters: fathulMeta.totalChapters,
    totalQuestions: fathulMeta.totalQuestions,
    authorTr: "Zeynüddîn el-Melîbârî",
    authorId: "Zainuddin al-Malibari",
    themeColor: "#2F7A40"
  },
  avamil: {
    id: "avamil",
    titleTr: "Kitâbü'l-Avâmil",
    titleId: "Kitab Al-'Awamil",
    titleAr: "كتاب العوامل",
    categoryTr: "Nahiv",
    categoryId: "Nahwu",
    descTr: "İmâm Birgivî'nin altmış âmili; âmil, ma'mûl ve i'râb bablarıyla nahvin temel metni.",
    descId: "Enam puluh amil karya Imam Birgivi: kitab dasar nahwu tentang amil, ma'mul, dan i'rab.",
    totalChapters: 6,
    totalQuestions: 75, // checked against the data in tests/data.test.js
    authorTr: "İmâm Birgivî",
    authorId: "Imam Birgivi",
    themeColor: "#BE185D"
  },
  izhar: {
    id: "izhar",
    titleTr: "İzhâru'l-Esrâr",
    titleId: "Izhar al-Asrar",
    titleAr: "إظهار الأسرار",
    categoryTr: "Nahiv",
    categoryId: "Nahwu",
    descTr: "İmâm Birgivî'nin Avâmil'den sonra okunan nahiv kitabı: âmil, ma'mûl ve i'râb bahisleri.",
    descId: "Kitab nahwu Imam Birgivi yang dibaca setelah Al-'Awamil: bahasan amil, ma'mul, dan i'rab.",
    totalChapters: 6,
    totalQuestions: 162, // checked against the data in tests/data.test.js
    authorTr: "İmâm Birgivî",
    authorId: "Imam Birgivi",
    themeColor: "#A16207"
  }
};

/**
 * Alternative question sets per book. The first entry is the default and
 * matches booksData[bookKey]. Books without an entry have a single source.
 */
export const bookSources = {
  quduri: [
    { id: 'muhtasar', titleTr: 'Kısa', titleId: 'Ringkas', data: [] },
    { id: 'mufassal', titleTr: 'Geniş Açıklamalı', titleId: 'Lengkap', data: [] }
  ],
  avamil: [
    { id: 'muhtasar', titleTr: 'Kısa', titleId: 'Ringkas', data: [] },
    { id: 'mufassal', titleTr: 'Geniş Açıklamalı', titleId: 'Lengkap', data: [] }
  ]
};

/**
 * Returns the questions of a book for the chosen source, falling back to the default set.
 * @param {string} bookKey
 * @param {string} [sourceId]
 * @returns {object[]}
 */
export function getBookQuestions(bookKey, sourceId) {
  const source = bookSources[bookKey]?.find((s) => s.id === sourceId);
  return source ? source.data : (booksData[bookKey] || []);
}

/** Filled per book by loadBook(); fathul is added by fathul/load.js. */
export const booksData = {};

// Question sets stay out of the first bundle; each book is fetched when it is first opened.
// Order matches bookSources (default set first).
const loaders = {
  quduri: () => Promise.all([import('./quduri.js'), import('./quduriMufassal.js')]).then(([a, b]) => [a.quduriData, b.quduriMufassalData]),
  talhis: () => import('./talhis.js').then((m) => [m.talhisData]),
  kafiye: () => import('./kafiye.js').then((m) => [m.kafiyeData]),
  menar: () => import('./menar.js').then((m) => [m.menarData]),
  akaid: () => import('./akaid.js').then((m) => [m.akaidData]),
  maksud: () => import('./maksud.js').then((m) => [m.maksudData]),
  avamil: () => Promise.all([import('./avamil.js'), import('./avamilMufassal.js')]).then(([a, b]) => [a.avamilData, b.avamilMufassalData]),
  izhar: () => import('./izhar.js').then((m) => [m.izharData])
};
const pending = {};

/** @returns {boolean} true once the book's questions are in booksData (books without a loader count as loaded) */
export function isBookLoaded(bookKey) {
  return !loaders[bookKey] || bookKey in booksData;
}

/** Fetches one book's question sets once; a failed fetch can be retried. */
export function loadBook(bookKey) {
  if (isBookLoaded(bookKey)) return Promise.resolve();
  pending[bookKey] ??= loaders[bookKey]()
    .then((sets) => {
      booksData[bookKey] = sets[0];
      bookSources[bookKey]?.forEach((source, i) => { source.data = sets[i]; });
    })
    .catch((err) => {
      delete pending[bookKey];
      throw err;
    });
  return pending[bookKey];
}

/** @returns {boolean} */
export function areAllBooksLoaded() {
  return Object.keys(loaders).every(isBookLoaded);
}

/** Needed by search across all books. */
export function loadAllBooks() {
  return Promise.all(Object.keys(loaders).map(loadBook));
}
