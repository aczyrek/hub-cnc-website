import { readFileSync } from 'node:fs';
import type { NextConfig } from 'next';

// Baseline headers from the engineering standards (12.5). CSP with script hashes/nonces comes in phase 4.
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
];

// Browser theme metadata needs a literal color and cannot resolve CSS variables.
const themeColor = readFileSync(require.resolve('@hub-cnc/ui/tokens.css'), 'utf8').match(
  /--color-brand:\s*([^;]+)/,
)?.[1];
if (!themeColor) throw new Error('Missing --color-brand in tokens.css');

const nextConfig: NextConfig = {
  env: { THEME_COLOR: themeColor },
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: true,
  transpilePackages: ['@hub-cnc/core', '@hub-cnc/content', '@hub-cnc/ui'],
  async redirects() {
    // E02 moved the turning service from /uslugi/ to the offer catalog.
    return [
      { source: '/uslugi/toczenie-cnc/', destination: '/oferta/toczenie-cnc/', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
