import { createHmac, randomInt, timingSafeEqual } from 'node:crypto';

// One-time codes for the Account Aggregator step on the hosted site, sent by email through Resend.
// Stateless: `send` returns a signed token (email, expiry, HMAC of the code); `verify` checks a code against it.
// The code itself is never returned to the browser. Env: RESEND_API_KEY, OTP_SECRET, OTP_FROM.

const TTL_MS = 10 * 60 * 1000;
const recent = new Map(); // email -> last send time, per instance: a light brake on repeat sends
const sign = (s) => createHmac('sha256', process.env.OTP_SECRET).update(s).digest('base64url');
const EMAIL = /^[^\s@<>"']{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,}$/;

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.OTP_SECRET || !process.env.RESEND_API_KEY) return res.status(503).json({ error: 'OTP is not configured' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {};

  if (b.action === 'send') {
    const email = String(b.email ?? '').trim().toLowerCase();
    if (!EMAIL.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
    const last = recent.get(email) ?? 0;
    if (Date.now() - last < 30_000) return res.status(429).json({ error: 'A code was just sent. Wait 30 seconds before asking again.' });
    recent.set(email, Date.now());
    const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
    const exp = Date.now() + TTL_MS;
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.OTP_FROM || 'Copeybara <copey@makecortex.com>',
        to: [email],
        subject: `${code} is your Copeybara code`,
        text: `Your Copeybara code is ${code}.\n\nEnter it to approve the Account Aggregator consent. It expires in 10 minutes.\nIf you did not ask for this, ignore this email.\n\nCopeybara (demo build, synthetic sandbox data)`,
        html: `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:420px;padding:24px;color:#12281e"><p style="margin:0 0 6px;font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:#15553a;font-weight:700">Copeybara</p><p style="margin:0 0 18px">Your code to approve the Account Aggregator consent:</p><p style="font-size:36px;font-weight:800;letter-spacing:.2em;margin:0 0 18px;color:#0b1a12">${code}</p><p style="color:#476455;font-size:13px;margin:0">It expires in 10 minutes. If you did not ask for this, ignore this email.</p></div>`,
      }),
    });
    if (!r.ok) { recent.delete(email); return res.status(502).json({ error: 'The email could not be sent. Try again in a minute.' }); }
    const payload = Buffer.from(JSON.stringify({ email, exp })).toString('base64url');
    return res.status(200).json({ token: `${payload}.${sign(`${payload}.${code}`)}`, expires_in: TTL_MS / 1000 });
  }

  if (b.action === 'verify') {
    const [payload, mac] = String(b.token ?? '').split('.');
    const code = String(b.code ?? '').trim();
    if (!payload || !mac || !/^\d{6}$/.test(code)) return res.status(400).json({ ok: false, error: 'Enter the 6-digit code.' });
    let p; try { p = JSON.parse(Buffer.from(payload, 'base64url').toString()); } catch { return res.status(400).json({ ok: false, error: 'Ask for a new code.' }); }
    if (Date.now() > p.exp) return res.status(400).json({ ok: false, error: 'That code has expired. Ask for a new one.' });
    const want = Buffer.from(sign(`${payload}.${code}`)), got = Buffer.from(mac);
    if (want.length !== got.length || !timingSafeEqual(want, got)) return res.status(400).json({ ok: false, error: 'That code is not right. Check the email and try again.' });
    return res.status(200).json({ ok: true, email: p.email });
  }

  return res.status(400).json({ error: 'Unknown action' });
}
