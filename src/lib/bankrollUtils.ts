import { Bet, Bankroll, BankrollEntry, Stats } from '@/types/bet';

// Génère un ID unique pour un pari
export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
};

// Calcule le gain potentiel pour un pari
export const calculatePotentialWin = (amount: number, odds: number): number => {
  return amount * odds;
};

// Calcule le gain net pour un pari gagné
export const calculateNetWin = (amount: number, odds: number): number => {
  return amount * (odds - 1);
};

// Met à jour la bankroll après un pari
export const updateBankroll = (
  bankroll: Bankroll,
  bet: Bet
): Bankroll => {
  const newBankroll = { ...bankroll };
  
  if (bet.status === 'gagne') {
    const netWin = calculateNetWin(bet.amount, bet.odds);
    newBankroll.currentAmount += netWin;
    newBankroll.history.push({
      date: new Date(),
      amount: netWin,
      betId: bet.id,
      description: `Gain sur ${bet.match} (cote: ${bet.odds})`,
    });
  } else if (bet.status === 'perdu') {
    newBankroll.currentAmount -= bet.amount;
    newBankroll.history.push({
      date: new Date(),
      amount: -bet.amount,
      betId: bet.id,
      description: `Perte sur ${bet.match}`,
    });
  }
  // Pour 'annule', on ne modifie pas la bankroll
  
  return newBankroll;
};

// Calcule les statistiques à partir des paris
export const calculateStats = (bets: Bet[]): Stats => {
  const totalBets = bets.length;
  const wonBets = bets.filter((bet) => bet.status === 'gagne').length;
  const lostBets = bets.filter((bet) => bet.status === 'perdu').length;
  const winRate = totalBets > 0 ? (wonBets / totalBets) * 100 : 0;
  
  const totalStaked = bets.reduce((sum, bet) => sum + bet.amount, 0);
  const totalWinnings = bets
    .filter((bet) => bet.status === 'gagne')
    .reduce((sum, bet) => sum + calculateNetWin(bet.amount, bet.odds), 0);
  const totalLosses = bets
    .filter((bet) => bet.status === 'perdu')
    .reduce((sum, bet) => sum + bet.amount, 0);
  
  const netProfit = totalWinnings - totalLosses;
  const roi = totalStaked > 0 ? (netProfit / totalStaked) * 100 : 0;
  
  return {
    totalBets,
    wonBets,
    lostBets,
    winRate,
    totalStaked,
    totalWinnings,
    totalLosses,
    netProfit,
    roi,
  };
};

// Formate un montant en euros
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

// Formate un pourcentage
export const formatPercentage = (value: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
};

// Formate une date
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
};

// Données initiales pour la démo
export const initialBets: Bet[] = [
  {
    id: generateId(),
    date: new Date(Date.now() - 86400000 * 2), // Il y a 2 jours
    match: 'PSG vs OM',
    amount: 50,
    odds: 2.10,
    betType: 'simple',
    status: 'gagne',
    result: '2-1',
  },
  {
    id: generateId(),
    date: new Date(Date.now() - 86400000), // Il y a 1 jour
    match: 'Lyon vs Marseille',
    amount: 30,
    odds: 1.80,
    betType: 'simple',
    status: 'perdu',
    result: '0-1',
  },
  {
    id: generateId(),
    date: new Date(),
    match: 'Lille vs Monaco',
    amount: 40,
    odds: 2.50,
    betType: 'simple',
    status: 'en_cours',
  },
];

export const initialBankroll: Bankroll = {
  initialAmount: 1000,
  currentAmount: 1000 + calculateNetWin(50, 2.10) - 30, // 1000 + 55 - 30 = 1025
  history: [
    {
      date: new Date(Date.now() - 86400000 * 2),
      amount: calculateNetWin(50, 2.10),
      betId: initialBets[0].id,
      description: `Gain sur PSG vs OM (cote: 2.10)`,
    },
    {
      date: new Date(Date.now() - 86400000),
      amount: -30,
      betId: initialBets[1].id,
      description: `Perte sur Lyon vs Marseille`,
    },
  ],
};
