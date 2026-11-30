import { describe, it, expect } from 'vitest';
import { dictionary } from '../src/data/dictionary.js';
import { booksMetadata, booksData, bookSources, getBookQuestions, isBookLoaded, loadBook } from '../src/data/books.js';

describe('Data Schema and Bilingual Dictionary', () => {
  it('contains matching translation keys for TR and ID with no missing values', () => {
    const trKeys = Object.keys(dictionary.tr).sort();
    const idKeys = Object.keys(dictionary.id).sort();
    expect(trKeys).toEqual(idKeys);
    trKeys.forEach(key => {
      expect(dictionary.tr[key]).toBeTruthy();
      expect(dictionary.id[key]).toBeTruthy();
    });
  });

  it('contains valid data items for all 6 books with required bilingual fields', () => {
    const bookKeys = ['quduri', 'talhis', 'kafiye', 'menar', 'akaid', 'maksud', 'avamil', 'izhar'];
    expect(Object.keys(booksData).sort()).toEqual(bookKeys.sort());

    bookKeys.forEach(k => {
      const items = booksData[k];
      expect(items.length).toBeGreaterThan(0);
      items.forEach(item => {
        expect(item.id).toBeTruthy();
        expect(item.bookKey).toBe(k);
        expect(item.question_tr).toBeTruthy();
        expect(item.answer_tr).toBeTruthy();
        expect(item.question_id).toBeTruthy();
        expect(item.answer_id).toBeTruthy();
        expect(item.chapterNameTr).toBeTruthy();
        expect(item.chapterNameId).toBeTruthy();
      });
    });
  });

  it('contains valid booksMetadata for all 6 books', () => {
    const bookKeys = ['quduri', 'talhis', 'kafiye', 'menar', 'akaid', 'maksud', 'avamil', 'izhar'];
    bookKeys.forEach(k => {
      const meta = booksMetadata[k];
      expect(meta).toBeDefined();
      expect(meta.id).toBe(k);
      expect(meta.titleTr).toBeTruthy();
      expect(meta.titleId).toBeTruthy();
      expect(meta.titleAr).toBeTruthy();
      expect(meta.categoryTr).toBeTruthy();
      expect(meta.categoryId).toBeTruthy();
      expect(meta.descTr).toBeTruthy();
      expect(meta.descId).toBeTruthy();
      expect(meta.totalChapters).toBeGreaterThan(0);
    });
  });

  it('has zero emojis across dictionary and all datasets', () => {
    const emojiRegex = /[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}]/u;
    
    // Check dictionary
    Object.values(dictionary.tr).forEach(val => {
      expect(emojiRegex.test(val)).toBe(false);
    });
    Object.values(dictionary.id).forEach(val => {
      expect(emojiRegex.test(val)).toBe(false);
    });

    // Check all book items
    Object.values(booksData).forEach(items => {
      items.forEach(item => {
        expect(emojiRegex.test(item.question_tr)).toBe(false);
        expect(emojiRegex.test(item.answer_tr)).toBe(false);
        expect(emojiRegex.test(item.question_id)).toBe(false);
        expect(emojiRegex.test(item.answer_id)).toBe(false);
      });
    });
  });

  it('ensures each question has cloze keywords that are substrings of answers', () => {
    Object.values(booksData).forEach(items => {
      items.forEach(item => {
        expect(item.clozeKeyWord_tr).toBeTruthy();
        expect(item.clozeKeyWord_id).toBeTruthy();
        expect(item.answer_tr).toContain(item.clozeKeyWord_tr);
        expect(item.answer_id).toContain(item.clozeKeyWord_id);
      });
    });
  });

  it('keeps every alternative source complete, unique and emoji-free', () => {
    const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
    Object.entries(bookSources).forEach(([bookKey, sources]) => {
      expect(sources[0].data).toBe(booksData[bookKey]);
      sources.slice(1).forEach(({ id, data }) => {
        expect(data.length).toBeGreaterThan(0);
        expect(getBookQuestions(bookKey, id)).toBe(data);
        expect(new Set(data.map((q) => q.id)).size).toBe(data.length);
        data.forEach((item) => {
          expect(item.bookKey).toBe(bookKey);
          expect(item.source).toBe(id);
          ['question_tr', 'answer_tr', 'question_id', 'answer_id', 'chapterId'].forEach((f) => expect(item[f]).toBeTruthy());
          expect(item.answer_tr.replace(/<[^>]+>/g, ' ')).toContain(item.clozeKeyWord_tr);
          expect(item.answer_id.replace(/<[^>]+>/g, ' ')).toContain(item.clozeKeyWord_id);
          expect(emojiRegex.test(item.answer_tr + item.answer_id)).toBe(false);
        });
      });
    });
  });
});

describe('Lazy book loading', () => {
  it('keeps the home card counts equal to the loaded question sets', () => {
    for (const key of Object.keys(booksData).filter((k) => k !== 'fathul')) {
      expect(booksMetadata[key].totalQuestions, key).toBe(booksData[key].length);
    }
  });

  it('fills booksData and every source once a book is loaded', async () => {
    await loadBook('avamil');
    expect(isBookLoaded('avamil')).toBe(true);
    expect(bookSources.avamil[0].data).toBe(booksData.avamil);
    expect(bookSources.avamil[1].data.length).toBeGreaterThan(0);
    expect(isBookLoaded('fathul')).toBe(true); // fathul has its own loader
  });
});

describe('Avamil data', () => {
  const chapters = ['mukaddime', 'amil-semai', 'amil-kiyasi', 'amil-manevi', 'mamul', 'irab'];

  it('has a short and a detailed source with valid items in known chapters', () => {
    expect(bookSources.avamil.map((s) => s.id)).toEqual(['muhtasar', 'mufassal']);
    bookSources.avamil.forEach(({ data }) => {
      expect(data.length).toBeGreaterThan(50);
      expect(new Set(data.map((q) => q.id)).size).toBe(data.length);
      data.forEach((q) => {
        expect(q.bookKey).toBe('avamil');
        expect(chapters).toContain(q.chapterId);
        expect(q.answer_tr).toContain(q.clozeKeyWord_tr);
        expect(q.answer_id).toContain(q.clozeKeyWord_id);
        expect(q.answer_tr.split('<div').length).toBe(q.answer_tr.split('</div>').length);
        expect(q.answer_id.split('<div').length).toBe(q.answer_id.split('</div>').length);
      });
    });
    expect(getBookQuestions('avamil', 'mufassal')).toBe(bookSources.avamil[1].data);
  });

  it('covers every chapter in the short source', () => {
    const used = new Set(bookSources.avamil[0].data.map((q) => q.chapterId));
    chapters.forEach((c) => expect(used.has(c)).toBe(true));
  });
});
