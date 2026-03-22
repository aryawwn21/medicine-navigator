// ─────────────────────────────────────────
// components/StarRating/StarRating.jsx
// ─────────────────────────────────────────
import { ratingBreakdown } from '../../utils/geo';
import './StarRating.css';

export default function StarRating({ rating, showValue = true }) {
  const { full, half, empty } = ratingBreakdown(rating);

  return (
    <div className="star-rating">
      {Array(full).fill(0).map((_, i) => (
        <i key={`f${i}`} className="fa-solid fa-star star-full" />
      ))}
      {half && <i className="fa-solid fa-star-half-stroke star-half" />}
      {Array(empty).fill(0).map((_, i) => (
        <i key={`e${i}`} className="fa-regular fa-star star-empty" />
      ))}
      {showValue && <span className="star-value">{rating}</span>}
    </div>
  );
}
