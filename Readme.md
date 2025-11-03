# Express JWT Authentication API

Proyek ini adalah implementasi sistem autentikasi menggunakan JSON Web Token (JWT) dengan Node.js dan Express.js. JWT digunakan untuk memastikan bahwa hanya pengguna terdaftar yang dapat mengakses endpoint tertentu dalam aplikasi, menjadikannya komponen penting untuk otorisasi dan keamanan API.

---

## 🚀 Konsep Dasar

**JSON Web Token (JWT)**

JWT adalah sebuah token berbentuk string yang ringkas dan aman untuk otentikasi dan pertukaran informasi. Token ini membawa data dalam format JSON dan ditandatangani secara digital untuk menjaga integritasnya. JWT terdiri dari tiga bagian yang dipisahkan oleh tanda titik (.):

-   **Header**: Berisi informasi tentang algoritma enkripsi (alg) dan tipe token (typ).
-   **Payload**: Memuat data klaim pengguna (disebut claims), seperti ID, username, atau role.
-   **Signature**: Merupakan hasil enkripsi dari Header, Payload, dan sebuah secret key untuk memastikan bahwa token tidak dapat dipalsukan atau dimodifikasi.

**Bcrypt**

Bcrypt adalah library yang digunakan untuk hashing password. Ini memastikan password pengguna disimpan dengan aman di dalam database dengan mengubahnya menjadi hash yang unik dan dienkripsi, bahkan untuk password yang sama, berkat penggunaan salt.

## 💻 Teknologi yang Digunakan
-   **Node.js**: Lingkungan eksekusi JavaScript di sisi server.
-   **Express.js**: Framework web minimalis untuk Node.js.
-   **MySQL2**: Driver MySQL untuk Node.js yang lebih cepat dan mendukung prepared statements.
-   **JSON Web Token (jsonwebtoken)**: Library untuk membuat dan memverifikasi token JWT.
-   **Bcrypt**: Library untuk hashing password.
-   **Dotenv**: Modul untuk memuat variabel lingkungan dari file .env.

---

## 📁 Struktur Folder

Proyek ini memiliki struktur folder proyek diatur untuk memisahkan setiap komponen sesuai dengan fungsinya (controllers, middleware, routes).

```
.
├── src
│   ├── controllers
│   │   └── authController.js    # Logika untuk registrasi dan login
│   ├── middleware
│   │   └── authMiddleware.js    # Middleware untuk verifikasi token JWT
│   ├── routes
│   │   └── authRoutes.js        # Definisi endpoint untuk autentikasi
│   └── app.js                   # Konfigurasi utama Express
├── .env                         # File konfigurasi (kredensial DB, secret key)
├── server.js                    # Titik masuk utama aplikasi (entry point)
└── user.sql                     # Skrip SQL untuk setup database dan tabel
```

---

## 🛠️ Instalasi dan Setup

Untuk menjalankan proyek ini di lingkungan lokal, ikuti langkah-langkah berikut:

1.  **Clone repository:**
    ```bash
    git clone [https://github.com/NAMA_USER_ANDA/pwt25-mini-project.git](https://github.com/NAMA_USER_ANDA/pwt25-mini-project.git)
    cd pwt25-mini-project
    ```

2.  **Install Dependensi:**
    ```bash
    npm install express mysql2 jsonwebtoken bcrypt dotenv
    ```

3.  **Setup Database:**
    -   Pastikan server MySQL Anda berjalan.
    -   Jalankan query dari file user.sql untuk membuat database jwt_auth_db dan tabel users.


4.  **Setup Environment Variables:**
    -   Buat file baru bernama .env di direktori root proyek.
    -   Isi file tersebut dengan konfigurasi berikut, sesuaikan dengan environment Anda:
        ```env
        PORT=3000
        DB_HOST=localhost
        DB_USER=root
        DB_PASSWORD=
        DB_NAME=jwt_auth_db
        JWT_SECRET=pwl
        ```
    
    Penting: JWT_SECRET adalah kunci rahasia yang digunakan untuk menandatangani token. Gunakan nilai yang kuat dan unik untuk lingkungan produksi.

5.  **Jalankan Server:**
    ```bash
    npm run dev
    ```
    Server akan berjalan di `http://localhost:3000`.

---

## 🔄 Alur Kerja Autentikasi

1.  **Registrasi/Login:** Pengguna mengirimkan username dan password.

2.  **Verifikasi Server:** Server memverifikasi kredensial yang diberikan. Untuk login, server akan membandingkan hash password di database dengan password yang dikirim.

3.  **Pembuatan Token:** Jika valid, server akan membuat sebuah JWT yang berisi data pengguna (misalnya ID dan username) dan mengirimkannya kembali ke klien.


4.  **Penyimpanan Token:** Klien (misalnya browser atau aplikasi mobile) menyimpan token ini (di localStorage, cookie, atau memori).

5.  **Akses Endpoint Terlindungi:** Untuk setiap request ke endpoint yang dilindungi, klien akan menyertakan token pada header Authorization dengan format Bearer <token>.

6.  **Verifikasi Middleware:** Sebuah middleware di sisi server akan mencegat request, memverifikasi validitas token JWT. Jika token valid, akses ke endpoint akan diberikan. Jika tidak, server akan merespons dengan status error (misalnya 401 Unauthorized).

---

## 📖 Dokumentasi API

### Halaman Utama:

- **Endpoint:** `/`  
- **Metode:** `GET`  
- **Deskripsi:** MMenampilkan pesan selamat datang, menandakan server berjalan dengan baik.

- **Body Request:**
    ```
    http://localhost:3000
    ```

- **Dokumentasi:** 
![Halaman Utama](./laragon.jpeg)
![Halaman Utama](./get.jpeg)

### Registrasi Pengguna:

- **Endpoint:** `/register`  
- **Metode:** `POST`  
- **Deskripsi:** Mendaftarkan pengguna baru ke dalam sistem.  

- **Body Request:**
    ```json
    {
    "username": "nyxnna",
    "password": "123123"
    }
    ```

- **Dokumentasi:** 
![Registrasi Pengguna](./post_regis.jpeg)

### Login Pengguna:

- **Endpoint:** `/login`  
- **Metode:** `POST`  
- **Deskripsi:** Mengautentikasi pengguna dan mengembalikan token JWT jika berhasil.

- **Body Request:**
    ```json
    {
    "username": "nyxnna",
    "password": "123123"
    }
    ```

- **Dokumentasi:**
![Login Pengguna](./post_login.jpeg)

### Mengakses Profil (Endpoint Terlindungi):

- **Endpoint:** `/api/auth/profile`  
- **Metode:** `GET`  
- **Deskripsi:** Mengakses data profil pengguna yang dilindungi. Memerlukan token JWT pada header Authorization.

- **Body Request:**
    ```Bearer
    <token>
    ```

- **Dokumentasi:**
![Mengakses Profil](./get_profile.jpeg)