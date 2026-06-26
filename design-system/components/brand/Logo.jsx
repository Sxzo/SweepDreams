import React from 'react';
import { StarMark } from './StarMark.jsx';

/**
 * Logo — the Sweep Dreams wordmark lockup: Chicago star + "Sweep Dreams".
 * `tone` flips it for light vs night backgrounds. `showMark`/`showText`
 * let you use just the glyph or just the wordmark.
 */
export function Logo({
  size = 22,            // wordmark font-size in px; star scales with it
  tone = 'night',      // 'night' (dark text) | 'light' (white text)
  showMark = true,
  showText = true,
  style,
  ...rest
}) {
  const textColor = tone === 'light' ? 'var(--white)' : 'var(--ink-900)';
  const starColor = tone === 'light' ? 'var(--sky-300)' : 'var(--sky-400)';

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: `${Math.round(size * 0.42)}px`,
        fontFamily: 'var(--font-sans)',
        lineHeight: 1,
        ...style,
      }}
      {...rest}
    >
      {showMark && <StarMark size={Math.round(size * 1.25)} color={starColor} />}
      {showText && (
        <span
          style={{
            fontWeight: 800,
            fontSize: `${size}px`,
            letterSpacing: '-0.02em',
            color: textColor,
            whiteSpace: 'nowrap',
          }}
        >
          Sweep&nbsp;Dreams
        </span>
      )}
    </span>
  );
}
