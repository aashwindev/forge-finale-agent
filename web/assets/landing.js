// The reviewer app needs the local server (npm run web). On the hosted site its links are hidden; the footer explains how to run it.
if (!/^(localhost|127\.0\.0\.1|\d+\.\d+\.\d+\.\d+)$/.test(location.hostname)) {
  for (const a of document.querySelectorAll('a[data-local]')) {
    const next = a.nextSibling;
    if (next && next.nodeType === 3) next.textContent = next.textContent.replace(/^\s*·\s*/, '');
    a.remove();
  }
}
