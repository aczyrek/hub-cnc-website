import { describe, expect, it } from 'vitest';
import { t } from './t';
import pl from './ui/pl.json';

describe('t', () => {
  it('returns the Polish message for a key', () => {
    expect(t('pl', 'a11y.skipToContent')).toBe('Przejdź do treści');
  });

  it('has a non-empty message for every key', () => {
    for (const key of Object.keys(pl) as (keyof typeof pl)[]) {
      expect(t('pl', key), key).not.toBe('');
    }
  });
});
