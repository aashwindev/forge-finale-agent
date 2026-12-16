// The hosted site has no local TrueForge server, so it says so; the pages then use the hosted agent at /api/agent.
export default function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  res.status(200).json({ hosted: true, agent: '/api/agent' });
}
