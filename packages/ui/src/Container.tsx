import type { ElementType, ReactNode } from 'react';

export interface ContainerProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

/** Centers content and applies the horizontal page gutter. */
export function Container({ children, as: Tag = 'div', className }: ContainerProps) {
  const classes = className
    ? `mx-auto w-full max-w-page px-5 sm:px-8 ${className}`
    : 'mx-auto w-full max-w-page px-5 sm:px-8';
  return <Tag className={classes}>{children}</Tag>;
}
