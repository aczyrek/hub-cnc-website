import { describe, expect, it } from 'vitest';
import { parseSafeMdx } from './safe-mdx';

const parse = (source: string) => parseSafeMdx(source, { file: 'offer/pl/x.mdx', locale: 'pl' });

describe('parseSafeMdx', () => {
  it('accepts paragraphs, h2–h3, lists, emphasis and safe links', () => {
    const blocks = parse(
      [
        '## Zakres',
        '### Detale',
        'Tekst **pogrubiony** i *kursywa*.',
        '- jeden',
        '- dwa',
        '1. pierwszy',
        '[Oferta](route:offer) [mail](mailto:biuro@example.com) [tel](tel:+48123) [www](https://example.com)',
      ].join('\n\n'),
    );
    expect(blocks.map((block) => block.type)).toEqual([
      'heading',
      'heading',
      'paragraph',
      'list',
      'list',
      'paragraph',
    ]);
    expect(blocks[3]).toEqual({
      type: 'list',
      ordered: false,
      items: [[{ type: 'text', value: 'jeden' }], [{ type: 'text', value: 'dwa' }]],
    });
    const links = blocks[5]?.type === 'paragraph' ? blocks[5].children : [];
    expect(links.flatMap((node) => (node.type === 'link' ? [node.href] : []))).toEqual([
      '/oferta/',
      'mailto:biuro@example.com',
      'tel:+48123',
      'https://example.com',
    ]);
  });

  it.each([
    ['JSX', '<Alert />'],
    ['inline JSX', 'Tekst <b>x</b>'],
    ['ESM', "import x from 'y'"],
    ['expression', 'Wynik {1 + 1}'],
    ['h1', '# Tytuł'],
    ['h4', '#### Mały'],
    ['image', '![zdjęcie](https://example.com/a.png)'],
    ['code', '```js\nalert(1)\n```'],
    ['nested list', '- a\n  - b'],
    ['javascript link', '[x](javascript:alert(1))'],
    ['http link', '[x](http://example.com)'],
    ['relative link', '[x](/oferta/)'],
    ['unknown route', '[x](route:nope)'],
    ['parametrised route', '[x](route:offerDetail)'],
    ['empty document', ''],
  ])('rejects %s with the file and position', (_name, source) => {
    expect(() => parse(source)).toThrow(/Invalid MDX: offer\/pl\/x\.mdx/);
  });

  it('reports line and column of the offending node', () => {
    expect(() => parse('## Ok\n\n<Alert />')).toThrow(/x\.mdx:3:1/);
  });
});
