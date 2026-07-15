"use client";

import { Bankroll } from '@/types/bet';
import { formatCurrency, formatPercentage } from '@/lib/bankrollUtils';

interface BankrollCardProps {
  bankroll: Bankroll;
}

export default function BankrollCard({ bankroll }: BankrollCardProps) {
  const { initialAmount, currentAmount, history } = bankroll;
  const variation = currentAmount - initialAmount;
  const variationPercent = initialAmount > 0 ? (variation / initialAmount) * 100 : 0;
  const isPositive = variation >= 0;

  return (
    <div className="glass p-6 rounded-xl neon-green mb-8">
      <h2 className="text-xl font-bold mb-6 gradient-text">Bankroll</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Solde actuel */}
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-1">Solde actuel</p>
          <p className="text-3xl font-bold text-white">
            {formatCurrency(currentAmount)}
          </p>
        </div>

        {/* Variation */}
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-1">Variation</p>
          <p
            className={`text-2xl font-bold ${
              isPositive ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {isPositive ? '+' : ''}{formatCurrency(variation)}
          </p>
          <p
            className={`text-sm ${
              isPositive ? 'text-green-400/70' : 'text-red-400/70'
            }`}
          >
            {formatPercentage(variationPercent)}
          </p>
        </div>

        {/* Solde initial */}
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-1">Solde initial</p>
          <p className="text-xl font-bold text-gray-300">
            {formatCurrency(initialAmount)}
          </p>
        </div>
      </div>

      {/* Historique des variations */}
      {history.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-700/30">
          <h3 className="text-sm font-semibold text-gray-300 mb-3">Dernières variations</h3>
          <div className="space-y-2">
            {history
              .slice()
              .reverse()
              .slice(0, 5)
              .map((entry, index) => {
                const isPositive = entry.amount >= 0;
                return (
                  <div
                    key={index}
                    className={`flex justify-between items-center px-3 py-2 rounded-lg ${
                      isPositive
                        ? 'bg-green-500/10 text-green-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    <span className="text-sm">{entry.description}</span>
                    <span className="font-semibold">
                      {isPositive ? '+' : ''}{formatCurrency(entry.amount)}
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
