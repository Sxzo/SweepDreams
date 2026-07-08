import React from 'react';

const VARIANTS = {
  protected: {
    bandTitle: 'Sweep\u00A0Dreams',
    bandSub: 'NON\u2011VIOLATION\u00A0NOTICE',
    preamble: ['*** NO ACTION REQUIRED.', '*** MOVE THE CAR, GO BACK', '*** TO BED. SLEEP@SWEEPDREAMS.APP'],
    status: 'PROTECTED', statusColor: 'var(--green-600)',
    codeMain: 'Code: SWEPT\u00A0&\u00A0CLEAR', codeSub: 'STREET SWEEPING — COVERED',
    dueOld: '$60.00', dueNow: '$0.00', dueColor: 'var(--green-600)',
  },
  violation: {
    bandTitle: 'City of Chicago',
    bandSub: 'VIOLATION\u00A0NOTICE',
    preamble: ['*** VIOLATION SUPPORTED BY', '*** PHOTOGRAPHS. VIEW PARKING', '*** CITYOFCHICAGO.ORG/FINANCE'],
    status: 'UNPAID', statusColor: 'var(--red-600)',
    codeMain: 'Code: 0964040B', codeSub: 'STREET CLEANING',
    dueOld: null, dueNow: '$60.00', dueColor: 'var(--red-600)',
  },
};

/**
 * TicketStub — pixel-faithful parody of a Chicago street-cleaning ticket.
 * `variant="protected"` (default) is the flipped good-news version (NON-VIOLATION,
 * $0.00 due); `variant="violation"` is the dreaded real thing ($60 due) — tear
 * THAT one up with TicketTear. The brand party trick.
 */
export function TicketStub({
  variant = 'protected',
  ward = 32,
  date = 'Tue 4/9/2024',
  time = '7:00 AM',
  location = '1833 W Evergreen Ave',
  issueNo = 'SD-9201810457',
  status,
  width = 340,
  style,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.protected;
  const cell = { borderRight: '1px solid var(--ticket-ink)', padding: '7px 10px', minWidth: 0 };
  const lbl = { font: '400 9px/1.3 var(--font-mono)', letterSpacing: '0.04em', color: '#555', textTransform: 'uppercase' };
  const val = { font: '700 14px/1.25 var(--font-mono)', color: 'var(--ticket-ink)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' };
  const rowBorder = { borderTop: '1px solid var(--ticket-ink)' };

  return (
    <div
      className="sd-ticket"
      style={{
        position: 'relative', width, background: 'var(--ticket-paper)',
        boxShadow: '0 18px 44px rgba(14,34,56,0.20)', borderRadius: 2,
        fontFamily: 'var(--font-mono)', color: 'var(--ticket-ink)', ...style,
      }}
      {...rest}
    >
      <div style={{ background: 'var(--ticket-orange)', color: '#fff', textAlign: 'center', padding: '11px 12px 12px' }}>
        <div style={{ font: '700 11px/1 var(--font-sans)', letterSpacing: '0.06em' }}>{v.bandTitle}</div>
        <div style={{ font: '800 19px/1.1 var(--font-sans)', letterSpacing: '0.01em', marginTop: 4 }}>{v.bandSub}</div>
      </div>

      <div style={{ padding: '14px 34px 10px 16px', font: '700 11px/1.5 var(--font-mono)', color: 'var(--ticket-ink)' }}>
        {v.preamble.map((l, i) => <React.Fragment key={i}>{l}<br /></React.Fragment>)}
      </div>

      <div style={{ margin: '4px 34px 0 16px', border: '1px solid var(--ticket-ink)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr 0.9fr' }}>
          <div style={cell}><div style={lbl}>Issue No</div><div style={{ ...val, fontSize: 12 }}>{issueNo}</div></div>
          <div style={cell}><div style={lbl}>Date</div><div style={{ ...val, fontSize: 12 }}>{date}</div></div>
          <div style={{ ...cell, borderRight: 'none' }}><div style={lbl}>Time</div><div style={{ ...val, fontSize: 12 }}>{time}</div></div>
        </div>
        <div style={{ ...rowBorder, display: 'grid', gridTemplateColumns: '1.3fr 1.6fr' }}>
          <div style={cell}><div style={lbl}>Status</div><div style={{ ...val, color: v.statusColor }}>{status || v.status}</div></div>
          <div style={{ ...cell, borderRight: 'none' }}><div style={lbl}>Zone Assignment</div><div style={val}>Ward {ward}</div></div>
        </div>
        <div style={{ ...rowBorder, padding: '7px 10px' }}>
          <div style={lbl}>Location</div><div style={{ ...val, fontSize: 13 }}>{location}</div>
        </div>
        <div style={{ ...rowBorder, padding: '8px 10px', background: '#F1EFE9' }}>
          <div style={{ font: '700 13px/1.3 var(--font-mono)', color: 'var(--ticket-ink)' }}>{v.codeMain}</div>
          <div style={{ font: '700 14px/1.3 var(--font-mono)', marginTop: 2 }}>{v.codeSub}</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: '14px 34px 18px 16px' }}>
        <span style={{ font: '700 16px/1 var(--font-mono)' }}>Due Now:</span>
        {v.dueOld && <span style={{ font: '400 15px/1 var(--font-mono)', color: '#9A9A9A', textDecoration: 'line-through' }}>{v.dueOld}</span>}
        <span style={{ font: '800 22px/1 var(--font-mono)', color: v.dueColor }}>{v.dueNow}</span>
      </div>

      <div style={{ position: 'absolute', top: 86, right: 9, bottom: 14, width: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <span style={{ transform: 'rotate(90deg)', whiteSpace: 'nowrap', font: '17px/1 var(--font-receipt)', letterSpacing: '0.14em', color: 'var(--ticket-ink)' }}>9201810457&nbsp;0</span>
      </div>
    </div>
  );
}
