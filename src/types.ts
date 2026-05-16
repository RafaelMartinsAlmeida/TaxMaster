export interface FinancialRecord {
  id: string;
  date: string; // ISO format
  type: 'income' | 'expense' | 'extra' | 'investment';
  category: string;
  description: string;
  value: number;
  isTaxable: boolean;
}

export interface TaxBracket {
  limit: number;
  rate: number;
  deduction: number;
}

export interface TaxCalculationResult {
  grossIncome: number;
  taxableIncome: number;
  totalDeductions: number;
  baseValue: number;
  taxDue: number;
  effectiveRate: number;
  currentBracket: TaxBracket;
  nextBracket: TaxBracket | null;
  amountToNextBracket: number | null;
}
