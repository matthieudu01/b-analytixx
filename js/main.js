// ===== b-analytixx - Gestion de Bankroll =====
// Application simple pour suivre ses paris et sa bankroll

// ===== Données =====
let bankroll = {
    initial: 1000,      // Solde initial
    current: 1000,     // Solde actuel
    history: []        // Historique des variations
};

let bets = [];         // Liste des paris

// ===== DOM Elements =====
const betForm = document.getElementById('betForm');
const betHistory = document.getElementById('betHistory');
const currentBalanceEl = document.getElementById('currentBalance');
const netProfitEl = document.getElementById('netProfit');
const winRateEl = document.getElementById('winRate');
const bankrollChart = document.getElementById('bankrollChart');

// ===== Initialisation =====
function init() {
    // Charge les données depuis localStorage
    loadData();
    
    // Affiche les données
    updateUI();
    
    // Dessine le graphique
    drawChart();
    
    // Configure les événements
    setupEventListeners();
}

// ===== Chargement des données =====
function loadData() {
    const savedBankroll = localStorage.getItem('b-analytixx-bankroll');
    const savedBets = localStorage.getItem('b-analytixx-bets');
    
    if (savedBankroll) {
        bankroll = JSON.parse(savedBankroll);
    }
    
    if (savedBets) {
        bets = JSON.parse(savedBets);
    }
}

// ===== Sauvegarde des données =====
function saveData() {
    localStorage.setItem('b-analytixx-bankroll', JSON.stringify(bankroll));
    localStorage.setItem('b-analytixx-bets', JSON.stringify(bets));
}

// ===== Mise à jour de l'UI =====
function updateUI() {
    // Met à jour le solde
    currentBalanceEl.textContent = formatCurrency(bankroll.current);
    
    // Met à jour le bénéfice
    const profit = bankroll.current - bankroll.initial;
    netProfitEl.textContent = formatCurrency(profit);
    netProfitEl.className = 'stat-value ' + (profit >= 0 ? 'profit' : 'loss');
    
    // Met à jour le taux de réussite
    const wonBets = bets.filter(b => b.result === 'gagne').length;
    const totalBets = bets.length;
    const winRate = totalBets > 0 ? Math.round((wonBets / totalBets) * 100) : 0;
    winRateEl.textContent = winRate + '%';
    
    // Met à jour l'historique
    renderBetHistory();
    
    // Sauvegarde
    saveData();
    
    // Redessine le graphique
    drawChart();
}

// ===== Formattage =====
function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
}

// ===== Rendu de l'historique =====
function renderBetHistory() {
    // Tri par date (du plus récent au plus ancien)
    const sortedBets = [...bets].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    betHistory.innerHTML = '';
    
    if (sortedBets.length === 0) {
        betHistory.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; color: var(--text-muted);">
                    Aucun pari enregistré. Ajoutez-en un pour commencer !
                </td>
            </tr>
        `;
        return;
    }
    
    sortedBets.forEach(bet => {
        const row = document.createElement('tr');
        
        const profit = bet.result === 'gagne' ? (bet.amount * (bet.odds - 1)) : 0;
        const loss = bet.result === 'perdu' ? bet.amount : 0;
        const gainLoss = profit - loss;
        const isProfit = gainLoss >= 0;
        
        row.innerHTML = `
            <td>${formatDate(bet.date)}</td>
            <td>${bet.match}</td>
            <td>${formatCurrency(bet.amount)}</td>
            <td>${bet.odds.toFixed(2)}</td>
            <td><span class="status ${bet.result}">${getResultLabel(bet.result)}</span></td>
            <td class="${isProfit ? 'profit' : 'loss'}">${isProfit ? '+' : ''}${formatCurrency(gainLoss)}</td>
            <td class="actions">
                ${bet.result === 'en_cours' ? `
                    <button class="btn btn-success" onclick="markBetAs('${bet.id}', 'gagne')">✓</button>
                    <button class="btn btn-danger" onclick="markBetAs('${bet.id}', 'perdu')">✗</button>
                ` : ''}
                <button class="btn btn-danger" onclick="deleteBet('${bet.id}')">🗑</button>
            </td>
        `;
        
        betHistory.appendChild(row);
    });
}

function getResultLabel(result) {
    const labels = {
        'gagne': 'Gagné',
        'perdu': 'Perdu',
        'en_cours': 'En cours'
    };
    return labels[result] || result;
}

// ===== Gestion des paris =====
function addBet(match, amount, odds, result) {
    const bet = {
        id: generateId(),
        date: new Date().toISOString(),
        match: match,
        amount: parseFloat(amount),
        odds: parseFloat(odds),
        result: result
    };
    
    bets.push(bet);
    
    // Met à jour la bankroll
    updateBankroll(bet);
    
    // Met à jour l'UI
    updateUI();
}

function updateBankroll(bet) {
    if (bet.result === 'gagne') {
        const profit = bet.amount * (bet.odds - 1);
        bankroll.current += profit;
        bankroll.history.push({
            date: bet.date,
            amount: profit,
            type: 'gain',
            betId: bet.id
        });
    } else if (bet.result === 'perdu') {
        bankroll.current -= bet.amount;
        bankroll.history.push({
            date: bet.date,
            amount: -bet.amount,
            type: 'perte',
            betId: bet.id
        });
    }
}

function markBetAs(betId, result) {
    const betIndex = bets.findIndex(b => b.id === betId);
    if (betIndex === -1) return;
    
    const oldBet = bets[betIndex];
    const newBet = { ...oldBet, result: result };
    
    // Annule l'effet de l'ancien statut
    if (oldBet.result === 'gagne') {
        const profit = oldBet.amount * (oldBet.odds - 1);
        bankroll.current -= profit;
    } else if (oldBet.result === 'perdu') {
        bankroll.current += oldBet.amount;
    }
    
    // Applique le nouveau statut
    bets[betIndex] = newBet;
    updateBankroll(newBet);
    
    updateUI();
}

function deleteBet(betId) {
    const betIndex = bets.findIndex(b => b.id === betId);
    if (betIndex === -1) return;
    
    const bet = bets[betIndex];
    
    // Annule l'effet du pari
    if (bet.result === 'gagne') {
        const profit = bet.amount * (bet.odds - 1);
        bankroll.current -= profit;
    } else if (bet.result === 'perdu') {
        bankroll.current += bet.amount;
    }
    
    // Supprime le pari
    bets.splice(betIndex, 1);
    
    updateUI();
}

// ===== Graphique =====
function drawChart() {
    if (!bankrollChart) return;
    
    const ctx = bankrollChart.getContext('2d');
    
    // Prépare les données
    const labels = bankroll.history.map((entry, index) => {
        if (index === 0) return 'Initial';
        return formatDate(entry.date);
    });
    
    // Calcule les valeurs cumulées
    const data = [];
    let currentValue = bankroll.initial;
    data.push(currentValue);
    
    bankroll.history.forEach(entry => {
        currentValue += entry.amount;
        data.push(currentValue);
    });
    
    // Efface le canvas
    ctx.clearRect(0, 0, bankrollChart.width, bankrollChart.height);
    
    // Dessine le graphique
    const width = bankrollChart.width;
    const height = bankrollChart.height;
    const margin = 40;
    const graphWidth = width - 2 * margin;
    const graphHeight = height - 2 * margin;
    
    // Trouve les valeurs min/max
    const minValue = Math.min(...data) * 0.95;
    const maxValue = Math.max(...data) * 1.05;
    const valueRange = maxValue - minValue;
    
    // Fonctions pour convertir les coordonnées
    const x = (i) => margin + (i / (data.length - 1)) * graphWidth;
    const y = (v) => margin + graphHeight - ((v - minValue) / valueRange) * graphHeight;
    
    // Dessine la zone sous la courbe
    ctx.beginPath();
    ctx.moveTo(x(0), y(data[0]));
    for (let i = 1; i < data.length; i++) {
        ctx.lineTo(x(i), y(data[i]));
    }
    ctx.lineTo(x(data.length - 1), height - margin);
    ctx.lineTo(x(0), height - margin);
    ctx.closePath();
    
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, 'rgba(14, 165, 233, 0.2)');
    gradient.addColorStop(1, 'rgba(52, 211, 153, 0.05)');
    ctx.fillStyle = gradient;
    ctx.fill();
    
    // Dessine la ligne
    ctx.beginPath();
    ctx.moveTo(x(0), y(data[0]));
    for (let i = 1; i < data.length; i++) {
        ctx.lineTo(x(i), y(data[i]));
    }
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Dessine les points
    ctx.fillStyle = '#34d399';
    for (let i = 0; i < data.length; i++) {
        ctx.beginPath();
        ctx.arc(x(i), y(data[i]), 4, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Dessine les axes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1;
    
    // Axe X
    ctx.beginPath();
    ctx.moveTo(margin, height - margin);
    ctx.lineTo(width - margin, height - margin);
    ctx.stroke();
    
    // Axe Y
    ctx.beginPath();
    ctx.moveTo(margin, margin);
    ctx.lineTo(margin, height - margin);
    ctx.stroke();
    
    // Ajoute les labels de l'axe Y
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px Inter';
    ctx.textAlign = 'right';
    
    const yLabels = [minValue, (minValue + maxValue) / 2, maxValue];
    yLabels.forEach(value => {
        const yPos = y(value);
        ctx.fillText(formatCurrency(value), margin - 10, yPos + 4);
    });
}

// ===== Utilitaires =====
function generateId() {
    return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}

// ===== Événements =====
function setupEventListeners() {
    betForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const match = document.getElementById('matchName').value.trim();
        const amount = document.getElementById('betAmount').value;
        const odds = document.getElementById('betOdds').value;
        const result = document.getElementById('betResult').value;
        
        // Validation
        if (!match) {
            alert('Veuillez entrer un nom de match');
            return;
        }
        
        if (!amount || parseFloat(amount) <= 0) {
            alert('Veuillez entrer un montant valide (supérieur à 0)');
            return;
        }
        
        if (!odds || parseFloat(odds) <= 1) {
            alert('Veuillez entrer une cote valide (supérieure à 1)');
            return;
        }
        
        // Ajoute le pari
        addBet(match, amount, odds, result);
        
        // Réinitialise le formulaire
        betForm.reset();
        document.getElementById('betResult').value = 'en_cours';
    });
    
    // Redessine le graphique quand la fenêtre est redimensionnée
    window.addEventListener('resize', function() {
        const ratio = window.devicePixelRatio || 1;
        bankrollChart.width = bankrollChart.clientWidth * ratio;
        bankrollChart.height = bankrollChart.clientHeight * ratio;
        drawChart();
    });
}

// ===== Initialisation au chargement =====
window.addEventListener('load', init);

// Rendu le graphique réactif
window.addEventListener('resize', function() {
    const ratio = window.devicePixelRatio || 1;
    if (bankrollChart) {
        bankrollChart.width = bankrollChart.clientWidth * ratio;
        bankrollChart.height = bankrollChart.clientHeight * ratio;
        drawChart();
    }
});
