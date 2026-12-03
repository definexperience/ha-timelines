import { i as Ti, n as te, r as P, a as Ei, A as R, b as A, e as Ii, f as D, h as J, j as me, k as ge, G as N, s as U, l as Ue, g as Ie, c as Ge, t as lt, d as Si, m as At } from "./chunks/model-D1uK9CSs.js";
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ct = (t, n, o) => (o.configurable = !0, o.enumerable = !0, Reflect.decorate && typeof n != "object" && Object.defineProperty(t, n, o), o);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function St(t, n) {
  return (o, c, r) => {
    const l = (p) => p.renderRoot?.querySelector(t) ?? null;
    return Ct(o, c, { get() {
      return l(this);
    } });
  };
}
function Tt(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var B = {}, Ke = {}, pe = {}, Oi;
function Le() {
  if (Oi) return pe;
  Oi = 1;
  function t(p) {
    return typeof p > "u" || p === null;
  }
  function n(p) {
    return typeof p == "object" && p !== null;
  }
  function o(p) {
    return Array.isArray(p) ? p : t(p) ? [] : [p];
  }
  function c(p, a) {
    if (a) {
      const f = Object.keys(a);
      for (let s = 0, u = f.length; s < u; s += 1) {
        const b = f[s];
        p[b] = a[b];
      }
    }
    return p;
  }
  function r(p, a) {
    let f = "";
    for (let s = 0; s < a; s += 1)
      f += p;
    return f;
  }
  function l(p) {
    return p === 0 && Number.NEGATIVE_INFINITY === 1 / p;
  }
  return pe.isNothing = t, pe.isObject = n, pe.toArray = o, pe.repeat = r, pe.isNegativeZero = l, pe.extend = c, pe;
}
var oi, Mi;
function Oe() {
  if (Mi) return oi;
  Mi = 1;
  function t(o, c) {
    let r = "";
    const l = o.reason || "(unknown reason)";
    return o.mark ? (o.mark.name && (r += 'in "' + o.mark.name + '" '), r += "(" + (o.mark.line + 1) + ":" + (o.mark.column + 1) + ")", !c && o.mark.snippet && (r += `

` + o.mark.snippet), l + " " + r) : l;
  }
  function n(o, c) {
    Error.call(this), this.name = "YAMLException", this.reason = o, this.mark = c, this.message = t(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
  }
  return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n.prototype.toString = function(c) {
    return this.name + ": " + t(this, c);
  }, oi = n, oi;
}
var li, Ri;
function Et() {
  if (Ri) return li;
  Ri = 1;
  const t = Le();
  function n(r, l, p, a, f) {
    let s = "", u = "";
    const b = Math.floor(f / 2) - 1;
    return a - l > b && (s = " ... ", l = a - b + s.length), p - a > b && (u = " ...", p = a + b - u.length), {
      str: s + r.slice(l, p).replace(/\t/g, "→") + u,
      pos: a - l + s.length
      // relative position
    };
  }
  function o(r, l) {
    return t.repeat(" ", l - r.length) + r;
  }
  function c(r, l) {
    if (l = Object.create(l || null), !r.buffer) return null;
    l.maxLength || (l.maxLength = 79), typeof l.indent != "number" && (l.indent = 1), typeof l.linesBefore != "number" && (l.linesBefore = 3), typeof l.linesAfter != "number" && (l.linesAfter = 2);
    const p = /\r?\n|\r|\0/g, a = [0], f = [];
    let s, u = -1;
    for (; s = p.exec(r.buffer); )
      f.push(s.index), a.push(s.index + s[0].length), r.position <= s.index && u < 0 && (u = a.length - 2);
    u < 0 && (u = a.length - 1);
    let b = "";
    const E = Math.min(r.line + l.linesAfter, f.length).toString().length, M = l.maxLength - (l.indent + E + 3);
    for (let F = 1; F <= l.linesBefore && !(u - F < 0); F++) {
      const Q = n(
        r.buffer,
        a[u - F],
        f[u - F],
        r.position - (a[u] - a[u - F]),
        M
      );
      b = t.repeat(" ", l.indent) + o((r.line - F + 1).toString(), E) + " | " + Q.str + `
` + b;
    }
    const le = n(r.buffer, a[u], f[u], r.position, M);
    b += t.repeat(" ", l.indent) + o((r.line + 1).toString(), E) + " | " + le.str + `
`, b += t.repeat("-", l.indent + E + 3 + le.pos) + `^
`;
    for (let F = 1; F <= l.linesAfter && !(u + F >= f.length); F++) {
      const Q = n(
        r.buffer,
        a[u + F],
        f[u + F],
        r.position - (a[u] - a[u + F]),
        M
      );
      b += t.repeat(" ", l.indent) + o((r.line + F + 1).toString(), E) + " | " + Q.str + `
`;
    }
    return b.replace(/\n$/, "");
  }
  return li = c, li;
}
var si, Ni;
function K() {
  if (Ni) return si;
  Ni = 1;
  const t = Oe(), n = [
    "kind",
    "multi",
    "resolve",
    "construct",
    "instanceOf",
    "predicate",
    "represent",
    "representName",
    "defaultStyle",
    "styleAliases"
  ], o = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function c(l) {
    const p = {};
    return l !== null && Object.keys(l).forEach(function(a) {
      l[a].forEach(function(f) {
        p[String(f)] = a;
      });
    }), p;
  }
  function r(l, p) {
    if (p = p || {}, Object.keys(p).forEach(function(a) {
      if (n.indexOf(a) === -1)
        throw new t('Unknown option "' + a + '" is met in definition of "' + l + '" YAML type.');
    }), this.options = p, this.tag = l, this.kind = p.kind || null, this.resolve = p.resolve || function() {
      return !0;
    }, this.construct = p.construct || function(a) {
      return a;
    }, this.instanceOf = p.instanceOf || null, this.predicate = p.predicate || null, this.represent = p.represent || null, this.representName = p.representName || null, this.defaultStyle = p.defaultStyle || null, this.multi = p.multi || !1, this.styleAliases = c(p.styleAliases || null), o.indexOf(this.kind) === -1)
      throw new t('Unknown kind "' + this.kind + '" is specified for "' + l + '" YAML type.');
  }
  return si = r, si;
}
var ai, Di;
function st() {
  if (Di) return ai;
  Di = 1;
  const t = Oe(), n = K();
  function o(l, p) {
    const a = [];
    return l[p].forEach(function(f) {
      let s = a.length;
      a.forEach(function(u, b) {
        u.tag === f.tag && u.kind === f.kind && u.multi === f.multi && (s = b);
      }), a[s] = f;
    }), a;
  }
  function c() {
    const l = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: {
        scalar: [],
        sequence: [],
        mapping: [],
        fallback: []
      }
    };
    function p(a) {
      a.multi ? (l.multi[a.kind].push(a), l.multi.fallback.push(a)) : l[a.kind][a.tag] = l.fallback[a.tag] = a;
    }
    for (let a = 0, f = arguments.length; a < f; a += 1)
      arguments[a].forEach(p);
    return l;
  }
  function r(l) {
    return this.extend(l);
  }
  return r.prototype.extend = function(p) {
    let a = [], f = [];
    if (p instanceof n)
      f.push(p);
    else if (Array.isArray(p))
      f = f.concat(p);
    else if (p && (Array.isArray(p.implicit) || Array.isArray(p.explicit)))
      p.implicit && (a = a.concat(p.implicit)), p.explicit && (f = f.concat(p.explicit));
    else
      throw new t("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    a.forEach(function(u) {
      if (!(u instanceof n))
        throw new t("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (u.loadKind && u.loadKind !== "scalar")
        throw new t("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (u.multi)
        throw new t("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), f.forEach(function(u) {
      if (!(u instanceof n))
        throw new t("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const s = Object.create(r.prototype);
    return s.implicit = (this.implicit || []).concat(a), s.explicit = (this.explicit || []).concat(f), s.compiledImplicit = o(s, "implicit"), s.compiledExplicit = o(s, "explicit"), s.compiledTypeMap = c(s.compiledImplicit, s.compiledExplicit), s;
  }, ai = r, ai;
}
var ci, Pi;
function at() {
  if (Pi) return ci;
  Pi = 1;
  const t = K();
  return ci = new t("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(n) {
      return n !== null ? n : "";
    }
  }), ci;
}
var ui, Fi;
function ct() {
  if (Fi) return ui;
  Fi = 1;
  const t = K();
  return ui = new t("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(n) {
      return n !== null ? n : [];
    }
  }), ui;
}
var di, Yi;
function ut() {
  if (Yi) return di;
  Yi = 1;
  const t = K();
  return di = new t("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(n) {
      return n !== null ? n : {};
    }
  }), di;
}
var pi, qi;
function dt() {
  if (qi) return pi;
  qi = 1;
  const t = st();
  return pi = new t({
    explicit: [
      at(),
      ct(),
      ut()
    ]
  }), pi;
}
var hi, ji;
function pt() {
  if (ji) return hi;
  ji = 1;
  const t = K();
  function n(r) {
    if (r === null) return !0;
    const l = r.length;
    return l === 1 && r === "~" || l === 4 && (r === "null" || r === "Null" || r === "NULL");
  }
  function o() {
    return null;
  }
  function c(r) {
    return r === null;
  }
  return hi = new t("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: n,
    construct: o,
    predicate: c,
    represent: {
      canonical: function() {
        return "~";
      },
      lowercase: function() {
        return "null";
      },
      uppercase: function() {
        return "NULL";
      },
      camelcase: function() {
        return "Null";
      },
      empty: function() {
        return "";
      }
    },
    defaultStyle: "lowercase"
  }), hi;
}
var fi, Hi;
function ht() {
  if (Hi) return fi;
  Hi = 1;
  const t = K();
  function n(r) {
    if (r === null) return !1;
    const l = r.length;
    return l === 4 && (r === "true" || r === "True" || r === "TRUE") || l === 5 && (r === "false" || r === "False" || r === "FALSE");
  }
  function o(r) {
    return r === "true" || r === "True" || r === "TRUE";
  }
  function c(r) {
    return Object.prototype.toString.call(r) === "[object Boolean]";
  }
  return fi = new t("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: n,
    construct: o,
    predicate: c,
    represent: {
      lowercase: function(r) {
        return r ? "true" : "false";
      },
      uppercase: function(r) {
        return r ? "TRUE" : "FALSE";
      },
      camelcase: function(r) {
        return r ? "True" : "False";
      }
    },
    defaultStyle: "lowercase"
  }), fi;
}
var mi, Bi;
function ft() {
  if (Bi) return mi;
  Bi = 1;
  const t = Le(), n = K();
  function o(s) {
    return s >= 48 && s <= 57 || s >= 65 && s <= 70 || s >= 97 && s <= 102;
  }
  function c(s) {
    return s >= 48 && s <= 55;
  }
  function r(s) {
    return s >= 48 && s <= 57;
  }
  function l(s) {
    if (s === null) return !1;
    const u = s.length;
    let b = 0, E = !1;
    if (!u) return !1;
    let M = s[b];
    if ((M === "-" || M === "+") && (M = s[++b]), M === "0") {
      if (b + 1 === u) return !0;
      if (M = s[++b], M === "b") {
        for (b++; b < u; b++) {
          if (M = s[b], M !== "0" && M !== "1") return !1;
          E = !0;
        }
        return E && isFinite(p(s));
      }
      if (M === "x") {
        for (b++; b < u; b++) {
          if (!o(s.charCodeAt(b))) return !1;
          E = !0;
        }
        return E && isFinite(p(s));
      }
      if (M === "o") {
        for (b++; b < u; b++) {
          if (!c(s.charCodeAt(b))) return !1;
          E = !0;
        }
        return E && isFinite(p(s));
      }
    }
    for (; b < u; b++) {
      if (!r(s.charCodeAt(b)))
        return !1;
      E = !0;
    }
    return E ? isFinite(p(s)) : !1;
  }
  function p(s) {
    let u = s, b = 1, E = u[0];
    if ((E === "-" || E === "+") && (E === "-" && (b = -1), u = u.slice(1), E = u[0]), u === "0") return 0;
    if (E === "0") {
      if (u[1] === "b") return b * parseInt(u.slice(2), 2);
      if (u[1] === "x") return b * parseInt(u.slice(2), 16);
      if (u[1] === "o") return b * parseInt(u.slice(2), 8);
    }
    return b * parseInt(u, 10);
  }
  function a(s) {
    return p(s);
  }
  function f(s) {
    return Object.prototype.toString.call(s) === "[object Number]" && s % 1 === 0 && !t.isNegativeZero(s);
  }
  return mi = new n("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: l,
    construct: a,
    predicate: f,
    represent: {
      binary: function(s) {
        return s >= 0 ? "0b" + s.toString(2) : "-0b" + s.toString(2).slice(1);
      },
      octal: function(s) {
        return s >= 0 ? "0o" + s.toString(8) : "-0o" + s.toString(8).slice(1);
      },
      decimal: function(s) {
        return s.toString(10);
      },
      hexadecimal: function(s) {
        return s >= 0 ? "0x" + s.toString(16).toUpperCase() : "-0x" + s.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), mi;
}
var gi, zi;
function mt() {
  if (zi) return gi;
  zi = 1;
  const t = Le(), n = K(), o = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  ), c = new RegExp(
    "^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function r(s) {
    return s === null || !o.test(s) ? !1 : isFinite(parseFloat(s, 10)) ? !0 : c.test(s);
  }
  function l(s) {
    let u = s.toLowerCase();
    const b = u[0] === "-" ? -1 : 1;
    return "+-".indexOf(u[0]) >= 0 && (u = u.slice(1)), u === ".inf" ? b === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : u === ".nan" ? NaN : b * parseFloat(u, 10);
  }
  const p = /^[-+]?[0-9]+e/;
  function a(s, u) {
    if (isNaN(s))
      switch (u) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    else if (Number.POSITIVE_INFINITY === s)
      switch (u) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    else if (Number.NEGATIVE_INFINITY === s)
      switch (u) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    else if (t.isNegativeZero(s))
      return "-0.0";
    const b = s.toString(10);
    return p.test(b) ? b.replace("e", ".e") : b;
  }
  function f(s) {
    return Object.prototype.toString.call(s) === "[object Number]" && (s % 1 !== 0 || t.isNegativeZero(s));
  }
  return gi = new n("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: r,
    construct: l,
    predicate: f,
    represent: a,
    defaultStyle: "lowercase"
  }), gi;
}
var _i, Ui;
function gt() {
  return Ui || (Ui = 1, _i = dt().extend({
    implicit: [
      pt(),
      ht(),
      ft(),
      mt()
    ]
  })), _i;
}
var bi, Ki;
function _t() {
  return Ki || (Ki = 1, bi = gt()), bi;
}
var yi, Gi;
function bt() {
  if (Gi) return yi;
  Gi = 1;
  const t = K(), n = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  ), o = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function c(p) {
    return p === null ? !1 : n.exec(p) !== null || o.exec(p) !== null;
  }
  function r(p) {
    let a = 0, f = null, s = n.exec(p);
    if (s === null && (s = o.exec(p)), s === null) throw new Error("Date resolve error");
    const u = +s[1], b = +s[2] - 1, E = +s[3];
    if (!s[4])
      return new Date(Date.UTC(u, b, E));
    const M = +s[4], le = +s[5], F = +s[6];
    if (s[7]) {
      for (a = s[7].slice(0, 3); a.length < 3; )
        a += "0";
      a = +a;
    }
    if (s[9]) {
      const he = +s[10], W = +(s[11] || 0);
      f = (he * 60 + W) * 6e4, s[9] === "-" && (f = -f);
    }
    const Q = new Date(Date.UTC(u, b, E, M, le, F, a));
    return f && Q.setTime(Q.getTime() - f), Q;
  }
  function l(p) {
    return p.toISOString();
  }
  return yi = new t("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: c,
    construct: r,
    instanceOf: Date,
    represent: l
  }), yi;
}
var vi, Wi;
function yt() {
  if (Wi) return vi;
  Wi = 1;
  const t = K();
  function n(o) {
    return o === "<<" || o === null;
  }
  return vi = new t("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: n
  }), vi;
}
var xi, Vi;
function vt() {
  if (Vi) return xi;
  Vi = 1;
  const t = K(), n = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function o(p) {
    if (p === null) return !1;
    let a = 0;
    const f = p.length, s = n;
    for (let u = 0; u < f; u++) {
      const b = s.indexOf(p.charAt(u));
      if (!(b > 64)) {
        if (b < 0) return !1;
        a += 6;
      }
    }
    return a % 8 === 0;
  }
  function c(p) {
    const a = p.replace(/[\r\n=]/g, ""), f = a.length, s = n;
    let u = 0;
    const b = [];
    for (let M = 0; M < f; M++)
      M % 4 === 0 && M && (b.push(u >> 16 & 255), b.push(u >> 8 & 255), b.push(u & 255)), u = u << 6 | s.indexOf(a.charAt(M));
    const E = f % 4 * 6;
    return E === 0 ? (b.push(u >> 16 & 255), b.push(u >> 8 & 255), b.push(u & 255)) : E === 18 ? (b.push(u >> 10 & 255), b.push(u >> 2 & 255)) : E === 12 && b.push(u >> 4 & 255), new Uint8Array(b);
  }
  function r(p) {
    let a = "", f = 0;
    const s = p.length, u = n;
    for (let E = 0; E < s; E++)
      E % 3 === 0 && E && (a += u[f >> 18 & 63], a += u[f >> 12 & 63], a += u[f >> 6 & 63], a += u[f & 63]), f = (f << 8) + p[E];
    const b = s % 3;
    return b === 0 ? (a += u[f >> 18 & 63], a += u[f >> 12 & 63], a += u[f >> 6 & 63], a += u[f & 63]) : b === 2 ? (a += u[f >> 10 & 63], a += u[f >> 4 & 63], a += u[f << 2 & 63], a += u[64]) : b === 1 && (a += u[f >> 2 & 63], a += u[f << 4 & 63], a += u[64], a += u[64]), a;
  }
  function l(p) {
    return Object.prototype.toString.call(p) === "[object Uint8Array]";
  }
  return xi = new t("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: o,
    construct: c,
    predicate: l,
    represent: r
  }), xi;
}
var ki, Xi;
function xt() {
  if (Xi) return ki;
  Xi = 1;
  const t = K(), n = Object.prototype.hasOwnProperty, o = Object.prototype.toString;
  function c(l) {
    if (l === null) return !0;
    const p = {}, a = l;
    for (let f = 0, s = a.length; f < s; f += 1) {
      const u = a[f];
      let b = !1;
      if (o.call(u) !== "[object Object]") return !1;
      let E;
      for (E in u)
        if (n.call(u, E))
          if (!b) b = !0;
          else return !1;
      if (!b || n.call(p, E)) return !1;
      Object.defineProperty(p, E, { value: !0 });
    }
    return !0;
  }
  function r(l) {
    return l !== null ? l : [];
  }
  return ki = new t("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: c,
    construct: r
  }), ki;
}
var wi, Zi;
function kt() {
  if (Zi) return wi;
  Zi = 1;
  const t = K(), n = Object.prototype.toString;
  function o(r) {
    if (r === null) return !0;
    const l = r, p = new Array(l.length);
    for (let a = 0, f = l.length; a < f; a += 1) {
      const s = l[a];
      if (n.call(s) !== "[object Object]") return !1;
      const u = Object.keys(s);
      if (u.length !== 1) return !1;
      p[a] = [u[0], s[u[0]]];
    }
    return !0;
  }
  function c(r) {
    if (r === null) return [];
    const l = r, p = new Array(l.length);
    for (let a = 0, f = l.length; a < f; a += 1) {
      const s = l[a], u = Object.keys(s);
      p[a] = [u[0], s[u[0]]];
    }
    return p;
  }
  return wi = new t("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: o,
    construct: c
  }), wi;
}
var $i, Qi;
function wt() {
  if (Qi) return $i;
  Qi = 1;
  const t = K(), n = Object.prototype.hasOwnProperty;
  function o(r) {
    if (r === null) return !0;
    const l = r;
    for (const p in l)
      if (n.call(l, p) && l[p] !== null)
        return !1;
    return !0;
  }
  function c(r) {
    return r !== null ? r : {};
  }
  return $i = new t("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: o,
    construct: c
  }), $i;
}
var Ai, Ji;
function Li() {
  return Ji || (Ji = 1, Ai = _t().extend({
    implicit: [
      bt(),
      yt()
    ],
    explicit: [
      vt(),
      xt(),
      kt(),
      wt()
    ]
  })), Ai;
}
var et;
function It() {
  if (et) return Ke;
  et = 1;
  const t = Le(), n = Oe(), o = Et(), c = Li(), r = Object.prototype.hasOwnProperty, l = 1, p = 2, a = 3, f = 4, s = 1, u = 2, b = 3, E = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, M = /[\x85\u2028\u2029]/, le = /[,\[\]{}]/, F = /^(?:!|!!|![0-9A-Za-z-]+!)$/, Q = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function he(e) {
    return Object.prototype.toString.call(e);
  }
  function W(e) {
    return e === 10 || e === 13;
  }
  function V(e) {
    return e === 9 || e === 32;
  }
  function H(e) {
    return e === 9 || e === 32 || e === 10 || e === 13;
  }
  function se(e) {
    return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
  }
  function Xe(e) {
    if (e >= 48 && e <= 57)
      return e - 48;
    const d = e | 32;
    return d >= 97 && d <= 102 ? d - 97 + 10 : -1;
  }
  function Ze(e) {
    return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
  }
  function Me(e) {
    return e >= 48 && e <= 57 ? e - 48 : -1;
  }
  function ve(e) {
    switch (e) {
      case 48:
        return "\0";
      case 97:
        return "\x07";
      case 98:
        return "\b";
      case 116:
        return "	";
      case 9:
        return "	";
      case 110:
        return `
`;
      case 118:
        return "\v";
      case 102:
        return "\f";
      case 114:
        return "\r";
      case 101:
        return "\x1B";
      case 32:
        return " ";
      case 34:
        return '"';
      case 47:
        return "/";
      case 92:
        return "\\";
      case 78:
        return "";
      case 95:
        return " ";
      case 76:
        return "\u2028";
      case 80:
        return "\u2029";
      default:
        return "";
    }
  }
  function Qe(e) {
    return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(
      (e - 65536 >> 10) + 55296,
      (e - 65536 & 1023) + 56320
    );
  }
  function xe(e, d, y) {
    d === "__proto__" ? Object.defineProperty(e, d, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: y
    }) : e[d] = y;
  }
  const Re = new Array(256), ke = new Array(256);
  for (let e = 0; e < 256; e++)
    Re[e] = ve(e) ? 1 : 0, ke[e] = ve(e);
  function q(e, d) {
    this.input = e, this.filename = d.filename || null, this.schema = d.schema || c, this.onWarning = d.onWarning || null, this.legacy = d.legacy || !1, this.json = d.json || !1, this.listener = d.listener || null, this.maxDepth = typeof d.maxDepth == "number" ? d.maxDepth : 100, this.maxTotalMergeKeys = typeof d.maxTotalMergeKeys == "number" ? d.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function Ne(e, d) {
    const y = {
      name: e.filename,
      buffer: e.input.slice(0, -1),
      // omit trailing \0
      position: e.position,
      line: e.line,
      column: e.position - e.lineStart
    };
    return y.snippet = o(y), new n(d, y);
  }
  function S(e, d) {
    throw Ne(e, d);
  }
  function _e(e, d) {
    e.onWarning && e.onWarning.call(null, Ne(e, d));
  }
  function ne(e, d, y) {
    const v = e.anchorMapTransactions;
    if (v.length !== 0) {
      const g = v[v.length - 1];
      r.call(g, d) || (g[d] = {
        existed: r.call(e.anchorMap, d),
        value: e.anchorMap[d]
      });
    }
    e.anchorMap[d] = y;
  }
  function Je(e) {
    e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  function fe(e) {
    const d = e.anchorMapTransactions.pop(), y = e.anchorMapTransactions;
    if (y.length === 0) return;
    const v = y[y.length - 1], g = Object.keys(d);
    for (let i = 0, h = g.length; i < h; i += 1) {
      const m = g[i];
      r.call(v, m) || (v[m] = d[m]);
    }
  }
  function ei(e) {
    const d = e.anchorMapTransactions.pop(), y = Object.keys(d);
    for (let v = y.length - 1; v >= 0; v -= 1) {
      const g = d[y[v]];
      g.existed ? e.anchorMap[y[v]] = g.value : delete e.anchorMap[y[v]];
    }
  }
  function we(e) {
    return {
      position: e.position,
      line: e.line,
      lineStart: e.lineStart,
      lineIndent: e.lineIndent,
      firstTabInLine: e.firstTabInLine,
      tag: e.tag,
      anchor: e.anchor,
      kind: e.kind,
      result: e.result
    };
  }
  function be(e, d) {
    e.position = d.position, e.line = d.line, e.lineStart = d.lineStart, e.lineIndent = d.lineIndent, e.firstTabInLine = d.firstTabInLine, e.tag = d.tag, e.anchor = d.anchor, e.kind = d.kind, e.result = d.result;
  }
  const De = {
    YAML: function(d, y, v) {
      d.version !== null && S(d, "duplication of %YAML directive"), v.length !== 1 && S(d, "YAML directive accepts exactly one argument");
      const g = /^([0-9]+)\.([0-9]+)$/.exec(v[0]);
      g === null && S(d, "ill-formed argument of the YAML directive");
      const i = parseInt(g[1], 10), h = parseInt(g[2], 10);
      i !== 1 && S(d, "unacceptable YAML version of the document"), d.version = v[0], d.checkLineBreaks = h < 2, h !== 1 && h !== 2 && _e(d, "unsupported YAML version of the document");
    },
    TAG: function(d, y, v) {
      let g;
      v.length !== 2 && S(d, "TAG directive accepts exactly two arguments");
      const i = v[0];
      g = v[1], F.test(i) || S(d, "ill-formed tag handle (first argument) of the TAG directive"), r.call(d.tagMap, i) && S(d, 'there is a previously declared suffix for "' + i + '" tag handle'), Q.test(g) || S(d, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        g = decodeURIComponent(g);
      } catch {
        S(d, "tag prefix is malformed: " + g);
      }
      d.tagMap[i] = g;
    }
  };
  function Z(e, d, y, v) {
    if (d < y) {
      const g = e.input.slice(d, y);
      if (v)
        for (let i = 0, h = g.length; i < h; i += 1) {
          const m = g.charCodeAt(i);
          m === 9 || m >= 32 && m <= 1114111 || S(e, "expected valid JSON character");
        }
      else E.test(g) && S(e, "the stream contains non-printable characters");
      e.result += g;
    }
  }
  function ae(e) {
    e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && S(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
  }
  function $e(e, d, y, v) {
    t.isObject(y) || S(e, "cannot merge mappings; the provided source object is unacceptable"), ae(e);
    const g = Object.keys(y);
    for (let i = 0, h = g.length; i < h; i += 1) {
      const m = g[i];
      ae(e), r.call(d, m) || (xe(d, m, y[m]), v[m] = !0);
    }
  }
  function re(e, d, y, v, g, i, h, m, x) {
    if (Array.isArray(g)) {
      g = Array.prototype.slice.call(g);
      for (let k = 0, w = g.length; k < w; k += 1)
        Array.isArray(g[k]) && S(e, "nested arrays are not supported inside keys"), typeof g == "object" && he(g[k]) === "[object Object]" && (g[k] = "[object Object]");
    }
    if (typeof g == "object" && he(g) === "[object Object]" && (g = "[object Object]"), g = String(g), d === null && (d = {}), v === "tag:yaml.org,2002:merge")
      if (Array.isArray(i)) {
        i.length > 100 && S(e, "abnormal merge sequence size");
        for (let k = 0, w = i.length; k < w; k += 1)
          $e(e, d, i[k], y);
      } else
        $e(e, d, i, y);
    else
      !e.json && !r.call(y, g) && r.call(d, g) && (e.line = h || e.line, e.lineStart = m || e.lineStart, e.position = x || e.position, S(e, "duplicated mapping key")), xe(d, g, i), delete y[g];
    return d;
  }
  function Ae(e) {
    const d = e.input.charCodeAt(e.position);
    d === 10 ? e.position++ : d === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : S(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
  }
  function Y(e, d, y) {
    let v = 0, g = e.input.charCodeAt(e.position);
    for (; g !== 0; ) {
      for (; V(g); )
        g === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), g = e.input.charCodeAt(++e.position);
      if (d && g === 35)
        do
          g = e.input.charCodeAt(++e.position);
        while (g !== 10 && g !== 13 && g !== 0);
      if (W(g))
        for (Ae(e), g = e.input.charCodeAt(e.position), v++, e.lineIndent = 0; g === 32; )
          e.lineIndent++, g = e.input.charCodeAt(++e.position);
      else
        break;
    }
    return y !== -1 && v !== 0 && e.lineIndent < y && _e(e, "deficient indentation"), v;
  }
  function ie(e) {
    let d = e.position, y = e.input.charCodeAt(d);
    return !!((y === 45 || y === 46) && y === e.input.charCodeAt(d + 1) && y === e.input.charCodeAt(d + 2) && (d += 3, y = e.input.charCodeAt(d), y === 0 || H(y)));
  }
  function ye(e, d) {
    d === 1 ? e.result += " " : d > 1 && (e.result += t.repeat(`
`, d - 1));
  }
  function Pe(e, d, y) {
    let v, g, i, h, m, x;
    const k = e.kind, w = e.result;
    let _ = e.input.charCodeAt(e.position);
    if (H(_) || se(_) || _ === 35 || _ === 38 || _ === 42 || _ === 33 || _ === 124 || _ === 62 || _ === 39 || _ === 34 || _ === 37 || _ === 64 || _ === 96)
      return !1;
    if (_ === 63 || _ === 45) {
      const $ = e.input.charCodeAt(e.position + 1);
      if (H($) || y && se($))
        return !1;
    }
    for (e.kind = "scalar", e.result = "", v = g = e.position, i = !1; _ !== 0; ) {
      if (_ === 58) {
        const $ = e.input.charCodeAt(e.position + 1);
        if (H($) || y && se($))
          break;
      } else if (_ === 35) {
        const $ = e.input.charCodeAt(e.position - 1);
        if (H($))
          break;
      } else {
        if (e.position === e.lineStart && ie(e) || y && se(_))
          break;
        if (W(_))
          if (h = e.line, m = e.lineStart, x = e.lineIndent, Y(e, !1, -1), e.lineIndent >= d) {
            i = !0, _ = e.input.charCodeAt(e.position);
            continue;
          } else {
            e.position = g, e.line = h, e.lineStart = m, e.lineIndent = x;
            break;
          }
      }
      i && (Z(e, v, g, !1), ye(e, e.line - h), v = g = e.position, i = !1), V(_) || (g = e.position + 1), _ = e.input.charCodeAt(++e.position);
    }
    return Z(e, v, g, !1), e.result ? !0 : (e.kind = k, e.result = w, !1);
  }
  function Ce(e, d) {
    let y, v, g = e.input.charCodeAt(e.position);
    if (g !== 39)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = v = e.position; (g = e.input.charCodeAt(e.position)) !== 0; )
      if (g === 39)
        if (Z(e, y, e.position, !0), g = e.input.charCodeAt(++e.position), g === 39)
          y = e.position, e.position++, v = e.position;
        else
          return !0;
      else W(g) ? (Z(e, y, v, !0), ye(e, Y(e, !1, d)), y = v = e.position) : e.position === e.lineStart && ie(e) ? S(e, "unexpected end of the document within a single quoted scalar") : (e.position++, V(g) || (v = e.position));
    S(e, "unexpected end of the stream within a single quoted scalar");
  }
  function Fe(e, d) {
    let y, v, g, i = e.input.charCodeAt(e.position);
    if (i !== 34)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = v = e.position; (i = e.input.charCodeAt(e.position)) !== 0; ) {
      if (i === 34)
        return Z(e, y, e.position, !0), e.position++, !0;
      if (i === 92) {
        if (Z(e, y, e.position, !0), i = e.input.charCodeAt(++e.position), W(i))
          Y(e, !1, d);
        else if (i < 256 && Re[i])
          e.result += ke[i], e.position++;
        else if ((g = Ze(i)) > 0) {
          let h = g, m = 0;
          for (; h > 0; h--)
            i = e.input.charCodeAt(++e.position), (g = Xe(i)) >= 0 ? m = (m << 4) + g : S(e, "expected hexadecimal character");
          e.result += Qe(m), e.position++;
        } else
          S(e, "unknown escape sequence");
        y = v = e.position;
      } else W(i) ? (Z(e, y, v, !0), ye(e, Y(e, !1, d)), y = v = e.position) : e.position === e.lineStart && ie(e) ? S(e, "unexpected end of the document within a double quoted scalar") : (e.position++, V(i) || (v = e.position));
    }
    S(e, "unexpected end of the stream within a double quoted scalar");
  }
  function Ye(e, d) {
    let y = !0, v, g, i;
    const h = e.tag;
    let m;
    const x = e.anchor;
    let k, w, _, $;
    const C = /* @__PURE__ */ Object.create(null);
    let T, I, L, O = e.input.charCodeAt(e.position);
    if (O === 91)
      k = 93, $ = !1, m = [];
    else if (O === 123)
      k = 125, $ = !0, m = {};
    else
      return !1;
    for (e.anchor !== null && ne(e, e.anchor, m), O = e.input.charCodeAt(++e.position); O !== 0; ) {
      if (Y(e, !0, d), O = e.input.charCodeAt(e.position), O === k)
        return e.position++, e.tag = h, e.anchor = x, e.kind = $ ? "mapping" : "sequence", e.result = m, !0;
      if (y ? O === 44 && S(e, "expected the node content, but found ','") : S(e, "missed comma between flow collection entries"), I = T = L = null, w = _ = !1, O === 63) {
        const de = e.input.charCodeAt(e.position + 1);
        H(de) && (w = _ = !0, e.position++, Y(e, !0, d));
      }
      v = e.line, g = e.lineStart, i = e.position, ue(e, d, l, !1, !0), I = e.tag, T = e.result, Y(e, !0, d), O = e.input.charCodeAt(e.position), (_ || e.line === v) && O === 58 && (w = !0, O = e.input.charCodeAt(++e.position), Y(e, !0, d), ue(e, d, l, !1, !0), L = e.result), $ ? re(e, m, C, I, T, L, v, g, i) : w ? m.push(re(e, null, C, I, T, L, v, g, i)) : m.push(T), Y(e, !0, d), O = e.input.charCodeAt(e.position), O === 44 ? (y = !0, O = e.input.charCodeAt(++e.position)) : y = !1;
    }
    S(e, "unexpected end of the stream within a flow collection");
  }
  function ce(e, d) {
    let y, v = s, g = !1, i = !1, h = d, m = 0, x = !1, k, w = e.input.charCodeAt(e.position);
    if (w === 124)
      y = !1;
    else if (w === 62)
      y = !0;
    else
      return !1;
    for (e.kind = "scalar", e.result = ""; w !== 0; )
      if (w = e.input.charCodeAt(++e.position), w === 43 || w === 45)
        s === v ? v = w === 43 ? b : u : S(e, "repeat of a chomping mode identifier");
      else if ((k = Me(w)) >= 0)
        k === 0 ? S(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : i ? S(e, "repeat of an indentation width identifier") : (h = d + k - 1, i = !0);
      else
        break;
    if (V(w)) {
      do
        w = e.input.charCodeAt(++e.position);
      while (V(w));
      if (w === 35)
        do
          w = e.input.charCodeAt(++e.position);
        while (!W(w) && w !== 0);
    }
    for (; w !== 0; ) {
      for (Ae(e), e.lineIndent = 0, w = e.input.charCodeAt(e.position); (!i || e.lineIndent < h) && w === 32; )
        e.lineIndent++, w = e.input.charCodeAt(++e.position);
      if (!i && e.lineIndent > h && (h = e.lineIndent), W(w)) {
        m++;
        continue;
      }
      if (!i && h === 0 && S(e, "missing indentation for block scalar"), e.lineIndent < h) {
        v === b ? e.result += t.repeat(`
`, g ? 1 + m : m) : v === s && g && (e.result += `
`);
        break;
      }
      y ? V(w) ? (x = !0, e.result += t.repeat(`
`, g ? 1 + m : m)) : x ? (x = !1, e.result += t.repeat(`
`, m + 1)) : m === 0 ? g && (e.result += " ") : e.result += t.repeat(`
`, m) : e.result += t.repeat(`
`, g ? 1 + m : m), g = !0, i = !0, m = 0;
      const _ = e.position;
      for (; !W(w) && w !== 0; )
        w = e.input.charCodeAt(++e.position);
      Z(e, _, e.position, !1);
    }
    return !0;
  }
  function qe(e, d) {
    const y = e.tag, v = e.anchor, g = [];
    let i = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && ne(e, e.anchor, g);
    let h = e.input.charCodeAt(e.position);
    for (; h !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, S(e, "tab characters must not be used in indentation")), h === 45); ) {
      const m = e.input.charCodeAt(e.position + 1);
      if (!H(m))
        break;
      if (i = !0, e.position++, Y(e, !0, -1) && e.lineIndent <= d) {
        g.push(null), h = e.input.charCodeAt(e.position);
        continue;
      }
      const x = e.line;
      if (ue(e, d, a, !1, !0), g.push(e.result), Y(e, !0, -1), h = e.input.charCodeAt(e.position), (e.line === x || e.lineIndent > d) && h !== 0)
        S(e, "bad indentation of a sequence entry");
      else if (e.lineIndent < d)
        break;
    }
    return i ? (e.tag = y, e.anchor = v, e.kind = "sequence", e.result = g, !0) : !1;
  }
  function je(e, d, y) {
    let v, g, i, h;
    const m = e.tag, x = e.anchor, k = {}, w = /* @__PURE__ */ Object.create(null);
    let _ = null, $ = null, C = null, T = !1, I = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && ne(e, e.anchor, k);
    let L = e.input.charCodeAt(e.position);
    for (; L !== 0; ) {
      !T && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, S(e, "tab characters must not be used in indentation"));
      const O = e.input.charCodeAt(e.position + 1), de = e.line;
      if ((L === 63 || L === 58) && H(O))
        L === 63 ? (T && (re(e, k, w, _, $, null, g, i, h), _ = $ = C = null), I = !0, T = !0, v = !0) : T ? (T = !1, v = !0) : S(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, L = O;
      else {
        if (g = e.line, i = e.lineStart, h = e.position, !ue(e, y, p, !1, !0))
          break;
        if (e.line === de) {
          for (L = e.input.charCodeAt(e.position); V(L); )
            L = e.input.charCodeAt(++e.position);
          if (L === 58)
            L = e.input.charCodeAt(++e.position), H(L) || S(e, "a whitespace character is expected after the key-value separator within a block mapping"), T && (re(e, k, w, _, $, null, g, i, h), _ = $ = C = null), I = !0, T = !1, v = !1, _ = e.tag, $ = e.result;
          else if (I)
            S(e, "can not read an implicit mapping pair; a colon is missed");
          else
            return e.tag = m, e.anchor = x, !0;
        } else if (I)
          S(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return e.tag = m, e.anchor = x, !0;
      }
      if ((e.line === de || e.lineIndent > d) && (T && (g = e.line, i = e.lineStart, h = e.position), ue(e, d, f, !0, v) && (T ? $ = e.result : C = e.result), T || (re(e, k, w, _, $, C, g, i, h), _ = $ = C = null), Y(e, !0, -1), L = e.input.charCodeAt(e.position)), (e.line === de || e.lineIndent > d) && L !== 0)
        S(e, "bad indentation of a mapping entry");
      else if (e.lineIndent < d)
        break;
    }
    return T && re(e, k, w, _, $, null, g, i, h), I && (e.tag = m, e.anchor = x, e.kind = "mapping", e.result = k), I;
  }
  function He(e) {
    let d = !1, y = !1, v, g, i = e.input.charCodeAt(e.position);
    if (i !== 33) return !1;
    e.tag !== null && S(e, "duplication of a tag property"), i = e.input.charCodeAt(++e.position), i === 60 ? (d = !0, i = e.input.charCodeAt(++e.position)) : i === 33 ? (y = !0, v = "!!", i = e.input.charCodeAt(++e.position)) : v = "!";
    let h = e.position;
    if (d) {
      do
        i = e.input.charCodeAt(++e.position);
      while (i !== 0 && i !== 62);
      e.position < e.length ? (g = e.input.slice(h, e.position), i = e.input.charCodeAt(++e.position)) : S(e, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; i !== 0 && !H(i); )
        i === 33 && (y ? S(e, "tag suffix cannot contain exclamation marks") : (v = e.input.slice(h - 1, e.position + 1), F.test(v) || S(e, "named tag handle cannot contain such characters"), y = !0, h = e.position + 1)), i = e.input.charCodeAt(++e.position);
      g = e.input.slice(h, e.position), le.test(g) && S(e, "tag suffix cannot contain flow indicator characters");
    }
    g && !Q.test(g) && S(e, "tag name cannot contain such characters: " + g);
    try {
      g = decodeURIComponent(g);
    } catch {
      S(e, "tag name is malformed: " + g);
    }
    return d ? e.tag = g : r.call(e.tagMap, v) ? e.tag = e.tagMap[v] + g : v === "!" ? e.tag = "!" + g : v === "!!" ? e.tag = "tag:yaml.org,2002:" + g : S(e, 'undeclared tag handle "' + v + '"'), !0;
  }
  function Be(e) {
    let d = e.input.charCodeAt(e.position);
    if (d !== 38) return !1;
    e.anchor !== null && S(e, "duplication of an anchor property"), d = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; d !== 0 && !H(d) && !se(d); )
      d = e.input.charCodeAt(++e.position);
    return e.position === y && S(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(y, e.position), !0;
  }
  function ii(e) {
    let d = e.input.charCodeAt(e.position);
    if (d !== 42) return !1;
    d = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; d !== 0 && !H(d) && !se(d); )
      d = e.input.charCodeAt(++e.position);
    e.position === y && S(e, "name of an alias node must contain at least one character");
    const v = e.input.slice(y, e.position);
    return r.call(e.anchorMap, v) || S(e, 'unidentified alias "' + v + '"'), e.result = e.anchorMap[v], Y(e, !0, -1), !0;
  }
  function ze(e, d, y, v) {
    const g = we(e);
    return Je(e), be(e, d), e.tag = null, e.anchor = null, e.kind = null, e.result = null, je(e, y, v) && e.kind === "mapping" ? (fe(e), !0) : (ei(e), be(e, g), !1);
  }
  function ue(e, d, y, v, g) {
    let i, h, m = 1, x = !1, k = !1, w = null, _, $, C;
    e.depth >= e.maxDepth && S(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
    const T = i = h = f === y || a === y;
    if (v && Y(e, !0, -1) && (x = !0, e.lineIndent > d ? m = 1 : e.lineIndent === d ? m = 0 : e.lineIndent < d && (m = -1)), m === 1)
      for (; ; ) {
        const I = e.input.charCodeAt(e.position), L = we(e);
        if (x && (I === 33 && e.tag !== null || I === 38 && e.anchor !== null) || !He(e) && !Be(e))
          break;
        w === null && (w = L), Y(e, !0, -1) ? (x = !0, h = T, e.lineIndent > d ? m = 1 : e.lineIndent === d ? m = 0 : e.lineIndent < d && (m = -1)) : h = !1;
      }
    if (h && (h = x || g), m === 1 || f === y)
      if (l === y || p === y ? $ = d : $ = d + 1, C = e.position - e.lineStart, m === 1)
        if (h && (qe(e, C) || je(e, C, $)) || Ye(e, $))
          k = !0;
        else {
          const I = e.input.charCodeAt(e.position);
          w !== null && T && !h && I !== 124 && I !== 62 && ze(
            e,
            w,
            w.position - w.lineStart,
            $
          ) || i && ce(e, $) || Ce(e, $) || Fe(e, $) ? k = !0 : ii(e) ? (k = !0, (e.tag !== null || e.anchor !== null) && S(e, "alias node should not have any properties")) : Pe(e, $, l === y) && (k = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && ne(e, e.anchor, e.result);
        }
      else m === 0 && (k = h && qe(e, C));
    if (e.tag === null)
      e.anchor !== null && ne(e, e.anchor, e.result);
    else if (e.tag === "?") {
      e.result !== null && e.kind !== "scalar" && S(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"');
      for (let I = 0, L = e.implicitTypes.length; I < L; I += 1)
        if (_ = e.implicitTypes[I], _.resolve(e.result)) {
          e.result = _.construct(e.result), e.tag = _.tag, e.anchor !== null && ne(e, e.anchor, e.result);
          break;
        }
    } else if (e.tag !== "!") {
      if (r.call(e.typeMap[e.kind || "fallback"], e.tag))
        _ = e.typeMap[e.kind || "fallback"][e.tag];
      else {
        _ = null;
        const I = e.typeMap.multi[e.kind || "fallback"];
        for (let L = 0, O = I.length; L < O; L += 1)
          if (e.tag.slice(0, I[L].tag.length) === I[L].tag) {
            _ = I[L];
            break;
          }
      }
      _ || S(e, "unknown tag !<" + e.tag + ">"), e.result !== null && _.kind !== e.kind && S(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + _.kind + '", not "' + e.kind + '"'), _.resolve(e.result, e.tag) ? (e.result = _.construct(e.result, e.tag), e.anchor !== null && ne(e, e.anchor, e.result)) : S(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
    }
    return e.listener !== null && e.listener("close", e), e.depth -= 1, e.tag !== null || e.anchor !== null || k;
  }
  function ti(e) {
    const d = e.position;
    let y = !1, v;
    for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (v = e.input.charCodeAt(e.position)) !== 0 && (Y(e, !0, -1), v = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || v !== 37)); ) {
      y = !0, v = e.input.charCodeAt(++e.position);
      let g = e.position;
      for (; v !== 0 && !H(v); )
        v = e.input.charCodeAt(++e.position);
      const i = e.input.slice(g, e.position), h = [];
      for (i.length < 1 && S(e, "directive name must not be less than one character in length"); v !== 0; ) {
        for (; V(v); )
          v = e.input.charCodeAt(++e.position);
        if (v === 35) {
          do
            v = e.input.charCodeAt(++e.position);
          while (v !== 0 && !W(v));
          break;
        }
        if (W(v)) break;
        for (g = e.position; v !== 0 && !H(v); )
          v = e.input.charCodeAt(++e.position);
        h.push(e.input.slice(g, e.position));
      }
      v !== 0 && Ae(e), r.call(De, i) ? De[i](e, i, h) : _e(e, 'unknown document directive "' + i + '"');
    }
    if (Y(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, Y(e, !0, -1)) : y && S(e, "directives end mark is expected"), ue(e, e.lineIndent - 1, f, !1, !0), Y(e, !0, -1), e.checkLineBreaks && M.test(e.input.slice(d, e.position)) && _e(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && ie(e)) {
      e.input.charCodeAt(e.position) === 46 && (e.position += 3, Y(e, !0, -1));
      return;
    }
    e.position < e.length - 1 && S(e, "end of the stream or a document separator is expected");
  }
  function Se(e, d) {
    e = String(e), d = d || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
    const y = new q(e, d), v = e.indexOf("\0");
    for (v !== -1 && (y.position = v, S(y, "null byte is not allowed in input")), y.input += "\0"; y.input.charCodeAt(y.position) === 32; )
      y.lineIndent += 1, y.position += 1;
    for (; y.position < y.length - 1; )
      ti(y);
    return y.documents;
  }
  function ni(e, d, y) {
    d !== null && typeof d == "object" && typeof y > "u" && (y = d, d = null);
    const v = Se(e, y);
    if (typeof d != "function")
      return v;
    for (let g = 0, i = v.length; g < i; g += 1)
      d(v[g]);
  }
  function ri(e, d) {
    const y = Se(e, d);
    if (y.length !== 0) {
      if (y.length === 1)
        return y[0];
      throw new n("expected a single document in the stream, but found more");
    }
  }
  return Ke.loadAll = ni, Ke.load = ri, Ke;
}
var Ci = {}, it;
function Lt() {
  if (it) return Ci;
  it = 1;
  const t = Le(), n = Oe(), o = Li(), c = Object.prototype.toString, r = Object.prototype.hasOwnProperty, l = 65279, p = 9, a = 10, f = 13, s = 32, u = 33, b = 34, E = 35, M = 37, le = 38, F = 39, Q = 42, he = 44, W = 45, V = 58, H = 61, se = 62, Xe = 63, Ze = 64, Me = 91, ve = 93, Qe = 96, xe = 123, Re = 124, ke = 125, q = {};
  q[0] = "\\0", q[7] = "\\a", q[8] = "\\b", q[9] = "\\t", q[10] = "\\n", q[11] = "\\v", q[12] = "\\f", q[13] = "\\r", q[27] = "\\e", q[34] = '\\"', q[92] = "\\\\", q[133] = "\\N", q[160] = "\\_", q[8232] = "\\L", q[8233] = "\\P";
  const Ne = [
    "y",
    "Y",
    "yes",
    "Yes",
    "YES",
    "on",
    "On",
    "ON",
    "n",
    "N",
    "no",
    "No",
    "NO",
    "off",
    "Off",
    "OFF"
  ], S = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function _e(i, h) {
    if (h === null) return {};
    const m = {}, x = Object.keys(h);
    for (let k = 0, w = x.length; k < w; k += 1) {
      let _ = x[k], $ = String(h[_]);
      _.slice(0, 2) === "!!" && (_ = "tag:yaml.org,2002:" + _.slice(2));
      const C = i.compiledTypeMap.fallback[_];
      C && r.call(C.styleAliases, $) && ($ = C.styleAliases[$]), m[_] = $;
    }
    return m;
  }
  function ne(i) {
    let h, m;
    const x = i.toString(16).toUpperCase();
    if (i <= 255)
      h = "x", m = 2;
    else if (i <= 65535)
      h = "u", m = 4;
    else if (i <= 4294967295)
      h = "U", m = 8;
    else
      throw new n("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + h + t.repeat("0", m - x.length) + x;
  }
  const Je = 1, fe = 2;
  function ei(i) {
    this.schema = i.schema || o, this.indent = Math.max(1, i.indent || 2), this.noArrayIndent = i.noArrayIndent || !1, this.skipInvalid = i.skipInvalid || !1, this.flowLevel = t.isNothing(i.flowLevel) ? -1 : i.flowLevel, this.styleMap = _e(this.schema, i.styles || null), this.sortKeys = i.sortKeys || !1, this.lineWidth = i.lineWidth || 80, this.noRefs = i.noRefs || !1, this.noCompatMode = i.noCompatMode || !1, this.condenseFlow = i.condenseFlow || !1, this.quotingType = i.quotingType === '"' ? fe : Je, this.forceQuotes = i.forceQuotes || !1, this.replacer = typeof i.replacer == "function" ? i.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function we(i, h) {
    const m = t.repeat(" ", h);
    let x = 0, k = "";
    const w = i.length;
    for (; x < w; ) {
      let _;
      const $ = i.indexOf(`
`, x);
      $ === -1 ? (_ = i.slice(x), x = w) : (_ = i.slice(x, $ + 1), x = $ + 1), _.length && _ !== `
` && (k += m), k += _;
    }
    return k;
  }
  function be(i, h) {
    return `
` + t.repeat(" ", i.indent * h);
  }
  function De(i, h) {
    for (let m = 0, x = i.implicitTypes.length; m < x; m += 1)
      if (i.implicitTypes[m].resolve(h))
        return !0;
    return !1;
  }
  function Z(i) {
    return i === s || i === p;
  }
  function ae(i) {
    return i >= 32 && i <= 126 || i >= 161 && i <= 55295 && i !== 8232 && i !== 8233 || i >= 57344 && i <= 65533 && i !== l || i >= 65536 && i <= 1114111;
  }
  function $e(i) {
    return ae(i) && i !== l && // - b-char
    i !== f && i !== a;
  }
  function re(i, h, m) {
    const x = $e(i), k = x && !Z(i);
    return (
      // ns-plain-safe
      (m ? x : x && // - c-flow-indicator
      i !== he && i !== Me && i !== ve && i !== xe && i !== ke) && // ns-plain-char
      i !== E && // false on '#'
      !(h === V && !k) || // false on ': '
      $e(h) && !Z(h) && i === E || // change to true on '[^ ]#'
      h === V && k
    );
  }
  function Ae(i) {
    return ae(i) && i !== l && !Z(i) && // - s-white
    // - (c-indicator ::=
    // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
    i !== W && i !== Xe && i !== V && i !== he && i !== Me && i !== ve && i !== xe && i !== ke && // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
    i !== E && i !== le && i !== Q && i !== u && i !== Re && i !== H && i !== se && i !== F && i !== b && // | “%” | “@” | “`”)
    i !== M && i !== Ze && i !== Qe;
  }
  function Y(i) {
    return !Z(i) && i !== V;
  }
  function ie(i, h) {
    const m = i.charCodeAt(h);
    let x;
    return m >= 55296 && m <= 56319 && h + 1 < i.length && (x = i.charCodeAt(h + 1), x >= 56320 && x <= 57343) ? (m - 55296) * 1024 + x - 56320 + 65536 : m;
  }
  function ye(i) {
    return /^\n* /.test(i);
  }
  const Pe = 1, Ce = 2, Fe = 3, Ye = 4, ce = 5;
  function qe(i, h, m, x, k, w, _, $) {
    let C, T = 0, I = null, L = !1, O = !1;
    const de = x !== -1;
    let Te = -1, Ee = Ae(ie(i, 0)) && Y(ie(i, i.length - 1));
    if (h || _)
      for (C = 0; C < i.length; T >= 65536 ? C += 2 : C++) {
        if (T = ie(i, C), !ae(T))
          return ce;
        Ee = Ee && re(T, I, $), I = T;
      }
    else {
      for (C = 0; C < i.length; T >= 65536 ? C += 2 : C++) {
        if (T = ie(i, C), T === a)
          L = !0, de && (O = O || // Foldable line = too long, and not more-indented.
          C - Te - 1 > x && i[Te + 1] !== " ", Te = C);
        else if (!ae(T))
          return ce;
        Ee = Ee && re(T, I, $), I = T;
      }
      O = O || de && C - Te - 1 > x && i[Te + 1] !== " ";
    }
    return !L && !O ? Ee && !_ && !k(i) ? Pe : w === fe ? ce : Ce : m > 9 && ye(i) ? ce : _ ? w === fe ? ce : Ce : O ? Ye : Fe;
  }
  function je(i, h, m, x, k) {
    i.dump = (function() {
      if (h.length === 0)
        return i.quotingType === fe ? '""' : "''";
      if (!i.noCompatMode && (Ne.indexOf(h) !== -1 || S.test(h)))
        return i.quotingType === fe ? '"' + h + '"' : "'" + h + "'";
      const w = i.indent * Math.max(1, m), _ = i.lineWidth === -1 ? -1 : Math.max(Math.min(i.lineWidth, 40), i.lineWidth - w), $ = x || // No block styles in flow mode.
      i.flowLevel > -1 && m >= i.flowLevel;
      function C(T) {
        return De(i, T);
      }
      switch (qe(
        h,
        $,
        i.indent,
        _,
        C,
        i.quotingType,
        i.forceQuotes && !x,
        k
      )) {
        case Pe:
          return h;
        case Ce:
          return "'" + h.replace(/'/g, "''") + "'";
        case Fe:
          return "|" + He(h, i.indent) + Be(we(h, w));
        case Ye:
          return ">" + He(h, i.indent) + Be(we(ii(h, _), w));
        case ce:
          return '"' + ue(h) + '"';
        default:
          throw new n("impossible error: invalid scalar style");
      }
    })();
  }
  function He(i, h) {
    const m = ye(i) ? String(h) : "", x = i[i.length - 1] === `
`, w = x && (i[i.length - 2] === `
` || i === `
`) ? "+" : x ? "" : "-";
    return m + w + `
`;
  }
  function Be(i) {
    return i[i.length - 1] === `
` ? i.slice(0, -1) : i;
  }
  function ii(i, h) {
    const m = /(\n+)([^\n]*)/g;
    let x = (function() {
      let $ = i.indexOf(`
`);
      return $ = $ !== -1 ? $ : i.length, m.lastIndex = $, ze(i.slice(0, $), h);
    })(), k = i[0] === `
` || i[0] === " ", w, _;
    for (; _ = m.exec(i); ) {
      const $ = _[1], C = _[2];
      w = C[0] === " ", x += $ + (!k && !w && C !== "" ? `
` : "") + ze(C, h), k = w;
    }
    return x;
  }
  function ze(i, h) {
    if (i === "" || i[0] === " ") return i;
    const m = / [^ ]/g;
    let x, k = 0, w, _ = 0, $ = 0, C = "";
    for (; x = m.exec(i); )
      $ = x.index, $ - k > h && (w = _ > k ? _ : $, C += `
` + i.slice(k, w), k = w + 1), _ = $;
    return C += `
`, i.length - k > h && _ > k ? C += i.slice(k, _) + `
` + i.slice(_ + 1) : C += i.slice(k), C.slice(1);
  }
  function ue(i) {
    let h = "", m = 0;
    for (let x = 0; x < i.length; m >= 65536 ? x += 2 : x++) {
      m = ie(i, x);
      const k = q[m];
      !k && ae(m) ? (h += i[x], m >= 65536 && (h += i[x + 1])) : h += k || ne(m);
    }
    return h;
  }
  function ti(i, h, m) {
    let x = "";
    const k = i.tag;
    for (let w = 0, _ = m.length; w < _; w += 1) {
      let $ = m[w];
      i.replacer && ($ = i.replacer.call(m, String(w), $)), (d(i, h, $, !1, !1) || typeof $ > "u" && d(i, h, null, !1, !1)) && (x !== "" && (x += "," + (i.condenseFlow ? "" : " ")), x += i.dump);
    }
    i.tag = k, i.dump = "[" + x + "]";
  }
  function Se(i, h, m, x) {
    let k = "";
    const w = i.tag;
    for (let _ = 0, $ = m.length; _ < $; _ += 1) {
      let C = m[_];
      i.replacer && (C = i.replacer.call(m, String(_), C)), (d(i, h + 1, C, !0, !0, !1, !0) || typeof C > "u" && d(i, h + 1, null, !0, !0, !1, !0)) && ((!x || k !== "") && (k += be(i, h)), i.dump && a === i.dump.charCodeAt(0) ? k += "-" : k += "- ", k += i.dump);
    }
    i.tag = w, i.dump = k || "[]";
  }
  function ni(i, h, m) {
    let x = "";
    const k = i.tag, w = Object.keys(m);
    for (let _ = 0, $ = w.length; _ < $; _ += 1) {
      let C = "";
      x !== "" && (C += ", "), i.condenseFlow && (C += '"');
      const T = w[_];
      let I = m[T];
      i.replacer && (I = i.replacer.call(m, T, I)), d(i, h, T, !1, !1) && (i.dump.length > 1024 && (C += "? "), C += i.dump + (i.condenseFlow ? '"' : "") + ":" + (i.condenseFlow ? "" : " "), d(i, h, I, !1, !1) && (C += i.dump, x += C));
    }
    i.tag = k, i.dump = "{" + x + "}";
  }
  function ri(i, h, m, x) {
    let k = "";
    const w = i.tag, _ = Object.keys(m);
    if (i.sortKeys === !0)
      _.sort();
    else if (typeof i.sortKeys == "function")
      _.sort(i.sortKeys);
    else if (i.sortKeys)
      throw new n("sortKeys must be a boolean or a function");
    for (let $ = 0, C = _.length; $ < C; $ += 1) {
      let T = "";
      (!x || k !== "") && (T += be(i, h));
      const I = _[$];
      let L = m[I];
      if (i.replacer && (L = i.replacer.call(m, I, L)), !d(i, h + 1, I, !0, !0, !0))
        continue;
      const O = i.tag !== null && i.tag !== "?" || i.dump && i.dump.length > 1024;
      O && (i.dump && a === i.dump.charCodeAt(0) ? T += "?" : T += "? "), T += i.dump, O && (T += be(i, h)), d(i, h + 1, L, !0, O) && (i.dump && a === i.dump.charCodeAt(0) ? T += ":" : T += ": ", T += i.dump, k += T);
    }
    i.tag = w, i.dump = k || "{}";
  }
  function e(i, h, m) {
    const x = m ? i.explicitTypes : i.implicitTypes;
    for (let k = 0, w = x.length; k < w; k += 1) {
      const _ = x[k];
      if ((_.instanceOf || _.predicate) && (!_.instanceOf || typeof h == "object" && h instanceof _.instanceOf) && (!_.predicate || _.predicate(h))) {
        if (m ? _.multi && _.representName ? i.tag = _.representName(h) : i.tag = _.tag : i.tag = "?", _.represent) {
          const $ = i.styleMap[_.tag] || _.defaultStyle;
          let C;
          if (c.call(_.represent) === "[object Function]")
            C = _.represent(h, $);
          else if (r.call(_.represent, $))
            C = _.represent[$](h, $);
          else
            throw new n("!<" + _.tag + '> tag resolver accepts not "' + $ + '" style');
          i.dump = C;
        }
        return !0;
      }
    }
    return !1;
  }
  function d(i, h, m, x, k, w, _) {
    i.tag = null, i.dump = m, e(i, m, !1) || e(i, m, !0);
    const $ = c.call(i.dump), C = x;
    x && (x = i.flowLevel < 0 || i.flowLevel > h);
    const T = $ === "[object Object]" || $ === "[object Array]";
    let I, L;
    if (T && (I = i.duplicates.indexOf(m), L = I !== -1), (i.tag !== null && i.tag !== "?" || L || i.indent !== 2 && h > 0) && (k = !1), L && i.usedDuplicates[I])
      i.dump = "*ref_" + I;
    else {
      if (T && L && !i.usedDuplicates[I] && (i.usedDuplicates[I] = !0), $ === "[object Object]")
        x && Object.keys(i.dump).length !== 0 ? (ri(i, h, i.dump, k), L && (i.dump = "&ref_" + I + i.dump)) : (ni(i, h, i.dump), L && (i.dump = "&ref_" + I + " " + i.dump));
      else if ($ === "[object Array]")
        x && i.dump.length !== 0 ? (i.noArrayIndent && !_ && h > 0 ? Se(i, h - 1, i.dump, k) : Se(i, h, i.dump, k), L && (i.dump = "&ref_" + I + i.dump)) : (ti(i, h, i.dump), L && (i.dump = "&ref_" + I + " " + i.dump));
      else if ($ === "[object String]")
        i.tag !== "?" && je(i, i.dump, h, w, C);
      else {
        if ($ === "[object Undefined]")
          return !1;
        if (i.skipInvalid) return !1;
        throw new n("unacceptable kind of an object to dump " + $);
      }
      if (i.tag !== null && i.tag !== "?") {
        let O = encodeURI(
          i.tag[0] === "!" ? i.tag.slice(1) : i.tag
        ).replace(/!/g, "%21");
        i.tag[0] === "!" ? O = "!" + O : O.slice(0, 18) === "tag:yaml.org,2002:" ? O = "!!" + O.slice(18) : O = "!<" + O + ">", i.dump = O + " " + i.dump;
      }
    }
    return !0;
  }
  function y(i, h) {
    const m = [], x = [];
    v(i, m, x);
    const k = x.length;
    for (let w = 0; w < k; w += 1)
      h.duplicates.push(m[x[w]]);
    h.usedDuplicates = new Array(k);
  }
  function v(i, h, m) {
    if (i !== null && typeof i == "object") {
      const x = h.indexOf(i);
      if (x !== -1)
        m.indexOf(x) === -1 && m.push(x);
      else if (h.push(i), Array.isArray(i))
        for (let k = 0, w = i.length; k < w; k += 1)
          v(i[k], h, m);
      else {
        const k = Object.keys(i);
        for (let w = 0, _ = k.length; w < _; w += 1)
          v(i[k[w]], h, m);
      }
    }
  }
  function g(i, h) {
    h = h || {};
    const m = new ei(h);
    m.noRefs || y(i, m);
    let x = i;
    return m.replacer && (x = m.replacer.call({ "": x }, "", x)), d(m, 0, x, !0, !0) ? m.dump + `
` : "";
  }
  return Ci.dump = g, Ci;
}
var tt;
function Ot() {
  if (tt) return B;
  tt = 1;
  const t = It(), n = Lt();
  function o(c, r) {
    return function() {
      throw new Error("Function yaml." + c + " is removed in js-yaml 4. Use yaml." + r + " instead, which is now safe by default.");
    };
  }
  return B.Type = K(), B.Schema = st(), B.FAILSAFE_SCHEMA = dt(), B.JSON_SCHEMA = gt(), B.CORE_SCHEMA = _t(), B.DEFAULT_SCHEMA = Li(), B.load = t.load, B.loadAll = t.loadAll, B.dump = n.dump, B.YAMLException = Oe(), B.types = {
    binary: vt(),
    float: mt(),
    map: ut(),
    null: pt(),
    pairs: kt(),
    set: wt(),
    timestamp: bt(),
    bool: ht(),
    int: ft(),
    merge: yt(),
    omap: xt(),
    seq: ct(),
    str: at()
  }, B.safeLoad = o("safeLoad", "load"), B.safeLoadAll = o("safeLoadAll", "loadAll"), B.safeDump = o("safeDump", "dump"), B;
}
var Mt = Ot();
const Rt = /* @__PURE__ */ Tt(Mt), {
  Type: Gt,
  Schema: Wt,
  FAILSAFE_SCHEMA: Vt,
  JSON_SCHEMA: Xt,
  CORE_SCHEMA: Zt,
  DEFAULT_SCHEMA: Qt,
  load: $t,
  loadAll: Jt,
  dump: We,
  YAMLException: en,
  types: tn,
  safeLoad: nn,
  safeLoadAll: rn,
  safeDump: on
} = Rt, Nt = (t, n) => `# Example: a 60-second escape-room scene. Times are in milliseconds,
# on the 100 ms grid. Replace the entity ids with your own.
id: ${t}
name: ${n}
duration_ms: 60000
settings:
  loop:
    enabled: false
    count: null          # null = loop forever (when enabled)
  game_clock_ms: 300000  # 5 minutes; remove or set null for no game clock
  on_restart: paused
  reset:
    mode: lane           # lane = run the actions below; restore = back to pre-show state
    actions:
      - action: light.turn_on
        target: { entity_id: light.room }
        data: { brightness_pct: 100 }
lanes:
  - id: lights
    name: Lights
    cues:
      - id: dim
        name: Dim to blue
        start_ms: 0
        action:
          action: light.turn_on
          target: { entity_id: light.room }
          data: { rgb_color: [0, 80, 255], brightness_pct: 30 }
      - id: alarm
        name: Red alarm
        start_ms: 24000
        duration_ms: 6000
        action:
          action: light.turn_on
          target: { entity_id: light.room }
          data: { rgb_color: [255, 0, 0], brightness_pct: 100 }
        end_action:
          action: light.turn_on
          target: { entity_id: light.room }
          data: { rgb_color: [0, 80, 255], brightness_pct: 30 }
  - id: notify
    name: Notifications
    cues:
      - id: hint
        name: Log a hint
        start_ms: 13000
        action:
          action: logbook.log
          data: { name: Timelines, message: "Clue 1 shown" }
gates:
  - id: keypad
    name: Keypad solved
    at_ms: 20000
    triggers:
      - trigger: state
        entity_id: input_boolean.keypad_solved
        to: "on"
    # no timeout_ms: waits forever; use the Go button to pass it by hand
`;
let nt;
const rt = (t, n) => Promise.race([t, new Promise((o, c) => setTimeout(() => c(new Error("timeout")), n))]), Dt = () => customElements.get("ha-automation-action") && customElements.get("ha-automation-trigger") ? Promise.resolve(!0) : (nt ??= (async () => {
  try {
    return await rt(customElements.whenDefined("partial-panel-resolver"), 5e3), await document.createElement("partial-panel-resolver")._getRoutes?.([{ component_name: "config", url_path: "tl-config" }])?.routes?.["tl-config"]?.load?.(), await document.createElement("ha-panel-config")?.routerOptions?.routes?.automation?.load?.(), await rt(
      Promise.all([
        customElements.whenDefined("ha-automation-action"),
        customElements.whenDefined("ha-automation-trigger")
      ]),
      5e3
    ), !0;
  } catch (t) {
    return console.warn("Timelines: HA's action/trigger editors are not available, using YAML.", t), !1;
  }
})(), nt);
var Pt = Object.defineProperty, Ft = Object.getOwnPropertyDescriptor, oe = (t, n, o, c) => {
  for (var r = c > 1 ? void 0 : c ? Ft(n, o) : n, l = t.length - 1, p; l >= 0; l--)
    (p = t[l]) && (r = (c ? p(n, o, r) : p(r)) || r);
  return c && r && Pt(n, o, r), r;
};
let ee = class extends Ei {
  constructor() {
    super(...arguments), this.value = [], this.kind = "action", this.label = "", this._haReady = !1, this._yaml = !1, this._text = "", this._error = "";
  }
  connectedCallback() {
    super.connectedCallback(), Dt().then((t) => this._haReady = t);
  }
  willUpdate(t) {
    t.has("value") && this._yaml && !this._error && (this._text = this.value.length ? We(this.value, { lineWidth: 100, noRefs: !0 }) : "");
  }
  _emit(t) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: t }, bubbles: !0, composed: !0 }));
  }
  _toggleYaml() {
    if (!this._yaml)
      this._text = this.value.length ? We(this.value, { lineWidth: 100, noRefs: !0 }) : "", this._error = "";
    else if (this._error)
      return;
    this._yaml = !this._yaml;
  }
  _onYaml(t) {
    this._text = t.target.value;
    try {
      const n = this._text.trim() ? $t(this._text) : [], o = n == null ? [] : Array.isArray(n) ? n : [n];
      if (!o.every((c) => c && typeof c == "object" && !Array.isArray(c)))
        throw new Error(`Each ${this.kind} must be a mapping`);
      this._error = "", this._emit(o);
    } catch (n) {
      this._error = n.message;
    }
  }
  render() {
    const t = this._haReady && !this._yaml;
    return A`
      <div class="head">
        <span class="label">${this.label}</span>
        ${this._haReady ? A`<button class="link" @click=${this._toggleYaml}>${this._yaml ? "Visual editor" : "Edit in YAML"}</button>` : R}
      </div>
      ${t ? this.kind === "action" ? A`<ha-automation-action
              .hass=${this.hass}
              .actions=${this.value}
              @value-changed=${(n) => {
      n.stopPropagation(), this._emit(n.detail.value);
    }}
            ></ha-automation-action>` : A`<ha-automation-trigger
              .hass=${this.hass}
              .triggers=${this.value}
              @value-changed=${(n) => {
      n.stopPropagation(), this._emit(n.detail.value);
    }}
            ></ha-automation-trigger>` : A`<textarea
              spellcheck="false"
              .value=${this._yaml ? this._text : this.value.length ? We(this.value, { lineWidth: 100, noRefs: !0 }) : ""}
              @input=${(n) => {
      this._yaml = !0, this._onYaml(n);
    }}
              placeholder=${this.kind === "action" ? `- action: light.turn_on
  target:
    entity_id: light.room` : `- trigger: state
  entity_id: binary_sensor.door
  to: "on"`}
            ></textarea>
            ${this._error ? A`<p class="error">YAML: ${this._error}</p>` : R}`}
    `;
  }
};
ee.styles = Ti`
    :host { display: block; }
    .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
    .label { font-size: 13px; font-weight: 500; color: var(--secondary-text-color); }
    .link { background: none; border: 0; color: var(--primary-color); cursor: pointer; font: inherit; font-size: 13px; padding: 4px; }
    .link[disabled] { color: var(--secondary-text-color); cursor: default; }
    textarea {
      width: 100%; box-sizing: border-box; min-height: 120px; padding: 10px; resize: vertical; border-radius: 8px;
      border: 1px solid var(--divider-color); background: var(--primary-background-color); color: var(--primary-text-color);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.5px; line-height: 1.5;
    }
    .error { color: var(--error-color); font-size: 13px; margin: 4px 0 0; }
  `;
oe([
  te({ attribute: !1 })
], ee.prototype, "hass", 2);
oe([
  te({ attribute: !1 })
], ee.prototype, "value", 2);
oe([
  te()
], ee.prototype, "kind", 2);
oe([
  te()
], ee.prototype, "label", 2);
oe([
  P()
], ee.prototype, "_haReady", 2);
oe([
  P()
], ee.prototype, "_yaml", 2);
oe([
  P()
], ee.prototype, "_text", 2);
oe([
  P()
], ee.prototype, "_error", 2);
ee = oe([
  Ii("tl-config-editor")
], ee);
var Yt = Object.defineProperty, qt = Object.getOwnPropertyDescriptor, G = (t, n, o, c) => {
  for (var r = c > 1 ? void 0 : c ? qt(n, o) : n, l = t.length - 1, p; l >= 0; l--)
    (p = t[l]) && (r = (c ? p(n, o, r) : p(r)) || r);
  return c && r && Yt(n, o, r), r;
};
const ot = ["#f5c451", "#8b9cff", "#4dd0c8", "#e58cf0", "#ff9e7a", "#7fd37f", "#64b5f6", "#f48fb1"], Ve = 168, jt = [100, 500, 1e3], Ht = "M14,3.23V5.29C16.89,6.15 19,8.83 19,12C19,15.17 16.89,17.84 14,18.7V20.77C18,19.86 21,16.28 21,12C21,7.72 18,4.14 14,3.23M16.5,12C16.5,10.23 15.5,8.71 14,7.97V16C15.5,15.29 16.5,13.76 16.5,12M3,9V15H7L12,20V4L7,9H3Z", Bt = "M12,4L9.91,6.09L12,8.18M4.27,3L3,4.27L7.73,9H3V15H7L12,20V13.27L16.25,17.53C15.58,18.04 14.83,18.46 14,18.7V20.77C15.38,20.45 16.63,19.82 17.68,18.96L19.73,21L21,19.73L12,10.73M19,12C19,12.94 18.8,13.82 18.46,14.64L19.97,16.15C20.62,14.91 21,13.5 21,12C21,7.72 18,4.14 14,3.23V5.29C16.89,6.15 19,8.83 19,12M16.5,12C16.5,10.23 15.5,8.71 14,7.97V10.18L16.45,12.63C16.5,12.43 16.5,12.21 16.5,12Z";
let j = class extends Ei {
  constructor() {
    super(...arguments), this.timelineId = "", this.narrow = !1, this._sel = null, this._dirty = !1, this._saving = !1, this._error = "", this._notice = "", this._snap = 500, this._pxPerSec = 0, this._drag = null, this._multi = [], this._clipboard = [], this._undo = [], this._redo = [], this._entityId = null, this._keyHandler = (t) => this._onKey(t), this._beforeUnload = (t) => {
      this._dirty && t.preventDefault();
    }, this._suppressClick = !1;
  }
  connectedCallback() {
    super.connectedCallback(), window.addEventListener("keydown", this._keyHandler), window.addEventListener("beforeunload", this._beforeUnload), this._ticker = window.setInterval(() => {
      this._entity?.attributes.timeline_state === "playing" && this.requestUpdate();
    }, 100), this._load();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.removeEventListener("keydown", this._keyHandler), window.removeEventListener("beforeunload", this._beforeUnload), window.clearInterval(this._ticker);
  }
  /** True when it is fine to leave (no unsaved changes, or the user agreed). */
  canLeave() {
    return !this._dirty || confirm("You have unsaved changes. Leave without saving?");
  }
  // ------------------------------------------------------------------ data
  async _load() {
    if (this.hass)
      try {
        this._tl = await this.hass.callWS({ type: "timelines/get", timeline_id: this.timelineId });
        const t = await this.hass.callWS({ type: "timelines/list" });
        this._entityId = t.find((n) => n.id === this.timelineId)?.entity_id ?? null, this._dirty = !1, this._undo = [], this._redo = [];
      } catch (t) {
        this._error = `Could not open the timeline: ${t.message ?? t}`;
      }
  }
  async _save() {
    if (!(!this.hass || !this._tl)) {
      this._saving = !0;
      try {
        this._tl = await this.hass.callWS({ type: "timelines/save", timeline: this._tl }), this._dirty = !1, this._error = "", this._flash("Saved");
      } catch (t) {
        this._error = `Not saved: ${t.message ?? t}`;
      } finally {
        this._saving = !1;
      }
    }
  }
  _flash(t) {
    this._notice = t, window.setTimeout(() => this._notice === t ? this._notice = "" : void 0, 1800);
  }
  /** Apply a change with undo support. */
  _change(t, n = !0) {
    if (!this._tl) return;
    n && (this._undo.push(JSON.stringify(this._tl)), this._undo.length > 100 && this._undo.shift(), this._redo = []);
    const o = structuredClone(this._tl);
    t(o), this._tl = o, this._dirty = !0;
  }
  _undoStep(t = !1) {
    const n = t ? this._redo : this._undo, o = t ? this._undo : this._redo, c = n.pop();
    !c || !this._tl || (o.push(JSON.stringify(this._tl)), this._tl = JSON.parse(c), this._dirty = !0, this._sel && !this._find(this._sel) && (this._sel = null));
  }
  _onKey(t) {
    const n = t.composedPath().some(
      (c) => c instanceof HTMLElement && (["INPUT", "TEXTAREA", "SELECT"].includes(c.tagName) || c.isContentEditable)
    ), o = t.ctrlKey || t.metaKey;
    o && t.key.toLowerCase() === "s" ? (t.preventDefault(), this._save()) : !n && o && t.key.toLowerCase() === "z" ? (t.preventDefault(), this._undoStep(t.shiftKey)) : !n && o && t.key.toLowerCase() === "y" ? (t.preventDefault(), this._undoStep(!0)) : !n && o && t.key.toLowerCase() === "c" && this._selectedCues().length ? (t.preventDefault(), this._copy()) : !n && o && t.key.toLowerCase() === "v" && this._clipboard.length ? (t.preventDefault(), this._paste()) : !n && (t.key === "Delete" || t.key === "Backspace") && this._sel ? (t.preventDefault(), this._deleteSelected()) : !n && t.key === "Escape" && (this._sel = null, this._multi = []);
  }
  // ------------------------------------------------------------- helpers
  get _entity() {
    return this._entityId ? this.hass?.states[this._entityId] : void 0;
  }
  get _pps() {
    if (this._pxPerSec) return this._pxPerSec;
    const t = (this._tracksEl?.clientWidth ?? 900) - Ve - 24, n = (this._tl?.duration_ms ?? 6e4) / 1e3;
    return D(t / n, 2, 400);
  }
  _x(t) {
    return t / 1e3 * this._pps;
  }
  _positionMs() {
    const t = this._entity;
    if (!t) return 0;
    let n = Number(t.attributes.media_position ?? 0);
    return t.attributes.timeline_state === "playing" && !t.attributes.waiting && t.attributes.media_position_updated_at && (n += (Date.now() - new Date(t.attributes.media_position_updated_at).getTime()) / 1e3), D(n * 1e3, 0, Number(t.attributes.media_duration ?? 0) * 1e3);
  }
  _find(t) {
    if (!(!t || !this._tl))
      return t.kind === "gate" ? this._tl.gates.find((n) => n.id === t.id) : t.kind === "lane" ? this._tl.lanes.find((n) => n.id === t.id) : t.kind === "marker" ? (this._tl.markers ?? []).find((n) => n.id === t.id) : t.kind === "clock" ? (this._tl.clock_cues ?? []).find((n) => n.id === t.id) : this._tl.lanes.find((n) => n.id === t.laneId)?.cues.find((n) => n.id === t.id);
  }
  _laneOf(t, n) {
    return t.lanes.find((o) => o.id === n);
  }
  _ticks() {
    const t = this._tl?.duration_ms ?? 0, n = this._pps, c = ([1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600].find((l) => l * n >= 70) ?? 3600) * 1e3, r = [];
    for (let l = 0; l <= t; l += c) r.push({ ms: l, label: J(l, !1) });
    return r;
  }
  // ------------------------------------------------------------- editing
  _addLane() {
    this._change((t) => {
      const n = me("lane", ge(t));
      t.lanes.push({ id: n, name: `Lane ${t.lanes.length + 1}`, muted: !1, cues: [] }), this._sel = { kind: "lane", id: n };
    });
  }
  _addCue(t, n) {
    this._change((o) => {
      const c = this._laneOf(o, t), r = me("cue", ge(o)), l = D(U(n ?? this._positionMs(), this._snap), 0, o.duration_ms - N);
      c.cues.push({ id: r, name: `Cue ${c.cues.length + 1}`, start_ms: l, action: [], enabled: !0 }), this._sel = { kind: "cue", laneId: t, id: r };
    });
  }
  _addGate() {
    this._change((t) => {
      const n = me("gate", ge(t)), o = D(U(this._positionMs() || t.duration_ms / 2, this._snap), 0, t.duration_ms - N);
      t.gates.push({ id: n, name: `Gate ${t.gates.length + 1}`, at_ms: o, triggers: [], on_timeout: "continue" }), this._sel = { kind: "gate", id: n };
    });
  }
  _deleteSelected() {
    const t = this._sel;
    if (!t) return;
    const n = this._selectedCues();
    if (n.length > 1) {
      this._change((o) => {
        for (const c of n) {
          const r = this._laneOf(o, c.laneId);
          r.cues = r.cues.filter((l) => l.id !== c.id);
        }
      }), this._sel = null, this._multi = [];
      return;
    }
    if (t.kind === "marker")
      this._change((o) => {
        o.markers = o.markers.filter((c) => c.id !== t.id);
        for (const c of o.gates)
          c.timeout_marker === t.id && (c.on_timeout = "continue", delete c.timeout_marker);
      });
    else if (t.kind === "clock")
      this._change((o) => o.clock_cues = o.clock_cues.filter((c) => c.id !== t.id));
    else if (t.kind === "lane") {
      const o = this._tl?.lanes.find((c) => c.id === t.id);
      if (o?.cues.length && !confirm(`Delete lane “${o.name}” and its ${o.cues.length} cues?`)) return;
      this._change((c) => c.lanes = c.lanes.filter((r) => r.id !== t.id));
    } else t.kind === "gate" ? this._change((o) => o.gates = o.gates.filter((c) => c.id !== t.id)) : this._change((o) => {
      const c = this._laneOf(o, t.laneId);
      c.cues = c.cues.filter((r) => r.id !== t.id);
    });
    this._sel = null, this._multi = [];
  }
  /** The selected cues: the multi-selection, or the single selected cue. */
  _selectedCues() {
    return this._multi.length ? this._multi : this._sel?.kind === "cue" ? [{ laneId: this._sel.laneId, id: this._sel.id }] : [];
  }
  _copy() {
    const t = this._tl;
    this._clipboard = this._selectedCues().map((n) => ({ laneId: n.laneId, cue: structuredClone(this._laneOf(t, n.laneId).cues.find((o) => o.id === n.id)) })).filter((n) => n.cue), this._flash(`Copied ${this._clipboard.length} cue${this._clipboard.length === 1 ? "" : "s"}`);
  }
  /** Paste at the playhead (or right after the copied cues), keeping their spacing and lanes. */
  _paste() {
    if (!this._clipboard.length) return;
    const t = Math.min(...this._clipboard.map((l) => l.cue.start_ms)), n = Math.max(...this._clipboard.map((l) => l.cue.start_ms + (l.cue.duration_ms ?? 0))), o = this._positionMs(), c = this._entity && this._entity.attributes.timeline_state === "playing" ? U(o, this._snap) : U(n + 1e3, this._snap), r = [];
    this._change((l) => {
      for (const { laneId: p, cue: a } of this._clipboard) {
        const f = l.lanes.find((b) => b.id === p) ?? l.lanes[0];
        if (!f) return;
        const s = me("cue", ge(l)), u = D(c + (a.start_ms - t), 0, l.duration_ms - (a.duration_ms ?? N));
        f.cues.push({ ...structuredClone(a), id: s, start_ms: u }), r.push({ laneId: f.id, id: s });
      }
    }), this._multi = r.length > 1 ? r : [], r.length && (this._sel = { kind: "cue", ...r[0] }), this._flash(`Pasted ${r.length} cue${r.length === 1 ? "" : "s"}`);
  }
  _addMarker(t) {
    this._change((n) => {
      n.markers ??= [];
      const o = me("marker", ge(n)), c = D(U(t ?? this._positionMs(), this._snap), 0, n.duration_ms - N);
      n.markers.push({ id: o, name: `Marker ${n.markers.length + 1}`, at_ms: c }), this._sel = { kind: "marker", id: o };
    });
  }
  _addClockCue() {
    this._change((t) => {
      t.clock_cues ??= [];
      const n = me("clock", ge(t)), o = t.settings.game_clock_ms ?? 0;
      t.clock_cues.push({ id: n, name: "Time warning", remaining_ms: Math.min(6e5, Math.max(0, o - 1e3)), action: [], enabled: !0 }), this._sel = { kind: "clock", id: n };
    });
  }
  async _seek(t, n) {
    if (!(!this.hass || !this._entityId))
      try {
        await this.hass.callService("timelines", "seek", {
          entity_id: this._entityId,
          position: Math.max(0, t) / 1e3,
          chase: n ?? this._tl?.settings.seek_chase ?? !0
        });
      } catch (o) {
        this._error = o.message ?? String(o);
      }
  }
  _rulerClick(t) {
    if (this._suppressClick) return;
    const n = t.currentTarget.getBoundingClientRect();
    this._seek(U((t.clientX - n.left) / this._pps * 1e3, N));
  }
  _duplicateCue() {
    const t = this._sel;
    t?.kind === "cue" && this._change((n) => {
      const o = this._laneOf(n, t.laneId), c = o.cues.find((a) => a.id === t.id), r = me("cue", ge(n)), l = c.duration_ms ?? 1e3, p = D(c.start_ms + l, 0, n.duration_ms - (c.duration_ms ?? N));
      o.cues.push({ ...structuredClone(c), id: r, name: `${c.name} copy`, start_ms: p }), this._sel = { kind: "cue", laneId: t.laneId, id: r };
    });
  }
  _moveLane(t, n) {
    this._change((o) => {
      const c = o.lanes.findIndex((l) => l.id === t), r = c + n;
      r < 0 || r >= o.lanes.length || ([o.lanes[c], o.lanes[r]] = [o.lanes[r], o.lanes[c]]);
    });
  }
  _setDuration(t) {
    const n = D(U(t, N), 1e3, 864e5), o = this._tl;
    (o.lanes.some((r) => r.cues.some((l) => l.start_ms + (l.duration_ms ?? 0) > n || l.start_ms >= n)) || o.gates.some((r) => r.at_ms >= n)) && !confirm("Some cues or gates are past the new end. Move them inside?") || this._change((r) => {
      r.duration_ms = n;
      for (const l of r.lanes)
        for (const p of l.cues)
          p.duration_ms && (p.duration_ms = Math.min(p.duration_ms, n - N)), p.start_ms = D(p.start_ms, 0, n - (p.duration_ms ?? N));
      for (const l of r.gates) l.at_ms = D(l.at_ms, 0, n - N);
    });
  }
  // ------------------------------------------------------------ dragging
  _down(t, n) {
    if (t.button === 0) {
      if (t.stopPropagation(), n.kind === "cue" && n.mode === "move" && (t.shiftKey || t.ctrlKey || t.metaKey)) {
        const o = this._selectedCues(), r = o.some((l) => l.id === n.id) ? o.filter((l) => l.id !== n.id) : [...o, { laneId: n.laneId, id: n.id }];
        this._multi = r.length > 1 ? r : [], this._sel = r.length ? { kind: "cue", ...r[r.length - 1] } : null;
        return;
      }
      if (t.currentTarget.setPointerCapture(t.pointerId), n.kind === "cue") {
        const o = this._multi.some((c) => c.id === n.id);
        if (o || (this._multi = []), this._sel = { kind: "cue", laneId: n.laneId, id: n.id }, o && n.mode === "move") {
          const c = this._tl;
          n.group = Object.fromEntries(
            this._multi.map((r) => [r.id, this._laneOf(c, r.laneId).cues.find((l) => l.id === r.id).start_ms])
          );
        }
        if (n.mode === "move") {
          const c = n.group ? this._multi : [{ laneId: n.laneId, id: n.id }];
          n.origLanes = Object.fromEntries(c.map((r) => [r.id, r.laneId])), n.laneRows = [...this.shadowRoot?.querySelectorAll(".lane[data-lane]") ?? []].map((r) => {
            const l = r.getBoundingClientRect();
            return { id: r.dataset.lane, top: l.top, bottom: l.bottom };
          });
        }
      } else
        this._multi = [], n.kind === "gate" ? this._sel = { kind: "gate", id: n.id } : n.kind === "marker" ? this._sel = { kind: "marker", id: n.id } : this._sel = null;
      this._drag = { ...n, startX: t.clientX, moved: !1 };
    }
  }
  _move(t) {
    const n = this._drag;
    if (!n || !this._tl) return;
    const o = (t.clientX - n.startX) / this._pps * 1e3;
    !n.moved && Math.abs(t.clientX - n.startX) < 3 && !this._laneShift(n, t.clientY) || (n.moved || (this._undo.push(JSON.stringify(this._tl)), this._redo = [], n.moved = !0), this._change((c) => {
      const r = c.duration_ms, l = (a) => D(U(a + o, this._snap), 0, r - N);
      if (n.kind === "gate") {
        c.gates.find((a) => a.id === n.id).at_ms = l(n.orig);
        return;
      }
      if (n.kind === "marker") {
        c.markers.find((a) => a.id === n.id).at_ms = l(n.orig);
        return;
      }
      if (n.kind === "loop-start" || n.kind === "loop-end") {
        const a = c.settings.loop, f = D(U(n.orig + o, this._snap), 0, r);
        n.kind === "loop-start" ? a.start_ms = Math.min(f, (a.end_ms ?? r) - N) : a.end_ms = Math.max(f, (a.start_ms ?? 0) + N);
        return;
      }
      if (n.kind === "cue" && n.mode === "move" && this._moveToLanes(c, n, this._laneShift(n, t.clientY)), n.group) {
        const f = this._multi.map((u) => this._laneOf(c, u.laneId).cues.find((b) => b.id === u.id));
        let s = U(o, this._snap);
        for (const u of f) {
          const b = n.group[u.id];
          s = D(s, -b, r - (u.duration_ms ?? N) - b);
        }
        for (const u of f) u.start_ms = n.group[u.id] + s;
        return;
      }
      const p = this._laneOf(c, n.laneId).cues.find((a) => a.id === n.id);
      n.mode === "resize" ? p.duration_ms = D(U(n.orig + o, this._snap), N, r - p.start_ms) : p.start_ms = D(U(n.orig + o, this._snap), 0, r - (p.duration_ms ?? N));
    }, !1));
  }
  /** How many lanes up (-) or down (+) the pointer is from where the drag started. */
  _laneShift(t, n) {
    if (t.kind !== "cue" || t.mode !== "move" || !t.laneRows?.length || !t.origLanes) return 0;
    const o = t.laneRows;
    let c = o.findIndex((l) => n >= l.top && n < l.bottom);
    c < 0 && (c = n < o[0].top ? 0 : o.length - 1);
    const r = o.findIndex((l) => l.id === t.origLanes[t.id]);
    return r < 0 ? 0 : c - r;
  }
  /** Put the dragged cue(s) on the lane(s) `shift` rows away from where they started. */
  _moveToLanes(t, n, o) {
    const c = t.lanes.map((a) => a.id), r = n.origLanes, l = Object.keys(r);
    for (const a of l) {
      const f = c.indexOf(r[a]);
      o = D(o, -f, c.length - 1 - f);
    }
    for (const a of l) {
      const f = c[c.indexOf(r[a]) + o], s = t.lanes.find((b) => b.cues.some((E) => E.id === a));
      if (!s || s.id === f) continue;
      const u = s.cues.find((b) => b.id === a);
      s.cues = s.cues.filter((b) => b.id !== a), this._laneOf(t, f).cues.push(u);
    }
    const p = (a) => t.lanes.find((f) => f.cues.some((s) => s.id === a)).id;
    n.laneId && (n.laneId = p(n.id)), this._sel?.kind === "cue" && (this._sel = { kind: "cue", id: this._sel.id, laneId: p(this._sel.id) }), this._multi.length && (this._multi = this._multi.map((a) => ({ id: a.id, laneId: p(a.id) })));
  }
  _up() {
    this._drag?.moved && (this._suppressClick = !0, window.setTimeout(() => this._suppressClick = !1, 0)), this._drag = null;
  }
  _laneDblClick(t, n) {
    const o = t.currentTarget.getBoundingClientRect();
    this._addCue(n, (t.clientX - o.left) / this._pps * 1e3);
  }
  // ------------------------------------------------------------- service
  async _call(t, n) {
    if (!(!this.hass || !this._entityId) && !(this._dirty && t === "media_player" && n === "media_play" && this._entity?.state === "idle" && (!confirm("Play uses the last saved version. Save your changes first?") || (await this._save(), this._dirty))))
      try {
        await this.hass.callService(t, n, { entity_id: this._entityId });
      } catch (o) {
        this._error = o.message ?? String(o);
      }
  }
  async _testCue(t) {
    if (this.hass)
      try {
        await this.hass.callWS({ type: "timelines/test_actions", actions: Ue(t.action) }), this._flash(`Tested “${t.name}”`);
      } catch (n) {
        this._error = `Test failed: ${n.message ?? n}`;
      }
  }
  _back() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  // -------------------------------------------------------------- render
  render() {
    const t = this._tl;
    if (!t) return A`<div class="pad">${this._error || "Loading…"}</div>`;
    const n = this._entity, o = n?.attributes.timeline_state ?? "idle", c = !!n?.attributes.waiting;
    return A`
      <div class="header">
        <button class="icon" aria-label="Back to timelines" @click=${this._back}>
          <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <input
          class="title"
          aria-label="Timeline name"
          .value=${t.name}
          @change=${(r) => this._change((l) => l.name = r.target.value.trim() || l.name)}
        />
        <span class="spacer"></span>
        ${this._notice ? A`<span class="notice">${this._notice}</span>` : R}
        <button class="ghost" ?disabled=${!this._undo.length} @click=${() => this._undoStep()} title="Undo (Ctrl+Z)">Undo</button>
        <button class="ghost" ?disabled=${!this._redo.length} @click=${() => this._undoStep(!0)} title="Redo (Ctrl+Shift+Z)">Redo</button>
        <button class="primary" ?disabled=${!this._dirty || this._saving} @click=${this._save} title="Save (Ctrl+S)">
          ${this._saving ? "Saving…" : this._dirty ? "Save" : "Saved"}
        </button>
      </div>

      <div class="transport">
        <button class="primary" @click=${() => this._call("media_player", o === "playing" ? "media_pause" : "media_play")}>
          ${o === "playing" ? "Pause" : o === "paused" ? "Resume" : "Play"}
        </button>
        <button @click=${() => this._call("media_player", "media_stop")}>Stop</button>
        <button @click=${() => this._call("timelines", "reset")}>Reset</button>
        ${c ? A`<button class="go" @click=${() => this._call("timelines", "release_gate")}>Go</button>` : R}
        <span class="mono pos">${J(this._positionMs())} / ${J(t.duration_ms, !1)}</span>
        ${c ? A`<span class="chip waiting">Waiting: ${n?.attributes.waiting_for}${Ie(n) != null ? A` · ${Ge(Ie(n))} then ${lt(n.attributes)}` : R}</span>` : R}
        ${Si(n) != null ? A`<span class="mono">Game clock ${J(Si(n) * 1e3, !1)}</span>` : R}
        <span class="spacer"></span>
        <label class="field">Snap
          <select @change=${(r) => this._snap = Number(r.target.value)}>
            ${jt.map((r) => A`<option value=${r} ?selected=${r === this._snap}>${r / 1e3} s</option>`)}
          </select>
        </label>
        <label class="field">Zoom
          <input type="range" min="0" max="100" .value=${String(this._zoomSlider())}
            @input=${(r) => this._setZoom(Number(r.target.value))} />
        </label>
        <label class="field">On seek
          <select title="What a click on the ruler does with the cues it skips"
            @change=${(r) => this._change((l) => l.settings.seek_chase = r.target.value === "chase")}>
            <option value="chase" ?selected=${t.settings.seek_chase !== !1}>Chase</option>
            <option value="none" ?selected=${t.settings.seek_chase === !1}>Fire nothing</option>
          </select>
        </label>
        <button @click=${this._addLane}>+ Lane</button>
        <button @click=${this._addGate}>+ Gate</button>
        <button @click=${() => this._addMarker()}>+ Marker</button>
      </div>

      ${this._error ? A`<p class="error" role="alert">${this._error} <button class="link" @click=${() => this._error = ""}>Dismiss</button></p>` : R}
      ${n?.attributes.last_error ? A`<p class="error">${n.attributes.last_error}</p>` : R}

      <div class="body ${this.narrow ? "narrow" : ""}">
        <div class="tracks" @pointermove=${this._move} @pointerup=${this._up} @pointercancel=${this._up}>
          ${this._renderTracks(t)}
        </div>
        <aside class="inspector">${this._renderInspector(t)}</aside>
      </div>
    `;
  }
  _zoomSlider() {
    return this._pxPerSec ? Math.round(Math.log(this._pxPerSec / 2) / Math.log(200) * 100) : 0;
  }
  _setZoom(t) {
    this._pxPerSec = t === 0 ? 0 : 2 * Math.pow(200, t / 100);
  }
  _renderTracks(t) {
    const n = this._x(t.duration_ms), o = this._x(this._positionMs()), c = this._entity?.attributes.current_cue, r = this._entity?.attributes.timeline_state !== "idle" && !!this._entity;
    return A`
      <div class="grid" style="width:${Ve + n + 48}px">
        <div class="ruler-row">
          <div class="label-col ruler-corner">
            <label class="field small">Length
              <input class="mono" .value=${J(t.duration_ms, !1)} aria-label="Timeline length (m:ss)"
                @change=${(l) => {
      const [p, a] = l.target.value.split(":").map(Number), f = ((p || 0) * 60 + (a || 0)) * 1e3;
      f > 0 && this._setDuration(f), this.requestUpdate();
    }} />
            </label>
          </div>
          <div class="ruler" style="width:${n}px" title="Click to move the playhead here" @click=${this._rulerClick}>
            ${this._ticks().map((l) => A`<span class="tick" style="left:${this._x(l.ms)}px">${l.label}</span>`)}
            ${this._renderLoopBand(t)}
          </div>
        </div>
        ${A`<div class="marker-row">
              <div class="label-col marker-label">Markers</div>
              <div class="markers" style="width:${n}px" title="Double-click to add a marker here"
                @dblclick=${(l) => {
      const p = l.currentTarget.getBoundingClientRect();
      this._addMarker((l.clientX - p.left) / this._pps * 1e3);
    }}>
                ${t.markers.map((l) => {
      const p = this._sel?.kind === "marker" && this._sel.id === l.id;
      return A`<div class="marker ${p ? "selected" : ""}" role="button" tabindex="0"
                    aria-label="Marker ${l.name} at ${J(l.at_ms)}" style="left:${this._x(l.at_ms)}px"
                    @pointerdown=${(a) => this._down(a, { kind: "marker", id: l.id, mode: "move", orig: l.at_ms })}
                    @dblclick=${(a) => {
        a.stopPropagation(), this._seek(l.at_ms);
      }}
                    @keydown=${(a) => a.key === "Enter" && (this._sel = { kind: "marker", id: l.id })}
                    title="Drag to move, double-click to jump here">${l.name}</div>`;
    })}
                ${(t.markers ?? []).length ? R : A`<span class="hint marker-hint">Double-click to add a marker</span>`}
              </div>
            </div>`}

        ${t.lanes.map((l, p) => {
      const a = ot[p % ot.length], f = this._sel?.kind === "lane" && this._sel.id === l.id;
      return A`
            <div class="lane-row ${l.muted ? "muted" : ""}">
              <div class="label-col lane-label ${f ? "selected" : ""}">
                <button class="lane-select" @click=${() => this._sel = { kind: "lane", id: l.id }}
                  aria-label="Lane ${l.name}">
                  <span class="swatch" style="background:${a}"></span>
                  <span class="lane-name">${l.name}</span>
                  ${l.offset_ms ? A`<span class="tag">${l.offset_ms > 0 ? "+" : ""}${l.offset_ms} ms</span>` : R}
                </button>
                <button class="mute ${l.muted ? "on" : ""}" aria-pressed=${l.muted ? "true" : "false"}
                  aria-label=${l.muted ? `Unmute ${l.name}` : `Mute ${l.name}`}
                  title=${l.muted ? "Muted: its cues don't run. Click to unmute." : "Mute this lane"}
                  @click=${() => this._change((s) => this._laneOf(s, l.id).muted = !l.muted)}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d=${l.muted ? Bt : Ht}/></svg>
                </button>
              </div>
              <div class="lane" data-lane=${l.id} style="width:${n}px" @dblclick=${(s) => this._laneDblClick(s, l.id)}
                title="Double-click to add a cue here">
                ${l.cues.map((s) => {
        const u = this._sel?.kind === "cue" && this._sel.id === s.id || this._multi.some((M) => M.id === s.id), b = r && c === s.name, E = Math.max(this._x(s.duration_ms ?? 0), 64);
        return A`
                    <div class="cue ${u ? "selected" : ""} ${b ? "active" : ""} ${s.enabled ? "" : "disabled"}"
                      role="button" tabindex="0" aria-label="Cue ${s.name} at ${J(s.start_ms)}"
                      style="left:${this._x(s.start_ms)}px;width:${E}px;--c:${a}"
                      @pointerdown=${(M) => this._down(M, { kind: "cue", id: s.id, laneId: l.id, mode: "move", orig: s.start_ms })}
                      @keydown=${(M) => M.key === "Enter" && (this._sel = { kind: "cue", laneId: l.id, id: s.id })}>
                      <div class="cue-name">${s.name}</div>
                      <div class="cue-sub">${At(s.action)}</div>
                      ${s.duration_ms ? A`<div class="resize" title="Drag to change the length"
                            @pointerdown=${(M) => this._down(M, { kind: "cue", id: s.id, laneId: l.id, mode: "resize", orig: s.duration_ms })}></div>` : A`<div class="instant" title="Instant cue"></div>`}
                    </div>`;
      })}
              </div>
            </div>`;
    })}

        <div class="lane-row add-row">
          <div class="label-col"><button class="ghost" @click=${this._addLane}>+ Add lane</button></div>
          <div class="lane empty" style="width:${n}px">
            ${t.lanes.length === 0 ? A`<span class="hint">Add a lane, then double-click in it to place a cue.</span>` : R}
          </div>
        </div>

        <div class="overlay" style="left:${Ve}px;width:${n}px">
          ${t.gates.map((l) => {
      const p = this._sel?.kind === "gate" && this._sel.id === l.id, a = this._entity?.attributes.waiting_for === l.name && this._entity?.attributes.waiting, f = a ? Ie(this._entity) : null, s = f != null ? Ge(f) : l.timeout_ms != null ? Ge(l.timeout_ms / 1e3) : null;
      return A`
              <div class="gate-line ${a ? "waiting" : ""}" style="left:${this._x(l.at_ms)}px"></div>
              <div class="gate-tag ${p ? "selected" : ""} ${a ? "waiting" : ""}" role="button" tabindex="0"
                aria-label="Gate ${l.name} at ${J(l.at_ms)}" style="left:${this._x(l.at_ms)}px"
                @pointerdown=${(u) => this._down(u, { kind: "gate", id: l.id, mode: "move", orig: l.at_ms })}
                @keydown=${(u) => u.key === "Enter" && (this._sel = { kind: "gate", id: l.id })}>
                Wait: ${l.name}${s ? A`<span class="gate-timer ${f != null ? "running" : ""}" title=${f != null ? "Time left before this gate times out" : "Timeout"}>
                      <svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16m0-18a10 10 0 1 1 0 20 10 10 0 0 1 0-20m.5 5v5.25l4.5 2.67-.75 1.23L11 13V7z"/></svg>${s}</span>` : R}
              </div>`;
    })}
          ${this._entity ? A`<div class="playhead" style="left:${o}px"></div>` : R}
        </div>
      </div>
      <p class="hint">Drag cues, gates and markers to move them; drag a cue's right edge to change its length. Double-click a lane to add a cue. Click the ruler to move the playhead. Shift-click selects several cues; Ctrl+C / Ctrl+V copies them; Delete removes the selection.</p>
    `;
  }
  _renderLoopBand(t) {
    const n = t.settings.loop;
    if (!n.enabled || n.start_ms == null || n.end_ms == null) return R;
    const o = this._x(n.start_ms), c = this._x(n.end_ms);
    return A`<div class="loop-band" style="left:${o}px;width:${c - o}px" title="Loop region">
      <div class="loop-handle start" title="Drag to move the loop start"
        @click=${(r) => r.stopPropagation()}
        @pointerdown=${(r) => this._down(r, { kind: "loop-start", id: "loop", mode: "move", orig: n.start_ms })}></div>
      <span class="loop-label">Loop${n.count ? ` ×${n.count}` : ""}</span>
      <div class="loop-handle end" title="Drag to move the loop end"
        @click=${(r) => r.stopPropagation()}
        @pointerdown=${(r) => this._down(r, { kind: "loop-end", id: "loop", mode: "move", orig: n.end_ms })}></div>
    </div>`;
  }
  // ------------------------------------------------------------ inspector
  _renderInspector(t) {
    if (this._multi.length > 1)
      return A`<div class="insp-head"><span class="insp-title">${this._multi.length} cues selected</span>
          <button class="link" @click=${() => {
        this._multi = [], this._sel = null;
      }}>Clear</button></div>
        <p class="muted small">Drag one of them to move them all. Ctrl+C copies them, Ctrl+V pastes after them (or at the playhead while playing).</p>
        <div class="row">
          <button @click=${this._copy}>Copy</button>
          <button ?disabled=${!this._clipboard.length} @click=${this._paste}>Paste</button>
          <button class="danger" @click=${this._deleteSelected}>Delete ${this._multi.length} cues</button>
        </div>`;
    const n = this._find(this._sel);
    if (!this._sel || !n) return this._renderSettings(t);
    const o = this._sel, c = (a) => A`
      <div class="insp-head">
        <span class="insp-title">${a}</span>
        <button class="link" @click=${() => this._sel = null}>Timeline settings</button>
      </div>`;
    if (o.kind === "marker") {
      const a = n, f = (s) => this._change((u) => s(u.markers.find((b) => b.id === a.id)));
      return A`${c("Marker")}
        ${this._text("Name", a.name, (s) => f((u) => u.name = s))}
        ${this._time("At", a.at_ms, (s) => f((u) => u.at_ms = D(s, 0, t.duration_ms - N)))}
        <p class="muted small">Automations can jump here with <span class="mono">timelines.seek</span> and <span class="mono">marker: ${a.name}</span>.</p>
        <div class="row">
          <button @click=${() => this._seek(a.at_ms)}>Go to marker</button>
          <button class="danger" @click=${this._deleteSelected}>Delete marker</button>
        </div>`;
    }
    if (o.kind === "clock") {
      const a = n, f = (u) => this._change((b) => u(b.clock_cues.find((E) => E.id === a.id))), s = t.settings.game_clock_ms ?? 0;
      return A`${c("Game clock cue")}
        ${this._text("Name", a.name, (u) => f((b) => b.name = u))}
        ${this._time("When this much game time is left", a.remaining_ms, (u) => f((b) => b.remaining_ms = D(u, 0, Math.max(0, s - N))))}
        <label class="check"><input type="checkbox" .checked=${a.enabled}
          @change=${(u) => f((b) => b.enabled = u.target.checked)} /> Enabled</label>
        <tl-config-editor .hass=${this.hass} kind="action" label="Action"
          .value=${Ue(a.action)} @value-changed=${(u) => f((b) => b.action = u.detail.value)}></tl-config-editor>
        <div class="row">
          <button @click=${() => this._testCue(a)}>Test now</button>
          <button class="danger" @click=${this._deleteSelected}>Delete</button>
        </div>`;
    }
    if (o.kind === "lane") {
      const a = n, f = t.lanes.indexOf(t.lanes.find((s) => s.id === a.id));
      return A`${c("Lane")}
        ${this._text("Name", a.name, (s) => this._change((u) => this._laneOf(u, a.id).name = s))}
        <label class="check"><input type="checkbox" .checked=${a.muted}
          @change=${(s) => this._change((u) => this._laneOf(u, a.id).muted = s.target.checked)} />
          Muted (its cues don't run)</label>
        <label class="field">Delay offset
          <span class="with-unit"><input type="number" step="10" min="-5000" max="5000" .value=${String(a.offset_ms ?? 0)}
            @change=${(s) => {
        const u = D(Math.round(Number(s.target.value) || 0), -5e3, 5e3);
        this._change((b) => this._laneOf(b, a.id).offset_ms = u);
      }} /> ms</span>
          <span class="muted small">Negative fires this lane's cues earlier, to make up for slow devices (Zigbee often −50 to −100).</span>
        </label>
        <div class="row">
          <button ?disabled=${f === 0} @click=${() => this._moveLane(a.id, -1)}>Move up</button>
          <button ?disabled=${f === t.lanes.length - 1} @click=${() => this._moveLane(a.id, 1)}>Move down</button>
        </div>
        <div class="row">
          <button @click=${() => this._addCue(a.id)}>+ Cue at playhead</button>
          <button class="danger" @click=${this._deleteSelected}>Delete lane</button>
        </div>`;
    }
    if (o.kind === "gate") {
      const a = n, f = (s) => this._change((u) => s(u.gates.find((b) => b.id === a.id)));
      return A`${c("Gate")}
        ${this._text("Name", a.name, (s) => f((u) => u.name = s))}
        ${this._time("At", a.at_ms, (s) => f((u) => u.at_ms = D(s, 0, t.duration_ms - N)))}
        <tl-config-editor .hass=${this.hass} kind="trigger" label="Continue when (any of these triggers)"
          .value=${a.triggers} @value-changed=${(s) => f((u) => u.triggers = s.detail.value)}></tl-config-editor>
        <label class="check"><input type="checkbox" .checked=${a.timeout_ms != null}
          @change=${(s) => f((u) => {
        s.target.checked ? u.timeout_ms = 6e4 : delete u.timeout_ms;
      })} /> Timeout</label>
        ${a.timeout_ms != null ? A`${this._time("Wait at most", a.timeout_ms, (s) => f((u) => u.timeout_ms = Math.max(N, s)))}
              <label class="field">Then
                <select @change=${(s) => f((u) => {
        u.on_timeout = s.target.value, u.on_timeout === "jump" ? u.timeout_marker ??= (t.markers ?? [])[0]?.id : delete u.timeout_marker;
      })}>
                  <option value="continue" ?selected=${a.on_timeout === "continue"}>Continue the show</option>
                  <option value="stop" ?selected=${a.on_timeout === "stop"}>Stop the show</option>
                  <option value="jump" ?selected=${a.on_timeout === "jump"} ?disabled=${!(t.markers ?? []).length}>
                    Jump to a marker${(t.markers ?? []).length ? "" : " (add a marker first)"}
                  </option>
                </select></label>
              ${a.on_timeout === "jump" ? A`<label class="field">Marker
                      <select @change=${(s) => f((u) => u.timeout_marker = s.target.value)}>
                        ${(t.markers ?? []).map((s) => A`<option value=${s.id} ?selected=${s.id === a.timeout_marker}>${s.name} (${J(s.at_ms)})</option>`)}
                      </select></label>
                    <p class="muted small">The show continues from the marker. Cues and gates after it run again, so jumping back before this gate repeats a part, for example a hint, until the players solve it.</p>` : R}` : A`<p class="muted">No timeout: waits until a trigger fires or someone presses Go.</p>`}
        <div class="row"><button class="danger" @click=${this._deleteSelected}>Delete gate</button></div>`;
    }
    const r = n, l = o.laneId, p = (a) => this._change((f) => a(this._laneOf(f, l).cues.find((s) => s.id === r.id)));
    return A`${c("Cue")}
      ${this._text("Name", r.name, (a) => p((f) => f.name = a))}
      ${this._time("Start", r.start_ms, (a) => p((f) => f.start_ms = D(a, 0, t.duration_ms - (f.duration_ms ?? N))))}
      <label class="check"><input type="checkbox" .checked=${r.duration_ms != null}
        @change=${(a) => p((f) => {
      a.target.checked ? f.duration_ms = Math.min(5e3, t.duration_ms - f.start_ms) : (delete f.duration_ms, delete f.end_action);
    })} /> Has a length (with an end action)</label>
      ${r.duration_ms != null ? this._time("Length", r.duration_ms, (a) => p((f) => f.duration_ms = D(a, N, t.duration_ms - f.start_ms))) : R}
      <label class="check"><input type="checkbox" .checked=${r.enabled}
        @change=${(a) => p((f) => f.enabled = a.target.checked)} /> Enabled</label>
      <tl-config-editor .hass=${this.hass} kind="action" label="Action"
        .value=${Ue(r.action)} @value-changed=${(a) => p((f) => f.action = a.detail.value)}></tl-config-editor>
      ${r.duration_ms != null ? A`<tl-config-editor .hass=${this.hass} kind="action" label="End action (when the length is over)"
            .value=${Ue(r.end_action)} @value-changed=${(a) => p((f) => f.end_action = a.detail.value)}></tl-config-editor>` : R}
      <div class="row">
        <button @click=${() => this._testCue(r)}>Test cue now</button>
        <button @click=${this._duplicateCue}>Duplicate</button>
        <button class="danger" @click=${this._deleteSelected}>Delete</button>
      </div>`;
  }
  _renderSettings(t) {
    const n = t.settings;
    return A`
      <div class="insp-head"><span class="insp-title">Timeline settings</span></div>
      <p class="muted small">Select a cue, gate or lane to edit it.</p>
      ${this._time("Length", t.duration_ms, (o) => this._setDuration(o))}
      <label class="check"><input type="checkbox" .checked=${n.loop.enabled}
        @change=${(o) => this._change((c) => c.settings.loop.enabled = o.target.checked)} /> Loop</label>
      ${n.loop.enabled ? A`<label class="field">Play
            <input type="number" min="1" placeholder="forever" .value=${n.loop.count == null ? "" : String(n.loop.count)}
              @change=${(o) => {
      const c = o.target.value;
      this._change((r) => r.settings.loop.count = c ? Math.max(1, Math.round(Number(c))) : null);
    }} /> times (empty = forever)</label>
            <label class="check"><input type="checkbox" .checked=${n.loop.start_ms != null}
              @change=${(o) => this._change((c) => {
      o.target.checked ? (c.settings.loop.start_ms = U(c.duration_ms * 0.25, N), c.settings.loop.end_ms = U(c.duration_ms * 0.75, N)) : (c.settings.loop.start_ms = null, c.settings.loop.end_ms = null);
    })} /> Loop only a region (drag its edges on the ruler)</label>
            ${n.loop.start_ms != null ? A`${this._time("Region start", n.loop.start_ms, (o) => this._change((c) => c.settings.loop.start_ms = D(o, 0, (c.settings.loop.end_ms ?? c.duration_ms) - N)))}
                  ${this._time("Region end", n.loop.end_ms ?? t.duration_ms, (o) => this._change((c) => c.settings.loop.end_ms = D(o, (c.settings.loop.start_ms ?? 0) + N, c.duration_ms)))}` : R}` : R}
      <label class="check"><input type="checkbox" .checked=${n.game_clock_ms != null}
        @change=${(o) => this._change((c) => c.settings.game_clock_ms = o.target.checked ? 36e5 : null)} />
        Game clock (keeps running while gates wait)</label>
      ${n.game_clock_ms != null ? A`${this._time("Game time", n.game_clock_ms, (o) => this._change((c) => c.settings.game_clock_ms = Math.max(1e3, o)))}
            <div class="clock-cues">
              <div class="row between"><span class="sub-title">Game clock cues</span>
                <button @click=${this._addClockCue}>+ Cue</button></div>
              ${(t.clock_cues ?? []).length === 0 ? A`<p class="muted small">Cues at a game time, for example "10 minutes left".</p>` : [...t.clock_cues].sort((o, c) => c.remaining_ms - o.remaining_ms).map((o) => A`
                    <button class="clock-cue" @click=${() => this._sel = { kind: "clock", id: o.id }}>
                      <span class="mono">${J(o.remaining_ms, !1)} left</span><span>${o.name}</span>
                    </button>`)}
            </div>` : R}
      <label class="field">If HA restarts mid-show
        <select @change=${(o) => this._change((c) => c.settings.on_restart = o.target.value)}>
          <option value="paused" ?selected=${n.on_restart === "paused"}>Stay paused (game master resumes)</option>
          <option value="resume" ?selected=${n.on_restart === "resume"}>Resume where it was</option>
          <option value="stopped" ?selected=${n.on_restart === "stopped"}>Stay stopped</option>
        </select></label>
      <label class="field">On Reset
        <select @change=${(o) => this._change((c) => c.settings.reset.mode = o.target.value)}>
          <option value="lane" ?selected=${n.reset.mode === "lane"}>Run the reset actions below</option>
          <option value="restore" ?selected=${n.reset.mode === "restore"}>Restore everything to how it was before play</option>
        </select></label>
      ${n.reset.mode === "lane" ? A`<tl-config-editor .hass=${this.hass} kind="action" label="Reset actions"
            .value=${n.reset.actions} @value-changed=${(o) => this._change((c) => c.settings.reset.actions = o.detail.value)}></tl-config-editor>` : R}
    `;
  }
  _text(t, n, o) {
    return A`<label class="field">${t}
      <input .value=${n} @change=${(c) => {
      const r = c.target.value.trim();
      r && o(r);
    }} /></label>`;
  }
  /** A time field in seconds (one decimal), stored in ms on the grid. */
  _time(t, n, o) {
    return A`<label class="field">${t}
      <span class="with-unit"><input type="number" step="0.1" min="0" .value=${(n / 1e3).toFixed(1)}
        @change=${(c) => {
      const r = Number(c.target.value);
      Number.isNaN(r) || o(U(r * 1e3, N)), this.requestUpdate();
    }} /> s <span class="muted mono">${J(n)}</span></span></label>`;
  }
};
j.styles = Ti`
    :host { display: block; color: var(--primary-text-color); }
    .pad { padding: 24px; }
    button {
      min-height: 36px; padding: 0 14px; border-radius: 8px; font: inherit; font-weight: 500; cursor: pointer;
      background: transparent; color: var(--primary-text-color); border: 1px solid var(--divider-color);
    }
    button:hover:not([disabled]):not(.primary):not(.go) { background: var(--secondary-background-color); }
    button.primary:hover:not([disabled]), button.go:hover { filter: brightness(1.08); }
    button[disabled] { opacity: 0.45; cursor: default; }
    button.primary { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    button.go { background: var(--warning-color, #ffa600); color: #1a1200; border-color: transparent; }
    button.danger { color: var(--error-color); }
    button.ghost { border-color: transparent; }
    button.icon { border: 0; min-height: 40px; width: 40px; padding: 0; display: grid; place-items: center; }
    button.link { border: 0; background: none; color: var(--primary-color); min-height: 0; padding: 2px 4px; }
    input, select {
      font: inherit; color: var(--primary-text-color); background: var(--card-background-color);
      border: 1px solid var(--divider-color); border-radius: 8px; min-height: 36px; padding: 0 10px; box-sizing: border-box;
    }
    input[type="checkbox"] { min-height: 0; width: 18px; height: 18px; padding: 0; }
    input[type="range"] { padding: 0; border: 0; background: none; width: 110px; }
    .header, .transport { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding: 8px 16px; }
    .header { border-bottom: 1px solid var(--divider-color); background: var(--card-background-color); }
    .title { font-size: 18px; font-weight: 500; border-color: transparent; background: transparent; min-width: 160px; flex: 0 1 360px; }
    .title:hover, .title:focus { border-color: var(--divider-color); }
    .spacer { flex: 1; }
    .notice { color: var(--success-color, #43a047); font-size: 14px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; }
    .pos { font-size: 15px; font-weight: 600; min-width: 110px; }
    .chip { padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; }
    .chip.waiting { background: var(--warning-color, #ffa600); color: #1a1200; }
    .field { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: var(--secondary-text-color); }
    .transport .field { flex-direction: row; align-items: center; gap: 6px; }
    .field input, .field select { color: var(--primary-text-color); }
    .field.small input { width: 72px; min-height: 30px; }
    .with-unit { display: flex; align-items: center; gap: 6px; }
    .with-unit input { width: 100px; }
    .check { display: flex; align-items: center; gap: 8px; font-size: 14px; }
    .row { display: flex; gap: 8px; flex-wrap: wrap; }
    .muted { color: var(--secondary-text-color); }
    .small { font-size: 13px; margin: 0; }
    .error { color: var(--error-color); margin: 4px 16px; }
    .hint { color: var(--secondary-text-color); font-size: 12.5px; margin: 8px 0 0; }

    .body { display: flex; gap: 16px; padding: 0 16px 24px; align-items: flex-start; }
    .body.narrow { flex-direction: column; }
    .tracks {
      flex: 1 1 auto; min-width: 0; overflow-x: auto; background: var(--card-background-color);
      border: 1px solid var(--divider-color); border-radius: 12px; padding: 0 0 8px; user-select: none;
    }
    .inspector {
      flex: 0 0 360px; max-width: 100%; box-sizing: border-box; background: var(--card-background-color);
      border: 1px solid var(--divider-color); border-radius: 12px; padding: 16px; display: flex; flex-direction: column; gap: 12px;
    }
    .body.narrow .inspector { flex-basis: auto; width: 100%; }
    .insp-head { display: flex; justify-content: space-between; align-items: center; }
    .insp-title { font-size: 16px; font-weight: 600; }

    .grid { position: relative; }
    .ruler-row, .lane-row { display: flex; }
    .label-col {
      width: ${Ve}px; flex: none; box-sizing: border-box; position: sticky; left: 0; z-index: 3;
      background: var(--card-background-color); border-right: 1px solid var(--divider-color);
    }
    .ruler-corner { display: flex; align-items: center; padding: 0 10px; height: 56px; border-bottom: 1px solid var(--divider-color); }
    .ruler-corner .field { flex-direction: row; align-items: center; }
    .ruler { position: relative; height: 56px; border-bottom: 1px solid var(--divider-color); }
    .tick {
      position: absolute; top: 38px; font-size: 11px; color: var(--secondary-text-color); padding-left: 4px;
      border-left: 1px solid var(--divider-color); height: 18px; font-family: ui-monospace, monospace;
    }
    .lane-row { height: 56px; border-bottom: 1px solid var(--divider-color); }
    .lane-label { display: flex; align-items: center; height: 100%; }
    .lane-select {
      flex: 1; min-width: 0; display: flex; align-items: center; gap: 8px; padding: 0 4px 0 12px; text-align: left;
      border: 0; border-radius: 0; min-height: 0; height: 100%; font-weight: 500;
    }
    .mute {
      flex: none; width: 36px; min-height: 36px; padding: 0; margin-right: 4px; border: 0; border-radius: 8px;
      display: grid; place-items: center; color: var(--secondary-text-color); opacity: 0.55;
    }
    .mute:hover { opacity: 1; }
    .mute.on { opacity: 1; color: var(--error-color); background: color-mix(in srgb, var(--error-color) 12%, transparent); }
    .marker-hint { position: absolute; left: 10px; top: 6px; margin: 0; font-size: 12px; }
    .lane-label.selected { box-shadow: inset 3px 0 0 var(--primary-color); }
    .lane-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; flex: 1; }
    .swatch { width: 10px; height: 10px; border-radius: 3px; flex: none; }
    .tag { font-size: 11px; color: var(--secondary-text-color); }
    .lane { position: relative; height: 100%; }
    .lane-row.muted .lane { opacity: 0.45; }
    .add-row { border-bottom: 0; height: 48px; }
    .add-row .label-col { display: flex; align-items: center; padding: 0 6px; }
    .lane.empty .hint { position: absolute; left: 12px; top: 14px; }

    .cue {
      position: absolute; top: 8px; height: 40px; box-sizing: border-box; border-radius: 6px; padding: 3px 8px;
      border: 1px solid var(--c); background: color-mix(in srgb, var(--c) 22%, transparent);
      cursor: grab; overflow: hidden; touch-action: none;
    }
    .cue:active { cursor: grabbing; }
    .cue.selected { outline: 2px solid var(--primary-text-color); outline-offset: 1px; z-index: 2; }
    .cue.active { background: color-mix(in srgb, var(--c) 55%, transparent); }
    .cue.disabled { opacity: 0.45; border-style: dashed; }
    .cue-name { font-size: 12.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .cue-sub { font-size: 11px; color: var(--secondary-text-color); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .resize { position: absolute; right: 0; top: 0; bottom: 0; width: 8px; cursor: ew-resize; }
    .resize:hover { background: color-mix(in srgb, var(--c) 60%, transparent); }
    .instant { position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--c); }

    .ruler { cursor: pointer; }
    .loop-band {
      position: absolute; top: 2px; height: 15px; background: color-mix(in srgb, var(--primary-color) 18%, transparent);
      border: 1px solid var(--primary-color); border-radius: 4px; box-sizing: border-box; cursor: default;
    }
    .loop-label { position: absolute; left: 10px; top: 0; line-height: 13px; font-size: 11px; font-weight: 600; color: var(--primary-color); }
    .loop-handle { position: absolute; top: -1px; bottom: -1px; width: 8px; cursor: ew-resize; background: var(--primary-color); touch-action: none; }
    .loop-handle.start { left: -1px; border-radius: 4px 0 0 4px; }
    .loop-handle.end { right: -1px; border-radius: 0 4px 4px 0; }
    .marker-row { display: flex; height: 28px; border-bottom: 1px solid var(--divider-color); }
    .marker-label { display: flex; align-items: center; padding: 0 12px; font-size: 12px; color: var(--secondary-text-color); }
    .markers { position: relative; }
    .marker {
      position: absolute; top: 4px; padding: 1px 8px 1px 6px; font-size: 11.5px; font-weight: 600; white-space: nowrap;
      border-left: 2px solid var(--accent-color, #ff9800); background: color-mix(in srgb, var(--accent-color, #ff9800) 15%, transparent);
      border-radius: 0 6px 6px 0; cursor: grab; touch-action: none; z-index: 1;
    }
    .marker.selected { outline: 2px solid var(--primary-text-color); }
    .row.between { justify-content: space-between; align-items: center; }
    .sub-title { font-weight: 600; font-size: 14px; }
    .clock-cues { display: flex; flex-direction: column; gap: 6px; padding: 10px; border: 1px solid var(--divider-color); border-radius: 10px; }
    .clock-cue { display: flex; gap: 12px; justify-content: flex-start; text-align: left; font-weight: 400; }
    .overlay { position: absolute; top: 0; bottom: 0; pointer-events: none; z-index: 2; }
    .gate-line { position: absolute; top: 56px; bottom: 0; border-left: 2px dashed var(--warning-color, #ffa600); }
    .gate-tag {
      position: absolute; top: 19px; transform: translateX(-2px); pointer-events: auto; cursor: grab; touch-action: none;
      font-size: 11.5px; font-weight: 600; padding: 2px 8px; border-radius: 6px; white-space: nowrap; z-index: 4;
      background: color-mix(in srgb, var(--warning-color, #ffa600) 25%, var(--card-background-color));
      border: 1px solid var(--warning-color, #ffa600);
    }
    .gate-tag.selected { outline: 2px solid var(--primary-text-color); }
    .gate-timer { margin-left: 6px; display: inline-flex; align-items: center; gap: 2px; font-weight: 500; opacity: 0.8; font-variant-numeric: tabular-nums; }
    .gate-timer.running { opacity: 1; font-weight: 700; }
    .gate-tag.waiting, .gate-line.waiting { animation: pulse 1.2s ease-in-out infinite; }
    .playhead { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--primary-color); z-index: 5; }
    .playhead::before {
      content: ""; position: absolute; top: 0; left: -6px; border: 7px solid transparent; border-top-color: var(--primary-color);
    }
    @keyframes pulse { 50% { opacity: 0.5; } }
  `;
G([
  te({ attribute: !1 })
], j.prototype, "hass", 2);
G([
  te()
], j.prototype, "timelineId", 2);
G([
  te({ type: Boolean })
], j.prototype, "narrow", 2);
G([
  P()
], j.prototype, "_tl", 2);
G([
  P()
], j.prototype, "_sel", 2);
G([
  P()
], j.prototype, "_dirty", 2);
G([
  P()
], j.prototype, "_saving", 2);
G([
  P()
], j.prototype, "_error", 2);
G([
  P()
], j.prototype, "_notice", 2);
G([
  P()
], j.prototype, "_snap", 2);
G([
  P()
], j.prototype, "_pxPerSec", 2);
G([
  P()
], j.prototype, "_drag", 2);
G([
  P()
], j.prototype, "_multi", 2);
G([
  St(".tracks")
], j.prototype, "_tracksEl", 2);
j = G([
  Ii("timeline-editor")
], j);
var zt = Object.defineProperty, Ut = Object.getOwnPropertyDescriptor, X = (t, n, o, c) => {
  for (var r = c > 1 ? void 0 : c ? Ut(n, o) : n, l = t.length - 1, p; l >= 0; l--)
    (p = t[l]) && (r = (c ? p(n, o, r) : p(r)) || r);
  return c && r && zt(n, o, r), r;
};
let z = class extends Ei {
  constructor() {
    super(...arguments), this.narrow = !1, this._timelines = [], this._loading = !0, this._error = "", this._newName = "", this._logOpen = {}, this._logs = {}, this._editId = null, this._editText = "", this._editError = "", this._saving = !1, this._loaded = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this._ticker = window.setInterval(() => {
      this._timelines.some((t) => this._entity(t)?.attributes.timeline_state === "playing") && this.requestUpdate();
    }, 200), this._logPoll = window.setInterval(() => void this._pollLogs(), 1e3);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearInterval(this._ticker), window.clearInterval(this._logPoll);
  }
  updated() {
    this.hass && !this._loaded && (this._loaded = !0, this._refresh());
  }
  // --------------------------------------------------------------- routing
  get _editingId() {
    const t = this.route?.path?.match(/^\/edit\/([^/]+)/);
    return t ? decodeURIComponent(t[1]) : null;
  }
  _navigate(t) {
    history.pushState(null, "", `${this.route?.prefix ?? "/timelines"}${t}`), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
  }
  _closeEditor() {
    const t = this.shadowRoot?.querySelector("timeline-editor");
    t && !t.canLeave() || (this._navigate(""), this._refresh());
  }
  // ------------------------------------------------------------------ data
  async _refresh() {
    if (this.hass)
      try {
        this._timelines = await this.hass.callWS({ type: "timelines/list" }), this._error = "";
      } catch (t) {
        this._error = `Could not load timelines: ${this._msg(t)}`;
      } finally {
        this._loading = !1;
      }
  }
  async _pollLogs() {
    if (this.hass)
      for (const t of Object.keys(this._logOpen).filter((n) => this._logOpen[n]))
        try {
          const n = await this.hass.callWS({ type: "timelines/run_log", timeline_id: t, limit: 30 });
          this._logs = { ...this._logs, [t]: n };
        } catch {
        }
  }
  _msg(t) {
    return t?.message ?? String(t);
  }
  _entity(t) {
    return t.entity_id ? this.hass?.states[t.entity_id] : void 0;
  }
  _position(t) {
    if (!t) return 0;
    let n = Number(t.attributes.media_position ?? 0);
    return t.attributes.timeline_state === "playing" && !t.attributes.waiting && t.attributes.media_position_updated_at && (n += (Date.now() - new Date(t.attributes.media_position_updated_at).getTime()) / 1e3), Math.min(n, Number(t.attributes.media_duration ?? n));
  }
  _fmt(t, n = !1) {
    const o = Math.max(0, t), c = Math.floor(o / 60), r = o - c * 60, l = n ? r.toFixed(1).padStart(4, "0") : String(Math.floor(r)).padStart(2, "0");
    return `${c}:${l}`;
  }
  // -------------------------------------------------------------- controls
  async _service(t, n, o) {
    if (!(!this.hass || !o.entity_id))
      try {
        await this.hass.callService(t, n, { entity_id: o.entity_id }), this._error = "";
      } catch (c) {
        this._error = `${o.name}: ${this._msg(c)}`;
      }
  }
  async _create(t) {
    t.preventDefault();
    const n = this._newName.trim();
    if (!(!n || !this.hass))
      try {
        const o = await this.hass.callWS({ type: "timelines/create", name: n });
        this._newName = "", await this._refresh(), this._navigate(`/edit/${encodeURIComponent(o.id)}`);
      } catch (o) {
        this._error = `Could not create timeline: ${this._msg(o)}`;
      }
  }
  async _delete(t) {
    if (!(!this.hass || !confirm(`Delete timeline “${t.name}”? This cannot be undone.`)))
      try {
        await this.hass.callWS({ type: "timelines/delete", timeline_id: t.id }), await this._refresh();
      } catch (n) {
        this._error = `Could not delete timeline: ${this._msg(n)}`;
      }
  }
  async _openEditor(t) {
    if (this.hass)
      try {
        const n = await this.hass.callWS({ type: "timelines/get", timeline_id: t.id });
        this._editText = We(n, { lineWidth: 120, noRefs: !0 }), this._editError = "", this._editId = t.id;
      } catch (n) {
        this._error = `Could not open timeline: ${this._msg(n)}`;
      }
  }
  async _saveEditor() {
    if (!this.hass || !this._editId) return;
    let t;
    try {
      if (t = $t(this._editText), !t || typeof t != "object") throw new Error("The YAML must describe one timeline.");
    } catch (n) {
      this._editError = `YAML error: ${this._msg(n)}`;
      return;
    }
    t.id = this._editId, this._saving = !0;
    try {
      await this.hass.callWS({ type: "timelines/save", timeline: t }), this._editId = null, await this._refresh();
    } catch (n) {
      this._editError = this._msg(n);
    } finally {
      this._saving = !1;
    }
  }
  _insertExample() {
    const t = this._timelines.find((n) => n.id === this._editId);
    t && (this._editText.trim() && !confirm("Replace the editor content with the example?") || (this._editText = Nt(t.id, t.name)));
  }
  // ---------------------------------------------------------------- render
  render() {
    const t = this._editingId;
    return t ? A`<div class="toolbar">
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
          <div class="title">Timelines</div>
        </div>
        <timeline-editor
          .hass=${this.hass}
          .narrow=${this.narrow}
          .timelineId=${t}
          @close=${this._closeEditor}
        ></timeline-editor>` : A`
      <div class="toolbar">
        <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
        <div class="title">Timelines</div>
      </div>
      <div class="content">
        <form class="create" @submit=${this._create}>
          <label for="new-name">New timeline</label>
          <input
            id="new-name"
            .value=${this._newName}
            @input=${(n) => this._newName = n.target.value}
            placeholder="e.g. The Lab"
            maxlength="100"
          />
          <button type="submit" ?disabled=${!this._newName.trim()}>Create</button>
        </form>

        ${this._error ? A`<p class="error" role="alert">${this._error}</p>` : R}

        ${this._loading ? A`<p class="muted">Loading…</p>` : this._timelines.length === 0 ? A`<p class="muted">No timelines yet. Create one above.</p>` : A`<div class="list">${this._timelines.map((n) => this._renderTimeline(n))}</div>`}
        <p class="muted note">
          Open a timeline with “Edit” to build it on the timeline; “YAML” edits the same timeline as text.
        </p>
      </div>
      ${this._editId ? this._renderEditor() : R}
    `;
  }
  _renderTimeline(t) {
    const n = this._entity(t), o = n?.attributes.timeline_state ?? n?.state ?? "unavailable", c = o === "playing", r = !!n?.attributes.waiting, l = this._position(n), p = t.duration_ms / 1e3, a = p ? Math.min(100, l / p * 100) : 0, f = Si(n), s = o === "paused" ? "paused" : r ? "waiting" : o, u = !!this._logOpen[t.id];
    return A`
      <section class="card">
        <div class="row">
          <div class="grow">
            <div class="name">${t.name}</div>
            <div class="muted">
              ${this._fmt(p)} · ${t.lanes} lanes · ${t.cues} cues · ${t.gates} gates
              ${t.entity_id ? A`· <span class="mono">${t.entity_id}</span>` : R}
            </div>
          </div>
          <span class="chip ${s}">${s}</span>
        </div>

        <div class="progress" aria-hidden="true"><div style="width:${a}%"></div></div>
        <div class="row small">
          <span class="mono">${this._fmt(l, !0)} / ${this._fmt(p)}</span>
          <span class="grow">
            ${r ? A`Waiting at gate: <b>${n?.attributes.waiting_for}</b>${Ie(n) != null ? A` · <span class="mono">${Ge(Ie(n))}</span> then ${lt(n.attributes)}` : R}` : n?.attributes.current_cue ? A`Now: ${n.attributes.current_cue}` : R}
          </span>
          ${f != null ? A`<span class="mono">Game clock ${this._fmt(f)}</span>` : R}
        </div>
        ${n?.attributes.last_error ? A`<p class="error">${n.attributes.last_error}</p>` : R}

        <div class="row buttons">
          <button @click=${() => this._service("media_player", c ? "media_pause" : "media_play", t)}>
            ${c ? "Pause" : o === "paused" ? "Resume" : "Play"}
          </button>
          <button class="secondary" @click=${() => this._service("media_player", "media_stop", t)}>Stop</button>
          <button class="secondary" @click=${() => this._service("timelines", "reset", t)}>Reset</button>
          ${r ? A`<button class="go" @click=${() => this._service("timelines", "release_gate", t)}>Go</button>` : R}
          <span class="grow"></span>
          <button @click=${() => this._navigate(`/edit/${encodeURIComponent(t.id)}`)}>Edit</button>
          <button class="secondary" @click=${() => this._openEditor(t)}>YAML</button>
          <button
            class="secondary"
            aria-expanded=${u}
            @click=${() => {
      this._logOpen = { ...this._logOpen, [t.id]: !u }, u || this._pollLogs();
    }}
          >
            Run log
          </button>
          <button class="danger" @click=${() => this._delete(t)}>Delete</button>
        </div>

        ${u ? A`<ol class="log">
              ${(this._logs[t.id] ?? []).map(
      (b) => A`<li class=${b.kind}>
                  <span class="mono">${this._fmt(b.t_ms / 1e3, !0)}</span>
                  <span class="grow">${b.text}</span>
                  ${b.drift_ms != null ? A`<span class="mono muted">+${b.drift_ms} ms</span>` : R}
                </li>`
    )}
              ${(this._logs[t.id] ?? []).length === 0 ? A`<li class="muted">Nothing yet. Press Play.</li>` : R}
            </ol>` : R}
      </section>
    `;
  }
  _renderEditor() {
    const t = this._timelines.find((n) => n.id === this._editId);
    return A`
      <div class="backdrop" @click=${(n) => n.target === n.currentTarget && (this._editId = null)}>
        <div class="dialog" role="dialog" aria-modal="true" aria-label="Edit timeline as YAML">
          <div class="row">
            <div class="name grow">Edit “${t?.name}” as YAML</div>
            <button class="secondary" @click=${this._insertExample}>Insert example</button>
          </div>
          <p class="muted small">
            Times are in milliseconds on the 100 ms grid. Cue actions and gate triggers use the same YAML as
            scripts and automations.
          </p>
          <textarea
            spellcheck="false"
            .value=${this._editText}
            @input=${(n) => this._editText = n.target.value}
          ></textarea>
          ${this._editError ? A`<p class="error" role="alert">${this._editError}</p>` : R}
          <div class="row buttons">
            <span class="grow"></span>
            <button class="secondary" @click=${() => this._editId = null}>Cancel</button>
            <button ?disabled=${this._saving} @click=${this._saveEditor}>${this._saving ? "Saving…" : "Save"}</button>
          </div>
        </div>
      </div>
    `;
  }
};
z.styles = Ti`
    :host {
      display: block;
      min-height: 100vh;
      background: var(--primary-background-color);
      color: var(--primary-text-color);
      font-family: var(--paper-font-body1_-_font-family, Roboto, sans-serif);
    }
    .toolbar {
      display: flex;
      align-items: center;
      height: var(--header-height, 56px);
      padding: 0 12px;
      background: var(--app-header-background-color, var(--primary-color));
      color: var(--app-header-text-color, #fff);
    }
    .title { font-size: 20px; margin-left: 12px; }
    .content { max-width: 900px; margin: 0 auto; padding: 24px 16px; }
    .create { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 16px; }
    .create label { width: 100%; font-weight: 500; }
    input, textarea {
      font: inherit; border-radius: 8px; border: 1px solid var(--divider-color);
      background: var(--card-background-color); color: var(--primary-text-color);
    }
    input { flex: 1 1 240px; height: 44px; padding: 0 12px; }
    textarea {
      width: 100%; box-sizing: border-box; min-height: 50vh; padding: 12px; resize: vertical;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 13px; line-height: 1.5;
    }
    button {
      min-height: 40px; padding: 0 16px; border-radius: 8px; border: 0; font: inherit; font-weight: 500;
      background: var(--primary-color); color: var(--text-primary-color, #fff); cursor: pointer;
    }
    button[disabled] { opacity: 0.5; cursor: default; }
    button.secondary { background: transparent; color: var(--primary-text-color); border: 1px solid var(--divider-color); }
    button.danger { background: transparent; color: var(--error-color); border: 1px solid var(--divider-color); }
    button.go { background: var(--warning-color, #ffa600); color: #1a1200; }
    .list { display: flex; flex-direction: column; gap: 12px; }
    .card {
      padding: 16px; border-radius: 12px; background: var(--card-background-color);
      border: 1px solid var(--divider-color); display: flex; flex-direction: column; gap: 10px;
    }
    .row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .buttons { gap: 8px; }
    .grow { flex: 1; min-width: 0; }
    .name { font-weight: 500; font-size: 16px; }
    .muted { color: var(--secondary-text-color); font-size: 14px; }
    .small { font-size: 13px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.5px; }
    .error { color: var(--error-color); margin: 0; }
    .note { margin-top: 24px; }
    .chip { padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: var(--divider-color); }
    .chip.playing { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .chip.waiting { background: var(--warning-color, #ffa600); color: #1a1200; }
    .progress { height: 6px; border-radius: 3px; background: var(--divider-color); overflow: hidden; }
    .progress div { height: 100%; background: var(--primary-color); }
    .log {
      list-style: none; margin: 0; padding: 8px 12px; border-radius: 8px; max-height: 280px; overflow: auto;
      background: var(--primary-background-color); display: flex; flex-direction: column; gap: 4px; font-size: 13px;
    }
    .log li { display: flex; gap: 12px; }
    .log li.error { color: var(--error-color); }
    .log li.gate { color: var(--warning-color, #c77700); }
    .backdrop {
      position: fixed; inset: 0; background: rgba(0, 0, 0, 0.5); display: flex; align-items: center;
      justify-content: center; padding: 16px; z-index: 10;
    }
    .dialog {
      width: min(900px, 100%); max-height: 100%; overflow: auto; box-sizing: border-box; padding: 20px;
      border-radius: 16px; background: var(--card-background-color); display: flex; flex-direction: column; gap: 10px;
    }
  `;
X([
  te({ attribute: !1 })
], z.prototype, "hass", 2);
X([
  te({ type: Boolean })
], z.prototype, "narrow", 2);
X([
  te({ attribute: !1 })
], z.prototype, "route", 2);
X([
  P()
], z.prototype, "_timelines", 2);
X([
  P()
], z.prototype, "_loading", 2);
X([
  P()
], z.prototype, "_error", 2);
X([
  P()
], z.prototype, "_newName", 2);
X([
  P()
], z.prototype, "_logOpen", 2);
X([
  P()
], z.prototype, "_logs", 2);
X([
  P()
], z.prototype, "_editId", 2);
X([
  P()
], z.prototype, "_editText", 2);
X([
  P()
], z.prototype, "_editError", 2);
X([
  P()
], z.prototype, "_saving", 2);
z = X([
  Ii("timelines-panel")
], z);
export {
  z as TimelinesPanel
};
