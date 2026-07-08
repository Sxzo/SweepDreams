import * as React from 'react';

export interface TicketStubProps extends React.HTMLAttributes<HTMLDivElement> {
  /** "violation" = the dreaded $60 real notice; "protected" = the flipped good-news version. @default 'protected' */
  variant?: 'protected' | 'violation';
  ward?: number | string;
  date?: string;
  time?: string;
  location?: string;
  issueNo?: string;
  /** Status line, e.g. "PROTECTED". */
  status?: string;
  /** Pixel width of the stub. @default 340 */
  width?: number;
}

/**
 * Pixel-faithful parody of a Chicago street-cleaning violation notice, flipped
 * into good news ("NON-VIOLATION NOTICE", Due Now $0.00). The brand party trick.
 * @startingPoint section="Sweep" subtitle="Parody violation notice" viewport="380x520"
 */
export function TicketStub(props: TicketStubProps): JSX.Element;
