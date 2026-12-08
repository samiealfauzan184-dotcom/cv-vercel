
import {
  passwordOk,
  makeCookie,
  clearCookie
} from '../lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  // LOGOUT
  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie', clearCookie());
    return res.status(200).json({ ok: true });
  }

  // METHOD CHECK
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Metode tidak didukung'
    });
  }

  // ENVIRONMENT VARIABLE CHECK
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const sessionSecret = process.env.SESSION_SECRET || '';

  console.log('=== CVANISA LOGIN DIAGNOSTIC ===');
  console.log(
    'ADMIN_PASSWORD tersedia:',
    Boolean(adminPassword)
  );
  console.log(
    'SESSION_SECRET tersedia:',
    Boolean(sessionSecret)
  );
  console.log(
    'Password diterima:',
    typeof req.body?.password === 'string'
  );
  console.log(
    'Panjang password input:',
    String(req.body?.password ?? '').length
  );
  console.log(
    'Panjang ADMIN_PASSWORD:',
    adminPassword.length
  );

  // CHECK REQUIRED VARIABLES
  if (!adminPassword || !sessionSecret) {
    console.error('Konfigurasi Environment Variables belum lengkap');

    return res.status(500).json({
      error: 'ADMIN_PASSWORD dan SESSION_SECRET belum dikonfigurasi dengan benar di Vercel.'
    });
  }

  // PASSWORD VALIDATION
  const inputPassword = req.body?.password ?? '';

  if (!passwordOk(inputPassword)) {
    await new Promise((resolve) => setTimeout(resolve, 600));

    console.log('Hasil login: PASSWORD TIDAK COCOK');

    return res.status(401).json({
      error: 'Password salah. Periksa kembali password admin.'
    });
  }

  // CREATE SESSION
  try {
    const cookie = makeCookie();

    res.setHeader('Set-Cookie', cookie);

    console.log('Hasil login: BERHASIL');

    return res.status(200).json({
      ok: true,
      message: 'Login berhasil'
    });

  } catch (error) {
    console.error('Session error:', error.message);

    return res.status(500).json({
      error: 'Gagal membuat session admin.'
    });
  }
}
