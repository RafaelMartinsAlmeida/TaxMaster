import { TaxBracket } from '../types';

// Tabelas Progressivas Mensais 2024/2025
export const MONTHLY_TAX_TABLE: TaxBracket[] = [
  { limit: 2259.20, rate: 0, deduction: 0 },
  { limit: 2826.65, rate: 0.075, deduction: 169.44 },
  { limit: 3751.05, rate: 0.15, deduction: 381.44 },
  { limit: 4664.68, rate: 0.225, deduction: 662.77 },
  { limit: Infinity, rate: 0.275, deduction: 896.00 }
];

// Tabelas Progressivas Anuais 2024 (Estimado baseado na mensal)
export const ANNUAL_TAX_TABLE: TaxBracket[] = [
  { limit: 28659.70, rate: 0, deduction: 0 },
  { limit: 35920.00, rate: 0.075, deduction: 2149.48 },
  { limit: 47637.33, rate: 0.15, deduction: 4843.48 },
  { limit: 59246.33, rate: 0.225, deduction: 8416.28 },
  { limit: Infinity, rate: 0.275, deduction: 11378.60 }
];

// Desconto Simplificado Mensal
export const SIMPLIFIED_MONTHLY_DISCOUNT = 564.81;
