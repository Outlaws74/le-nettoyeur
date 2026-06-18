/* @ds-bundle: {"format":3,"namespace":"LeNettoyeurDesignSystem_8fc767","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"MonoLabel","sourcePath":"components/core/MonoLabel.jsx"},{"name":"SectionHeading","sourcePath":"components/core/SectionHeading.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"FaqItem","sourcePath":"components/marketing/FaqItem.jsx"},{"name":"PriceCard","sourcePath":"components/marketing/PriceCard.jsx"},{"name":"ServiceCard","sourcePath":"components/marketing/ServiceCard.jsx"},{"name":"StatBlock","sourcePath":"components/marketing/StatBlock.jsx"},{"name":"Testimonial","sourcePath":"components/marketing/Testimonial.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"8e6a2ae881a5","components/core/Button.jsx":"37b42459f204","components/core/Card.jsx":"72e72c3bb043","components/core/MonoLabel.jsx":"6a6372c64b15","components/core/SectionHeading.jsx":"88a11b720929","components/forms/Input.jsx":"ea956b1e7e86","components/forms/Select.jsx":"fc2893327ecc","components/forms/Textarea.jsx":"f6248c002ec0","components/marketing/FaqItem.jsx":"df7420f9e1df","components/marketing/PriceCard.jsx":"eb1f0e706bf4","components/marketing/ServiceCard.jsx":"96bf012d8271","components/marketing/StatBlock.jsx":"f0a3c02d841e","components/marketing/Testimonial.jsx":"adad2cc60dd7","ui_kits/website/site-base.jsx":"a1f41b70609b","ui_kits/website/site-bottom.jsx":"30d8d6faeef4","ui_kits/website/site-mid.jsx":"693aadd7ea4e","ui_kits/website/site-top.jsx":"9a74a57f4cee"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LeNettoyeurDesignSystem_8fc767 = window.LeNettoyeurDesignSystem_8fc767 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge â€” small status / highlight pill. Yellow "BEST-SELLER", outline, dot.
 */
function Badge({
  variant = 'solid',
  size = 'md',
  dot = false,
  className = '',
  style = {},
  children,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '3px 9px',
      fontSize: '0.625rem'
    },
    md: {
      padding: '5px 12px',
      fontSize: '0.6875rem'
    }
  };
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: sizes[size].padding,
    fontFamily: 'var(--font-mono)',
    fontSize: sizes[size].fontSize,
    fontWeight: 'var(--fw-bold)',
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-label)',
    borderRadius: 'var(--radius-pill)',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    border: '1px solid transparent'
  };
  const variants = {
    solid: {
      background: 'var(--accent)',
      color: 'var(--on-accent)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'var(--border-strong)'
    },
    soft: {
      background: 'rgba(245,197,24,0.12)',
      color: 'var(--accent)'
    },
    dark: {
      background: 'var(--ln-black)',
      color: 'var(--text-body)',
      borderColor: 'var(--border-subtle)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ln-badge ln-badge--${variant} ${className}`,
    style: {
      ...base,
      ...variants[variant],
      ...style
    }
  }, rest), dot ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: '6px',
      height: '6px',
      borderRadius: '50%',
      background: variant === 'solid' ? 'var(--on-accent)' : 'var(--accent)'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button â€” Le Nettoyeur primary action.
 * Variants: primary (signature yellow), secondary (outline), ghost, light.
 */
function Button({
  variant = 'primary',
  size = 'md',
  full = false,
  icon = null,
  iconRight = null,
  as = 'button',
  className = '',
  style = {},
  children,
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '9px 16px',
      fontSize: '0.8125rem',
      gap: '7px'
    },
    md: {
      padding: '14px 24px',
      fontSize: '0.9375rem',
      gap: '9px'
    },
    lg: {
      padding: '18px 32px',
      fontSize: '1.0625rem',
      gap: '11px'
    }
  };
  const base = {
    display: full ? 'flex' : 'inline-flex',
    width: full ? '100%' : 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    gap: sizes[size].gap,
    padding: sizes[size].padding,
    fontFamily: 'var(--font-sans)',
    fontSize: sizes[size].fontSize,
    fontWeight: 'var(--fw-bold)',
    lineHeight: 1,
    letterSpacing: '0.01em',
    border: '1px solid transparent',
    borderRadius: 'var(--radius-pill)',
    cursor: 'pointer',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'transform var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
    WebkitTapHighlightColor: 'transparent'
  };
  const variants = {
    primary: {
      background: 'var(--accent)',
      color: 'var(--on-accent)',
      boxShadow: 'var(--glow-yellow-sm)'
    },
    secondary: {
      background: 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'var(--border-strong)'
    },
    ghost: {
      background: 'rgba(255,255,255,0.04)',
      color: 'var(--text-strong)',
      borderColor: 'transparent'
    },
    light: {
      background: 'var(--ln-white)',
      color: 'var(--ln-black)'
    }
  };
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: `ln-btn ln-btn--${variant} ${className}`,
    style: {
      ...base,
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      e.currentTarget.style.transform = 'translateY(1px) scale(0.99)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = '';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = '';
    }
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, icon) : null, children, iconRight ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex'
    }
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card â€” dark surface container. Optional signature cut corner and yellow edge.
 */
function Card({
  clip = false,
  hover = false,
  accentEdge = false,
  pad = 'lg',
  tone = 'raised',
  className = '',
  style = {},
  children,
  ...rest
}) {
  const pads = {
    none: '0',
    sm: '16px',
    md: '24px',
    lg: '32px',
    xl: '40px'
  };
  const tones = {
    raised: {
      background: 'var(--surface-raised)'
    },
    sunken: {
      background: 'var(--surface-sunken)'
    },
    card: {
      background: 'var(--surface-card)'
    },
    accent: {
      background: 'var(--accent)',
      color: 'var(--on-accent)'
    },
    light: {
      background: 'var(--surface-light)',
      color: 'var(--text-on-light)'
    }
  };
  const isAccent = tone === 'accent';
  const isLight = tone === 'light';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ln-card ${className}`,
    style: {
      position: 'relative',
      padding: pads[pad],
      borderRadius: clip ? '0' : 'var(--radius-lg)',
      border: `1px solid ${isAccent ? 'transparent' : isLight ? 'var(--border-on-light)' : 'var(--border-subtle)'}`,
      boxShadow: isAccent || isLight ? 'var(--shadow-md)' : 'var(--shadow-card), var(--edge-top)',
      clipPath: clip ? 'var(--clip-tr)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
      ...tones[tone],
      ...style
    },
    onMouseEnter: hover ? e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      if (!isAccent && !isLight) e.currentTarget.style.borderColor = 'var(--border-default)';
    } : undefined,
    onMouseLeave: hover ? e => {
      e.currentTarget.style.transform = '';
      if (!isAccent && !isLight) e.currentTarget.style.borderColor = 'var(--border-subtle)';
    } : undefined
  }, rest), accentEdge ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: 0,
      top: clip ? '18px' : '20px',
      bottom: '20px',
      width: '3px',
      background: 'var(--accent)',
      borderRadius: '2px'
    }
  }) : null, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/MonoLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * MonoLabel â€” the signature technical label: [01], [SERVICE], [KEY USP LIST].
 * Bracketed monospace, uppercase, wide tracking.
 */
function MonoLabel({
  bracket = true,
  accent = false,
  className = '',
  style = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `ln-monolabel ${className}`,
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-label)',
      fontWeight: 'var(--fw-regular)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-label)',
      color: accent ? 'var(--accent)' : 'var(--text-muted)',
      whiteSpace: 'nowrap',
      ...style
    }
  }, rest), bracket ? '[ ' : null, children, bracket ? ' ]' : null);
}
Object.assign(__ds_scope, { MonoLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/MonoLabel.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionHeading â€” mono eyebrow + large display title + optional lead text.
 */
function SectionHeading({
  eyebrow = null,
  title,
  lead = null,
  align = 'left',
  invert = false,
  className = '',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("header", _extends({
    className: `ln-section-heading ${className}`,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '18px',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      maxWidth: align === 'center' ? '760px' : 'none',
      margin: align === 'center' ? '0 auto' : '0',
      ...style
    }
  }, rest), eyebrow ? /*#__PURE__*/React.createElement(__ds_scope.MonoLabel, {
    accent: true
  }, eyebrow) : null, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-extra)',
      fontSize: 'var(--fs-display-lg)',
      lineHeight: 'var(--lh-tight)',
      letterSpacing: 'var(--tracking-tight)',
      color: invert ? 'var(--text-on-light)' : 'var(--text-strong)'
    }
  }, title), lead ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-lead)',
      lineHeight: 'var(--lh-relaxed)',
      color: invert ? 'rgba(10,10,10,0.65)' : 'var(--text-body)',
      maxWidth: '620px'
    }
  }, lead) : null);
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const fieldBase = {
  width: '100%',
  padding: '14px 16px',
  fontFamily: 'var(--font-sans)',
  fontSize: 'var(--fs-body)',
  color: 'var(--text-strong)',
  background: 'var(--surface-base)',
  border: '1px solid var(--border-default)',
  borderRadius: 'var(--radius-sm)',
  outline: 'none',
  transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
  boxSizing: 'border-box'
};
function Label({
  label,
  htmlFor
}) {
  if (!label) return null;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      color: 'var(--text-muted)'
    }
  }, label);
}
function focusRing(e) {
  e.target.style.borderColor = 'var(--accent)';
  e.target.style.boxShadow = 'var(--ring-accent)';
}
function blurRing(e) {
  e.target.style.borderColor = 'var(--border-default)';
  e.target.style.boxShadow = 'none';
}

/**
 * Input â€” labelled text field.
 */
function Input({
  label,
  id,
  className = '',
  style = {},
  wrapStyle = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      ...wrapStyle
    }
  }, /*#__PURE__*/React.createElement(Label, {
    label: label,
    htmlFor: id
  }), /*#__PURE__*/React.createElement("input", _extends({
    id: id,
    className: `ln-input ${className}`,
    style: {
      ...fieldBase,
      ...style
    },
    onFocus: focusRing,
    onBlur: blurRing
  }, rest)));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Select â€” labelled dropdown matching the dark field style.
 */
function Select({
  label,
  id,
  options = [],
  placeholder = null,
  className = '',
  style = {},
  wrapStyle = {},
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      ...wrapStyle
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      color: 'var(--text-muted)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: id,
    className: `ln-select ${className}`,
    style: {
      width: '100%',
      padding: '14px 44px 14px 16px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body)',
      color: 'var(--text-strong)',
      background: 'var(--surface-base)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-sm)',
      outline: 'none',
      appearance: 'none',
      cursor: 'pointer',
      boxSizing: 'border-box',
      transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
      ...style
    },
    onFocus: e => {
      e.target.style.borderColor = 'var(--accent)';
      e.target.style.boxShadow = 'var(--ring-accent)';
    },
    onBlur: e => {
      e.target.style.borderColor = 'var(--border-default)';
      e.target.style.boxShadow = 'none';
    }
  }, rest), placeholder ? /*#__PURE__*/React.createElement("option", {
    value: "",
    disabled: true
  }, placeholder) : null, options.map((o, i) => {
    const val = typeof o === 'string' ? o : o.value;
    const lbl = typeof o === 'string' ? o : o.label;
    return /*#__PURE__*/React.createElement("option", {
      key: i,
      value: val
    }, lbl);
  }), children), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      right: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      color: 'var(--accent)',
      fontSize: '0.7rem'
    }
  }, "\u25BE")));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Textarea â€” labelled multi-line field.
 */
function Textarea({
  label,
  id,
  rows = 4,
  className = '',
  style = {},
  wrapStyle = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      ...wrapStyle
    }
  }, label ? /*#__PURE__*/React.createElement("label", {
    htmlFor: id,
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      color: 'var(--text-muted)'
    }
  }, label) : null, /*#__PURE__*/React.createElement("textarea", _extends({
    id: id,
    rows: rows,
    className: `ln-textarea ${className}`,
    style: {
      width: '100%',
      padding: '14px 16px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body)',
      color: 'var(--text-strong)',
      background: 'var(--surface-base)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-sm)',
      outline: 'none',
      resize: 'vertical',
      boxSizing: 'border-box',
      lineHeight: 'var(--lh-normal)',
      transition: 'border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)',
      ...style
    },
    onFocus: e => {
      e.target.style.borderColor = 'var(--accent)';
      e.target.style.boxShadow = 'var(--ring-accent)';
    },
    onBlur: e => {
      e.target.style.borderColor = 'var(--border-default)';
      e.target.style.boxShadow = 'none';
    }
  }, rest)));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/marketing/FaqItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FaqItem â€” accordion row. Controlled via `open` + `onToggle`, or uncontrolled.
 */
function FaqItem({
  question,
  children,
  defaultOpen = false,
  open: openProp,
  onToggle,
  className = '',
  style = {},
  ...rest
}) {
  const [openState, setOpenState] = React.useState(defaultOpen);
  const open = openProp !== undefined ? openProp : openState;
  const toggle = () => {
    onToggle ? onToggle(!open) : setOpenState(!open);
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ln-faq-item ${className}`,
    style: {
      borderBottom: '1px solid var(--border-subtle)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("button", {
    onClick: toggle,
    "aria-expanded": open,
    style: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '20px',
      padding: '24px 0',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      textAlign: 'left',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-semibold)',
      fontSize: 'var(--fs-h3)',
      letterSpacing: 'var(--tracking-tight)',
      color: open ? 'var(--text-strong)' : 'var(--text-body)',
      transition: 'color var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("span", null, question), /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid var(--border-default)',
      color: open ? 'var(--on-accent)' : 'var(--accent)',
      background: open ? 'var(--accent)' : 'transparent',
      borderColor: open ? 'var(--accent)' : 'var(--border-default)',
      transform: open ? 'rotate(45deg)' : 'none',
      transition: 'all var(--dur-base) var(--ease-out)',
      fontSize: '1.25rem',
      lineHeight: 1
    }
  }, "+")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateRows: open ? '1fr' : '0fr',
      transition: 'grid-template-rows var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      paddingBottom: '24px',
      maxWidth: '640px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-relaxed)',
      color: 'var(--text-body)'
    }
  }, children))));
}
Object.assign(__ds_scope, { FaqItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/FaqItem.jsx", error: String((e && e.message) || e) }); }

// components/marketing/PriceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * PriceCard â€” a pricing formula. Title, optional badge, feature list, duration,
 * and a price block: either a single price or a grid of variants (vehicle types).
 */
function PriceCard({
  name,
  subtitle = null,
  featured = false,
  badge = null,
  features = [],
  duration = null,
  price = null,
  // single price string, e.g. "49â‚¬"
  priceFrom = false,
  // prefix "dÃ¨s"
  prices = null,
  // array of { label, value } for the variant grid
  cta = null,
  // optional CTA node
  className = '',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ln-price-card ${className}`,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      padding: '32px',
      background: featured ? 'var(--surface-card)' : 'var(--surface-raised)',
      border: `1px solid ${featured ? 'var(--accent)' : 'var(--border-subtle)'}`,
      borderRadius: 'var(--radius-lg)',
      boxShadow: featured ? 'var(--glow-yellow-sm), var(--edge-top)' : 'var(--edge-top)',
      ...style
    }
  }, rest), featured || badge ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-12px',
      left: '32px'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    variant: "solid"
  }, badge || 'Best-seller')) : null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 'var(--fs-h3)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-strong)'
    }
  }, name), subtitle ? /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-sm)',
      color: 'var(--text-muted)'
    }
  }, subtitle) : null), features.length ? /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      flex: 1
    }
  }, features.map((f, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: '10px',
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-sm)',
      lineHeight: 1.4,
      color: 'var(--text-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)',
      flexShrink: 0,
      marginTop: '1px'
    }
  }, "\u2713"), f))) : null, duration ? /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      color: 'var(--text-faint)'
    }
  }, "\u23F1 ", duration) : null, prices ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '1px',
      background: 'var(--border-subtle)',
      borderRadius: 'var(--radius-sm)',
      overflow: 'hidden'
    }
  }, prices.map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2px',
      padding: '12px 14px',
      background: 'var(--surface-base)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: '0.625rem',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--text-faint)'
    }
  }, p.label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-bold)',
      fontSize: '1.375rem',
      color: 'var(--text-strong)'
    }
  }, p.value)))) : null, price ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: '8px'
    }
  }, priceFrom ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-xs)',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--text-muted)'
    }
  }, "d\xE8s") : null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-extra)',
      fontSize: '2.5rem',
      lineHeight: 1,
      color: featured ? 'var(--accent)' : 'var(--text-strong)'
    }
  }, price)) : null, cta);
}
Object.assign(__ds_scope, { PriceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/PriceCard.jsx", error: String((e && e.message) || e) }); }

// components/marketing/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ServiceCard â€” one of the 3 pillars: icon, title, description, CTA link.
 */
function ServiceCard({
  index = null,
  icon = null,
  title,
  description,
  cta = 'Voir les formules',
  onClick,
  href = '#',
  className = '',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("a", _extends({
    href: href,
    onClick: onClick,
    className: `ln-service-card ${className}`,
    style: {
      position: 'relative',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      padding: '32px',
      minHeight: '300px',
      textDecoration: 'none',
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-subtle)',
      boxShadow: 'var(--edge-top)',
      clipPath: 'var(--clip-tr)',
      transition: 'transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)',
      ...style
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-5px)';
      e.currentTarget.style.borderColor = 'var(--border-default)';
      const a = e.currentTarget.querySelector('.ln-service-cta');
      if (a) a.style.color = 'var(--accent)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = '';
      e.currentTarget.style.borderColor = 'var(--border-subtle)';
      const a = e.currentTarget.querySelector('.ln-service-cta');
      if (a) a.style.color = 'var(--text-strong)';
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '52px',
      height: '52px',
      color: 'var(--accent)',
      background: 'rgba(245,197,24,0.10)',
      borderRadius: 'var(--radius-md)'
    }
  }, icon), index ? /*#__PURE__*/React.createElement(__ds_scope.MonoLabel, null, index) : null), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 'var(--fs-h3)',
      letterSpacing: 'var(--tracking-tight)',
      color: 'var(--text-strong)'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      flex: 1,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-sm)',
      lineHeight: 'var(--lh-relaxed)',
      color: 'var(--text-body)'
    }
  }, description), /*#__PURE__*/React.createElement("span", {
    className: "ln-service-cta",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 'var(--fs-sm)',
      color: 'var(--text-strong)',
      transition: 'color var(--dur-base) var(--ease-out)'
    }
  }, cta, " ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2192")));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/marketing/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StatBlock â€” big number + supporting label. Used in the social-proof strip.
 */
function StatBlock({
  value,
  label,
  accent = false,
  align = 'left',
  className = '',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `ln-stat ${className}`,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-extra)',
      fontSize: 'clamp(2.5rem, 4.5vw, 3.75rem)',
      lineHeight: 0.95,
      letterSpacing: 'var(--tracking-tight)',
      color: accent ? 'var(--accent)' : 'var(--text-strong)'
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      color: 'var(--text-muted)',
      maxWidth: '200px',
      lineHeight: 1.4
    }
  }, label));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/marketing/Testimonial.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Testimonial â€” quote card with star rating and client meta.
 */
function Testimonial({
  quote,
  name,
  meta = null,
  // e.g. "Annecy Â· Premium SUV"
  rating = 5,
  className = '',
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("figure", _extends({
    className: `ln-testimonial ${className}`,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '18px',
      margin: 0,
      padding: '28px',
      background: 'var(--surface-raised)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--edge-top)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: '3px',
      color: 'var(--star)'
    },
    "aria-label": `${rating} sur 5`
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      fontSize: '0.95rem',
      opacity: i < rating ? 1 : 0.25
    }
  }, "\u2605"))), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-sans)',
      fontSize: 'var(--fs-body)',
      lineHeight: 'var(--lh-relaxed)',
      color: 'var(--text-strong)'
    }
  }, "\u201C", quote, "\u201D"), /*#__PURE__*/React.createElement("figcaption", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '3px',
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 'var(--fw-bold)',
      fontSize: 'var(--fs-sm)',
      color: 'var(--text-strong)'
    }
  }, name), meta ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--fs-xs)',
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-wide)',
      color: 'var(--text-muted)'
    }
  }, meta) : null));
}
Object.assign(__ds_scope, { Testimonial });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/Testimonial.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/site-base.jsx
try { (() => {
// Shared helpers for the Le Nettoyeur website UI kit.
const NS = window.LeNettoyeurDesignSystem_8fc767;

// Lucide icon renderer
function Icon({
  name,
  size = 24,
  stroke = 1.75,
  color = 'currentColor',
  style = {}
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (ref.current && window.lucide && window.lucide[name]) {
      ref.current.innerHTML = '';
      const n = window.lucide.createElement(window.lucide[name]);
      n.setAttribute('width', size);
      n.setAttribute('height', size);
      n.setAttribute('stroke-width', stroke);
      n.setAttribute('stroke', color);
      ref.current.appendChild(n);
    }
  }, [name, size]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    style: {
      display: 'inline-flex',
      ...style
    }
  });
}

// Section wrapper with consistent rhythm
function Section({
  id,
  tone = 'dark',
  children,
  style = {},
  innerStyle = {}
}) {
  const bg = tone === 'light' ? 'var(--surface-light)' : tone === 'raised' ? 'var(--surface-sunken)' : 'var(--ln-black)';
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      background: bg,
      padding: 'var(--section-pad-y) var(--section-pad-x)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      ...innerStyle
    }
  }, children));
}

// Photo placeholder â€” honest, on-brand (no fake imagery)
function Photo({
  label = 'Visuel',
  ratio = '16 / 10',
  icon = 'Camera',
  style = {},
  accent = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      aspectRatio: ratio,
      width: '100%',
      background: 'radial-gradient(120% 120% at 70% 0%, #232323 0%, #121212 55%, #0c0c0c 100%)',
      border: '1px solid var(--border-subtle)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: '52px',
      height: '52px',
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: accent ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
      color: accent ? 'var(--on-accent)' : 'var(--text-muted)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: icon,
    size: 22
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: '0.66rem',
      textTransform: 'uppercase',
      letterSpacing: '0.16em',
      color: 'var(--text-faint)'
    }
  }, "[ ", label, " ]"), accent ? /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 0,
      right: 0,
      width: '40px',
      height: '40px',
      background: 'var(--accent)',
      clipPath: 'polygon(100% 0, 0 0, 100% 100%)'
    }
  }) : null);
}

// Reveal-on-scroll: base state is VISIBLE; JS arms the hidden state then reveals,
// so content can never get stuck invisible if the observer doesn't fire.
function Reveal({
  children,
  delay = 0,
  style = {}
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('ln-reveal');
    const reveal = () => el.classList.add('is-visible');
    if (el.getBoundingClientRect().top < window.innerHeight + 40) {
      requestAnimationFrame(reveal);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        reveal();
        io.disconnect();
      }
    }, {
      threshold: 0.1
    });
    io.observe(el);
    const t = setTimeout(reveal, 1400);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      transitionDelay: `${delay}ms`,
      ...style
    }
  }, children);
}
Object.assign(window, {
  LN_NS: NS,
  Icon,
  Section,
  Photo,
  Reveal
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/site-base.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/site-bottom.jsx
try { (() => {
// Zone, Testimonials, FAQ, Booking + CTA, Footer
(() => {
  const {
    Button,
    Badge,
    MonoLabel,
    Card,
    Testimonial,
    FaqItem,
    Input,
    Select,
    Textarea
  } = window.LN_NS;
  function Zone() {
    const sectors = [['Annecy & agglo', 'Seynod Â· Cran-Gevrier Â· Meythet', 'Forte'], ['Genevois', 'Annemasse Â· Gaillard Â· Saint-Julien', 'Forte'], ['Lac LÃ©man', 'Ã‰vian Â· Thonon Â· Douvaine', 'Forte'], ['VallÃ©e de l\'Arve', 'Cluses Â· Bonneville Â· Sallanches', 'Moyenne'], ['Mont-Blanc', 'Chamonix Â· MegÃ¨ve Â· Sallanches', 'Moyenne'], ['Stations de ski', 'Les Gets Â· Morzine Â· Avoriaz', 'Saisonnier']];
    const tone = p => p === 'Forte' ? 'var(--accent)' : p === 'Moyenne' ? 'var(--text-body)' : 'var(--text-faint)';
    return /*#__PURE__*/React.createElement(Section, {
      id: "zone"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '0.9fr 1.1fr',
        gap: 'clamp(32px,5vw,64px)',
        alignItems: 'center'
      },
      className: "ln-hero-grid"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "Zone d'intervention"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 18px',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "Haute-Savoie \xB7 Tout le 74"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 24px',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-lead)',
        lineHeight: 1.5,
        color: 'var(--text-body)',
        maxWidth: '460px'
      }
    }, "D\xE9placement inclus dans un rayon de 20\u201325 km. Au-del\xE0, un l\xE9ger suppl\xE9ment kilom\xE9trique s'applique."), /*#__PURE__*/React.createElement(Photo, {
      label: "Carte Haute-Savoie 74",
      icon: "MapPin",
      ratio: "16 / 9",
      accent: true
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 120
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1px',
        background: 'var(--border-subtle)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden'
      },
      className: "ln-stats-grid"
    }, sectors.map(([t, d, p], i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        background: 'var(--surface-raised)',
        padding: '24px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '8px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '1.05rem',
        color: 'var(--text-strong)'
      }
    }, t), /*#__PURE__*/React.createElement("span", {
      style: {
        width: '7px',
        height: '7px',
        borderRadius: '50%',
        background: tone(p)
      }
    })), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 10px',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.82rem',
        color: 'var(--text-muted)',
        lineHeight: 1.4
      }
    }, d), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.6rem',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        color: tone(p)
      }
    }, p)))))));
  }
  function Testimonials() {
    const data = [[5, "RÃ©sultat bluffant, ma voiture est comme neuve. Ponctuel, soignÃ©, et zÃ©ro dÃ©placement pour moi.", 'Sophie M.', 'Annecy Â· Premium SUV'], [5, "CanapÃ© d'angle en tissu sauvÃ© ! Les taches ont disparu, et l'odeur de neuf est revenue.", 'Thomas R.', 'Thonon Â· CanapÃ© 3 places'], [5, "Vitres et baies impeccables, sans une trace. Je reprends rendez-vous chaque trimestre.", 'Camille D.', 'Annemasse Â· Vitres villa']];
    return /*#__PURE__*/React.createElement(Section, {
      id: "avis",
      tone: "raised"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: '44px'
      }
    }, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "Avis clients"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 0',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "Ils ont retrouv\xE9 le neuf"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px'
      },
      className: "ln-services-grid"
    }, data.map(([r, q, n, m], i) => /*#__PURE__*/React.createElement(Reveal, {
      key: i,
      delay: i * 90
    }, /*#__PURE__*/React.createElement(Testimonial, {
      rating: r,
      quote: q,
      name: n,
      meta: m
    })))), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: '28px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Instagram",
      size: 18,
      color: "var(--accent)"
    }), /*#__PURE__*/React.createElement("a", {
      href: "https://instagram.com/lenettoyeur740",
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.8rem',
        color: 'var(--text-body)',
        textDecoration: 'none',
        letterSpacing: '0.06em'
      }
    }, "@lenettoyeur740 \u2014 voir les avant / apr\xE8s"))));
  }
  function Faq() {
    const [open, setOpen] = React.useState(0);
    const qa = [["Dois-je Ãªtre prÃ©sent pendant la prestation ?", "Pas nÃ©cessairement. Un accÃ¨s au vÃ©hicule ou au logement suffit. Vous recevez une photo du rÃ©sultat et rÃ©glez le solde une fois satisfait."], ["Apportez-vous votre propre eau et Ã©lectricitÃ© ?", "Oui. Le matÃ©riel est 100% professionnel et autonome â€” rÃ©serve d'eau, batterie et produits inclus. Aucune contrainte cÃ´tÃ© client."], ["Combien de temps dure une prestation ?", "De 1h30 pour un nettoyage Essentiel Ã  5h30 pour un Complet intÃ©rieur + extÃ©rieur. La durÃ©e estimÃ©e est indiquÃ©e sur chaque formule."], ["Comment fonctionne le crÃ©dit d'impÃ´t Ã  50% ?", "En tant que service Ã  la personne, 50% du montant payÃ© vous est remboursÃ© via votre dÃ©claration. Une prestation Ã  99â‚¬ revient rÃ©ellement Ã  49,50â‚¬."], ["Intervenez-vous le week-end et les jours fÃ©riÃ©s ?", "Oui, 7j/7 â€” week-ends et jours fÃ©riÃ©s compris, sur rÃ©servation."]];
    return /*#__PURE__*/React.createElement(Section, {
      id: "faq"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '0.8fr 1.2fr',
        gap: 'clamp(32px,5vw,72px)',
        alignItems: 'start'
      },
      className: "ln-hero-grid"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "FAQ"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 0',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "Les questions fr\xE9quentes")), /*#__PURE__*/React.createElement(Reveal, {
      delay: 100
    }, /*#__PURE__*/React.createElement("div", null, qa.map(([q, a], i) => /*#__PURE__*/React.createElement(FaqItem, {
      key: i,
      question: q,
      open: open === i,
      onToggle: v => setOpen(v ? i : -1)
    }, a))))));
  }
  function BookingCTA() {
    const [sent, setSent] = React.useState(false);
    return /*#__PURE__*/React.createElement(Section, {
      id: "reserver",
      tone: "raised"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '0.95fr 1.05fr',
        gap: 'clamp(32px,5vw,64px)',
        alignItems: 'center'
      },
      className: "ln-hero-grid"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(Badge, {
      variant: "solid"
    }, "Acompte 10\u20AC \xB7 2 minutes"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '20px 0 16px',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 0.98,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "Pr\xEAt pour un r\xE9sultat impeccable ?"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '0 0 28px',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-lead)',
        lineHeight: 1.5,
        color: 'var(--text-body)',
        maxWidth: '440px'
      }
    }, "R\xE9servez en ligne en 2 minutes \xB7 Acompte de 10\u20AC \xB7 Disponible 7j/7."), /*#__PURE__*/React.createElement(Button, {
      as: "a",
      href: "tel:0619824828",
      variant: "secondary",
      size: "lg",
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: "Phone",
        size: 18
      })
    }, "Appeler : 06 19 82 48 28")), /*#__PURE__*/React.createElement(Reveal, {
      delay: 120
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--ln-black)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: 'clamp(24px,3vw,36px)',
        boxShadow: 'var(--shadow-lg)'
      }
    }, sent ? /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px',
        padding: '40px 0',
        textAlign: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: 'var(--accent)',
        color: 'var(--on-accent)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Check",
      size: 28
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '1.4rem',
        color: 'var(--text-strong)'
      }
    }, "Demande envoy\xE9e"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: 'var(--text-body)',
        fontSize: '0.9rem'
      }
    }, "Le Nettoyeur vous recontacte sous 24h pour confirmer le cr\xE9neau.")) : /*#__PURE__*/React.createElement("form", {
      onSubmit: e => {
        e.preventDefault();
        setSent(true);
      },
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '16px'
      }
    }, /*#__PURE__*/React.createElement(Input, {
      label: "Pr\xE9nom",
      placeholder: "Sophie",
      required: true
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Nom",
      placeholder: "Martin",
      required: true
    }), /*#__PURE__*/React.createElement(Input, {
      label: "T\xE9l\xE9phone",
      type: "tel",
      placeholder: "06 ...",
      wrapStyle: {
        gridColumn: '1 / -1'
      },
      required: true
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Email",
      type: "email",
      placeholder: "vous@email.fr",
      wrapStyle: {
        gridColumn: '1 / -1'
      },
      required: true
    }), /*#__PURE__*/React.createElement(Select, {
      label: "Service",
      placeholder: "Choisir\u2026",
      options: ["Automobile", "Vitres", "CanapÃ© & Tissus"]
    }), /*#__PURE__*/React.createElement(Input, {
      label: "Date souhait\xE9e",
      type: "date"
    }), /*#__PURE__*/React.createElement(Textarea, {
      label: "Message (optionnel)",
      rows: 3,
      placeholder: "D\xE9tails, taches, acc\xE8s\u2026",
      wrapStyle: {
        gridColumn: '1 / -1'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        gridColumn: '1 / -1'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: "primary",
      full: true,
      size: "lg"
    }, "Envoyer ma demande")))))));
  }
  function Footer() {
    return /*#__PURE__*/React.createElement("footer", {
      style: {
        background: 'var(--ln-black)',
        borderTop: '1px solid var(--border-subtle)',
        padding: 'clamp(48px,6vw,72px) var(--section-pad-x) 40px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr 1fr',
        gap: '40px',
        paddingBottom: '40px',
        borderBottom: '1px solid var(--border-subtle)'
      },
      className: "ln-footer-grid"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '14px'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-le-nettoyeur.webp",
      alt: "Le Nettoyeur",
      style: {
        width: '44px',
        height: '44px',
        borderRadius: 'var(--radius-sm)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: '1.2rem',
        color: 'var(--text-strong)'
      }
    }, "LE ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--accent)'
      }
    }, "NETTOYEUR"))), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-sans)',
        fontSize: '0.85rem',
        color: 'var(--text-muted)',
        maxWidth: '300px',
        lineHeight: 1.6
      }
    }, "Nettoyage professionnel mobile \xB7 Haute-Savoie 74. Auto \xB7 Vitres \xB7 Canap\xE9 & Tissus.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
      style: {
        margin: '0 0 14px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.66rem',
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        color: 'var(--text-faint)'
      }
    }, "Navigation"), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }
    }, [['Services', '#services'], ['Tarifs', '#tarifs'], ['RÃ©servation', '#reserver'], ['FAQ', '#faq']].map(([t, h]) => /*#__PURE__*/React.createElement("li", {
      key: h
    }, /*#__PURE__*/React.createElement("a", {
      href: h,
      style: {
        fontFamily: 'var(--font-sans)',
        fontSize: '0.88rem',
        color: 'var(--text-body)',
        textDecoration: 'none'
      }
    }, t))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
      style: {
        margin: '0 0 14px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.66rem',
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        color: 'var(--text-faint)'
      }
    }, "Contact"), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }
    }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
      href: "tel:0619824828",
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.88rem',
        color: 'var(--text-strong)',
        textDecoration: 'none',
        fontWeight: 600
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Phone",
      size: 15,
      color: "var(--accent)"
    }), "06 19 82 48 28")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
      href: "https://instagram.com/lenettoyeur740",
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.88rem',
        color: 'var(--text-body)',
        textDecoration: 'none'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "Instagram",
      size: 15,
      color: "var(--accent)"
    }), "@lenettoyeur740"))))), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: '24px',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.66rem',
        color: 'var(--text-faint)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      }
    }, "Auto-entrepreneur \xB7 \xC9ligible cr\xE9dit d'imp\xF4t services \xE0 la personne"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.66rem',
        color: 'var(--text-faint)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      }
    }, "\xA9 2025 Le Nettoyeur"))));
  }
  Object.assign(window, {
    Zone,
    Testimonials,
    Faq,
    BookingCTA,
    Footer
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/site-bottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/site-mid.jsx
try { (() => {
// Pricing (Auto / Vitres / CanapÃ©), CrÃ©dit d'impÃ´t, Process
(() => {
  const {
    Button,
    Badge,
    MonoLabel,
    Card,
    PriceCard,
    SectionHeading
  } = window.LN_NS;

  // Simple price table for Vitres / CanapÃ©
  function PriceList({
    title,
    icon,
    rows
  }) {
    return /*#__PURE__*/React.createElement(Card, {
      pad: "lg",
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '18px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: '40px',
        height: '40px',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(245,197,24,0.1)',
        color: 'var(--accent)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 20
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 'var(--fs-h3)',
        color: 'var(--text-strong)'
      }
    }, title)), /*#__PURE__*/React.createElement("ul", {
      style: {
        listStyle: 'none',
        margin: 0,
        padding: 0,
        display: 'flex',
        flexDirection: 'column'
      }
    }, rows.map(([label, price, hi], i) => /*#__PURE__*/React.createElement("li", {
      key: i,
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        gap: '16px',
        padding: '13px 0',
        borderBottom: i < rows.length - 1 ? '1px solid var(--border-subtle)' : 'none'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-sans)',
        fontSize: '0.92rem',
        color: 'var(--text-body)'
      }
    }, label), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '1.1rem',
        color: hi ? 'var(--accent)' : 'var(--text-strong)',
        whiteSpace: 'nowrap'
      }
    }, price)))));
  }
  function OptionsBar({
    items
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        marginTop: '28px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.66rem',
        textTransform: 'uppercase',
        letterSpacing: '0.14em',
        color: 'var(--text-faint)',
        alignSelf: 'center',
        marginRight: '4px'
      }
    }, "[ Options ]"), items.map(([t, p], i) => /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 14px',
        borderRadius: 'var(--radius-pill)',
        border: '1px solid var(--border-subtle)',
        background: 'var(--surface-raised)',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.82rem',
        color: 'var(--text-body)'
      }
    }, t, " ", /*#__PURE__*/React.createElement("b", {
      style: {
        color: 'var(--accent)',
        fontFamily: 'var(--font-mono)'
      }
    }, p))));
  }
  function PricingAuto() {
    const bookBtn = /*#__PURE__*/React.createElement(Button, {
      as: "a",
      href: "#reserver",
      variant: "secondary",
      size: "sm",
      full: true,
      style: {
        marginTop: '4px'
      }
    }, "R\xE9server");
    const featBtn = /*#__PURE__*/React.createElement(Button, {
      as: "a",
      href: "#reserver",
      variant: "primary",
      size: "sm",
      full: true,
      style: {
        marginTop: '4px'
      }
    }, "R\xE9server");
    return /*#__PURE__*/React.createElement(Section, {
      id: "tarifs"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: '24px',
        marginBottom: '44px',
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "Tarifs \xB7 01"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 0',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "Formules Automobile")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em'
      }
    }, "Citadine \xB7 Berline \xB7 SUV \xB7 Monospace"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px',
        alignItems: 'start'
      },
      className: "ln-price-grid"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(PriceCard, {
      name: "Essentiel",
      subtitle: "Int\xE9rieur de base",
      duration: "1h30 \xE0 2h",
      features: ["Aspiration complÃ¨te", "Plastiques & tableau de bord", "Vitres intÃ©rieures"],
      prices: [{
        label: 'Citadine',
        value: '49â‚¬'
      }, {
        label: 'Berline',
        value: '69â‚¬'
      }, {
        label: 'SUV',
        value: '89â‚¬'
      }, {
        label: 'Monospace',
        value: '99â‚¬'
      }],
      cta: bookBtn
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 80
    }, /*#__PURE__*/React.createElement(PriceCard, {
      name: "Premium",
      subtitle: "Int\xE9rieur complet",
      featured: true,
      duration: "2h30 \xE0 3h30",
      features: ["Tout Essentiel", "Shampoing siÃ¨ges & tapis", "Extraction humide", "DÃ©sodorisation"],
      prices: [{
        label: 'Citadine',
        value: '79â‚¬'
      }, {
        label: 'Berline',
        value: '99â‚¬'
      }, {
        label: 'SUV',
        value: '119â‚¬'
      }, {
        label: 'Monospace',
        value: '139â‚¬'
      }],
      cta: featBtn
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 160
    }, /*#__PURE__*/React.createElement(PriceCard, {
      name: "Complet",
      subtitle: "Int\xE9rieur + Ext\xE9rieur",
      duration: "4h \xE0 5h30",
      features: ["Tout Premium", "Carrosserie hydrophobe", "Brillant pneus", "Vitres extÃ©rieures"],
      prices: [{
        label: 'Citadine',
        value: '129â‚¬'
      }, {
        label: 'Berline',
        value: '159â‚¬'
      }, {
        label: 'SUV',
        value: '189â‚¬'
      }, {
        label: 'Monospace',
        value: '219â‚¬'
      }],
      cta: bookBtn
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 240
    }, /*#__PURE__*/React.createElement(PriceCard, {
      name: "Traitement Cuir",
      subtitle: "Nettoyage & protection",
      duration: "2h \xE0 3h",
      features: ["Nettoyage adaptÃ© cuir", "Nourrissage", "Protection longue durÃ©e"],
      prices: [{
        label: 'Citadine',
        value: '89â‚¬'
      }, {
        label: 'Berline',
        value: '109â‚¬'
      }, {
        label: 'SUV',
        value: '129â‚¬'
      }, {
        label: 'Monospace',
        value: '149â‚¬'
      }],
      cta: bookBtn
    }))), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(OptionsBar, {
      items: [["Poils d'animaux", "+39â‚¬"], ["DÃ©sodorisation renforcÃ©e", "+19â‚¬"], ["Hydrophobe vitres", "+25â‚¬"], ["Protection cuir/plastiques", "+25â‚¬"], ["Coffre + rangements", "+15â‚¬"]]
    })));
  }
  function PricingVitres() {
    return /*#__PURE__*/React.createElement(Section, {
      id: "tarifs-vitres",
      tone: "raised"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: '40px'
      }
    }, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "Tarifs \xB7 02"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 0',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "Vitres & Baies Vitr\xE9es"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px'
      },
      className: "ln-services-grid"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(PriceList, {
      title: "Maison / Appartement",
      icon: "Grid2x2",
      rows: [["Studio / T2 (â‰¤6 fenÃªtres)", "49â‚¬"], ["Appartement T3/T4 (6â€“12)", "75â‚¬"], ["Grande maison / Villa (12+)", "110â‚¬"], ["SupplÃ©ment par vitre", "+6â‚¬"]]
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 90
    }, /*#__PURE__*/React.createElement(PriceList, {
      title: "Baies & Coulissantes",
      icon: "DoorOpen",
      rows: [["Baie simple (1 face)", "25â‚¬"], ["Baie complÃ¨te (2 faces + rails)", "39â‚¬"], ["Pack 2 baies vitrÃ©es", "65â‚¬", true], ["VÃ©randa (â‰¤10mÂ²)", "79â‚¬"]]
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 180
    }, /*#__PURE__*/React.createElement(PriceList, {
      title: "Vitres Auto",
      icon: "Car",
      rows: [["Citadine", "29â‚¬"], ["Berline", "35â‚¬"], ["SUV / 4x4", "39â‚¬"], ["Monospace / Utilitaire", "45â‚¬"]]
    }))), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(OptionsBar, {
      items: [["Hydrophobe maison", "+20â‚¬"], ["Anti-calcaire renforcÃ©", "+15â‚¬"], ["Rails + stores", "+12â‚¬"]]
    })));
  }
  function PricingCanape() {
    return /*#__PURE__*/React.createElement(Section, {
      id: "tarifs-canape"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: '40px'
      }
    }, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "Tarifs \xB7 03"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 0',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "Canap\xE9, Matelas & Tissus"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '20px'
      },
      className: "ln-price-grid"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(PriceList, {
      title: "Canap\xE9 Tissu",
      icon: "Sofa",
      rows: [["Fauteuil", "39â‚¬"], ["2 places", "69â‚¬"], ["3 places", "89â‚¬", true], ["Angle", "129â‚¬"], ["Convertible", "139â‚¬"]]
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 80
    }, /*#__PURE__*/React.createElement(PriceList, {
      title: "Canap\xE9 Cuir",
      icon: "Armchair",
      rows: [["Fauteuil", "49â‚¬"], ["2 places", "79â‚¬"], ["3 places", "99â‚¬"], ["Angle", "149â‚¬"]]
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 160
    }, /*#__PURE__*/React.createElement(PriceList, {
      title: "Matelas",
      icon: "BedDouble",
      rows: [["1 pers. (90cm)", "49â‚¬"], ["2 pers. (140/160)", "65â‚¬"], ["King Size (180+)", "79â‚¬"]]
    })), /*#__PURE__*/React.createElement(Reveal, {
      delay: 240
    }, /*#__PURE__*/React.createElement(PriceList, {
      title: "Tapis",
      icon: "Rug",
      rows: [["Petit (<2mÂ²)", "29â‚¬"], ["Standard (2â€“4mÂ²)", "49â‚¬"], ["Grand (4mÂ²+)", "69â‚¬"]]
    }))), /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement(OptionsBar, {
      items: [["Anti-acariens renforcÃ©", "+15â‚¬"], ["ImpermÃ©abilisation", "+20â‚¬"], ["DÃ©sodorisation", "+19â‚¬"], ["Poils animaux", "+29â‚¬"], ["Taches incrustÃ©es", "+15â‚¬"]]
    })));
  }
  function CreditImpot() {
    return /*#__PURE__*/React.createElement("section", {
      style: {
        background: 'var(--accent)',
        padding: 'var(--section-pad-y) var(--section-pad-x)',
        color: 'var(--on-accent)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: '1.2fr 0.8fr',
        gap: 'clamp(32px,5vw,72px)',
        alignItems: 'center'
      },
      className: "ln-hero-grid"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.7rem',
        textTransform: 'uppercase',
        letterSpacing: '0.18em',
        color: 'rgba(10,10,10,0.55)'
      }
    }, "[ Service \xE0 la personne ]"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '16px 0 18px',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 0.98,
        letterSpacing: '-0.02em'
      }
    }, "Vos prestations rembours\xE9es \xE0 50%"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-lead)',
        lineHeight: 1.5,
        color: 'rgba(10,10,10,0.78)',
        maxWidth: '520px'
      }
    }, "En tant que prestataire de services \xE0 la personne, toutes nos prestations sont \xE9ligibles au cr\xE9dit d'imp\xF4t de 50%. Une prestation \xE0 99\u20AC vous revient r\xE9ellement \xE0 49,50\u20AC.")), /*#__PURE__*/React.createElement(Reveal, {
      delay: 120
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        background: 'var(--ln-black)',
        borderRadius: 'var(--radius-lg)',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        boxShadow: 'var(--shadow-lg)'
      }
    }, [['Prestation', '99â‚¬', 'var(--text-body)'], ['CrÃ©dit d\'impÃ´t', 'âˆ’49,50â‚¬', 'var(--accent)']].map(([l, v, c], i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        padding: '12px 0',
        borderBottom: '1px solid var(--border-subtle)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-sans)',
        fontSize: '0.95rem',
        color: 'var(--text-body)'
      }
    }, l), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '1.4rem',
        color: c
      }
    }, v))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        paddingTop: '16px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: '0.68rem',
        textTransform: 'uppercase',
        letterSpacing: '0.12em',
        color: 'var(--text-muted)'
      }
    }, "Votre co\xFBt r\xE9el"), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: '2.4rem',
        color: 'var(--accent)'
      }
    }, "49,50\u20AC"))))));
  }
  function Process() {
    const steps = [['01', 'CalendarCheck', 'Je rÃ©serve en ligne', "Je choisis ma prestation, je rÃ¨gle 10â‚¬ d'acompte pour confirmer le RDV. Disponible 24h/24."], ['02', 'Truck', 'Le Nettoyeur se dÃ©place', "Il arrive avec tout son matÃ©riel professionnel autonome â€” eau, Ã©lectricitÃ©, produits. ZÃ©ro contrainte pour moi."], ['03', 'Sparkles', 'Je rÃ©cupÃ¨re un rÃ©sultat pro', "RÃ©sultat impeccable garanti. Je rÃ¨gle le solde sur place, une fois satisfait."]];
    return /*#__PURE__*/React.createElement(Section, {
      id: "process",
      tone: "raised"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: '48px'
      }
    }, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "Comment \xE7a marche"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 0',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)'
      }
    }, "R\xE9server, c'est simple"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px'
      },
      className: "ln-services-grid"
    }, steps.map(([n, ic, t, d], i) => /*#__PURE__*/React.createElement(Reveal, {
      key: n,
      delay: i * 100
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        padding: '32px',
        background: 'var(--ln-black)',
        border: '1px solid var(--border-subtle)',
        clipPath: 'var(--clip-tr)',
        minHeight: '230px'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: '3.5rem',
        color: 'rgba(245,197,24,0.18)',
        lineHeight: 1,
        display: 'block'
      }
    }, n), /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        top: '32px',
        right: '32px',
        color: 'var(--accent)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 26
    })), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: '16px 0 10px',
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: 'var(--fs-h3)',
        color: 'var(--text-strong)'
      }
    }, t), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-sans)',
        fontSize: '0.9rem',
        lineHeight: 1.6,
        color: 'var(--text-body)'
      }
    }, d))))));
  }
  Object.assign(window, {
    PricingAuto,
    PricingVitres,
    PricingCanape,
    CreditImpot,
    Process
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/site-mid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/site-top.jsx
try { (() => {
// Nav, Hero, Stats, Services
(() => {
  const {
    Button,
    Badge,
    MonoLabel,
    StatBlock,
    ServiceCard
  } = window.LN_NS;
  function Nav() {
    const [scrolled, setScrolled] = React.useState(false);
    React.useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 20);
      window.addEventListener('scroll', onScroll);
      return () => window.removeEventListener('scroll', onScroll);
    }, []);
    const links = [['Services', '#services'], ['Tarifs', '#tarifs'], ['Zone', '#zone'], ['FAQ', '#faq']];
    return /*#__PURE__*/React.createElement("header", {
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: scrolled ? 'rgba(10,10,10,0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: `1px solid ${scrolled ? 'var(--border-subtle)' : 'transparent'}`,
        transition: 'background var(--dur-base), border-color var(--dur-base)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: '14px var(--section-pad-x)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '24px'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#top",
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        textDecoration: 'none'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: "../../assets/logo-le-nettoyeur.webp",
      alt: "Le Nettoyeur",
      style: {
        width: '40px',
        height: '40px',
        borderRadius: 'var(--radius-sm)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: '1.05rem',
        color: 'var(--text-strong)',
        letterSpacing: '-0.01em'
      }
    }, "LE ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--accent)'
      }
    }, "NETTOYEUR"))), /*#__PURE__*/React.createElement("nav", {
      style: {
        display: 'flex',
        gap: '32px'
      },
      className: "ln-navlinks"
    }, links.map(([t, h]) => /*#__PURE__*/React.createElement("a", {
      key: h,
      href: h,
      style: {
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        fontSize: '0.9rem',
        color: 'var(--text-body)',
        textDecoration: 'none',
        transition: 'color var(--dur-fast)'
      },
      onMouseEnter: e => e.currentTarget.style.color = 'var(--text-strong)',
      onMouseLeave: e => e.currentTarget.style.color = 'var(--text-body)'
    }, t))), /*#__PURE__*/React.createElement(Button, {
      as: "a",
      href: "#reserver",
      size: "sm",
      variant: "primary"
    }, "R\xE9server")));
  }
  function Hero() {
    return /*#__PURE__*/React.createElement("section", {
      id: "top",
      style: {
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--ln-black)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        padding: 'clamp(48px,7vw,96px) var(--section-pad-x) var(--section-pad-y)',
        display: 'grid',
        gridTemplateColumns: 'minmax(0,1.05fr) minmax(0,0.95fr)',
        gap: 'clamp(32px,5vw,72px)',
        alignItems: 'center'
      },
      className: "ln-hero-grid"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '28px'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "outline",
      dot: true
    }, "Disponible 7j/7 \xB7 06 19 82 48 28"), /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-xl)',
        lineHeight: 0.98,
        letterSpacing: '-0.025em',
        color: 'var(--text-strong)'
      }
    }, "Votre v\xE9hicule, canap\xE9 ou vitres \u2014 ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--accent)'
      }
    }, "impeccables."), " Chez vous."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--fs-lead)',
        lineHeight: 1.5,
        color: 'var(--text-body)',
        maxWidth: '520px'
      }
    }, "Nettoyage professionnel mobile \xE0 domicile \xB7 Haute-Savoie \xB7 7j/7. Le r\xE9sultat pro, livr\xE9 chez vous."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '14px'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      as: "a",
      href: "#reserver",
      variant: "primary",
      size: "lg",
      iconRight: /*#__PURE__*/React.createElement(Icon, {
        name: "ArrowRight",
        size: 18
      })
    }, "R\xE9server maintenant"), /*#__PURE__*/React.createElement(Button, {
      as: "a",
      href: "#tarifs",
      variant: "secondary",
      size: "lg"
    }, "Voir les tarifs")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: '24px',
        flexWrap: 'wrap',
        paddingTop: '8px'
      }
    }, [['ShieldCheck', 'Acompte sÃ©curisÃ© 10â‚¬'], ['Wrench', 'MatÃ©riel pro autonome'], ['BadgePercent', 'CrÃ©dit d\'impÃ´t 50%']].map(([ic, t]) => /*#__PURE__*/React.createElement("span", {
      key: t,
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.68rem',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        color: 'var(--text-muted)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 15,
      color: "var(--accent)"
    }), t)))), /*#__PURE__*/React.createElement(Photo, {
      label: "Int\xE9rieur v\xE9hicule \u2014 d\xE9tailing",
      icon: "Car",
      ratio: "4 / 5",
      accent: true,
      style: {
        boxShadow: 'var(--shadow-lg)'
      }
    })));
  }
  function Stats() {
    const stats = [['3', 'Services en 1 prestataire'], ['7j/7', 'Disponible, mÃªme le week-end'], ['50%', 'RemboursÃ©s par le crÃ©dit d\'impÃ´t'], ['74', 'Toute la Haute-Savoie']];
    return /*#__PURE__*/React.createElement(Section, {
      tone: "raised",
      style: {
        paddingTop: '0'
      },
      innerStyle: {
        marginTop: 'calc(-1 * var(--section-pad-y) / 2)'
      }
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '1px',
        background: 'var(--border-subtle)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden'
      },
      className: "ln-stats-grid"
    }, stats.map(([v, l], i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        background: 'var(--ln-black)',
        padding: 'clamp(24px,3vw,40px)'
      }
    }, /*#__PURE__*/React.createElement(StatBlock, {
      value: v,
      label: l,
      accent: i === 2
    }))))));
  }
  function Services() {
    const items = [['01', 'Car', 'Nettoyage Automobile', 'IntÃ©rieur, extÃ©rieur, traitement cuir, dÃ©sodorisation. Du rÃ©sultat professionnel directement Ã  votre domicile ou lieu de stationnement.', '#tarifs'], ['02', 'Grid2x2', 'Nettoyage Vitres', 'Maison, appartement, baies vitrÃ©es, Velux. Sans traces, traitement hydrophobe disponible.', '#tarifs-vitres'], ['03', 'Sofa', 'CanapÃ© & Tissus', 'Shampoing par injection-extraction pro. CanapÃ© tissu, cuir, matelas, tapis. Ã‰limine 99% des acariens et bactÃ©ries.', '#tarifs-canape']];
    return /*#__PURE__*/React.createElement(Section, {
      id: "services"
    }, /*#__PURE__*/React.createElement(Reveal, null, /*#__PURE__*/React.createElement("div", {
      style: {
        marginBottom: '48px'
      }
    }, /*#__PURE__*/React.createElement(MonoLabel, {
      accent: true
    }, "Services"), /*#__PURE__*/React.createElement("h2", {
      style: {
        margin: '14px 0 0',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'var(--fs-display-lg)',
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: 'var(--text-strong)',
        maxWidth: '620px'
      }
    }, "Trois m\xE9tiers, un seul prestataire"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px'
      },
      className: "ln-services-grid"
    }, items.map(([idx, ic, t, d, href], i) => /*#__PURE__*/React.createElement(Reveal, {
      key: idx,
      delay: i * 90
    }, /*#__PURE__*/React.createElement(ServiceCard, {
      index: idx,
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: ic,
        size: 26
      }),
      title: t,
      description: d,
      href: href,
      cta: "Voir les formules"
    })))));
  }
  Object.assign(window, {
    Nav,
    Hero,
    Stats,
    Services
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/site-top.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.MonoLabel = __ds_scope.MonoLabel;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.FaqItem = __ds_scope.FaqItem;

__ds_ns.PriceCard = __ds_scope.PriceCard;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Testimonial = __ds_scope.Testimonial;

})();
