// Linkinator reports local targets as paths and remote targets as full URLs.
import { check, LinkState } from 'linkinator';
import { fileURLToPath } from 'node:url';

export function severity({ url, status, state }) {
  if (state === LinkState.OK) return null;
  if (state === LinkState.SKIPPED) {
    // Linkinator recognizes bot challenges. Keep those visible in Actions.
    return status === 403 || status === 999 ? 'warning' : null;
  }
  if (/^https?:\/\//i.test(url) &&
      (status === 0 || status === 408 || status === 429 || (status >= 500 && status < 600))) {
    return 'warning';
  }
  return 'error';
}

// Escape untrusted page content before writing GitHub Actions commands.
function escapeData(value) {
  return value.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A');
}

async function main() {
  const { links } = await check({
    path: process.argv[2] ?? '_site',
    recurse: true,
    concurrency: 8,
    timeout: 10_000,
    // Use bounded retries. The separate Retry-After mode can requeue indefinitely.
    retryErrors: true,
    retryErrorsCount: 2,
    linksToSkip: [
      'oita-glocal\\.jp',
      'github.com/Kays3/H\\.pylori',
      'github.com/Kays3/TE_Anemonefish_Symbiosis',
    ],
  });
  if (!links.length) throw new Error('No links scanned');

  const groups = new Map();
  let unverified = 0;
  let errors = 0;
  for (const link of links) {
    const level = severity(link);
    if (!level) continue;
    const status = link.status === 0 ? 'no response' : 'HTTP ' + link.status;
    const source = link.parent ? ' from ' + link.parent : '';
    const location = escapeData(link.url + source);
    if (level === 'error') {
      errors++;
      console.log(`::error::Broken link (${status}) ${location}`);
    } else {
      unverified++;
      const key = new URL(link.url).host + ' (' + status + ')';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(location);
    }
  }

  // A single host challenge can affect dozens of links. Keep each URL in the log.
  for (const [key, locations] of groups) {
    const title = `${escapeData(key)} — ${locations.length} unverified ${locations.length === 1 ? 'link' : 'links'}`;
    console.log('::warning::' + title);
    console.log('::group::' + title);
    for (const location of locations) console.log('  - ' + location);
    console.log('::endgroup::');
  }
  console.log(`Scanned ${links.length} links. Broken: ${errors}. Unverified: ${unverified}.`);
  if (errors) process.exitCode = 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
