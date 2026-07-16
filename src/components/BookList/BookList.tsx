import { useState } from 'react';
import { books } from '../../data/books';
import type { Book } from '../../data/books';
import BookCard from '../BookCard/BookCard';
import BookFilters from '../BookFilters/BookFilters';
import type { FilterState } from '../BookFilters/BookFilters';
import styles from './BookList.module.css';

interface BookListProps {
  onAddToCart: (book: Book) => void;
}

const EMPTY_FILTERS: FilterState = { author: '', year: '', language: '' };

export default function BookList({ onAddToCart }: BookListProps) {
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);

  const filtered = books.filter((book) => {
    if (filters.author   && book.author            !== filters.author)           return false;
    if (filters.year     && String(book.year)      !== filters.year)             return false;
    if (filters.language && book.language          !== filters.language)         return false;
    return true;
  });

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Books</h2>
      <BookFilters filters={filters} onChange={setFilters} />
      {filtered.length === 0 ? (
        <p className={styles.empty}>No books match the selected filters.</p>
      ) : (
        <div className={styles.list}>
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </section>
  );
}
