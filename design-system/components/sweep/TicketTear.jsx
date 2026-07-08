import React from 'react';
import { TicketStub } from './TicketStub.jsx';

const CLIP_TOP = 'polygon(0 0,100% 0,100% 46%,92% 49%,84% 45%,76% 50%,68% 46%,60% 50%,52% 45%,44% 50%,36% 46%,28% 50%,20% 45%,12% 49%,4% 46%,0 49%)';
const CLIP_BOTTOM = 'polygon(0 49%,4% 46%,12% 49%,20% 45%,28% 50%,36% 46%,44% 50%,52% 45%,60% 50%,68% 46%,76% 50%,84% 45%,92% 49%,100% 46%,100% 100%,0 100%)';

/**
 * TicketTear — a ticket that rips in half down a jagged line and flings the
 * two pieces away, revealing `children` (e.g. "You're covered"). Drive it with
 * the `torn` prop; flip it true to play. The signature Sweep Dreams loading /
 * success moment. Pass any TicketStub props through.
 */
export function TicketTear({
  torn = false,
  children,
  width = 340,
  style,
  ...ticketProps
}) {
  const halfBase = {
    position: 'absolute', inset: 0,
    transition: 'transform 1s cubic-bezier(0.5,0.08,0.2,1), opacity 0.85s ease 0.2s',
    willChange: 'transform, opacity',
  };
  return (
    <div style={{ position: 'relative', width, display: 'inline-block', ...style }}>
      {/* Reveal layer (behind the ticket) */}
      <div
        style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          opacity: torn ? 1 : 0, transform: torn ? 'scale(1)' : 'scale(0.9)',
          transition: 'opacity 0.5s ease 0.5s, transform 0.6s cubic-bezier(0.34,1.4,0.6,1) 0.5s',
          pointerEvents: torn ? 'auto' : 'none', textAlign: 'center',
        }}
      >
        {children}
      </div>

      {/* Sizing copy (keeps container height; invisible) */}
      <div style={{ visibility: 'hidden' }}><TicketStub width={width} {...ticketProps} /></div>

      {/* Top half */}
      <div style={{ ...halfBase, clipPath: CLIP_TOP, transform: torn ? 'translate(-46px,-30px) rotate(-9deg)' : 'none', opacity: torn ? 0 : 1 }}>
        <TicketStub width={width} {...ticketProps} />
      </div>
      {/* Bottom half */}
      <div style={{ ...halfBase, clipPath: CLIP_BOTTOM, transform: torn ? 'translate(40px,76px) rotate(7deg)' : 'none', opacity: torn ? 0 : 1 }}>
        <TicketStub width={width} {...ticketProps} />
      </div>
    </div>
  );
}
