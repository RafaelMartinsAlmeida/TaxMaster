import React from 'react';
import { TrendingUp, Wallet, ReceiptText, Percent } from 'lucide-react';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { TaxCalculationResult } from '../types';

interface SummaryCardsProps {
  stats: TaxCalculationResult;
}

export function SummaryCards({ stats }: SummaryCardsProps) {
  const cards = [
    {
      title: 'Renda Bruta',
      value: formatCurrency(stats.grossIncome),
      icon: TrendingUp,
      color: 'text-blue-600 dark:text-blue-400',
      bg: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      title: 'Base Tributável',
      value: formatCurrency(stats.baseValue),
      icon: Wallet,
      color: 'text-purple-600 dark:text-purple-400',
      bg: 'bg-purple-50 dark:bg-purple-900/20'
    },
    {
      title: 'Imposto Devido',
      value: formatCurrency(stats.taxDue),
      icon: ReceiptText,
      color: 'text-red-600 dark:text-red-400',
      bg: 'bg-red-50 dark:bg-red-900/20'
    },
    {
      title: 'Alíquota Efetiva',
      value: formatPercent(stats.effectiveRate),
      icon: Percent,
      color: 'text-emerald-600 dark:text-emerald-400',
      bg: 'bg-emerald-50 dark:bg-emerald-900/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <div key={i} className="bg-white dark:bg-brand-card-dark p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-brand-border-dark flex items-center gap-4 transition-colors">
          <div className={`${card.bg} p-3 rounded-xl transition-colors`}>
            <card.icon className={`w-6 h-6 ${card.color}`} />
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{card.title}</p>
            <p className="text-xl font-bold text-slate-900 dark:text-brand-text-dark transition-colors">{card.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
