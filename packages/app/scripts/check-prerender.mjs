// Fails when a page under src/app was not prerendered by `next build` (spec: every content page is SSG).
// A page that silently became dynamic (e.g. by reading headers or cookies) breaks this check.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = fileURLToPath(new URL('..', import.meta.url));
const pagesDir = join(appRoot, 'src', 'app');
const serverAppDir = join(appRoot, '.next', 'server', 'app');
const manifestPath = join(appRoot, '.next', 'prerender-manifest.json');

if (!existsSync(manifestPath)) {
  console.error(`Missing ${relative(appRoot, manifestPath)}; run \`pnpm build\` first.`);
  process.exit(1);
}

/** @type {{ routes: Record<string, { srcRoute: string | null }> }} */
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

/** Maps a page file directory to its URL route, following App Router conventions. */
function toRoute(dir) {
  const segments = relative(pagesDir, dir)
    .split(sep)
    .filter((segment) => segment !== '' && !/^\(.*\)$/.test(segment));
  return `/${segments.join('/')}`;
}

function findPageRoutes(dir) {
  const routes = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      // Private folders (_x) and parallel route slots (@x) do not create URL segments of their own.
      if (!entry.name.startsWith('_') && !entry.name.startsWith('@')) {
        routes.push(...findPageRoutes(join(dir, entry.name)));
      }
    } else if (/^page\.(tsx|ts|jsx|js|mdx)$/.test(entry.name)) {
      routes.push(toRoute(dir));
    }
  }
  return routes;
}

const expected = [...findPageRoutes(pagesDir), '/_not-found'];
const problems = [];

for (const route of expected) {
  if (route.includes('[')) {
    // Dynamic route: generateStaticParams must have produced at least one prerendered page.
    const generated = Object.values(manifest.routes).some((entry) => entry.srcRoute === route);
    if (!generated) problems.push(`${route}: no prerendered pages (generateStaticParams?)`);
    continue;
  }
  if (!(route in manifest.routes)) {
    problems.push(`${route}: missing from prerender-manifest.json (the page is dynamic)`);
    continue;
  }
  const htmlFile = join(serverAppDir, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
  if (!existsSync(htmlFile)) problems.push(`${route}: missing ${relative(appRoot, htmlFile)}`);
}

if (problems.length > 0) {
  console.error(`Pages not exported as static HTML:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

console.log(`All ${expected.length} pages are prerendered: ${expected.join(', ')}`);
