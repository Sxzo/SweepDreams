import React from 'react';

/**
 * Card — the standard Sweep Dreams surface: white, soft radius, low cool
 * shadow. `tone="night"` gives the dark twilight surface; `interactive`
 * adds a hover-lift. `pad` controls inner padding.
 */
export function Card({
  children,
  tone = 'light',     // 'light' | 'night' | 'tint'
  interactive = false,
  pad = 'var(--space-5)',
  style,
  ...rest
}) {
  const tones = {
    light: { bg: 'var(--white)',      fg: 'var(--ink-800)', bd: 'var(--border-subtle)' },
    night: { bg: 'var(--ink-900)',    fg: 'var(--white)',   bd: 'rgba(255,255,255,0.08)' },
    tint:  { bg: 'var(--sky-50)',     fg: 'var(--ink-800)', bd: 'var(--sky-100)' },
  };
  const t = tones[tone] || tones.light;
  return (
    <div
      className="sd-card"
      data-interactive={interactive ? '' : undefined}
      style={{
        background: t.bg,
        color: t.fg,
        border: `1px solid ${t.bd}`,
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        padding: pad,
        transition: 'transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease)',
        cursor: interactive ? 'pointer' : 'default',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
