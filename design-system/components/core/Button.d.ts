import * as React from 'react';

/**
 * Primary action control. Navy = primary action, sky = accent, red = ticket/danger.
 * @startingPoint section="Core" subtitle="Buttons — all variants & sizes" viewport="700x180"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'accent' | 'danger' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  /** Fully rounded pill shape. @default false */
  pill?: boolean;
  /** Stretch to container width. @default false */
  full?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * Primary action control. Navy = primary action, sky = accent, red = ticket/danger.
 */
export function Button(props: ButtonProps): JSX.Element;
