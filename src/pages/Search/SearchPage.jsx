// ─────────────────────────────────────────
// pages/Search/SearchPage.jsx
// ─────────────────────────────────────────
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import SearchBar     from '../../components/SearchBar/SearchBar';
import MedicineChip  from '../../components/MedicineChip/MedicineChip';
import ShopCard      from '../../components/ShopCard/ShopCard';
import Badge         from '../../components/Badge/Badge';
import { SpinnerInline } from '../../components/Spinner/Spinner';
import { MEDICINE_LIST, CITY_COORDS } from '../../data/sellers';
import { findNearby, geocodeAddress }  from '../../utils/geo';
import './SearchPage.css';

const RADIUS_OPTIONS = [
  { value: 50,    label: '50 km'    },
  { value: 100,   label: '100 km'   },
  { value: 250,   label: '250 km'   },
  { value: 500,   label: '500 km'   },
  { value: 99999, label: 'All India' },
];

const SORT_OPTIONS = ['distance', 'price', 'rating'];

export default function SearchPage() {
  const {
    sellers, searchResults, setSearchResults,
    lastSearch, setLastSearch,
    addToHistory, showToast,
  } = useApp();

  const [medicine, setMedicine] = useState('');
  const [city,     setCity]     = useState('');
  const [radius,   setRadius]   = useState(500);
  const [loading,  setLoading]  = useState(false);
  const [sortBy,   setSortBy]   = useState('distance');

  async function doSearch() {
    if (!medicine.trim() || !city.trim()) {
      showToast('Please enter both a medicine and a city.', 'error');
      return;
    }
    setLoading(true);

    const ck = city.toLowerCase().trim();
    let lat, lon;

    if (CITY_COORDS[ck]) {
      [lat, lon] = CITY_COORDS[ck];
    } else {
      [lat, lon] = await geocodeAddress(city);
    }

    if (!lat) {
      showToast('City not found. Try a major Indian city.', 'error');
      setLoading(false);
      return;
    }

    const results = findNearby(sellers, lat, lon, medicine, radius);
    setSearchResults(results);
    setLastSearch({ medicine: medicine.trim(), location: city.trim(), lat, lon, count: results.length });
    addToHistory({ medicine: medicine.trim(), location: city.trim(), resultsCount: results.length });

    showToast(
      results.length > 0
        ? `Found ${results.length} pharmacy(ies) ✅`
        : 'No results. Try a wider radius.',
      results.length > 0 ? 'success' : 'warning'
    );
    setLoading(false);
  }

  function clearSearch() {
    setSearchResults([]);
    setLastSearch(null);
  }

  /* sort results */
  const sorted = [...searchResults].sort((a, b) => {
    if (sortBy === 'price')   return a.price    - b.price;
    if (sortBy === 'rating')  return b.rating   - a.rating;
    return a.distance - b.distance;
  });

  return (
    <div className="search-page fade-up">
      <div className="page-heading-title">Find Medicine</div>
      <div className="page-heading-sub">
        Search by medicine name and city to discover nearby pharmacies
      </div>

      {/* ── Search panel ── */}
      <div className="card-base sp-panel">
        <div className="sp-grid">

          {/* Medicine */}
          <div className="sp-field">
            <label className="sp-label">
              <i className="fa-solid fa-pills" /> Medicine Name
            </label>
            <SearchBar
              value={medicine}
              onChange={setMedicine}
              onEnter={doSearch}
              placeholder="e.g. Paracetamol, Aspirin…"
            />
          </div>

          {/* City */}
          <div className="sp-field">
            <label className="sp-label">
              <i className="fa-solid fa-location-dot" /> Your City
            </label>
            <div className="sp-input-wrap">
              <i className="fa-solid fa-city sp-ico" />
              <input
                className="sp-input"
                placeholder="e.g. Mumbai, Delhi, Bangalore…"
                value={city}
                onChange={e => setCity(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && doSearch()}
              />
            </div>
          </div>

          {/* Radius */}
          <div className="sp-field">
            <label className="sp-label">
              <i className="fa-solid fa-route" /> Radius
            </label>
            <select
              className="sp-input"
              value={radius}
              onChange={e => setRadius(+e.target.value)}
            >
              {RADIUS_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick-pick medicine chips */}
        <div className="sp-quick">
          <span className="sp-quick-label">Quick select:</span>
          {MEDICINE_LIST.slice(0, 7).map(m => (
            <MedicineChip
              key={m}
              label={m.replace(/_/g, ' ')}
              selected={medicine.toLowerCase() === m.toLowerCase().replace(/_/g, ' ')}
              onClick={() => setMedicine(m.replace(/_/g, ' '))}
            />
          ))}
        </div>

        {/* Search / Clear buttons */}
        <div className="sp-btn-row">
          <button
            className="sp-search-btn"
            onClick={doSearch}
            disabled={loading}
          >
            {loading
              ? <><SpinnerInline size={18} /> Searching…</>
              : <><i className="fa-solid fa-magnifying-glass" /> Search Pharmacies</>}
          </button>
          {searchResults.length > 0 && (
            <button className="sp-clear-btn" onClick={clearSearch}>
              <i className="fa-solid fa-xmark" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* ── Results ── */}
      {lastSearch ? (
        <div className="sp-results fade-up">
          {/* Results header */}
          <div className="sp-res-header">
            <div className="sp-res-info">
              <Badge variant="green" icon="fa-check">{lastSearch.count} results</Badge>
              <span className="sp-res-desc">
                for <strong>{lastSearch.medicine}</strong> near <strong>{lastSearch.location}</strong>
              </span>
            </div>
            <div className="sp-sort-row">
              <span className="sp-sort-label">Sort by:</span>
              {SORT_OPTIONS.map(s => (
                <button
                  key={s}
                  className={`sp-sort-btn ${sortBy === s ? 'active' : ''}`}
                  onClick={() => setSortBy(s)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Cards grid or empty */}
          {sorted.length === 0 ? (
            <div className="empty-state">
              <i className="fa-solid fa-store-slash empty-icon" />
              <h3>No pharmacies found</h3>
              <p>Try increasing the radius or check the medicine spelling.</p>
            </div>
          ) : (
            <div className="sp-cards-grid">
              {sorted.map((shop, i) => (
                <ShopCard key={shop.shop_name} shop={shop} rank={i + 1} showRank />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ── Idle state ── */
        <div className="sp-idle">
          <div className="sp-idle-icon">
            <i className="fa-solid fa-magnifying-glass-location" />
          </div>
          <h3>Ready to find medicines</h3>
          <p>Enter a medicine name and your city to discover nearby pharmacies</p>
          <div className="sp-city-chips">
            {['Delhi','Mumbai','Bangalore','Chennai','Hyderabad','Pune','Kolkata'].map(c => (
              <button key={c} className="sp-city-chip" onClick={() => setCity(c)}>
                <i className="fa-solid fa-location-dot" />{c}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
