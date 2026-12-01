import { field, readNumber, listenForm } from '../components/forms.js';
import { money, number, percent } from '../core/format.js';
import { drawChart, investmentLines } from '../components/chart.js';
import { diagnose, freedomPlan } from '../core/personal-planning.js';

const sample = { income: 3000, essential: 1600, other: 500, debt: 300, reserve: 2000 };
let healthDraft = null;
let planDraft = { initial: 0, contribution: 500, income: 3000, annual: 8, inflation: 4, withdrawal: 4 };
const amountField = (id, label, value, help = '') => field(id, label, value, { format: 'money', help });
const amount = (form, key, min = 0) => readNumber(form, key, { min, max: 1e8, grouped: true, cents: true });
const focusResult = heading => { if (window.matchMedia('(max-width: 768px)').matches) heading.focus(); };
const metric = (label, value, detail = '') => `<article class="card metric"><p>${label}</p><strong>${value}</strong>${detail ? `<small class="muted">${detail}</small>` : ''}</article>`;
const duration = months => {
  if (months === null) return 'Não atingida em 50 anos';
  if (months === 0) return 'Meta já alcançada';
  const years = Math.floor(months / 12), rest = months % 12;
  return [years ? years + (years === 1 ? ' ano' : ' anos') : '', rest ? rest + (rest === 1 ? ' mês' : ' meses') : ''].filter(Boolean).join(' e ');
};

export function renderHealth(main) {
  const v = healthDraft ?? { income: '', essential: '', other: 0, debt: 0, reserve: 0 };
  main.innerHTML = `
    <header class="page-intro"><p class="eyebrow">Planejar · Diagnóstico</p><h1>Saúde financeira</h1>
      <p class="lead">Entenda seu orçamento, sua reserva e sua capacidade de poupar antes de investir.</p></header>
    <div class="two-cards planning-columns">
      <form id="health-form" class="card stacked" novalidate>
        <h2>Seu orçamento mensal</h2>
        ${amountField('income', 'Renda líquida mensal (R$)', v.income)}
        ${amountField('essential', 'Despesas essenciais (R$)', v.essential, 'Moradia, alimentação, transporte e contas básicas. Não inclua parcelas abaixo.')}
        ${amountField('other', 'Outras despesas mensais (R$)', v.other)}
        ${amountField('debt', 'Parcelas mensais de dívidas (R$)', v.debt, 'Informe o valor pago por mês, não o saldo total da dívida.')}
        ${amountField('reserve', 'Reserva de emergência atual (R$)', v.reserve)}
        <div class="actions"><button type="submit">Calcular diagnóstico</button><button type="button" class="secondary" id="health-example">Usar exemplo</button></div>
        <p class="error" role="alert" id="health-error"></p>
        <p class="muted">Use valores aproximados ou fictícios. Estes dados ficam apenas na memória da aba e não são enviados nem salvos no backup.</p>
      </form>
      <section class="card stacked"><h2 id="health-heading" tabindex="-1">Seu diagnóstico</h2><div id="health-result" aria-live="polite"><p class="muted">Preencha os dados ou use o exemplo para conhecer sua situação financeira.</p></div></section>
    </div>
    <section class="card section"><h2>Como o índice é calculado?</h2><p>Indicador didático próprio, de 0 a 100. Poupança (40% do índice): pontuação máxima ao poupar 20% da renda; reserva (35%): máximo ao cobrir seis meses de despesas essenciais e parcelas; dívidas (25%): máximo sem parcelas, chegando a zero quando elas representam 40% ou mais da renda. Cada indicador é limitado entre 0 e 100. A classificação é ilustrativa, não uma avaliação de crédito ou recomendação de investimento.</p></section>`;
  const q = selector => main.querySelector(selector);
  const form = q('#health-form');
  const output = q('#health-result');
  function show(values) {
    const r = diagnose(values);
    healthDraft = { ...values };
    const tips = [];
    if (r.balance <= 0) tips.push('Revise o orçamento: as despesas já consomem toda a renda ou a ultrapassam.');
    else if (r.savingsRate < 20) tips.push('Avalie formas de ampliar a sobra mensal sem comprometer as necessidades básicas.');
    if (r.debtRate > 0) tips.push('Conheça os juros e as condições das suas dívidas antes de assumir novas parcelas.');
    if (r.reserveGap > 0) tips.push('A reserva de emergência ainda está abaixo da referência ilustrativa de seis meses.');
    if (!tips.length) tips.push('Revise seus objetivos e orçamento periodicamente.');
    output.innerHTML = `
      <div class="health-summary"><div class="health-ring" style="--score:${r.score}%" role="img" aria-label="Pontuação ${r.score} de 100"><span><strong>${r.score}</strong><small>de 100</small></span></div><div><p class="eyebrow">Índice educativo</p><h3>${r.status}</h3><p class="muted">Seu retrato financeiro atual.</p></div></div>
      <div class="stacked">${r.indicators.map(i => `<div><div class="health-meter-label"><strong>${i.label}</strong><span>${i.score}/100</span></div><progress class="health-meter" value="${i.score}" max="100" aria-label="${i.label}"></progress></div>`).join('')}</div>
      <div class="planning-metrics">${metric('Saldo mensal', money(r.balance))}${metric('Despesas mensais', money(r.expenses))}${metric('Renda poupada', percent(r.savingsRate))}${metric('Renda comprometida com dívidas', percent(r.debtRate))}${metric('Reserva de referência', money(r.reserveTarget), number(r.reserveMonths, 1) + ' meses cobertos')}${metric('Falta para a reserva', money(r.reserveGap))}</div>
      <h3>Próximos passos</h3><ul>${tips.map(tip => '<li>' + tip + '</li>').join('')}</ul>
      <button type="button" id="health-plan">Levar sobra mensal ao plano</button>
      <p class="muted">O valor é apenas um ponto de partida. A reserva de emergência não entra automaticamente no patrimônio investível.</p>`;
    q('#health-plan').addEventListener('click', () => {
      planDraft = { ...planDraft, contribution: Math.max(0, r.balance) };
      location.hash = 'liberdade-financeira';
    });
  }
  listenForm(form, q('#health-error'), () => { show({
    income: amount(form, 'income', .01), essential: amount(form, 'essential', .01),
    other: amount(form, 'other'), debt: amount(form, 'debt'), reserve: amount(form, 'reserve')
  }); focusResult(q('#health-heading')); });
  form.addEventListener('input', () => { output.innerHTML = '<p class="muted">Dados alterados. Calcule novamente para atualizar o diagnóstico.</p>'; });
  q('#health-example').addEventListener('click', () => {
    for (const [key, value] of Object.entries(sample)) form.elements[key].value = value.toFixed(2).replace('.', ',');
    form.requestSubmit();
  });
  if (healthDraft) show(healthDraft);
}

export function renderFreedom(main) {
  const v = planDraft;
  main.innerHTML = `
    <header class="page-intro"><p class="eyebrow">Planejar · Longo prazo</p><h1>Liberdade financeira</h1>
      <p class="lead">Estime o patrimônio necessário para gerar a renda que você deseja, em valores de hoje.</p></header>
    <div class="two-cards planning-columns">
      <form id="freedom-form" class="card stacked" novalidate>
        <h2>Monte seu plano</h2>
        ${amountField('initial', 'Patrimônio inicial investível (R$)', v.initial, 'Não inclua a reserva de emergência.')}
        ${amountField('contribution', 'Aporte mensal (R$)', v.contribution, 'Valor em poder de compra de hoje, reajustado pela inflação ao longo do tempo.')}
        ${amountField('income', 'Renda mensal desejada (R$)', v.income)}
        ${field('annual', 'Rentabilidade nominal anual (%)', v.annual, { help: 'Hipótese líquida de taxas e impostos, não uma promessa.' })}
        ${field('inflation', 'Inflação anual (%)', v.inflation)}
        ${field('withdrawal', 'Retirada anual do patrimônio (%)', v.withdrawal, { help: 'Hipótese para estimar o patrimônio-alvo. Não garante renda sustentável.' })}
        <div class="actions"><button type="submit">Calcular meu plano</button><a class="button secondary" href="#saude-financeira">Ver diagnóstico</a></div>
        <p class="error" id="freedom-error" role="alert"></p>
      </form>
      <section class="card stacked"><h2 id="freedom-heading" tabindex="-1">Seu caminho até a meta</h2><div id="freedom-result" aria-live="polite"></div></section>
    </div>
    <section class="card section stacked"><h2>Evolução do patrimônio em valores de hoje</h2><div id="freedom-chart"></div><p class="muted">Aportes no fim de cada mês. Rentabilidade real calculada por (1 + taxa nominal) ÷ (1 + inflação) − 1. O horizonte máximo é de 600 meses. Projeção constante e hipotética, sem oscilações de mercado; não garante renda ou retorno.</p></section>`;
  const q = selector => main.querySelector(selector);
  const form = q('#freedom-form');
  function show(values) {
    const r = freedomPlan(values);
    planDraft = { ...values };
    q('#freedom-result').innerHTML = `
      <p class="eyebrow">Patrimônio-alvo</p><p class="hero-amount">${money(r.target)}</p>
      <div class="planning-metrics">${metric('Tempo estimado', duration(r.months))}${metric('Retorno real anual', percent(r.real))}${metric('Patrimônio ao fim da projeção', money(r.balance))}${metric('Renda mensal pretendida', money(values.income))}</div>
      <p>${r.months === null ? 'Nas premissas informadas, a meta não é alcançada em 50 anos. Experimente alterar o aporte ou a renda pretendida.' : r.months === 0 ? 'Seu patrimônio inicial já alcança o alvo estimado.' : 'Com as premissas informadas, este é o tempo estimado para acumular o patrimônio-alvo.'}</p>
      <p class="muted">Os valores não incluem o saldo fictício do mercado simulado. Dados mantidos apenas nesta aba.</p>`;
    const comparison = [0, 20, 50].map(extra => {
      const contribution = Math.min(1e8, Math.round(values.contribution * (1 + extra / 100) * 100) / 100);
      return { contribution, months: freedomPlan({ ...values, contribution }).months, extra };
    });
    if (values.contribution > 0) q('#freedom-result').insertAdjacentHTML('beforeend', `
      <h3>O efeito de aumentar o aporte</h3>
      <div class="planning-compare">${comparison.map(item => `<div><span>${item.extra ? '+' + item.extra + '%' : 'Aporte atual'} · ${money(item.contribution)}/mês</span><strong>${duration(item.months)}</strong></div>`).join('')}</div>
      <p class="muted">Mesmas premissas, apenas alterando o aporte mensal. Compare hipóteses sem comprometer seu orçamento.</p>`);
    const chart = q('#freedom-chart');
    chart.innerHTML = '';
    if (r.series.length > 1) drawChart(chart, r.series, [...investmentLines, { key: 'target', label: 'Patrimônio-alvo', color: 'var(--chart-blue)', dashed: true }], { label: 'Evolução real do patrimônio e meta' });
    else chart.textContent = 'O patrimônio inicial já atinge a meta estimada.';
  }
  listenForm(form, q('#freedom-error'), () => { show({
    initial: amount(form, 'initial'), contribution: amount(form, 'contribution'), income: amount(form, 'income', .01),
    annual: readNumber(form, 'annual', { max: 30 }), inflation: readNumber(form, 'inflation', { max: 30 }),
    withdrawal: readNumber(form, 'withdrawal', { min: 1, max: 10 })
  }); focusResult(q('#freedom-heading')); });
  form.addEventListener('input', () => {
    q('#freedom-result').textContent = 'Premissas alteradas. Calcule novamente.';
    q('#freedom-chart').textContent = 'Aguardando novo cálculo.';
  });
  show(v);
}
