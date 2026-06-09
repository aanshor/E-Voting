# 📖 API DOCUMENTATION

Dokumentasi lengkap semua API endpoint E-Voting System.

## BASE URL

```
http://localhost:5000
```

Atau jika berjalan di port lain:
```
http://localhost:5001
```

---

## PUBLIC ENDPOINTS (Tidak perlu login)

### 1. Dapatkan Daftar Calon

**Endpoint:**
```
GET /api/candidates
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Budi Santoso",
    "description": "Visi misi saya...",
    "number": 1
  },
  {
    "id": 2,
    "name": "Siti Nurhaliza",
    "description": "Visi misi saya...",
    "number": 2
  }
]
```

---

### 2. Cek Status Pemilih

**Endpoint:**
```
POST /api/check-voter
```

**Request Body:**
```json
{
  "nim": "2021001"
}
```

**Response (Pemilih Valid & Belum Voting):**
```json
{
  "id": 1,
  "nim": "2021001",
  "name": "Andi Wijaya",
  "has_voted": 0
}
```

**Response (Pemilih Sudah Voting):**
```json
{
  "id": 1,
  "nim": "2021001",
  "name": "Andi Wijaya",
  "has_voted": 1
}
```

**Error (NIM tidak terdaftar):**
```json
{
  "error": "NIM tidak terdaftar"
}
```

---

### 3. Submit Voting

**Endpoint:**
```
POST /api/vote
```

**Request Body:**
```json
{
  "nim": "2021001",
  "candidate_id": 1
}
```

**Response (Sukses):**
```json
{
  "success": true,
  "message": "Voting berhasil! Terima kasih atas partisipasi Anda."
}
```

**Error (Sudah voting):**
```json
{
  "error": "Anda sudah melakukan voting"
}
```

**Error (NIM tidak ditemukan):**
```json
{
  "error": "NIM tidak terdaftar"
}
```

---

## ADMIN ENDPOINTS (Perlu Login)

### Admin Login

**Endpoint:**
```
POST /api/admin/login
```

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response (Sukses):**
```json
{
  "success": true,
  "message": "Login berhasil"
}
```

**Response (Error):**
```json
{
  "error": "Username atau password salah"
}
```

---

### Admin Logout

**Endpoint:**
```
POST /api/admin/logout
```

**Response:**
```json
{
  "success": true,
  "message": "Logout berhasil"
}
```

---

### Dapatkan Daftar Calon (Admin)

**Endpoint:**
```
GET /api/admin/candidates
```

**Headers:**
```
Authorization: admin (via session cookie)
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Budi Santoso",
    "description": "Visi misi saya...",
    "number": 1,
    "votes": 5
  },
  {
    "id": 2,
    "name": "Siti Nurhaliza",
    "description": "Visi misi saya...",
    "number": 2,
    "votes": 3
  }
]
```

---

### Tambah Calon Baru

**Endpoint:**
```
POST /api/admin/candidates
```

**Request Body:**
```json
{
  "number": 1,
  "name": "Budi Santoso",
  "description": "Visi misi saya adalah membawa perubahan..."
}
```

**Response:**
```json
{
  "success": true,
  "id": 1,
  "message": "Calon ditambahkan"
}
```

**Error (Nomor sudah ada):**
```json
{
  "error": "Nomor urut sudah ada"
}
```

---

### Update Calon

**Endpoint:**
```
PUT /api/admin/candidates/<candidate_id>
```

**Request Body:**
```json
{
  "number": 1,
  "name": "Budi Santoso (Updated)",
  "description": "Deskripsi baru..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Calon diperbarui"
}
```

---

### Hapus Calon

**Endpoint:**
```
DELETE /api/admin/candidates/<candidate_id>
```

**Response:**
```json
{
  "success": true,
  "message": "Calon dihapus"
}
```

---

### Dapatkan Daftar Pemilih

**Endpoint:**
```
GET /api/admin/voters
```

**Response:**
```json
[
  {
    "id": 1,
    "nim": "2021001",
    "name": "Andi Wijaya",
    "has_voted": 1,
    "voted_at": "2024-04-22 14:30:45",
    "voted_for": "Budi Santoso"
  },
  {
    "id": 2,
    "nim": "2021002",
    "name": "Maya Putri",
    "has_voted": 0,
    "voted_at": null,
    "voted_for": null
  }
]
```

---

### Tambah Pemilih Baru

**Endpoint:**
```
POST /api/admin/voters
```

**Request Body:**
```json
{
  "nim": "2021001",
  "name": "Andi Wijaya"
}
```

**Response:**
```json
{
  "success": true,
  "id": 1,
  "message": "Pemilih ditambahkan"
}
```

**Error (NIM sudah ada):**
```json
{
  "error": "NIM sudah terdaftar"
}
```

---

### Hapus Pemilih

**Endpoint:**
```
DELETE /api/admin/voters/<voter_id>
```

**Response:**
```json
{
  "success": true,
  "message": "Pemilih dihapus"
}
```

---

### Dapatkan Statistik Voting

**Endpoint:**
```
GET /api/admin/stats
```

**Response:**
```json
{
  "total_voters": 50,
  "total_voted": 42,
  "total_candidates": 3,
  "percentage": 84.0
}
```

---

### Dapatkan Hasil Voting Lengkap

**Endpoint:**
```
GET /api/admin/results
```

**Response (sorted by votes descending):**
```json
[
  {
    "id": 1,
    "name": "Budi Santoso",
    "number": 1,
    "votes": 25
  },
  {
    "id": 2,
    "name": "Siti Nurhaliza",
    "number": 2,
    "votes": 15
  },
  {
    "id": 3,
    "name": "Ahmad Wijaya",
    "number": 3,
    "votes": 2
  }
]
```

---

### Reset Voting

**Endpoint:**
```
POST /api/admin/reset
```

**⚠️ WARNING:** Tindakan ini tidak dapat dibatalkan!

**Response:**
```json
{
  "success": true,
  "message": "Voting direset"
}
```

---

## ERROR RESPONSES

### 401 Unauthorized
```json
{
  "error": "Unauthorized"
}
```

Terjadi ketika mencoba akses admin endpoint tanpa login.

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

Resource yang dicari tidak ditemukan.

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

Terjadi error di server.

---

## TESTING API dengan CURL

### Test GET Candidates
```bash
curl -X GET http://localhost:5000/api/candidates
```

### Test Check Voter
```bash
curl -X POST http://localhost:5000/api/check-voter \
  -H "Content-Type: application/json" \
  -d '{"nim":"2021001"}'
```

### Test Vote
```bash
curl -X POST http://localhost:5000/api/vote \
  -H "Content-Type: application/json" \
  -d '{"nim":"2021001","candidate_id":1}'
```

### Test Admin Login
```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

---

## TESTING API dengan Postman

1. Download Postman dari https://www.postman.com/downloads/
2. Import collection atau buat request baru
3. Set method ke GET/POST/PUT/DELETE sesuai endpoint
4. Input URL: `http://localhost:5000/api/...`
5. Set headers: `Content-Type: application/json`
6. Input body (JSON format) sesuai contoh di atas
7. Klik Send

---

## SESSION/COOKIE

Admin login menggunakan Flask session (cookie-based).

Setelah login berhasil, cookie session akan otomatis tersimpan di browser.

Untuk logout, akses endpoint `/api/admin/logout`.

---

## RATE LIMITING

Saat ini tidak ada rate limiting. Untuk production, tambahkan:

```python
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

limiter = Limiter(app, key_func=get_remote_address)

@app.route('/api/vote', methods=['POST'])
@limiter.limit("5 per minute")
def vote():
    ...
```

---

## SECURITY NOTES

⚠️ **Untuk Development Only!**

Untuk production, implementasikan:
- Password hashing (bcrypt)
- HTTPS/SSL
- Rate limiting
- CSRF protection
- Input validation & sanitization
- Logging & monitoring

---

## WEBHOOK (Opsional)

Untuk mengirim notifikasi real-time, tambahkan webhook:

```python
@app.route('/api/vote', methods=['POST'])
def vote():
    # ... voting logic ...
    
    # Send webhook
    requests.post('https://your-webhook.com/voting', 
                  json={'candidate_id': candidate_id, 'nim': nim})
    
    return jsonify({'success': True})
```

---

**Selesai! Dokumentasi API lengkap.** 📚
