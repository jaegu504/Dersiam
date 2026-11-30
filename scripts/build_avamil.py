"""Builds src/data/avamil.js (short source) and src/data/avamilMufassal.js (detailed source)
from the reviewed JSON item files written during extraction.

Usage: python3 scripts/build_avamil.py <dir with kitabi.json, lengkap1..4.json>
"""
import json
import re
import sys
from pathlib import Path

CHAPTERS = {
    'mukaddime': ('مقدمه', 'Mukadimah'),
    'amil-semai': ('عامل لفظى سماعى', "Amil Lafzhi Sima'i"),
    'amil-kiyasi': ('عامل لفظى قياسى', "Amil Lafzhi Qiyasi"),
    'amil-manevi': ('عامل معنوى', "Amil Ma'nawi"),
    'mamul': ('معمول', "Ma'mul"),
    'irab': ('اعراب', "I'rab"),
}
ORDER = list(CHAPTERS)
FIELDS = ['question_tr', 'answer_tr', 'question_id', 'answer_id', 'clozeKeyWord_tr', 'clozeKeyWord_id']
ARABIC_DIGITS = str.maketrans('٠١٢٣٤٥٦٧٨٩', '0123456789')


def latin_digits_outside_arabic(html):
    """Indonesian text uses Latin digits, except inside Arabic spans."""
    parts = re.split(r'(<span class="arabic-inline[^"]*">.*?</span>)', html)
    return ''.join(p if p.startswith('<span class="arabic-inline') else p.translate(ARABIC_DIGITS) for p in parts)


def load(paths):
    items = []
    for p in paths:
        items += json.loads(Path(p).read_text())
    return items


def build(items, prefix, source, export_name, title, book_key='avamil'):
    out = []
    for item in items:
        missing = [f for f in FIELDS if not str(item.get(f, '')).strip()]
        assert not missing, f'missing {missing} in {item.get("question_tr")}'
        assert item['chapterId'] in CHAPTERS, item['chapterId']
        item['answer_id'] = latin_digits_outside_arabic(item['answer_id'])
        item['question_id'] = latin_digits_outside_arabic(item['question_id'])
        assert item['clozeKeyWord_tr'] in item['answer_tr'], item['clozeKeyWord_tr']
        assert item['clozeKeyWord_id'] in item['answer_id'], item['clozeKeyWord_id']
    # Keep source order inside each chapter, chapters in book order.
    items = sorted(items, key=lambda i: ORDER.index(i['chapterId']))
    for n, item in enumerate(items, 1):
        name_tr, name_id = CHAPTERS[item['chapterId']]
        out.append({
            'id': f'{prefix}-{n:03d}',
            'bookKey': book_key,
            'source': source,
            'chapterId': item['chapterId'],
            'chapterNameTr': name_tr,
            'chapterNameId': name_id,
            'originalNumber': n,
            **{f: item[f] for f in FIELDS},
            'keywords': item.get('keywords', []),
        })
    body = json.dumps(out, ensure_ascii=False, indent=2)
    return f'/**\n * {title}\n * {len(out)} Q&A items.\n * Zero emojis - 100% Bilingual\n */\n\nexport const {export_name} = {body};\n'


def main():
    src = Path(sys.argv[1])
    root = Path(__file__).resolve().parent.parent / 'src' / 'data'
    short = load([src / 'kitabi.json'])
    detailed = load([src / f'lengkap{i}.json' for i in range(1, 5)])
    (root / 'avamil.js').write_text(build(short, 'avamil', 'muhtasar', 'avamilData', "Kitabu'l-Avamil (Birgivi) - short question set from the Avamil Kitabi Q&A."))
    (root / 'avamilMufassal.js').write_text(build(detailed, 'avamilM', 'mufassal', 'avamilMufassalData', "Kitabu'l-Avamil (Birgivi) - detailed question set from the Avamil slide deck."))
    print(len(short), len(detailed))


if __name__ == '__main__':
    main()
