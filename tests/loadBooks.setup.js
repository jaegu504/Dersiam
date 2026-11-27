// Book question sets load lazily in the app; tests read them synchronously, so load them all first.
import { loadAllBooks } from '../src/data/books.js';

await loadAllBooks();
