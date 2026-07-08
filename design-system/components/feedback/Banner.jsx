import React from 'react';

/**
 * Banner — full-width status message. Tones: protected (you're covered),
 * alert (sweeping soon / ticket risk), info (sky). Optional icon + action.
 */
export function Banner({
  children,
  title,
  tone = 'info',
  icon,
  action,
  style,
  ...rest
}) {
  const tones = {
    protected: { bg: 'var(--green-50)', bd: '#BBE3CE', fg: 'var(--green-600)', tt: 'var(--green-600)' },
    alert:     { bg: 'var(--red-50)',   bd: 'var(--red-100)', fg: 'var(--red-600)', tt: 'var(--red-600)' },
    info:      { bg: 'var(--sky-50)',   bd: 'var(--sky-100)', fg: 'var(--ink-700)', tt: 'var(--sky-700)' },
  };
  const t = tones[tone] || tones.info;
  return (
    <div
      className="sd-banner"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '14px 18px',
        background: t.bg,
        border: `1px solid ${t.bd}`,
        borderRadius: 'var(--radius-md)',
        ...style,
      }}
      {...rest}
    >
      {icon && <span style={{ display: 'flex', color: t.tt, flex: 'none' }}>{icon}</span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div style={{ font: 'var(--fw-bold) 15px/1.3 var(--font-sans)', color: t.tt, marginBottom: children ? '2px' : 0 }}>
            {title}
          </div>
        )}
        {children && (
          <div style={{ font: 'var(--fw-medium) 14px/1.45 var(--font-sans)', color: t.fg }}>{children}</div>
        )}
      </div>
      {action && <div style={{ flex: 'none' }}>{action}</div>}
    </div>
  );
}
