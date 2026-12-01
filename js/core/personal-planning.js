import { monthlyFromAnnual } from './financial-engine.js';

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const cents = value => Math.round(value * 100) / 100;
function amount(value, name, min = 0) {
  if (!Number.isFinite(value) || value < min || value > 1e8 || Number(value.toFixed(2)) !== value) {
    throw new RangeError(name + ': informe um valor válido, com até duas casas decimais.');
  }
}

export function diagnose({ income, essential, other, debt, reserve }) {
  amount(income, 'Renda', .01);
  amount(essential, 'Despesas essenciais', .01);
  amount(other, 'Outras despesas');
  amount(debt, 'Parcelas de dívidas');
  amount(reserve, 'Reserva');
  const expenses = cents(essential + other + debt);
  const balance = cents(income - expenses);
  const savingsRate = balance / income * 100;
  const debtRate = debt / income * 100;
  const base = cents(essential + debt);
  const reserveTarget = cents(base * 6);
  const reserveMonths = reserve / base;
  const indicators = [
    { label: 'Capacidade de poupança', score: Math.round(100 * clamp(savingsRate / 20)), weight: 40 },
    { label: 'Reserva de emergência', score: Math.round(100 * clamp(reserveMonths / 6)), weight: 35 },
    { label: 'Comprometimento com dívidas', score: Math.round(100 * clamp(1 - debtRate / 40)), weight: 25 }
  ];
  const score = Math.round(indicators.reduce((sum, item) => sum + item.score * item.weight / 100, 0));
  return { expenses, balance, savingsRate, debtRate, reserveTarget, reserveMonths,
    reserveGap: Math.max(0, cents(reserveTarget - reserve)), indicators, score,
    status: score >= 80 ? 'Bem estruturada' : score >= 50 ? 'Em desenvolvimento' : 'Precisa de atenção' };
}

export function freedomPlan({ initial, contribution, income, annual, inflation, withdrawal }) {
  amount(initial, 'Patrimônio inicial');
  amount(contribution, 'Aporte mensal');
  amount(income, 'Renda desejada', .01);
  if (![annual, inflation].every(value => Number.isFinite(value) && value >= 0 && value <= 30) ||
      !Number.isFinite(withdrawal) || withdrawal < 1 || withdrawal > 10) {
    throw new RangeError('Use rentabilidade e inflação entre 0% e 30%, e retirada entre 1% e 10%.');
  }
  const real = ((1 + annual / 100) / (1 + inflation / 100) - 1) * 100;
  const rate = monthlyFromAnnual(real) / 100;
  const target = income * 12 / (withdrawal / 100);
  const series = [{ month: 0, balance: initial, invested: initial, target }];
  let balance = initial;
  let months = initial >= target ? 0 : null;
  for (let month = 1; months === null && month <= 600; month++) {
    balance = balance * (1 + rate) + contribution;
    series.push({ month, balance, invested: initial + contribution * month, target });
    if (balance >= target) months = month;
  }
  return { real, target, months, balance, series };
}
