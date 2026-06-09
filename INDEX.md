# 📚 E-VOTING SYSTEM - DOKUMENTASI INDEX

Aplikasi E-Voting System sudah **LENGKAP** dan siap digunakan! 

---

## 📁 FILE-FILE YANG SUDAH DIBUAT

### 🔧 Backend & Configuration
- **app.py** - Aplikasi Flask utama (backend)
- **requirements.txt** - Daftar package Python yang diperlukan

### 🌐 Frontend (HTML Templates)
- **templates/index.html** - Halaman voting (untuk pemilih)
- **templates/admin.html** - Panel admin
- **templates/results.html** - Halaman hasil voting

### 🎨 Styling & JavaScript
- **static/css/style.css** - Semua styling CSS
- **static/js/main.js** - JavaScript untuk halaman voting
- **static/js/admin.js** - JavaScript untuk admin panel
- **static/js/results.js** - JavaScript untuk halaman hasil

### 📖 Dokumentasi (PENTING DIBACA!)
1. **QUICKSTART.md** ⭐ - START DARI SINI! (5 menit setup)
2. **README.md** - Dokumentasi lengkap aplikasi
3. **SETUP.md** - Panduan instalasi step-by-step detail
4. **API_DOCUMENTATION.md** - Dokumentasi lengkap semua API
5. **FEATURES.md** - Penjelasan lengkap semua fitur
6. **INDEX.md** - File ini (overview semua file)

---

## 🚀 CARA MULAI (TERCEPAT)

### LANGKAH 1: Buka Command Prompt
```
Win + R → ketik "cmd" → Enter
```

### LANGKAH 2: Masuk ke folder project
```bash
cd "C:\Users\themr\OneDrive\Tugas RPL\E-Voting"
```

### LANGKAH 3: Aktivasi virtual environment
```bash
venv\Scripts\activate
```
(Anda akan lihat `(venv)` di command prompt)

### LANGKAH 4: Install package (HANYA PERTAMA KALI)
```bash
pip install -r requirements.txt
```

### LANGKAH 5: Jalankan aplikasi
```bash
python app.py
```

### LANGKAH 6: Buka browser
```
http://localhost:5000
```

**DONE!** Aplikasi sudah berjalan! 🎉

---

## 📍 AKSES APLIKASI

Setelah menjalankan `python app.py`, akses:

### Untuk Pemilih (Voting)
```
http://localhost:5000
```
- Masukkan NIM
- Pilih calon
- Submit voting

### Untuk Admin (Management)
```
http://localhost:5000/admin
```
**Login:**
- Username: `admin`
- Password: `admin123`

**Fitur:**
- Kelola calon
- Kelola pemilih
- Lihat statistik
- Lihat hasil
- Reset voting

### Untuk Publik (Hasil)
```
http://localhost:5000/results
```
- Lihat hasil voting real-time
- Auto-refresh setiap 5 detik

---

## 📖 BACA DOKUMENTASI SESUAI KEBUTUHAN

| Kebutuhan | File | Waktu |
|-----------|------|-------|
| Ingin langsung jalankan | **QUICKSTART.md** | 5 min ⭐ |
| Setup detail step-by-step | **SETUP.md** | 15 min |
| Ingin tahu fitur apa saja | **FEATURES.md** | 10 min |
| Mau buat custom app/integrasi | **API_DOCUMENTATION.md** | 20 min |
| Semua informasi lengkap | **README.md** | 30 min |

---

## 🎯 QUICK REFERENCE

### MENJALANKAN APLIKASI

```bash
# 1. Buka Command Prompt & masuk folder
cd "C:\Users\themr\OneDrive\Tugas RPL\E-Voting"

# 2. Aktivasi venv
venv\Scripts\activate

# 3. Install (hanya pertama kali)
pip install -r requirements.txt

# 4. Jalankan
python app.py

# 5. Buka browser
http://localhost:5000
```

### MENGHENTIKAN APLIKASI
```
Tekan Ctrl + C di Command Prompt
```

### DEACTIVASI VIRTUAL ENVIRONMENT
```bash
deactivate
```

---

## 💡 WORKFLOW PERTAMA KALI

1. **Setup:**
   - Install Python (jika belum)
   - Aktivasi venv
   - Install requirements

2. **Jalankan Aplikasi:**
   - `python app.py`
   - Buka http://localhost:5000

3. **Setup Data:**
   - Login admin (admin/admin123)
   - Tambah calon ketua
   - Tambah daftar pemilih

4. **Test Voting:**
   - Buka halaman voting
   - Masukkan NIM
   - Pilih calon & vote
   - Lihat hasil di halaman results

5. **Monitor:**
   - Check dashboard untuk statistik
   - Lihat hasil real-time

---

## 🔑 DEFAULT CREDENTIALS

**Admin Panel Login:**
```
Username: admin
Password: admin123
```

**Cara Ubah Password:**
- Edit file `app.py`
- Cari baris: `if username == 'admin' and password == 'admin123':`
- Ubah sesuai keinginan
- Restart aplikasi

---

## 📊 FITUR APLIKASI

### Untuk Pemilih:
✅ Verifikasi NIM  
✅ Pilih 1 calon  
✅ Submit voting  
✅ Notifikasi sukses  
✅ Jaminan voting sekali saja  

### Untuk Admin:
✅ Dashboard statistik  
✅ Kelola calon  
✅ Kelola pemilih  
✅ Lihat hasil real-time  
✅ Reset voting  

### Untuk Publik:
✅ Lihat hasil voting  
✅ Update otomatis 5 detik  
✅ Tidak perlu login  

---

## 📁 STRUKTUR FOLDER

```
E-Voting/
├── app.py                 ← MAIN APPLICATION
├── requirements.txt       ← DEPENDENCIES
├── voting_system.db       ← DATABASE (auto-created)
├── venv/                  ← VIRTUAL ENVIRONMENT
│
├── templates/             ← HTML FILES
│   ├── index.html
│   ├── admin.html
│   └── results.html
│
├── static/                ← CSS & JAVASCRIPT
│   ├── css/style.css
│   └── js/
│       ├── main.js
│       ├── admin.js
│       └── results.js
│
└── Dokumentasi/
    ├── README.md          ← Lengkap
    ├── QUICKSTART.md      ← Cepat! ⭐
    ├── SETUP.md           ← Detail
    ├── API_DOCUMENTATION.md
    ├── FEATURES.md
    └── INDEX.md (file ini)
```

---

## ✅ CHECKLIST BEFORE LAUNCH

- [ ] Python sudah terinstall
- [ ] Virtual environment sudah dibuat (`venv` folder)
- [ ] Sudah jalankan `pip install -r requirements.txt`
- [ ] Sudah jalankan `python app.py`
- [ ] Browser bisa akses http://localhost:5000
- [ ] Admin login berfungsi (admin/admin123)
- [ ] Bisa tambah calon & pemilih
- [ ] Bisa test voting
- [ ] Hasil voting muncul di halaman results

---

## 🆘 TROUBLESHOOTING CEPAT

| Problem | Solution |
|---------|----------|
| Python tidak ketemu | Install Python dari python.org |
| pip tidak ketemu | Restart Command Prompt |
| Module flask tidak ada | Jalankan `pip install -r requirements.txt` |
| Port 5000 sudah pakai | Edit `app.py` ubah port ke 5001 |
| Database error | Delete `voting_system.db` & restart app |
| Lupa password admin | Edit `app.py` di bagian authentication |

---

## 📞 NEED HELP?

1. **Setup issues?** → Baca **SETUP.md**
2. **Fitur tidak jelas?** → Baca **FEATURES.md**
3. **API integration?** → Baca **API_DOCUMENTATION.md**
4. **Umum & lengkap?** → Baca **README.md**
5. **Cepat langsung jalankan?** → Baca **QUICKSTART.md**

---

## 📝 NOTES

- Aplikasi ini menggunakan **SQLite** (embedded database)
- Database file: `voting_system.db` (auto-created)
- Semua file frontend tidak perlu dicompile (langsung bisa pakai)
- Cocok untuk organisasi kecil-menengah
- Responsive untuk mobile/tablet/desktop

---

## 🔐 SECURITY WARNING

⚠️ Aplikasi ini untuk **development/demo**.

Untuk production, tambahkan:
- SSL/HTTPS
- Password hashing (bcrypt)
- Rate limiting
- CSRF protection
- Input validation
- Logging

---

## 📊 DATABASE

**Automatic creation:**
- Database `voting_system.db` dibuat otomatis saat jalankan `python app.py`
- 3 tables: candidates, voters, voting_sessions
- Semua dengan proper indexing

**Manual reset:**
- Delete `voting_system.db`
- Jalankan app lagi (auto recreate)

---

## 🎉 YOU'RE ALL SET!

Aplikasi E-Voting System sudah **100% SIAP** digunakan!

**Next Step:** Jalankan `python app.py` dan mulai testing! 🚀

---

**Selamat menggunakan E-Voting System!** 

📧 Jika ada pertanyaan, baca dokumentasi di atas atau check troubleshooting section.

**Happy Voting! 🗳️**
