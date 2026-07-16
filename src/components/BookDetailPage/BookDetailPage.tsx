import { useParams, useNavigate } from 'react-router-dom';
import { books } from '../../data/books';
import { useCart } from '../../hooks/useCart';
import Navbar from '../Navbar/Navbar';
import ReviewCard from '../ReviewCard/ReviewCard';
import styles from './BookDetailPage.module.css';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    incrementQuantity,
    decrementQuantity,
  } = useCart();
  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <div className={styles.notFound}>
        <p>Book not found.</p>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>
          ← Go back
        </button>
      </div>
    );
  }

  const avgRating =
    book.reviews.reduce((sum, r) => sum + r.rating, 0) / book.reviews.length;

  return (
    <div className={styles.wrapper}>
      <Navbar
        cartItems={items}
        totalItems={totalItems}
        totalPrice={totalPrice}
        onIncrement={incrementQuantity}
        onDecrement={decrementQuantity}
        onRemove={removeFromCart}
      />
      <div className={styles.page}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className={styles.hero}>
        <div
          className={styles.cover}
          style={{ backgroundColor: book.coverColor }}
          aria-hidden="true"
        />

        <div className={styles.info}>
          <h1 className={styles.title}>{book.name}</h1>
          <p className={styles.author}>by {book.author}</p>
          <p className={styles.meta}>
            {book.language} · {book.year}
          </p>
          <p className={styles.description}>{book.description}</p>

          <div className={styles.ratingRow}>
            <Stars value={avgRating} />
            <span className={styles.ratingText}>
              {avgRating.toFixed(1)} / 5 &nbsp;·&nbsp; {book.reviews.length} reviews
            </span>
          </div>

          <p className={styles.price}>${book.price.toFixed(2)}</p>
          <button
            className={styles.addBtn}
            onClick={() => addToCart(book)}
          >
            Add to cart
          </button>
        </div>
      </div>

      <section className={styles.reviewsSection}>
        <h2 className={styles.reviewsHeading}>Reviews</h2>
        <div className={styles.reviewsList}>
          {book.reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}

function Stars({ value }: { value: number }) {
  return (
    <span className={styles.stars} aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          className={styles.star}
          viewBox="0 0 20 20"
          aria-hidden="true"
          style={{ color: n <= Math.round(value) ? '#e08c2a' : '#e5e7eb' }}
        >
          <path
            fill="currentColor"
            d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
          />
        </svg>
      ))}
    </span>
  );
}
