import * as React from 'react';

/**
 * The Sweep Dreams wordmark lockup (star + "Sweep Dreams").
 * @startingPoint section="Brand" subtitle="Wordmark lockup" viewport="360x120"
 */
export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Wordmark font-size in px; star scales with it. @default 22 */
  size?: number;
  /** 'night' for dark text, 'light' for white text on dark bg. @default 'night' */
  tone?: 'night' | 'light';
  showMark?: boolean;
  showText?: boolean;
}

/**
 * The Sweep Dreams wordmark lockup (star + "Sweep Dreams").
 */
export function Logo(props: LogoProps): JSX.Element;
