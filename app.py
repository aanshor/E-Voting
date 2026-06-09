from flask import Flask, render_template, request, jsonify, session
from flask_cors import CORS
import sqlite3
import os
from datetime import datetime
from functools import wraps

app = Flask(__name__)
app.secret_key = 'your-secret-key-2024'
CORS(app)

DATABASE = 'voting_system.db'

# Initialize Database
def init_db():
    """Inisialisasi database dengan schema"""
    if not os.path.exists(DATABASE):
        conn = sqlite3.connect(DATABASE)
        c = conn.cursor()
        
        # Tabel candidates (calon ketua)
        c.execute('''CREATE TABLE IF NOT EXISTS candidates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            number INTEGER UNIQUE NOT NULL,
            votes INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )''')
        
        # Tabel voters (pemilih)
        c.execute('''CREATE TABLE IF NOT EXISTS voters (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nim TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            has_voted INTEGER DEFAULT 0,
            voted_at TIMESTAMP,
            voted_for INTEGER REFERENCES candidates(id)
        )''')
        
        # Tabel voting sessions (sesi pemilihan)
        c.execute('''CREATE TABLE IF NOT EXISTS voting_sessions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT,
            start_time TIMESTAMP,
            end_time TIMESTAMP,
            status TEXT DEFAULT 'not_started',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )''')
        
        conn.commit()
        conn.close()
        print("Database initialized successfully!")

def get_db():
    """Koneksi ke database"""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn

def admin_required(f):
    """Decorator untuk admin authentication"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'admin' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
        return f(*args, **kwargs)
    return decorated_function

# ==================== ROUTES ====================

@app.route('/')
def index():
    """Halaman utama - Voting Page"""
    return render_template('index.html')

@app.route('/admin')
def admin_dashboard():
    """Halaman admin dashboard"""
    return render_template('admin.html')

@app.route('/results')
def results():
    """Halaman hasil voting"""
    return render_template('results.html')

# ==================== API ENDPOINTS ====================

# ========== VOTER ENDPOINTS ==========

@app.route('/api/candidates', methods=['GET'])
def get_candidates():
    """Dapatkan daftar calon ketua"""
    try:
        conn = get_db()
        c = conn.cursor()
        c.execute('SELECT id, name, description, number FROM candidates ORDER BY number')
        candidates = c.fetchall()
        conn.close()
        
        return jsonify([dict(row) for row in candidates])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/check-voter', methods=['POST'])
def check_voter():
    """Cek apakah pemilih sudah pernah voting"""
    try:
        data = request.get_json()
        nim = data.get('nim')
        
        if not nim:
            return jsonify({'error': 'NIM diperlukan'}), 400
        
        conn = get_db()
        c = conn.cursor()
        c.execute('SELECT id, name, has_voted FROM voters WHERE nim = ?', (nim,))
        voter = c.fetchone()
        conn.close()
        
        if not voter:
            return jsonify({'error': 'NIM tidak terdaftar'}), 404
        
        voter_dict = dict(voter)
        return jsonify(voter_dict)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/vote', methods=['POST'])
def vote():
    """Proses voting"""
    try:
        data = request.get_json()
        nim = data.get('nim')
        candidate_id = data.get('candidate_id')
        
        if not nim or not candidate_id:
            return jsonify({'error': 'NIM dan candidate_id diperlukan'}), 400
        
        conn = get_db()
        c = conn.cursor()
        
        # Cek apakah pemilih sudah voting
        c.execute('SELECT has_voted FROM voters WHERE nim = ?', (nim,))
        voter = c.fetchone()
        
        if not voter:
            conn.close()
            return jsonify({'error': 'NIM tidak terdaftar'}), 404
        
        if voter['has_voted']:
            conn.close()
            return jsonify({'error': 'Anda sudah melakukan voting'}), 400
        
        # Proses voting
        now = datetime.now()
        c.execute('''UPDATE voters 
                     SET has_voted = 1, voted_at = ?, voted_for = ?
                     WHERE nim = ?''', (now, candidate_id, nim))
        
        c.execute('UPDATE candidates SET votes = votes + 1 WHERE id = ?', (candidate_id,))
        
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Voting berhasil! Terima kasih atas partisipasi Anda.'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# ========== ADMIN ENDPOINTS ==========

@app.route('/api/admin/login', methods=['POST'])
def admin_login():
    """Login admin"""
    try:
        data = request.get_json()
        username = data.get('username')
        password = data.get('password')
        
        # Simple authentication (ganti dengan yang lebih aman di production)
        if username == 'admin' and password == 'admin123':
            session['admin'] = username
            return jsonify({'success': True, 'message': 'Login berhasil'})
        else:
            return jsonify({'error': 'Username atau password salah'}), 401
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/logout', methods=['POST'])
def admin_logout():
    """Logout admin"""
    session.pop('admin', None)
    return jsonify({'success': True, 'message': 'Logout berhasil'})

@app.route('/api/admin/candidates', methods=['GET'])
@admin_required
def admin_get_candidates():
    """Dapatkan semua candidates dengan vote count"""
    try:
        conn = get_db()
        c = conn.cursor()
        c.execute('SELECT id, name, description, number, votes FROM candidates ORDER BY number')
        candidates = c.fetchall()
        conn.close()
        
        return jsonify([dict(row) for row in candidates])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/candidates', methods=['POST'])
@admin_required
def add_candidate():
    """Tambah calon ketua baru"""
    try:
        data = request.get_json()
        name = data.get('name')
        description = data.get('description')
        number = data.get('number')
        
        if not name or not number:
            return jsonify({'error': 'Nama dan nomor urut diperlukan'}), 400
        
        conn = get_db()
        c = conn.cursor()
        c.execute('''INSERT INTO candidates (name, description, number)
                     VALUES (?, ?, ?)''', (name, description, number))
        conn.commit()
        candidate_id = c.lastrowid
        conn.close()
        
        return jsonify({'success': True, 'id': candidate_id, 'message': 'Calon ditambahkan'})
    except sqlite3.IntegrityError:
        return jsonify({'error': 'Nomor urut sudah ada'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/candidates/<int:candidate_id>', methods=['PUT'])
@admin_required
def update_candidate(candidate_id):
    """Update calon ketua"""
    try:
        data = request.get_json()
        name = data.get('name')
        description = data.get('description')
        number = data.get('number')
        
        conn = get_db()
        c = conn.cursor()
        c.execute('''UPDATE candidates 
                     SET name = ?, description = ?, number = ?
                     WHERE id = ?''', (name, description, number, candidate_id))
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Calon diperbarui'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/candidates/<int:candidate_id>', methods=['DELETE'])
@admin_required
def delete_candidate(candidate_id):
    """Hapus calon ketua"""
    try:
        conn = get_db()
        c = conn.cursor()
        c.execute('DELETE FROM candidates WHERE id = ?', (candidate_id,))
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Calon dihapus'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/voters', methods=['GET'])
@admin_required
def admin_get_voters():
    """Dapatkan daftar pemilih"""
    try:
        conn = get_db()
        c = conn.cursor()
        c.execute('''SELECT v.id, v.nim, v.name, v.has_voted, v.voted_at, c.name as voted_for
                     FROM voters v
                     LEFT JOIN candidates c ON v.voted_for = c.id
                     ORDER BY v.nim''')
        voters = c.fetchall()
        conn.close()
        
        return jsonify([dict(row) for row in voters])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/voters', methods=['POST'])
@admin_required
def add_voter():
    """Tambah pemilih baru"""
    try:
        data = request.get_json()
        nim = data.get('nim')
        name = data.get('name')
        
        if not nim or not name:
            return jsonify({'error': 'NIM dan nama diperlukan'}), 400
        
        conn = get_db()
        c = conn.cursor()
        c.execute('''INSERT INTO voters (nim, name)
                     VALUES (?, ?)''', (nim, name))
        conn.commit()
        voter_id = c.lastrowid
        conn.close()
        
        return jsonify({'success': True, 'id': voter_id, 'message': 'Pemilih ditambahkan'})
    except sqlite3.IntegrityError:
        return jsonify({'error': 'NIM sudah terdaftar'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/voters/<int:voter_id>', methods=['DELETE'])
@admin_required
def delete_voter(voter_id):
    """Hapus pemilih"""
    try:
        conn = get_db()
        c = conn.cursor()
        c.execute('DELETE FROM voters WHERE id = ?', (voter_id,))
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Pemilih dihapus'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/stats', methods=['GET'])
@admin_required
def get_stats():
    """Dapatkan statistik voting"""
    try:
        conn = get_db()
        c = conn.cursor()
        
        c.execute('SELECT COUNT(*) as total_voters FROM voters')
        total_voters = c.fetchone()['total_voters']
        
        c.execute('SELECT COUNT(*) as total_voted FROM voters WHERE has_voted = 1')
        total_voted = c.fetchone()['total_voted']
        
        c.execute('SELECT COUNT(*) as total_candidates FROM candidates')
        total_candidates = c.fetchone()['total_candidates']
        
        conn.close()
        
        return jsonify({
            'total_voters': total_voters,
            'total_voted': total_voted,
            'total_candidates': total_candidates,
            'percentage': round((total_voted / total_voters * 100) if total_voters > 0 else 0, 2)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/results', methods=['GET'])
@admin_required
def admin_get_results():
    """Dapatkan hasil voting lengkap"""
    try:
        conn = get_db()
        c = conn.cursor()
        c.execute('''SELECT id, name, number, votes FROM candidates 
                     ORDER BY votes DESC, number ASC''')
        results = c.fetchall()
        conn.close()
        
        return jsonify([dict(row) for row in results])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/admin/reset', methods=['POST'])
@admin_required
def reset_voting():
    """Reset semua voting (hati-hati!)"""
    try:
        conn = get_db()
        c = conn.cursor()
        
        c.execute('UPDATE voters SET has_voted = 0, voted_at = NULL, voted_for = NULL')
        c.execute('UPDATE candidates SET votes = 0')
        
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Voting direset'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# ==================== ERROR HANDLERS ====================

@app.errorhandler(404)
def not_found(error):
    return jsonify({'error': 'Resource not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    return jsonify({'error': 'Internal server error'}), 500

# ==================== MAIN ====================

if __name__ == '__main__':
    init_db()
    app.run(debug=True, host='0.0.0.0', port=5000)
