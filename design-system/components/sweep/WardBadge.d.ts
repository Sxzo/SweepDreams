import * as React from 'react';

/**
 * Civic identifier chip — ward number in mono, fronted by the star glyph.
 * @startingPoint section="Sweep" subtitle="Ward identifier chip" viewport="320x100"
 */
export interface WardBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Chicago ward number, e.g. 32. */
  ward: number | string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'light' | 'night';
}

/**
 * Civic identifier chip — ward number in mono, fronted by the star glyph.
 */
export function WardBadge(props: WardBadgeProps): JSX.Element;
