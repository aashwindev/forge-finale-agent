// A filed claim, emailed through Resend: the letter for each bank, signed with the person's name and account
// number, as a copy to them. In this demo the bank's own copy goes to the mock grievance desk, never a real bank.
// Env: RESEND_API_KEY, OTP_FROM. Light brakes: per address and per instance, and a cap on size.

const recent = new Map(); // email -> last send time
let minute = { at: 0, n: 0 };
const EMAIL = /^[^\s@<>"']{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,}$/;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.RESEND_API_KEY) return res.status(503).json({ error: 'Email is not configured' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {};
  const email = String(b.email ?? '').trim().toLowerCase();
  const id = String(b.id ?? '').slice(0, 20), bank = String(b.bank ?? '').slice(0, 60), amount = String(b.amount ?? '').slice(0, 20);
  const letters = Array.isArray(b.letters) ? b.letters.slice(0, 8).map((l) => String(l).slice(0, 4000)) : [];
  if (!EMAIL.test(email)) return res.status(400).json({ error: 'Enter a valid email address.' });
  if (!/^CPY-\d{4}$/.test(id) || !bank || !letters.length) return res.status(400).json({ error: 'Missing claim details.' });
  if (!letters.every((l) => l.includes('Grievance Redressal Officer') && l.includes("Copeybara's rule engine"))) return res.status(400).json({ error: 'Not a Copeybara letter.' });
  const now = Date.now();
  if (now - (recent.get(`${email}|${id}|${bank}`) ?? 0) < 60_000) return res.status(429).json({ error: 'Already sent.' });
  if (now - minute.at > 60_000) minute = { at: now, n: 0 };
  if (++minute.n > 30) return res.status(429).json({ error: 'Too many emails. Try again in a minute.' });
  recent.set(`${email}|${id}|${bank}`, now);

  const subject = `Claim ${id} filed: ${bank} owes you ${amount}`;
  const text = `Copeybara filed claim ${id} with ${bank} for ${amount}.\n\nThe bank has 30 days to pay. If it does not, take it to the RBI Ombudsman, free, at https://cms.rbi.org.in. Copeybara tracks it for you.\n\n${letters.join('\n\n----------------------------------------\n\n')}\n\nDemo build: the bank's copy went to Copeybara's mock grievance desk, not to ${bank}.`;
  const html = `<div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:640px;padding:24px;color:#12281e">
<p style="margin:0 0 6px;font-size:12px;letter-spacing:.15em;text-transform:uppercase;color:#15553a;font-weight:700">Copeybara · claim ${esc(id)}</p>
<h1 style="margin:0 0 6px;font-size:24px">${esc(bank)} owes you ${esc(amount)}</h1>
<p style="margin:0 0 16px;color:#476455">Filed today. The bank has 30 days to pay. If it does not, take it to the RBI Ombudsman, free, at <a href="https://cms.rbi.org.in">https://cms.rbi.org.in</a>. Copeybara keeps tracking it.</p>
${letters.map((l) => `<pre style="white-space:pre-wrap;font:13px/1.55 ui-monospace,Menlo,monospace;background:#f7fbf5;border:1px solid #dae7db;border-radius:12px;padding:14px;margin:0 0 12px">${esc(l)}</pre>`).join('')}
<p style="color:#476455;font-size:12px">Demo build: the bank's copy went to Copeybara's mock grievance desk, not to ${esc(bank)}. Not legal advice.</p></div>`;
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from: process.env.OTP_FROM || 'Copeybara <copey@makecortex.com>', to: [email], subject, text, html }),
  });
  if (!r.ok) { recent.delete(`${email}|${id}|${bank}`); return res.status(502).json({ error: 'The email could not be sent.' }); }
  return res.status(200).json({ ok: true });
}
