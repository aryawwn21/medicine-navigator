// ─────────────────────────────────────────
// pages/Map/MapPage.jsx
// ─────────────────────────────────────────
import { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SELLERS } from '../../data/sellers';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapPage.css';

// Fix default marker icon broken by Vite bundling
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon   from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl:       markerIcon,
  shadowUrl:     markerShadow,
});

/* Custom coloured pin icon */
function makeIcon(color = '#00e5b0') {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:24px;height:24px;
      background:${color};
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      border:2px solid rgba(255,255,255,.3);
      box-shadow:0 3px 10px rgba(0,0,0,.5)
    "></div>`,
    iconSize:   [24, 24],
    iconAnchor: [12, 24],
    popupAnchor:[0, -26],
  });
}

export default function MapPage() {
  const { selectedShop, setSelectedShop } = useApp();

  const mapRef     = useRef(null);   // DOM node
  const leafletRef = useRef(null);   // Leaflet instance
  const markersRef = useRef([]);

  const [filterMed,    setFilterMed]    = useState('');
  const [filterCity,   setFilterCity]   = useState('');
  const [activeShop,   setActiveShop]   = useState(null);
  const [visibleShops, setVisibleShops] = useState(SELLERS);

  const cities = [...new Set(SELLERS.map(s => s.city))].sort();

  /* ── Init map once on mount ── */
  useEffect(() => {
    if (leafletRef.current) return; // already initialised

    const map = L.map(mapRef.current, { zoomControl: true })
      .setView([20.5937, 78.9629], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    leafletRef.current = map;

    // small delay so the container is fully rendered
    setTimeout(() => map.invalidateSize(), 100);

    return () => {
      map.remove();
      leafletRef.current = null;
    };
  }, []);

  /* ── Place markers whenever filter changes ── */
  useEffect(() => {
    const map = leafletRef.current;
    if (!map) return;

    // remove old markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    const medKey = filterMed.toLowerCase().replace(/ /g, '_');

    const filtered = SELLERS.filter(s => {
      const cityOk = !filterCity || s.city === filterCity;
      const medOk  = !medKey    || Object.keys(s.medicines)
        .some(k => k.toLowerCase().includes(medKey));
      return cityOk && medOk;
    });

    setVisibleShops(filtered);

    filtered.forEach(shop => {
      const is24  = shop.hours.toLowerCase().includes('24');
      const color = is24 ? '#00e5b0' : '#3b82f6';

      const medList = Object.entries(shop.medicines)
        .map(([k, v]) => `${k.replace(/_/g, ' ')}: ₹${v}`)
        .join(' &nbsp;·&nbsp; ');

      const marker = L.marker([shop.lat, shop.lon], { icon: makeIcon(color) });

      marker.bindPopup(`
        <div style="min-width:200px;font-family:'DM Sans',sans-serif;color:#e2e8f0">
          <div style="font-family:'Syne',sans-serif;font-weight:700;font-size:.95rem;margin-bottom:6px">
            ${shop.shop_name}
          </div>
          <div style="color:#8892a4;font-size:.78rem;margin-bottom:4px">
            📍 ${shop.city}
          </div>
          <div style="font-size:.76rem;margin-bottom:3px">📞 ${shop.phone}</div>
          <div style="font-size:.76rem;margin-bottom:8px">🕐 ${shop.hours}</div>
          <div style="font-size:.72rem;color:#8892a4;line-height:1.7">${medList}</div>
          <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap">
            <span style="background:rgba(245,158,11,.15);color:#f59e0b;padding:2px 8px;border-radius:10px;font-size:.7rem;font-weight:700">
              ★ ${shop.rating}
            </span>
            ${is24
              ? '<span style="background:rgba(0,229,176,.12);color:#00e5b0;padding:2px 8px;border-radius:10px;font-size:.7rem;font-weight:700">24h Open</span>'
              : ''}
          </div>
        </div>
      `);

      marker.on('click', () => setActiveShop(shop));
      marker.addTo(map);
      markersRef.current.push(marker);
    });
  }, [filterMed, filterCity]);

  /* ── Fly-to when a shop is selected from another page ── */
  useEffect(() => {
    const map = leafletRef.current;
    if (!selectedShop || !map) return;

    map.flyTo([selectedShop.lat, selectedShop.lon], 13, { animate: true, duration: 1.2 });
    setActiveShop(selectedShop);

    const idx = SELLERS.findIndex(s => s.shop_name === selectedShop.shop_name);
    if (idx !== -1 && markersRef.current[idx]) {
      setTimeout(() => markersRef.current[idx].openPopup(), 1300);
    }

    setSelectedShop(null);
  }, [selectedShop, setSelectedShop]);

  function resetView() {
    setFilterMed('');
    setFilterCity('');
    leafletRef.current?.setView([20.5937, 78.9629], 5);
    setActiveShop(null);
  }

  function flyTo(shop) {
    const map = leafletRef.current;
    if (!map) return;
    map.flyTo([shop.lat, shop.lon], 13, { animate: true, duration: 1 });
    setActiveShop(shop);
  }

  return (
    <div className="map-page fade-up">
      <div className="page-heading-title">Live Map</div>
      <div className="page-heading-sub">
        Interactive map of all registered pharmacies across India
      </div>

      {/* ── Filter bar ── */}
      <div className="mp-filter-bar">
        <div className="mp-input-wrap">
          <i className="fa-solid fa-magnifying-glass mp-ico" />
          <input
            className="mp-input"
            placeholder="Filter by medicine..."
            value={filterMed}
            onChange={e => setFilterMed(e.target.value)}
          />
        </div>

        <select
          className="mp-input mp-select"
          value={filterCity}
          onChange={e => setFilterCity(e.target.value)}
        >
          <option value="">All Cities</option>
          {cities.map(c => <option key={c}>{c}</option>)}
        </select>

        <button className="mp-reset-btn" onClick={resetView}>
          <i className="fa-solid fa-maximize" /> Reset View
        </button>

        <div className="mp-legend">
          <div className="mp-legend-item">
            <div className="mp-legend-dot" style={{ background: '#00e5b0' }} />
            Open 24h
          </div>
          <div className="mp-legend-item">
            <div className="mp-legend-dot" style={{ background: '#3b82f6' }} />
            Standard
          </div>
        </div>
      </div>

      {/* ── Map ── */}
      <div className="mp-map-wrap">
        <div ref={mapRef} className="mp-leaflet" />
      </div>

      {/* ── Shop list ── */}
      <div className="mp-list-header">
        <h3>
          <i className="fa-solid fa-store" style={{ color: 'var(--accent)', marginRight: 7 }} />
          All Pharmacies
        </h3>
        <span className="mp-count">{visibleShops.length} shown</span>
      </div>

      <div className="mp-shop-grid">
        {visibleShops.map(shop => (
          <button
            key={shop.shop_name}
            className={`mp-shop-card ${activeShop?.shop_name === shop.shop_name ? 'active' : ''}`}
            onClick={() => flyTo(shop)}
          >
            <div className="mp-shop-name">{shop.shop_name}</div>
            <div className="mp-shop-meta">
              <span><i className="fa-solid fa-location-dot" />{shop.city}</span>
              <span><i className="fa-solid fa-star" style={{ color: 'var(--warn)' }} />{shop.rating}</span>
              <span><i className="fa-solid fa-clock" />{shop.hours}</span>
            </div>
            <div className="mp-shop-meds">
              {Object.keys(shop.medicines).map(k => k.replace(/_/g, ' ')).join(' · ')}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
