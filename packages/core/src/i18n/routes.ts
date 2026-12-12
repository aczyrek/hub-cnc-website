import type { Locale } from './config';

/**
 * Single source of truth for URL paths. Next.js does not translate path segments,
 * so every locale gets its own path here; EN entries are added together with EN content.
 * Only routes that already have a page file are listed (checked by a test in @hub-cnc/app).
 */
export const ROUTES = {
  home: { pl: '/' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;

type ParamNames<Path extends string> = Path extends `${string}[${infer Name}]${infer Rest}`
  ? Name | ParamNames<Rest>
  : never;

type RouteParamName<Key extends RouteKey> = ParamNames<(typeof ROUTES)[Key][Locale]>;

export type RouteParams<Key extends RouteKey> = Record<RouteParamName<Key>, string>;

/** Builds an internal link. Paths always end with a slash (`trailingSlash: true`). */
export function localizedPath<Key extends RouteKey>(
  key: Key,
  locale: Locale,
  ...[params]: [RouteParamName<Key>] extends [never] ? [] : [RouteParams<Key>]
): string {
  return fillPathParams(ROUTES[key][locale], params as Record<string, string> | undefined);
}

/** Replaces `[name]` segments with URL-encoded params; a missing or empty param throws. */
export function fillPathParams(template: string, params?: Record<string, string>): string {
  return template.replace(/\[([^\]]+)\]/g, (_match, name: string) => {
    const value = params?.[name];
    if (value === undefined || value === '') {
      throw new Error(`Missing route param "${name}" in path "${template}"`);
    }
    return encodeURIComponent(value);
  });
}
