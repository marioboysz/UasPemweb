# Task Manager Kelompok

Aplikasi Manajemen Tugas Kelompok (Task Management Web App) berbasis kanban board (Belum Dikerjakan / Sedang Dikerjakan / Selesai) dengan fitur CRUD penuh.

## Tools & Teknologi
- **Backend:** Node.js + Express.js
- **Frontend:** HTML, CSS, JavaScript (vanilla, tanpa framework)
- **Database:** file JSON (`data/tasks.json`) — ringan, tanpa perlu instalasi database terpisah

## Arsitektur / Alur Kerja
```
Browser (index.html + script.js)
        │  fetch() -> REST API (JSON)
        ▼
Express Server (server.js)
        │  baca/tulis
        ▼
data/tasks.json  (database)
```
Frontend memanggil endpoint REST `/api/tasks` untuk operasi CRUD. Server membaca/menulis data ke file `data/tasks.json` sebagai penyimpanan sederhana yang persisten selama server berjalan.

## Fitur (CRUD)
| Aksi | Method | Endpoint |
|---|---|---|
| Create | POST | `/api/tasks` |
| Read (semua) | GET | `/api/tasks` |
| Read (satu) | GET | `/api/tasks/:id` |
| Update | PUT | `/api/tasks/:id` |
| Delete | DELETE | `/api/tasks/:id` |

Fitur tambahan: papan kanban 3 kolom (status tugas), form modal tambah/edit, validasi judul wajib diisi, tampilan penanggung jawab & deadline.

## Cara Menjalankan di VS Code
1. Buka folder project ini di VS Code.
2. Buka terminal (Ctrl+`) lalu jalankan:
   ```bash
   npm install
   npm start
   ```
3. Buka browser ke `http://localhost:3000`.

## Cara Upload ke GitHub
```bash
git init
git add .
git commit -m "Initial commit - Task Manager Kelompok"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

## Cara Deploy (contoh: Railway / Render)
1. Push project ke GitHub (lihat langkah di atas).
2. Buat akun di [Render](https://render.com) atau [Railway](https://railway.app).
3. Pilih **New Web Service** → hubungkan repository GitHub kamu.
4. Isi konfigurasi:
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Deploy. Setelah selesai, aplikasi bisa diakses lewat URL publik yang diberikan (misal `https://nama-app.onrender.com`).

> Catatan: layanan ini punya free tier yang cukup untuk keperluan tugas kuliah/demo.

## Struktur Folder
```
task-manager/
├── data/
│   └── tasks.json      # database sederhana
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js            # backend + REST API
├── package.json
└── README.md
```

## Untuk Presentasi
- **Latar belakang:** kelompok sering kesulitan melacak siapa mengerjakan apa dan progresnya sampai mana → dibuat aplikasi papan tugas sederhana.
- **Tujuan:** memudahkan tim mencatat, memperbarui status, dan memantau tugas secara real-time lewat browser.
- **Demo CRUD:** tambah tugas baru (Create) → tampil di kolom sesuai status (Read) → klik Edit untuk ubah status/isi (Update) → klik Hapus untuk menghapus (Delete).
