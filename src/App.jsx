// ─────────────────────────────────────────
// App.jsx  –  Root: auth gate + layout shell
// ─────────────────────────────────────────
import { AppProvider, useApp } from './context/AppContext';
import AuthPage       from './pages/Auth/AuthPage';
import Sidebar        from './components/Sidebar/Sidebar';
import Navbar         from './components/Navbar/Navbar';
import Toast          from './components/Toast/Toast';
import Dashboard      from './pages/Dashboard/Dashboard';
import SearchPage     from './pages/Search/SearchPage';
import MapPage        from './pages/Map/MapPage';
import DirectoryPage  from './pages/Directory/DirectoryPage';
import ComparePage    from './pages/Compare/ComparePage';
import FavouritesPage from './pages/Favourites/FavouritesPage';
import HistoryPage    from './pages/History/HistoryPage';
import './App.css';

const PAGE_MAP = {
  dashboard:  Dashboard,
  search:     SearchPage,
  map:        MapPage,
  directory:  DirectoryPage,
  compare:    ComparePage,
  favourites: FavouritesPage,
  history:    HistoryPage,
};

function AppShell() {
  const { user, activePage, sidebarOpen, toast } = useApp();

  if (!user) return <AuthPage />;

  const PageComponent = PAGE_MAP[activePage] || Dashboard;

  return (
    <div className={`app-shell ${sidebarOpen ? 'sb-open' : 'sb-closed'}`}>
      <Sidebar />
      <div className="app-main">
        <Navbar />
        <main className="app-content">
          <PageComponent key={activePage} />
        </main>
      </div>
      {toast && <Toast />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
