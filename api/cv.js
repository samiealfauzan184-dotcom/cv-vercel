import { load } from '../lib/db.js';
import seed from '../lib/seed.js';

const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ok = (u) => (/^https?:\/\//i.test(u) ? u : '#');
const lines = (s, sep) => String(s ?? '').split(sep).map((x) => x.trim()).filter(Boolean);

export default async function handler(req, res) {
  let d;
  try { d = await load(); } catch (err) { console.error(err); d = { profil: seed.profil, lists: { sosial: seed.sosial, skill: seed.skill, exp: seed.exp, edu: seed.edu } }; }
  const p = d.profil, L = d.lists;
  const ini = p.nama.trim().split(/\s+/).slice(0, 2).map((w) => w[0] || '').join('').toUpperCase();

  const html = `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${e(p.nama)}, Curriculum Vitae</title>
<meta name="description" content="CV ${e(p.nama)}, ${e(p.peran)}">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css"></head><body>
<div class="wrap"><div class="top"><span class="brand">${e(ini)}</span></div>
<div class="sheet">
<aside class="rail"><div class="avatar" aria-hidden="true">${e(ini)}</div>
<section><h2>Kontak</h2><ul>
<li><span class="lb">Email</span><a class="v" href="mailto:${e(p.email)}">${e(p.email)}</a></li>
<li><span class="lb">Domisili</span><span class="v">${e(p.domisili)}</span></li>
<li><span class="lb">Portofolio</span><a class="v" href="${e(ok(p.portofolio))}">${e(String(p.portofolio).replace(/^https?:\/\//, ''))}</a></li></ul></section>
${L.sosial.length ? `<section class="soc"><h2>Media sosial</h2><ul>${L.sosial.map((s) => `<li><a href="${e(ok(s.url))}"><b>${e(s.net)}</b><small>${e(s.handle)}</small></a></li>`).join('')}</ul></section>` : ''}
${L.skill.length ? `<section><h2>Keahlian</h2><ul>${L.skill.map((s) => { const v = Math.max(0, Math.min(100, +s.lv || 0)); return `<li class="sk"><div><span>${e(s.n)}</span><small>${v}%</small></div><div class="bar"><i style="width:${v}%"></i></div></li>`; }).join('')}</ul></section>` : ''}
</aside>
<main class="main"><header class="hd"><div><h1>${e(p.nama)}</h1><p class="role">${e(p.peran)}</p></div><a class="btn" href="mailto:${e(p.email)}">Hubungi saya</a></header>
<section class="blk"><h2>Profil singkat</h2><p>${e(p.ringkasan)}</p></section>
<section class="blk"><h2>Pengalaman kerja</h2>${L.exp.map((x) => { const pts = lines(x.pts, '\n'), tg = lines(x.tags, ','); return `<article class="ent"><div class="eh"><b>${e(x.t)}</b><span>${e(x.when)}</span></div><p class="org">${e(x.org)}</p>${pts.length ? `<ul class="pts">${pts.map((t) => `<li>${e(t)}</li>`).join('')}</ul>` : ''}${tg.length ? `<ul class="tags">${tg.map((t) => `<li>${e(t)}</li>`).join('')}</ul>` : ''}</article>`; }).join('')}</section>
<section class="blk"><h2>Pendidikan</h2>${L.edu.map((x) => `<article class="ent"><div class="eh"><b>${e(x.t)}</b><span>${e(x.when)}</span></div><p class="org">${e(x.org)}</p>${x.d ? `<p class="dsc">${e(x.d)}</p>` : ''}</article>`).join('')}</section>
<div class="foot"><span>© ${e(p.nama)}</span></div>
</main></div></div></body></html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=15, stale-while-revalidate=60');
  res.status(200).send(html);
}
