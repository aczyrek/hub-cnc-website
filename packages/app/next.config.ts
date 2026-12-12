import { readFileSync } from 'node:fs';
import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

// Threat model T6, finding F1 (docs/security/threat-model.md): a fetch-directive CSP without nonces keeps the
// pages static. Next.js inlines its bootstrap scripts, so script-src still needs 'unsafe-inline'
// until phase 4 decides between nonces and experimental SRI. React refresh in dev needs eval.
const contentSecurityPolicy = (isDev: boolean) =>
  [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join('; ');

// Baseline headers from the engineering standards (12.5).
const securityHeaders = (isDev: boolean) => [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy(isDev) },
];

// Browser theme metadata needs a literal color and cannot resolve CSS variables.
const tokens = readFileSync(require.resolve('@hub-cnc/ui/tokens.css'), 'utf8');
const colors = new Map(
  Array.from(
    tokens.matchAll(/(--[\w-]+):\s*(#[\da-f]{6});/gi),
    ([, key, value]) => [key, value] as const,
  ),
);
const action = tokens.match(/--color-action-primary:\s*var\((--[\w-]+)\)/)?.[1];
const themeColor = action && colors.get(action);
if (!themeColor) throw new Error('Cannot resolve --color-action-primary in tokens.css');

const nextConfig = (phase: string): NextConfig => ({
  env: { THEME_COLOR: themeColor },
  experimental: { serverActions: { bodySizeLimit: '5mb' } },
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  transpilePackages: ['@hub-cnc/core', '@hub-cnc/content', '@hub-cnc/ui'],
  async redirects() {
    return [
      { source: '/oferta/:slug/', destination: '/uslugi/:slug/', permanent: true },
      { source: '/wycena/', destination: '/zapytanie/', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders(phase === PHASE_DEVELOPMENT_SERVER) }];
  },
});

export default nextConfig;
