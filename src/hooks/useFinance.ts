import { useState, useEffect, useMemo } from 'react';
import { FinancialRecord } from '../types';
import { loadRecords, saveRecords } from '../utils/storage';
import { calculateMonthlyTax } from '../utils/calculator';

export function useFinance() {
  const [records, setRecords] = useState<FinancialRecord[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  useEffect(() => {
    if (records.length > 0) {
      saveRecords(records);
    }
  }, [records]);

  const addRecord = (record: Omit<FinancialRecord, 'id'>) => {
    const newRecord = { ...record, id: crypto.randomUUID() };
    setRecords(prev => [...prev, newRecord]);
  };

  const deleteRecord = (id: string) => {
    setRecords(prev => prev.filter(r => r.id !== id));
  };

  const currentMonthRecords = useMemo(() => {
    return records.filter(r => {
      const date = new Date(r.date);
      return date.getMonth() === selectedMonth && date.getFullYear() === selectedYear;
    });
  }, [records, selectedMonth, selectedYear]);

  const monthlyTaxConfig = useMemo(() => {
    return calculateMonthlyTax(currentMonthRecords);
  }, [currentMonthRecords]);

  return {
    records,
    currentMonthRecords,
    monthlyTaxConfig,
    selectedMonth,
    setSelectedMonth,
    selectedYear,
    setSelectedYear,
    addRecord,
    deleteRecord
  };
}
