import React from 'react';

/**
 * StarMark — the Sweep Dreams brand glyph: a Chicago flag six-pointed star.
 * Doubles as the "dream / twinkle" star. Use as logo lockup, map pins,
 * loading marks, and confirmation flourishes.
 */
export function StarMark({
  size = 28,
  color = 'var(--sky-400)',
  title = 'Sweep Dreams',
  style,
  ...rest
}) {
  // Chicago-style 6-pointed star: 6 outer + 6 inner vertices, point-up.
  const path =
    'M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 ' +
    'L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={title}
      style={{ display: 'block', flex: 'none', ...style }}
      {...rest}
    >
      <path d={path} fill={color} />
    </svg>
  );
}
