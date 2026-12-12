import { type Locale, localizedPath, ROUTES, type RouteKey, type RouteParams } from '@hub-cnc/core';
import type { Nodes, PhrasingContent, RootContent } from 'mdast';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { mdxFromMarkdown } from 'mdast-util-mdx';
import { mdxjs } from 'micromark-extension-mdxjs';

/**
 * Content documents are MDX files, but only a Markdown subset is allowed: paragraphs,
 * h2–h3, flat lists, emphasis and safe links. JSX, ESM, expressions, HTML, images and
 * code are rejected at build time, so content can never run code or inject markup.
 */
export type SafeInline =
  | { type: 'text'; value: string }
  | { type: 'strong' | 'emphasis'; children: SafeInline[] }
  | { type: 'link'; href: string; children: SafeInline[] };

export type SafeBlock =
  | { type: 'paragraph'; children: SafeInline[] }
  | { type: 'heading'; depth: 2 | 3; children: SafeInline[] }
  | { type: 'list'; ordered: boolean; items: SafeInline[][] };

export interface SafeMdxOptions {
  /** Shown in errors, e.g. `offer/pl/toczenie-cnc.mdx`. */
  file: string;
  locale: Locale;
}

type StaticRouteKey = {
  [Key in RouteKey]: keyof RouteParams<Key> extends never ? Key : never;
}[RouteKey];

const EXTERNAL_PROTOCOLS = ['https:', 'mailto:', 'tel:'];

export function parseSafeMdx(source: string, { file, locale }: SafeMdxOptions): SafeBlock[] {
  const fail = (node: Nodes | undefined, message: string): never => {
    const start = node?.position?.start;
    throw new Error(
      `Invalid MDX: ${file}${start ? `:${start.line}:${start.column}` : ''}\n${message}`,
    );
  };

  const href = (node: Nodes, url: string): string => {
    if (url.startsWith('route:')) {
      const key = url.slice('route:'.length);
      if (!isStaticRouteKey(key)) return fail(node, `Unknown or parametrised route "${key}"`);
      return localizedPath(key, locale);
    }
    let protocol: string;
    try {
      protocol = new URL(url).protocol;
    } catch {
      return fail(node, `Internal links use "route:<key>", got "${url}"`);
    }
    if (!EXTERNAL_PROTOCOLS.includes(protocol)) return fail(node, `Unsafe link protocol "${url}"`);
    return url;
  };

  const inline = (nodes: PhrasingContent[]): SafeInline[] =>
    nodes.map((node): SafeInline => {
      switch (node.type) {
        case 'text':
          return { type: 'text', value: node.value };
        case 'strong':
        case 'emphasis':
          return { type: node.type, children: inline(node.children) };
        case 'link':
          return { type: 'link', href: href(node, node.url), children: inline(node.children) };
        default:
          return fail(node, `Unsupported inline content "${node.type}"`);
      }
    });

  const block = (node: RootContent): SafeBlock => {
    switch (node.type) {
      case 'paragraph':
        return { type: 'paragraph', children: inline(node.children) };
      case 'heading':
        if (node.depth !== 2 && node.depth !== 3) {
          return fail(node, 'Only h2 and h3 headings are allowed; the page owns h1');
        }
        return { type: 'heading', depth: node.depth, children: inline(node.children) };
      case 'list':
        return {
          type: 'list',
          ordered: node.ordered === true,
          items: node.children.map((item): SafeInline[] => {
            const [paragraph, ...rest] = item.children;
            if (paragraph?.type !== 'paragraph' || rest.length > 0) {
              return fail(item, 'List items must contain a single paragraph');
            }
            return inline(paragraph.children);
          }),
        };
      default:
        return fail(node, `Unsupported block content "${node.type}"`);
    }
  };

  let tree: ReturnType<typeof fromMarkdown>;
  try {
    tree = fromMarkdown(source, {
      extensions: [mdxjs()],
      mdastExtensions: [mdxFromMarkdown()],
    });
  } catch (error) {
    return fail(undefined, String(error));
  }
  if (tree.children.length === 0) return fail(tree, 'Empty document');
  return tree.children.map(block);
}

function isStaticRouteKey(key: string): key is StaticRouteKey {
  return (
    Object.hasOwn(ROUTES, key) &&
    !Object.values(ROUTES[key as RouteKey])
      .join()
      .includes('[')
  );
}
