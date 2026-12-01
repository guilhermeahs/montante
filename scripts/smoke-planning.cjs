async page => {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('response', r => { if (r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
  const check = (value, name) => { if (!value) throw Error(name); };
  const base = 'http://127.0.0.1:4178/';
  for (const width of [1440, 390, 360]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(base);
    await page.getByRole('link', {name:'Fazer diagnóstico'}).click();
    await page.getByRole('heading',{name:'Saúde financeira',level:1}).waitFor();
    await page.locator('#health-example').click();
    check((await page.locator('.health-ring strong').innerText()) === '65', 'score');
    check((await page.locator('#health-result').innerText()).includes('600,00'), 'saldo');
    check((await page.locator('#health-result').innerText()).includes('11.400,00'), 'reserva');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow saúde '+width);
    check(await page.locator('.health-ring').evaluate(el => getComputedStyle(el).backgroundImage.includes('conic-gradient')), 'CSS');
    await page.locator('#health-plan').click();
    await page.getByRole('heading',{name:'Liberdade financeira',level:1}).waitFor();
    check((await page.locator('#contribution').inputValue()).includes('600,00'), 'integração aporte');
    check((await page.locator('#freedom-result').innerText()).includes('900.000,00'), 'meta');
    await page.locator('#initial').fill('0');
    await page.locator('#contribution').fill('1000');
    await page.locator('#income').fill('1000');
    await page.locator('#annual').fill('0');
    await page.locator('#inflation').fill('0');
    await page.locator('#withdrawal').fill('4');
    await page.locator('#freedom-form button[type=submit]').click();
    check((await page.locator('#freedom-result').innerText()).includes('300.000,00'), 'meta sem juros');
    check((await page.locator('#freedom-result').innerText()).includes('25 anos'), 'prazo');
    check(await page.locator('#freedom-chart svg').count() === 1, 'gráfico');
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'overflow liberdade '+width);
    await page.locator('#withdrawal').fill('0');
    await page.locator('#freedom-form button[type=submit]').click();
    check(Boolean(await page.locator('#freedom-error').innerText()), 'validação de retirada');
    await page.goto(base+'#saude-financeira');
    await page.locator('#income').fill('0');
    await page.locator('#health-form button[type=submit]').click();
    check(Boolean(await page.locator('#health-error').innerText()), 'validação renda');
    console.log('Planejamento OK em '+width+'px');
  }
  check(errors.length === 0, errors.join('; '));
  return 'PLANEJAMENTO OK: 1440, 390 e 360 px, integração, cálculos, validações, CSS, gráfico e zero erros de console, runtime ou HTTP.';
}