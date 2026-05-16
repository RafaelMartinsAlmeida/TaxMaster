import React, { useState, useEffect } from 'react';
import { X, Calculator, Info, AlertTriangle } from 'lucide-react';
import { calculateMonthlyTax } from '../utils/calculator';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { motion, AnimatePresence } from 'motion/react';

interface SimulationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SimulationModal({ isOpen, onClose }: SimulationModalProps) {
  const [projectedValue, setProjectedValue] = useState<string>('');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const val = parseFloat(projectedValue) || 0;
    const simRecord = {
      id: 'sim',
      date: new Date().toISOString(),
      type: 'income' as const,
      category: 'Simulação',
      description: 'Simulação de Renda',
      value: val,
      isTaxable: true
    };
    setResult(calculateMonthlyTax([simRecord]));
  }, [projectedValue]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white dark:bg-brand-card-dark w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden transition-colors border border-transparent dark:border-brand-border-dark"
        >
          <div className="p-6 border-b border-slate-100 dark:border-brand-border-dark flex items-center justify-between bg-slate-50/50 dark:bg-brand-bg-dark/50">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">Simulador de Imposto</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Projete seus ganhos futuros</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-brand-bg-dark rounded-full transition-colors text-slate-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Qual sua renda mensal projetada?</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">R$</span>
                <input 
                  type="number" 
                  autoFocus
                  placeholder="0,00"
                  value={projectedValue}
                  onChange={(e) => setProjectedValue(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 dark:bg-brand-bg-dark border-2 border-slate-100 dark:border-brand-border-dark rounded-2xl text-2xl font-bold text-slate-900 dark:text-white focus:border-blue-500 focus:ring-0 transition-all placeholder:text-slate-200 dark:placeholder:text-slate-700"
                />
              </div>
            </div>

            {result && (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 dark:bg-brand-bg-dark p-4 rounded-2xl border border-slate-100 dark:border-brand-border-dark">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Imposto Devido</p>
                    <p className="text-xl font-black text-slate-900 dark:text-brand-text-dark">{formatCurrency(result.taxDue)}</p>
                  </div>
                  <div className="bg-slate-50 dark:bg-brand-bg-dark p-4 rounded-2xl border border-slate-100 dark:border-brand-border-dark">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Alíquota Efetiva</p>
                    <p className="text-xl font-black text-blue-600 dark:text-blue-400">{formatPercent(result.effectiveRate)}</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-brand-border-dark flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                  <div className="text-sm text-blue-900 dark:text-blue-100 leading-relaxed">
                    Com essa renda, você estaria na faixa de <strong>{result.currentBracket.rate * 100}%</strong>.
                    {result.amountToNextBracket && (
                      <p className="mt-1 opacity-80">
                        Faltariam apenas {formatCurrency(result.amountToNextBracket)} para subir de faixa.
                      </p>
                    )}
                  </div>
                </div>

                {result.effectiveRate > 20 && (
                  <div className="p-4 rounded-2xl bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-brand-border-dark flex gap-3">
                    <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                    <div className="text-sm text-orange-900 dark:text-orange-100">
                      <strong>Cuidado!</strong> Sua carga tributária está alta. Considere investimentos dedutíveis como PGBL para reduzir este valor.
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="p-6 bg-slate-50 dark:bg-brand-bg-dark/50 border-t border-slate-100 dark:border-brand-border-dark text-center">
            <button 
              onClick={onClose}
              className="w-full bg-slate-900 dark:bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 dark:hover:bg-blue-700 transition-all active:scale-[0.98] shadow-lg shadow-blue-500/10"
            >
              Concluir Simulação
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
