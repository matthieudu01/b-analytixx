"use client";

import { useEffect, useRef } from 'react';
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Filler, ChartOptions } from 'chart.js';
import { Bankroll } from '@/types/bet';
import { formatCurrency } from '@/lib/bankrollUtils';

// Enregistre les composants nécessaires de Chart.js
Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Filler
);

interface BankrollChartProps {
  bankroll: Bankroll;
}

export default function BankrollChart({ bankroll }: BankrollChartProps) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Prépare les données pour le graphique
    const labels = bankroll.history.map((entry, index) => {
      if (index === 0) return 'Initial';
      return new Date(entry.date).toLocaleDateString('fr-FR', { 
        day: '2-digit', 
        month: 'short' 
      });
    });

    // Calcule les valeurs cumulées de la bankroll
    const cumulativeValues: number[] = [];
    let currentValue = bankroll.initialAmount;
    cumulativeValues.push(currentValue);
    
    bankroll.history.forEach((entry) => {
      currentValue += entry.amount;
      cumulativeValues.push(currentValue);
    });

    const data = {
      labels: labels,
      datasets: [
        {
          label: 'Bankroll (€)',
          data: cumulativeValues,
          borderColor: '#0ea5e9',
          backgroundColor: 'rgba(14, 165, 233, 0.1)',
          borderWidth: 2,
          pointBackgroundColor: '#34d399',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          tension: 0.4,
          fill: true,
        },
      ],
    };

    const options: any = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          callbacks: {
            label: (context: any) => {
              return `Bankroll: ${formatCurrency(context.parsed.y)}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: '#94a3b8',
          },
        },
        y: {
          grid: {
            color: 'rgba(255, 255, 255, 0.05)',
          },
          ticks: {
            color: '#94a3b8',
            callback: (value: any) => formatCurrency(value),
          },
        },
      },
    };

    // Crée ou met à jour le graphique
    if (chartInstance.current) {
      chartInstance.current.data = data;
      chartInstance.current.options = options;
      chartInstance.current.update();
    } else {
      chartInstance.current = new Chart(chartRef.current, {
        type: 'line',
        data: data,
        options: options,
      });
    }

    // Nettoyage
    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, [bankroll]);

  return (
    <div className="glass p-6 rounded-xl neon-cyan mb-8">
      <h2 className="text-xl font-bold mb-6 gradient-text">Évolution de la Bankroll</h2>
      <div className="h-64 md:h-80">
        <canvas ref={chartRef} />
      </div>
    </div>
  );
}
