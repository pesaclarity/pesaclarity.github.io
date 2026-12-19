// The calculators on /learn/calculators/: what each asks for, what it
// shows, how it works and what it assumes. The sums are in calc.mjs. Pages
// render each calculator's example at build time, so it reads without
// scripts, and the browser re-runs `compute` as the inputs change.
import {
  changingIncome,
  debtPayoff,
  depositToReach,
  invoiceCheck,
  paymentToClear,
  priceForMargin,
  profit,
  savingsGoal,
} from "./calc.mjs";

export interface CalcInput {
  id: string;
  label: string;
  value: number;
  /** Shown after the box, such as "% a year". */
  unit?: string;
  hint?: string;
  /** Inputs that share a group sit together under its name. */
  group?: string;
}

export interface CalcResult {
  rows: { label: string; value: string; strong?: boolean }[];
  table?: { caption: string; head: string[]; rows: string[][] };
  note?: string;
}

export interface Calculator {
  id: string;
  title: string;
  /** The question it answers, on the list. */
  question: string;
  lead: string;
  inputs: CalcInput[];
  compute: (v: Record<string, number>) => CalcResult;
  method: string[];
  assumptions: string[];
  lesson?: { href: string; label: string };
}

const money = (n: number, places = 0) =>
  n
    .toLocaleString("en-KE", {
      minimumFractionDigits: places,
      maximumFractionDigits: places,
    })
    .replace(/^-/, "−");

const percent = (n: number | null) =>
  n === null ? "Not available" : `${(n * 100).toFixed(1)}%`;

/** "2 years and 4 months", "7 months". */
export function duration(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const part = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  if (y === 0) return part(m, "month");
  if (m === 0) return part(y, "year");
  return `${part(y, "year")} and ${part(m, "month")}`;
}

export const calculators: Calculator[] = [
  {
    id: "debt-repayment",
    title: "Debt repayment",
    question: "How long will it take to pay off a debt?",
    lead: "See how long a loan or debt takes to clear at the payment you can afford, what it costs in interest, and what you'd need to pay to clear it sooner.",
    inputs: [
      { id: "balance", label: "What you owe", value: 50000 },
      { id: "rate", label: "Interest rate", value: 18, unit: "% a year" },
      { id: "payment", label: "What you pay each month", value: 3000 },
      {
        id: "target",
        label: "Clear it in",
        value: 12,
        unit: "months",
        hint: "To see the payment that clears it by then.",
      },
    ],
    compute: (v) => {
      const r = debtPayoff({
        balance: v.balance,
        yearlyRate: v.rate,
        payment: v.payment,
      });
      const needed = paymentToClear({
        balance: v.balance,
        yearlyRate: v.rate,
        months: v.target,
      });
      const rows: CalcResult["rows"] = r
        ? [
            { label: "Paid off in", value: duration(r.months), strong: true },
            { label: "Interest you'll pay", value: money(r.interest) },
            { label: "Total you'll pay", value: money(r.paid) },
          ]
        : [
            {
              label: "Paid off in",
              value: "Never, at this payment",
              strong: true,
            },
          ];
      if (needed !== null && v.target > 0)
        rows.push({
          label: `To clear it in ${duration(v.target)}`,
          value: `${money(Math.ceil(needed))} a month`,
        });
      return {
        rows,
        note: r
          ? undefined
          : "The payment doesn't cover the interest added each month, so the debt never gets smaller.",
      };
    },
    method: [
      "Each month, interest is added at a twelfth of the yearly rate, then your payment comes off.",
      "This repeats until nothing is owed. The last payment is only what's left.",
      "The payment to clear it in a set time uses the standard loan formula: what you owe × r ÷ (1 − (1 + r)^−n), where r is the monthly rate and n the number of months.",
    ],
    assumptions: [
      "The rate stays the same and is charged monthly on what's left.",
      "You pay the same amount each month and borrow nothing more.",
      "Fees, insurance and penalties aren't included. Some lenders charge a flat rate or fees on top, which costs more than this shows.",
    ],
  },
  {
    id: "savings-goal",
    title: "Savings goal",
    question: "How long until I reach a savings goal?",
    lead: "See how long it takes to reach a goal with what you've saved and a monthly deposit, how much interest helps, and what you'd need to put in to get there by a date.",
    inputs: [
      { id: "target", label: "Your goal", value: 100000 },
      { id: "saved", label: "Saved so far", value: 10000 },
      { id: "deposit", label: "You add each month", value: 5000 },
      {
        id: "rate",
        label: "Interest you earn",
        value: 6,
        unit: "% a year",
        hint: "Use 0 if it earns nothing.",
      },
      {
        id: "months",
        label: "Reach it in",
        value: 12,
        unit: "months",
        hint: "To see the deposit that gets you there by then.",
      },
    ],
    compute: (v) => {
      const r = savingsGoal({
        target: v.target,
        saved: v.saved,
        deposit: v.deposit,
        yearlyRate: v.rate,
      });
      const needed = depositToReach({
        target: v.target,
        saved: v.saved,
        yearlyRate: v.rate,
        months: v.months,
      });
      const rows: CalcResult["rows"] = r
        ? [
            {
              label: "You'll get there in",
              value: duration(r.months),
              strong: true,
            },
            { label: "Your deposits", value: money(r.deposits) },
            { label: "Interest earned", value: money(r.interest) },
          ]
        : [
            {
              label: "You'll get there in",
              value: "Over 100 years",
              strong: true,
            },
          ];
      if (needed !== null && v.months > 0)
        rows.push({
          label: `To get there in ${duration(v.months)}`,
          value: `${money(Math.ceil(needed))} a month`,
        });
      return { rows };
    },
    method: [
      "Each month, interest is added at a twelfth of the yearly rate on what you've saved, then your deposit goes in.",
      "Interest earns interest from the next month on, which is what compound interest means.",
      "The deposit to reach the goal by a date solves the same sum backwards: (goal − what you have grown to by then) × r ÷ ((1 + r)^n − 1).",
    ],
    assumptions: [
      "The rate stays the same and interest is added monthly. Many savings products pay a different way, or a rate that changes.",
      "Deposits go in at the end of each month.",
      "Tax on interest, fees and withdrawals aren't included.",
    ],
  },
  {
    id: "changing-income",
    title: "Budget on changing income",
    question: "How do I budget when my income changes every month?",
    lead: "Enter six months of income and your monthly essentials. See your lowest month, how fast a buffer fills, and what's free to spend each month.",
    inputs: [
      { id: "m1", label: "Month 1", value: 31000, group: "What came in" },
      { id: "m2", label: "Month 2", value: 24500, group: "What came in" },
      { id: "m3", label: "Month 3", value: 38000, group: "What came in" },
      { id: "m4", label: "Month 4", value: 22000, group: "What came in" },
      { id: "m5", label: "Month 5", value: 29500, group: "What came in" },
      { id: "m6", label: "Month 6", value: 41000, group: "What came in" },
      { id: "essentials", label: "Essentials each month", value: 23000 },
      {
        id: "buffer",
        label: "Buffer target",
        value: 23000,
        hint: "One month of essentials is a common start.",
      },
    ],
    compute: (v) => {
      const r = changingIncome({
        incomes: [v.m1, v.m2, v.m3, v.m4, v.m5, v.m6],
        essentials: v.essentials,
        bufferTarget: v.buffer,
      })!;
      const rows: CalcResult["rows"] = [
        {
          label: "Free to spend or save, in all",
          value: money(r.free),
          strong: true,
        },
        { label: "Buffer at the end", value: money(r.buffer) },
        { label: "Average month", value: money(r.average) },
        { label: "Lowest month", value: money(r.lowest) },
      ];
      if (r.gapInLowest > 0)
        rows.push({
          label: "Short in the lowest month",
          value: money(r.gapInLowest),
        });
      if (r.short > 0)
        rows.push({
          label: "Not covered by the buffer",
          value: money(r.short),
        });
      return {
        rows,
        table: {
          caption: "Month by month",
          head: ["Month", "In", "Left over", "Buffer", "Free"],
          rows: r.rows.map((m, i) => [
            String(i + 1),
            money(m.income),
            money(m.left),
            money(m.buffer),
            money(m.free),
          ]),
        },
      };
    },
    method: [
      "Each month, essentials come out first.",
      "What's left goes into the buffer until it reaches its target. Anything beyond that is free to spend or save.",
      "In a month that comes up short, the buffer pays the gap. If the buffer can't, the rest shows as not covered.",
    ],
    assumptions: [
      "Your essentials are the same each month. Spread yearly costs, such as school fees, as a monthly share.",
      "The buffer starts empty.",
    ],
    lesson: {
      href: "/learn/budget-on-changing-income/",
      label: "Budget when your income changes every month",
    },
  },
  {
    id: "profit-and-margin",
    title: "Profit and margin",
    question: "Is my business making money, and what should I charge?",
    lead: "Work out a month's gross and net profit, your margins and the sales you need to break even, and the price that gives the margin you want.",
    inputs: [
      {
        id: "sales",
        label: "Sales this month",
        value: 180000,
        group: "The month",
      },
      {
        id: "cost",
        label: "What the goods sold cost you",
        value: 126000,
        group: "The month",
      },
      {
        id: "running",
        label: "Running costs",
        value: 35000,
        group: "The month",
        hint: "Rent, wages, transport, power and charges.",
      },
      {
        id: "itemCost",
        label: "An item costs you",
        value: 70,
        group: "Pricing one item",
      },
      {
        id: "margin",
        label: "Margin you want",
        value: 30,
        unit: "%",
        group: "Pricing one item",
      },
    ],
    compute: (v) => {
      const r = profit({
        sales: v.sales,
        costOfSales: v.cost,
        runningCosts: v.running,
      });
      const p = priceForMargin({ cost: v.itemCost, marginPercent: v.margin });
      return {
        rows: [
          { label: "Net profit", value: money(r.net), strong: true },
          { label: "Gross profit", value: money(r.gross) },
          { label: "Gross margin", value: percent(r.grossMargin) },
          { label: "Net margin", value: percent(r.netMargin) },
          {
            label: "Sales to break even",
            value:
              r.breakEven === null
                ? "Not available"
                : money(Math.ceil(r.breakEven)),
          },
          {
            label: `Price for a ${v.margin}% margin`,
            value: p ? money(p.price, 2) : "Not available",
          },
          {
            label: "That's a markup of",
            value: p ? percent(p.markup) : "Not available",
          },
        ],
      };
    },
    method: [
      "Gross profit is sales minus what the goods you sold cost you. Gross margin is gross profit ÷ sales.",
      "Net profit is gross profit minus running costs.",
      "Break-even sales are running costs ÷ gross margin: the sales at which gross profit just covers them.",
      "The price for a margin is cost ÷ (1 − margin). Markup is the profit on an item ÷ its cost, so it's always bigger than the margin.",
    ],
    assumptions: [
      "The cost of goods sold is what the goods you sold cost, not everything you bought this month.",
      "Your margin stays the same as sales go up or down.",
      "Tax and what you take out for yourself aren't included.",
    ],
    lesson: {
      href: "/learn/profit-is-not-sales/",
      label: "Profit isn't the same as sales",
    },
  },
  {
    id: "invoice-check",
    title: "Invoice payment check",
    question: "Was I paid what the invoice says?",
    lead: "Check a payment against an invoice, with withholding tax and bank charges, and see any gain or loss on the exchange rate.",
    inputs: [
      {
        id: "amount",
        label: "Invoice total",
        value: 1200,
        group: "The invoice",
      },
      {
        id: "wht",
        label: "Tax the client withholds",
        value: 5,
        unit: "%",
        group: "The invoice",
        hint: "In Kenya, KRA sets 5% for professional, consultancy, management and training fees paid to residents, and 3% for contractual fees. Use 0 if they don't withhold.",
      },
      {
        id: "received",
        label: "What arrived",
        value: 1140,
        group: "The payment",
      },
      {
        id: "charges",
        label: "Bank charges taken off",
        value: 0,
        group: "The payment",
      },
      {
        id: "invoiceRate",
        label: "Rate on the invoice",
        value: 129,
        group: "Exchange rate",
        hint: "Shillings per unit of the invoice's currency. Use 0 for an invoice in shillings.",
      },
      {
        id: "settlementRate",
        label: "Rate when it arrived",
        value: 130,
        group: "Exchange rate",
      },
    ],
    compute: (v) => {
      const r = invoiceCheck({
        amount: v.amount,
        withholdingPercent: v.wht,
        received: v.received,
        bankCharges: v.charges,
        invoiceRate: v.invoiceRate,
        settlementRate: v.settlementRate,
      });
      const d = Math.round(r.difference * 100) / 100;
      const rows: CalcResult["rows"] = [
        {
          label: "The payment",
          value:
            d === 0
              ? "Matches the invoice"
              : d < 0
                ? `Short by ${money(-d, 2)}`
                : `Over by ${money(d, 2)}`,
          strong: true,
        },
        { label: "Expected after tax withheld", value: money(r.expected, 2) },
        {
          label: "Tax withheld, a credit for you",
          value: money(r.withheld, 2),
        },
        { label: "Sent by the client", value: money(r.sent, 2) },
      ];
      if (r.fx !== null)
        rows.push({
          label:
            r.fx >= 0
              ? "Exchange gain, in shillings"
              : "Exchange loss, in shillings",
          value: money(Math.abs(r.fx), 2),
        });
      return { rows };
    },
    method: [
      "The client is expected to send the invoice total minus the tax they withhold.",
      "What arrived plus bank charges is what the client sent. The difference from what was expected shows whether they paid short or over.",
      "The exchange gain or loss is what the client sent × (rate when it arrived − rate on the invoice).",
    ],
    assumptions: [
      "Withholding tax is a percentage of the whole invoice. The rates in the hint are KRA's, checked 19 December 2026.",
      "Bank charges were taken off on the way, so the client did send them.",
      "Tax rules for exchange gains and the rate KRA expects you to use can differ from this. Check with KRA or a tax adviser.",
    ],
  },
];
