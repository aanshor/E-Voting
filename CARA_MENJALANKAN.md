# 🎉 CARA MENJALANKAN E-VOTING SYSTEM

Aplikasi E-Voting System **SUDAH LENGKAP** dan siap dijalankan!

Ikuti langkah-langkah di bawah dengan **PERSIS** untuk menjalankannya.

---

## ⏱️ ESTIMASI WAKTU
- Setup pertama kali: **10-15 menit**
- Jalankan lagi: **2 menit**

---

## 📋 PERSYARATAN
- Windows 7+ / Mac / Linux
- Python 3.12 atau 3.13 (Python 3.14 tidak kompatibel dengan Flask 2.3.0/Werkzeug 2.3.0)
- Browser (Chrome, Firefox, Edge, Safari)

---

## 🚀 LANGKAH-LANGKAH (JANGAN SKIP!)

### LANGKAH 1️⃣: Verifikasi Python Terinstall

Buka **Command Prompt** (Windows):
- Tekan `Win + R`
- Ketik `cmd`
- Tekan `Enter`

Kemudian ketik:
```bash
python --version
```

Jika output `Python 3.x.x` ✅ OK  
Jika error ❌ Install Python dari https://www.python.org/downloads/

---

### LANGKAH 2️⃣: Navigasi ke Folder Project

Di Command Prompt, ketik:
```bash
cd "C:\Users\themr\OneDrive\Tugas RPL\E-Voting"
```

Kemudian Enter. Pastikan sudah di folder yang benar (lihat path di command prompt).

---

### LANGKAH 3️⃣: Aktivasi Virtual Environment

Ketik:
```bash
venv\Scripts\activate
```

Enter. Jika berhasil, akan terlihat `(venv)` di awal command prompt seperti ini:
```
(venv) C:\Users\themr\OneDrive\Tugas RPL\E-Voting>
```

✅ Berarti virtual environment aktif!

---

### LANGKAH 4️⃣: Install Dependencies (HANYA PERTAMA KALI)

Ketik:
```bash
pip install -r requirements.txt
```

Enter. Tunggu hingga selesai (bisa 1-3 menit). Output akhir akan seperti:
```
Successfully installed Flask-2.3.0 flask-cors-4.0.0 ...
```

✅ Berarti berhasil!

Catatan: Langkah ini hanya perlu dilakukan sekali. Lain kali tidak perlu lagi.

---

### LANGKAH 5️⃣: JALANKAN APLIKASI!

Ketik:
```bash
python app.py
```

Enter. Tunggu hingga muncul output:
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
 * Press CTRL+C to quit
```

✅ APLIKASI BERHASIL BERJALAN!

🔴 **PENTING:** Jangan tutup Command Prompt ini! Biarkan tetap berjalan!

---

### LANGKAH 6️⃣: Buka Aplikasi di Browser

Buka browser favorit Anda (Chrome, Firefox, Edge, dll) dan pergi ke:

```
http://localhost:5000
```

Atau copy-paste URL dari output Command Prompt.

Jika muncul halaman E-Voting ✅ **SEMPURNA!**

---

## 📱 SETELAH APLIKASI BERJALAN

### Akses Halaman Utama (Voting):
```
http://localhost:5000
```
- Input NIM pemilih
- Pilih calon
- Submit voting

### Akses Admin Panel:
```
http://localhost:5000/admin
```
- Username: `admin`
- Password: `admin123`
- Kelola calon, pemilih, lihat hasil

### Akses Halaman Hasil:
```
http://localhost:5000/results
```
- Lihat hasil voting real-time
- Auto-update setiap 5 detik

---

## 🔥 TESTING CEPAT (5 MENIT)

1. **Buka Admin Panel:**
   - Akses: http://localhost:5000/admin
   - Login: admin / admin123

2. **Tambah Calon:**
   - Menu "Kelola Calon"
   - Nomor Urut: `1`
   - Nama: `Budi`
   - Klik "Tambah Calon"
   
   Ulangi untuk calon ke-2:
   - Nomor Urut: `2`
   - Nama: `Siti`

3. **Tambah Pemilih:**
   - Menu "Kelola Pemilih"
   - NIM: `2021001`
   - Nama: `Andi`
   - Klik "Tambah Pemilih"

4. **Test Voting:**
   - Buka: http://localhost:5000
   - NIM: `2021001`
   - Pilih "Budi"
   - Submit

5. **Lihat Hasil:**
   - Buka: http://localhost:5000/results
   - Lihat "Budi" dapat 1 suara

✅ **BERHASIL!** Aplikasi bekerja dengan sempurna!

---

## 🛑 CARA MENGHENTIKAN APLIKASI

Jika ingin stop aplikasi:

1. Kembali fokus ke **Command Prompt** (tempat app berjalan)
2. Tekan `Ctrl + C` (tahan Ctrl, tekan C)
3. Akan muncul pertanyaan "Terminate batch job (Y/N)?" 
4. Ketik `Y` dan Enter
5. Aplikasi berhenti ✅

---

## ▶️ MENJALANKAN LAGI

Lain kali ingin jalankan aplikasi (sudah tidak perlu step 4):

1. Buka Command Prompt
2. ```bash
   cd "C:\Users\themr\OneDrive\Tugas RPL\E-Voting"
   venv\Scripts\activate
   python app.py
   ```
3. Buka http://localhost:5000

---

## 📁 FILE DOKUMENTASI

Baca file-file ini untuk informasi lebih detail:

- **INDEX.md** - Overview semua file
- **README.md** - Dokumentasi lengkap
- **SETUP.md** - Panduan setup detail
- **FEATURES.md** - Penjelasan semua fitur
- **API_DOCUMENTATION.md** - Dokumentasi API
- **QUICKSTART.md** - Ringkas & cepat

---

## ❌ TROUBLESHOOTING

### Error: "python: command not found"
```bash
# Solusi: Install Python dari https://www.python.org/downloads/
# PENTING: Centang "Add Python to PATH" saat install
```

### Error: "No module named 'flask'"
```bash
# Solusi: Jalankan pip install
pip install -r requirements.txt
```

### Error: "Port 5000 already in use"
```bash
# Solusi: Edit app.py, ubah port 5000 menjadi 5001
# Kemudian akses: http://localhost:5001
```

### Error: "Database is locked"
```bash
# Solusi: Tutup semua instance aplikasi
# Delete voting_system.db
# Jalankan ulang python app.py
```

### Forgot Admin Password
```bash
# Solusi: Edit app.py
# Cari baris: if username == 'admin' and password == 'admin123':
# Ubah sesuai keinginan
```

Jika masih error, cek dokumentasi atau ulangi step-by-step.

---

## ✅ CHECKLIST

Sebelum claim sukses, pastikan:

- [ ] Python terinstall (`python --version` works)
- [ ] Command Prompt bisa akses folder E-Voting
- [ ] Virtual environment aktif (ada `(venv)`)
- [ ] `pip install -r requirements.txt` berhasil
- [ ] `python app.py` berjalan tanpa error
- [ ] Browser bisa akses http://localhost:5000
- [ ] Halaman voting tampil
- [ ] Admin login berfungsi
- [ ] Bisa tambah calon & pemilih
- [ ] Bisa test voting
- [ ] Hasil voting muncul

---

## 🎯 RINGKAS: 3 COMMAND UNTUK JALANKAN

Lagi-lagi, ketik ini di Command Prompt:

```bash
cd "C:\Users\themr\OneDrive\Tugas RPL\E-Voting"
venv\Scripts\activate
python app.py
```

Kemudian buka http://localhost:5000

**SELESAI!** 🎉

---

## 📞 BANTUAN

- Baca **README.md** untuk info lengkap
- Baca **SETUP.md** untuk setup detail
- Baca **FEATURES.md** untuk penjelasan fitur
- Baca **API_DOCUMENTATION.md** untuk API info

---

## 🎊 KESIMPULAN

Anda sekarang memiliki:

✅ Aplikasi E-Voting System yang **FULLY FUNCTIONAL**  
✅ Database SQLite otomatis  
✅ Admin panel lengkap  
✅ Voting system yang aman  
✅ Real-time results  
✅ Responsive UI (mobile-friendly)  
✅ Dokumentasi lengkap  

**Selamat! Tinggal jalankan dan mulai gunakan!** 🚀

---

**COMMAND UTAMA (JANGAN LUPA!):**

```
python app.py
```

Kemudian akses: **http://localhost:5000**

---

**Selamat menggunakan E-Voting System!** 🗳️✨
