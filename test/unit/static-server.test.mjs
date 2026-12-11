import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer, resolveFile } from '../../scripts/static-server.mjs';

const PUBLIC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public');

test('resolveFile: „/” daje index.html', () => {
  assert.equal(resolveFile(PUBLIC, '/'), path.join(PUBLIC, 'index.html'));
});

test('resolveFile: ścieżka nie wychodzi poza public/, błędny adres daje null', () => {
  assert.equal(resolveFile(PUBLIC, '/../package.json'), path.join(PUBLIC, 'package.json'));
  assert.equal(resolveFile(PUBLIC, '/%2e%2e/%2e%2e/etc/passwd'), path.join(PUBLIC, 'etc/passwd'));
  assert.equal(resolveFile(PUBLIC, '/%00'), null);
  assert.equal(resolveFile(PUBLIC, '/%E0%A4%A'), null);
});

test('serwer: odpowiada 200 na stronie głównej i 404 na brakującym pliku, tylko na 127.0.0.1', async () => {
  const server = createServer(PUBLIC);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port, address } = server.address();
  try {
    assert.equal(address, '127.0.0.1');
    const ok = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(ok.status, 200);
    assert.match(await ok.text(), /Dziennik biegów/);
    assert.equal((await fetch(`http://127.0.0.1:${port}/nie-ma.html`)).status, 404);
    assert.equal((await fetch(`http://127.0.0.1:${port}/`, { method: 'POST' })).status, 405);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
