import { useCart } from '../../hooks/useCart';
import Navbar from '../Navbar/Navbar';
import BookList from '../BookList/BookList';
import styles from './DashboardPage.module.css';

export default function DashboardPage() {
  const {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
  } = useCart();

  return (
    <div className={styles.page}>
      <Navbar
        cartItems={items}
        totalItems={totalItems}
        totalPrice={totalPrice}
        onIncrement={incrementQuantity}
        onDecrement={decrementQuantity}
        onRemove={removeFromCart}
      />
      <main className={styles.content}>
        <h1 className={styles.title}>Dashboard</h1>
        <p className={styles.subtitle}>Welcome! You are logged in.</p>
        <BookList onAddToCart={addToCart} />
      </main>
    </div>
  );
}
