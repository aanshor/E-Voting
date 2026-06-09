// ==================== GLOBAL VARIABLES ====================
let isAdminLoggedIn = false;
let currentTab = 'dashboard';

// ==================== API CALLS ====================

async function apiCall(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
            },
        };
        
        if (data) {
            options.body = JSON.stringify(data);
        }
        
        const response = await fetch(endpoint, options);
        
        if (!response.ok) {
            if (response.status === 401) {
                adminLogout();
                return null;
            }
            throw new Error(`API Error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

function showMessage(elementId, message, type = 'info') {
    const messageEl = document.getElementById(elementId);
    messageEl.textContent = message;
    messageEl.className = `message show ${type}`;
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        messageEl.className = 'message';
    }, 5000);
}

// ==================== LOGIN ====================

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('adminUsername').value;
    const password = document.getElementById('adminPassword').value;
    
    try {
        const response = await apiCall('/api/admin/login', 'POST', { username, password });
        
        if (response.error) {
            showMessage('loginMessage', response.error, 'error');
            return;
        }
        
        isAdminLoggedIn = true;
        showLoginSection(false);
        showAdminDashboard(true);
        
        // Update header
        updateAdminHeader();
        
        // Load initial data
        await loadDashboard();
        await loadCandidatesTable();
        await loadVotersTable();
        
    } catch (error) {
        showMessage('loginMessage', 'Terjadi kesalahan saat login', 'error');
    }
});

function showLoginSection(show) {
    document.getElementById('loginSection').classList.toggle('active', show);
    document.getElementById('loginSection').classList.toggle('hidden', !show);
}

function showAdminDashboard(show) {
    document.getElementById('adminDashboard').classList.toggle('hidden', !show);
}

function updateAdminHeader() {
    const headerRight = document.getElementById('adminHeaderRight');
    if (isAdminLoggedIn) {
        headerRight.innerHTML = '<div class="admin-welcome">Welcome Admin! <button onclick="adminLogout()" class="btn btn-danger" style="margin-left: 10px; padding: 6px 12px;">Logout</button></div>';
    }
}

async function adminLogout() {
    try {
        await apiCall('/api/admin/logout', 'POST');
    } catch (error) {
        console.error('Logout error:', error);
    }
    
    isAdminLoggedIn = false;
    showLoginSection(true);
    showAdminDashboard(false);
    document.getElementById('loginForm').reset();
    document.getElementById('adminHeaderRight').innerHTML = '';
}

// ==================== DASHBOARD ====================

async function loadDashboard() {
    try {
        const stats = await apiCall('/api/admin/stats', 'GET');
        
        if (stats) {
            document.getElementById('statTotalVoters').textContent = stats.total_voters;
            document.getElementById('statTotalVoted').textContent = stats.total_voted;
            document.getElementById('statNotVoted').textContent = stats.total_voters - stats.total_voted;
            document.getElementById('statTotalCandidates').textContent = stats.total_candidates;
            document.getElementById('statPercentage').textContent = stats.percentage + '%';
        }
    } catch (error) {
        console.error('Failed to load dashboard stats:', error);
    }
}

// ==================== CANDIDATES MANAGEMENT ====================

document.getElementById('addCandidateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const number = document.getElementById('candidateNumber').value;
    const name = document.getElementById('candidateName').value;
    const description = document.getElementById('candidateDescription').value;
    
    try {
        const response = await apiCall('/api/admin/candidates', 'POST', { 
            number: parseInt(number),
            name, 
            description 
        });
        
        if (response.error) {
            showMessage('addCandidateMessage', response.error, 'error');
            return;
        }
        
        showMessage('addCandidateMessage', response.message, 'success');
        document.getElementById('addCandidateForm').reset();
        await loadCandidatesTable();
        await loadDashboard();
        
    } catch (error) {
        showMessage('addCandidateMessage', 'Gagal menambah calon', 'error');
    }
});

async function loadCandidatesTable() {
    try {
        const candidates = await apiCall('/api/admin/candidates', 'GET');
        
        if (!candidates) return;
        
        const tbody = document.getElementById('candidatesTableBody');
        tbody.innerHTML = '';
        
        candidates.forEach((candidate, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${candidate.number}</td>
                <td>${candidate.name}</td>
                <td>${candidate.votes}</td>
                <td>
                    <button onclick="deleteCandidate(${candidate.id})" class="btn btn-danger btn-small">Hapus</button>
                </td>
            `;
            tbody.appendChild(row);
        });
        
    } catch (error) {
        console.error('Failed to load candidates:', error);
    }
}

async function deleteCandidate(candidateId) {
    if (!confirm('Apakah Anda yakin ingin menghapus calon ini?')) return;
    
    try {
        const response = await apiCall(`/api/admin/candidates/${candidateId}`, 'DELETE');
        
        if (response.error) {
            alert('Gagal menghapus: ' + response.error);
            return;
        }
        
        await loadCandidatesTable();
        await loadDashboard();
        
    } catch (error) {
        alert('Terjadi kesalahan');
    }
}

// ==================== VOTERS MANAGEMENT ====================

document.getElementById('addVoterForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nim = document.getElementById('voterNim').value;
    const name = document.getElementById('voterName').value;
    
    try {
        const response = await apiCall('/api/admin/voters', 'POST', { nim, name });
        
        if (response.error) {
            showMessage('addVoterMessage', response.error, 'error');
            return;
        }
        
        showMessage('addVoterMessage', response.message, 'success');
        document.getElementById('addVoterForm').reset();
        await loadVotersTable();
        await loadDashboard();
        
    } catch (error) {
        showMessage('addVoterMessage', 'Gagal menambah pemilih', 'error');
    }
});

async function loadVotersTable() {
    try {
        const voters = await apiCall('/api/admin/voters', 'GET');
        
        if (!voters) return;
        
        const tbody = document.getElementById('votersTableBody');
        tbody.innerHTML = '';
        
        voters.forEach((voter) => {
            const row = document.createElement('tr');
            const statusText = voter.has_voted ? 'Sudah Voting' : 'Belum Voting';
            const statusClass = voter.has_voted ? 'success' : 'warning';
            
            row.innerHTML = `
                <td>${voter.nim}</td>
                <td>${voter.name}</td>
                <td><span style="color: var(--${statusClass}-color)">${statusText}</span></td>
                <td>${voter.voted_at ? new Date(voter.voted_at).toLocaleString('id-ID') : '-'}</td>
                <td>${voter.voted_for || '-'}</td>
                <td>
                    <button onclick="deleteVoter(${voter.id})" class="btn btn-danger btn-small">Hapus</button>
                </td>
            `;
            tbody.appendChild(row);
        });
        
    } catch (error) {
        console.error('Failed to load voters:', error);
    }
}

async function deleteVoter(voterId) {
    if (!confirm('Apakah Anda yakin ingin menghapus pemilih ini?')) return;
    
    try {
        const response = await apiCall(`/api/admin/voters/${voterId}`, 'DELETE');
        
        if (response.error) {
            alert('Gagal menghapus: ' + response.error);
            return;
        }
        
        await loadVotersTable();
        await loadDashboard();
        
    } catch (error) {
        alert('Terjadi kesalahan');
    }
}

// ==================== RESULTS ====================

async function loadResults() {
    try {
        const results = await apiCall('/api/admin/results', 'GET');
        
        if (!results) return;
        
        const container = document.getElementById('resultsContainer');
        container.innerHTML = '';
        
        if (results.length === 0) {
            container.innerHTML = '<p>Belum ada data pemilihan</p>';
            return;
        }
        
        const totalVotes = results.reduce((sum, r) => sum + r.votes, 0);
        
        results.forEach((candidate, index) => {
            const percentage = totalVotes > 0 ? ((candidate.votes / totalVotes) * 100).toFixed(1) : 0;
            
            const bar = document.createElement('div');
            bar.className = 'results-bar';
            bar.innerHTML = `
                <div class="result-name">
                    <strong>${index + 1}. ${candidate.name}</strong><br>
                    <small>(Nomor: ${candidate.number})</small>
                </div>
                <div class="result-bar-container">
                    <div class="result-bar-fill" style="width: ${percentage}%">
                        ${percentage > 5 ? percentage + '%' : ''}
                    </div>
                </div>
                <div class="result-votes">${candidate.votes} suara</div>
            `;
            
            container.appendChild(bar);
        });
        
    } catch (error) {
        console.error('Failed to load results:', error);
    }
}

// ==================== SETTINGS ====================

function confirmReset() {
    if (!confirm('PERINGATAN: Ini akan mengatur ulang SEMUA data voting. Tindakan ini tidak dapat dibatalkan!\n\nApakah Anda benar-benar yakin?')) {
        return;
    }
    
    if (!confirm('Tekan OK lagi untuk mengkonfirmasi reset')) {
        return;
    }
    
    resetVoting();
}

async function resetVoting() {
    try {
        const response = await apiCall('/api/admin/reset', 'POST');
        
        if (response.error) {
            alert('Gagal reset: ' + response.error);
            return;
        }
        
        alert(response.message);
        await loadDashboard();
        await loadCandidatesTable();
        await loadVotersTable();
        
    } catch (error) {
        alert('Terjadi kesalahan saat reset');
    }
}

// ==================== TAB NAVIGATION ====================

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (e.target.classList.contains('logout-btn')) return;
        
        const tabName = e.target.getAttribute('data-tab');
        if (!tabName) return;
        
        switchTab(tabName);
    });
});

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.admin-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        if (!btn.classList.contains('logout-btn')) {
            btn.classList.remove('active');
        }
    });
    
    // Show selected tab
    document.getElementById(tabName + 'Tab').classList.add('active');
    
    // Add active class to clicked button
    document.querySelector(`.nav-btn[data-tab="${tabName}"]`).classList.add('active');
    
    // Load data specific to tab
    if (tabName === 'dashboard') {
        loadDashboard();
    } else if (tabName === 'results') {
        loadResults();
    }
    
    currentTab = tabName;
}

// ==================== AUTO REFRESH ====================

setInterval(() => {
    if (isAdminLoggedIn) {
        if (currentTab === 'dashboard') {
            loadDashboard();
        } else if (currentTab === 'results') {
            loadResults();
        } else if (currentTab === 'candidates') {
            loadCandidatesTable();
        } else if (currentTab === 'voters') {
            loadVotersTable();
        }
    }
}, 5000); // Refresh every 5 seconds

// ==================== INITIALIZATION ====================

window.addEventListener('DOMContentLoaded', () => {
    showLoginSection(true);
    showAdminDashboard(false);
});
