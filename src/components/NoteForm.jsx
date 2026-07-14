import { useState } from "react";

const PRIORITIES = ["low", "medium", "high"];

const emptyForm = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
  completed: false,
};

// Dipakai untuk Add DAN Edit (komponen di-reuse):
// - initialData null       -> mode "Add" (form kosong)
// - initialData berisi obj -> mode "Edit" (form prepopulate)
export default function NoteForm({ initialData, onSubmit, onCancel, submitting, submitError }) {
  const isEdit = Boolean(initialData);
  const [form, setForm] = useState(
    initialData
      ? {
          title: initialData.title ?? "",
          description: initialData.description ?? "",
          priority: initialData.priority ?? "medium",
          dueDate: initialData.dueDate ? initialData.dueDate.slice(0, 10) : "",
          completed: Boolean(initialData.completed),
        }
      : emptyForm
  );
  const [errors, setErrors] = useState({});

  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  function validate() {
    const e = {};
    if (!form.title?.trim()) e.title = "Judul catatan wajib diisi.";
    if (!form.priority) e.priority = "Prioritas wajib dipilih.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    if (!validate()) return;
    onSubmit({
      title: form.title.trim(),
      description: form.description?.trim() || null,
      priority: form.priority,
      dueDate: form.dueDate || null,
      completed: form.completed,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <div className={`field ${errors.title ? "has-error" : ""}`}>
        <label>Judul Catatan</label>
        <input
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          placeholder="mis. Belajar TypeORM"
        />
        {errors.title && <div className="field-error">{errors.title}</div>}
      </div>

      <div className="field">
        <label>Deskripsi</label>
        <textarea
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          placeholder="Detail catatan (opsional)..."
        />
      </div>

      <div style={{ display: "flex", gap: 12 }}>
        <div className={`field ${errors.priority ? "has-error" : ""}`} style={{ flex: 1 }}>
          <label>Prioritas</label>
          <select value={form.priority} onChange={(e) => update("priority", e.target.value)}>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          {errors.priority && <div className="field-error">{errors.priority}</div>}
        </div>
        <div className="field" style={{ flex: 1 }}>
          <label>Jatuh Tempo</label>
          <input type="date" value={form.dueDate} onChange={(e) => update("dueDate", e.target.value)} />
        </div>
      </div>

      <div className="field checkbox-row">
        <input
          type="checkbox"
          id="completed"
          checked={form.completed}
          onChange={(e) => update("completed", e.target.checked)}
        />
        <label htmlFor="completed" style={{ margin: 0 }}>Sudah selesai (completed)</label>
      </div>

      {submitError && <div className="banner banner-error"><span>{submitError}</span></div>}

      <div className="modal-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>
          Batal
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah Catatan"}
        </button>
      </div>
    </form>
  );
}
