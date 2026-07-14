import axiosInstance from './axiosInstance'

// Mengubah error axios jadi Error biasa dengan pesan yang enak dibaca.
function toReadableError(error) {
  if (error.response) {
    const { data, status } = error.response
    // NestJS ValidationPipe biasanya mengirim message berupa array string
    const message = Array.isArray(data?.message)
      ? data.message.join(', ')
      : data?.message || data?.error || `Request gagal dengan status ${status}`
    return new Error(message)
  }
  if (error.request) {
    return new Error('Tidak ada respons dari server. Pastikan API menyala.')
  }
  return new Error(error.message || 'Terjadi kesalahan yang tidak diketahui.')
}

// GET /todos — mengambil semua catatan
// (filter search & priority dilakukan di frontend, lihat App.jsx)
export const getNotes = async () => {
  try {
    const response = await axiosInstance.get('/todos')
    return response.data
  } catch (error) {
    throw toReadableError(error)
  }
}

// POST /todos — menambah catatan baru
export const createNote = async (payload) => {
  try {
    const response = await axiosInstance.post('/todos', payload)
    return response.data
  } catch (error) {
    throw toReadableError(error)
  }
}

// PUT /todos/:id — update catatan (juga dipakai untuk toggle completed)
export const updateNote = async (id, payload) => {
  try {
    const response = await axiosInstance.put(`/todos/${id}`, payload)
    return response.data
  } catch (error) {
    throw toReadableError(error)
  }
}

// DELETE /todos/:id — menghapus catatan
export const deleteNote = async (id) => {
  try {
    await axiosInstance.delete(`/todos/${id}`)
    return id
  } catch (error) {
    throw toReadableError(error)
  }
}

// Toggle completed cukup kirim field completed saja — JANGAN spread seluruh
// objek note, karena field seperti id/createdAt/updatedAt bukan bagian dari
// UpdateTodoDto dan akan ditolak kalau backend pakai whitelist validation.
export const toggleCompleted = async (note) => {
  return updateNote(note.id, { completed: !note.completed })
}
