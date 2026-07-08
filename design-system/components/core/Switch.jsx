import React from 'react';

/**
 * Switch — on/off toggle for sweep alert channels (email reminders, day-before
 * nudge, etc). Controlled via `checked` + `onChange(next)`.
 */
export function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  style,
  ...rest
}) {
  const w = 46, h = 28, knob = 22;
  const toggle = () => { if (!disabled && onChange) onChange(!checked); };
  const control = (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      id={id}
      disabled={disabled}
      onClick={toggle}
      className="sd-switch"
      style={{
        position: 'relative',
        width: w,
        height: h,
        flex: 'none',
        padding: 0,
        border: 'none',
        borderRadius: 'var(--radius-pill)',
        background: checked ? 'var(--green-500)' : 'var(--ink-200)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'background var(--dur) var(--ease)',
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          position: 'absolute',
          top: (h - knob) / 2,
          left: checked ? w - knob - 3 : 3,
          width: knob,
          height: knob,
          borderRadius: '50%',
          background: 'var(--white)',
          boxShadow: 'var(--shadow-xs)',
          transition: 'left var(--dur) var(--ease)',
        }}
      />
    </button>
  );
  if (!label) return control;
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', cursor: disabled ? 'not-allowed' : 'pointer' }}>
      {control}
      <span style={{ font: 'var(--fw-medium) 15px/1.3 var(--font-sans)', color: 'var(--ink-800)' }}>{label}</span>
    </label>
  );
}
