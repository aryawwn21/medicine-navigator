// ─────────────────────────────────────────
// components/Sidebar/Sidebar.jsx
// ─────────────────────────────────────────
import { useApp } from '../../context/AppContext';
import './Sidebar.css';

const NAV_ITEMS = [
  { id: 'dashboard',  icon: 'fa-chart-pie',         label: 'Dashboard'       },
  { id: 'search',     icon: 'fa-magnifying-glass',   label: 'Find Medicine'   },
  { id: 'map',        icon: 'fa-map-location-dot',   label: 'Live Map'        },
  { id: 'directory',  icon: 'fa-store',              label: 'Pharmacies'      },
  { id: 'compare',    icon: 'fa-scale-balanced',     label: 'Price Compare'   },
  { id: 'favourites', icon: 'fa-heart',              label: 'Favourites'      },
  { id: 'history',    icon: 'fa-clock-rotate-left',  label: 'History'         },
];

export default function Sidebar() {
  const {
    activePage, setActivePage,
    sidebarOpen, setSidebarOpen,
    user, logout,
    favourites, compareList,
  } = useApp();

  const badges = {
    favourites: favourites.length,
    compare:    compareList.length,
  };

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>

      {/* ── Logo ── */}
      <div className="sb-logo">
        <div className="sb-logo-icon">
          <i className="fa-solid fa-capsules" />
        </div>
        {sidebarOpen && (
          <div className="sb-logo-text">
            <span className="sb-primary">Medi</span>
            <span className="sb-accent">Nav</span>
            <span className="sb-pro">Pro</span>
          </div>
        )}
      </div>

      {/* ── Section label ── */}
      {sidebarOpen && (
        <div className="sb-section-label">NAVIGATION</div>
      )}

      {/* ── Nav items ── */}
      <nav className="sb-nav">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`sb-btn ${activePage === item.id ? 'active' : ''}`}
            onClick={() => setActivePage(item.id)}
            title={!sidebarOpen ? item.label : undefined}
          >
            <i className={`fa-solid ${item.icon} sb-btn-icon`} />
            {sidebarOpen && <span className="sb-btn-label">{item.label}</span>}
            {sidebarOpen && badges[item.id] > 0 && (
              <span className="sb-badge">{badges[item.id]}</span>
            )}
          </button>
        ))}
      </nav>

      {/* ── Footer ── */}
      <div className="sb-footer">
        {sidebarOpen && user && (
          <div className="sb-user">
            <div className="sb-avatar">{user.username[0].toUpperCase()}</div>
            <div className="sb-user-info">
              <div className="sb-username">{user.username}</div>
              <div className="sb-role">Patient</div>
            </div>
          </div>
        )}
        <button
          className="sb-btn sb-logout"
          onClick={logout}
          title="Logout"
        >
          <i className="fa-solid fa-right-from-bracket sb-btn-icon" />
          {sidebarOpen && <span className="sb-btn-label">Logout</span>}
        </button>
      </div>
    </aside>
  );
}
