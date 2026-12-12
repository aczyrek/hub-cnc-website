import assert from 'node:assert/strict';
import test from 'node:test';
import { scan } from './check-design-tokens.mjs';

test('reports literal colors and palette variants with line numbers', () => {
  for (const value of [
    '#abc',
    '#abcd',
    '#Aa00FF',
    '#12345678',
    'rgb(0 0 0)',
    'rgba(1,2,3,1)',
    'hsl(0 0% 50%)',
    'oklch(50% 0 0)',
    'ring-offset-white',
    'text-red-500',
    'bg-mist-950',
  ]) {
    assert.deepEqual(scan(`\nhover:${value}/50`), [{ line: 2, value }]);
  }
});

test('checks CSS, JSX and arbitrary spacing values', () => {
  assert.deepEqual(
    scan("padding: 4px 7px; gap: '3px'; md:-mt-[5px] space-x-[1.5px]").map((issue) => issue.value),
    ['7px', '3px', '5px', '1.5px'],
  );
});

test('allows theme tokens, comments, scale values and non-spacing dimensions', () => {
  assert.deepEqual(
    scan(
      '@theme { --color-brand: #abc; } /* #abc */ bg-brand p-[8px] border: 1px solid; outline-offset: 2px;',
    ),
    [],
  );
});

test('checks logical properties and React spacing keys', () => {
  assert.deepEqual(
    scan("padding-inline-start: 3px; rowGap: '7px'; marginTop: '5px'").map((issue) => issue.value),
    ['3px', '7px', '5px'],
  );
});

test('restricts utilities, React numbers and rem to the handoff scale', () => {
  assert.deepEqual(scan('md:py-18 p-5 gap-x-7 mt-14 mb-20 -mx-4 px-[2rem]'), []);
  assert.deepEqual(
    scan('p-9 md:gap-y-10 -mt-2.5 py-px padding: 36px; margin: 2.5rem; gap: 64').map(
      (x) => x.value,
    ),
    ['p-9', 'gap-y-10', 'mt-2.5', 'py-px', '36px', '2.5rem', '64'],
  );
});

test('flags named colors and alternate units but allows semantic variables', () => {
  assert.deepEqual(
    scan('color: red; background-color: navy; padding: 1em; gap: 5vw').map((x) => x.value),
    ['color: red', 'background-color: navy', '1em', '5vw'],
  );
  assert.deepEqual(
    scan('color: var(--color-action-primary); fill: currentColor; padding: var(--spacing-4)'),
    [],
  );
});
