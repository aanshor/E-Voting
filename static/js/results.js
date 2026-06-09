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

// ==================== RESULTS DISPLAY ====================

async function loadResults() {
    try {
        const results = await apiCall('/api/candidates', 'GET');
        
        if (!results) return;
        
        // Calculate total votes
        const totalVotes = results.reduce((sum, r) => sum + (r.votes || 0), 0);
        
        // Display chart
        const chartContainer = document.getElementById('resultsChart');
        chartContainer.innerHTML = '';
        
        if (results.length === 0 || totalVotes === 0) {
            chartContainer.innerHTML = '<p>Belum ada suara masuk</p>';
        } else {
            results.forEach((candidate, index) => {
                const votes = candidate.votes || 0;
                const percentage = totalVotes > 0 ? ((votes / totalVotes) * 100).toFixed(1) : 0;
                
                const bar = document.createElement('div');
                bar.className = 'results-bar';
                bar.innerHTML = `
                    <div class="result-name">
                        <strong>${candidate.number}. ${candidate.name}</strong>
                    </div>
                    <div class="result-bar-container">
                        <div class="result-bar-fill" style="width: ${percentage}%">
                            ${percentage > 5 ? percentage + '%' : ''}
                        </div>
                    </div>
                    <div class="result-votes">${votes} suara</div>
                `;
                
                chartContainer.appendChild(bar);
            });
        }
        
        // Display table
        const tbody = document.getElementById('resultsTableBody');
        tbody.innerHTML = '';
        
        // Sort by votes descending
        const sorted = [...results].sort((a, b) => (b.votes || 0) - (a.votes || 0));
        
        sorted.forEach((candidate, index) => {
            const votes = candidate.votes || 0;
            const percentage = totalVotes > 0 ? ((votes / totalVotes) * 100).toFixed(1) : 0;
            
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${index + 1}</td>
                <td>${candidate.number}</td>
                <td>${candidate.name}</td>
                <td>${votes}</td>
                <td>${percentage}%</td>
            `;
            tbody.appendChild(row);
        });
        
    } catch (error) {
        console.error('Failed to load results:', error);
        document.getElementById('resultsChart').innerHTML = '<p>Error memuat hasil voting</p>';
    }
}

// ==================== AUTO REFRESH ====================

// Load results immediately
loadResults();

// Refresh every 5 seconds
setInterval(loadResults, 5000);
