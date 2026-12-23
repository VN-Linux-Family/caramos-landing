// A D1 for tests: an SQLite database in memory (node:sqlite) with the migrations given, behind D1's interface
// (prepare/bind/run/first/all, batch), so that the SQL itself is tested.
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

export function sqliteD1(migrations) {
  const db = new DatabaseSync(':memory:');
  for (const name of migrations) db.exec(readFileSync(new URL(`../migrations/${name}`, import.meta.url), 'utf8'));
  const run = (sql, values) => {
    const result = db.prepare(sql).run(...values);
    return { meta: { last_row_id: Number(result.lastInsertRowid), changes: Number(result.changes) } };
  };
  const all = (sql, values) => ({ results: db.prepare(sql).all(...values).map((row) => ({ ...row })) });
  const statement = (sql, values = []) => ({
    sql,
    values,
    bind: (...next) => statement(sql, next),
    run: async () => run(sql, values),
    first: async () => {
      const row = db.prepare(sql).get(...values);
      return row ? { ...row } : null;
    },
    all: async () => all(sql, values),
  });
  return {
    prepare: (sql) => statement(sql),
    // Like D1: one transaction, nothing else in between, and each statement's rows (a SELECT) or its meta (a write).
    batch: async (statements) => {
      db.exec('BEGIN');
      try {
        const results = statements.map((item) => (/^\s*SELECT/i.test(item.sql) ? all(item.sql, item.values) : run(item.sql, item.values)));
        db.exec('COMMIT');
        return results;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
    sqlite: db,
  };
}
