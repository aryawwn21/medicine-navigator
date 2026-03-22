// ─────────────────────────────────────────
// pages/Favourites/FavouritesPage.jsx
// ─────────────────────────────────────────
import { useApp }  from '../../context/AppContext';
import ShopCard    from '../../components/ShopCard/ShopCard';
import Badge       from '../../components/Badge/Badge';
import { SELLERS } from '../../data/sellers';
import './FavouritesPage.css';

export default function FavouritesPage() {
  const { favourites, setActivePage } = useApp();

  const favShops = SELLERS.filter(s => favourites.includes(s.shop_name));

  return (
    <div className="fav-page fade-up">
      {/* ── Header ── */}
      <div className="fav-header">
        <div>
          <div className="page-heading-title">Favourites</div>
          <div className="page-heading-sub" style={{ marginBottom: 0 }}>
            Your saved pharmacies for quick access
          </div>
        </div>
        {favShops.length > 0 && (
          <Badge variant="red" icon="fa-heart">{favShops.length} saved</Badge>
        )}
      </div>

      {/* ── Content ── */}
      {favShops.length === 0 ? (
        <div className="empty-state">
          <i className="fa-regular fa-heart empty-icon" style={{ color: 'var(--danger)' }} />
          <h3>No favourites yet</h3>
          <p>
            Click the <i className="fa-regular fa-heart" style={{ color: 'var(--danger)' }} /> icon
            on any pharmacy card to save it here.
          </p>
          <div className="fav-empty-actions">
            <button
              className="fav-goto-btn"
              onClick={() => setActivePage('search')}
            >
              <i className="fa-solid fa-magnifying-glass" /> Find Medicine
            </button>
            <button
              className="fav-goto-btn secondary"
              onClick={() => setActivePage('directory')}
            >
              <i className="fa-solid fa-store" /> Browse Directory
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Quick-compare nudge when 2+ favourites */}
          {favShops.length >= 2 && (
            <div className="fav-nudge">
              <i className="fa-solid fa-scale-balanced" />
              <span>
                You have {favShops.length} favourites — add them to{' '}
                <button
                  className="fav-nudge-link"
                  onClick={() => setActivePage('compare')}
                >
                  Price Compare
                </button>{' '}
                to find the best deal!
              </span>
            </div>
          )}

          <div className="fav-grid">
            {favShops.map((shop, i) => (
              <ShopCard key={shop.shop_name} shop={shop} rank={i + 1} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
