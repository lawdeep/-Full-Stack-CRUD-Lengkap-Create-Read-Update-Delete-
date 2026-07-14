const PRIORITIES = ["low", "medium", "high"];
const PRIORITY_LABEL = { low: "Rendah", medium: "Sedang", high: "Tinggi" };

export default function SearchFilter({ search, onSearchChange, priority, onPriorityChange }) {
  return (
    <div className="toolbar">
      <input
        placeholder="Cari judul catatan..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select value={priority} onChange={(e) => onPriorityChange(e.target.value)}>
        <option value="">Semua Prioritas</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>{PRIORITY_LABEL[p]}</option>
        ))}
      </select>
    </div>
  );
}
