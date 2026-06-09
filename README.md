# 📱 E-VOTING SYSTEM - Sistem Pemilihan Ketua Himpunan

Aplikasi web untuk pemilihan ketua himpunan secara digital dengan keamanan dan transparansi.

## 📋 Fitur Utama

✅ **Untuk Pemilih:**
- Verifikasi NIM
- Pemilihan calon ketua
- Notifikasi real-time
- Jaminan suara hanya dapat diberikan sekali

✅ **Untuk Admin:**
- Dashboard statistik voting
- Kelola daftar calon
- Kelola daftar pemilih
- Lihat hasil real-time
- Reset voting jika diperlukan

✅ **Untuk Publik:**
- Lihat hasil voting real-time
- Update otomatis setiap 5 detik

## 🛠️ Persyaratan Sistem

Sebelum menjalankan aplikasi, pastikan Anda sudah menginstall:

- **Python 3.12 atau 3.13** - Unduh dari https://www.python.org/downloads/ (Python 3.14 tidak kompatibel dengan Flask 2.3.0/Werkzeug 2.3.0)
- **pip** (biasanya sudah terinstall dengan Python)
- **Git** (opsional, untuk clone repository)

## 📁 Struktur Project

```
E-Voting/
├── app.py                 # File utama aplikasi Flask
├── requirements.txt       # Daftar package yang diperlukan
├── voting_system.db       # Database SQLite (akan dibuat otomatis)
├── templates/
│   ├── index.html        # Halaman voting
│   ├── admin.html        # Panel admin
│   └── results.html      # Halaman hasil voting
└── static/
    ├── css/
    │   └── style.css     # File styling
    └── js/
        ├── main.js       # JavaScript untuk halaman voting
        ├── admin.js      # JavaScript untuk admin panel
        └── results.js    # JavaScript untuk halaman hasil
```

## 🚀 Cara Menjalankan Aplikasi (LANGKAH DEMI LANGKAH)

### LANGKAH 1: Buka Command Prompt / PowerShell

1. Tekan `Win + R` pada keyboard Anda
2. Ketik `cmd` atau `powershell` dan tekan Enter
3. Command Prompt/PowerShell akan terbuka

### LANGKAH 2: Navigasi ke Folder Project

```bash
cd "C:\Users\themr\OneDrive\Tugas RPL\E-Voting"
```

**Penjelasan:**
- Perintah `cd` digunakan untuk berpindah folder
- Gunakan tanda kutip jika ada spasi dalam path

### LANGKAH 3: Buat Virtual Environment (Opsional tapi Recommended)

Virtual environment adalah folder terisolasi untuk project ini agar tidak mengganggu Python yang lain.

```bash
python -m venv venv
```

**Aktivasi Virtual Environment:**

Untuk Windows (cmd):
```bash
venv\Scripts\activate
```

Untuk Windows (PowerShell):
```bash
venv\Scripts\Activate.ps1
```

**Jika ada error di PowerShell**, jalankan ini terlebih dahulu:
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Setelah aktivasi, Anda akan melihat `(venv)` di awal command line.

### LANGKAH 4: Install Package yang Diperlukan

```bash
pip install -r requirements.txt
```

**Penjelasan:**
- Perintah ini akan install Flask dan package lainnya
- Tunggu sampai selesai (bisa memakan waktu 1-5 menit)

### LANGKAH 5: Jalankan Aplikasi

```bash
python app.py
```

**Output yang Anda lihat:**
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

**Artinya aplikasi sudah berjalan!** 🎉

### LANGKAH 6: Akses Aplikasi

Buka browser Anda (Chrome, Firefox, Edge, dll) dan akses:

**http://localhost:5000**

atau

**http://127.0.0.1:5000**

Jika tidak muncul, salin URL dari output di command prompt.

## 📝 Panduan Penggunaan

### Sebagai Pemilih:

1. **Buka halaman utama** - http://localhost:5000
2. **Masukkan NIM Anda** di form verifikasi
3. **Pilih satu calon** yang Anda inginkan
4. **Klik "Submit Suara"** dan konfirmasi
5. **Selesai!** Anda akan melihat pesan sukses

### Sebagai Admin:

1. **Buka panel admin** - http://localhost:5000/admin
2. **Login dengan:**
   - Username: `admin`
   - Password: `admin123`
   
   *(Anda bisa mengganti ini di `app.py` untuk keamanan yang lebih baik)*

3. **Menu Admin:**
   - **Dashboard** - Lihat statistik voting
   - **Kelola Calon** - Tambah, edit, hapus calon
   - **Kelola Pemilih** - Tambah, hapus pemilih
   - **Hasil Voting** - Lihat hasil real-time
   - **Pengaturan** - Reset voting (hati-hati!)

### Melihat Hasil Voting:

1. **Buka** - http://localhost:5000/results
2. Hasil akan ditampilkan dalam chart bar dan tabel
3. Halaman otomatis update setiap 5 detik

## 🗄️ Data Test (Sample Data)

Untuk testing, Anda perlu menambahkan:

1. **Calon Ketua:**
   - Buka Admin Panel
   - Ke menu "Kelola Calon"
   - Tambah beberapa calon misalnya:
     - Nomor 1: "Budi Santoso" - "Visi misi saya..."
     - Nomor 2: "Siti Nurhaliza" - "Visi misi saya..."
     - Nomor 3: "Ahmad Wijaya" - "Visi misi saya..."

2. **Daftar Pemilih:**
   - Ke menu "Kelola Pemilih"
   - Tambah pemilih misalnya:
     - NIM: "2021001", Nama: "John Doe"
     - NIM: "2021002", Nama: "Jane Smith"
     - NIM: "2021003", Nama: "Bob Wilson"
   - Dan seterusnya...

3. **Testing Voting:**
   - Buka halaman utama (http://localhost:5000)
   - Masukkan NIM pemilih yang sudah ditambahkan
   - Pilih calon dan submit suara

## 🔐 Login Admin

- **Username:** `admin`
- **Password:** `admin123`

**⚠️ KEAMANAN:** Di production (aplikasi real), ubah password admin!

Untuk mengganti, edit file `app.py` pada bagian:
```python
if username == 'admin' and password == 'admin123':
```

Ganti dengan username dan password yang Anda inginkan.

## 🛑 Menghentikan Aplikasi

1. Kembali ke Command Prompt / PowerShell tempat app berjalan
2. Tekan `Ctrl + C`
3. Aplikasi akan berhenti

## 🔧 Troubleshooting

### Error: "python: command not found"
- Pastikan Python sudah diinstall dan ditambahkan ke PATH
- Download dari: https://www.python.org/downloads/
- Saat install, **centang "Add Python to PATH"**

### Error: "pip: command not found"
- Jalankan sebagai Administrator Command Prompt
- Atau gunakan: `python -m pip install -r requirements.txt`

### Port 5000 sudah digunakan
- Edit `app.py` pada baris terakhir:
```python
app.run(debug=True, host='0.0.0.0', port=5000)
```
- Ubah `5000` menjadi port lain, misalnya `5001`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```
- Kemudian akses: http://localhost:5001

### Database corrupt atau ingin reset data
- Delete file `voting_system.db` di folder project
- Jalankan ulang `python app.py`
- Database akan dibuat ulang otomatis

## 📊 Database Schema

Aplikasi menggunakan **SQLite** dengan 3 tabel:

### Tabel: candidates (Calon)
```
id        - ID unik
name      - Nama calon
description - Visi/misi
number    - Nomor urut
votes     - Jumlah suara
```

### Tabel: voters (Pemilih)
```
id        - ID unik
nim       - NIM pemilih (unik)
name      - Nama pemilih
has_voted - Status voting (0/1)
voted_at  - Waktu voting
voted_for - ID calon yang dipilih
```

### Tabel: voting_sessions (Sesi Voting)
```
id          - ID unik
title       - Judul pemilihan
description - Deskripsi
start_time  - Waktu mulai
end_time    - Waktu berakhir
status      - Status sesi
```

## 🌐 API Endpoints

Aplikasi menyediakan API yang dapat digunakan:

### Public API (tanpa login):
- `GET /api/candidates` - Dapatkan daftar calon
- `POST /api/check-voter` - Cek status pemilih
- `POST /api/vote` - Submit voting
- `GET /api/candidates` - Lihat hasil (untuk hasil page)

### Admin API (perlu login):
- `POST /api/admin/login` - Login admin
- `GET /api/admin/candidates` - Lihat semua calon
- `POST /api/admin/candidates` - Tambah calon
- `PUT /api/admin/candidates/<id>` - Edit calon
- `DELETE /api/admin/candidates/<id>` - Hapus calon
- `GET /api/admin/voters` - Lihat semua pemilih
- `POST /api/admin/voters` - Tambah pemilih
- `DELETE /api/admin/voters/<id>` - Hapus pemilih
- `GET /api/admin/stats` - Lihat statistik
- `GET /api/admin/results` - Lihat hasil lengkap
- `POST /api/admin/reset` - Reset voting

## 💡 Tips & Trik

1. **Auto-refresh:** Admin panel dan hasil page otomatis refresh setiap 5 detik
2. **Real-time:** Data update secara real-time untuk semua pengguna
3. **Responsive:** Aplikasi bisa diakses dari mobile/tablet
4. **Multi-browser:** Bisa diakses dari Chrome, Firefox, Safari, Edge, dll

## 📱 Akses dari Device Lain

Untuk akses dari device lain di jaringan yang sama:

1. Ketahui IP address komputer Anda, misalnya: `192.168.1.100`
2. Di device lain, akses: `http://192.168.1.100:5000`

Untuk mendapatkan IP address:
- Di Command Prompt, ketik: `ipconfig`
- Cari "IPv4 Address" (biasanya dimulai dengan 192.168 atau 10.0)

## 📝 Changelog

### v1.0.0 - Initial Release
- Fitur voting dasar
- Admin panel
- Hasil real-time
- Database SQLite

## 📄 Lisensi

Aplikasi ini dibuat untuk keperluan pendidikan.

## 👨‍💻 Support

Jika ada pertanyaan atau masalah:
1. Periksa troubleshooting di atas
2. Pastikan Python dan dependencies sudah installed dengan benar
3. Coba jalankan di folder baru untuk test

---

**Selamat menggunakan E-Voting System!** 🎉
