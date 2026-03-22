// ─────────────────────────────────────────
// pages/History/HistoryPage.jsx
// ─────────────────────────────────────────
import { useState } from 'react';
import { useApp }  from '../../context/AppContext';
import Badge       from '../../components/Badge/Badge';
import { formatTimestamp } from '../../utils/geo';
import './HistoryPage.css';

export default function HistoryPage() {
  const {
    user,
    clearHistory,
    setActivePage,
    setSearchResults,
    setLastSearch,
    addToHistory,
    showToast,
    sellers,
  } = useApp();

  const history = user?.history || [];
  const [query, setQuery] = useState('');

  const filtered = query
    ? history.filter(h =>
        h.medicine.toLowerCase().includes(query.toLowerCase()) ||
        h.location.toLowerCase().includes(query.toLowerCase())
      )
    : history;

  async function reSearch(h) {
    const { findNearby, geocodeAddress } = await import('../../utils/geo');
    const { CITY_COORDS } = await import('../../data/sellers');

    const ck = h.location.toLowerCase().trim();
    let lat, lon;
    if (CITY_COORDS[ck]) {
      [lat, lon] = CITY_COORDS[ck];
    } else {
      [lat, lon] = await geocodeAddress(h.location);
    }

    if (!lat) { showToast('Could not re-locate city.', 'error'); return; }

    const results = findNearby(sellers, lat, lon, h.medicine, 500);
    setSearchResults(results);
    setLastSearch({ medicine: h.medicine, location: h.location, lat, lon, count: results.length });
    addToHistory({ medicine: h.medicine, location: h.location, resultsCount: results.length });
    showToast(`Re-searched: ${results.length} result(s) found.`, results.length ? 'success' : 'warning');
    setActivePage('search');
  }

  function handleClear() {
    if (window.confirm('Clear all search history?')) {
      clearHistory();
      showToast('History cleared.', 'info');
    }
  }

  return (
    <div className="hist-page fade-up">
      {/* ── Header ── */}
      <div className="hist-header">
        <div>
          <div className="page-heading-title">Search History</div>
          <div className="page-heading-sub" style={{ marginBottom: 0 }}>
            All your past medicine searches
          </div>
        </div>
        <div className="hist-header-right">
          {history.length > 0 && (
            <>
              <Badge variant="blue" icon="fa-clock-rotate-left">
                {history.length} searches
              </Badge>
              <button className="hist-clear-btn" onClick={handleClear}>
                <i className="fa-solid fa-trash" /> Clear All
              </button>
            </>
          )}
        </div>
      </div>

      {/* ── Search filter ── */}
      {history.length > 0 && (
        <div className="hist-filter-wrap">
          <i className="fa-solid fa-magnifying-glass hist-filter-ico" />
          <input
            className="hist-filter-input"
            placeholder="Filter by medicine or city…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && (
            <button className="hist-filter-clear" onClick={() => setQuery('')}>
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>
      )}

      {/* ── Content ── */}
      {history.length === 0 ? (
        <div className="empty-state">
          <i className="fa-solid fa-clock-rotate-left empty-icon" />
          <h3>No history yet</h3>
          <p>Your medicine searches will appear here after you use Find Medicine.</p>
          <button
            className="hist-goto-btn"
            onClick={() => setActivePage('search')}
            style={{ marginTop: 16 }}
          >
            <i className="fa-solid fa-magnifying-glass" /> Find Medicine
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <i className="fa-solid fa-filter-circle-xmark empty-icon" />
          <h3>No matches</h3>
          <p>No history entries match "{query}".</p>
        </div>
      ) : (
        <ul className="hist-list">
          {filtered.map((h, i) => (
            <li
              key={i}
              className="hist-item fade-up"
              style={{ animationDelay: `${Math.min(i * 0.04, 0.3)}s` }}
            >
              {/* icon */}
              <div className="hist-ico">
                <i className="fa-solid fa-pills" />
              </div>

              {/* info */}
              <div className="hist-info">
                <div className="hist-med">{h.medicine}</div>
                <div className="hist-loc">
                  <i className="fa-solid fa-location-dot" />
                  {h.location}
                </div>
              </div>

              {/* meta */}
              <div className="hist-meta">
                <div className="hist-ts">{formatTimestamp(h.timestamp)}</div>
                {h.resultsCount !== undefined && (
                  <Badge variant={h.resultsCount > 0 ? 'green' : 'orange'}>
                    {h.resultsCount} result{h.resultsCount !== 1 ? 's' : ''}
                  </Badge>
                )}
              </div>

              {/* re-search */}
              <button
                className="hist-redo-btn"
                onClick={() => reSearch(h)}
                title="Re-run this search"
              >
                <i className="fa-solid fa-rotate-right" />
                <span>Re-search</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
