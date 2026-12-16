// The hosted site has no TrueForge server, so it says so; the pages then run the rule engine in the browser with no model.
export default function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  res.status(200).json({ hosted: true });
}
