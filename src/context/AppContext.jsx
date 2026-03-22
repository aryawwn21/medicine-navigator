// ─────────────────────────────────────────
// context/AppContext.jsx  –  Global app state
// ─────────────────────────────────────────
import { createContext, useContext, useState, useCallback, useRef } from 'react';
import { SELLERS } from '../data/sellers';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  /* ── auth ── */
  const [user, setUser]   = useState(null);
  const [users, setUsers] = useState({
    demo: { password: 'Demo@1234', history: [] },
  });

  /* ── ui ── */
  const [activePage,    setActivePage]    = useState('dashboard');
  const [sidebarOpen,   setSidebarOpen]   = useState(true);
  const [toast,         setToast]         = useState(null);
  const toastTimer = useRef(null);

  /* ── search ── */
  const [searchResults, setSearchResults] = useState([]);
  const [lastSearch,    setLastSearch]    = useState(null);

  /* ── favourites & compare ── */
  const [favourites,  setFavourites]  = useState([]);
  const [compareList, setCompareList] = useState([]);

  /* ── map ── */
  const [selectedShop, setSelectedShop] = useState(null);

  // ── TOAST ──────────────────────────────────────────────
  const showToast = useCallback((message, type = 'success') => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  // ── AUTH ───────────────────────────────────────────────
  const login = (username, password) => {
    const key = username.toLowerCase();
    const u   = users[key];
    if (u && u.password === password) {
      setUser({ username: key, history: u.history || [] });
      showToast(`Welcome back, ${key}! 🩺`, 'success');
      return true;
    }
    return false;
  };

  const signup = (username, password) => {
    const key = username.toLowerCase();
    if (users[key]) return false;
    setUsers(prev => ({ ...prev, [key]: { password, history: [] } }));
    showToast('Account created! Please sign in.', 'success');
    return true;
  };

  const logout = () => {
    setUser(null);
    setSearchResults([]);
    setLastSearch(null);
    setFavourites([]);
    setCompareList([]);
    setActivePage('dashboard');
    showToast('Logged out.', 'info');
  };

  // ── HISTORY ────────────────────────────────────────────
  const addToHistory = useCallback((entry) => {
    const record = { timestamp: Date.now(), ...entry };
    setUser(prev => {
      const updated = { ...prev, history: [record, ...(prev.history || [])].slice(0, 60) };
      setUsers(u => ({
        ...u,
        [prev.username]: { ...u[prev.username], history: updated.history },
      }));
      return updated;
    });
  }, []);

  const clearHistory = () => {
    setUser(prev => {
      const updated = { ...prev, history: [] };
      setUsers(u => ({ ...u, [prev.username]: { ...u[prev.username], history: [] } }));
      return updated;
    });
  };

  // ── FAVOURITES ─────────────────────────────────────────
  const toggleFavourite = (shopName) => {
    setFavourites(prev =>
      prev.includes(shopName)
        ? prev.filter(f => f !== shopName)
        : [...prev, shopName]
    );
  };

  // ── COMPARE ────────────────────────────────────────────
  const toggleCompare = (shop) => {
    const exists = compareList.some(s => s.shop_name === shop.shop_name);
    if (exists) {
      setCompareList(prev => prev.filter(s => s.shop_name !== shop.shop_name));
      showToast('Removed from compare.', 'info');
    } else {
      if (compareList.length >= 3) {
        showToast('Max 3 pharmacies to compare.', 'warning');
        return;
      }
      setCompareList(prev => [...prev, shop]);
      showToast('Added to compare!', 'success');
    }
  };

  const clearCompare = () => setCompareList([]);

  return (
    <AppContext.Provider value={{
      /* auth */
      user, login, signup, logout,
      /* ui */
      activePage, setActivePage,
      sidebarOpen, setSidebarOpen,
      toast, showToast,
      /* data */
      sellers: SELLERS,
      /* search */
      searchResults, setSearchResults,
      lastSearch,    setLastSearch,
      /* history */
      addToHistory, clearHistory,
      /* favourites */
      favourites, toggleFavourite,
      /* compare */
      compareList, toggleCompare, clearCompare,
      /* map */
      selectedShop, setSelectedShop,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
