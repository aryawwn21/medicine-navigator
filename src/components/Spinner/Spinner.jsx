// ─────────────────────────────────────────
// components/Spinner/Spinner.jsx
// ─────────────────────────────────────────
import './Spinner.css';

export default function Spinner({ size = 22, label = 'Loading…' }) {
  return (
    <div className="spinner-wrap">
      <div
        className="spinner-ring"
        style={{ width: size, height: size }}
        aria-label={label}
        role="status"
      />
      {label && <span className="spinner-label">{label}</span>}
    </div>
  );
}

/** Inline variant – just the ring, no label, no wrapper flex */
export function SpinnerInline({ size = 18 }) {
  return (
    <div
      className="spinner-ring"
      style={{ width: size, height: size, flexShrink: 0 }}
      role="status"
    />
  );
}
