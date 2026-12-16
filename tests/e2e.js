const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const out = [];
  const log = (...a) => { const s = a.join(' '); console.log(s); out.push(s); };
  const shots = '/home/claude/lab10/evidence/';
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 900, height: 600 } });
  const p = await ctx.newPage();
  const base = 'http://localhost:3000';

  // Task 2: register (invalid, then valid, then duplicate)
  await p.goto(base + '/register', { timeout: 120000 });
  await p.fill('input[name=name]', 'Test Student');
  await p.fill('input[name=email]', 'student@example.com');
  await p.fill('input[name=password]', 'TestPass-Only1');
  await p.screenshot({ path: shots + 'task2-register-form.png' });
  await p.click('button[type=submit]');
  await p.waitForURL('**/login', { timeout: 60000 });
  log('Register OK -> redirected to', p.url());

  await p.goto(base + '/register');
  await p.fill('input[name=name]', 'Dup');
  await p.fill('input[name=email]', 'student@example.com');
  await p.fill('input[name=password]', 'TestPass-Only1');
  await p.click('button[type=submit]');
  await p.waitForURL('**/register?error=taken');
  log('Duplicate email ->', await p.locator('p[role=alert]').innerText());
  await p.screenshot({ path: shots + 'task2-duplicate-error.png' });

  // Task 3: private page without login
  const priv = await ctx.newPage();
  await priv.goto(base + '/account');
  log('Not logged in, /account ->', priv.url());
  await priv.close();

  // wrong password
  await p.goto(base + '/login');
  await p.fill('input[name=email]', 'student@example.com');
  await p.fill('input[name=password]', 'wrong-password');
  await Promise.all([p.waitForResponse(r=>r.request().method()==='POST'), p.click('button[type=submit]')]);
  await p.waitForTimeout(1000);
  log('Wrong password ->', await p.locator('p[role=alert]').innerText());
  // unknown email: same message
  await p.fill('input[name=email]', 'nobody@example.com');
  await p.fill('input[name=password]', 'whatever123');
  await Promise.all([p.waitForResponse(r=>r.request().method()==='POST'), p.click('button[type=submit]')]);
  await p.waitForTimeout(1000);
  log('Unknown email  ->', await p.locator('p[role=alert]').innerText());
  await p.screenshot({ path: shots + 'task3-login-error.png' });

  // correct login
  await p.fill('input[name=email]', 'student@example.com');
  await p.fill('input[name=password]', 'TestPass-Only1');
  await p.click('button[type=submit]');
  await p.waitForURL('**/account');
  log('Login OK ->', p.url(), '|', (await p.locator('section p').innerText()));
  await p.screenshot({ path: shots + 'task3-account-page.png' });

  // Task 4: cookie flags
  const c = (await ctx.cookies()).find(c => c.name === 'session');
  log('Cookie flags: httpOnly=' + c.httpOnly, 'secure=' + c.secure, 'sameSite=' + c.sameSite, 'path=' + c.path,
      'expires in ~' + Math.round((c.expires - Date.now()/1000)/3600) + 'h');
  log('document.cookie =', JSON.stringify(await p.evaluate(() => document.cookie)));
  const oldToken = c.value;

  // logout
  await p.click('text=Log out');
  await p.waitForURL('**/login');
  log('Logout ->', p.url());
  log('Cookie after logout:', JSON.stringify((await ctx.cookies()).filter(c => c.name === 'session')));

  // replay old cookie in a fresh context
  const ctx2 = await b.newContext();
  await ctx2.addCookies([{ name: 'session', value: oldToken, domain: 'localhost', path: '/', httpOnly: true, secure: true, sameSite: 'Lax' }]);
  const p2 = await ctx2.newPage();
  await p2.goto(base + '/account');
  log('Old (stolen) cookie replayed, /account ->', p2.url());
  await p2.screenshot({ path: shots + 'task4-old-cookie-rejected.png' });
  fs.writeFileSync(shots + 'e2e-results.txt', out.join('\n') + '\n');
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
