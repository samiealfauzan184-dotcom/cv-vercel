// Skema bagian CV. Admin dibentuk otomatis dari sini.
export const PROFIL = [
  ['nama', 'Nama lengkap'], ['peran', 'Peran'], ['ringkasan', 'Profil singkat', 'area'],
  ['email', 'Email'], ['domisili', 'Domisili'], ['portofolio', 'Situs portofolio', 'full']
];
export const SC = {
  sosial: { h: 'Media sosial', ti: 'net', add: 'Tambah akun', nw: { net: '', handle: '', url: 'https://' }, f: [['net', 'Jaringan'], ['handle', 'Nama pengguna'], ['url', 'Tautan', 'full']] },
  skill: { h: 'Keahlian', ti: 'n', add: 'Tambah keahlian', nw: { n: '', lv: 70 }, f: [['n', 'Nama keahlian'], ['lv', 'Tingkat', 'range']] },
  exp: { h: 'Pengalaman kerja', ti: 't', add: 'Tambah pengalaman', nw: { t: 'Jabatan baru', when: '', org: '', pts: '', tags: '' }, f: [['t', 'Jabatan'], ['when', 'Periode'], ['org', 'Perusahaan dan lokasi', 'full'], ['pts', 'Pencapaian (satu per baris)', 'area'], ['tags', 'Tag (pisahkan koma)', 'full']] },
  edu: { h: 'Pendidikan', ti: 't', add: 'Tambah pendidikan', nw: { t: 'Program baru', when: '', org: '', d: '' }, f: [['t', 'Program studi'], ['when', 'Periode'], ['org', 'Institusi dan nilai', 'full'], ['d', 'Keterangan', 'area']] }
};
export function clean(fields, input) {
  const o = {};
  for (const f of fields) {
    const v = String(input?.[f[0]] ?? '').trim().slice(0, 5000);
    o[f[0]] = f[2] === 'range' ? Math.max(0, Math.min(100, parseInt(v, 10) || 0)) : v;
  }
  return o;
}
