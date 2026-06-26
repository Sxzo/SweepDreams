/* Sweep Dreams UI kit — local primitives mirroring components/*.
   Assigned to window so screen scripts (separate Babel scope) can use them.
   These mirror the design-system components 1:1 for a standalone click-through. */

function StarMark({ size = 28, color = 'var(--sky-400)', style }) {
  const path = 'M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', flex: 'none', ...style }}>
      <path d={path} fill={color} />
    </svg>
  );
}

function Logo({ size = 22, tone = 'night', showText = true, showMark = true, style }) {
  const textColor = tone === 'light' ? 'var(--white)' : 'var(--ink-900)';
  const starColor = tone === 'light' ? 'var(--sky-300)' : 'var(--sky-400)';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: Math.round(size * 0.42), fontFamily: 'var(--font-sans)', lineHeight: 1, ...style }}>
      {showMark && <StarMark size={Math.round(size * 1.25)} color={starColor} />}
      {showText && <span style={{ fontWeight: 800, fontSize: size, letterSpacing: '-0.02em', color: textColor, whiteSpace: 'nowrap' }}>Sweep&nbsp;Dreams</span>}
    </span>
  );
}

function Button({ children, variant = 'primary', size = 'md', pill = false, full = false, disabled = false, leftIcon, rightIcon, style, ...rest }) {
  const sizes = { sm: { h: 38, px: 14, fs: 14 }, md: { h: 48, px: 20, fs: 15 }, lg: { h: 56, px: 26, fs: 17 } };
  const variants = {
    primary:   { bg: 'var(--ink-900)', fg: '#fff', bd: 'transparent', hov: 'var(--ink-800)' },
    accent:    { bg: 'var(--sky-400)', fg: 'var(--ink-900)', bd: 'transparent', hov: 'var(--sky-500)' },
    danger:    { bg: 'var(--red-500)', fg: '#fff', bd: 'transparent', hov: 'var(--red-600)' },
    secondary: { bg: '#fff', fg: 'var(--ink-900)', bd: 'var(--border-strong)', hov: 'var(--cloud-100)' },
    ghost:     { bg: 'transparent', fg: 'var(--ink-700)', bd: 'transparent', hov: 'var(--cloud-200)' },
  };
  const s = sizes[size], v = variants[variant];
  const [h, setH] = React.useState(false);
  return (
    <button type="button" disabled={disabled} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, height: s.h, padding: `0 ${s.px}px`,
        width: full ? '100%' : 'auto', font: `600 ${s.fs}px/1 var(--font-sans)`, letterSpacing: '-0.01em', color: v.fg,
        background: disabled ? v.bg : (h ? v.hov : v.bg), border: `1.5px solid ${v.bd}`, borderRadius: pill ? 999 : 'var(--radius-sm)',
        cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, transition: 'background 200ms, transform 120ms',
        transform: h && !disabled ? 'translateY(-1px)' : 'none', whiteSpace: 'nowrap', ...style }} onClick={rest.onClick}>
      {leftIcon}{children}{rightIcon}
    </button>
  );
}

function TextField({ label, hint, error, type = 'text', placeholder, value, onChange, leadingIcon, trailingAddon, size = 'md', autoFocus, onKeyDown }) {
  const h = { sm: 38, md: 48, lg: 56 }[size];
  const [foc, setFoc] = React.useState(false);
  const borderColor = error ? 'var(--red-500)' : (foc ? 'var(--sky-400)' : 'var(--border-strong)');
  return (
    <div style={{ width: '100%' }}>
      {label && <label style={{ display: 'block', font: '600 14px/1 var(--font-sans)', color: 'var(--ink-800)', marginBottom: 8 }}>{label}</label>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: h, padding: '0 14px', background: '#fff',
        border: `1.5px solid ${borderColor}`, borderRadius: 'var(--radius-sm)', boxShadow: foc ? 'var(--ring)' : 'none', transition: 'border-color 200ms, box-shadow 200ms' }}>
        {leadingIcon && <span style={{ display: 'flex', color: 'var(--ink-400)', flex: 'none' }}>{leadingIcon}</span>}
        <input type={type} placeholder={placeholder} value={value} onChange={onChange} autoFocus={autoFocus} onKeyDown={onKeyDown}
          onFocus={() => setFoc(true)} onBlur={() => setFoc(false)}
          style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', font: '500 16px/1.4 var(--font-sans)', color: 'var(--ink-900)' }} />
        {trailingAddon && <span style={{ flex: 'none' }}>{trailingAddon}</span>}
      </div>
      {(hint || error) && <p style={{ margin: '8px 2px 0', font: '500 13px/1.4 var(--font-sans)', color: error ? 'var(--red-500)' : 'var(--ink-500)' }}>{error || hint}</p>}
    </div>
  );
}

function Card({ children, tone = 'light', pad = 24, style, ...rest }) {
  const tones = {
    light: { bg: '#fff', fg: 'var(--ink-800)', bd: 'var(--border-subtle)' },
    night: { bg: 'var(--ink-900)', fg: '#fff', bd: 'rgba(255,255,255,0.08)' },
    tint:  { bg: 'var(--sky-50)', fg: 'var(--ink-800)', bd: 'var(--sky-100)' },
  };
  const t = tones[tone];
  return <div style={{ background: t.bg, color: t.fg, border: `1px solid ${t.bd}`, borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', padding: pad, ...style }} {...rest}>{children}</div>;
}

function Badge({ children, tone = 'neutral', dot = false, style }) {
  const tones = {
    protected: { bg: 'var(--green-50)', fg: 'var(--green-600)', dot: 'var(--green-500)' },
    alert: { bg: 'var(--red-50)', fg: 'var(--red-600)', dot: 'var(--red-500)' },
    sky: { bg: 'var(--sky-50)', fg: 'var(--sky-700)', dot: 'var(--sky-500)' },
    gold: { bg: '#FBF1D6', fg: '#8A6A12', dot: 'var(--gold-500)' },
    neutral: { bg: 'var(--cloud-200)', fg: 'var(--ink-600)', dot: 'var(--ink-400)' },
  };
  const t = tones[tone];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 26, padding: '0 12px', background: t.bg, color: t.fg,
      font: '600 13px/1 var(--font-sans)', borderRadius: 999, whiteSpace: 'nowrap', ...style }}>
      {dot && <span style={{ width: 7, height: 7, borderRadius: '50%', background: t.dot, flex: 'none' }} />}{children}
    </span>
  );
}

function Switch({ checked = false, onChange, label, disabled }) {
  const w = 46, h = 28, knob = 22;
  const control = (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled} onClick={() => !disabled && onChange && onChange(!checked)}
      style={{ position: 'relative', width: w, height: h, flex: 'none', padding: 0, border: 'none', borderRadius: 999,
        background: checked ? 'var(--green-500)' : 'var(--ink-200)', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, transition: 'background 200ms' }}>
      <span style={{ position: 'absolute', top: (h - knob) / 2, left: checked ? w - knob - 3 : 3, width: knob, height: knob, borderRadius: '50%', background: '#fff', boxShadow: 'var(--shadow-xs)', transition: 'left 200ms' }} />
    </button>
  );
  if (!label) return control;
  return <label style={{ display: 'inline-flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>{control}<span style={{ font: '500 15px/1.3 var(--font-sans)', color: 'var(--ink-800)' }}>{label}</span></label>;
}

function WardBadge({ ward, size = 'md', tone = 'light', style }) {
  const S = { sm: { h: 28, fs: 13, star: 13, px: 10 }, md: { h: 36, fs: 15, star: 16, px: 12 }, lg: { h: 46, fs: 19, star: 20, px: 16 } }[size];
  const night = tone === 'night';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, height: S.h, padding: `0 ${S.px}px`,
      background: night ? 'rgba(255,255,255,0.08)' : 'var(--sky-50)', border: `1px solid ${night ? 'rgba(255,255,255,0.14)' : 'var(--sky-100)'}`, borderRadius: 999, ...style }}>
      <StarMark size={S.star} color={night ? 'var(--sky-300)' : 'var(--sky-500)'} />
      <span style={{ font: `700 ${S.fs}px/1 var(--font-mono)`, letterSpacing: '0.02em', color: night ? '#fff' : 'var(--ink-900)' }}>Ward {ward}</span>
    </span>
  );
}

function Banner({ children, title, tone = 'info', icon, action }) {
  const tones = {
    protected: { bg: 'var(--green-50)', bd: '#BBE3CE', fg: 'var(--green-600)', tt: 'var(--green-600)' },
    alert: { bg: 'var(--red-50)', bd: 'var(--red-100)', fg: 'var(--red-600)', tt: 'var(--red-600)' },
    info: { bg: 'var(--sky-50)', bd: 'var(--sky-100)', fg: 'var(--ink-700)', tt: 'var(--sky-700)' },
  };
  const t = tones[tone];
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', background: t.bg, border: `1px solid ${t.bd}`, borderRadius: 'var(--radius-md)' }}>
      {icon && <span style={{ display: 'flex', color: t.tt, flex: 'none' }}>{icon}</span>}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ font: '700 15px/1.3 var(--font-sans)', color: t.tt, marginBottom: children ? 2 : 0 }}>{title}</div>}
        {children && <div style={{ font: '500 14px/1.45 var(--font-sans)', color: t.fg }}>{children}</div>}
      </div>
      {action && <div style={{ flex: 'none' }}>{action}</div>}
    </div>
  );
}

Object.assign(window, { StarMark, Logo, Button, TextField, Card, Badge, Switch, WardBadge, Banner });
