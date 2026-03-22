// ─────────────────────────────────────────
// components/ShopCard/ShopCard.jsx
// ─────────────────────────────────────────
import { useApp } from '../../context/AppContext';
import StarRating from '../StarRating/StarRating';
import Badge     from '../Badge/Badge';
import './ShopCard.css';

export default function ShopCard({ shop, rank, showRank = false }) {
  const {
    favourites, toggleFavourite,
    compareList, toggleCompare,
    setActivePage, setSelectedShop,
    showToast,
  } = useApp();

  const isFav     = favourites.includes(shop.shop_name);
  const isCompared = compareList.some(s => s.shop_name === shop.shop_name);
  const is24h      = shop.hours.toLowerCase().includes('24');

  function handleFav(e) {
    e.stopPropagation();
    toggleFavourite(shop.shop_name);
    showToast(
      isFav ? 'Removed from favourites' : 'Added to favourites ❤️',
      isFav ? 'info' : 'success'
    );
  }

  function handleCompare(e) {
    e.stopPropagation();
    toggleCompare(shop);
  }

  function handleMap(e) {
    e.stopPropagation();
    setSelectedShop(shop);
    setActivePage('map');
  }

  const allMeds = Object.entries(shop.medicines)
    .map(([k, v]) => `${k.replace(/_/g, ' ')}: ₹${v}`)
    .join('  ·  ');

  return (
    <article className="shop-card fade-up">
      {/* ── rank badge ── */}
      {showRank && rank && (
        <div className="sc-rank">#{rank}</div>
      )}

      {/* ── header row ── */}
      <div className="sc-header">
        <div className="sc-title-group">
          <div className="sc-name">{shop.shop_name}</div>
          <div className="sc-city">
            <i className="fa-solid fa-location-dot" />
            {shop.city}
          </div>
        </div>
        <button
          className={`sc-fav-btn ${isFav ? 'active' : ''}`}
          onClick={handleFav}
          aria-label={isFav ? 'Remove from favourites' : 'Add to favourites'}
        >
          <i className={`fa-${isFav ? 'solid' : 'regular'} fa-heart`} />
        </button>
      </div>

      {/* ── rating ── */}
      <StarRating rating={shop.rating} />

      {/* ── meta row ── */}
      <div className="sc-meta">
        <span><i className="fa-solid fa-phone" />{shop.phone}</span>
        <span>
          <i className={`fa-solid ${is24h ? 'fa-circle-check' : 'fa-clock'}`} />
          {shop.hours}
        </span>
        {shop.distance !== undefined && (
          <span className="sc-dist">
            <i className="fa-solid fa-route" />
            {shop.distance} km away
          </span>
        )}
      </div>

      {/* ── price ── */}
      {shop.price !== undefined && (
        <div className="sc-price">
          ₹{shop.price}
          <small> / tablet</small>
        </div>
      )}

      {/* ── matched medicine badge ── */}
      {shop.matchedMed && (
        <Badge variant="green" icon="fa-pills" style={{ marginBottom: 8 }}>
          {shop.matchedMed.replace(/_/g, ' ')}
        </Badge>
      )}

      {/* ── all meds ── */}
      <div className="sc-all-meds">{allMeds}</div>

      {/* ── 24h badge ── */}
      {is24h && (
        <Badge variant="blue" icon="fa-circle-check" style={{ marginBottom: 10 }}>
          Open 24 Hours
        </Badge>
      )}

      {/* ── actions ── */}
      <div className="sc-actions">
        <button className="btn btn-primary btn-sm" onClick={handleMap}>
          <i className="fa-solid fa-map-pin" /> Map
        </button>
        <button
          className={`btn btn-sm ${isCompared ? 'btn-danger' : 'btn-secondary'}`}
          onClick={handleCompare}
        >
          <i className={`fa-solid ${isCompared ? 'fa-minus' : 'fa-plus'}`} />
          {isCompared ? 'Remove' : 'Compare'}
        </button>
        <a
          href={`tel:${shop.phone}`}
          className="btn btn-blue btn-sm"
          aria-label="Call pharmacy"
          onClick={e => e.stopPropagation()}
        >
          <i className="fa-solid fa-phone" />
        </a>
      </div>
    </article>
  );
}
