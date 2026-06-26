import * as React from 'react';
import { TicketStubProps } from './TicketStub';

export interface TicketTearProps extends TicketStubProps {
  /** Flip true to rip the ticket and reveal `children`. @default false */
  torn?: boolean;
  /** Revealed behind the ticket once torn. */
  children?: React.ReactNode;
  width?: number;
}

/** A ticket that rips in half and flings the pieces away — the signature loading/success moment. */
export function TicketTear(props: TicketTearProps): JSX.Element;
