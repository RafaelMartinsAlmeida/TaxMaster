import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface RecordFormProps {
  onAdd: (record: {
    date: string;
    type: 'income' | 'expense' | 'extra' | 'investment';
    category: string;
    description: string;
    value: number;
    isTaxable: boolean;
  }) => void;
}

export function RecordForm({ onAdd }: RecordFormProps) {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'income' as 'income' | 'expense' | 'extra' | 'investment',
    category: '',
    description: '',
    value: '',
    isTaxable: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.value || !formData.category) return;

    onAdd({
      ...formData,
      value: parseFloat(formData.value)
    });

    setFormData({
      ...formData,
      category: '',
      description: '',
      value: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-brand-card-dark p-6 rounded-2xl border border-slate-100 dark:border-brand-border-dark shadow-sm space-y-4 transition-colors">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Novo Registro</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Data</label>
          <input 
            type="date" 
            value={formData.date}
            onChange={e => setFormData({...formData, date: e.target.value})}
            className="w-full rounded-lg border-slate-200 dark:border-brand-border-dark dark:bg-brand-bg-dark dark:text-white focus:border-blue-500 focus:ring-blue-500/20 text-sm transition-colors" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tipo</label>
          <select 
            value={formData.type}
            onChange={e => setFormData({...formData, type: e.target.value as any})}
            className="w-full rounded-lg border-slate-200 dark:border-brand-border-dark dark:bg-brand-bg-dark dark:text-white focus:border-blue-500 focus:ring-blue-500/20 text-sm transition-colors cursor-pointer"
          >
            <option value="income">Rendimento</option>
            <option value="expense">Despesa (Dedução)</option>
            <option value="extra">Ganho Extra</option>
            <option value="investment">Investimento</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Categoria</label>
          <input 
            type="text" 
            placeholder="Ex: Salário, Aluguel, Saúde"
            value={formData.category}
            onChange={e => setFormData({...formData, category: e.target.value})}
            className="w-full rounded-lg border-slate-200 dark:border-brand-border-dark dark:bg-brand-bg-dark dark:text-white focus:border-blue-500 focus:ring-blue-500/20 text-sm transition-colors" 
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Valor (R$)</label>
          <input 
            type="number" 
            step="0.01"
            placeholder="0,00"
            value={formData.value}
            onChange={e => setFormData({...formData, value: e.target.value})}
            className="w-full rounded-lg border-slate-200 dark:border-brand-border-dark dark:bg-brand-bg-dark dark:text-white focus:border-blue-500 focus:ring-blue-500/20 text-sm transition-colors" 
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Descrição (opcional)</label>
        <input 
          type="text" 
          placeholder="Detalhes do registro"
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
          className="w-full rounded-lg border-slate-200 dark:border-brand-border-dark dark:bg-brand-bg-dark dark:text-white focus:border-blue-500 focus:ring-blue-500/20 text-sm transition-colors" 
        />
      </div>

      {(formData.type === 'income' || formData.type === 'extra') && (
        <div className="flex items-center gap-2">
          <input 
            type="checkbox" 
            id="taxable"
            checked={formData.isTaxable}
            onChange={e => setFormData({...formData, isTaxable: e.target.checked})}
            className="rounded text-blue-600 focus:ring-blue-500 dark:bg-brand-bg-dark dark:border-brand-border-dark" 
          />
          <label htmlFor="taxable" className="text-sm text-slate-600 dark:text-slate-400">Este rendimento é tributável?</label>
        </div>
      )}

      <button 
        type="submit"
        className="w-full bg-slate-900 dark:bg-blue-600 text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 dark:hover:bg-blue-700 transition-colors"
      >
        <Plus className="w-4 h-4" />
        Adicionar Registro
      </button>
    </form>
  );
}
