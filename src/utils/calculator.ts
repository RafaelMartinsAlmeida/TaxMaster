import { FinancialRecord, TaxCalculationResult, TaxBracket } from '../types';
import { MONTHLY_TAX_TABLE, SIMPLIFIED_MONTHLY_DISCOUNT } from '../data/taxTable';

export function calculateMonthlyTax(records: FinancialRecord[]): TaxCalculationResult {
  const taxableIncome = records
    .filter(r => (r.type === 'income' || r.type === 'extra') && r.isTaxable)
    .reduce((acc, curr) => acc + curr.value, 0);

  const deductions = records
    .filter(r => r.type === 'expense')
    .reduce((acc, curr) => acc + curr.value, 0);

  // O contribuinte pode escolher o desconto simplificado se for mais vantajoso
  const standardDeduction = SIMPLIFIED_MONTHLY_DISCOUNT;
  const effectiveDeductions = Math.max(deductions, standardDeduction);
  
  const baseValue = Math.max(0, taxableIncome - effectiveDeductions);

  let currentBracket = MONTHLY_TAX_TABLE[0];
  let nextBracket: TaxBracket | null = null;

  for (let i = 0; i < MONTHLY_TAX_TABLE.length; i++) {
    const bracket = MONTHLY_TAX_TABLE[i];
    if (baseValue <= bracket.limit) {
      currentBracket = bracket;
      nextBracket = MONTHLY_TAX_TABLE[i + 1] || null;
      break;
    }
  }

  const taxDue = (baseValue * currentBracket.rate) - currentBracket.deduction;
  const finalTaxDue = Math.max(0, taxDue);

  const amountToNextBracket = nextBracket ? currentBracket.limit - baseValue : null;

  return {
    grossIncome: taxableIncome,
    taxableIncome,
    totalDeductions: effectiveDeductions,
    baseValue,
    taxDue: finalTaxDue,
    effectiveRate: taxableIncome > 0 ? (finalTaxDue / taxableIncome) * 100 : 0,
    currentBracket,
    nextBracket,
    amountToNextBracket: amountToNextBracket !== null ? Math.max(0, amountToNextBracket) : null
  };
}

export function calculateAnnualStats(records: FinancialRecord[]) {
  // Simplificação: agrupa por mês e soma
  // Em uma app real, poderíamos ter lógica de ajuste anual completa
  const months = Array.from({ length: 12 }, (_, i) => i);
  const monthlyStats = months.map(month => {
    const monthRecords = records.filter(r => new Date(r.date).getMonth() === month);
    return calculateMonthlyTax(monthRecords);
  });

  return {
    annualGrossIncome: monthlyStats.reduce((acc, curr) => acc + curr.grossIncome, 0),
    annualTaxDue: monthlyStats.reduce((acc, curr) => acc + curr.taxDue, 0),
    monthlyStats
  };
}
