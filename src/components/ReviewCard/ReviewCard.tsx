import type { Review } from '../../data/books';
import styles from './ReviewCard.module.css';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span className={styles.reviewer}>{review.reviewer}</span>
        <span className={styles.rating}>
          {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
        </span>
      </div>
      <p className={styles.comment}>{review.comment}</p>
    </div>
  );
}
