import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import app from '../app.js';

const server = app.listen(0);
const base = `http://localhost:${server.address().port}`;

after(() => server.close());

describe('API', () => {
  it('POST /api/reports without token returns 401', async () => {
    const res = await fetch(`${base}/api/reports`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'test', value: 'test', description: 'test' }),
    });
    assert.strictEqual(res.status, 401);
  });

  it('GET /api/unknown returns 404', async () => {
    const res = await fetch(`${base}/api/unknown`);
    assert.strictEqual(res.status, 404);
  });
});