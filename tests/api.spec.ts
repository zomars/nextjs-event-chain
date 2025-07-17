import { test, expect, request } from '@playwright/test';

test('A→B→C chain works end-to-end', async () => {
  const api = await request.newContext();

  // capture initial store
  const before = await api.get('/api/store');
  const beforeData: any[] = await before.json();

  // fire off A
  const payload = { id: 1, message: 'hello' };
  const aRes = await api.post('/api/a', { data: payload });
  expect(aRes.status()).toBe(202);

  // wait for background chain A→B→C
  await new Promise(r => setTimeout(r, 500));

  // verify store grew
  const after = await api.get('/api/store');
  const afterData: any[] = await after.json();

  expect(afterData.length).toBe(beforeData.length + 1);
  expect(afterData).toContainEqual({ fromB: payload });
});
