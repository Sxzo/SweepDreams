import React from 'react';

/**
 * Badge — small status pill. Tones: protected (green), alert (ticket red),
 * sky (brand), neutral. Use for "Protected", "No alerts yet", schedule tags.
 */
export function Badge({
  children,
  tone = 'neutral',
  dot = false,
  style,
  ...rest
}) {
  const tones = {
    protected: { bg: 'var(--green-50)', fg: 'var(--green-600)', dot: 'var(--green-500)' },
    alert:     { bg: 'var(--red-50)',   fg: 'var(--red-600)',   dot: 'var(--red-500)' },
    sky:       { bg: 'var(--sky-50)',   fg: 'var(--sky-700)',   dot: 'var(--sky-500)' },
    gold:      { bg: '#FBF1D6',         fg: '#8A6A12',          dot: 'var(--gold-500)' },
    neutral:   { bg: 'var(--cloud-200)',fg: 'var(--ink-600)',   dot: 'var(--ink-400)' },
  };
  const t = tones[tone] || tones.neutral;
  return (
    <span
      className="sd-badge"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        height: '26px',
        padding: '0 12px',
        background: t.bg,
        color: t.fg,
        font: 'var(--fw-semibold) 13px/1 var(--font-sans)',
        letterSpacing: '-0.005em',
        borderRadius: 'var(--radius-pill)',
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {dot && (
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.dot, flex: 'none' }} />
      )}
      {children}
    </span>
  );
}
