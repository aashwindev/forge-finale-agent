// The hosted site sends no email: filing works on the page, and the letter is there to copy or send yourself.
export default function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  res.status(503).json({ error: 'Emailed copies are turned off on the hosted site.' });
}
