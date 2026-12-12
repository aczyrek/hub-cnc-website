import 'server-only';
import { z } from 'zod';

/**
 * The only module that reads `process.env`. Validated once at startup/build,
 * so a misconfigured deployment fails fast instead of rendering broken pages.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('production'),
  THEME_COLOR: z.string(),
  // Production domain is still an open question (spec: nextjs-monorepo, phase 5).
  SITE_URL: z.url().default('http://localhost:3000'),
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  THEME_COLOR: process.env.THEME_COLOR,
  SITE_URL: process.env.SITE_URL || undefined,
});
