"""Builds src/data/izhar.js from the reviewed JSON item files (amilA, amilB, mamul, irab).
Same chapters, validation and layout as the Avamil build.

Usage: python3 scripts/build_izhar.py <dir with amilA.json, amilB.json, mamul.json, irab.json>
"""
import sys
from pathlib import Path

from build_avamil import build, load


def main():
    src = Path(sys.argv[1])
    root = Path(__file__).resolve().parent.parent / 'src' / 'data'
    items = load([src / f'{n}.json' for n in ('amilA', 'amilB', 'mamul', 'irab')])
    (root / 'izhar.js').write_text(build(items, 'izhar', 'muhtasar', 'izharData', "Izharu'l-Esrar (Birgivi) - Q&A set from the teacher's Amil, Ma'mul and I'rab notes.", book_key='izhar'))
    print(len(items))


if __name__ == '__main__':
    main()
