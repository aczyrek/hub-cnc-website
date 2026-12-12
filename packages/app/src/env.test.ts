import { afterEach, describe, expect, it, vi } from 'vitest';

async function loadEnv() {
  vi.resetModules();
  return (await import('./env')).env;
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('env', () => {
  it('uses SITE_URL when it is set', async () => {
    vi.stubEnv('SITE_URL', 'https://hub-cnc.example');
    expect((await loadEnv()).SITE_URL).toBe('https://hub-cnc.example');
  });

  it('falls back to localhost when SITE_URL is empty', async () => {
    vi.stubEnv('SITE_URL', '');
    expect((await loadEnv()).SITE_URL).toBe('http://localhost:3000');
  });

  it('fails fast when SITE_URL is not a URL', async () => {
    vi.stubEnv('SITE_URL', 'not a url');
    await expect(loadEnv()).rejects.toThrow();
  });
});
