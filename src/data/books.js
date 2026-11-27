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
 *
 * Zero emojis - 100% Bilingual
 */

import { quduriData } from './quduri.js';
import { talhisData } from './talhis.js';
import { kafiyeData } from './kafiye.js';
import { menarData } from './menar.js';
import { akaidData } from './akaid.js';
import { maksudData } from './maksud.js';
import { quduriMufassalData } from './quduriMufassal.js';
import { avamilData } from './avamil.js';
import { avamilMufassalData } from './avamilMufassal.js';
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
    totalQuestions: quduriData.length,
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
    totalQuestions: talhisData.length,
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
    totalQuestions: kafiyeData.length,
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
    totalQuestions: menarData.length,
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
    totalQuestions: akaidData.length,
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
    totalQuestions: maksudData.length,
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
    totalQuestions: avamilData.length,
    authorTr: "İmâm Birgivî",
    authorId: "Imam Birgivi",
    themeColor: "#BE185D"
  }
};

/**
 * Alternative question sets per book. The first entry is the default and
 * matches booksData[bookKey]. Books without an entry have a single source.
 */
export const bookSources = {
  quduri: [
    { id: 'muhtasar', titleTr: 'Kısa', titleId: 'Ringkas', data: quduriData },
    { id: 'mufassal', titleTr: 'Geniş Açıklamalı', titleId: 'Lengkap', data: quduriMufassalData }
  ],
  avamil: [
    { id: 'muhtasar', titleTr: 'Kısa', titleId: 'Ringkas', data: avamilData },
    { id: 'mufassal', titleTr: 'Geniş Açıklamalı', titleId: 'Lengkap', data: avamilMufassalData }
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

export const booksData = {
  quduri: quduriData,
  talhis: talhisData,
  kafiye: kafiyeData,
  menar: menarData,
  akaid: akaidData,
  maksud: maksudData,
  avamil: avamilData
};
