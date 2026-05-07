# To-Do List App

Aplikasi to-do list sederhana menggunakan Laravel sebagai backend API dan Next.js untuk frontend.

## Tech Stack

- Backend: Laravel 13 (PHP 8.3)
- Frontend: Next.js 16 + DaisyUI
- Database: MySQL

## Fitur

- Tambah, edit, hapus tugas
- Tandai tugas selesai/belum selesai
- Filter tugas (Semua, Aktif, Selesai)
- Notifikasi toast saat berhasil tambah/edit/hapus

## Cara Setup

### Backend (Laravel)

```bash
cd todo-app
composer install
cp .env.example .env
php artisan key:generate
```


Lalu jalankan migration dan server:

```bash
php artisan migrate
php artisan serve
```

Backend akan jalan di `http://localhost:8000`.

### Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Frontend akan jalan di `http://localhost:3000`.

## API Endpoints

| Method | URL | Keterangan |
|--------|-----|------------|
| GET | /api/tasks | Ambil semua task |
| POST | /api/tasks | Buat task baru |
| PUT | /api/tasks/{id} | Update task |
| DELETE | /api/tasks/{id} | Hapus task |

### Contoh Request Body (POST /api/tasks)

```json
{
  "title": "Belajar Laravel",
  "description": "Belajar bikin API"
}
```

## Struktur Project

```
sru-task/
├── todo-app/       # Laravel backend
│   ├── app/
│   ├── routes/
│   └── database/
├── frontend/       # Next.js frontend
│   └── app/
└── README.md
```
