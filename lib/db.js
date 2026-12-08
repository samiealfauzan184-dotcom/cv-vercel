import { neon } from '@neondatabase/serverless';
import seed from './seed.js';

export const getSql = () => neon(process.env.DATABASE_URL || process.env.POSTGRES_URL);

let ready;
export function init() {
  return (ready ??= (async () => {
    const sql = getSql();
    await sql`CREATE TABLE IF NOT EXISTS profil (id int PRIMARY KEY, data jsonb NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS items (id serial PRIMARY KEY, tipe text NOT NULL, urutan int NOT NULL DEFAULT 0, data jsonb NOT NULL)`;
    const ins = await sql`INSERT INTO profil (id, data) VALUES (1, ${JSON.stringify(seed.profil)}::jsonb) ON CONFLICT (id) DO NOTHING RETURNING id`;
    if (ins.length) {
      for (const t of ['sosial', 'skill', 'exp', 'edu']) {
        for (const [n, row] of seed[t].entries()) {
          await sql`INSERT INTO items (tipe, urutan, data) VALUES (${t}, ${n}, ${JSON.stringify(row)}::jsonb)`;
        }
      }
    }
  })().catch((e) => { ready = undefined; throw e; }));
}

export async function load() {
  await init();
  const sql = getSql();
  const [p] = await sql`SELECT data FROM profil WHERE id = 1`;
  const rows = await sql`SELECT id, tipe, data FROM items ORDER BY urutan, id`;
  const lists = { sosial: [], skill: [], exp: [], edu: [] };
  for (const r of rows) lists[r.tipe]?.push({ id: r.id, ...r.data });
  return { profil: p?.data ?? seed.profil, lists };
}
