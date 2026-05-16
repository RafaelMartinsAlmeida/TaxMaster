/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Download, LayoutDashboard, Database, HelpCircle, Moon, Sun, FileSpreadsheet, Calculator } from 'lucide-react';
import { useFinance } from './hooks/useFinance';
import { SummaryCards } from './components/SummaryCards';
import { AlertPanel } from './components/AlertPanel';
import { RecordForm } from './components/RecordForm';
import { HistoryTable } from './components/HistoryTable';
import { ChartsPanel } from './components/ChartsPanel';
import { exportToJson } from './utils/storage';
import { exportToExcel } from './utils/excelExport';
import { SimulationModal } from './components/SimulationModal';

export default function App() {
  const { 
    records, 
    currentMonthRecords, 
    monthlyTaxConfig, 
    selectedMonth, 
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
    addRecord, 
    deleteRecord 
  } = useFinance();

  const [isSimModalOpen, setIsSimModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const years = [2023, 2024, 2025, 2026];

  return (
    <div className="min-h-screen bg-brand-bg-light dark:bg-brand-bg-dark text-slate-900 dark:text-brand-text-dark font-sans selection:bg-blue-100 selection:text-blue-900 pb-20 transition-colors duration-300">
      {/* Simulation Modal */}
      <SimulationModal 
        isOpen={isSimModalOpen} 
        onClose={() => setIsSimModalOpen(false)} 
      />

      {/* Header */}
      <header className="bg-white dark:bg-brand-card-dark border-b border-slate-100 dark:border-brand-border-dark sticky top-0 z-50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 dark:bg-blue-600 p-1.5 rounded-lg shadow-lg shadow-blue-500/20">
              <Database className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">TaxMaster <span className="text-blue-600 dark:text-blue-400">BR</span></h1>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSimModalOpen(true)}
              className="flex items-center gap-2 text-sm font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400 px-4 py-2 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-all active:scale-95"
            >
              <Calculator className="w-4 h-4" />
              Simular IR
            </button>
            <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
            <button 
              onClick={() => exportToJson(records)}
              className="flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Backup JSON</span>
            </button>
            <div className="w-px h-6 bg-slate-200 dark:bg-slate-700 hidden sm:block"></div>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex items-center gap-2 p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors group"
            >
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-yellow-400 group-hover:rotate-45 transition-transform" />
              ) : (
                <Moon className="w-5 h-5 text-slate-400 group-hover:-rotate-12 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pt-8 space-y-8 animate-in fade-in duration-500">
        {/* Sub Header & Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              Painel Financeiro
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Controle sua tributação e evite surpresas no Leão.</p>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-brand-card-dark p-1 rounded-xl border border-slate-100 dark:border-brand-border-dark shadow-sm transition-colors">
            <select 
              value={selectedMonth}
              onChange={e => setSelectedMonth(parseInt(e.target.value))}
              className="border-none bg-transparent text-sm font-semibold text-slate-700 dark:text-slate-300 focus:ring-0 cursor-pointer"
            >
              {months.map((m, i) => (
                <option key={i} value={i} className="dark:bg-brand-card-dark">{m}</option>
              ))}
            </select>
            <select 
              value={selectedYear}
              onChange={e => setSelectedYear(parseInt(e.target.value))}
              className="border-none bg-transparent text-sm font-semibold text-slate-700 dark:text-slate-300 focus:ring-0 cursor-pointer"
            >
              {years.map(y => (
                <option key={y} value={y} className="dark:bg-brand-card-dark">{y}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Alertas Inteligentes */}
        <AlertPanel stats={monthlyTaxConfig} />

        {/* Resumo Mensal */}
        <SummaryCards stats={monthlyTaxConfig} />

        {/* Dashboards Visuais */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-300 uppercase tracking-widest text-xs opacity-50">Análise de Dados</h3>
            <div className="h-px bg-slate-200 dark:bg-brand-border-dark flex-1"></div>
          </div>
          <ChartsPanel records={records} isDarkMode={isDarkMode} />
        </section>

        {/* Grid Principal */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-800 dark:text-white">Histórico do Mês</h3>
              <button 
                onClick={() => exportToExcel(currentMonthRecords, `Relatorio_IR_${months[selectedMonth]}_${selectedYear}`)}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 py-2 px-4 rounded-lg transition-all"
              >
                <FileSpreadsheet className="w-4 h-4" />
                Exportar Excel
              </button>
            </div>
            <HistoryTable 
              records={currentMonthRecords} 
              onDelete={deleteRecord} 
            />
          </div>

          <div className="space-y-6">
            <h3 className="font-bold text-slate-800 dark:text-white">Novo Lançamento</h3>
            <RecordForm onAdd={addRecord} />
            
            <div className="bg-blue-600 dark:bg-blue-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-200/50 dark:shadow-blue-900/20 relative overflow-hidden group">
              <div className="relative z-10">
                <h4 className="font-bold mb-2 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5" />
                  Dica de Economia
                </h4>
                <p className="text-blue-100 text-sm leading-relaxed mb-4">
                  Despesas com saúde e educação podem ser abatidas integralmente ou até o limite legal para reduzir sua base tributável.
                </p>
                <button className="text-xs font-bold uppercase tracking-wider bg-white/20 hover:bg-white/30 py-2 px-4 rounded-lg transition-all">
                  Saber Mais
                </button>
              </div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="max-w-7xl mx-auto px-4 mt-16 py-8 border-t border-slate-200 dark:border-brand-border-dark flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-400 dark:text-slate-500 text-sm">
        <p>© 2026 TaxMaster BR - Especialista em Finanças Pessoais</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Termos</a>
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Privacidade</a>
          <a href="#" className="hover:text-slate-600 dark:hover:text-slate-300 transition-colors">Suporte</a>
        </div>
      </footer>
    </div>
  );
}

