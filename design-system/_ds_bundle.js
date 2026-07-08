/* @ds-bundle: {"format":3,"namespace":"SweepDreamsDesignSystem_911a8d","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"StarMark","sourcePath":"components/brand/StarMark.jsx"},{"name":"StarMarkOutline","sourcePath":"components/brand/StarMarkOutline.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Switch","sourcePath":"components/core/Switch.jsx"},{"name":"TextField","sourcePath":"components/core/TextField.jsx"},{"name":"Banner","sourcePath":"components/feedback/Banner.jsx"},{"name":"TicketStub","sourcePath":"components/sweep/TicketStub.jsx"},{"name":"TicketTear","sourcePath":"components/sweep/TicketTear.jsx"},{"name":"WardBadge","sourcePath":"components/sweep/WardBadge.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"4575824e55e2","components/brand/StarMark.jsx":"e74d61201956","components/brand/StarMarkOutline.jsx":"92ecc2e1c545","components/core/Badge.jsx":"ba437e7a7b0b","components/core/Button.jsx":"f5982b77eadb","components/core/Card.jsx":"27591b903bec","components/core/IconButton.jsx":"f6bf122e7409","components/core/Switch.jsx":"0945922756af","components/core/TextField.jsx":"9f5a21a6d137","components/feedback/Banner.jsx":"3a002eafe774","components/sweep/TicketStub.jsx":"e2469b5cac4f","components/sweep/TicketTear.jsx":"6a600e070849","components/sweep/WardBadge.jsx":"8ff7e907c0f4","ui_kits/web/Map.jsx":"1c1c6cdc2442","ui_kits/web/components.jsx":"156cc5202425","ui_kits/web/icons.jsx":"8bcccc6a6cf2","ui_kits/web/screens.jsx":"bf3f2a1954c7","ui_kits/web/screens2.jsx":"8f4d4d9e3ea6","ui_kits/web/ticket.jsx":"c5c2c8217cc7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SweepDreamsDesignSystem_911a8d = window.SweepDreamsDesignSystem_911a8d || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/StarMark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StarMark — the Sweep Dreams brand glyph: a Chicago flag six-pointed star.
 * Doubles as the "dream / twinkle" star. Use as logo lockup, map pins,
 * loading marks, and confirmation flourishes.
 */
function StarMark({
  size = 28,
  color = 'var(--sky-400)',
  title = 'Sweep Dreams',
  style,
  ...rest
}) {
  // Chicago-style 6-pointed star: 6 outer + 6 inner vertices, point-up.
  const path = 'M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 ' + 'L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z';
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    role: "img",
    "aria-label": title,
    style: {
      display: 'block',
      flex: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: path,
    fill: color
  }));
}
Object.assign(__ds_scope, { StarMark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StarMark.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Logo — the Sweep Dreams wordmark lockup: Chicago star + "Sweep Dreams".
 * `tone` flips it for light vs night backgrounds. `showMark`/`showText`
 * let you use just the glyph or just the wordmark.
 */
function Logo({
  size = 22,
  // wordmark font-size in px; star scales with it
  tone = 'night',
  // 'night' (dark text) | 'light' (white text)
  showMark = true,
  showText = true,
  style,
  ...rest
}) {
  const textColor = tone === 'light' ? 'var(--white)' : 'var(--ink-900)';
  const starColor = tone === 'light' ? 'var(--sky-300)' : 'var(--sky-400)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: `${Math.round(size * 0.42)}px`,
      fontFamily: 'var(--font-sans)',
      lineHeight: 1,
      ...style
    }
  }, rest), showMark && /*#__PURE__*/React.createElement(__ds_scope.StarMark, {
    size: Math.round(size * 1.25),
    color: starColor
  }), showText && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: `${size}px`,
      letterSpacing: '-0.02em',
      color: textColor,
      whiteSpace: 'nowrap'
    }
  }, "Sweep\xA0Dreams"));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/StarMarkOutline.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Outline variant of the StarMark — same Chicago six-pointed star, stroked
 * instead of filled. Used for watermarks, empty states and ghost flourishes.
 */
function StarMarkOutline({
  size = 28,
  color = 'var(--sky-400)',
  strokeWidth = 6,
  style,
  ...rest
}) {
  const path = 'M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 ' + 'L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z';
  return /*#__PURE__*/React.createElement("svg", _extends({
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    role: "img",
    "aria-label": "Sweep Dreams",
    style: {
      display: 'block',
      flex: 'none',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("path", {
    d: path,
    fill: "none",
    stroke: color,
    strokeWidth: strokeWidth,
    strokeLinejoin: "round"
  }));
}
Object.assign(__ds_scope, { StarMarkOutline });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/StarMarkOutline.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small status pill. Tones: protected (green), alert (ticket red),
 * sky (brand), neutral. Use for "Protected", "No alerts yet", schedule tags.
 */
function Badge({
  children,
  tone = 'neutral',
  dot = false,
  style,
  ...rest
}) {
  const tones = {
    protected: {
      bg: 'var(--green-50)',
      fg: 'var(--green-600)',
      dot: 'var(--green-500)'
    },
    alert: {
      bg: 'var(--red-50)',
      fg: 'var(--red-600)',
      dot: 'var(--red-500)'
    },
    sky: {
      bg: 'var(--sky-50)',
      fg: 'var(--sky-700)',
      dot: 'var(--sky-500)'
    },
    gold: {
      bg: '#FBF1D6',
      fg: '#8A6A12',
      dot: 'var(--gold-500)'
    },
    neutral: {
      bg: 'var(--cloud-200)',
      fg: 'var(--ink-600)',
      dot: 'var(--ink-400)'
    }
  };
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: "sd-badge",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      height: '26px',
      padding: '0 12px',
      background: t.bg,
      color: t.fg,
      font: 'var(--fw-semibold) 13px/1 var(--font-sans)',
      letterSpacing: '-0.005em',
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: t.dot,
      flex: 'none'
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — Sweep Dreams primary action control.
 * Variants: primary (navy/night), accent (sky), danger (ticket red),
 * secondary (outline), ghost (text). Sizes: sm | md | lg. Optional pill.
 */
function Button({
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
    sm: {
      h: 'var(--control-h-sm)',
      px: '14px',
      fs: '14px'
    },
    md: {
      h: 'var(--control-h)',
      px: '20px',
      fs: '15px'
    },
    lg: {
      h: 'var(--control-h-lg)',
      px: '26px',
      fs: '17px'
    }
  };
  const variants = {
    primary: {
      bg: 'var(--action)',
      fg: 'var(--white)',
      bd: 'transparent'
    },
    accent: {
      bg: 'var(--sky-400)',
      fg: 'var(--ink-900)',
      bd: 'transparent'
    },
    danger: {
      bg: 'var(--red-500)',
      fg: 'var(--white)',
      bd: 'transparent'
    },
    secondary: {
      bg: 'var(--white)',
      fg: 'var(--ink-900)',
      bd: 'var(--border-strong)'
    },
    ghost: {
      bg: 'transparent',
      fg: 'var(--ink-700)',
      bd: 'transparent'
    }
  };
  const s = sizes[size] || sizes.md;
  const v = variants[variant] || variants.primary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    "data-variant": variant,
    className: "sd-button",
    style: {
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
      ...style
    }
  }, rest), leftIcon, children, rightIcon);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the standard Sweep Dreams surface: white, soft radius, low cool
 * shadow. `tone="night"` gives the dark twilight surface; `interactive`
 * adds a hover-lift. `pad` controls inner padding.
 */
function Card({
  children,
  tone = 'light',
  // 'light' | 'night' | 'tint'
  interactive = false,
  pad = 'var(--space-5)',
  style,
  ...rest
}) {
  const tones = {
    light: {
      bg: 'var(--white)',
      fg: 'var(--ink-800)',
      bd: 'var(--border-subtle)'
    },
    night: {
      bg: 'var(--ink-900)',
      fg: 'var(--white)',
      bd: 'rgba(255,255,255,0.08)'
    },
    tint: {
      bg: 'var(--sky-50)',
      fg: 'var(--ink-800)',
      bd: 'var(--sky-100)'
    }
  };
  const t = tones[tone] || tones.light;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "sd-card",
    "data-interactive": interactive ? '' : undefined,
    style: {
      background: t.bg,
      color: t.fg,
      border: `1px solid ${t.bd}`,
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: pad,
      transition: 'transform var(--dur) var(--ease), box-shadow var(--dur) var(--ease)',
      cursor: interactive ? 'pointer' : 'default',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * IconButton — square, icon-only control (close, edit, menu, map zoom).
 * Pass a Lucide/SVG node as children. Variants mirror Button.
 */
function IconButton({
  children,
  label,
  variant = 'secondary',
  size = 'md',
  disabled = false,
  style,
  ...rest
}) {
  const dim = {
    sm: 36,
    md: 44,
    lg: 52
  }[size] || 44;
  const variants = {
    primary: {
      bg: 'var(--action)',
      fg: 'var(--white)',
      bd: 'transparent'
    },
    secondary: {
      bg: 'var(--white)',
      fg: 'var(--ink-700)',
      bd: 'var(--border-strong)'
    },
    ghost: {
      bg: 'transparent',
      fg: 'var(--ink-600)',
      bd: 'transparent'
    }
  };
  const v = variants[variant] || variants.secondary;
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    disabled: disabled,
    className: "sd-iconbutton",
    style: {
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
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Switch — on/off toggle for sweep alert channels (email reminders, day-before
 * nudge, etc). Controlled via `checked` + `onChange(next)`.
 */
function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  style,
  ...rest
}) {
  const w = 46,
    h = 28,
    knob = 22;
  const toggle = () => {
    if (!disabled && onChange) onChange(!checked);
  };
  const control = /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": checked,
    id: id,
    disabled: disabled,
    onClick: toggle,
    className: "sd-switch",
    style: {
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
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: (h - knob) / 2,
      left: checked ? w - knob - 3 : 3,
      width: knob,
      height: knob,
      borderRadius: '50%',
      background: 'var(--white)',
      boxShadow: 'var(--shadow-xs)',
      transition: 'left var(--dur) var(--ease)'
    }
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '12px',
      cursor: disabled ? 'not-allowed' : 'pointer'
    }
  }, control, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--fw-medium) 15px/1.3 var(--font-sans)',
      color: 'var(--ink-800)'
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Switch.jsx", error: String((e && e.message) || e) }); }

// components/core/TextField.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TextField — labelled input used across the email + ward flows.
 * Supports label, hint, error, leading/trailing adornments, sizes.
 */
function TextField({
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
  const h = {
    sm: 'var(--control-h-sm)',
    md: 'var(--control-h)',
    lg: 'var(--control-h-lg)'
  }[size];
  const fieldId = id || (label ? `tf-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--red-500)' : 'var(--border-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: full ? '100%' : 'auto',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      display: 'block',
      font: 'var(--fw-semibold) 14px/1 var(--font-sans)',
      color: 'var(--ink-800)',
      marginBottom: '8px'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "sd-field",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      height: h,
      padding: '0 14px',
      background: 'var(--white)',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-sm)',
      transition: 'border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease)'
    }
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: 'var(--ink-400)',
      flex: 'none'
    }
  }, leadingIcon), /*#__PURE__*/React.createElement("input", _extends({
    id: fieldId,
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: 'var(--fw-medium) 16px/1.4 var(--font-sans)',
      color: 'var(--ink-900)'
    }
  }, rest)), trailingAddon && /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none'
    }
  }, trailingAddon)), (hint || error) && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 2px 0',
      font: 'var(--fw-medium) 13px/1.4 var(--font-sans)',
      color: error ? 'var(--red-500)' : 'var(--ink-500)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/TextField.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Banner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Banner — full-width status message. Tones: protected (you're covered),
 * alert (sweeping soon / ticket risk), info (sky). Optional icon + action.
 */
function Banner({
  children,
  title,
  tone = 'info',
  icon,
  action,
  style,
  ...rest
}) {
  const tones = {
    protected: {
      bg: 'var(--green-50)',
      bd: '#BBE3CE',
      fg: 'var(--green-600)',
      tt: 'var(--green-600)'
    },
    alert: {
      bg: 'var(--red-50)',
      bd: 'var(--red-100)',
      fg: 'var(--red-600)',
      tt: 'var(--red-600)'
    },
    info: {
      bg: 'var(--sky-50)',
      bd: 'var(--sky-100)',
      fg: 'var(--ink-700)',
      tt: 'var(--sky-700)'
    }
  };
  const t = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "sd-banner",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '14px',
      padding: '14px 18px',
      background: t.bg,
      border: `1px solid ${t.bd}`,
      borderRadius: 'var(--radius-md)',
      ...style
    }
  }, rest), icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: t.tt,
      flex: 'none'
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-bold) 15px/1.3 var(--font-sans)',
      color: t.tt,
      marginBottom: children ? '2px' : 0
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--fw-medium) 14px/1.45 var(--font-sans)',
      color: t.fg
    }
  }, children)), action && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none'
    }
  }, action));
}
Object.assign(__ds_scope, { Banner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Banner.jsx", error: String((e && e.message) || e) }); }

// components/sweep/TicketStub.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  protected: {
    bandTitle: 'Sweep\u00A0Dreams',
    bandSub: 'NON\u2011VIOLATION\u00A0NOTICE',
    preamble: ['*** NO ACTION REQUIRED.', '*** MOVE THE CAR, GO BACK', '*** TO BED. SLEEP@SWEEPDREAMS.APP'],
    status: 'PROTECTED',
    statusColor: 'var(--green-600)',
    codeMain: 'Code: SWEPT\u00A0&\u00A0CLEAR',
    codeSub: 'STREET SWEEPING — COVERED',
    dueOld: '$60.00',
    dueNow: '$0.00',
    dueColor: 'var(--green-600)'
  },
  violation: {
    bandTitle: 'City of Chicago',
    bandSub: 'VIOLATION\u00A0NOTICE',
    preamble: ['*** VIOLATION SUPPORTED BY', '*** PHOTOGRAPHS. VIEW PARKING', '*** CITYOFCHICAGO.ORG/FINANCE'],
    status: 'UNPAID',
    statusColor: 'var(--red-600)',
    codeMain: 'Code: 0964040B',
    codeSub: 'STREET CLEANING',
    dueOld: null,
    dueNow: '$60.00',
    dueColor: 'var(--red-600)'
  }
};

/**
 * TicketStub — pixel-faithful parody of a Chicago street-cleaning ticket.
 * `variant="protected"` (default) is the flipped good-news version (NON-VIOLATION,
 * $0.00 due); `variant="violation"` is the dreaded real thing ($60 due) — tear
 * THAT one up with TicketTear. The brand party trick.
 */
function TicketStub({
  variant = 'protected',
  ward = 32,
  date = 'Tue 4/9/2024',
  time = '7:00 AM',
  location = '1833 W Evergreen Ave',
  issueNo = 'SD-9201810457',
  status,
  width = 340,
  style,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.protected;
  const cell = {
    borderRight: '1px solid var(--ticket-ink)',
    padding: '7px 10px',
    minWidth: 0
  };
  const lbl = {
    font: '400 9px/1.3 var(--font-mono)',
    letterSpacing: '0.04em',
    color: '#555',
    textTransform: 'uppercase'
  };
  const val = {
    font: '700 14px/1.25 var(--font-mono)',
    color: 'var(--ticket-ink)',
    marginTop: 2,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  };
  const rowBorder = {
    borderTop: '1px solid var(--ticket-ink)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: "sd-ticket",
    style: {
      position: 'relative',
      width,
      background: 'var(--ticket-paper)',
      boxShadow: '0 18px 44px rgba(14,34,56,0.20)',
      borderRadius: 2,
      fontFamily: 'var(--font-mono)',
      color: 'var(--ticket-ink)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--ticket-orange)',
      color: '#fff',
      textAlign: 'center',
      padding: '11px 12px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 11px/1 var(--font-sans)',
      letterSpacing: '0.06em'
    }
  }, v.bandTitle), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 19px/1.1 var(--font-sans)',
      letterSpacing: '0.01em',
      marginTop: 4
    }
  }, v.bandSub)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 34px 10px 16px',
      font: '700 11px/1.5 var(--font-mono)',
      color: 'var(--ticket-ink)'
    }
  }, v.preamble.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, l, /*#__PURE__*/React.createElement("br", null)))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '4px 34px 0 16px',
      border: '1px solid var(--ticket-ink)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr 0.9fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: cell
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Issue No"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 12
    }
  }, issueNo)), /*#__PURE__*/React.createElement("div", {
    style: cell
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Date"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 12
    }
  }, date)), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cell,
      borderRight: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Time"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 12
    }
  }, time))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...rowBorder,
      display: 'grid',
      gridTemplateColumns: '1.3fr 1.6fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: cell
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Status"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      color: v.statusColor
    }
  }, status || v.status)), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cell,
      borderRight: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Zone Assignment"), /*#__PURE__*/React.createElement("div", {
    style: val
  }, "Ward ", ward))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...rowBorder,
      padding: '7px 10px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Location"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 13
    }
  }, location)), /*#__PURE__*/React.createElement("div", {
    style: {
      ...rowBorder,
      padding: '8px 10px',
      background: '#F1EFE9'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 13px/1.3 var(--font-mono)',
      color: 'var(--ticket-ink)'
    }
  }, v.codeMain), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 14px/1.3 var(--font-mono)',
      marginTop: 2
    }
  }, v.codeSub))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10,
      padding: '14px 34px 18px 16px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 16px/1 var(--font-mono)'
    }
  }, "Due Now:"), v.dueOld && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 15px/1 var(--font-mono)',
      color: '#9A9A9A',
      textDecoration: 'line-through'
    }
  }, v.dueOld), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '800 22px/1 var(--font-mono)',
      color: v.dueColor
    }
  }, v.dueNow)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 86,
      right: 9,
      bottom: 14,
      width: 20,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      transform: 'rotate(90deg)',
      whiteSpace: 'nowrap',
      font: '17px/1 var(--font-receipt)',
      letterSpacing: '0.14em',
      color: 'var(--ticket-ink)'
    }
  }, "9201810457\xA00")));
}
Object.assign(__ds_scope, { TicketStub });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sweep/TicketStub.jsx", error: String((e && e.message) || e) }); }

// components/sweep/TicketTear.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const CLIP_TOP = 'polygon(0 0,100% 0,100% 46%,92% 49%,84% 45%,76% 50%,68% 46%,60% 50%,52% 45%,44% 50%,36% 46%,28% 50%,20% 45%,12% 49%,4% 46%,0 49%)';
const CLIP_BOTTOM = 'polygon(0 49%,4% 46%,12% 49%,20% 45%,28% 50%,36% 46%,44% 50%,52% 45%,60% 50%,68% 46%,76% 50%,84% 45%,92% 49%,100% 46%,100% 100%,0 100%)';

/**
 * TicketTear — a ticket that rips in half down a jagged line and flings the
 * two pieces away, revealing `children` (e.g. "You're covered"). Drive it with
 * the `torn` prop; flip it true to play. The signature Sweep Dreams loading /
 * success moment. Pass any TicketStub props through.
 */
function TicketTear({
  torn = false,
  children,
  width = 340,
  style,
  ...ticketProps
}) {
  const halfBase = {
    position: 'absolute',
    inset: 0,
    transition: 'transform 1s cubic-bezier(0.5,0.08,0.2,1), opacity 0.85s ease 0.2s',
    willChange: 'transform, opacity'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width,
      display: 'inline-block',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: torn ? 1 : 0,
      transform: torn ? 'scale(1)' : 'scale(0.9)',
      transition: 'opacity 0.5s ease 0.5s, transform 0.6s cubic-bezier(0.34,1.4,0.6,1) 0.5s',
      pointerEvents: torn ? 'auto' : 'none',
      textAlign: 'center'
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      visibility: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TicketStub, _extends({
    width: width
  }, ticketProps))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...halfBase,
      clipPath: CLIP_TOP,
      transform: torn ? 'translate(-46px,-30px) rotate(-9deg)' : 'none',
      opacity: torn ? 0 : 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TicketStub, _extends({
    width: width
  }, ticketProps))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...halfBase,
      clipPath: CLIP_BOTTOM,
      transform: torn ? 'translate(40px,76px) rotate(7deg)' : 'none',
      opacity: torn ? 0 : 1
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TicketStub, _extends({
    width: width
  }, ticketProps))));
}
Object.assign(__ds_scope, { TicketTear });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sweep/TicketTear.jsx", error: String((e && e.message) || e) }); }

// components/sweep/WardBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * WardBadge — civic identifier chip showing a Chicago ward number in mono,
 * fronted by the star glyph. Used in headers, schedule rows and confirmations.
 */
function WardBadge({
  ward,
  size = 'md',
  // sm | md | lg
  tone = 'light',
  // 'light' | 'night'
  style,
  ...rest
}) {
  const S = {
    sm: {
      h: 28,
      fs: 13,
      star: 13,
      px: 10
    },
    md: {
      h: 36,
      fs: 15,
      star: 16,
      px: 12
    },
    lg: {
      h: 46,
      fs: 19,
      star: 20,
      px: 16
    }
  }[size] || {
    h: 36,
    fs: 15,
    star: 16,
    px: 12
  };
  const night = tone === 'night';
  return /*#__PURE__*/React.createElement("span", _extends({
    className: "sd-wardbadge",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      height: S.h,
      padding: `0 ${S.px}px`,
      background: night ? 'rgba(255,255,255,0.08)' : 'var(--sky-50)',
      border: `1px solid ${night ? 'rgba(255,255,255,0.14)' : 'var(--sky-100)'}`,
      borderRadius: 'var(--radius-pill)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.StarMark, {
    size: S.star,
    color: night ? 'var(--sky-300)' : 'var(--sky-500)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: `var(--fw-bold) ${S.fs}px/1 var(--font-mono)`,
      letterSpacing: '0.02em',
      color: night ? 'var(--white)' : 'var(--ink-900)'
    }
  }, "Ward ", ward));
}
Object.assign(__ds_scope, { WardBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sweep/WardBadge.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/Map.jsx
try { (() => {
/* Sweep Dreams — stylized vector map. Abstract Chicago grid: river, parks,
   street lattice, a highlighted ward polygon, the sweep route, and a star pin.
   Not a real tile map — a clean brand illustration of "where sweeping happens". */

function WardMap({
  ward = 32,
  height = 420,
  active = true
}) {
  // Street grid lines
  const vLines = [],
    hLines = [];
  for (let x = 60; x < 600; x += 60) vLines.push(x);
  for (let y = 48; y < 420; y += 54) hLines.push(y);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: '100%',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-map)',
      border: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 600 420",
    width: "100%",
    height: height,
    style: {
      display: 'block',
      background: '#EEF4F8'
    }
  }, /*#__PURE__*/React.createElement("rect", {
    x: "40",
    y: "250",
    width: "120",
    height: "90",
    rx: "10",
    fill: "#DCEFE0"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "420",
    y: "60",
    width: "120",
    height: "80",
    rx: "10",
    fill: "#DCEFE0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M-20 110 L240 250 L300 420 L210 420 L150 250 L-20 150 Z",
    fill: "#CDEAF7"
  }), /*#__PURE__*/React.createElement("g", {
    stroke: "#DBE6EE",
    strokeWidth: "6",
    strokeLinecap: "round"
  }, vLines.map(x => /*#__PURE__*/React.createElement("line", {
    key: 'v' + x,
    x1: x,
    y1: "0",
    x2: x,
    y2: "420"
  })), hLines.map(y => /*#__PURE__*/React.createElement("line", {
    key: 'h' + y,
    x1: "0",
    y1: y,
    x2: "600",
    y2: y
  }))), /*#__PURE__*/React.createElement("g", {
    stroke: "#C7D4DF",
    strokeWidth: "11",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "156",
    x2: "600",
    y2: "156"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "360",
    y1: "0",
    x2: "360",
    y2: "420"
  })), /*#__PURE__*/React.createElement("path", {
    d: "M250 120 L470 150 L450 320 L300 360 L210 270 Z",
    fill: "rgba(65,182,230,0.16)",
    stroke: "var(--sky-500)",
    strokeWidth: "3.5",
    strokeLinejoin: "round",
    strokeDasharray: "1 0",
    style: {
      transition: 'opacity 600ms'
    }
  }), /*#__PURE__*/React.createElement("line", {
    x1: "280",
    y1: "210",
    x2: "430",
    y2: "232",
    stroke: "var(--red-500)",
    strokeWidth: "7",
    strokeLinecap: "round",
    strokeDasharray: "2 14",
    style: {
      opacity: active ? 1 : 0.4
    }
  }, active && /*#__PURE__*/React.createElement("animate", {
    attributeName: "stroke-dashoffset",
    from: "0",
    to: "-160",
    dur: "6s",
    repeatCount: "indefinite"
  })), /*#__PURE__*/React.createElement("g", {
    transform: "translate(330,205)"
  }, /*#__PURE__*/React.createElement("ellipse", {
    cx: "0",
    cy: "26",
    rx: "16",
    ry: "5",
    fill: "rgba(14,34,56,0.18)"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "0",
    cy: "0",
    r: "22",
    fill: "#fff",
    stroke: "var(--sky-500)",
    strokeWidth: "3"
  }), /*#__PURE__*/React.createElement("path", {
    transform: "translate(-11,-11) scale(0.22)",
    d: "M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z",
    fill: "var(--sky-500)"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 16,
      left: 16
    }
  }, /*#__PURE__*/React.createElement(WardBadge, {
    ward: ward,
    size: "md"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: 16,
      right: 16,
      display: 'flex',
      gap: 14,
      alignItems: 'center',
      background: 'rgba(255,255,255,0.92)',
      backdropFilter: 'blur(6px)',
      borderRadius: 999,
      padding: '8px 14px',
      boxShadow: 'var(--shadow-sm)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      font: '600 12px/1 var(--font-sans)',
      color: 'var(--ink-700)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 16,
      height: 4,
      borderRadius: 2,
      background: 'var(--red-500)'
    }
  }), " Sweep route"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 7,
      font: '600 12px/1 var(--font-sans)',
      color: 'var(--ink-700)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 12,
      height: 12,
      borderRadius: 3,
      background: 'rgba(65,182,230,0.3)',
      border: '1.5px solid var(--sky-500)'
    }
  }), " Your ward")));
}
window.WardMap = WardMap;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/Map.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/components.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Sweep Dreams UI kit — local primitives mirroring components/*.
   Assigned to window so screen scripts (separate Babel scope) can use them.
   These mirror the design-system components 1:1 for a standalone click-through. */

function StarMark({
  size = 28,
  color = 'var(--sky-400)',
  style
}) {
  const path = 'M50 2 L61 31 L91.6 26 L72 50 L91.6 74 L61 69 L50 98 L39 69 L8.4 74 L28 50 L8.4 26 L39 31 Z';
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 100 100",
    style: {
      display: 'block',
      flex: 'none',
      ...style
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: path,
    fill: color
  }));
}
function Logo({
  size = 22,
  tone = 'night',
  showText = true,
  showMark = true,
  style
}) {
  const textColor = tone === 'light' ? 'var(--white)' : 'var(--ink-900)';
  const starColor = tone === 'light' ? 'var(--sky-300)' : 'var(--sky-400)';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(size * 0.42),
      fontFamily: 'var(--font-sans)',
      lineHeight: 1,
      ...style
    }
  }, showMark && /*#__PURE__*/React.createElement(StarMark, {
    size: Math.round(size * 1.25),
    color: starColor
  }), showText && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: size,
      letterSpacing: '-0.02em',
      color: textColor,
      whiteSpace: 'nowrap'
    }
  }, "Sweep\xA0Dreams"));
}
function Button({
  children,
  variant = 'primary',
  size = 'md',
  pill = false,
  full = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  ...rest
}) {
  const sizes = {
    sm: {
      h: 38,
      px: 14,
      fs: 14
    },
    md: {
      h: 48,
      px: 20,
      fs: 15
    },
    lg: {
      h: 56,
      px: 26,
      fs: 17
    }
  };
  const variants = {
    primary: {
      bg: 'var(--ink-900)',
      fg: '#fff',
      bd: 'transparent',
      hov: 'var(--ink-800)'
    },
    accent: {
      bg: 'var(--sky-400)',
      fg: 'var(--ink-900)',
      bd: 'transparent',
      hov: 'var(--sky-500)'
    },
    danger: {
      bg: 'var(--red-500)',
      fg: '#fff',
      bd: 'transparent',
      hov: 'var(--red-600)'
    },
    secondary: {
      bg: '#fff',
      fg: 'var(--ink-900)',
      bd: 'var(--border-strong)',
      hov: 'var(--cloud-100)'
    },
    ghost: {
      bg: 'transparent',
      fg: 'var(--ink-700)',
      bd: 'transparent',
      hov: 'var(--cloud-200)'
    }
  };
  const s = sizes[size],
    v = variants[variant];
  const [h, setH] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: s.h,
      padding: `0 ${s.px}px`,
      width: full ? '100%' : 'auto',
      font: `600 ${s.fs}px/1 var(--font-sans)`,
      letterSpacing: '-0.01em',
      color: v.fg,
      background: disabled ? v.bg : h ? v.hov : v.bg,
      border: `1.5px solid ${v.bd}`,
      borderRadius: pill ? 999 : 'var(--radius-sm)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background 200ms, transform 120ms',
      transform: h && !disabled ? 'translateY(-1px)' : 'none',
      whiteSpace: 'nowrap',
      ...style
    },
    onClick: rest.onClick
  }, leftIcon, children, rightIcon);
}
function TextField({
  label,
  hint,
  error,
  type = 'text',
  placeholder,
  value,
  onChange,
  leadingIcon,
  trailingAddon,
  size = 'md',
  autoFocus,
  onKeyDown
}) {
  const h = {
    sm: 38,
    md: 48,
    lg: 56
  }[size];
  const [foc, setFoc] = React.useState(false);
  const borderColor = error ? 'var(--red-500)' : foc ? 'var(--sky-400)' : 'var(--border-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'block',
      font: '600 14px/1 var(--font-sans)',
      color: 'var(--ink-800)',
      marginBottom: 8
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      height: h,
      padding: '0 14px',
      background: '#fff',
      border: `1.5px solid ${borderColor}`,
      borderRadius: 'var(--radius-sm)',
      boxShadow: foc ? 'var(--ring)' : 'none',
      transition: 'border-color 200ms, box-shadow 200ms'
    }
  }, leadingIcon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: 'var(--ink-400)',
      flex: 'none'
    }
  }, leadingIcon), /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    autoFocus: autoFocus,
    onKeyDown: onKeyDown,
    onFocus: () => setFoc(true),
    onBlur: () => setFoc(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      font: '500 16px/1.4 var(--font-sans)',
      color: 'var(--ink-900)'
    }
  }), trailingAddon && /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none'
    }
  }, trailingAddon)), (hint || error) && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 2px 0',
      font: '500 13px/1.4 var(--font-sans)',
      color: error ? 'var(--red-500)' : 'var(--ink-500)'
    }
  }, error || hint));
}
function Card({
  children,
  tone = 'light',
  pad = 24,
  style,
  ...rest
}) {
  const tones = {
    light: {
      bg: '#fff',
      fg: 'var(--ink-800)',
      bd: 'var(--border-subtle)'
    },
    night: {
      bg: 'var(--ink-900)',
      fg: '#fff',
      bd: 'rgba(255,255,255,0.08)'
    },
    tint: {
      bg: 'var(--sky-50)',
      fg: 'var(--ink-800)',
      bd: 'var(--sky-100)'
    }
  };
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: t.bg,
      color: t.fg,
      border: `1px solid ${t.bd}`,
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      padding: pad,
      ...style
    }
  }, rest), children);
}
function Badge({
  children,
  tone = 'neutral',
  dot = false,
  style
}) {
  const tones = {
    protected: {
      bg: 'var(--green-50)',
      fg: 'var(--green-600)',
      dot: 'var(--green-500)'
    },
    alert: {
      bg: 'var(--red-50)',
      fg: 'var(--red-600)',
      dot: 'var(--red-500)'
    },
    sky: {
      bg: 'var(--sky-50)',
      fg: 'var(--sky-700)',
      dot: 'var(--sky-500)'
    },
    gold: {
      bg: '#FBF1D6',
      fg: '#8A6A12',
      dot: 'var(--gold-500)'
    },
    neutral: {
      bg: 'var(--cloud-200)',
      fg: 'var(--ink-600)',
      dot: 'var(--ink-400)'
    }
  };
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 26,
      padding: '0 12px',
      background: t.bg,
      color: t.fg,
      font: '600 13px/1 var(--font-sans)',
      borderRadius: 999,
      whiteSpace: 'nowrap',
      ...style
    }
  }, dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: '50%',
      background: t.dot,
      flex: 'none'
    }
  }), children);
}
function Switch({
  checked = false,
  onChange,
  label,
  disabled
}) {
  const w = 46,
    h = 28,
    knob = 22;
  const control = /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": checked,
    disabled: disabled,
    onClick: () => !disabled && onChange && onChange(!checked),
    style: {
      position: 'relative',
      width: w,
      height: h,
      flex: 'none',
      padding: 0,
      border: 'none',
      borderRadius: 999,
      background: checked ? 'var(--green-500)' : 'var(--ink-200)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      transition: 'background 200ms'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: (h - knob) / 2,
      left: checked ? w - knob - 3 : 3,
      width: knob,
      height: knob,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: 'var(--shadow-xs)',
      transition: 'left 200ms'
    }
  }));
  if (!label) return control;
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: 'pointer'
    }
  }, control, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 15px/1.3 var(--font-sans)',
      color: 'var(--ink-800)'
    }
  }, label));
}
function WardBadge({
  ward,
  size = 'md',
  tone = 'light',
  style
}) {
  const S = {
    sm: {
      h: 28,
      fs: 13,
      star: 13,
      px: 10
    },
    md: {
      h: 36,
      fs: 15,
      star: 16,
      px: 12
    },
    lg: {
      h: 46,
      fs: 19,
      star: 20,
      px: 16
    }
  }[size];
  const night = tone === 'night';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 8,
      height: S.h,
      padding: `0 ${S.px}px`,
      background: night ? 'rgba(255,255,255,0.08)' : 'var(--sky-50)',
      border: `1px solid ${night ? 'rgba(255,255,255,0.14)' : 'var(--sky-100)'}`,
      borderRadius: 999,
      ...style
    }
  }, /*#__PURE__*/React.createElement(StarMark, {
    size: S.star,
    color: night ? 'var(--sky-300)' : 'var(--sky-500)'
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: `700 ${S.fs}px/1 var(--font-mono)`,
      letterSpacing: '0.02em',
      color: night ? '#fff' : 'var(--ink-900)'
    }
  }, "Ward ", ward));
}
function Banner({
  children,
  title,
  tone = 'info',
  icon,
  action
}) {
  const tones = {
    protected: {
      bg: 'var(--green-50)',
      bd: '#BBE3CE',
      fg: 'var(--green-600)',
      tt: 'var(--green-600)'
    },
    alert: {
      bg: 'var(--red-50)',
      bd: 'var(--red-100)',
      fg: 'var(--red-600)',
      tt: 'var(--red-600)'
    },
    info: {
      bg: 'var(--sky-50)',
      bd: 'var(--sky-100)',
      fg: 'var(--ink-700)',
      tt: 'var(--sky-700)'
    }
  };
  const t = tones[tone];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 18px',
      background: t.bg,
      border: `1px solid ${t.bd}`,
      borderRadius: 'var(--radius-md)'
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      color: t.tt,
      flex: 'none'
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 15px/1.3 var(--font-sans)',
      color: t.tt,
      marginBottom: children ? 2 : 0
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 14px/1.45 var(--font-sans)',
      color: t.fg
    }
  }, children)), action && /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 'none'
    }
  }, action));
}
Object.assign(window, {
  StarMark,
  Logo,
  Button,
  TextField,
  Card,
  Badge,
  Switch,
  WardBadge,
  Banner
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/components.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/icons.jsx
try { (() => {
/* Sweep Dreams UI kit — icon set. Lucide (MIT, lucide.dev) paths, stroke 2,
   round caps — matching the brand's clean civic line style. */

function I({
  size = 20,
  sw = 2,
  color = 'currentColor',
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: sw,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      display: 'block',
      flex: 'none',
      ...style
    }
  }, children);
}
const Mail = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("rect", {
  x: "2",
  y: "4",
  width: "20",
  height: "16",
  rx: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
}));
const MapPin = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "10",
  r: "3"
}));
const Bell = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M10.268 21a2 2 0 0 0 3.464 0"
}), /*#__PURE__*/React.createElement("path", {
  d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
}));
const Check = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M20 6 9 17l-5-5"
}));
const CheckCircle = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "10"
}), /*#__PURE__*/React.createElement("path", {
  d: "m9 12 2 2 4-4"
}));
const ArrowRight = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M5 12h14"
}), /*#__PURE__*/React.createElement("path", {
  d: "m12 5 7 7-7 7"
}));
const Search = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("circle", {
  cx: "11",
  cy: "11",
  r: "8"
}), /*#__PURE__*/React.createElement("path", {
  d: "m21 21-4.3-4.3"
}));
const Moon = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"
}));
const Pencil = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
}), /*#__PURE__*/React.createElement("path", {
  d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"
}));
const X = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M18 6 6 18"
}), /*#__PURE__*/React.createElement("path", {
  d: "m6 6 12 12"
}));
const Calendar = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("rect", {
  x: "3",
  y: "4",
  width: "18",
  height: "18",
  rx: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M16 2v4"
}), /*#__PURE__*/React.createElement("path", {
  d: "M8 2v4"
}), /*#__PURE__*/React.createElement("path", {
  d: "M3 10h18"
}));
const Clock = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "10"
}), /*#__PURE__*/React.createElement("path", {
  d: "M12 6v6l4 2"
}));
const Car = p => /*#__PURE__*/React.createElement(I, p, /*#__PURE__*/React.createElement("path", {
  d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "7",
  cy: "17",
  r: "2"
}), /*#__PURE__*/React.createElement("path", {
  d: "M9 17h6"
}), /*#__PURE__*/React.createElement("circle", {
  cx: "17",
  cy: "17",
  r: "2"
}));
Object.assign(window, {
  Mail,
  MapPin,
  Bell,
  Check,
  CheckCircle,
  ArrowRight,
  Search,
  Moon,
  Pencil,
  X,
  Calendar,
  Clock,
  Car
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/icons.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/screens.jsx
try { (() => {
/* Sweep Dreams UI kit — screens. Read primitives + icons from window. */

const SWEEPS = [{
  day: 'Tue',
  date: 'Apr 14',
  win: '9 AM – 12 PM',
  side: 'Even side',
  soon: true
}, {
  day: 'Tue',
  date: 'May 12',
  win: '9 AM – 12 PM',
  side: 'Even side',
  soon: false
}, {
  day: 'Tue',
  date: 'Jun 9',
  win: '9 AM – 12 PM',
  side: 'Even side',
  soon: false
}];
function SiteHeader({
  go,
  current
}) {
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'rgba(244,248,251,0.82)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1140,
      margin: '0 auto',
      height: 68,
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go('landing'),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 22,
    tone: "night"
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 22
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go('landing'),
    style: {
      font: '600 15px/1 var(--font-sans)',
      color: current === 'landing' ? 'var(--ink-900)' : 'var(--ink-500)',
      cursor: 'pointer'
    }
  }, "How it works"), /*#__PURE__*/React.createElement("a", {
    onClick: () => go('edit'),
    style: {
      font: '600 15px/1 var(--font-sans)',
      color: 'var(--ink-500)',
      cursor: 'pointer'
    }
  }, "Edit alerts"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: () => go('search')
  }, "Find my ward"))));
}
function SiteFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: '1px solid var(--border-subtle)',
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1140,
      margin: '0 auto',
      padding: '28px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    size: 18,
    tone: "night"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '500 13px/1.5 var(--font-sans)',
      color: 'var(--ink-400)',
      margin: 0
    }
  }, "A free, unofficial neighbor project for Chicago. We only email about sweeping.")));
}
function Eyebrow({
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 12px/1 var(--font-mono)',
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--sky-700)'
    }
  }, children);
}

/* ---------------- 1. Landing ---------------- */
function Landing({
  go,
  state,
  set
}) {
  const [addr, setAddr] = React.useState(state.address || '');
  const submit = () => {
    set({
      address: addr || '2100 W Belmont Ave'
    });
    go('search');
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SiteHeader, {
    go: go,
    current: "landing"
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1140,
      margin: '0 auto',
      padding: '0 24px'
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.05fr 1fr',
      gap: 56,
      alignItems: 'center',
      padding: '64px 0 48px'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Chicago street sweeping \xB7 April\u2013November"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: '800 60px/1.02 var(--font-sans)',
      letterSpacing: '-0.035em',
      color: 'var(--ink-900)',
      margin: '18px 0 0'
    }
  }, "Sweep dreams,", /*#__PURE__*/React.createElement("br", null), "not ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--sky-500)'
    }
  }, "tickets.")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 18px/1.55 var(--font-sans)',
      color: 'var(--ink-600)',
      margin: '20px 0 0',
      maxWidth: 460
    }
  }, "Tell us your address. We'll email you the night before street sweeping comes down your block \u2014 and again the morning of. Move the car, go back to bed."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 28,
      maxWidth: 480
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement(TextField, {
    placeholder: "Enter your Chicago address",
    value: addr,
    onChange: e => setAddr(e.target.value),
    leadingIcon: /*#__PURE__*/React.createElement(MapPin, {
      size: 18
    }),
    size: "lg",
    onKeyDown: e => e.key === 'Enter' && submit()
  })), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: submit,
    rightIcon: /*#__PURE__*/React.createElement(ArrowRight, {
      size: 18
    })
  }, "Find my ward")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "protected",
    dot: true
  }, "Free forever"), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 14px/1 var(--font-sans)',
      color: 'var(--ink-400)'
    }
  }, "No account \xB7 No spam \xB7 Unsubscribe anytime"))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(WardMap, {
    ward: 32,
    height: 400
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 20,
      paddingBottom: 24
    }
  }, [{
    icon: /*#__PURE__*/React.createElement(Search, {
      size: 22
    }),
    t: 'Find your ward',
    d: 'We match your address to its ward and street-sweep calendar — no looking up signs.'
  }, {
    icon: /*#__PURE__*/React.createElement(Mail, {
      size: 22
    }),
    t: 'Add your email',
    d: 'One field, one click. Confirm once and you\u2019re on the list for the season.'
  }, {
    icon: /*#__PURE__*/React.createElement(Moon, {
      size: 22
    }),
    t: 'Sleep easy',
    d: 'A heads-up the night before and the morning of. The car\u2019s moved before signs go up.'
  }].map((s, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    pad: 24
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 'var(--radius-md)',
      background: 'var(--sky-50)',
      color: 'var(--sky-600)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, s.icon), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: '700 19px/1.2 var(--font-sans)',
      letterSpacing: '-0.01em',
      color: 'var(--ink-900)',
      margin: '16px 0 6px'
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 15px/1.5 var(--font-sans)',
      color: 'var(--ink-600)',
      margin: 0
    }
  }, s.d))))), /*#__PURE__*/React.createElement(SiteFooter, null));
}

/* ---------------- 2. Zone search result ---------------- */
function ZoneSearch({
  go,
  state,
  set
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SiteHeader, {
    go: go,
    current: "search"
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 1140,
      margin: '0 auto',
      padding: '40px 24px'
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go('landing'),
    style: {
      font: '600 14px/1 var(--font-sans)',
      color: 'var(--ink-500)',
      cursor: 'pointer'
    }
  }, "\u2190 Back"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr',
      gap: 32,
      marginTop: 20,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(WardMap, {
    ward: 32,
    height: 460
  }), /*#__PURE__*/React.createElement(Card, {
    pad: 28
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Match found"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      margin: '12px 0 4px'
    }
  }, /*#__PURE__*/React.createElement(WardBadge, {
    ward: 32,
    size: "lg"
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '500 15px/1.5 var(--font-sans)',
      color: 'var(--ink-600)',
      margin: '8px 0 0',
      display: 'flex',
      alignItems: 'center',
      gap: 7
    }
  }, /*#__PURE__*/React.createElement(MapPin, {
    size: 16,
    color: "var(--ink-400)"
  }), " ", state.address || '2100 W Belmont Ave'), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-subtle)',
      margin: '22px 0'
    }
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: '700 16px/1 var(--font-sans)',
      color: 'var(--ink-900)',
      margin: '0 0 14px'
    }
  }, "Upcoming sweeps"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, SWEEPS.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '12px 14px',
      background: s.soon ? 'var(--red-50)' : 'var(--cloud-100)',
      borderRadius: 'var(--radius-md)',
      border: `1px solid ${s.soon ? 'var(--red-100)' : 'var(--border-subtle)'}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      minWidth: 44
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 12px/1 var(--font-mono)',
      color: s.soon ? 'var(--red-500)' : 'var(--ink-400)',
      textTransform: 'uppercase'
    }
  }, s.day), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 18px/1.1 var(--font-sans)',
      color: 'var(--ink-900)'
    }
  }, s.date.split(' ')[1])), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '600 14px/1.2 var(--font-sans)',
      color: 'var(--ink-900)'
    }
  }, s.win), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 13px/1.2 var(--font-sans)',
      color: 'var(--ink-500)'
    }
  }, s.side)), s.soon && /*#__PURE__*/React.createElement(Badge, {
    tone: "alert"
  }, "Next up")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    full: true,
    onClick: () => go('email'),
    rightIcon: /*#__PURE__*/React.createElement(ArrowRight, {
      size: 18
    })
  }, "Get email alerts for Ward 32"))))), /*#__PURE__*/React.createElement(SiteFooter, null));
}
window.Landing = Landing;
window.ZoneSearch = ZoneSearch;
window.SWEEPS = SWEEPS;
window.Eyebrow = Eyebrow;
window.SiteHeader = SiteHeader;
window.SiteFooter = SiteFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/screens.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/screens2.jsx
try { (() => {
/* Sweep Dreams UI kit — screens part 2: email, confirm, confirmation, edit. */

function Centered({
  children,
  go
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SiteHeader, {
    go: go
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 560,
      margin: '0 auto',
      padding: '56px 24px 0'
    }
  }, children), /*#__PURE__*/React.createElement(SiteFooter, null));
}

/* ---------------- 3. Enter email ---------------- */
function EnterEmail({
  go,
  state,
  set
}) {
  const [email, setEmail] = React.useState(state.email || '');
  const [err, setErr] = React.useState('');
  const submit = () => {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setErr('Enter a valid email so we can reach you.');
      return;
    }
    set({
      email
    });
    go('confirm');
  };
  return /*#__PURE__*/React.createElement(Centered, {
    go: go
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go('search'),
    style: {
      font: '600 14px/1 var(--font-sans)',
      color: 'var(--ink-500)',
      cursor: 'pointer'
    }
  }, "\u2190 Back to schedule"), /*#__PURE__*/React.createElement(Card, {
    pad: 32,
    style: {
      marginTop: 18
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement(WardBadge, {
    ward: 32,
    size: "md"
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: "sky"
  }, "Tue \xB7 9\u201312 \xB7 even side")), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: '800 32px/1.08 var(--font-sans)',
      letterSpacing: '-0.03em',
      color: 'var(--ink-900)',
      margin: '0 0 8px'
    }
  }, "Where should we send your alerts?"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 16px/1.55 var(--font-sans)',
      color: 'var(--ink-600)',
      margin: '0 0 24px'
    }
  }, "You'll get an email the night before each sweep, and a nudge the morning of. That's it."), /*#__PURE__*/React.createElement(TextField, {
    label: "Email address",
    type: "email",
    placeholder: "you@email.com",
    value: email,
    onChange: e => {
      setEmail(e.target.value);
      setErr('');
    },
    error: err,
    leadingIcon: /*#__PURE__*/React.createElement(Mail, {
      size: 18
    }),
    size: "lg",
    autoFocus: true,
    onKeyDown: e => e.key === 'Enter' && submit()
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    full: true,
    onClick: submit
  }, "Start my sweep alerts")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '500 13px/1.5 var(--font-sans)',
      color: 'var(--ink-400)',
      margin: '16px 0 0',
      textAlign: 'center'
    }
  }, "Free, no account. We never share your email or send anything but sweeping reminders.")));
}

/* ---------------- 4. Confirm email (double opt-in) ---------------- */
function ConfirmEmail({
  go,
  state
}) {
  return /*#__PURE__*/React.createElement(Centered, {
    go: go
  }, /*#__PURE__*/React.createElement(Card, {
    pad: 36,
    style: {
      marginTop: 20,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      height: 72,
      borderRadius: '50%',
      background: 'var(--sky-50)',
      color: 'var(--sky-600)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 22px'
    }
  }, /*#__PURE__*/React.createElement(Mail, {
    size: 32
  })), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: '800 30px/1.1 var(--font-sans)',
      letterSpacing: '-0.03em',
      color: 'var(--ink-900)',
      margin: '0 0 10px'
    }
  }, "Check your inbox"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 16px/1.55 var(--font-sans)',
      color: 'var(--ink-600)',
      margin: '0 auto 4px',
      maxWidth: 380
    }
  }, "We sent a confirmation link to"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '700 16px/1.4 var(--font-mono)',
      color: 'var(--ink-900)',
      margin: '0 0 24px'
    }
  }, state.email || 'you@email.com'), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 15px/1.55 var(--font-sans)',
      color: 'var(--ink-500)',
      margin: '0 auto 28px',
      maxWidth: 400
    }
  }, "Tap the link to switch on alerts for Ward 32. It keeps the bots out and makes sure we've got the right address."), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    full: true,
    onClick: () => go('tearing')
  }, "I clicked the link"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 14px/1 var(--font-sans)',
      color: 'var(--ink-400)'
    }
  }, "Didn't get it?"), /*#__PURE__*/React.createElement("a", {
    style: {
      font: '600 14px/1 var(--font-sans)',
      color: 'var(--sky-700)',
      cursor: 'pointer'
    }
  }, "Resend email"))));
}

/* ---------------- 4b. Tear loader (the moment) ---------------- */
function TearLoader({
  go,
  state
}) {
  const [torn, setTorn] = React.useState(false);
  React.useEffect(() => {
    const t1 = setTimeout(() => setTorn(true), 1100);
    const t2 = setTimeout(() => go('done'), 3000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SiteHeader, {
    go: go
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 560,
      margin: '0 auto',
      padding: '40px 24px',
      minHeight: 560,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 26,
      marginBottom: 26,
      font: '600 15px/1 var(--font-mono)',
      letterSpacing: '0.04em',
      color: torn ? 'var(--green-600)' : 'var(--ink-500)',
      transition: 'color 300ms'
    }
  }, torn ? 'No ticket. Ever.' : 'Tearing up your ticket\u2026'), /*#__PURE__*/React.createElement(TicketTear, {
    torn: torn,
    variant: "violation",
    ward: state.ward || 32,
    location: state.address || '1833 W Evergreen Ave',
    width: 320
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StarMark, {
    size: 44,
    color: "var(--gold-400)",
    style: {
      margin: '0 auto 12px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 30px/1.05 var(--font-sans)',
      letterSpacing: '-0.03em',
      color: 'var(--ink-900)'
    }
  }, "You're covered.")))));
}

/* ---------------- 5. Confirmation / success ---------------- */
function Confirmation({
  go,
  state
}) {
  return /*#__PURE__*/React.createElement(Centered, {
    go: go
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "protected",
    dot: true
  }, "Confirmed"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: '800 36px/1.05 var(--font-sans)',
      letterSpacing: '-0.03em',
      color: 'var(--ink-900)',
      margin: '16px 0 8px'
    }
  }, "You're all set."), /*#__PURE__*/React.createElement("p", {
    style: {
      font: '400 17px/1.55 var(--font-sans)',
      color: 'var(--ink-600)',
      margin: '0 auto 28px',
      maxWidth: 420
    }
  }, "Ward ", state.ward || 32, " is covered. Here's the only street-cleaning notice you'll ever want \u2014 keep it.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(TicketStub, {
    variant: "protected",
    ward: state.ward || 32,
    location: state.address || '1833 W Evergreen Ave',
    width: 340
  })), /*#__PURE__*/React.createElement(Banner, {
    tone: "protected",
    title: "Next sweep: Tuesday, April 14",
    icon: /*#__PURE__*/React.createElement(CheckCircle, {
      size: 22
    })
  }, "We'll email ", state.email || 'you', " on Mon Apr 13 at 7 PM, and again Tue at 7 AM."), /*#__PURE__*/React.createElement(Card, {
    pad: 24,
    style: {
      marginTop: 16,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      borderRadius: 'var(--radius-md)',
      background: 'var(--sky-50)',
      color: 'var(--sky-600)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Bell, {
    size: 20
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 15px/1.2 var(--font-sans)',
      color: 'var(--ink-900)'
    }
  }, "3 alerts scheduled this season"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 13px/1.3 var(--font-sans)',
      color: 'var(--ink-500)'
    }
  }, "Apr \xB7 May \xB7 Jun \xB7 running through November"))), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => go('edit'),
    leftIcon: /*#__PURE__*/React.createElement(Pencil, {
      size: 16
    })
  }, "Manage"))));
}

/* ---------------- 6. Edit sweep alerts ---------------- */
function EditAlerts({
  go,
  state,
  set
}) {
  const [nightBefore, setNB] = React.useState(true);
  const [morningOf, setMO] = React.useState(true);
  const [secondHome, setSH] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SiteHeader, {
    go: go,
    current: "edit"
  }), /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: 720,
      margin: '0 auto',
      padding: '40px 24px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Your sweep alerts"), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: '800 32px/1.05 var(--font-sans)',
      letterSpacing: '-0.03em',
      color: 'var(--ink-900)',
      margin: '10px 0 0'
    }
  }, "Manage reminders")), /*#__PURE__*/React.createElement(Badge, {
    tone: "protected",
    dot: true
  }, "Active")), /*#__PURE__*/React.createElement(Card, {
    pad: 0,
    style: {
      marginTop: 24,
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 20,
      background: 'var(--ink-900)'
    }
  }, /*#__PURE__*/React.createElement(WardBadge, {
    ward: 32,
    size: "md",
    tone: "night"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '500 14px/1.3 var(--font-mono)',
      color: 'rgba(255,255,255,0.7)'
    }
  }, state.email || 'you@email.com')), [{
    t: 'Night before, 7 PM',
    d: 'The reminder that saves you — move the car before bed.',
    v: nightBefore,
    set: setNB
  }, {
    t: 'Morning of, 7 AM',
    d: 'A last nudge in case you forgot overnight.',
    v: morningOf,
    set: setMO
  }, {
    t: 'Also watch a second address',
    d: 'Partner\u2019s place, your folks\u2019, the in-laws in Ward 47.',
    v: secondHome,
    set: setSH
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      padding: '18px 20px',
      borderTop: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 15px/1.3 var(--font-sans)',
      color: 'var(--ink-900)'
    }
  }, r.t), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 13px/1.4 var(--font-sans)',
      color: 'var(--ink-500)'
    }
  }, r.d)), /*#__PURE__*/React.createElement(Switch, {
    checked: r.v,
    onChange: r.set
  })))), /*#__PURE__*/React.createElement("h3", {
    style: {
      font: '700 16px/1 var(--font-sans)',
      color: 'var(--ink-900)',
      margin: '28px 0 14px'
    }
  }, "Upcoming sweeps"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, SWEEPS.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '14px 16px',
      background: '#fff',
      borderRadius: 'var(--radius-md)',
      border: '1px solid var(--border-subtle)',
      boxShadow: 'var(--shadow-xs)'
    }
  }, /*#__PURE__*/React.createElement(Calendar, {
    size: 18,
    color: "var(--sky-600)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      font: '600 15px/1.2 var(--font-sans)',
      color: 'var(--ink-900)'
    }
  }, s.day, ", ", s.date, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--ink-400)',
      fontWeight: 500
    }
  }, "\xB7 ", s.win)), s.soon ? /*#__PURE__*/React.createElement(Badge, {
    tone: "alert",
    dot: true
  }, "In 3 days") : /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "Scheduled")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 28,
      padding: '18px 20px',
      background: 'var(--red-50)',
      border: '1px solid var(--red-100)',
      borderRadius: 'var(--radius-md)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 15px/1.3 var(--font-sans)',
      color: 'var(--red-600)'
    }
  }, "Stop all alerts"), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '500 13px/1.4 var(--font-sans)',
      color: 'var(--ink-500)'
    }
  }, "Unsubscribe from Ward 32. You can always come back.")), /*#__PURE__*/React.createElement(Button, {
    variant: "danger",
    size: "sm",
    onClick: () => go('landing')
  }, "Unsubscribe"))), /*#__PURE__*/React.createElement(SiteFooter, null));
}
Object.assign(window, {
  EnterEmail,
  ConfirmEmail,
  TearLoader,
  Confirmation,
  EditAlerts
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/screens2.jsx", error: String((e && e.message) || e) }); }

// ui_kits/web/ticket.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/* Sweep Dreams UI kit — ticket motif (local mirror of components/sweep/Ticket*).
   The parody violation notice + the tear animation. */

const TICKET_VARIANTS = {
  protected: {
    bandTitle: 'Sweep\u00A0Dreams',
    bandSub: 'NON\u2011VIOLATION\u00A0NOTICE',
    preamble: ['*** NO ACTION REQUIRED.', '*** MOVE THE CAR, GO BACK', '*** TO BED. SLEEP@SWEEPDREAMS.APP'],
    status: 'PROTECTED',
    statusColor: 'var(--green-600)',
    codeMain: 'Code: SWEPT\u00A0&\u00A0CLEAR',
    codeSub: 'STREET SWEEPING — COVERED',
    dueOld: '$60.00',
    dueNow: '$0.00',
    dueColor: 'var(--green-600)'
  },
  violation: {
    bandTitle: 'City of Chicago',
    bandSub: 'VIOLATION\u00A0NOTICE',
    preamble: ['*** VIOLATION SUPPORTED BY', '*** PHOTOGRAPHS. VIEW PARKING', '*** CITYOFCHICAGO.ORG/FINANCE'],
    status: 'UNPAID',
    statusColor: 'var(--red-600)',
    codeMain: 'Code: 0964040B',
    codeSub: 'STREET CLEANING',
    dueOld: null,
    dueNow: '$60.00',
    dueColor: 'var(--red-600)'
  }
};
function TicketStub({
  variant = 'protected',
  ward = 32,
  date = 'Tue 4/9/2024',
  time = '7:00 AM',
  location = '1833 W Evergreen Ave',
  issueNo = 'SD-9201810457',
  status,
  width = 340,
  style
}) {
  const v = TICKET_VARIANTS[variant] || TICKET_VARIANTS.protected;
  const cell = {
    borderRight: '1px solid var(--ticket-ink)',
    padding: '7px 10px',
    minWidth: 0
  };
  const lbl = {
    font: '400 9px/1.3 var(--font-mono)',
    letterSpacing: '0.04em',
    color: '#555',
    textTransform: 'uppercase'
  };
  const val = {
    font: '700 14px/1.25 var(--font-mono)',
    color: 'var(--ticket-ink)',
    marginTop: 2,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  };
  const rowBorder = {
    borderTop: '1px solid var(--ticket-ink)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width,
      background: 'var(--ticket-paper)',
      boxShadow: '0 18px 44px rgba(14,34,56,0.20)',
      borderRadius: 2,
      fontFamily: 'var(--font-mono)',
      color: 'var(--ticket-ink)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--ticket-orange)',
      color: '#fff',
      textAlign: 'center',
      padding: '11px 12px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 11px/1 var(--font-sans)',
      letterSpacing: '0.06em'
    }
  }, v.bandTitle), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '800 19px/1.1 var(--font-sans)',
      letterSpacing: '0.01em',
      marginTop: 4
    }
  }, v.bandSub)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '14px 34px 10px 16px',
      font: '700 11px/1.5 var(--font-mono)',
      color: 'var(--ticket-ink)'
    }
  }, v.preamble.map((l, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, l, /*#__PURE__*/React.createElement("br", null)))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '4px 34px 0 16px',
      border: '1px solid var(--ticket-ink)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr 0.9fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: cell
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Issue No"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 12
    }
  }, issueNo)), /*#__PURE__*/React.createElement("div", {
    style: cell
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Date"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 12
    }
  }, date)), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cell,
      borderRight: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Time"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 12
    }
  }, time))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...rowBorder,
      display: 'grid',
      gridTemplateColumns: '1.3fr 1.6fr'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: cell
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Status"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      color: v.statusColor
    }
  }, status || v.status)), /*#__PURE__*/React.createElement("div", {
    style: {
      ...cell,
      borderRight: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Zone Assignment"), /*#__PURE__*/React.createElement("div", {
    style: val
  }, "Ward ", ward))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...rowBorder,
      padding: '7px 10px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: lbl
  }, "Location"), /*#__PURE__*/React.createElement("div", {
    style: {
      ...val,
      fontSize: 13
    }
  }, location)), /*#__PURE__*/React.createElement("div", {
    style: {
      ...rowBorder,
      padding: '8px 10px',
      background: '#F1EFE9'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 13px/1.3 var(--font-mono)'
    }
  }, v.codeMain), /*#__PURE__*/React.createElement("div", {
    style: {
      font: '700 14px/1.3 var(--font-mono)',
      marginTop: 2
    }
  }, v.codeSub))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 10,
      padding: '14px 34px 18px 16px'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: '700 16px/1 var(--font-mono)'
    }
  }, "Due Now:"), v.dueOld && /*#__PURE__*/React.createElement("span", {
    style: {
      font: '400 15px/1 var(--font-mono)',
      color: '#9A9A9A',
      textDecoration: 'line-through'
    }
  }, v.dueOld), /*#__PURE__*/React.createElement("span", {
    style: {
      font: '800 22px/1 var(--font-mono)',
      color: v.dueColor
    }
  }, v.dueNow)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 86,
      right: 9,
      bottom: 14,
      width: 20,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      transform: 'rotate(90deg)',
      whiteSpace: 'nowrap',
      font: '17px/1 var(--font-receipt)',
      letterSpacing: '0.14em'
    }
  }, "9201810457\xA00")));
}
const CLIP_TOP = 'polygon(0 0,100% 0,100% 46%,92% 49%,84% 45%,76% 50%,68% 46%,60% 50%,52% 45%,44% 50%,36% 46%,28% 50%,20% 45%,12% 49%,4% 46%,0 49%)';
const CLIP_BOTTOM = 'polygon(0 49%,4% 46%,12% 49%,20% 45%,28% 50%,36% 46%,44% 50%,52% 45%,60% 50%,68% 46%,76% 50%,84% 45%,92% 49%,100% 46%,100% 100%,0 100%)';
function TicketTear({
  torn = false,
  children,
  width = 340,
  style,
  ...tp
}) {
  const halfBase = {
    position: 'absolute',
    inset: 0,
    transition: 'transform 1s cubic-bezier(0.5,0.08,0.2,1), opacity 0.85s ease 0.2s',
    willChange: 'transform, opacity'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width,
      display: 'inline-block',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      opacity: torn ? 1 : 0,
      transform: torn ? 'scale(1)' : 'scale(0.9)',
      transition: 'opacity 0.5s ease 0.5s, transform 0.6s cubic-bezier(0.34,1.4,0.6,1) 0.5s',
      pointerEvents: torn ? 'auto' : 'none',
      textAlign: 'center'
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      visibility: 'hidden'
    }
  }, /*#__PURE__*/React.createElement(TicketStub, _extends({
    width: width
  }, tp))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...halfBase,
      clipPath: CLIP_TOP,
      transform: torn ? 'translate(-46px,-30px) rotate(-9deg)' : 'none',
      opacity: torn ? 0 : 1
    }
  }, /*#__PURE__*/React.createElement(TicketStub, _extends({
    width: width
  }, tp))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...halfBase,
      clipPath: CLIP_BOTTOM,
      transform: torn ? 'translate(40px,76px) rotate(7deg)' : 'none',
      opacity: torn ? 0 : 1
    }
  }, /*#__PURE__*/React.createElement(TicketStub, _extends({
    width: width
  }, tp))));
}
Object.assign(window, {
  TicketStub,
  TicketTear
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/web/ticket.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.StarMark = __ds_scope.StarMark;

__ds_ns.StarMarkOutline = __ds_scope.StarMarkOutline;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.Banner = __ds_scope.Banner;

__ds_ns.TicketStub = __ds_scope.TicketStub;

__ds_ns.TicketTear = __ds_scope.TicketTear;

__ds_ns.WardBadge = __ds_scope.WardBadge;

})();
