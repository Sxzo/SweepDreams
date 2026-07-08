import * as React from 'react';

export interface StarMarkProps extends React.SVGProps<SVGSVGElement> {
  /** Pixel size (square). @default 28 */
  size?: number;
  /** Fill color (any CSS color or var). @default 'var(--sky-400)' */
  color?: string;
  /** Accessible label. @default 'Sweep Dreams' */
  title?: string;
}

/** The Sweep Dreams brand glyph — a Chicago flag six-pointed star. */
export function StarMark(props: StarMarkProps): JSX.Element;
