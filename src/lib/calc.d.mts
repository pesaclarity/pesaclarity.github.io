export function debtPayoff(a: {
  balance: number;
  yearlyRate: number;
  payment: number;
}): {
  months: number;
  interest: number;
  paid: number;
  lastPayment: number;
} | null;
export function paymentToClear(a: {
  balance: number;
  yearlyRate: number;
  months: number;
}): number | null;
export function savingsGoal(a: {
  target: number;
  saved: number;
  deposit: number;
  yearlyRate: number;
}): { months: number; interest: number; deposits: number; pot: number } | null;
export function depositToReach(a: {
  target: number;
  saved: number;
  yearlyRate: number;
  months: number;
}): number | null;
export function compound(a: {
  amount: number;
  yearlyRate: number;
  months: number;
}): number;
export function changingIncome(a: {
  incomes: number[];
  essentials: number;
  bufferTarget: number;
}): {
  average: number;
  lowest: number;
  gapInLowest: number;
  rows: { income: number; left: number; buffer: number; free: number }[];
  buffer: number;
  free: number;
  short: number;
} | null;
export function profit(a: {
  sales: number;
  costOfSales: number;
  runningCosts: number;
}): {
  gross: number;
  net: number;
  grossMargin: number | null;
  netMargin: number | null;
  breakEven: number | null;
};
export function priceForMargin(a: {
  cost: number;
  marginPercent: number;
}): { price: number; markup: number | null } | null;
export function invoiceCheck(a: {
  amount: number;
  withholdingPercent: number;
  received: number;
  bankCharges: number;
  invoiceRate: number;
  settlementRate: number;
}): {
  withheld: number;
  expected: number;
  sent: number;
  difference: number;
  fx: number | null;
};
