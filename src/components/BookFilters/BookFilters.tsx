import { books } from '../../data/books';
import styles from './BookFilters.module.css';

export interface FilterState {
  author: string;
  year: string;
  language: string;
}

interface BookFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const authors   = Array.from(new Set(books.map((b) => b.author))).sort();
const years     = Array.from(new Set(books.map((b) => b.year))).sort((a, b) => a - b);
const languages = Array.from(new Set(books.map((b) => b.language))).sort();

export default function BookFilters({ filters, onChange }: BookFiltersProps) {
  function handle(field: keyof FilterState, value: string) {
    onChange({ ...filters, [field]: value });
  }

  function reset() {
    onChange({ author: '', year: '', language: '' });
  }

  const isActive = filters.author !== '' || filters.year !== '' || filters.language !== '';

  return (
    <div className={styles.bar}>
      <select
        className={styles.select}
        value={filters.author}
        onChange={(e) => handle('author', e.target.value)}
        aria-label="Filter by author"
      >
        <option value="">All authors</option>
        {authors.map((a) => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>

      <select
        className={styles.select}
        value={filters.year}
        onChange={(e) => handle('year', e.target.value)}
        aria-label="Filter by year"
      >
        <option value="">All years</option>
        {years.map((y) => (
          <option key={y} value={y}>{y}</option>
        ))}
      </select>

      <select
        className={styles.select}
        value={filters.language}
        onChange={(e) => handle('language', e.target.value)}
        aria-label="Filter by language"
      >
        <option value="">All languages</option>
        {languages.map((l) => (
          <option key={l} value={l}>{l}</option>
        ))}
      </select>

      {isActive && (
        <button className={styles.resetBtn} onClick={reset}>
          Clear filters
        </button>
      )}
    </div>
  );
}
