import { globSync, readFileSync } from 'node:fs';

const theme = readFileSync(new URL('../packages/ui/src/tokens.css', import.meta.url), 'utf8');
const steps = new Set([
  0,
  ...Array.from(theme.matchAll(/--spacing-(\d+):/g), (match) => Number(match[1])),
]);
const utility =
  /\b(?:scroll-)?(?:[mp][xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left|start|end)-(px|\d+(?:\.\d+)?)\b/g;
const colors =
  /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color)\([^)]*\)/gi;
const namedColor =
  /\b(?:color|background(?:-color)?|border-color|fill|stroke)\s*:\s*['"]?(?!(?:inherit|initial|unset|transparent|currentColor|none|revert)\b)[a-z]+\b(?!\s*\()/gi;
const palette =
  /\b(?:bg|text|border(?:-[xytrblse])?|divide|outline|ring(?:-offset)?|inset-ring|shadow|inset-shadow|drop-shadow|accent|caret|fill|stroke|decoration|placeholder|from|via|to)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|mauve|mist|olive|taupe)-(?:50|[1-9]00|950)|white|black)\b/g;
const spacing =
  /\b(?:(?:(?:scroll-?)?(?:margin|padding)|inset)(?:-?(?:block|inline))?(?:-?(?:top|right|bottom|left|start|end))?|(?:row-?|column-?)?gap|top|right|bottom|left)\s*:\s*["']?[^;}"',]+|\b(?:scroll-)?(?:[mp][xytrblse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left|start|end)-\[[^\]]+\]/gi;

export function scan(source) {
  // Preserve offsets when hiding comments and token declarations.
  const code = source.replace(/\/\*[\s\S]*?\*\/|@theme\b[^{]*\{[^}]*\}/g, (match) =>
    ' '.repeat(match.length),
  );
  const issues = [];
  function report(index, value) {
    issues.push({ line: source.slice(0, index).split('\n').length, value });
  }
  for (const pattern of [colors, palette, namedColor]) {
    for (const match of code.matchAll(pattern)) report(match.index, match[0]);
  }
  for (const match of code.matchAll(utility)) {
    if (!steps.has(Number(match[1]))) report(match.index, match[0]);
  }
  for (const declaration of code.matchAll(spacing)) {
    for (const dimension of declaration[0].matchAll(
      /(?<![\w-])-?(?:\d*\.)?\d+(px|rem|em|vh|vw|%)?(?![\w%])/gi,
    )) {
      const value = Math.abs(Number.parseFloat(dimension[0]));
      if (dimension[1] && !['px', 'rem'].includes(dimension[1])) {
        report(declaration.index + dimension.index, dimension[0]);
        continue;
      }
      const step = dimension[1] === 'rem' ? value * 4 : value / 4;
      if (!steps.has(step)) report(declaration.index + dimension.index, dimension[0]);
    }
  }
  return issues.sort((a, b) => a.line - b.line);
}

if (import.meta.main) {
  const files = globSync(
    'packages/{app,ui}/{**/*,.storybook/**/*}.{css,scss,js,jsx,ts,tsx,mjs,mdx}',
    {
      exclude: [
        '**/{.next,node_modules,dist,out,coverage,storybook-static,playwright-report,test-results}/**',
      ],
    },
  );
  for (const file of files.sort()) {
    for (const { line, value } of scan(readFileSync(file, 'utf8'))) {
      console.error(`${file}:${line}: ${value}`);
      process.exitCode = 1;
    }
  }
}
