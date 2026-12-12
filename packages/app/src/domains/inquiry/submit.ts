'use server';
import { validateInquiry } from '@hub-cnc/core';
import { headers } from 'next/headers';
import { inquiryToken } from './csrf';

// Preview only. No persistence or delivery to a mailbox.
async function matchesFormat(file: File) {
  const prefix = await file.slice(0, 512).text();
  switch (file.name.toLowerCase().split('.').pop()) {
    case 'pdf':
      return prefix.startsWith('%PDF-');
    case 'dwg':
      return /^AC\d{4}/.test(prefix);
    case 'step':
      return prefix.trimStart().startsWith('ISO-10303-21;');
    case 'dxf':
      return prefix.startsWith('AutoCAD Binary DXF') || /^\s*0\s+SECTION\b/i.test(prefix);
    default:
      return false;
  }
}
export async function submitInquiry(data: FormData) {
  const request = await headers();
  const origin = request.get('origin');
  const token = await inquiryToken();
  if (
    !token ||
    data.getAll('csrf_token').length !== 1 ||
    data.get('csrf_token') !== token ||
    !origin ||
    URL.parse(origin)?.host !== request.get('host')
  )
    return { ok: false as const, fields: ['website' as const] };
  const result = validateInquiry(data);
  if (!result.ok) return result;
  for (const file of result.files) {
    if (!(await matchesFormat(file))) return { ok: false as const, fields: ['drawing' as const] };
  }
  return {
    ok: true as const,
    reference: `HC-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
  };
}
