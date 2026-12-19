// The sums behind the calculators on /learn/calculators/. Plain functions
// with no dependencies, so the pages run them in the browser and the tests
// check them in Node. Rates are yearly percentages; money is in whatever
// currency the person types, rounded only when shown.

/** Monthly rate from a yearly percentage, compounded monthly. */
const monthly = (yearlyPercent) => yearlyPercent / 100 / 12;

/**
 * Paying off a debt with the same payment each month. Interest is added
 * monthly at a twelfth of the yearly rate, then the payment comes off.
 * Returns null if the payment never clears the debt.
 */
export function debtPayoff({ balance, yearlyRate, payment }) {
  const i = monthly(yearlyRate);
  if (balance <= 0) return { months: 0, interest: 0, paid: 0, lastPayment: 0 };
  if (payment <= balance * i) return null;
  let owed = balance;
  let months = 0;
  let interest = 0;
  let lastPayment = payment;
  while (owed > 0.005 && months < 1200) {
    const charge = owed * i;
    interest += charge;
    owed += charge;
    lastPayment = Math.min(payment, owed);
    owed -= lastPayment;
    months += 1;
  }
  return { months, interest, paid: balance + interest, lastPayment };
}

/** The monthly payment that clears a debt in a number of months. */
export function paymentToClear({ balance, yearlyRate, months }) {
  const i = monthly(yearlyRate);
  if (months <= 0) return null;
  if (i === 0) return balance / months;
  return (balance * i) / (1 - (1 + i) ** -months);
}

/**
 * Saving towards a goal: what you have now plus the same deposit at the end
 * of each month, with interest added monthly. Returns the months it takes,
 * or null if the goal isn't reached within 100 years.
 */
export function savingsGoal({ target, saved, deposit, yearlyRate }) {
  const i = monthly(yearlyRate);
  let pot = saved;
  let months = 0;
  let interest = 0;
  while (pot < target - 0.005) {
    if (months >= 1200) return null;
    const earned = pot * i;
    interest += earned;
    pot += earned + deposit;
    months += 1;
  }
  return { months, interest, deposits: deposit * months, pot };
}

/** The monthly deposit that reaches a goal in a number of months. */
export function depositToReach({ target, saved, yearlyRate, months }) {
  const i = monthly(yearlyRate);
  if (months <= 0) return null;
  if (i === 0) return Math.max(0, (target - saved) / months);
  const grown = saved * (1 + i) ** months;
  return Math.max(0, ((target - grown) * i) / ((1 + i) ** months - 1));
}

/** What a sum grows to with interest added monthly, and no deposits. */
export function compound({ amount, yearlyRate, months }) {
  return amount * (1 + monthly(yearlyRate)) ** months;
}

/**
 * Budgeting on changing income, as in the lesson "Budget when your income
 * changes every month": essentials come first each month, what's left fills
 * the buffer up to its target, and only then is money free.
 */
export function changingIncome({ incomes, essentials, bufferTarget }) {
  const months = incomes.filter((n) => Number.isFinite(n));
  if (months.length === 0) return null;
  const total = months.reduce((a, b) => a + b, 0);
  const lowest = Math.min(...months);
  let buffer = 0;
  let free = 0;
  let short = 0;
  const rows = months.map((income) => {
    const left = income - essentials;
    let toBuffer = 0;
    let freeNow = 0;
    if (left < 0) {
      const draw = Math.min(buffer, -left);
      buffer -= draw;
      short += -left - draw;
    } else {
      toBuffer = Math.min(left, Math.max(0, bufferTarget - buffer));
      buffer += toBuffer;
      freeNow = left - toBuffer;
      free += freeNow;
    }
    return { income, left, buffer, free: freeNow };
  });
  return {
    average: total / months.length,
    lowest,
    gapInLowest: Math.max(0, essentials - lowest),
    rows,
    buffer,
    free,
    short,
  };
}

/**
 * A month's profit: gross profit after the cost of the goods sold, then
 * net profit after running costs, with margins and break-even sales.
 */
export function profit({ sales, costOfSales, runningCosts }) {
  const gross = sales - costOfSales;
  const net = gross - runningCosts;
  const grossMargin = sales > 0 ? gross / sales : null;
  return {
    gross,
    net,
    grossMargin,
    netMargin: sales > 0 ? net / sales : null,
    breakEven:
      grossMargin && grossMargin > 0 ? runningCosts / grossMargin : null,
  };
}

/** The price that gives a margin, and the markup that price means. */
export function priceForMargin({ cost, marginPercent }) {
  const m = marginPercent / 100;
  if (m >= 1) return null;
  const price = cost / (1 - m);
  return { price, markup: cost > 0 ? (price - cost) / cost : null };
}

/**
 * Checking a client's payment against an invoice. The client is expected to
 * send the invoice less any tax they withhold; bank charges come off what
 * arrives. An exchange gain or loss is worked out on what the client sent,
 * from the invoice's rate to the rate on the day it arrived.
 */
export function invoiceCheck({
  amount,
  withholdingPercent,
  received,
  bankCharges,
  invoiceRate,
  settlementRate,
}) {
  const withheld = (amount * withholdingPercent) / 100;
  const expected = amount - withheld;
  const sent = received + bankCharges;
  const difference = sent - expected;
  const fx =
    invoiceRate > 0 && settlementRate > 0
      ? sent * (settlementRate - invoiceRate)
      : null;
  return { withheld, expected, sent, difference, fx };
}
