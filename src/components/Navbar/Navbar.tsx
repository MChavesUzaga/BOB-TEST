import { useState, useRef, useEffect } from 'react';
import type { CartItem } from '../../hooks/useCart';
import CartPanel from '../CartPanel/CartPanel';
import styles from './Navbar.module.css';

interface NavbarProps {
  cartItems: CartItem[];
  totalItems: number;
  totalPrice: number;
  onIncrement: (bookId: number) => void;
  onDecrement: (bookId: number) => void;
  onRemove: (bookId: number) => void;
}

export default function Navbar({
  cartItems,
  totalItems,
  totalPrice,
  onIncrement,
  onDecrement,
  onRemove,
}: NavbarProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className={styles.nav}>
      <span className={styles.brand}>My Bookstore</span>

      <div className={styles.cartWrapper} ref={ref}>
        <button
          className={styles.cartBtn}
          onClick={() => setOpen((o) => !o)}
          aria-label="Open cart"
        >
          <svg
            className={styles.cartIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          {totalItems > 0 && (
            <span className={styles.badge}>{totalItems}</span>
          )}
        </button>

        {open && (
          <CartPanel
            items={cartItems}
            totalPrice={totalPrice}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onRemove={onRemove}
          />
        )}
      </div>
    </nav>
  );
}
