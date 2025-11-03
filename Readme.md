# Express JWT Authentication API

Proyek ini adalah implementasi sistem autentikasi menggunakan JSON Web Token (JWT) dengan Node.js dan Express.js. JWT digunakan untuk memastikan bahwa hanya pengguna terdaftar yang dapat mengakses endpoint tertentu dalam aplikasi, menjadikannya komponen penting untuk otorisasi dan keamanan API.

---

## 🚀 Konsep Dasar

-   **Framework**: Express.js
-   **Database**: MySQL dengan driver `mysql2`
-   **Arsitektur**: Model-View-Controller (MVC) untuk memisahkan logika bisnis, interaksi database, dan routing.
-   **Middleware**:
    -   **Logger**: Mencatat setiap request yang masuk ke server.
    -   **Validator**: Memvalidasi data yang masuk pada endpoint `POST` dan `PUT`.
    -   **Error Handler**: Menangani semua error server secara terpusat.
-   **Konfigurasi Lingkungan**: Menggunakan file `.env` untuk menyimpan kredensial database dan konfigurasi port secara aman.
-   **Development Tools**: Menggunakan `nodemon` untuk *hot-reloading* server selama proses pengembangan.

---

## 📁 Struktur Folder

Proyek ini mengadopsi struktur folder berbasis MVC untuk memastikan kode tetap bersih, mudah dikelola, dan skalabel.

```
pwt25-mini-project/
├── config/
│   └── database.js         # Konfigurasi koneksi database (connection pool)
├── controllers/
│   └── bookController.js   # Logika bisnis untuk setiap endpoint
├── middleware/
│   ├── errorHandler.js     # Middleware penanganan error
│   ├── logger.js           # Middleware pencatat request
│   └── validateBook.js     # Middleware validasi data buku
├── models/
│   └── bookModel.js        # Fungsi untuk interaksi dengan tabel 'books' di database
├── routes/
│   └── bookRoutes.js       # Definisi semua rute/endpoint API
├── screenshots/
│   └── ...                 # Kumpulan screenshot pengujian Postman
├── .env                    # File konfigurasi (kredensial DB, port)
├── .gitignore              # Mengabaikan node_modules dan .env
├── index.js                # Titik masuk utama aplikasi (entry point)
└── package.json            # Daftar dependensi dan skrip proyek
```

---

## 🛠️ Panduan Instalasi & Setup

Untuk menjalankan proyek ini di lingkungan lokal, ikuti langkah-langkah berikut:

1.  **Clone repository ini:**
    ```bash
    git clone [https://github.com/NAMA_USER_ANDA/pwt25-mini-project.git](https://github.com/NAMA_USER_ANDA/pwt25-mini-project.git)
    cd pwt25-mini-project
    ```

2.  **Install semua dependensi:**
    ```bash
    npm install
    ```

3.  **Setup Database:**
    -   Pastikan Anda memiliki server MySQL yang berjalan (misalnya dari XAMPP).
    -   Buat database baru dengan nama `book_api_db`.
    -   Jalankan query SQL berikut untuk membuat tabel `books`:
        ```sql
        CREATE TABLE books (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            author VARCHAR(255) NOT NULL,
            `year` INT,
            price INT NOT NULL,
            stock INT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        ```

4.  **Konfigurasi Environment Variable:**
    -   Buat file `.env` di direktori utama.
    -   Salin konten di bawah ini ke dalam file `.env` dan sesuaikan jika perlu.
        ```env
        DB_HOST=localhost
        DB_USER=root
        DB_PASSWORD=
        DB_NAME=book_api_db
        PORT=5000
        ```

5.  **Jalankan Server:**
    ```bash
    npm run dev
    ```
    Server akan berjalan di `http://localhost:5000`.

---

## Endpoints API

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `POST` | `/books` | Menambahkan data buku baru. |
| `GET` | `/books` | Mengambil semua data buku. |
| `GET` | `/books/:id` | Mengambil satu data buku berdasarkan ID. |
| `PUT` | `/books/:id` | Memperbarui data buku berdasarkan ID. |
| `DELETE` | `/books/:id` | Menghapus data buku berdasarkan ID. |

---

## 📸 Hasil Pengujian Postman

Berikut adalah dokumentasi hasil pengujian untuk setiap endpoint.

**1. POST - Berhasil Membuat Buku Baru**
![Create Book](./ss/POST.jpeg)

**2. GET by ID - Berhasil Menampilkan Buku Baru**
![Get Book by ID](./ss/GET_ID.jpeg)

**3. PUT - Berhasil Memperbarui Data Buku**
![Update Book](./ss/PUT.jpeg)

**4. DELETE - Berhasil Menghapus Buku**
![Delete Book](./ss/DELETE.jpeg)

**5. GET All - Memastikan Buku Telah Terhapus**
![Get All Books](./ss/GET.jpeg)

**6. Uji Validasi - Gagal Membuat Buku Tanpa `title`**
![Validation Error](./ss/VALIDATE.jpeg)