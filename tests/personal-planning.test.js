import test from 'node:test';
import assert from 'node:assert/strict';
import { diagnose, freedomPlan } from '../js/core/personal-planning.js';

test('diagnóstico calcula saldo, reserva e componentes ponderados', () => {
  const r = diagnose({ income: 3000, essential: 1600, other: 500, debt: 300, reserve: 2000 });
  assert.equal(r.balance, 600);
  assert.equal(r.reserveTarget, 11400);
  assert.equal(r.reserveGap, 9400);
  assert.equal(r.savingsRate, 20);
  assert.equal(r.debtRate, 10);
  assert.equal(r.score, 65);
});
test('diagnóstico aceita déficit e limita pontuação', () => {
  const r = diagnose({ income: 1000, essential: 800, other: 300, debt: 500, reserve: 0 });
  assert.equal(r.balance, -600);
  assert.equal(r.score, 0);
  assert.throws(() => diagnose({ income: 0, essential: 100, other: 0, debt: 0, reserve: 0 }));
});
const base = { initial: 0, contribution: 1000, income: 1000, annual: 0, inflation: 0, withdrawal: 4 };
test('liberdade sem juros: meta de 300 mil em 300 meses', () => {
  const r = freedomPlan(base);
  assert.equal(r.target, 300000);
  assert.equal(r.months, 300);
  assert.equal(r.balance, 300000);
});
test('meta já atingida e prazo não atingido', () => {
  assert.equal(freedomPlan({ ...base, initial: 300000 }).months, 0);
  assert.equal(freedomPlan({ ...base, contribution: 0 }).months, null);
});
test('taxa real negativa, inflação e validação', () => {
  const r = freedomPlan({ ...base, annual: 2, inflation: 5 });
  assert.ok(r.real < 0);
  assert.ok(r.months === null || r.months > 300);
  assert.throws(() => freedomPlan({ ...base, withdrawal: 0 }));
  assert.throws(() => freedomPlan({ ...base, contribution: -1 }));
});
