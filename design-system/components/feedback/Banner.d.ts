import * as React from 'react';

export interface BannerProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  tone?: 'protected' | 'alert' | 'info';
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

/** Full-width status message (you're covered / sweeping soon / info). */
export function Banner(props: BannerProps): JSX.Element;
