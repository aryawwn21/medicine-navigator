// ─────────────────────────────────────────
// components/StatBox/StatBox.jsx
// ─────────────────────────────────────────
import './StatBox.css';

/**
 * color: 'green' | 'blue' | 'purple' | 'orange' | 'red'
 */
export default function StatBox({ icon, value, label, color = 'green', trend }) {
  return (
    <div className={`stat-box stat-box-${color}`}>
      <div className="stat-box-icon">
        <i className={`fa-solid ${icon}`} />
      </div>
      <div className="stat-box-value">{value}</div>
      <div className="stat-box-label">{label}</div>
      {trend !== undefined && (
        <div className={`stat-box-trend ${trend >= 0 ? 'up' : 'down'}`}>
          <i className={`fa-solid fa-arrow-trend-${trend >= 0 ? 'up' : 'down'}`} />
          {Math.abs(trend)}% this week
        </div>
      )}
      <div className="stat-box-glow" />
    </div>
  );
}
