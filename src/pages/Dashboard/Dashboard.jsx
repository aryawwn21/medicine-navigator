// ─────────────────────────────────────────
// pages/Dashboard/Dashboard.jsx
// ─────────────────────────────────────────
import { useApp } from '../../context/AppContext';
import StatBox       from '../../components/StatBox/StatBox';
import MedicineChip  from '../../components/MedicineChip/MedicineChip';
import { MEDICINE_LIST, SELLERS } from '../../data/sellers';
import { formatTimestamp, getGreeting } from '../../utils/geo';
import './Dashboard.css';

const TIPS = [
  'Search by city name to find nearby pharmacies instantly.',
  'Use Price Compare to find the best deal on your medicine.',
  'Add shops to favourites for quick access later.',
  'The map view shows real-time locations of all pharmacies.',
];

const QUICK_ACTIONS = [
  { label: 'Find Medicine',   icon: 'fa-magnifying-glass',  page: 'search',     color: 'var(--accent)'  },
  { label: 'Open Map',        icon: 'fa-map-location-dot',  page: 'map',        color: 'var(--accent2)' },
  { label: 'Price Compare',   icon: 'fa-scale-balanced',    page: 'compare',    color: '#a78bfa'        },
  { label: 'All Pharmacies',  icon: 'fa-store',             page: 'directory',  color: 'var(--warn)'    },
  { label: 'Favourites',      icon: 'fa-heart',             page: 'favourites', color: 'var(--danger)'  },
  { label: 'My History',      icon: 'fa-clock-rotate-left', page: 'history',    color: 'var(--text2)'   },
];

export default function Dashboard() {
  const { user, setActivePage, favourites, sellers } = useApp();
  const history    = user?.history || [];
  const topRated   = [...SELLERS].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const totalMeds  = [...new Set(SELLERS.flatMap(s => Object.keys(s.medicines)))].length;

  return (
    <div className="dashboard fade-up">

      {/* ── Hero greeting ── */}
      <div className="dash-hero">
        <div>
          <div className="dash-greeting">
            Good {getGreeting()}, <span>{user?.username}</span> 👋
          </div>
          <div className="dash-subtext">
            Find the right medicine at the best price, near you.
          </div>
        </div>
        <button
          className="dash-cta-btn"
          onClick={() => setActivePage('search')}
        >
          <i className="fa-solid fa-magnifying-glass" />
          Find Medicine Now
        </button>
      </div>

      {/* ── Stats row ── */}
      <div className="grid-4 dash-stats">
        <StatBox icon="fa-store"             value={sellers.length}   label="Total Pharmacies" color="green"  />
        <StatBox icon="fa-pills"             value={totalMeds}        label="Medicines Listed" color="blue"   />
        <StatBox icon="fa-heart"             value={favourites.length} label="Favourites"      color="purple" />
        <StatBox icon="fa-clock-rotate-left" value={history.length}   label="Searches Made"   color="orange" />
      </div>

      {/* ── Quick actions + Recent searches ── */}
      <div className="grid-2 dash-mid">

        {/* Quick actions */}
        <div className="card-base">
          <div className="dash-card-header">
            <h3><i className="fa-solid fa-bolt" style={{ color: 'var(--accent)' }} /> Quick Actions</h3>
          </div>
          <div className="dash-qa-grid">
            {QUICK_ACTIONS.map(a => (
              <button
                key={a.page}
                className="dash-qa-btn"
                onClick={() => setActivePage(a.page)}
              >
                <div
                  className="dash-qa-icon"
                  style={{ background: `${a.color}1a`, color: a.color }}
                >
                  <i className={`fa-solid ${a.icon}`} />
                </div>
                <span>{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Recent searches */}
        <div className="card-base">
          <div className="dash-card-header">
            <h3>
              <i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--accent2)' }} />
              Recent Searches
            </h3>
            {history.length > 0 && (
              <button
                className="dash-see-all"
                onClick={() => setActivePage('history')}
              >
                View All
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="empty-state" style={{ padding: '28px 0' }}>
              <i className="fa-regular fa-clock empty-icon" style={{ fontSize: '2rem' }} />
              <p>No searches yet. Start finding medicines!</p>
            </div>
          ) : (
            <ul className="dash-recent-list">
              {history.slice(0, 5).map((h, i) => (
                <li key={i} className="dash-recent-item">
                  <div className="dash-recent-ico">
                    <i className="fa-solid fa-pills" />
                  </div>
                  <div className="dash-recent-info">
                    <div className="dash-recent-med">{h.medicine}</div>
                    <div className="dash-recent-loc">
                      <i className="fa-solid fa-location-dot" />{h.location}
                    </div>
                  </div>
                  <div className="dash-recent-ts">{formatTimestamp(h.timestamp)}</div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* ── Top rated + Medicine chips ── */}
      <div className="grid-2 dash-bottom">

        {/* Top rated */}
        <div className="card-base">
          <div className="dash-card-header">
            <h3>
              <i className="fa-solid fa-trophy" style={{ color: 'var(--warn)' }} />
              Top Rated Pharmacies
            </h3>
          </div>
          {topRated.map((s, i) => (
            <div key={i} className="dash-top-row">
              <div className={`dash-top-rank rank-${i + 1}`}>{i + 1}</div>
              <div className="dash-top-info">
                <div className="dash-top-name">{s.shop_name}</div>
                <div className="dash-top-city">
                  <i className="fa-solid fa-location-dot" />{s.city}
                </div>
              </div>
              <div className="dash-top-rating">
                <i className="fa-solid fa-star" />{s.rating}
              </div>
            </div>
          ))}
        </div>

        {/* Medicine chips */}
        <div className="card-base">
          <div className="dash-card-header">
            <h3>
              <i className="fa-solid fa-capsules" style={{ color: 'var(--accent)' }} />
              Available Medicines
            </h3>
          </div>
          <div className="dash-med-chips">
            {MEDICINE_LIST.map(m => (
              <MedicineChip
                key={m}
                label={m.replace(/_/g, ' ')}
                onClick={() => setActivePage('search')}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Tips ── */}
      <div className="dash-tips card-base">
        <div className="dash-tips-header">
          <i className="fa-solid fa-lightbulb" style={{ color: 'var(--warn)' }} />
          <span>Pro Tips</span>
        </div>
        {TIPS.map((t, i) => (
          <div key={i} className="dash-tip-row">
            <div className="dash-tip-num">{i + 1}</div>
            <span>{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
