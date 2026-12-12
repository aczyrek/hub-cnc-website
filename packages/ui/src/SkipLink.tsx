export interface SkipLinkProps {
  /** id of the main landmark, without `#` */
  targetId: string;
  label: string;
}

/** First focusable element on every page (WCAG 2.4.1 Bypass Blocks). */
export function SkipLink({ targetId, label }: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-surface focus:px-4 focus:py-2 focus:text-ink focus:shadow-lg"
    >
      {label}
    </a>
  );
}
