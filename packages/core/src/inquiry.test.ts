import { describe, expect, it } from 'vitest';
import { uploadRules, validateInquiry } from './inquiry';

function inquiry() {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    material: '',
    quantity: '1',
    deadline: '',
    message: 'Opis detalu bez dokumentacji',
    name: 'Jan Test',
    company: '',
    email: 'jan@example.com',
    phone: '',
    consent: 'on',
    website: '',
  }))
    data.set(key, value);
  return data;
}
describe('preview inquiry', () => {
  it('permits a description without CAD and requires it without files', () => {
    const data = inquiry();
    expect(validateInquiry(data).ok).toBe(true);
    data.set('message', '');
    expect(validateInquiry(data)).toEqual({ ok: false, fields: ['message'] });
  });
  it.each([
    ['deadline', '2020-01-01'],
    ['deadline', '2030-02-31'],
    ['website', 'spam'],
    ['email', 'a@b'],
    ['consent', 'false'],
    ['quantity', '0'],
    ['quantity', '1000001'],
    ['name', 'a'],
  ])('rejects invalid %s (%s)', (field, value) => {
    const data = inquiry();
    data.set(field, value);
    expect(validateInquiry(data)).toEqual({ ok: false, fields: [field] });
  });
  it('rejects repeated scalar fields and missing consent', () => {
    const data = inquiry();
    data.append('name', 'duplicate');
    data.delete('consent');
    expect(validateInquiry(data)).toEqual({ ok: false, fields: ['name', 'consent'] });
  });
  it('enforces count, extensions and total size', () => {
    const data = inquiry();
    for (const n of [0, uploadRules.maxBytes - 1, uploadRules.maxBytes, uploadRules.maxBytes + 1]) {
      data.set('drawing', new File([new Uint8Array(n)], 'drawing.PDF'));
      expect(validateInquiry(data).ok).toBe(n > 0 && n <= uploadRules.maxBytes);
    }
    data.set('drawing', new File(['test'], 'wrong.jpg'));
    expect(validateInquiry(data).ok).toBe(false);
    data.delete('drawing');
    for (let i = 1; i <= 6; i++) {
      data.append('drawing', new File(['test'], 'part.dwg'));
      expect(validateInquiry(data).ok).toBe(i <= 5);
    }
    data.set('drawing', new File([new Uint8Array(uploadRules.maxBytes)], 'drawing.pdf'));
    data.append('drawing', new File(['test'], 'part.step'));
    expect(validateInquiry(data).ok).toBe(false);
  });
});
