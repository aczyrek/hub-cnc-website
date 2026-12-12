import Link from 'next/link';
import type { ReactNode } from 'react';
import type { SafeBlock, SafeInline } from './safe-mdx';

const LINK_CLASS =
  'inline-flex min-h-touch min-w-touch items-center text-action-primary underline underline-offset-4';

function Inline({ node }: { node: SafeInline }): ReactNode {
  if (node.type === 'text') return node.value;
  const children = node.children.map((child, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reordered
    <Inline key={index} node={child} />
  ));
  if (node.type !== 'link') {
    return node.type === 'strong' ? <strong>{children}</strong> : <em>{children}</em>;
  }
  return node.href.startsWith('/') ? (
    <Link href={node.href} className={LINK_CLASS}>
      {children}
    </Link>
  ) : (
    <a href={node.href} className={LINK_CLASS}>
      {children}
    </a>
  );
}

function Inlines({ nodes }: { nodes: SafeInline[] }) {
  return nodes.map((node, index) => (
    // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reordered
    <Inline key={index} node={node} />
  ));
}

function Block({ block }: { block: SafeBlock }) {
  if (block.type === 'paragraph') {
    return (
      <p>
        <Inlines nodes={block.children} />
      </p>
    );
  }
  if (block.type === 'heading') {
    const Heading = block.depth === 2 ? 'h2' : 'h3';
    return (
      <Heading
        className={`text-text-primary font-semibold ${block.depth === 2 ? 'pt-4 text-2xl' : 'pt-2 text-xl'}`}
      >
        <Inlines nodes={block.children} />
      </Heading>
    );
  }
  const List = block.ordered ? 'ol' : 'ul';
  return (
    <List className={block.ordered ? 'list-decimal pl-6' : 'list-disc pl-6'}>
      {block.items.map((item, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reordered
        <li key={index}>
          <Inlines nodes={item} />
        </li>
      ))}
    </List>
  );
}

/** Renders a document validated by `parseSafeMdx`; no MDX is compiled or evaluated. */
export function SafeMdx({ blocks }: { blocks: SafeBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static content, never reordered
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
