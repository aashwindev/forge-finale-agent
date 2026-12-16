// Links to the reviewer app need the local server (npm run web). On the hosted copy they point at the setup steps instead.
if (!/^(localhost|127\.0\.0\.1|\d+\.\d+\.\d+\.\d+)$/.test(location.hostname)) {
  for (const a of document.querySelectorAll('a[data-local]')) {
    a.href = 'https://github.com/aashwindev/forge-finale-agent#setup-from-a-clean-clone';
    a.title = 'Runs on your laptop with npm run web';
    a.textContent += ' (runs locally)';
  }
}
