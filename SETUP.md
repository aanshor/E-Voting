# 🚀 PANDUAN SETUP LENGKAP E-VOTING SYSTEM

Dokumen ini menjelaskan cara setup dan menjalankan E-Voting System dari awal hingga akhir.

## DAFTAR ISI

1. [Persyaratan Sistem](#persyaratan-sistem)
2. [Install Python](#install-python)
3. [Setup Project](#setup-project)
4. [Menjalankan Aplikasi](#menjalankan-aplikasi)
5. [Testing Aplikasi](#testing-aplikasi)
6. [Troubleshooting](#troubleshooting)

---

## Persyaratan Sistem

- **OS:** Windows 7+, macOS, atau Linux
- **Python:** 3.7 atau lebih baru
- **Browser:** Chrome, Firefox, Safari, atau Edge (versi terbaru)
- **Koneksi Internet:** Saat pertama kali setup untuk download dependencies

---

## INSTALL PYTHON

### Step 1: Download Python

1. Buka browser dan kunjungi: https://www.python.org/downloads/
2. Klik tombol **"Download Python 3.x.x"** (versi terbaru)
3. File akan terdownload (biasanya bernama `python-3.x.x-amd64.exe`)

### Step 2: Install Python

**Windows:**

1. Double-click file `.exe` yang sudah didownload
2. **PENTING:** Centang "Add Python to PATH" di bagian bawah
3. Klik "Install Now"
4. Tunggu instalasi selesai (±1-2 menit)
5. Klik "Close"

**macOS:**

```bash
# Menggunakan Homebrew
brew install python3
```

**Linux (Ubuntu/Debian):**

```bash
sudo apt-get update
sudo apt-get install python3 python3-pip
```

### Step 3: Verifikasi Instalasi

Buka Command Prompt (Windows) atau Terminal (Mac/Linux) dan jalankan:

```bash
python --version
```

**Output yang diharapkan:**
```
Python 3.x.x
```

Jika berhasil, Python sudah terinstall dengan benar! ✅

---

## SETUP PROJECT

### Step 1: Buka Command Prompt / Terminal

**Windows:**
- Tekan `Win + R`
- Ketik `cmd` → Enter

**Mac:**
- Tekan `Cmd + Space`
- Ketik `terminal` → Enter

**Linux:**
- Tekan `Ctrl + Alt + T`

### Step 2: Navigasi ke Folder Project

```bash
cd "C:\Users\themr\OneDrive\Tugas RPL\E-Voting"
```

**Penjelasan:**
- `cd` = "change directory" (pindah folder)
- Jika ada spasi di path, gunakan tanda kutip `"..."`

### Step 3: Buat Virtual Environment

```bash
python -m venv venv
```

**Apa itu Virtual Environment?**
- Folder terisolasi untuk Python packages project ini
- Agar tidak mengganggu Python global sistem
- Best practice untuk setiap Python project

### Step 4: Aktivasi Virtual Environment

**Windows (Command Prompt):**
```bash
venv\Scripts\activate
```

**Windows (PowerShell):**
```bash
venv\Scripts\Activate.ps1
```

Jika PowerShell error, jalankan ini terlebih dahulu:
```bash
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

**Hasil yang diharapkan:**
```
(venv) C:\Users\themr\OneDrive\Tugas RPL\E-Voting>
```

Perhatikan `(venv)` di awal - itu tanda virtual environment aktif ✅

### Step 5: Install Dependencies

```bash
pip install -r requirements.txt
```

**Output yang diharapkan:**
```
Successfully installed Flask-2.3.0 flask-cors-4.0.0 Werkzeug-2.3.0
```

Tunggu hingga selesai. Ini akan menginstall:
- Flask (web framework)
- Flask-CORS (untuk cross-origin requests)
- Werkzeug (dependency Flask)

---

## MENJALANKAN APLIKASI

### Step 1: Pastikan Virtual Environment Aktif

Pastikan Anda melihat `(venv)` di Command Prompt. Jika belum, jalankan:

```bash
# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate
```

### Step 2: Jalankan Aplikasi

```bash
python app.py
```

**Output yang diharapkan:**
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

**Artinya aplikasi sudah berjalan!** 🎉

### Step 3: Akses Aplikasi

Buka browser dan kunjungi salah satu URL di bawah:

- **Halaman Voting:** http://localhost:5000
- **Admin Panel:** http://localhost:5000/admin
- **Hasil Voting:** http://localhost:5000/results

Atau copy paste URL dari output Command Prompt.

### Step 4: Biarkan Berjalan

**JANGAN tutup Command Prompt!** Biarkan berjalan di background. Aplikasi akan berhenti jika Anda close.

Untuk menghentikan aplikasi nanti:
1. Fokus ke Command Prompt
2. Tekan `Ctrl + C`
3. Ketik `y` dan Enter jika diminta

---

## TESTING APLIKASI

### Scenario 1: Test Voting

1. **Buka Admin Panel** → http://localhost:5000/admin
   - Username: `admin`
   - Password: `admin123`

2. **Ke menu "Kelola Calon"**
   - Tambah calon 1:
     - Nomor Urut: `1`
     - Nama: `Budi Santoso`
     - Deskripsi: `Calon ketua yang berpengalaman`
   - Klik "Tambah Calon"

   - Tambah calon 2:
     - Nomor Urut: `2`
     - Nama: `Siti Nurhaliza`
     - Deskripsi: `Calon ketua yang berdedikasi`
   - Klik "Tambah Calon"

3. **Ke menu "Kelola Pemilih"**
   - Tambah pemilih 1:
     - NIM: `2021001`
     - Nama: `Andi Wijaya`
   - Klik "Tambah Pemilih"

   - Tambah pemilih 2:
     - NIM: `2021002`
     - Nama: `Maya Putri`
   - Klik "Tambah Pemilih"

4. **Buka halaman Voting** → http://localhost:5000
   - Masukkan NIM: `2021001`
   - Klik "Lanjutkan"
   - Pilih calon "Budi Santoso" (nomor 1)
   - Klik "Submit Suara"
   - Klik OK di confirmation dialog
   - Anda akan melihat pesan sukses ✅

5. **Lihat Hasil** → http://localhost:5000/results
   - Anda akan melihat chart dengan:
     - Budi Santoso: 1 suara
     - Siti Nurhaliza: 0 suara

6. **Test pemilih kedua**
   - Buka halaman voting lagi
   - Masukkan NIM: `2021002`
   - Pilih "Siti Nurhaliza"
   - Submit

7. **Lihat hasil update**
   - Refresh halaman results
   - Sekarang masing-masing calon memiliki 1 suara

8. **Test pemilih yang sudah voting**
   - Buka halaman voting
   - Masukkan NIM: `2021001`
   - Anda akan mendapat error "Anda sudah melakukan voting"
   - Ini menunjukkan sistem works! ✅

### Scenario 2: Admin Dashboard

1. Buka Admin Panel → http://localhost:5000/admin
2. Login dengan admin/admin123
3. Lihat Dashboard:
   - Total Pemilih: 2
   - Sudah Voting: 2
   - Belum Voting: 0
   - Total Calon: 2
   - Persentase: 100%

---

## TROUBLESHOOTING

### Problem 1: "python: command not found"

**Cause:** Python belum diinstall atau belum di PATH

**Solution:**
1. Install Python dari https://www.python.org/downloads/
2. **PENTING:** Centang "Add Python to PATH" saat install
3. Restart Command Prompt
4. Test: `python --version`

### Problem 2: "No module named 'flask'"

**Cause:** Dependencies belum diinstall

**Solution:**
```bash
# Pastikan virtual environment aktif (ada (venv))
pip install -r requirements.txt
```

### Problem 3: "Port 5000 already in use"

**Cause:** Port 5000 sudah digunakan aplikasi lain

**Solution:**
1. Edit `app.py` di baris terakhir
2. Ubah port dari `5000` menjadi `5001` atau lebih:
```python
app.run(debug=True, host='0.0.0.0', port=5001)
```
3. Simpan file
4. Jalankan ulang: `python app.py`
5. Akses: http://localhost:5001

### Problem 4: "Database locked"

**Cause:** Database sedang diakses aplikasi lain

**Solution:**
1. Pastikan hanya satu instance aplikasi yang berjalan
2. Jika tetap error, delete `voting_system.db`
3. Jalankan aplikasi ulang (database akan dibuat otomatis)

### Problem 5: "Cannot find venv\Scripts\activate"

**Cause:** Virtual environment belum dibuat

**Solution:**
```bash
python -m venv venv
```

Kemudian aktivasi:
```bash
venv\Scripts\activate
```

### Problem 6: Login admin tidak work

**Solution:**
- Username: `admin` (jangan lupa huruf kecil semua)
- Password: `admin123` (jangan lupa angka di akhir)
- Jika masih tidak work, cek file `app.py` di bagian login authentication

---

## STRUKTUR FILE

```
E-Voting/
├── app.py                    # Main Flask application
├── requirements.txt          # Python dependencies
├── README.md                 # Dokumentasi
├── SETUP.md                  # File ini
├── voting_system.db          # Database (dibuat otomatis)
├── venv/                     # Virtual environment folder
│   ├── Scripts/
│   ├── Lib/
│   └── ...
├── templates/
│   ├── index.html           # Voting page
│   ├── admin.html           # Admin dashboard
│   └── results.html         # Results page
└── static/
    ├── css/
    │   └── style.css        # Styling
    └── js/
        ├── main.js          # Voting page script
        ├── admin.js         # Admin panel script
        └── results.js       # Results page script
```

---

## TIPS PENTING

1. **Jangan ganti database file:**
   - File `voting_system.db` adalah database
   - Jangan delete kecuali ingin reset data

2. **Jangan hardcode password:**
   - Edit `app.py` jika ingin ubah admin password
   - Di production, gunakan hashing (bcrypt, werkzeug.security)

3. **Backup data penting:**
   - Jika ada data real voting, backup `voting_system.db`
   - Simpan di lokasi aman

4. **Test di dev terlebih dahulu:**
   - Jangan langsung gunakan untuk voting real
   - Test semua fitur dulu dengan sample data

---

## NEXT STEPS

Setelah aplikasi berjalan:

1. ✅ Test semua fitur (voting, admin, results)
2. ✅ Ubah password admin untuk keamanan
3. ✅ Tambahkan daftar calon dan pemilih
4. ✅ Jalankan voting
5. ✅ Monitor hasil di dashboard

---

## HELP & SUPPORT

Jika ada masalah:
1. Baca dokumentasi di README.md
2. Cek bagian troubleshooting di atas
3. Verifikasi semua file sudah ada dengan benar
4. Pastikan Python dan dependencies sudah terinstall

---

**Selamat! Anda sudah siap menjalankan E-Voting System!** 🎉

Untuk pertanyaan lebih lanjut, silakan baca README.md
