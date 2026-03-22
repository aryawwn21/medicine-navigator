// ─────────────────────────────────────────
// components/Badge/Badge.jsx
// ─────────────────────────────────────────
import './Badge.css';

/**
 * variant: 'green' | 'blue' | 'purple' | 'red' | 'orange' | 'gray'
 */
export default function Badge({ children, variant = 'green', icon, style }) {
  return (
    <span className={`badge badge-${variant}`} style={style}>
      {icon && <i className={`fa-solid ${icon}`} />}
      {children}
    </span>
  );
}
