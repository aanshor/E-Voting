// ==================== GLOBAL VARIABLES ====================
let currentNim = null;
let selectedCandidateId = null;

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

// ==================== STEP 1: VERIFICATION ====================

document.getElementById('verifyForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nim = document.getElementById('nim').value.trim();
    
    if (!nim) {
        showMessage('verifyMessage', 'NIM tidak boleh kosong', 'error');
        return;
    }
    
    try {
        const response = await apiCall('/api/check-voter', 'POST', { nim });
        
        if (response.error) {
            showMessage('verifyMessage', response.error, 'error');
            return;
        }
        
        if (response.has_voted) {
            showMessage('verifyMessage', 'Anda sudah melakukan voting sebelumnya', 'warning');
            document.getElementById('verifyForm').reset();
            return;
        }
        
        // Voter valid and can vote
        currentNim = nim;
        
        // Load candidates and move to step 2
        await loadCandidates();
        goToStep2();
        
    } catch (error) {
        showMessage('verifyMessage', 'Terjadi kesalahan. Silakan coba lagi', 'error');
    }
});

// ==================== STEP 2: VOTING ====================

async function loadCandidates() {
    try {
        const candidates = await apiCall('/api/candidates', 'GET');
        
        const container = document.getElementById('candidatesContainer');
        container.innerHTML = '';
        
        candidates.forEach(candidate => {
            const card = document.createElement('div');
            card.className = 'candidate-card';
            card.innerHTML = `
                <div class="candidate-number">${candidate.number}</div>
                <div class="candidate-name">${candidate.name}</div>
                <div class="candidate-description">${candidate.description || 'Calon ketua himpunan'}</div>
                <input type="radio" name="candidate" value="${candidate.id}" 
                       onchange="selectCandidate(${candidate.id}, this.parentElement)">
            `;
            card.addEventListener('click', () => {
                const radio = card.querySelector('input[type="radio"]');
                radio.checked = true;
                selectCandidate(candidate.id, card);
            });
            
            container.appendChild(card);
        });
        
    } catch (error) {
        showMessage('voteMessage', 'Gagal memuat data calon', 'error');
    }
}

function selectCandidate(candidateId, cardElement) {
    // Remove selection from all cards
    document.querySelectorAll('.candidate-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    // Add selection to current card
    cardElement.classList.add('selected');
    selectedCandidateId = candidateId;
    
    // Enable submit button
    document.getElementById('submitVoteBtn').disabled = false;
}

async function submitVote() {
    if (!selectedCandidateId) {
        showMessage('voteMessage', 'Silakan pilih salah satu calon', 'warning');
        return;
    }
    
    if (!currentNim) {
        showMessage('voteMessage', 'NIM tidak ditemukan', 'error');
        return;
    }
    
    // Confirmation dialog
    if (!confirm('Apakah Anda yakin dengan pilihan ini? Pilihan tidak dapat diubah.')) {
        return;
    }
    
    try {
        const response = await apiCall('/api/vote', 'POST', {
            nim: currentNim,
            candidate_id: selectedCandidateId
        });
        
        if (response.error) {
            showMessage('voteMessage', response.error, 'error');
            return;
        }
        
        // Success - move to step 3
        document.getElementById('successMessage').textContent = response.message;
        goToStep3();
        
    } catch (error) {
        showMessage('voteMessage', 'Gagal melakukan voting. Silakan coba lagi', 'error');
    }
}

// ==================== STEP NAVIGATION ====================

function goToStep2() {
    document.getElementById('step1').classList.add('hidden');
    document.getElementById('step2').classList.remove('hidden');
    document.getElementById('step3').classList.add('hidden');
}

function goBackToVerify() {
    document.getElementById('step1').classList.remove('hidden');
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.add('hidden');
    
    document.getElementById('verifyForm').reset();
    currentNim = null;
    selectedCandidateId = null;
    document.getElementById('submitVoteBtn').disabled = true;
}

function goToStep3() {
    document.getElementById('step1').classList.add('hidden');
    document.getElementById('step2').classList.add('hidden');
    document.getElementById('step3').classList.remove('hidden');
}

// ==================== INITIALIZATION ====================

window.addEventListener('DOMContentLoaded', () => {
    // Check if we should load candidates initially
    loadCandidates();
});
