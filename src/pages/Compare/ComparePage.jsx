// ─────────────────────────────────────────
// pages/Compare/ComparePage.jsx
// ─────────────────────────────────────────
import { useApp }  from '../../context/AppContext';
import Badge       from '../../components/Badge/Badge';
import StarRating  from '../../components/StarRating/StarRating';
import { SELLERS } from '../../data/sellers';
import './ComparePage.css';

/* All unique medicine keys across the compare list */
function allMedKeys(shops) {
  return [...new Set(shops.flatMap(s => Object.keys(s.medicines)))];
}

export default function ComparePage() {
  const {
    compareList, toggleCompare, clearCompare,
    setActivePage,
  } = useApp();

  const medKeys = allMedKeys(compareList);

  /* cheapest price per medicine across compare list */
  function cheapest(medKey) {
    return Math.min(
      ...compareList.map(s => s.medicines[medKey] ?? Infinity)
    );
  }

  return (
    <div className="cmp-page fade-up">
      <div className="page-heading-title">Price Compare</div>
      <div className="page-heading-sub">
        Compare medicines and features across up to 3 pharmacies side-by-side
      </div>

      {/* ── How-to banner ── */}
      <div className="cmp-banner">
        <div className="cmp-banner-left">
          <i className="fa-solid fa-lightbulb" />
          <div>
            <strong>How it works:</strong> Browse{' '}
            <button className="cmp-inline-link" onClick={() => setActivePage('search')}>
              Find Medicine
            </button>{' '}
            or{' '}
            <button className="cmp-inline-link" onClick={() => setActivePage('directory')}>
              Pharmacies
            </button>{' '}
            and click <strong>Compare</strong> on any card. Add up to 3 shops.
          </div>
        </div>
        {compareList.length > 0 && (
          <button className="cmp-clear-btn" onClick={clearCompare}>
            <i className="fa-solid fa-trash" /> Clear All
          </button>
        )}
      </div>

      {/* ── Slot indicators ── */}
      <div className="cmp-slots">
        {[0, 1, 2].map(i => {
          const shop = compareList[i];
          return (
            <div key={i} className={`cmp-slot ${shop ? 'filled' : ''}`}>
              {shop ? (
                <>
                  <i className="fa-solid fa-store" style={{ color: 'var(--accent)', fontSize: '1.1rem' }} />
                  <span className="cmp-slot-name">{shop.shop_name}</span>
                  <button
                    className="cmp-slot-remove"
                    onClick={() => toggleCompare(shop)}
                    aria-label="Remove"
                  >
                    <i className="fa-solid fa-xmark" />
                  </button>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-plus" style={{ color: 'var(--text3)', fontSize: '1.2rem' }} />
                  <span style={{ color: 'var(--text2)', fontSize: '0.85rem' }}>Add a pharmacy</span>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* ── Comparison table or empty state ── */}
      {compareList.length < 2 ? (
        <div className="empty-state">
          <i className="fa-solid fa-scale-balanced empty-icon" />
          <h3>Add at least 2 pharmacies to compare</h3>
          <p>Go to Find Medicine or Pharmacy Directory and click Compare on any shop.</p>
          <div className="cmp-empty-actions">
            <button
              className="cmp-goto-btn"
              onClick={() => setActivePage('search')}
            >
              <i className="fa-solid fa-magnifying-glass" /> Find Medicine
            </button>
            <button
              className="cmp-goto-btn secondary"
              onClick={() => setActivePage('directory')}
            >
              <i className="fa-solid fa-store" /> Browse Directory
            </button>
          </div>
        </div>
      ) : (
        <div className="cmp-table-wrap">
          <table className="cmp-table">
            <thead>
              <tr>
                <th className="cmp-th cmp-feature-col">Feature</th>
                {compareList.map(s => (
                  <th key={s.shop_name} className="cmp-th cmp-shop-col">
                    {s.shop_name}
                    <div className="cmp-th-city">
                      <i className="fa-solid fa-location-dot" />{s.city}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* Rating */}
              <tr>
                <td className="cmp-td cmp-row-label">Rating</td>
                {compareList.map(s => (
                  <td key={s.shop_name} className="cmp-td">
                    <StarRating rating={s.rating} />
                  </td>
                ))}
              </tr>

              {/* Hours */}
              <tr>
                <td className="cmp-td cmp-row-label">Hours</td>
                {compareList.map(s => (
                  <td key={s.shop_name} className="cmp-td">
                    {s.hours.toLowerCase().includes('24')
                      ? <Badge variant="green" icon="fa-circle-check">{s.hours}</Badge>
                      : <span className="cmp-hours">{s.hours}</span>
                    }
                  </td>
                ))}
              </tr>

              {/* Phone */}
              <tr>
                <td className="cmp-td cmp-row-label">Phone</td>
                {compareList.map(s => (
                  <td key={s.shop_name} className="cmp-td">
                    <a href={`tel:${s.phone}`} className="cmp-phone-link">
                      <i className="fa-solid fa-phone" />{s.phone}
                    </a>
                  </td>
                ))}
              </tr>

              {/* Medicine prices */}
              {medKeys.map(key => {
                const best = cheapest(key);
                return (
                  <tr key={key}>
                    <td className="cmp-td cmp-row-label">
                      <i className="fa-solid fa-pills" style={{ color: 'var(--accent)', marginRight: 6 }} />
                      {key.replace(/_/g, ' ')}
                    </td>
                    {compareList.map(s => {
                      const price = s.medicines[key];
                      const isBest = price !== undefined && price === best;
                      return (
                        <td key={s.shop_name} className="cmp-td">
                          {price !== undefined ? (
                            <span className={`cmp-price ${isBest ? 'best' : ''}`}>
                              ₹{price}
                              {isBest && <span className="cmp-best-tag">Best</span>}
                            </span>
                          ) : (
                            <span className="cmp-unavail">—</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
