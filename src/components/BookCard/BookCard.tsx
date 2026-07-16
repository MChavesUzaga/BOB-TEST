import type { Book } from '../../data/books';
import styles from './BookCard.module.css';

interface BookCardProps {
  book: Book;
  onAddToCart: (book: Book) => void;
}

export default function BookCard({ book, onAddToCart }: BookCardProps) {
  return (
    <article className={styles.card}>
      <div
        className={styles.cover}
        style={{ backgroundColor: book.coverColor }}
        aria-hidden="true"
      />
      <div className={styles.info}>
        <h2 className={styles.name}>{book.name}</h2>
        <p className={styles.author}>{book.author}</p>
        <p className={styles.meta}>{book.language} · {book.year}</p>
        <p className={styles.price}>${book.price.toFixed(2)}</p>
        <button
          className={styles.addBtn}
          onClick={() => onAddToCart(book)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
