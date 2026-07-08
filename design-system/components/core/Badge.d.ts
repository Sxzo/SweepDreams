import * as React from 'react';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'protected' | 'alert' | 'sky' | 'gold' | 'neutral';
  /** Show a leading status dot. @default false */
  dot?: boolean;
}

/** Small status pill (Protected, Sweeping soon, schedule tags). */
export function Badge(props: BadgeProps): JSX.Element;
