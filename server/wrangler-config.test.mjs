// A preview must never write into the real database: reports, downloads and percentages sent to it would be real ones
// (README, "Previews and their database").
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const config = JSON.parse(readFileSync(new URL('../wrangler.json', import.meta.url), 'utf8'));

test('previews name their own databases, never the real one', () => {
  const real = config.d1_databases;
  assert.deepEqual(real.map((db) => db.binding), ['DB']);
  // Without the list in env.preview, Cloudflare gives a preview the databases of the top level: the real one.
  const preview = config.env?.preview?.d1_databases;
  assert.ok(Array.isArray(preview), 'env.preview.d1_databases is missing');
  for (const db of preview) {
    assert.equal(db.binding, 'DB');
    assert.match(db.database_id, /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/);
    assert.ok(!real.some((r) => r.database_id === db.database_id || r.database_name === db.database_name), 'the real database');
  }
});
