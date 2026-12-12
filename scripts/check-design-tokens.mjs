import { globSync, readFileSync } from 'node:fs';

const colors = /#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3,4})\b|\b(?:rgba?|hsla?|oklch)\([^)]*\)/gi;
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
  for (const pattern of [colors, palette]) {
    for (const match of code.matchAll(pattern)) report(match.index, match[0]);
  }
  for (const declaration of code.matchAll(spacing)) {
    for (const px of declaration[0].matchAll(/-?(?:\d*\.)?\d+px(?![a-z0-9])/gi)) {
      if (Number.parseFloat(px[0]) % 4 !== 0) report(declaration.index + px.index, px[0]);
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
