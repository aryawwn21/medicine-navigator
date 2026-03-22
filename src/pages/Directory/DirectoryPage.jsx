// ─────────────────────────────────────────
// pages/Directory/DirectoryPage.jsx
// ─────────────────────────────────────────
import { useState, useMemo } from 'react';
import { useApp }   from '../../context/AppContext';
import ShopCard     from '../../components/ShopCard/ShopCard';
import Badge        from '../../components/Badge/Badge';
import { SELLERS }  from '../../data/sellers';
import './DirectoryPage.css';

const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated'  },
  { value: 'name',   label: 'Name A–Z'   },
  { value: 'city',   label: 'City A–Z'   },
];

export default function DirectoryPage() {
  const { sellers } = useApp();

  const [search,  setSearch]  = useState('');
  const [city,    setCity]    = useState('');
  const [sortBy,  setSortBy]  = useState('rating');

  const cities = useMemo(
    () => [...new Set(SELLERS.map(s => s.city))].sort(),
    []
  );

  const filtered = useMemo(() => {
    let list = [...sellers];

    if (city)   list = list.filter(s => s.city === city);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(s =>
        s.shop_name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        Object.keys(s.medicines).some(m => m.toLowerCase().replace(/_/g,' ').includes(q))
      );
    }

    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    if (sortBy === 'name')   list.sort((a, b) => a.shop_name.localeCompare(b.shop_name));
    if (sortBy === 'city')   list.sort((a, b) => a.city.localeCompare(b.city));

    return list;
  }, [sellers, city, search, sortBy]);

  return (
    <div className="dir-page fade-up">
      <div className="page-heading-title">Pharmacy Directory</div>
      <div className="page-heading-sub">
        Browse all registered pharmacies across India
      </div>

      {/* ── Filter bar ── */}
      <div className="dir-filter-bar">
        {/* search input */}
        <div className="dir-search-wrap">
          <i className="fa-solid fa-magnifying-glass dir-search-ico" />
          <input
            className="dir-input"
            placeholder="Search by name, city or medicine…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className="dir-clear-ico" onClick={() => setSearch('')}>
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>

        {/* city filter */}
        <select
          className="dir-input dir-select"
          value={city}
          onChange={e => setCity(e.target.value)}
        >
          <option value="">All Cities</option>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>

        {/* sort */}
        <div className="dir-sort-row">
          {SORT_OPTIONS.map(o => (
            <button
              key={o.value}
              className={`dir-sort-btn ${sortBy === o.value ? 'active' : ''}`}
              onClick={() => setSortBy(o.value)}
            >
              {o.label}
            </button>
          ))}
        </div>

        {/* result count */}
        <Badge variant="green" icon="fa-store">
          {filtered.length} pharmacies
        </Badge>
      </div>

      {/* ── City quick-filters ── */}
      <div className="dir-city-row">
        <button
          className={`dir-city-btn ${city === '' ? 'active' : ''}`}
          onClick={() => setCity('')}
        >
          All
        </button>
        {cities.map(c => (
          <button
            key={c}
            className={`dir-city-btn ${city === c ? 'active' : ''}`}
            onClick={() => setCity(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* ── Grid ── */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <i className="fa-solid fa-store-slash empty-icon" />
          <h3>No pharmacies found</h3>
          <p>Try clearing the filters or search for a different term.</p>
        </div>
      ) : (
        <div className="dir-grid">
          {filtered.map((shop, i) => (
            <ShopCard key={shop.shop_name} shop={shop} rank={i + 1} showRank />
          ))}
        </div>
      )}
    </div>
  );
}
