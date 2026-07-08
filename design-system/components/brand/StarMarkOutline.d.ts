import * as React from 'react';

export interface StarMarkOutlineProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  color?: string;
  /** Stroke width in the 100×100 viewBox. @default 6 */
  strokeWidth?: number;
}

/** Outline (stroked) variant of the Chicago six-pointed StarMark. */
export function StarMarkOutline(props: StarMarkOutlineProps): JSX.Element;
