import { z } from 'zod';

export const uploadRules = {
  accept: ['.pdf', '.step', '.dxf', '.dwg'],
  maxFiles: 5,
  maxBytes: 4_000_000,
} as const;
const file = z
  .file()
  .min(1)
  .max(uploadRules.maxBytes)
  .refine((f) => uploadRules.accept.some((ext) => f.name.toLowerCase().endsWith(ext)));
const today = () =>
  new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Warsaw' }).format(new Date());
const schema = z
  .object({
    drawing: z
      .array(file)
      .max(uploadRules.maxFiles)
      .refine((files) => files.reduce((sum, f) => sum + f.size, 0) <= uploadRules.maxBytes),
    material: z.string().trim().max(100),
    quantity: z
      .string()
      .regex(/^[1-9]\d*$/)
      .refine((value) => Number(value) <= 1_000_000),
    deadline: z.union([z.literal(''), z.iso.date().refine((value) => value >= today())]),
    message: z.string().trim().max(5000),
    name: z
      .string()
      .trim()
      .min(2)
      .max(100)
      .regex(/^[^\r\n]+$/),
    company: z.string().trim().max(150),
    email: z.string().trim().max(254).pipe(z.email()),
    phone: z
      .string()
      .trim()
      .max(30)
      .regex(/^(?:\+?[\d ()-]{7,30})?$/),
    consent: z.literal('on'),
    website: z.literal(''),
  })
  .superRefine((value, ctx) => {
    if (!value.drawing.length && value.message.length < 20)
      ctx.addIssue({ code: 'custom', path: ['message'], message: 'description' });
  });
export type InquiryField = keyof z.input<typeof schema>;
export function validateInquiry(data: FormData) {
  const values: Record<string, unknown> = {};
  for (const name of Object.keys(schema.shape)) {
    const entries = data.getAll(name);
    values[name] = name === 'drawing' ? entries : entries.length === 1 ? entries[0] : undefined;
  }
  const result = schema.safeParse(values);
  if (result.success) return { ok: true as const, files: result.data.drawing };
  const fields = new Set<InquiryField>();
  for (const issue of result.error.issues) fields.add(issue.path[0] as InquiryField);
  return { ok: false as const, fields: [...fields] };
}
