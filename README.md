# Movie App Backend API

Ini adalah RESTful API untuk aplikasi Movie App, dibangun menggunakan **Node.js**, **Express.js**, dan **MySQL**. Aplikasi ini mencakup dua fitur utama:
1. **My List API** (`/api/my-list`): Mengelola daftar tontonan (wishlist/watched) milik user.
2. **Movies API** (`/movies`, `/movie`): Mengelola katalog data film.

## Fitur Utama
- **Auto-Migration**: Tidak perlu import skema SQL secara manual. Aplikasi akan otomatis membuat database `movie_app` dan tabel-tabel yang diperlukan (jika belum ada) setiap kali server dijalankan.
- **RESTful Endpoints**: Struktur endpoint sesuai dengan standar REST untuk manipulasi data CRUD (Create, Read, Update, Delete).

---

## Prasyarat (Prerequisites)

Sebelum menginstal dan menjalankan aplikasi ini, pastikan Anda telah memasang:
- **Node.js** (Disarankan versi LTS, v18 atau v20+)
- **MySQL Server** (Pastikan berjalan di port 3306 atau sesuaikan dengan konfigurasi Anda)
- **Postman** (Opsional, untuk mengetes API menggunakan koleksi yang disediakan)

---

## Instalasi & Cara Menjalankan Server

Ikuti langkah-langkah di bawah ini untuk menjalankan backend di komputer Anda secara lokal:

### 1. Buka Terminal & Masuk ke Folder Project
Pastikan Anda berada di dalam folder `back-end_movie-app`.

### 2. Install Dependensi (Library)
Jalankan perintah berikut untuk mengunduh package yang diperlukan (seperti Express, MySQL2, Cors, Dotenv, dll):
```bash
npm install
```

### 3. Konfigurasi Environment Variables (`.env`)
Aplikasi ini membutuhkan kredensial database. Buat sebuah file bernama `.env` di folder root (selevel dengan `package.json`) dan isi dengan konfigurasi MySQL Anda:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=password_mysql_anda  # Ubah sesuai dengan password root MySQL Anda
DB_NAME=movie_app
PORT=5000
```
> **Catatan:** Ganti `password_mysql_anda` dengan password database lokal Anda. Jika MySQL Anda tidak memakai password, biarkan baris tersebut kosong: `DB_PASSWORD=`.

### 4. Jalankan Server
Jalankan server dalam mode *development* (otomatis me-restart server ketika ada perubahan kode):
```bash
npm run dev
```

Jika berhasil, Anda akan melihat output di terminal seperti ini:
```text
Database 'movie_app' siap digunakan.
Database migration (daftar_saya table) completed successfully.
Database migration (movies table) completed successfully.
Server is running on port 5000
```

---

## Cara Mengetes API (Menggunakan Postman)

Aplikasi ini dilengkapi dengan file **Postman Collection** (`movie-app.postman_collection.json`) untuk mempermudah pengetesan.

1. Buka aplikasi **Postman**.
2. Klik tombol **Import** di kiri atas.
3. Pilih file `movie-app.postman_collection.json` dari dalam folder project ini.
4. Akan muncul koleksi baru bernama **"Movie App Automated Tests"**.

Di dalam koleksi tersebut, Anda bisa mengetes API secara berurutan. ID film dan list akan **otomatis tersimpan secara dinamis** dalam memori Postman saat Anda melakukan metode `POST`, sehingga Anda tidak akan mendapatkan error "Data tidak ditemukan" saat mencoba `GET`, `PATCH`, atau `DELETE`.

---

## Daftar Endpoint (API Documentation)

### 1. Daftar Film (Movies)
- **GET** `/movies` - Mengambil semua data film.
- **POST** `/movie` - Menambahkan film baru. *(Body: title, genre, year)*
- **PATCH** `/movie/:id` - Memperbarui data film spesifik.
- **GET** `/movie/:id` - Mengambil detail satu film berdasarkan ID-nya.
- **DELETE** `/movie/:id` - Menghapus film berdasarkan ID.

### 2. Daftar Saya (My List)
- **GET** `/api/my-list/:userId` - Mengambil semua daftar tontonan milik satu User ID.
- **POST** `/api/my-list` - Menambah film ke dalam daftar pribadi user. *(Body: userId, contentId, contentType, status)*
- **PATCH** `/api/my-list/:listId` - Mengubah status film dalam list (misal dari `wishlist` ke `watched`).
- **DELETE** `/api/my-list/:listId` - Menghapus film dari daftar pribadi.

---

*Dibuat untuk keperluan backend Movie App.*
