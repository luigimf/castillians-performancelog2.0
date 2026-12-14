/* @ds-bundle: {"format":4,"namespace":"CastilliansDesignSystem_2b3fd3","components":[{"name":"Card","sourcePath":"components/cards/Card.jsx"},{"name":"JobCard","sourcePath":"components/cards/JobCard.jsx"},{"name":"Avatar","sourcePath":"components/data-display/Avatar.jsx"},{"name":"ScoreRing","sourcePath":"components/data-display/ScoreRing.jsx"},{"name":"SkillTag","sourcePath":"components/data-display/SkillTag.jsx"},{"name":"StatusBadge","sourcePath":"components/data-display/StatusBadge.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"SSOButton","sourcePath":"components/forms/SSOButton.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Pagination","sourcePath":"components/navigation/Pagination.jsx"}],"sourceHashes":{"components/cards/Card.jsx":"3f0122da4f9d","components/cards/JobCard.jsx":"69c110059ddc","components/data-display/Avatar.jsx":"b9e1170707fd","components/data-display/ScoreRing.jsx":"b27d877f7e5d","components/data-display/SkillTag.jsx":"6e90f6f58da1","components/data-display/StatusBadge.jsx":"8987e911c811","components/feedback/Toast.jsx":"55380bd9fb03","components/forms/Button.jsx":"a7740de06de9","components/forms/Checkbox.jsx":"d12cb82590c4","components/forms/Input.jsx":"6db37bff91c1","components/forms/SSOButton.jsx":"8c24d7ae3418","components/forms/Select.jsx":"09aeb3ab4c5f","components/navigation/Pagination.jsx":"a5bcf3e4947e","ui_kits/marketing/Header.jsx":"520aa74dd782","ui_kits/marketing/Hero.jsx":"9175a6d677ee","ui_kits/marketing/HomeSections.jsx":"5a00c3f948db","ui_kits/marketing/JobData.js":"151f339ee8b5","ui_kits/marketing/JobsListing.jsx":"e265305dbe47","ui_kits/portal/PortalShell.jsx":"e3a7880b0ce5","ui_kits/portal/Screens.jsx":"ce16d6a53a12"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.CastilliansDesignSystem_2b3fd3 = window.CastilliansDesignSystem_2b3fd3 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/cards/Card.jsx
try { (() => {
/**
 * Card — the base surface. White fill, 2px grey border, 8px radius, 30px pad.
 * `hoverable` adds the standard lift-shadow on hover.
 */
function Card({
  children,
  hoverable = false,
  padding = 30,
  style = {}
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      background: "var(--surface-card)",
      border: "2px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding,
      boxSizing: "border-box",
      transition: "box-shadow var(--dur-base) var(--ease-standard)",
      boxShadow: hoverable && hover ? "var(--shadow-card-hover)" : "none",
      cursor: hoverable ? "pointer" : "default",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/Card.jsx", error: String((e && e.message) || e) }); }

// components/data-display/Avatar.jsx
try { (() => {
// Alphabet-keyed background palette lifted from the app's .logobg* classes.
const PALETTE = {
  ab: "#057dd6",
  cd: "#e32124",
  ef: "#161016",
  gh: "#6a6c82",
  ij: "#1ca354",
  kl: "#fdb813",
  mno: "#ff4f00",
  pqr: "#660099",
  st: "#e10098",
  uv: "#a17c59",
  wx: "#09cad7",
  yz: "#e1982f",
  num: "#941b56"
};
function bgFor(name = "") {
  const ch = (name.trim()[0] || "n").toLowerCase();
  if (ch >= "0" && ch <= "9") return PALETTE.num;
  for (const key of Object.keys(PALETTE)) if (key.includes(ch)) return PALETTE[key];
  return "var(--ink-800)";
}
function initials(name = "") {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[1]?.[0] || "")).toUpperCase();
}

/** Avatar — profile image, or colour-coded initials keyed to the name. */
function Avatar({
  name = "",
  src,
  size = 40,
  style = {}
}) {
  const dim = {
    width: size,
    height: size,
    borderRadius: "50%",
    flexShrink: 0,
    objectFit: "cover"
  };
  if (src) return /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: name,
    style: {
      ...dim,
      ...style
    }
  });
  return /*#__PURE__*/React.createElement("span", {
    style: {
      ...dim,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      background: bgFor(name),
      color: "#fff",
      fontFamily: "var(--font-body)",
      fontWeight: 500,
      fontSize: size * 0.4,
      ...style
    }
  }, initials(name));
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/data-display/ScoreRing.jsx
try { (() => {
/**
 * ScoreRing — the circular vetting-score gauge (scoring-tag). Draws a track
 * plus a progress arc, with a grade + label centred. Colour follows the score.
 */
function ScoreRing({
  score = 0,
  max = 100,
  grade,
  label = "Score",
  size = 150,
  style = {}
}) {
  const pct = Math.max(0, Math.min(1, score / max));
  const r = 45;
  const c = 2 * Math.PI * r;
  const color = pct >= 0.75 ? "var(--green-500)" : pct >= 0.5 ? "#e1982f" : "var(--red-500)";
  const gradeText = grade || (pct >= 0.75 ? "Great" : pct >= 0.5 ? "Good" : "Fair");
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: size,
      height: size,
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 100 100"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: r,
    fill: "none",
    stroke: "var(--gray-100)",
    strokeWidth: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "50",
    cy: "50",
    r: r,
    fill: "none",
    stroke: color,
    strokeWidth: "5",
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: c * (1 - pct),
    transform: "rotate(-90 50 50)",
    style: {
      transition: "stroke-dashoffset 1s linear"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%,-50%)",
      textAlign: "center",
      fontFamily: "var(--font-body)",
      color: "var(--ink-800)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: size * 0.16,
      fontWeight: 700,
      lineHeight: "20px"
    }
  }, Math.round(score)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: size * 0.075,
      fontWeight: 500,
      textTransform: "capitalize"
    }
  }, gradeText), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: size * 0.06,
      fontWeight: 500,
      color: "var(--gray-700)"
    }
  }, label)));
}
Object.assign(__ds_scope, { ScoreRing });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/ScoreRing.jsx", error: String((e && e.message) || e) }); }

// components/data-display/SkillTag.jsx
try { (() => {
/**
 * SkillTag — the small skill/keyword chip on job cards & profiles (default),
 * plus a rounded marketing "pill" used for trending skills in the hero.
 */
function SkillTag({
  children,
  variant = "default",
  style = {}
}) {
  if (variant === "pill-primary" || variant === "pill-secondary") {
    const primary = variant === "pill-primary";
    return /*#__PURE__*/React.createElement("span", {
      style: {
        display: "inline-flex",
        alignItems: "center",
        borderRadius: "var(--radius-round)",
        padding: "11px 15px",
        fontFamily: "var(--font-body)",
        fontSize: 14,
        fontWeight: 600,
        border: "1px solid",
        cursor: "pointer",
        background: primary ? "var(--red-500)" : "#fff",
        color: primary ? "#fff" : "var(--red-500)",
        borderColor: primary ? "var(--red-500)" : "#fff",
        ...style
      }
    }, children);
  }
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      borderRadius: "var(--radius-sm)",
      border: "1px solid var(--gray-150)",
      padding: 10,
      background: "var(--gray-50)",
      fontFamily: "var(--font-body)",
      fontSize: 11,
      fontWeight: 500,
      lineHeight: "100%",
      color: "var(--ink-900)",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { SkillTag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/SkillTag.jsx", error: String((e && e.message) || e) }); }

// components/data-display/StatusBadge.jsx
try { (() => {
/**
 * StatusBadge — small status pill. "wfa" is the solid green Work-From-Anywhere
 * chip; the rest are the outlined job-status pills (Open, Ongoing) and generic
 * success / danger / warning states.
 */
function StatusBadge({
  children,
  variant = "neutral",
  style = {}
}) {
  const map = {
    wfa: {
      bg: "var(--green-700)",
      color: "var(--green-300)",
      border: "none",
      weight: 700
    },
    open: {
      bg: "var(--status-open-50)",
      color: "var(--ink-900)",
      border: "1px solid var(--border)",
      weight: 500
    },
    ongoing: {
      bg: "var(--status-ongoing-50)",
      color: "var(--ink-900)",
      border: "1px solid var(--border)",
      weight: 500
    },
    success: {
      bg: "var(--green-50)",
      color: "var(--green-700)",
      border: "1px solid var(--green-300)",
      weight: 600
    },
    danger: {
      bg: "var(--danger-50)",
      color: "var(--danger-500)",
      border: "1px solid var(--danger-500)",
      weight: 600
    },
    warning: {
      bg: "var(--warning-50)",
      color: "var(--ink-800)",
      border: "1px solid var(--warning-border)",
      weight: 600
    },
    neutral: {
      bg: "var(--gray-100)",
      color: "var(--ink-800)",
      border: "none",
      weight: 600
    }
  };
  const s = map[variant] || map.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      minHeight: 30,
      padding: "6px 8px",
      borderRadius: "var(--radius-md)",
      background: s.bg,
      color: s.color,
      border: s.border,
      fontFamily: "var(--font-body)",
      fontSize: 11,
      fontWeight: s.weight,
      lineHeight: "150%",
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { StatusBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data-display/StatusBadge.jsx", error: String((e && e.message) || e) }); }

// components/cards/JobCard.jsx
try { (() => {
/**
 * JobCard — the job listing card. Composes Card + StatusBadge + SkillTag.
 * Title in Bricolage Grotesque 28/700; meta rows in muted Montserrat;
 * bookmark toggle bottom-left.
 */
function JobCard({
  title,
  jobTitle,
  seniority,
  skills = [],
  status,
  wfa = false,
  saved = false,
  onSave,
  onClick,
  iconBase = "",
  style = {}
}) {
  const metaRow = (icon, text) => text ? /*#__PURE__*/React.createElement("p", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: 12,
      fontWeight: 500,
      lineHeight: "150%",
      color: "var(--gray-700)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `${iconBase}assets/icons/${icon}.svg`,
    alt: "",
    width: 16,
    height: 16
  }), text) : null;
  return /*#__PURE__*/React.createElement(__ds_scope.Card, {
    hoverable: true,
    padding: 30,
    style: {
      display: "flex",
      flexDirection: "column",
      minHeight: 440,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    style: {
      display: "flex",
      flexDirection: "column",
      flex: 1,
      cursor: onClick ? "pointer" : "default"
    }
  }, (wfa || status) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      marginBottom: 16
    }
  }, wfa && /*#__PURE__*/React.createElement(__ds_scope.StatusBadge, {
    variant: "wfa"
  }, "WFA"), status === "Ongoing" && /*#__PURE__*/React.createElement(__ds_scope.StatusBadge, {
    variant: "ongoing"
  }, "Ongoing"), status === "Open" && /*#__PURE__*/React.createElement(__ds_scope.StatusBadge, {
    variant: "open"
  }, "Open")), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 16px",
      fontFamily: "var(--font-display)",
      fontSize: 28,
      fontWeight: 700,
      lineHeight: "110%",
      color: "var(--ink-900)",
      wordBreak: "break-word"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, metaRow("medal-star", jobTitle), metaRow("check", seniority)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 8,
      margin: "16px 0"
    }
  }, skills.map(s => /*#__PURE__*/React.createElement(__ds_scope.SkillTag, {
    key: s
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "auto"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onSave,
    "aria-label": saved ? "Saved" : "Save job",
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: 0,
      display: "inline-flex"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "21",
    height: "29",
    viewBox: "0 0 21 29",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 2h17v25l-8.5-6L2 27V2z",
    fill: saved ? "var(--ink-900)" : "var(--gray-400)",
    stroke: saved ? "var(--ink-900)" : "var(--gray-400)",
    strokeWidth: "2",
    strokeLinejoin: "round"
  })))));
}
Object.assign(__ds_scope, { JobCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/JobCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
/**
 * Toast — bordered notification card. 3px coloured border, 15px radius,
 * tinted background, icon + title + body. Matches the app's toast-card.
 */
function Toast({
  type = "success",
  title,
  children,
  iconBase = "",
  onClose,
  style = {}
}) {
  const map = {
    success: {
      border: "var(--green-300)",
      bg: "var(--green-50)",
      icon: "circle-check-green",
      fallback: "Success"
    },
    danger: {
      border: "var(--danger-500)",
      bg: "var(--danger-50)",
      icon: "info-red",
      fallback: "Error"
    },
    secondary: {
      border: "var(--warning-border)",
      bg: "var(--warning-50)",
      icon: "info",
      fallback: "Heads up"
    }
  };
  const s = map[type] || map.success;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: "max-content",
      maxWidth: "25rem",
      border: `3px solid ${s.border}`,
      borderRadius: "var(--radius-2xl)",
      background: s.bg,
      padding: "16px 18px",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: type === "secondary" ? "flex-start" : "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `${iconBase}assets/icons/${s.icon}.svg`,
    alt: "",
    width: 22,
    height: 22,
    style: {
      marginTop: type === "secondary" ? 4 : 0,
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)"
    }
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      margin: 0,
      fontSize: 15,
      fontWeight: 700,
      color: "var(--ink-900)"
    }
  }, title || s.fallback), children && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontSize: 13,
      fontWeight: 500,
      color: "var(--gray-700)",
      lineHeight: "150%"
    }
  }, children)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Dismiss",
    style: {
      marginLeft: "auto",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: 18,
      color: "var(--gray-500)",
      lineHeight: 1
    }
  }, "\xD7")));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Castillians button. Mirrors the Angular <app-button> API:
 * variant × color × size, plus rounded/disabled. Display font is
 * Bricolage Grotesque, 4px radius, 25px inline padding.
 */
function Button({
  children,
  variant = "solid",
  color = "primary",
  size = "md",
  rounded = false,
  disabled = false,
  as = "button",
  href,
  className = "",
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      height: 34,
      fontSize: 14,
      padding: "0 10px",
      minWidth: 59
    },
    md: {
      height: 45,
      fontSize: 16,
      padding: "0 25px",
      minWidth: 140
    },
    lg: {
      height: 58,
      fontSize: 20,
      padding: "0 25px",
      minWidth: 140
    }
  };

  // resolve fill / text / border per color+variant
  const brand = "var(--red-500)";
  const brandHover = "var(--red-600)";
  const ink = "var(--ink-900)";
  const fills = {
    primary: {
      bg: brand,
      bgHover: brandHover,
      text: "#fff",
      border: brand
    },
    secondary: {
      bg: ink,
      bgHover: ink,
      text: "#fff",
      border: ink
    },
    white: {
      bg: "#fff",
      bgHover: "var(--gray-50)",
      text: ink,
      border: "#fff"
    },
    gray: {
      bg: "var(--border)",
      bgHover: "var(--gray-100)",
      text: "var(--danger-500)",
      border: "var(--border)"
    }
  }[color];
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--font-display)",
    fontWeight: 600,
    whiteSpace: "nowrap",
    textDecoration: "none",
    borderRadius: rounded ? "var(--radius-pill)" : "var(--radius-sm)",
    transition: "background-color var(--dur-base) var(--ease-standard), border-color var(--dur-base) var(--ease-standard), color var(--dur-base) var(--ease-standard)",
    cursor: disabled ? "not-allowed" : "pointer",
    boxSizing: "border-box",
    ...sizes[size]
  };
  let variantStyle;
  if (variant === "solid") {
    variantStyle = {
      backgroundColor: fills.bg,
      color: fills.text,
      border: "none"
    };
  } else if (variant === "outline") {
    variantStyle = {
      backgroundColor: "#fff",
      color: fills.bg,
      border: `2px solid ${fills.bg}`
    };
  } else if (variant === "outline-alt") {
    variantStyle = {
      backgroundColor: "transparent",
      color: ink,
      border: "2px solid var(--border)"
    };
  } else {
    variantStyle = {
      backgroundColor: "transparent",
      color: fills.bg,
      border: "none"
    };
  }
  if (disabled) {
    if (variant === "solid" && color === "primary") variantStyle = {
      ...variantStyle,
      backgroundColor: "var(--red-disabled)",
      color: "#f6f6f6"
    };else if (variant === "solid") variantStyle = {
      ...variantStyle,
      backgroundColor: "#d3d3d3",
      color: "#f6f6f6"
    };else variantStyle = {
      ...variantStyle,
      borderColor: "var(--border)",
      color: "var(--gray-700)",
      backgroundColor: "var(--gray-50)"
    };
  }
  const [hover, setHover] = React.useState(false);
  const hoverStyle = !disabled && hover ? variant === "solid" ? {
    backgroundColor: fills.bgHover
  } : variant === "outline" ? {
    backgroundColor: "var(--gray-50)",
    borderColor: ink,
    color: ink
  } : {} : {};
  const Tag = as === "a" ? "a" : "button";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: as === "a" ? href : undefined,
    disabled: as === "button" ? disabled : undefined,
    className: className,
    style: {
      ...base,
      ...variantStyle,
      ...hoverStyle,
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
/** Checkbox — 15px box, 2px ink border, fills ink-black when checked. */
function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
  invalid = false,
  style = {}
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      cursor: disabled ? "not-allowed" : "pointer",
      fontFamily: "var(--font-body)",
      fontSize: 14,
      fontWeight: 500,
      color: "var(--ink-900)",
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      width: 15,
      height: 15,
      position: "relative",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: onChange,
    style: {
      display: "block",
      appearance: "none",
      WebkitAppearance: "none",
      width: 15,
      height: 15,
      margin: 0,
      border: `2px solid ${invalid ? "var(--danger-500)" : "var(--ink-800)"}`,
      borderRadius: "var(--radius-xs)",
      background: checked ? "var(--ink-800)" : "#fff",
      transition: "background 0.25s linear",
      cursor: "inherit"
    }
  }), checked && /*#__PURE__*/React.createElement("svg", {
    width: "9",
    height: "7",
    viewBox: "0 0 9 7",
    fill: "none",
    style: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%,-50%)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 3.2L3.3 5.5L8 1",
    stroke: "#fff",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), label && /*#__PURE__*/React.createElement("span", null, label));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Text field. 50px tall, 2px grey border, 6px radius. Label uses the
 * display font; placeholder is Montserrat 600 in placeholder grey.
 */
function Input({
  label,
  placeholder = "",
  value,
  type = "text",
  disabled = false,
  errorMessage = "",
  invalid = false,
  className = "",
  style = {},
  ...rest
}) {
  const hasError = !!errorMessage || invalid;
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      minWidth: 150
    },
    className: className
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 16,
      fontWeight: 500,
      lineHeight: "100%",
      marginBottom: 8,
      color: "var(--ink-900)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    value: value,
    placeholder: placeholder,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      width: "100%",
      height: 50,
      outline: "none",
      fontSize: 14,
      fontWeight: 500,
      fontFamily: "var(--font-body)",
      textIndent: 10,
      borderRadius: "var(--radius-md)",
      background: hasError && errorMessage ? "var(--danger-50)" : "#fff",
      border: `2px solid ${hasError ? "var(--danger-500)" : focus ? "var(--ink-900)" : "var(--border)"}`,
      color: "var(--ink-900)",
      boxSizing: "border-box",
      opacity: disabled ? 0.6 : 1,
      ...style
    }
  }, rest)), errorMessage && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 10,
      color: "var(--danger-500)",
      fontWeight: 600,
      marginTop: 8
    }
  }, errorMessage));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/SSOButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const PROVIDERS = {
  google: {
    label: "Google",
    icon: "assets/icons/google.svg"
  },
  linkedin: {
    label: "LinkedIn",
    icon: "assets/icons/linkedin.svg"
  },
  github: {
    label: "GitHub",
    icon: "assets/icons/github.svg"
  },
  email: {
    label: "Email",
    icon: "assets/icons/mail.svg"
  }
};

/**
 * Social sign-on button. White fill, 2px ink border, 50px tall,
 * icon + "Continue with …" in the display font.
 */
function SSOButton({
  provider = "google",
  label,
  iconBase = "",
  style = {},
  ...rest
}) {
  const p = PROVIDERS[provider] || PROVIDERS.google;
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("a", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
      width: "100%",
      minWidth: 120,
      height: 50,
      borderRadius: "var(--radius-sm)",
      background: hover ? "var(--gray-50)" : "#fff",
      border: "2px solid var(--ink-900)",
      color: "var(--ink-900)",
      textDecoration: "none",
      cursor: "pointer",
      fontFamily: "var(--font-display)",
      fontSize: 18,
      fontWeight: 600,
      ...style
    },
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: iconBase + p.icon,
    alt: "",
    width: 22,
    height: 22
  }), /*#__PURE__*/React.createElement("span", null, label || `Continue with ${p.label}`));
}
Object.assign(__ds_scope, { SSOButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SSOButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
/**
 * Dropdown select. Matches the ng-select shell used across the app:
 * 50px min-height, 2px grey border, 4px radius, chevron affordance.
 * Presentational only — pass options + value/onChange.
 */
function Select({
  label,
  placeholder = "Select…",
  value,
  options = [],
  onChange,
  disabled = false,
  style = {}
}) {
  const [open, setOpen] = React.useState(false);
  const selected = options.find(o => (typeof o === "string" ? o : o.value) === value);
  const selectedLabel = selected ? typeof selected === "string" ? selected : selected.label : "";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      minWidth: 150,
      position: "relative",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 16,
      fontWeight: 500,
      marginBottom: 8,
      color: "var(--ink-900)"
    }
  }, label), /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: disabled,
    onClick: () => setOpen(o => !o),
    onBlur: () => setTimeout(() => setOpen(false), 120),
    style: {
      minHeight: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 18px 0 15px",
      gap: 8,
      background: "#fff",
      cursor: disabled ? "not-allowed" : "pointer",
      border: `2px solid ${open ? "var(--ink-900)" : "var(--border)"}`,
      borderRadius: "var(--radius-sm)",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      fontWeight: selectedLabel ? 500 : 600,
      color: selectedLabel ? "var(--ink-900)" : "var(--gray-300)",
      textAlign: "left",
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap"
    }
  }, selectedLabel || placeholder), /*#__PURE__*/React.createElement("svg", {
    width: "11",
    height: "7",
    viewBox: "0 0 11 7",
    fill: "none",
    style: {
      flexShrink: 0,
      transform: open ? "rotate(180deg)" : "none",
      transition: "transform .3s ease"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1L5.5 5.5L10 1",
    stroke: "var(--ink-900)",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: "calc(100% + 4px)",
      left: 0,
      right: 0,
      background: "#fff",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-sm)",
      padding: "6px",
      zIndex: 20,
      boxShadow: "var(--shadow-popover)"
    }
  }, options.map(o => {
    const val = typeof o === "string" ? o : o.value;
    const lab = typeof o === "string" ? o : o.label;
    const isSel = val === value;
    return /*#__PURE__*/React.createElement("div", {
      key: val,
      onMouseDown: () => {
        onChange && onChange(val);
        setOpen(false);
      },
      style: {
        minHeight: 32,
        display: "flex",
        alignItems: "center",
        padding: "0 10px",
        borderRadius: "var(--radius-xs)",
        fontFamily: "var(--font-body)",
        fontSize: 14,
        fontWeight: 500,
        cursor: "pointer",
        color: "var(--ink-900)",
        background: isSel ? "var(--gray-75)" : "transparent"
      },
      onMouseEnter: e => e.currentTarget.style.background = "var(--gray-75)",
      onMouseLeave: e => e.currentTarget.style.background = isSel ? "var(--gray-75)" : "transparent"
    }, lab);
  })));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Pagination.jsx
try { (() => {
/** Pagination — page-number row with prev/next. Active page fills ink-black. */
function Pagination({
  page = 1,
  pageCount = 1,
  onChange,
  style = {}
}) {
  const go = p => onChange && p >= 1 && p <= pageCount && onChange(p);
  const pages = [];
  for (let i = 1; i <= pageCount; i++) pages.push(i);
  const cell = (content, opts = {}) => /*#__PURE__*/React.createElement("button", {
    key: opts.key,
    disabled: opts.disabled,
    onClick: opts.onClick,
    style: {
      minWidth: 40,
      height: 40,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-sm)",
      background: opts.active ? "var(--ink-900)" : "#fff",
      color: opts.active ? "#fff" : opts.disabled ? "var(--gray-400)" : "var(--ink-900)",
      fontFamily: "var(--font-body)",
      fontSize: 14,
      fontWeight: opts.active ? 700 : 500,
      cursor: opts.disabled ? "not-allowed" : "pointer",
      padding: "0 8px"
    }
  }, content);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      alignItems: "center",
      ...style
    }
  }, cell("‹", {
    key: "prev",
    disabled: page <= 1,
    onClick: () => go(page - 1)
  }), pages.map(p => cell(p, {
    key: p,
    active: p === page,
    onClick: () => go(p)
  })), cell("›", {
    key: "next",
    disabled: page >= pageCount,
    onClick: () => go(page + 1)
  }));
}
Object.assign(__ds_scope, { Pagination });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Pagination.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Header.jsx
try { (() => {
// Marketing site header — logo, switch nav with dropdowns, CTAs.
function MktHeader({
  onNav,
  active
}) {
  const {
    Button
  } = window.CastilliansDesignSystem_2b3fd3;
  const links = ["Find Work", "Hire Talent", "Job Insights", "Salary Benchmark", "About"];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 40,
      background: "#fff",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: "0 auto",
      padding: "0 40px",
      height: 78,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => {
      e.preventDefault();
      onNav("home");
    },
    style: {
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo.svg",
    alt: "Castillians",
    style: {
      height: 30
    }
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 26
    }
  }, links.map(l => {
    const isActive = l === "Find Work" && active === "jobs";
    return /*#__PURE__*/React.createElement("a", {
      key: l,
      href: "#",
      onClick: e => {
        e.preventDefault();
        if (l === "Find Work") onNav("jobs");
      },
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 15,
        fontWeight: 500,
        color: isActive ? "var(--red-500)" : "var(--ink-900)",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        gap: 4
      }
    }, l, /*#__PURE__*/React.createElement("svg", {
      width: "10",
      height: "6",
      viewBox: "0 0 10 6",
      fill: "none"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M1 1l4 4 4-4",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round"
    })));
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    color: "primary",
    size: "sm"
  }, "Get Vetted for Work"), /*#__PURE__*/React.createElement(Button, {
    color: "secondary",
    size: "sm"
  }, "Engage Engineers"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 15,
      fontWeight: 500,
      color: "var(--ink-900)",
      textDecoration: "none"
    }
  }, "Log In"))));
}
window.MktHeader = MktHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Hero.jsx
try { (() => {
// Marketing hero — dark image bg, rotating headline word, search bar,
// trending-skill pills, stat strip. Mirrors the home hero layout.
function Hero({
  onSearch
}) {
  const {
    Button,
    SkillTag
  } = window.CastilliansDesignSystem_2b3fd3;
  const words = ["frontend", "backend", "DevOps", "data", "mobile"];
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % words.length), 1800);
    return () => clearInterval(t);
  }, []);
  const skills = ["React", "Node.js", "Python", "AWS", "Kubernetes", "TypeScript", "Go"];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      background: "var(--ink-900)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "url(../../assets/home-hero-bg.webp)",
      backgroundSize: "cover",
      backgroundPosition: "center",
      opacity: 0.55
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, rgba(20,19,19,.55), rgba(20,19,19,.8))"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      maxWidth: 1000,
      margin: "0 auto",
      padding: "96px 40px 80px",
      textAlign: "center",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 56,
      lineHeight: 1.05,
      margin: "0 0 40px",
      fontWeight: 300
    }
  }, "Explore ", /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      color: "var(--red-500)"
    }
  }, words[i]), " tech roles", /*#__PURE__*/React.createElement("br", null), "built for how you work."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 0,
      background: "#fff",
      borderRadius: "var(--radius-md)",
      padding: 8,
      maxWidth: 720,
      margin: "0 auto",
      boxShadow: "0 20px 60px rgba(0,0,0,.3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 2,
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "0 16px",
      borderRight: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/medal-star.svg",
    alt: "",
    width: 18,
    height: 18
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Job title, skill or keyword",
    style: {
      border: "none",
      outline: "none",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      fontWeight: 500,
      width: "100%",
      height: 44
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "0 16px"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/location.svg",
    alt: "",
    width: 18,
    height: 18
  }), /*#__PURE__*/React.createElement("input", {
    placeholder: "Location",
    style: {
      border: "none",
      outline: "none",
      fontFamily: "var(--font-body)",
      fontSize: 15,
      fontWeight: 500,
      width: "100%",
      height: 44
    }
  })), /*#__PURE__*/React.createElement(Button, {
    color: "primary",
    onClick: onSearch,
    style: {
      flexShrink: 0
    }
  }, "Search jobs")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: 12,
      justifyContent: "center",
      marginTop: 36
    }
  }, skills.map((s, idx) => /*#__PURE__*/React.createElement("span", {
    key: s,
    onClick: onSearch,
    style: {
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(SkillTag, {
    variant: idx === 0 ? "pill-primary" : "pill-secondary"
  }, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 48,
      justifyContent: "center",
      marginTop: 48,
      fontFamily: "var(--font-body)",
      fontSize: 16
    }
  }, [["2,400+", "vetted engineers"], ["580+", "open roles"], ["92%", "retention rate"]].map(([n, l]) => /*#__PURE__*/React.createElement("div", {
    key: l
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700
    }
  }, n), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: 0.85
    }
  }, l))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 12,
      background: "var(--red-500)"
    }
  }));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/HomeSections.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Home content below the hero + shared footer.
function LatestJobs({
  onViewAll
}) {
  const {
    JobCard,
    Button
  } = window.CastilliansDesignSystem_2b3fd3;
  const [saved, setSaved] = React.useState({});
  const jobs = window.SAMPLE_JOBS.slice(0, 3);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1280,
      margin: "0 auto",
      padding: "80px 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 36,
      fontWeight: 700,
      margin: "0 0 6px",
      color: "var(--ink-900)"
    }
  }, "Latest remote jobs"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 16,
      color: "var(--gray-700)",
      margin: 0
    }
  }, "Hand-picked roles from vetted teams")), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    color: "secondary",
    onClick: onViewAll
  }, "View all jobs")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 24
    }
  }, jobs.map((j, idx) => /*#__PURE__*/React.createElement(JobCard, _extends({
    key: idx
  }, j, {
    iconBase: "../../",
    saved: !!saved[idx],
    onSave: () => setSaved(s => ({
      ...s,
      [idx]: !s[idx]
    }))
  })))));
}
window.LatestJobs = LatestJobs;
function MktFooter() {
  const cols = [["For Engineers", ["Find work", "Get vetted", "Job insights", "Salary benchmark"]], ["For Companies", ["Hire talent", "Engage engineers", "How it works", "Book a demo"]], ["Company", ["About", "Our people", "Vetting process", "Blog"]]];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--ink-900)",
      color: "#fff",
      padding: "64px 40px 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-mark.png",
    alt: "Castillians",
    style: {
      height: 32,
      marginBottom: 16
    }
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      lineHeight: "150%",
      opacity: 0.7,
      maxWidth: 260
    }
  }, "The remote talent network connecting companies with rigorously vetted software engineers.")), cols.map(([h, items]) => /*#__PURE__*/React.createElement("div", {
    key: h
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 15,
      fontWeight: 700,
      margin: "0 0 16px"
    }
  }, h), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "#fff",
      opacity: 0.7,
      textDecoration: "none"
    }
  }, it))))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: "40px auto 0",
      paddingTop: 24,
      borderTop: "1px solid rgba(255,255,255,.15)",
      display: "flex",
      justifyContent: "space-between",
      fontFamily: "var(--font-body)",
      fontSize: 13,
      opacity: 0.6
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Castillians. All rights reserved."), /*#__PURE__*/React.createElement("span", null, "Privacy \xB7 Terms \xB7 Cookies")));
}
window.MktFooter = MktFooter;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/HomeSections.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/JobData.js
try { (() => {
// Sample job data used across the marketing kit.
window.SAMPLE_JOBS = [{
  title: "Senior Backend Engineer",
  jobTitle: "Backend Engineer",
  seniority: "Senior",
  skills: ["Node.js", "PostgreSQL", "AWS"],
  status: "Open",
  wfa: true
}, {
  title: "React Frontend Engineer",
  jobTitle: "Frontend Engineer",
  seniority: "Mid",
  skills: ["React", "TypeScript", "GraphQL"],
  status: "Open",
  wfa: true
}, {
  title: "DevOps / Platform Engineer",
  jobTitle: "Platform Engineer",
  seniority: "Senior",
  skills: ["Kubernetes", "Terraform", "GCP"],
  status: "Ongoing",
  wfa: false
}, {
  title: "Data Engineer",
  jobTitle: "Data Engineer",
  seniority: "Mid",
  skills: ["Python", "Airflow", "Snowflake"],
  status: "Open",
  wfa: true
}, {
  title: "Mobile Engineer (iOS)",
  jobTitle: "Mobile Engineer",
  seniority: "Senior",
  skills: ["Swift", "SwiftUI", "Combine"],
  status: "Open",
  wfa: false
}, {
  title: "Full-Stack Engineer",
  jobTitle: "Full-Stack Engineer",
  seniority: "Mid",
  skills: ["Vue", "Node.js", "MongoDB"],
  status: "Ongoing",
  wfa: true
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/JobData.js", error: String((e && e.message) || e) }); }

// ui_kits/marketing/JobsListing.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Jobs listing screen — filter rail + result grid + pagination.
function JobsListing() {
  const {
    JobCard,
    Select,
    Checkbox,
    SkillTag,
    Pagination,
    Button
  } = window.CastilliansDesignSystem_2b3fd3;
  const jobs = window.SAMPLE_JOBS;
  const [page, setPage] = React.useState(1);
  const [saved, setSaved] = React.useState({});
  const [wfaOnly, setWfaOnly] = React.useState(false);
  const shown = wfaOnly ? jobs.filter(j => j.wfa) : jobs;
  const filterHead = {
    fontFamily: "var(--font-display)",
    fontSize: 16,
    fontWeight: 700,
    margin: "0 0 12px",
    color: "var(--ink-900)"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--gray-50)",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1280,
      margin: "0 auto",
      padding: "40px"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 42,
      fontWeight: 700,
      margin: "0 0 6px",
      color: "var(--ink-900)"
    }
  }, "Remote engineering jobs"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 16,
      color: "var(--gray-700)",
      margin: "0 0 32px"
    }
  }, shown.length, " vetted roles matching your profile"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "260px 1fr",
      gap: 28,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("aside", {
    style: {
      background: "#fff",
      border: "2px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: 24,
      position: "sticky",
      top: 100
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: filterHead
  }, "Filters"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(Select, {
    label: "Seniority",
    placeholder: "Any seniority",
    options: ["Junior", "Mid", "Senior", "Lead"]
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Role",
    placeholder: "Any role",
    options: ["Backend", "Frontend", "Full-Stack", "DevOps", "Data", "Mobile"]
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 16,
      fontWeight: 500,
      margin: "0 0 10px"
    }
  }, "Work style"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Checkbox, {
    checked: wfaOnly,
    onChange: e => setWfaOnly(e.target.checked),
    label: "Work from anywhere"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Full-time"
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Contract"
  }))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 8,
      flexWrap: "wrap"
    }
  }, ["All", "Backend", "Frontend", "DevOps"].map((t, i) => /*#__PURE__*/React.createElement(SkillTag, {
    key: t,
    variant: i === 0 ? "pill-primary" : "pill-secondary"
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      width: 180
    }
  }, /*#__PURE__*/React.createElement(Select, {
    placeholder: "Sort: Newest",
    options: ["Newest", "Most relevant", "Salary"]
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(2, 1fr)",
      gap: 20
    }
  }, shown.map((j, idx) => /*#__PURE__*/React.createElement(JobCard, _extends({
    key: idx
  }, j, {
    iconBase: "../../",
    saved: !!saved[idx],
    onSave: () => setSaved(s => ({
      ...s,
      [idx]: !s[idx]
    }))
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement(Pagination, {
    page: page,
    pageCount: 6,
    onChange: setPage
  }))))));
}
window.JobsListing = JobsListing;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/JobsListing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/PortalShell.jsx
try { (() => {
// Engineer portal shell — top bar with logo, nav tabs, notifications, avatar menu.
function PortalTopbar({
  tab,
  onTab
}) {
  const {
    Avatar
  } = window.CastilliansDesignSystem_2b3fd3;
  const tabs = ["Dashboard", "Saved jobs", "Applications"];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      background: "#fff",
      borderBottom: "1px solid var(--border)",
      position: "sticky",
      top: 0,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "0 32px",
      height: 72,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 40
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo.svg",
    alt: "Castillians",
    style: {
      height: 28
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 4
    }
  }, tabs.map(t => {
    const active = t === tab;
    return /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: () => onTab(t),
      style: {
        background: "none",
        border: "none",
        cursor: "pointer",
        padding: "26px 14px",
        fontFamily: "var(--font-body)",
        fontSize: 15,
        fontWeight: active ? 700 : 500,
        color: "var(--ink-900)",
        borderBottom: active ? "3px solid var(--ink-900)" : "3px solid transparent"
      }
    }, t);
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("button", {
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      position: "relative",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/bell.svg",
    alt: "Notifications",
    width: 22,
    height: 22
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -2,
      right: -2,
      width: 8,
      height: 8,
      background: "var(--red-500)",
      borderRadius: "50%"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 8,
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Maria Borg",
    size: 36
  }), /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "6",
    viewBox: "0 0 10 6",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 1l4 4 4-4",
    stroke: "var(--ink-900)",
    strokeWidth: "1.5",
    strokeLinecap: "round"
  }))))));
}
window.PortalTopbar = PortalTopbar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/PortalShell.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portal/Screens.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Engineer dashboard, saved jobs, and applications screens.
function StatCard({
  label,
  value,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      border: "2px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: 13,
      fontWeight: 600,
      color: "var(--gray-700)"
    }
  }, label), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "8px 0 0",
      fontFamily: "var(--font-display)",
      fontSize: 32,
      fontWeight: 700,
      color: "var(--ink-900)"
    }
  }, value), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "4px 0 0",
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--gray-500)"
    }
  }, sub));
}
function Dashboard({
  onToast
}) {
  const {
    Avatar,
    ScoreRing,
    StatusBadge,
    Button,
    Card
  } = window.CastilliansDesignSystem_2b3fd3;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink-900)",
      color: "#fff"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "40px 32px 56px"
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-body)",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 1,
      opacity: 0.7
    }
  }, "ENGINEER ACCOUNT"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 20,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: "Maria Borg",
    size: 64
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: 34,
      fontWeight: 700
    }
  }, "Welcome back, Maria"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(StatusBadge, {
    variant: "success"
  }, "\u2713 Vetted"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      opacity: 0.85
    }
  }, "\u25CF Open to work")))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "-32px auto 0",
      padding: "0 32px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr 1.2fr",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Profile views",
    value: "248",
    sub: "+18% this month"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Active applications",
    value: "5",
    sub: "2 in interview"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Saved jobs",
    value: "12"
  }), /*#__PURE__*/React.createElement(Card, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement(ScoreRing, {
    score: 82,
    label: "Vetting",
    size: 92
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: 17,
      fontWeight: 700
    }
  }, "Great standing"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "6px 0 12px",
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--gray-700)"
    }
  }, "Boost your score with a coding challenge."), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    color: "primary",
    onClick: () => onToast()
  }, "Take challenge")))), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 24,
      fontWeight: 700,
      margin: "44px 0 20px",
      color: "var(--ink-900)"
    }
  }, "Recommended for you"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(SavedJobsGrid, {
    limit: 3
  }))));
}
function SavedJobsGrid({
  limit
}) {
  const {
    JobCard
  } = window.CastilliansDesignSystem_2b3fd3;
  const [saved, setSaved] = React.useState({
    0: true,
    1: true
  });
  const jobs = window.SAMPLE_JOBS.slice(0, limit || window.SAMPLE_JOBS.length);
  return /*#__PURE__*/React.createElement(React.Fragment, null, jobs.map((j, idx) => /*#__PURE__*/React.createElement(JobCard, _extends({
    key: idx
  }, j, {
    iconBase: "../../",
    saved: saved[idx] !== false,
    onSave: () => setSaved(s => ({
      ...s,
      [idx]: s[idx] === false
    }))
  }))));
}
function SavedJobs() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "40px 32px 56px"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 32,
      fontWeight: 700,
      margin: "0 0 24px",
      color: "var(--ink-900)"
    }
  }, "Saved jobs"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(SavedJobsGrid, null)));
}
function Applications() {
  const {
    StatusBadge
  } = window.CastilliansDesignSystem_2b3fd3;
  const rows = [["Senior Backend Engineer", "Fintech Co.", "Interview", "success"], ["React Frontend Engineer", "Nimbus Labs", "In review", "warning"], ["Data Engineer", "Helios", "Applied", "neutral"], ["DevOps Engineer", "Cirrus", "Closed", "danger"]];
  const th = {
    textAlign: "left",
    fontFamily: "var(--font-body)",
    fontSize: 13,
    fontWeight: 700,
    color: "var(--gray-700)",
    padding: "0 16px 14px"
  };
  const td = {
    fontFamily: "var(--font-body)",
    fontSize: 14,
    fontWeight: 500,
    color: "var(--ink-900)",
    padding: "22px 16px"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: "0 auto",
      padding: "40px 32px 56px"
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 32,
      fontWeight: 700,
      margin: "0 0 24px",
      color: "var(--ink-900)"
    }
  }, "Applications"), /*#__PURE__*/React.createElement("table", {
    style: {
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: "0 12px"
    }
  }, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Role"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Company"), /*#__PURE__*/React.createElement("th", {
    style: th
  }, "Applied"), /*#__PURE__*/React.createElement("th", {
    style: {
      ...th,
      textAlign: "center"
    }
  }, "Status"))), /*#__PURE__*/React.createElement("tbody", null, rows.map((r, i) => /*#__PURE__*/React.createElement("tr", {
    key: i,
    style: {
      background: "#fff",
      outline: "2px solid var(--gray-50)"
    }
  }, /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      fontWeight: 600,
      borderRadius: "16px 0 0 16px"
    }
  }, r[0]), /*#__PURE__*/React.createElement("td", {
    style: td
  }, r[1]), /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      color: "var(--gray-700)"
    }
  }, ["2 days ago", "5 days ago", "1 week ago", "2 weeks ago"][i]), /*#__PURE__*/React.createElement("td", {
    style: {
      ...td,
      textAlign: "center",
      borderRadius: "0 16px 16px 0"
    }
  }, /*#__PURE__*/React.createElement(StatusBadge, {
    variant: r[3]
  }, r[2])))))));
}
window.Dashboard = Dashboard;
window.SavedJobs = SavedJobs;
window.Applications = Applications;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portal/Screens.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Card = __ds_scope.Card;

__ds_ns.JobCard = __ds_scope.JobCard;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.ScoreRing = __ds_scope.ScoreRing;

__ds_ns.SkillTag = __ds_scope.SkillTag;

__ds_ns.StatusBadge = __ds_scope.StatusBadge;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SSOButton = __ds_scope.SSOButton;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Pagination = __ds_scope.Pagination;

})();
