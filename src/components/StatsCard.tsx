"use client";

import { Stats } from '@/types/bet';
import { formatCurrency, formatPercentage } from '@/lib/bankrollUtils';

interface StatsCardProps {
  stats: Stats;
}

export default function StatsCard({ stats }: StatsCardProps) {
  const {
    totalBets,
    wonBets,
    lostBets,
    winRate,
    totalStaked,
    totalWinnings,
    totalLosses,
    netProfit,
    roi,
  } = stats;

  return (
    <div className="glass p-6 rounded-xl neon-purple mb-8">
      <h2 className="text-xl font-bold mb-6 gradient-text">Statistiques</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total des paris */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-white">{totalBets}</p>
          <p className="text-sm text-gray-400">Total paris</p>
        </div>

        {/* Taux de réussite */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-green-400">{formatPercentage(winRate)}</p>
          <p className="text-sm text-gray-400">Taux de réussite</p>
        </div>

        {/* Bénéfice net */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p
            className={`text-2xl font-bold ${
              netProfit >= 0 ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {formatCurrency(netProfit)}
          </p>
          <p className="text-sm text-gray-400">Bénéfice net</p>
        </div>

        {/* ROI */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p
            className={`text-2xl font-bold ${
              roi >= 0 ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {formatPercentage(roi)}
          </p>
          <p className="text-sm text-gray-400">ROI</p>
        </div>

        {/* Total misé */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p className="text-xl font-bold text-cyan-400">{formatCurrency(totalStaked)}</p>
          <p className="text-sm text-gray-400">Total misé</p>
        </div>

        {/* Total des gains */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p className="text-xl font-bold text-green-400">{formatCurrency(totalWinnings)}</p>
          <p className="text-sm text-gray-400">Total gains</p>
        </div>

        {/* Total des pertes */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p className="text-xl font-bold text-red-400">{formatCurrency(totalLosses)}</p>
          <p className="text-sm text-gray-400">Total pertes</p>
        </div>

        {/* Paris gagnés/perdus */}
        <div className="bg-gray-800/30 p-4 rounded-lg text-center">
          <p className="text-xl font-bold text-white">
            {wonBets}/{lostBets}
          </p>
          <p className="text-sm text-gray-400">Gagnés/Perdu</p>
        </div>
      </div>
    </div>
  );
}
