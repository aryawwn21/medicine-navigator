// ─────────────────────────────────────────
// components/Navbar/Navbar.jsx
// ─────────────────────────────────────────
import { useApp } from '../../context/AppContext';
import './Navbar.css';

const PAGE_LABELS = {
  dashboard:  'Dashboard',
  search:     'Find Medicine',
  map:        'Live Map',
  directory:  'Pharmacy Directory',
  compare:    'Price Compare',
  favourites: 'Favourites',
  history:    'Search History',
};

export default function Navbar() {
  const {
    activePage,
    sidebarOpen, setSidebarOpen,
    user, compareList,
  } = useApp();

  return (
    <header className="navbar">

      {/* Left: hamburger + page title */}
      <div className="nb-left">
        <button
          className="nb-toggle"
          onClick={() => setSidebarOpen(p => !p)}
          aria-label="Toggle sidebar"
        >
          <i className={`fa-solid ${sidebarOpen ? 'fa-bars-staggered' : 'fa-bars'}`} />
        </button>

        <div className="nb-breadcrumb">
          <i className="fa-solid fa-capsules nb-logo-icon" />
          <span className="nb-page-title">{PAGE_LABELS[activePage] || 'MediNav'}</span>
        </div>
      </div>

      {/* Right: status pills + user chip */}
      <div className="nb-right">

        {/* Compare counter – only visible when items are in compare list */}
        {compareList.length > 0 && (
          <div className="nb-pill nb-compare-pill">
            <i className="fa-solid fa-scale-balanced" />
            <span>{compareList.length} comparing</span>
          </div>
        )}

        <div className="nb-pill">
          <i className="fa-solid fa-shield-halved" />
          <span>Secure</span>
        </div>

        <div className="nb-pill nb-live">
          <span className="nb-pulse" />
          <span>Live</span>
        </div>

        {user && (
          <div className="nb-user-chip">
            <div className="nb-chip-av">
              {user.username[0].toUpperCase()}
            </div>
            <span className="nb-chip-name">{user.username}</span>
          </div>
        )}
      </div>
    </header>
  );
}
