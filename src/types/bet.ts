// Types pour la gestion des paris
export type BetStatus = 'gagne' | 'perdu' | 'annule' | 'en_cours';
export type BetType = 'simple' | 'combine' | 'handicap' | 'over_under' | 'autre';

export interface Bet {
  id: string;
  date: Date;
  match: string;
  amount: number; // Montant misé
  odds: number; // Cote
  betType: BetType;
  status: BetStatus;
  result?: string; // Résultat (ex: "2-1", "Nul")
  notes?: string; // Notes optionnelles
}

export interface Bankroll {
  initialAmount: number; // Montant initial
  currentAmount: number; // Montant actuel
  history: BankrollEntry[]; // Historique des variations
}

export interface BankrollEntry {
  date: Date;
  amount: number; // Variation (positive ou négative)
  betId: string; // Référence au pari
  description: string;
}

export interface Stats {
  totalBets: number;
  wonBets: number;
  lostBets: number;
  winRate: number; // Taux de réussite en %
  totalStaked: number; // Total misé
  totalWinnings: number; // Total des gains
  totalLosses: number; // Total des pertes
  netProfit: number; // Bénéfice net
  roi: number; // Retour sur investissement en %
}
