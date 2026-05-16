import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { FinancialRecord } from '../types';
import { calculateMonthlyTax } from '../utils/calculator';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface ChartsPanelProps {
  records: FinancialRecord[];
  isDarkMode?: boolean;
}

export function ChartsPanel({ records, isDarkMode }: ChartsPanelProps) {
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  
  const monthlyData = months.map((_, index) => {
    const monthRecords = records.filter(r => new Date(r.date).getMonth() === index);
    return calculateMonthlyTax(monthRecords);
  });

  const incomeData = {
    labels: months,
    datasets: [
      {
        label: 'Renda Bruta (R$)',
        data: monthlyData.map(d => d.grossIncome),
        borderColor: isDarkMode ? 'rgb(96, 165, 250)' : 'rgb(37, 99, 235)',
        backgroundColor: isDarkMode ? 'rgba(96, 165, 250, 0.5)' : 'rgba(37, 99, 235, 0.5)',
        tension: 0.3,
      }
    ],
  };

  const taxData = {
    labels: months,
    datasets: [
      {
        label: 'Imposto Pago (R$)',
        data: monthlyData.map(d => d.taxDue),
        backgroundColor: isDarkMode ? 'rgba(248, 113, 113, 0.8)' : 'rgba(239, 68, 68, 0.7)',
        borderRadius: 6,
      }
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: isDarkMode ? '#cbd5e1' : '#64748b'
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: isDarkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          color: isDarkMode ? '#94a3b8' : '#64748b'
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: isDarkMode ? '#94a3b8' : '#64748b'
        }
      }
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
      <div className="bg-white dark:bg-brand-card-dark p-6 rounded-2xl border border-slate-100 dark:border-brand-border-dark shadow-sm flex flex-col transition-colors">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-300 mb-4 uppercase tracking-wider opacity-50 transition-colors">Evolução de Renda</h3>
        <div className="flex-1 min-h-0">
          <Line options={options} data={incomeData} />
        </div>
      </div>
      <div className="bg-white dark:bg-brand-card-dark p-6 rounded-2xl border border-slate-100 dark:border-brand-border-dark shadow-sm flex flex-col transition-colors">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-300 mb-4 uppercase tracking-wider opacity-50 transition-colors">Imposto Acumulado</h3>
        <div className="flex-1 min-h-0">
          <Bar options={options} data={taxData} />
        </div>
      </div>
    </div>
  );
}
