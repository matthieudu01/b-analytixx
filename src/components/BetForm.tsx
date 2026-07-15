"use client";

import { useState } from 'react';
import { Bet, BetType, BetStatus } from '@/types/bet';
import { generateId } from '@/lib/bankrollUtils';

interface BetFormProps {
  onAddBet: (bet: Bet) => void;
}

export default function BetForm({ onAddBet }: BetFormProps) {
  const [match, setMatch] = useState('');
  const [amount, setAmount] = useState('');
  const [odds, setOdds] = useState('');
  const [betType, setBetType] = useState<BetType>('simple');
  const [status, setStatus] = useState<BetStatus>('en_cours');
  const [result, setResult] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!match.trim()) {
      setError('Le nom du match est obligatoire');
      return;
    }

    const amountNum = parseFloat(amount);
    const oddsNum = parseFloat(odds);

    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Le montant doit être un nombre positif');
      return;
    }

    if (isNaN(oddsNum) || oddsNum <= 1) {
      setError('La cote doit être supérieure à 1');
      return;
    }

    // Création du pari
    const newBet: Bet = {
      id: generateId(),
      date: new Date(),
      match: match.trim(),
      amount: amountNum,
      odds: oddsNum,
      betType,
      status,
      result: result.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    onAddBet(newBet);

    // Réinitialisation du formulaire
    setMatch('');
    setAmount('');
    setOdds('');
    setBetType('simple');
    setStatus('en_cours');
    setResult('');
    setNotes('');
  };

  return (
    <div className="glass p-6 rounded-xl neon-cyan mb-8">
      <h2 className="text-xl font-bold mb-6 gradient-text">Ajouter un pari</h2>
      
      {error && (
        <div className="bg-red-500/20 text-red-400 p-3 rounded-lg mb-4 border border-red-500/30">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="match" className="block text-sm font-medium text-gray-300 mb-1">
              Match *
            </label>
            <input
              type="text"
              id="match"
              value={match}
              onChange={(e) => setMatch(e.target.value)}
              placeholder="ex: PSG vs OM"
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          </div>

          <div>
            <label htmlFor="betType" className="block text-sm font-medium text-gray-300 mb-1">
              Type de pari
            </label>
            <select
              id="betType"
              value={betType}
              onChange={(e) => setBetType(e.target.value as BetType)}
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <option value="simple">Simple</option>
              <option value="combine">Combiné</option>
              <option value="handicap">Handicap</option>
              <option value="over_under">Over/Under</option>
              <option value="autre">Autre</option>
            </select>
          </div>

          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-300 mb-1">
              Montant (€) *
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="ex: 50"
              min="0.01"
              step="0.01"
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          </div>

          <div>
            <label htmlFor="odds" className="block text-sm font-medium text-gray-300 mb-1">
              Cote *
            </label>
            <input
              type="number"
              id="odds"
              value={odds}
              onChange={(e) => setOdds(e.target.value)}
              placeholder="ex: 2.10"
              min="1.01"
              step="0.01"
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-300 mb-1">
              Statut
            </label>
            <select
              id="status"
              value={status}
              onChange={(e) => setStatus(e.target.value as BetStatus)}
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
            >
              <option value="en_cours">En cours</option>
              <option value="gagne">Gagné</option>
              <option value="perdu">Perdu</option>
              <option value="annule">Annulé</option>
            </select>
          </div>

          <div>
            <label htmlFor="result" className="block text-sm font-medium text-gray-300 mb-1">
              Résultat
            </label>
            <input
              type="text"
              id="result"
              value={result}
              onChange={(e) => setResult(e.target.value)}
              placeholder="ex: 2-1"
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-300 mb-1">
            Notes
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="ex: Pari sûr, conseil d'un pro..."
            rows={2}
            className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 resize-none"
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold py-3 px-6 rounded-lg hover:from-cyan-400 hover:to-emerald-400 transition-all duration-300 neon-cyan"
          >
            Ajouter le pari
          </button>
          <button
            type="reset"
            onClick={() => {
              setMatch('');
              setAmount('');
              setOdds('');
              setBetType('simple');
              setStatus('en_cours');
              setResult('');
              setNotes('');
              setError(null);
            }}
            className="flex-1 bg-gray-700/50 text-gray-300 font-semibold py-3 px-6 rounded-lg hover:bg-gray-600/50 transition-all duration-300 border border-gray-600"
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}
