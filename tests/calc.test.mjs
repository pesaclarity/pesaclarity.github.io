// The calculators' sums, checked against the lessons' worked examples and
// against closed-form answers.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  changingIncome,
  compound,
  debtPayoff,
  depositToReach,
  invoiceCheck,
  paymentToClear,
  priceForMargin,
  profit,
  savingsGoal,
} from "../src/lib/calc.mjs";

const near = (a, b, tol = 0.01) =>
  assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test("debt: no interest is the balance over the payment", () => {
  const r = debtPayoff({ balance: 10000, yearlyRate: 0, payment: 1000 });
  assert.equal(r.months, 10);
  near(r.interest, 0);
});

test("debt: the payment to clear in n months clears it in exactly n", () => {
  const balance = 50000;
  const yearlyRate = 18;
  const payment = paymentToClear({ balance, yearlyRate, months: 24 });
  // Standard amortisation: 50,000 at 1.5% a month for 24 months.
  near(payment, 2496.21);
  const r = debtPayoff({ balance, yearlyRate, payment });
  assert.equal(r.months, 24);
  near(r.paid, payment * 24, 0.05);
});

test("debt: a payment no bigger than the interest never clears it", () => {
  assert.equal(
    debtPayoff({ balance: 10000, yearlyRate: 12, payment: 100 }),
    null,
  );
});

test("savings: the deposit to reach a goal reaches it on time", () => {
  const d = depositToReach({
    target: 100000,
    saved: 10000,
    yearlyRate: 6,
    months: 24,
  });
  const r = savingsGoal({
    target: 100000,
    saved: 10000,
    deposit: d,
    yearlyRate: 6,
  });
  assert.equal(r.months, 24);
  near(r.pot, 100000, 0.05);
});

test("savings: with no interest it's simple division", () => {
  near(
    depositToReach({ target: 12000, saved: 0, yearlyRate: 0, months: 12 }),
    1000,
  );
  assert.equal(
    savingsGoal({ target: 12000, saved: 0, deposit: 1000, yearlyRate: 0 })
      .months,
    12,
  );
});

test("compound: 10,000 at 12% a year for 12 months", () => {
  near(compound({ amount: 10000, yearlyRate: 12, months: 12 }), 11268.25);
});

test("changing income: the lesson's six months", () => {
  const r = changingIncome({
    incomes: [31000, 24500, 38000, 22000, 29500, 41000],
    essentials: 23000,
    bufferTarget: 23000,
  });
  assert.equal(r.average, 31000);
  assert.equal(r.lowest, 22000);
  assert.equal(r.gapInLowest, 1000);
  assert.deepEqual(
    r.rows.map((m) => [m.buffer, m.free]),
    [
      [8000, 0],
      [9500, 0],
      [23000, 1500],
      [22000, 0],
      [23000, 5500],
      [23000, 18000],
    ],
  );
  assert.equal(r.free, 25000);
  assert.equal(r.short, 0);
});

test("changing income: a short month with an empty buffer is counted", () => {
  const r = changingIncome({
    incomes: [20000],
    essentials: 23000,
    bufferTarget: 23000,
  });
  assert.equal(r.short, 3000);
});

test("profit: the lesson's shop", () => {
  const r = profit({ sales: 180000, costOfSales: 126000, runningCosts: 35000 });
  assert.equal(r.gross, 54000);
  assert.equal(r.net, 19000);
  near(r.grossMargin, 0.3, 1e-9);
  near(r.breakEven, 116666.67);
});

test("margin and markup: cost 70 at 30% margin sells at 100", () => {
  const r = priceForMargin({ cost: 70, marginPercent: 30 });
  near(r.price, 100);
  near(r.markup, 0.4286, 0.0001);
});

test("invoice: the services page's example", () => {
  const r = invoiceCheck({
    amount: 1200,
    withholdingPercent: 5,
    received: 1140,
    bankCharges: 0,
    invoiceRate: 129,
    settlementRate: 130,
  });
  assert.equal(r.withheld, 60);
  assert.equal(r.expected, 1140);
  assert.equal(r.difference, 0);
  assert.equal(r.fx, 1140);
});

test("invoice: bank charges count as sent, a short payment shows", () => {
  const r = invoiceCheck({
    amount: 1000,
    withholdingPercent: 0,
    received: 970,
    bankCharges: 20,
    invoiceRate: 0,
    settlementRate: 0,
  });
  assert.equal(r.difference, -10);
  assert.equal(r.fx, null);
});
