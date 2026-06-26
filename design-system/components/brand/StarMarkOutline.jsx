import React from 'react';

/**
 * Outline variant of the StarMark — same Chicago six-pointed star, stroked
 * instead of filled. Used for watermarks, empty states and ghost flourishes.
 */
export function StarMarkOutline({
  size = 28,
  color = 'var(--sky-400)',
  strokeWidth = 6,
  style,
  ...rest
}) {
  const path =
    'M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 ' +
    'L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Sweep Dreams"
      style={{ display: 'block', flex: 'none', ...style }}
      {...rest}
    >
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </svg>
  );
}
