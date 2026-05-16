import React from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { TaxCalculationResult } from '../types';

interface AlertPanelProps {
  stats: TaxCalculationResult;
}

export function AlertPanel({ stats }: AlertPanelProps) {
  const { currentBracket, nextBracket, amountToNextBracket } = stats;

  const getAlertStatus = () => {
    if (!nextBracket) return { color: 'bg-red-50 border-red-100 text-red-800 dark:bg-red-900/20 dark:border-red-900/40 dark:text-red-300', icon: AlertCircle, message: 'Você está na alíquota máxima (27,5%).' };
    
    if (amountToNextBracket !== null && amountToNextBracket < 500) {
      return { 
        color: 'bg-orange-50 border-orange-100 text-orange-800 dark:bg-orange-900/20 dark:border-orange-900/40 dark:text-orange-300', 
        icon: AlertTriangle, 
        message: `Atenção! Você está a meros ${formatCurrency(amountToNextBracket)} da próxima faixa de ${nextBracket.rate * 100}%.`
      };
    }

    if (currentBracket.rate === 0) {
      return { 
        color: 'bg-emerald-50 border-emerald-100 text-emerald-800 dark:bg-emerald-900/20 dark:border-emerald-900/40 dark:text-emerald-300', 
        icon: CheckCircle2, 
        message: 'Status: Isento. Aproveite sua faixa de isenção atual.' 
      };
    }

    return { 
      color: 'bg-blue-50 border-blue-100 text-blue-800 dark:bg-blue-900/20 dark:border-blue-900/40 dark:text-blue-300', 
      icon: Info, 
      message: `Você está na faixa de ${currentBracket.rate * 100}%. Próxima faixa em ${formatCurrency(amountToNextBracket || 0)}.` 
    };
  };

  const status = getAlertStatus();

  return (
    <div className={`p-4 rounded-xl border ${status.color} flex items-start gap-4 transition-all duration-300 animate-in fade-in slide-in-from-top-2`}>
      <status.icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold text-sm">Alerta Inteligente</p>
        <p className="text-sm opacity-90">{status.message}</p>
      </div>
    </div>
  );
}
