import React from 'react';

/**
 * TextField — labelled input used across the email + ward flows.
 * Supports label, hint, error, leading/trailing adornments, sizes.
 */
export function TextField({
  label,
  hint,
  error,
  id,
  type = 'text',
  placeholder,
  value,
  onChange,
  leadingIcon,
  trailingAddon,
  size = 'md',
  full = true,
  style,
  ...rest
}) {
  const h = { sm: 'var(--control-h-sm)', md: 'var(--control-h)', lg: 'var(--control-h-lg)' }[size];
  const fieldId = id || (label ? `tf-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--red-500)' : 'var(--border-strong)';

  return (
    <div style={{ width: full ? '100%' : 'auto', ...style }}>
      {label && (
        <label
          htmlFor={fieldId}
          style={{
            display: 'block',
            font: 'var(--fw-semibold) 14px/1 var(--font-sans)',
            color: 'var(--ink-800)',
            marginBottom: '8px',
          }}
        >
          {label}
        </label>
      )}
      <div
        className="sd-field"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          height: h,
          padding: '0 14px',
          background: 'var(--white)',
          border: `1.5px solid ${borderColor}`,
          borderRadius: 'var(--radius-sm)',
          transition: 'border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease)',
        }}
      >
        {leadingIcon && (
          <span style={{ display: 'flex', color: 'var(--ink-400)', flex: 'none' }}>{leadingIcon}</span>
        )}
        <input
          id={fieldId}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{
            flex: 1,
            minWidth: 0,
            border: 'none',
            outline: 'none',
            background: 'transparent',
            font: 'var(--fw-medium) 16px/1.4 var(--font-sans)',
            color: 'var(--ink-900)',
          }}
          {...rest}
        />
        {trailingAddon && <span style={{ flex: 'none' }}>{trailingAddon}</span>}
      </div>
      {(hint || error) && (
        <p
          style={{
            margin: '8px 2px 0',
            font: 'var(--fw-medium) 13px/1.4 var(--font-sans)',
            color: error ? 'var(--red-500)' : 'var(--ink-500)',
          }}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}
