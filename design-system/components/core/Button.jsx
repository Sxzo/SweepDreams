import React from 'react';

/**
 * Button — Sweep Dreams primary action control.
 * Variants: primary (navy/night), accent (sky), danger (ticket red),
 * secondary (outline), ghost (text). Sizes: sm | md | lg. Optional pill.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  pill = false,
  full = false,
  disabled = false,
  type = 'button',
  leftIcon,
  rightIcon,
  style,
  ...rest
}) {
  const sizes = {
    sm: { h: 'var(--control-h-sm)', px: '14px', fs: '14px' },
    md: { h: 'var(--control-h)',    px: '20px', fs: '15px' },
    lg: { h: 'var(--control-h-lg)', px: '26px', fs: '17px' },
  };
  const variants = {
    primary:   { bg: 'var(--action)',  fg: 'var(--white)',     bd: 'transparent' },
    accent:    { bg: 'var(--sky-400)', fg: 'var(--ink-900)',   bd: 'transparent' },
    danger:    { bg: 'var(--red-500)', fg: 'var(--white)',     bd: 'transparent' },
    secondary: { bg: 'var(--white)',   fg: 'var(--ink-900)',   bd: 'var(--border-strong)' },
    ghost:     { bg: 'transparent',    fg: 'var(--ink-700)',   bd: 'transparent' },
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;

  return (
    <button
      type={type}
      disabled={disabled}
      data-variant={variant}
      className="sd-button"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        height: s.h,
        padding: `0 ${s.px}`,
        width: full ? '100%' : 'auto',
        font: `var(--fw-semibold) ${s.fs}/1 var(--font-sans)`,
        letterSpacing: '-0.01em',
        color: v.fg,
        background: v.bg,
        border: `1.5px solid ${v.bd}`,
        borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-sm)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'transform var(--dur-fast) var(--ease), background var(--dur) var(--ease), box-shadow var(--dur) var(--ease)',
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
