# Catatan CRUD — Tugas 11 (Full-Stack)

Frontend React yang terintegrasi dengan API `/todos` dari Modul 9 kamu (NestJS + TypeORM + MySQL).
**Tidak ada tabel baru** — pakai tabel `todos` yang sudah ada, karena datanya memang catatan
(`title, description, completed, priority, dueDate`), bukan produk.

## Struktur

```
src/
  api/
    axiosInstance.js      # instance axios + interceptor logging (sama seperti Modul 9)
    notesApi.js           # getNotes/createNote/updateNote/deleteNote/toggleCompleted
  components/
    NoteForm.jsx           # form Add & Edit (di-reuse, prepopulate saat edit)
    NoteList.jsx           # grid catatan + kartu + toggle completed
    SearchFilter.jsx       # input search (judul) & dropdown filter prioritas
    Modal.jsx              # wrapper modal generik
  App.jsx                  # state utama, orkestrasi CRUD, loading & error
  App.css                  # styling
  main.jsx                 # entry point
```

## Cara pakai

1. Copy folder `src/` ini ke project Vite React kamu.
2. Set `.env`:
   ```
   VITE_API_URL=http://localhost:3000
   ```
   Ganti port kalau NestJS kamu jalan di port lain, atau tambahkan `/api` di belakang
   kalau `main.ts` kamu pakai `app.setGlobalPrefix('api')`.
3. `npm install && npm run dev`.

## Endpoint yang dipakai (sudah ada dari Modul 9, tidak perlu backend baru)

| Method | Endpoint      | Fungsi                              |
|--------|----------------|--------------------------------------|
| GET    | `/todos`       | List semua catatan                   |
| POST   | `/todos`       | Tambah catatan baru                  |
| PUT    | `/todos/:id`   | Update catatan (juga untuk toggle `completed`) |
| DELETE | `/todos/:id`   | Hapus catatan                        |

Search (judul) dan filter (prioritas) dilakukan **di frontend** (lihat `App.jsx`,
`useMemo` di `visibleNotes`) supaya tidak bergantung apakah backend `/todos` kamu
sudah mendukung query param `?search=` / `?priority=`. Kalau ternyata backend kamu
sudah support, boleh dipindah ke server side dengan menambahkan `params` di
`getNotes()` — tinggal kabari saya kalau mau disesuaikan.

## Checklist requirement

- ✅ **Reuse form**: `NoteForm` dipakai untuk Add (initialData `null`) dan Edit (initialData = catatan yang dipilih, form otomatis ter-prepopulate, termasuk `dueDate` yang di-slice ke format `YYYY-MM-DD` untuk input date).
- ✅ **POST**: `createNote()` dipanggil dari `App.handleFormSubmit` saat `modalMode === "add"`.
- ✅ **PUT**: `updateNote()` dipanggil saat edit, dan juga dipakai ulang oleh `toggleCompleted()`.
- ✅ **DELETE**: `deleteNote()` dipanggil setelah user konfirmasi di modal hapus.
- ✅ **Refetch pattern**: setiap operasi sukses (add/edit/delete/toggle) memanggil `fetchNotes()` ulang.
- ✅ **Loading state**: `loading` untuk list, `formSubmitting` untuk form, `deleting` untuk hapus, `togglingId` untuk toggle per-kartu.
- ✅ **Error handling**: setiap operasi punya state error sendiri (`error`, `formError`, `deleteError`), pesan diambil dari `toReadableError()` di `notesApi.js` (menangani baik error validasi NestJS berupa array, maupun error jaringan).

## Field mapping ke tampilan

| Field API      | Ditampilkan sebagai                          |
|-----------------|-----------------------------------------------|
| `title`         | Judul kartu                                    |
| `description`   | Deskripsi (fallback "Tidak ada deskripsi")     |
| `priority`      | Badge warna (low = hijau, medium = kuning, high = merah) |
| `dueDate`       | "Tenggat: 10 Jul 2026", ditandai "(lewat)" kalau sudah lewat dan belum selesai |
| `completed`     | Switch toggle "Selesai / Belum selesai"        |
