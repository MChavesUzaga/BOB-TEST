import { books } from '../../data/books';
import type { Book } from '../../data/books';
import BookCard from '../BookCard/BookCard';
import styles from './BookList.module.css';

interface BookListProps {
  onAddToCart: (book: Book) => void;
}

export default function BookList({ onAddToCart }: BookListProps) {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Books</h2>
      <div className={styles.list}>
        {books.map((book) => (
          <BookCard key={book.id} book={book} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
}
