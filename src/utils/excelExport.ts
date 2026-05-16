import * as XLSX from 'xlsx';
import { FinancialRecord } from '../types';
import { formatCurrency, formatDate } from './formatters';

export const exportToExcel = (records: FinancialRecord[], fileName: string = 'TaxMaster_Registros') => {
  const data = records.map(record => ({
    'Data': formatDate(record.date),
    'Tipo': getLabel(record.type),
    'Categoria': record.category,
    'Descrição': record.description || '-',
    'Valor': record.value,
    'Tributável': record.isTaxable ? 'Sim' : 'Não'
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Registros');

  // Ajustar larguras das colunas
  const wscols = [
    { wch: 12 }, // Data
    { wch: 15 }, // Tipo
    { wch: 20 }, // Categoria
    { wch: 30 }, // Descrição
    { wch: 12 }, // Valor
    { wch: 10 }, // Tributável
  ];
  worksheet['!cols'] = wscols;

  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

const getLabel = (type: string) => {
  switch (type) {
    case 'income': return 'Rendimento';
    case 'expense': return 'Despesa';
    case 'investment': return 'Investimento';
    case 'extra': return 'Extra';
    default: return type;
  }
};
