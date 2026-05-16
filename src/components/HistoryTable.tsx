import React, { useState, useMemo } from 'react';
import { Trash2, TrendingDown, TrendingUp, Landmark, CircleDollarSign, Filter, ArrowUpDown, ChevronDown, ChevronUp } from 'lucide-react';
import { FinancialRecord } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';

interface HistoryTableProps {
  records: FinancialRecord[];
  onDelete: (id: string) => void;
}

type SortField = 'date' | 'value';
type SortOrder = 'asc' | 'desc';

export function HistoryTable({ records, onDelete }: HistoryTableProps) {
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');

  const categories = useMemo(() => {
    const cats = new Set(records.map(r => r.category));
    return Array.from(cats).sort();
  }, [records]);

  const filteredAndSortedRecords = useMemo(() => {
    let result = [...records];

    if (filterType !== 'all') {
      result = result.filter(r => r.type === filterType);
    }

    if (filterCategory !== 'all') {
      result = result.filter(r => r.category === filterCategory);
    }

    result.sort((a, b) => {
      let comparison = 0;
      if (sortBy === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortBy === 'value') {
        comparison = a.value - b.value;
      }
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  }, [records, filterType, filterCategory, sortBy, sortOrder]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'income': return <TrendingUp className="w-4 h-4 text-emerald-600" />;
      case 'expense': return <TrendingDown className="w-4 h-4 text-red-600" />;
      case 'investment': return <Landmark className="w-4 h-4 text-blue-600" />;
      case 'extra': return <CircleDollarSign className="w-4 h-4 text-purple-600" />;
      default: return null;
    }
  };

  const getLabel = (type: string) => {
    switch (type) {
      case 'income': return 'Rendimento';
      case 'expense': return 'Despesa';
      case 'investment': return 'Investimento';
      case 'extra': return 'Rendimento Extra';
      default: return type;
    }
  };

  const toggleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
  };

  return (
    <div className="space-y-4">
      {/* Filters Bar */}
      <div className="bg-white dark:bg-brand-card-dark p-4 rounded-2xl border border-slate-100 dark:border-brand-border-dark shadow-sm flex flex-wrap items-center gap-4 transition-colors">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Filtros:</span>
        </div>

        <select 
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          className="bg-slate-50 dark:bg-brand-bg-dark border-none rounded-lg text-sm text-slate-600 dark:text-slate-300 focus:ring-2 focus:ring-blue-500/20 py-1.5 px-3 transition-colors cursor-pointer"
        >
          <option value="all">Tipos: Todos</option>
          <option value="income">Rendimentos</option>
          <option value="expense">Despesas</option>
          <option value="investment">Investimentos</option>
          <option value="extra">Extras</option>
        </select>

        <select 
          value={filterCategory}
          onChange={e => setFilterCategory(e.target.value)}
          className="bg-slate-50 dark:bg-brand-bg-dark border-none rounded-lg text-sm text-slate-600 dark:text-slate-300 focus:ring-2 focus:ring-blue-500/20 py-1.5 px-3 transition-colors cursor-pointer"
        >
          <option value="all">Categorias: Todas</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <div className="flex-1"></div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ordenar:</span>
        </div>

        <div className="flex items-center gap-1 bg-slate-50 dark:bg-brand-bg-dark p-1 rounded-lg transition-colors">
          <button 
            onClick={() => toggleSort('date')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${sortBy === 'date' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Data {sortBy === 'date' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
          <button 
            onClick={() => toggleSort('value')}
            className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${sortBy === 'value' ? 'bg-white dark:bg-slate-700 shadow-sm text-blue-600 dark:text-blue-400' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
          >
            Valor {sortBy === 'value' && (sortOrder === 'asc' ? '↑' : '↓')}
          </button>
        </div>
      </div>

      {filteredAndSortedRecords.length === 0 ? (
        <div className="bg-white dark:bg-brand-card-dark p-12 text-center rounded-2xl border border-slate-100 dark:border-brand-border-dark shadow-sm transition-colors">
          <p className="text-slate-400 dark:text-slate-500 font-medium">Nenhum registro encontrado para os filtros selecionados.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-brand-card-dark rounded-2xl border border-slate-100 dark:border-brand-border-dark shadow-sm overflow-hidden transition-colors">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-brand-bg-dark border-b border-slate-100 dark:border-brand-border-dark transition-colors">
                  <th className="p-4 text-slate-500 dark:text-slate-400 font-semibold text-sm">Data</th>
                  <th className="p-4 text-slate-500 dark:text-slate-400 font-semibold text-sm">Tipo</th>
                  <th className="p-4 text-slate-500 dark:text-slate-400 font-semibold text-sm">Categoria</th>
                  <th className="p-4 text-slate-500 dark:text-slate-400 font-semibold text-sm">Descrição</th>
                  <th className="p-4 text-slate-500 dark:text-slate-400 font-semibold text-sm text-right">Valor</th>
                  <th className="p-4 text-slate-500 dark:text-slate-400 font-semibold text-sm text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-brand-border-dark">
                {filteredAndSortedRecords.map(record => (
                  <tr key={record.id} className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4 text-sm text-slate-600 dark:text-slate-400 transition-colors">{formatDate(record.date)}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200 transition-colors">
                        {getIcon(record.type)}
                        {getLabel(record.type)}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-md bg-slate-100 dark:bg-brand-bg-dark text-slate-600 dark:text-slate-400 text-xs font-semibold">
                        {record.category}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-500 dark:text-slate-400 truncate max-w-[200px]">{record.description || '-'}</td>
                    <td className="p-4 text-sm font-bold text-slate-900 dark:text-brand-text-dark text-right transition-colors">
                      {record.type === 'expense' ? '-' : ''}{formatCurrency(record.value)}
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => onDelete(record.id)}
                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
