import { createHmac, timingSafeEqual, createHash } from 'node:crypto';

const COOKIE = 'cv_session';
const secret = () => process.env.SESSION_SECRET || '';
const sign = (v) => createHmac('sha256', secret()).update(v).digest('hex');

export function passwordOk(input) {
  const real = process.env.ADMIN_PASSWORD || '';
  if (!real || !secret()) return false;
  const h = (s) => createHash('sha256').update(String(s)).digest();
  return timingSafeEqual(h(input), h(real));
}
export function makeCookie(maxAge = 60 * 60 * 24 * 7) {
  const exp = String(Date.now() + maxAge * 1000);
  return `${COOKIE}=${exp}.${sign(exp)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${maxAge}`;
}
export const clearCookie = () => `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0`;
export function authed(req) {
  if (!secret()) return false;
  const m = (req.headers.cookie || '').match(new RegExp(`(?:^|; )${COOKIE}=([^;]+)`));
  if (!m) return false;
  const [exp, sig] = m[1].split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(exp));
  return a.length === b.length && timingSafeEqual(a, b);
}
