# CV Nadia Putri + Admin (Vercel + Neon Postgres)

Landing page: `/`   Admin: `/admin` (tidak ada tautan ke admin di landing page)

## Deploy
1. Upload folder ini ke repositori GitHub.
2. Di Vercel: Add New → Project → pilih repositori tersebut → Deploy.
3. Buat database: buka project → tab **Storage** → **Create Database** → **Neon** (Postgres) → hubungkan ke project.
   Vercel otomatis menambahkan `DATABASE_URL` ke Environment Variables.
4. Settings → Environment Variables, tambahkan:
   - `ADMIN_PASSWORD` = password login admin
   - `SESSION_SECRET` = teks acak panjang (misalnya hasil `openssl rand -hex 32`)
5. Deployments → Redeploy supaya variabel terbaca.
6. Buka `https://domain-anda.vercel.app/admin`, masuk dengan password tadi.

Tabel dibuat otomatis dan diisi data contoh saat halaman pertama kali dibuka.
Perubahan di admin muncul di landing page paling lama sekitar 15–60 detik (cache CDN).

## Jalankan lokal
    npm i -g vercel
    vercel link && vercel env pull .env.local
    vercel dev
