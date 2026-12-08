import { authed } from '../lib/auth.js';
import { getSql, load, init } from '../lib/db.js';
import { SC, PROFIL, clean } from '../lib/schema.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (!authed(req)) return res.status(401).json({ error: 'Belum masuk' });
  try {
    if (req.method === 'GET') return res.status(200).json({ schema: SC, profilFields: PROFIL, ...(await load()) });
    if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak didukung' });

    await init();
    const sql = getSql();
    const { do: act, tab, id, data } = req.body || {};

    if (act === 'profil') {
      await sql`UPDATE profil SET data = ${JSON.stringify(clean(PROFIL, data))}::jsonb WHERE id = 1`;
      return res.status(200).json({ ok: true });
    }
    if (!SC[tab]) return res.status(400).json({ error: 'Bagian tidak dikenal' });
    const n = parseInt(id, 10);

    if (act === 'add') {
      const [{ n: next }] = await sql`SELECT COALESCE(MAX(urutan), -1) + 1 AS n FROM items WHERE tipe = ${tab}`;
      await sql`INSERT INTO items (tipe, urutan, data) VALUES (${tab}, ${next}, ${JSON.stringify(SC[tab].nw)}::jsonb)`;
    } else if (act === 'save') {
      await sql`UPDATE items SET data = ${JSON.stringify(clean(SC[tab].f, data))}::jsonb WHERE id = ${n} AND tipe = ${tab}`;
    } else if (act === 'del') {
      await sql`DELETE FROM items WHERE id = ${n} AND tipe = ${tab}`;
    } else if (act === 'up' || act === 'down') {
      const ids = (await sql`SELECT id FROM items WHERE tipe = ${tab} ORDER BY urutan, id`).map((r) => r.id);
      const i = ids.indexOf(n), j = act === 'up' ? i - 1 : i + 1;
      if (i >= 0 && j >= 0 && j < ids.length) {
        [ids[i], ids[j]] = [ids[j], ids[i]];
        for (const [pos, rid] of ids.entries()) await sql`UPDATE items SET urutan = ${pos} WHERE id = ${rid}`;
      }
    } else return res.status(400).json({ error: 'Aksi tidak dikenal' });

    res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Database bermasalah: ' + (e.message || 'tidak diketahui') });
  }
}
