import * as React from 'react';

/**
 * Standard Sweep Dreams surface — white, soft radius, low cool shadow.
 * @startingPoint section="Core" subtitle="Surface container, 3 tones" viewport="700x240"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'light' | 'night' | 'tint';
  /** Adds hover-lift affordance. @default false */
  interactive?: boolean;
  /** Inner padding (any CSS length / var). @default 'var(--space-5)' */
  pad?: string;
}

/**
 * Standard Sweep Dreams surface — white, soft radius, low cool shadow.
 */
export function Card(props: CardProps): JSX.Element;
