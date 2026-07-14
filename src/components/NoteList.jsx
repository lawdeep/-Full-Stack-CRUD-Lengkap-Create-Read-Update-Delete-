const PRIORITY_LABEL = { low: "Rendah", medium: "Sedang", high: "Tinggi" };

function formatDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function isOverdue(dueDate, completed) {
  if (!dueDate || completed) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(dueDate) < today;
}

function NoteCard({ note, onEdit, onDeleteRequest, onToggle, togglingId }) {
  const isToggling = togglingId === note.id;
  const overdue = isOverdue(note.dueDate, note.completed);

  return (
    <div className={`card ${note.completed ? "unavailable" : ""}`}>
      <div className="card-top">
        <h3 className="card-name">{note.title}</h3>
        <span className={`badge badge-cat priority-${note.priority}`}>
          {PRIORITY_LABEL[note.priority] || note.priority}
        </span>
      </div>
      <p className="card-desc">{note.description || "Tidak ada deskripsi."}</p>
      <div className="card-meta">
        <span className={`stock ${overdue ? "low" : ""}`}>
          {note.dueDate ? `Tenggat: ${formatDate(note.dueDate)}${overdue ? " (lewat)" : ""}` : "Tanpa tenggat"}
        </span>
      </div>
      <div className="avail-row">
        <span className={`avail-label ${note.completed ? "on" : "off"}`}>
          {note.completed ? "Selesai" : "Belum selesai"}
        </span>
        <button
          className={`switch ${note.completed ? "on" : ""}`}
          onClick={() => onToggle(note)}
          disabled={isToggling}
          title="Toggle status selesai"
        />
      </div>
      <div className="card-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => onEdit(note)}>Edit</button>
        <button className="btn btn-danger btn-sm" onClick={() => onDeleteRequest(note)}>Hapus</button>
      </div>
    </div>
  );
}

export default function NoteList({ notes, loading, onEdit, onDeleteRequest, onToggle, togglingId }) {
  if (loading) {
    return (
      <div className="loading-row">
        <div className="spinner" /> Memuat catatan...
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="empty">
        Tidak ada catatan yang cocok. Coba ubah pencarian/filter, atau tambah catatan baru.
      </div>
    );
  }

  return (
    <div className="grid">
      {notes.map((n) => (
        <NoteCard
          key={n.id}
          note={n}
          onEdit={onEdit}
          onDeleteRequest={onDeleteRequest}
          onToggle={onToggle}
          togglingId={togglingId}
        />
      ))}
    </div>
  );
}
