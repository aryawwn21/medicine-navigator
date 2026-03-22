// ─────────────────────────────────────────
// components/Toast/Toast.jsx
// ─────────────────────────────────────────
import { useApp } from '../../context/AppContext';
import './Toast.css';

const CONFIG = {
  success: { icon: 'fa-circle-check',       color: 'var(--accent)',  cls: 'toast-success' },
  error:   { icon: 'fa-circle-xmark',        color: 'var(--danger)',  cls: 'toast-error'   },
  info:    { icon: 'fa-circle-info',          color: 'var(--accent2)', cls: 'toast-info'    },
  warning: { icon: 'fa-triangle-exclamation', color: 'var(--warn)',    cls: 'toast-warning' },
};

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const { icon, color, cls } = CONFIG[toast.type] || CONFIG.info;

  return (
    <div className={`toast ${cls}`} role="status" aria-live="polite">
      <i className={`fa-solid ${icon} toast-icon`} style={{ color }} />
      <span className="toast-msg">{toast.message}</span>
    </div>
  );
}
