import { useState, useEffect, useMemo, useCallback } from "react";
import { getNotes, createNote, updateNote, deleteNote, toggleCompleted } from "./api/notesApi";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import SearchFilter from "./components/SearchFilter";
import Modal from "./components/Modal";
import "./App.css";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");

  // modalMode: null | "add" | "edit" -- Add & Edit pakai NoteForm yang sama
  const [modalMode, setModalMode] = useState(null);
  const [editingNote, setEditingNote] = useState(null);
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const [togglingId, setTogglingId] = useState(null);

  // ---- LIST: fetch + refetch pattern ----
  // Ambil semua catatan dari API, search & filter priority dilakukan di
  // frontend supaya tidak bergantung apakah backend support query params.
  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getNotes();
      setNotes(data);
    } catch (err) {
      setError(err.message || "Gagal memuat catatan.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const visibleNotes = useMemo(() => {
    return notes.filter((n) => {
      const matchSearch = search.trim()
        ? n.title.toLowerCase().includes(search.trim().toLowerCase())
        : true;
      const matchPriority = priority ? n.priority === priority : true;
      return matchSearch && matchPriority;
    });
  }, [notes, search, priority]);

  const openAdd = () => { setModalMode("add"); setEditingNote(null); setFormError(""); };
  const openEdit = (n) => { setModalMode("edit"); setEditingNote(n); setFormError(""); };
  const closeModal = () => { setModalMode(null); setEditingNote(null); setFormError(""); };

  // ---- ADD / EDIT (POST / PUT) ----
  async function handleFormSubmit(payload) {
    setFormSubmitting(true);
    setFormError("");
    try {
      if (modalMode === "edit") {
        await updateNote(editingNote.id, payload);
      } else {
        await createNote(payload);
      }
      closeModal();
      await fetchNotes(); // refetch supaya UI ter-update otomatis
    } catch (err) {
      setFormError(err.message || "Operasi gagal, silakan coba lagi.");
    } finally {
      setFormSubmitting(false);
    }
  }

  // ---- DELETE ----
  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteNote(deleteTarget.id);
      setDeleteTarget(null);
      await fetchNotes();
    } catch (err) {
      setDeleteError(err.message || "Gagal menghapus catatan.");
    } finally {
      setDeleting(false);
    }
  }

  // ---- TOGGLE COMPLETED ----
  async function handleToggle(note) {
    setTogglingId(note.id);
    setError("");
    try {
      await toggleCompleted(note);
      await fetchNotes();
    } catch (err) {
      setError(err.message || "Gagal mengubah status selesai.");
    } finally {
      setTogglingId(null);
    }
  }

  return (
    <div className="app">
      <div className="header">
        <div>
          <p className="eyebrow">Tugas 11 &middot; Full-Stack CRUD</p>
          <h1>Catatan Manager</h1>
          <p>Kelola catatan/todo: tambah, ubah, hapus, dan atur status selesai.</p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>+ Tambah Catatan</button>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        priority={priority}
        onPriorityChange={setPriority}
      />

      {error && (
        <div className="banner banner-error">
          <span>{error}</span>
          <button onClick={() => setError("")}>&times;</button>
        </div>
      )}

      <NoteList
        notes={visibleNotes}
        loading={loading}
        onEdit={openEdit}
        onDeleteRequest={setDeleteTarget}
        onToggle={handleToggle}
        togglingId={togglingId}
      />

      {modalMode && (
        <Modal onClose={closeModal} closeable={!formSubmitting}>
          <h2>{modalMode === "edit" ? "Edit Catatan" : "Tambah Catatan"}</h2>
          <p className="sub">
            {modalMode === "edit" ? `Mengubah data "${editingNote.title}"` : "Isi form untuk menambah catatan baru."}
          </p>
          <NoteForm
            initialData={modalMode === "edit" ? editingNote : null}
            onSubmit={handleFormSubmit}
            onCancel={closeModal}
            submitting={formSubmitting}
            submitError={formError}
          />
        </Modal>
      )}

      {deleteTarget && (
        <Modal onClose={() => setDeleteTarget(null)} closeable={!deleting}>
          <h2>Hapus Catatan?</h2>
          <p>
            Yakin ingin menghapus <strong>{deleteTarget.title}</strong>? Tindakan ini tidak dapat dibatalkan.
          </p>
          {deleteError && <div className="banner banner-error"><span>{deleteError}</span></div>}
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setDeleteTarget(null)} disabled={deleting}>
              Batal
            </button>
            <button className="btn btn-danger" onClick={handleDeleteConfirm} disabled={deleting}>
              {deleting ? "Menghapus..." : "Hapus"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
