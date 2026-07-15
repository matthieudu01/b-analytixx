"use client";

import { Bet } from '@/types/bet';
import { formatDate, formatCurrency, calculateNetWin } from '@/lib/bankrollUtils';

interface BetListProps {
  bets: Bet[];
  onDeleteBet: (id: string) => void;
  onUpdateBet: (id: string, updates: Partial<Bet>) => void;
}

export default function BetList({ bets, onDeleteBet, onUpdateBet }: BetListProps) {
  if (bets.length === 0) {
    return (
      <div className="glass p-6 rounded-xl text-center text-gray-400">
        <p>Aucun pari enregistré. Ajoutez-en un pour commencer !</p>
      </div>
    );
  }

  // Tri par date (du plus récent au plus ancien)
  const sortedBets = [...bets].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="glass p-6 rounded-xl neon-cyan">
      <h2 className="text-xl font-bold mb-6 gradient-text">Historique des paris</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700/50">
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Date</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Match</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Type</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Montant</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Cote</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Statut</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Gain/Perte</th>
              <th className="py-3 px-4 text-sm font-semibold text-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedBets.map((bet) => {
              const netWin = bet.status === 'gagne' ? calculateNetWin(bet.amount, bet.odds) : 0;
              const loss = bet.status === 'perdu' ? bet.amount : 0;
              const gainLoss = netWin - loss;
              const isPositive = gainLoss >= 0;

              return (
                <tr
                  key={bet.id}
                  className="border-b border-gray-700/30 hover:bg-gray-800/30 transition-colors"
                >
                  <td className="py-3 px-4 text-sm text-gray-300">{formatDate(bet.date)}</td>
                  <td className="py-3 px-4 text-sm text-white">{bet.match}</td>
                  <td className="py-3 px-4 text-sm text-gray-300">
                    {bet.betType.replace('_', ' ')}
                  </td>
                  <td className="py-3 px-4 text-sm text-white">{formatCurrency(bet.amount)}</td>
                  <td className="py-3 px-4 text-sm text-cyan-400">{bet.odds.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        bet.status === 'gagne' 
                          ? 'bg-green-500/20 text-green-400' :
                        bet.status === 'perdu' 
                          ? 'bg-red-500/20 text-red-400' :
                        bet.status === 'annule' 
                          ? 'bg-gray-500/20 text-gray-400' :
                          'bg-yellow-500/20 text-yellow-400'
                      }`}
                    >
                      {bet.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-4 text-sm font-semibold ${
                      isPositive ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {isPositive ? '+' : ''}{formatCurrency(gainLoss)}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      {bet.status === 'en_cours' && (
                        <>
                          <button
                            onClick={() => onUpdateBet(bet.id, { status: 'gagne' })}
                            className="px-2 py-1 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 transition-colors text-xs"
                            title="Marquer comme gagné"
                          >
                            ✓
                          </button>
                          <button
                            onClick={() => onUpdateBet(bet.id, { status: 'perdu' })}
                            className="px-2 py-1 bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors text-xs"
                            title="Marquer comme perdu"
                          >
                            ✗
                          </button>
                        </>
                      )}
                      <button
                        onClick={() => onDeleteBet(bet.id)}
                        className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded hover:bg-gray-500/30 transition-colors text-xs"
                        title="Supprimer"
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
