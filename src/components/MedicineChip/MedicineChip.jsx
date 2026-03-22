// ─────────────────────────────────────────
// components/MedicineChip/MedicineChip.jsx
// ─────────────────────────────────────────
import './MedicineChip.css';

export default function MedicineChip({ label, selected, onClick }) {
  return (
    <button
      className={`med-chip ${selected ? 'med-chip-selected' : ''}`}
      onClick={onClick}
      type="button"
    >
      <i className="fa-solid fa-pills" />
      {label}
    </button>
  );
}
