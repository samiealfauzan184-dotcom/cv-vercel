import { passwordOk, makeCookie, clearCookie } from '../lib/auth.js';

export default async function handler(req, res) {
  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', clearCookie());
    return res.status(200).json({ ok: true });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Metode tidak didukung' });
  if (!process.env.ADMIN_PASSWORD || !process.env.SESSION_SECRET) {
    return res.status(500).json({ error: 'ADMIN_PASSWORD dan SESSION_SECRET belum diisi di Environment Variables Vercel.' });
  }
  if (!passwordOk(req.body?.password ?? '')) {
    await new Promise((r) => setTimeout(r, 600));
    return res.status(401).json({ error: 'Password salah.' });
  }
  res.setHeader('Set-Cookie', makeCookie());
  res.status(200).json({ ok: true });
}
