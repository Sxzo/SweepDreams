import React from 'react';

/**
 * IconButton — square, icon-only control (close, edit, menu, map zoom).
 * Pass a Lucide/SVG node as children. Variants mirror Button.
 */
export function IconButton({
  children,
  label,
  variant = 'secondary',
  size = 'md',
  disabled = false,
  style,
  ...rest
}) {
  const dim = { sm: 36, md: 44, lg: 52 }[size] || 44;
  const variants = {
    primary:   { bg: 'var(--action)',  fg: 'var(--white)',   bd: 'transparent' },
    secondary: { bg: 'var(--white)',   fg: 'var(--ink-700)', bd: 'var(--border-strong)' },
    ghost:     { bg: 'transparent',    fg: 'var(--ink-600)', bd: 'transparent' },
  };
  const v = variants[variant] || variants.secondary;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      className="sd-iconbutton"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: dim,
        height: dim,
        color: v.fg,
        background: v.bg,
        border: `1.5px solid ${v.bd}`,
        borderRadius: 'var(--radius-sm)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'background var(--dur) var(--ease), transform var(--dur-fast) var(--ease)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
