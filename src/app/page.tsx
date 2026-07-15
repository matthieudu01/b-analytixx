"use client";

import { useState, useEffect } from 'react';
import { Bet, Bankroll, Stats, BetStatus, BetType } from '@/types/bet';
import { initialBets, initialBankroll, calculateStats, updateBankroll, generateId } from '@/lib/bankrollUtils';
import BetForm from '@/components/BetForm';
import BetList from '@/components/BetList';
import BankrollCard from '@/components/BankrollCard';
import StatsCard from '@/components/StatsCard';
import BankrollChart from '@/components/BankrollChart';

export default function Home() {
  // Chargement des données depuis localStorage (si disponibles)
  const [bets, setBets] = useState<Bet[]>(() => {
    if (typeof window !== 'undefined') {
      const savedBets = localStorage.getItem('b-analytixx-bets');
      if (savedBets) {
        try {
          const parsed = JSON.parse(savedBets);
          // Convert dates from strings back to Date objects
          return parsed.map((bet: any) => ({
            ...bet,
            date: new Date(bet.date)
          }));
        } catch {
          return initialBets;
        }
      }
    }
    return initialBets;
  });

  const [bankroll, setBankroll] = useState<Bankroll>(() => {
    if (typeof window !== 'undefined') {
      const savedBankroll = localStorage.getItem('b-analytixx-bankroll');
      if (savedBankroll) {
        try {
          const parsed = JSON.parse(savedBankroll);
          return {
            ...parsed,
            history: parsed.history.map((entry: any) => ({
              ...entry,
              date: new Date(entry.date)
            }))
          };
        } catch {
          return initialBankroll;
        }
      }
    }
    return initialBankroll;
  });

  // Sauvegarde dans localStorage à chaque changement
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('b-analytixx-bets', JSON.stringify(bets));
      localStorage.setItem('b-analytixx-bankroll', JSON.stringify(bankroll));
    }
  }, [bets, bankroll]);

  // Calcule les stats à partir des paris
  const stats: Stats = calculateStats(bets);

  // Ajoute un nouveau pari
  const handleAddBet = (newBet: Bet) => {
    const updatedBets = [...bets, newBet];
    setBets(updatedBets);
    
    // Met à jour la bankroll si le pari est déjà terminé
    if (newBet.status === 'gagne' || newBet.status === 'perdu') {
      setBankroll(updateBankroll(bankroll, newBet));
    }
  };

  // Supprime un pari
  const handleDeleteBet = (id: string) => {
    const betToDelete = bets.find((bet) => bet.id === id);
    if (!betToDelete) return;

    // Filtre les paris
    const updatedBets = bets.filter((bet) => bet.id !== id);
    setBets(updatedBets);

    // Met à jour la bankroll (annule l'effet du pari supprimé)
    if (betToDelete.status === 'gagne' || betToDelete.status === 'perdu') {
      // Crée un pari inverse pour annuler l'effet
      const reversedBet: Bet = {
        id: generateId(),
        date: new Date(),
        match: `Annulation: ${betToDelete.match}`,
        amount: betToDelete.amount,
        odds: betToDelete.odds,
        betType: betToDelete.betType,
        status: betToDelete.status === 'gagne' ? 'perdu' : 'gagne',
      };
      setBankroll(updateBankroll(bankroll, reversedBet));
    }
  };

  // Met à jour un pari
  const handleUpdateBet = (id: string, updates: Partial<Bet>) => {
    const originalBet = bets.find((bet) => bet.id === id);
    if (!originalBet) return;

    const updatedBet: Bet = {
      ...originalBet,
      ...updates,
      // Ensure all required fields are present
      id: originalBet.id,
      date: originalBet.date,
      match: originalBet.match,
      amount: originalBet.amount,
      odds: originalBet.odds,
      betType: originalBet.betType,
      status: updates.status || originalBet.status,
    };

    const updatedBets = bets.map((bet) => {
      if (bet.id === id) {
        return updatedBet;
      }
      return bet;
    });
    setBets(updatedBets);

    // Met à jour la bankroll si le statut a changé
    if (originalBet.status !== updatedBet.status && 
        (updatedBet.status === 'gagne' || updatedBet.status === 'perdu')) {
      setBankroll(updateBankroll(bankroll, updatedBet));
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 bg-cyan-400 rounded-full" />
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              b-analytixx
            </h1>
          </div>
          <p className="text-gray-400">Gestion de bankroll pour parieurs intelligents</p>
        </header>

        {/* Graphique de bankroll */}
        <BankrollChart bankroll={bankroll} />

        {/* Bankroll et Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <BankrollCard bankroll={bankroll} />
          <StatsCard stats={stats} />
        </div>

        {/* Formulaire et Liste */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <BetForm onAddBet={handleAddBet} />
          </div>
          <div className="lg:col-span-2">
            <BetList 
              bets={bets} 
              onDeleteBet={handleDeleteBet} 
              onUpdateBet={handleUpdateBet} 
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© 2024 b-analytixx. Tous droits réservés.</p>
          <p className="mt-1">Données sauvegardées localement dans votre navigateur.</p>
        </footer>
      </div>
    </main>
  );
}
