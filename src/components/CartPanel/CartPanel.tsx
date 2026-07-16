import type { CartItem } from '../../hooks/useCart';
import styles from './CartPanel.module.css';

interface CartPanelProps {
  items: CartItem[];
  totalPrice: number;
  onIncrement: (bookId: number) => void;
  onDecrement: (bookId: number) => void;
  onRemove: (bookId: number) => void;
}

export default function CartPanel({
  items,
  totalPrice,
  onIncrement,
  onDecrement,
  onRemove,
}: CartPanelProps) {
  return (
    <div className={styles.panel}>
      <h3 className={styles.heading}>Your Cart</h3>

      {items.length === 0 ? (
        <p className={styles.empty}>No books added yet.</p>
      ) : (
        <>
          <ul className={styles.list}>
            {items.map(({ book, quantity }) => (
              <li key={book.id} className={styles.item}>
                <div
                  className={styles.cover}
                  style={{ backgroundColor: book.coverColor }}
                />
                <div className={styles.details}>
                  <span className={styles.name}>{book.name}</span>
                  <span className={styles.price}>
                    ${(book.price * quantity).toFixed(2)}
                  </span>
                </div>
                <div className={styles.controls}>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => onDecrement(book.id)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className={styles.qty}>{quantity}</span>
                  <button
                    className={styles.qtyBtn}
                    onClick={() => onIncrement(book.id)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                  <button
                    className={styles.removeBtn}
                    onClick={() => onRemove(book.id)}
                    aria-label="Remove item"
                  >
                    ✕
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className={styles.footer}>
            <span className={styles.totalLabel}>Total</span>
            <span className={styles.totalPrice}>${totalPrice.toFixed(2)}</span>
          </div>
        </>
      )}
    </div>
  );
}
