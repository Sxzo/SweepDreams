import React from 'react';
import { StarMark } from '../brand/StarMark.jsx';

/**
 * WardBadge — civic identifier chip showing a Chicago ward number in mono,
 * fronted by the star glyph. Used in headers, schedule rows and confirmations.
 */
export function WardBadge({
  ward,
  size = 'md',          // sm | md | lg
  tone = 'light',       // 'light' | 'night'
  style,
  ...rest
}) {
  const S = {
    sm: { h: 28, fs: 13, star: 13, px: 10 },
    md: { h: 36, fs: 15, star: 16, px: 12 },
    lg: { h: 46, fs: 19, star: 20, px: 16 },
  }[size] || { h: 36, fs: 15, star: 16, px: 12 };
  const night = tone === 'night';
  return (
    <span
      className="sd-wardbadge"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        height: S.h,
        padding: `0 ${S.px}px`,
        background: night ? 'rgba(255,255,255,0.08)' : 'var(--sky-50)',
        border: `1px solid ${night ? 'rgba(255,255,255,0.14)' : 'var(--sky-100)'}`,
        borderRadius: 'var(--radius-pill)',
        ...style,
      }}
      {...rest}
    >
      <StarMark size={S.star} color={night ? 'var(--sky-300)' : 'var(--sky-500)'} />
      <span
        style={{
          font: `var(--fw-bold) ${S.fs}px/1 var(--font-mono)`,
          letterSpacing: '0.02em',
          color: night ? 'var(--white)' : 'var(--ink-900)',
        }}
      >
        Ward {ward}
      </span>
    </span>
  );
}
