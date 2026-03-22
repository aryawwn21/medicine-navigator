// ─────────────────────────────────────────
// components/SearchBar/SearchBar.jsx
// ─────────────────────────────────────────
import { useState, useRef, useEffect } from 'react';
import { MEDICINE_LIST } from '../../data/sellers';
import './SearchBar.css';

export default function SearchBar({ value, onChange, onEnter, placeholder = 'Search…' }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  const suggestions = value.length > 0
    ? MEDICINE_LIST.filter(m =>
        m.toLowerCase().replace(/_/g, ' ').includes(value.toLowerCase())
      )
    : [];

  /* close on outside click */
  useEffect(() => {
    function handler(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  function handleChange(e) {
    onChange(e.target.value);
    setOpen(true);
  }

  function pick(med) {
    onChange(med.replace(/_/g, ' '));
    setOpen(false);
  }

  return (
    <div className="searchbar-wrap" ref={wrapRef}>
      <div className="searchbar-inner">
        <i className="fa-solid fa-magnifying-glass searchbar-ico" />
        <input
          className="searchbar-input"
          value={value}
          onChange={handleChange}
          onFocus={() => setOpen(true)}
          onKeyDown={e => e.key === 'Enter' && (onEnter?.(), setOpen(false))}
          placeholder={placeholder}
          autoComplete="off"
        />
        {value && (
          <button
            className="searchbar-clear"
            onClick={() => { onChange(''); setOpen(false); }}
            aria-label="Clear"
          >
            <i className="fa-solid fa-xmark" />
          </button>
        )}
      </div>

      {open && suggestions.length > 0 && (
        <ul className="searchbar-dropdown" role="listbox">
          {suggestions.map(m => (
            <li
              key={m}
              className="searchbar-option"
              role="option"
              onMouseDown={() => pick(m)}
            >
              <i className="fa-solid fa-pills" />
              {m.replace(/_/g, ' ')}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
