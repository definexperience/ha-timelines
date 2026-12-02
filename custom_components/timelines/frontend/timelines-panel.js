import { i as $i, n as ee, r as N, a as Si, A as R, b as C, t as Ci } from "./chunks/state-AzJH_BKj.js";
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const wn = (n, t, o) => (o.configurable = !0, o.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(n, t, o), o);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function kn(n, t) {
  return (o, h, r) => {
    const a = (d) => d.renderRoot?.querySelector(n) ?? null;
    return wn(o, h, { get() {
      return a(this);
    } });
  };
}
function An(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var q = {}, Be = {}, ue = {}, Ei;
function Ee() {
  if (Ei) return ue;
  Ei = 1;
  function n(d) {
    return typeof d > "u" || d === null;
  }
  function t(d) {
    return typeof d == "object" && d !== null;
  }
  function o(d) {
    return Array.isArray(d) ? d : n(d) ? [] : [d];
  }
  function h(d, c) {
    if (c) {
      const _ = Object.keys(c);
      for (let l = 0, p = _.length; l < p; l += 1) {
        const k = _[l];
        d[k] = c[k];
      }
    }
    return d;
  }
  function r(d, c) {
    let _ = "";
    for (let l = 0; l < c; l += 1)
      _ += d;
    return _;
  }
  function a(d) {
    return d === 0 && Number.NEGATIVE_INFINITY === 1 / d;
  }
  return ue.isNothing = n, ue.isObject = t, ue.toArray = o, ue.repeat = r, ue.isNegativeZero = a, ue.extend = h, ue;
}
var ti, Ii;
function Ie() {
  if (Ii) return ti;
  Ii = 1;
  function n(o, h) {
    let r = "";
    const a = o.reason || "(unknown reason)";
    return o.mark ? (o.mark.name && (r += 'in "' + o.mark.name + '" '), r += "(" + (o.mark.line + 1) + ":" + (o.mark.column + 1) + ")", !h && o.mark.snippet && (r += `

` + o.mark.snippet), a + " " + r) : a;
  }
  function t(o, h) {
    Error.call(this), this.name = "YAMLException", this.reason = o, this.mark = h, this.message = n(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
  }
  return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = function(h) {
    return this.name + ": " + n(this, h);
  }, ti = t, ti;
}
var ri, Li;
function $n() {
  if (Li) return ri;
  Li = 1;
  const n = Ee();
  function t(r, a, d, c, _) {
    let l = "", p = "";
    const k = Math.floor(_ / 2) - 1;
    return c - a > k && (l = " ... ", a = c - k + l.length), d - c > k && (p = " ...", d = c + k - p.length), {
      str: l + r.slice(a, d).replace(/\t/g, "→") + p,
      pos: c - a + l.length
      // relative position
    };
  }
  function o(r, a) {
    return n.repeat(" ", a - r.length) + r;
  }
  function h(r, a) {
    if (a = Object.create(a || null), !r.buffer) return null;
    a.maxLength || (a.maxLength = 79), typeof a.indent != "number" && (a.indent = 1), typeof a.linesBefore != "number" && (a.linesBefore = 3), typeof a.linesAfter != "number" && (a.linesAfter = 2);
    const d = /\r?\n|\r|\0/g, c = [0], _ = [];
    let l, p = -1;
    for (; l = d.exec(r.buffer); )
      _.push(l.index), c.push(l.index + l[0].length), r.position <= l.index && p < 0 && (p = c.length - 2);
    p < 0 && (p = c.length - 1);
    let k = "";
    const I = Math.min(r.line + a.linesAfter, _.length).toString().length, M = a.maxLength - (a.indent + I + 3);
    for (let P = 1; P <= a.linesBefore && !(p - P < 0); P++) {
      const Z = t(
        r.buffer,
        c[p - P],
        _[p - P],
        r.position - (c[p] - c[p - P]),
        M
      );
      k = n.repeat(" ", a.indent) + o((r.line - P + 1).toString(), I) + " | " + Z.str + `
` + k;
    }
    const re = t(r.buffer, c[p], _[p], r.position, M);
    k += n.repeat(" ", a.indent) + o((r.line + 1).toString(), I) + " | " + re.str + `
`, k += n.repeat("-", a.indent + I + 3 + re.pos) + `^
`;
    for (let P = 1; P <= a.linesAfter && !(p + P >= _.length); P++) {
      const Z = t(
        r.buffer,
        c[p + P],
        _[p + P],
        r.position - (c[p] - c[p + P]),
        M
      );
      k += n.repeat(" ", a.indent) + o((r.line + P + 1).toString(), I) + " | " + Z.str + `
`;
    }
    return k.replace(/\n$/, "");
  }
  return ri = h, ri;
}
var oi, Oi;
function U() {
  if (Oi) return oi;
  Oi = 1;
  const n = Ie(), t = [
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
  function h(a) {
    const d = {};
    return a !== null && Object.keys(a).forEach(function(c) {
      a[c].forEach(function(_) {
        d[String(_)] = c;
      });
    }), d;
  }
  function r(a, d) {
    if (d = d || {}, Object.keys(d).forEach(function(c) {
      if (t.indexOf(c) === -1)
        throw new n('Unknown option "' + c + '" is met in definition of "' + a + '" YAML type.');
    }), this.options = d, this.tag = a, this.kind = d.kind || null, this.resolve = d.resolve || function() {
      return !0;
    }, this.construct = d.construct || function(c) {
      return c;
    }, this.instanceOf = d.instanceOf || null, this.predicate = d.predicate || null, this.represent = d.represent || null, this.representName = d.representName || null, this.defaultStyle = d.defaultStyle || null, this.multi = d.multi || !1, this.styleAliases = h(d.styleAliases || null), o.indexOf(this.kind) === -1)
      throw new n('Unknown kind "' + this.kind + '" is specified for "' + a + '" YAML type.');
  }
  return oi = r, oi;
}
var li, Mi;
function rn() {
  if (Mi) return li;
  Mi = 1;
  const n = Ie(), t = U();
  function o(a, d) {
    const c = [];
    return a[d].forEach(function(_) {
      let l = c.length;
      c.forEach(function(p, k) {
        p.tag === _.tag && p.kind === _.kind && p.multi === _.multi && (l = k);
      }), c[l] = _;
    }), c;
  }
  function h() {
    const a = {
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
    function d(c) {
      c.multi ? (a.multi[c.kind].push(c), a.multi.fallback.push(c)) : a[c.kind][c.tag] = a.fallback[c.tag] = c;
    }
    for (let c = 0, _ = arguments.length; c < _; c += 1)
      arguments[c].forEach(d);
    return a;
  }
  function r(a) {
    return this.extend(a);
  }
  return r.prototype.extend = function(d) {
    let c = [], _ = [];
    if (d instanceof t)
      _.push(d);
    else if (Array.isArray(d))
      _ = _.concat(d);
    else if (d && (Array.isArray(d.implicit) || Array.isArray(d.explicit)))
      d.implicit && (c = c.concat(d.implicit)), d.explicit && (_ = _.concat(d.explicit));
    else
      throw new n("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    c.forEach(function(p) {
      if (!(p instanceof t))
        throw new n("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (p.loadKind && p.loadKind !== "scalar")
        throw new n("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (p.multi)
        throw new n("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), _.forEach(function(p) {
      if (!(p instanceof t))
        throw new n("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const l = Object.create(r.prototype);
    return l.implicit = (this.implicit || []).concat(c), l.explicit = (this.explicit || []).concat(_), l.compiledImplicit = o(l, "implicit"), l.compiledExplicit = o(l, "explicit"), l.compiledTypeMap = h(l.compiledImplicit, l.compiledExplicit), l;
  }, li = r, li;
}
var si, Ri;
function on() {
  if (Ri) return si;
  Ri = 1;
  const n = U();
  return si = new n("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(t) {
      return t !== null ? t : "";
    }
  }), si;
}
var ai, Ni;
function ln() {
  if (Ni) return ai;
  Ni = 1;
  const n = U();
  return ai = new n("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(t) {
      return t !== null ? t : [];
    }
  }), ai;
}
var ci, Pi;
function sn() {
  if (Pi) return ci;
  Pi = 1;
  const n = U();
  return ci = new n("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(t) {
      return t !== null ? t : {};
    }
  }), ci;
}
var ui, Di;
function an() {
  if (Di) return ui;
  Di = 1;
  const n = rn();
  return ui = new n({
    explicit: [
      on(),
      ln(),
      sn()
    ]
  }), ui;
}
var di, Fi;
function cn() {
  if (Fi) return di;
  Fi = 1;
  const n = U();
  function t(r) {
    if (r === null) return !0;
    const a = r.length;
    return a === 1 && r === "~" || a === 4 && (r === "null" || r === "Null" || r === "NULL");
  }
  function o() {
    return null;
  }
  function h(r) {
    return r === null;
  }
  return di = new n("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: t,
    construct: o,
    predicate: h,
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
  }), di;
}
var pi, Yi;
function un() {
  if (Yi) return pi;
  Yi = 1;
  const n = U();
  function t(r) {
    if (r === null) return !1;
    const a = r.length;
    return a === 4 && (r === "true" || r === "True" || r === "TRUE") || a === 5 && (r === "false" || r === "False" || r === "FALSE");
  }
  function o(r) {
    return r === "true" || r === "True" || r === "TRUE";
  }
  function h(r) {
    return Object.prototype.toString.call(r) === "[object Boolean]";
  }
  return pi = new n("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: t,
    construct: o,
    predicate: h,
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
  }), pi;
}
var hi, qi;
function dn() {
  if (qi) return hi;
  qi = 1;
  const n = Ee(), t = U();
  function o(l) {
    return l >= 48 && l <= 57 || l >= 65 && l <= 70 || l >= 97 && l <= 102;
  }
  function h(l) {
    return l >= 48 && l <= 55;
  }
  function r(l) {
    return l >= 48 && l <= 57;
  }
  function a(l) {
    if (l === null) return !1;
    const p = l.length;
    let k = 0, I = !1;
    if (!p) return !1;
    let M = l[k];
    if ((M === "-" || M === "+") && (M = l[++k]), M === "0") {
      if (k + 1 === p) return !0;
      if (M = l[++k], M === "b") {
        for (k++; k < p; k++) {
          if (M = l[k], M !== "0" && M !== "1") return !1;
          I = !0;
        }
        return I && isFinite(d(l));
      }
      if (M === "x") {
        for (k++; k < p; k++) {
          if (!o(l.charCodeAt(k))) return !1;
          I = !0;
        }
        return I && isFinite(d(l));
      }
      if (M === "o") {
        for (k++; k < p; k++) {
          if (!h(l.charCodeAt(k))) return !1;
          I = !0;
        }
        return I && isFinite(d(l));
      }
    }
    for (; k < p; k++) {
      if (!r(l.charCodeAt(k)))
        return !1;
      I = !0;
    }
    return I ? isFinite(d(l)) : !1;
  }
  function d(l) {
    let p = l, k = 1, I = p[0];
    if ((I === "-" || I === "+") && (I === "-" && (k = -1), p = p.slice(1), I = p[0]), p === "0") return 0;
    if (I === "0") {
      if (p[1] === "b") return k * parseInt(p.slice(2), 2);
      if (p[1] === "x") return k * parseInt(p.slice(2), 16);
      if (p[1] === "o") return k * parseInt(p.slice(2), 8);
    }
    return k * parseInt(p, 10);
  }
  function c(l) {
    return d(l);
  }
  function _(l) {
    return Object.prototype.toString.call(l) === "[object Number]" && l % 1 === 0 && !n.isNegativeZero(l);
  }
  return hi = new t("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: a,
    construct: c,
    predicate: _,
    represent: {
      binary: function(l) {
        return l >= 0 ? "0b" + l.toString(2) : "-0b" + l.toString(2).slice(1);
      },
      octal: function(l) {
        return l >= 0 ? "0o" + l.toString(8) : "-0o" + l.toString(8).slice(1);
      },
      decimal: function(l) {
        return l.toString(10);
      },
      hexadecimal: function(l) {
        return l >= 0 ? "0x" + l.toString(16).toUpperCase() : "-0x" + l.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), hi;
}
var fi, ji;
function pn() {
  if (ji) return fi;
  ji = 1;
  const n = Ee(), t = U(), o = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  ), h = new RegExp(
    "^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function r(l) {
    return l === null || !o.test(l) ? !1 : isFinite(parseFloat(l, 10)) ? !0 : h.test(l);
  }
  function a(l) {
    let p = l.toLowerCase();
    const k = p[0] === "-" ? -1 : 1;
    return "+-".indexOf(p[0]) >= 0 && (p = p.slice(1)), p === ".inf" ? k === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : p === ".nan" ? NaN : k * parseFloat(p, 10);
  }
  const d = /^[-+]?[0-9]+e/;
  function c(l, p) {
    if (isNaN(l))
      switch (p) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    else if (Number.POSITIVE_INFINITY === l)
      switch (p) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    else if (Number.NEGATIVE_INFINITY === l)
      switch (p) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    else if (n.isNegativeZero(l))
      return "-0.0";
    const k = l.toString(10);
    return d.test(k) ? k.replace("e", ".e") : k;
  }
  function _(l) {
    return Object.prototype.toString.call(l) === "[object Number]" && (l % 1 !== 0 || n.isNegativeZero(l));
  }
  return fi = new t("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: r,
    construct: a,
    predicate: _,
    represent: c,
    defaultStyle: "lowercase"
  }), fi;
}
var mi, Hi;
function hn() {
  return Hi || (Hi = 1, mi = an().extend({
    implicit: [
      cn(),
      un(),
      dn(),
      pn()
    ]
  })), mi;
}
var gi, Bi;
function fn() {
  return Bi || (Bi = 1, gi = hn()), gi;
}
var _i, Ui;
function mn() {
  if (Ui) return _i;
  Ui = 1;
  const n = U(), t = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  ), o = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function h(d) {
    return d === null ? !1 : t.exec(d) !== null || o.exec(d) !== null;
  }
  function r(d) {
    let c = 0, _ = null, l = t.exec(d);
    if (l === null && (l = o.exec(d)), l === null) throw new Error("Date resolve error");
    const p = +l[1], k = +l[2] - 1, I = +l[3];
    if (!l[4])
      return new Date(Date.UTC(p, k, I));
    const M = +l[4], re = +l[5], P = +l[6];
    if (l[7]) {
      for (c = l[7].slice(0, 3); c.length < 3; )
        c += "0";
      c = +c;
    }
    if (l[9]) {
      const pe = +l[10], z = +(l[11] || 0);
      _ = (pe * 60 + z) * 6e4, l[9] === "-" && (_ = -_);
    }
    const Z = new Date(Date.UTC(p, k, I, M, re, P, c));
    return _ && Z.setTime(Z.getTime() - _), Z;
  }
  function a(d) {
    return d.toISOString();
  }
  return _i = new n("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: h,
    construct: r,
    instanceOf: Date,
    represent: a
  }), _i;
}
var bi, zi;
function gn() {
  if (zi) return bi;
  zi = 1;
  const n = U();
  function t(o) {
    return o === "<<" || o === null;
  }
  return bi = new n("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: t
  }), bi;
}
var yi, Ki;
function _n() {
  if (Ki) return yi;
  Ki = 1;
  const n = U(), t = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function o(d) {
    if (d === null) return !1;
    let c = 0;
    const _ = d.length, l = t;
    for (let p = 0; p < _; p++) {
      const k = l.indexOf(d.charAt(p));
      if (!(k > 64)) {
        if (k < 0) return !1;
        c += 6;
      }
    }
    return c % 8 === 0;
  }
  function h(d) {
    const c = d.replace(/[\r\n=]/g, ""), _ = c.length, l = t;
    let p = 0;
    const k = [];
    for (let M = 0; M < _; M++)
      M % 4 === 0 && M && (k.push(p >> 16 & 255), k.push(p >> 8 & 255), k.push(p & 255)), p = p << 6 | l.indexOf(c.charAt(M));
    const I = _ % 4 * 6;
    return I === 0 ? (k.push(p >> 16 & 255), k.push(p >> 8 & 255), k.push(p & 255)) : I === 18 ? (k.push(p >> 10 & 255), k.push(p >> 2 & 255)) : I === 12 && k.push(p >> 4 & 255), new Uint8Array(k);
  }
  function r(d) {
    let c = "", _ = 0;
    const l = d.length, p = t;
    for (let I = 0; I < l; I++)
      I % 3 === 0 && I && (c += p[_ >> 18 & 63], c += p[_ >> 12 & 63], c += p[_ >> 6 & 63], c += p[_ & 63]), _ = (_ << 8) + d[I];
    const k = l % 3;
    return k === 0 ? (c += p[_ >> 18 & 63], c += p[_ >> 12 & 63], c += p[_ >> 6 & 63], c += p[_ & 63]) : k === 2 ? (c += p[_ >> 10 & 63], c += p[_ >> 4 & 63], c += p[_ << 2 & 63], c += p[64]) : k === 1 && (c += p[_ >> 2 & 63], c += p[_ << 4 & 63], c += p[64], c += p[64]), c;
  }
  function a(d) {
    return Object.prototype.toString.call(d) === "[object Uint8Array]";
  }
  return yi = new n("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: o,
    construct: h,
    predicate: a,
    represent: r
  }), yi;
}
var vi, Wi;
function bn() {
  if (Wi) return vi;
  Wi = 1;
  const n = U(), t = Object.prototype.hasOwnProperty, o = Object.prototype.toString;
  function h(a) {
    if (a === null) return !0;
    const d = {}, c = a;
    for (let _ = 0, l = c.length; _ < l; _ += 1) {
      const p = c[_];
      let k = !1;
      if (o.call(p) !== "[object Object]") return !1;
      let I;
      for (I in p)
        if (t.call(p, I))
          if (!k) k = !0;
          else return !1;
      if (!k || t.call(d, I)) return !1;
      Object.defineProperty(d, I, { value: !0 });
    }
    return !0;
  }
  function r(a) {
    return a !== null ? a : [];
  }
  return vi = new n("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: h,
    construct: r
  }), vi;
}
var xi, Gi;
function yn() {
  if (Gi) return xi;
  Gi = 1;
  const n = U(), t = Object.prototype.toString;
  function o(r) {
    if (r === null) return !0;
    const a = r, d = new Array(a.length);
    for (let c = 0, _ = a.length; c < _; c += 1) {
      const l = a[c];
      if (t.call(l) !== "[object Object]") return !1;
      const p = Object.keys(l);
      if (p.length !== 1) return !1;
      d[c] = [p[0], l[p[0]]];
    }
    return !0;
  }
  function h(r) {
    if (r === null) return [];
    const a = r, d = new Array(a.length);
    for (let c = 0, _ = a.length; c < _; c += 1) {
      const l = a[c], p = Object.keys(l);
      d[c] = [p[0], l[p[0]]];
    }
    return d;
  }
  return xi = new n("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: o,
    construct: h
  }), xi;
}
var wi, Xi;
function vn() {
  if (Xi) return wi;
  Xi = 1;
  const n = U(), t = Object.prototype.hasOwnProperty;
  function o(r) {
    if (r === null) return !0;
    const a = r;
    for (const d in a)
      if (t.call(a, d) && a[d] !== null)
        return !1;
    return !0;
  }
  function h(r) {
    return r !== null ? r : {};
  }
  return wi = new n("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: o,
    construct: h
  }), wi;
}
var ki, Qi;
function Ti() {
  return Qi || (Qi = 1, ki = fn().extend({
    implicit: [
      mn(),
      gn()
    ],
    explicit: [
      _n(),
      bn(),
      yn(),
      vn()
    ]
  })), ki;
}
var Zi;
function Sn() {
  if (Zi) return Be;
  Zi = 1;
  const n = Ee(), t = Ie(), o = $n(), h = Ti(), r = Object.prototype.hasOwnProperty, a = 1, d = 2, c = 3, _ = 4, l = 1, p = 2, k = 3, I = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, M = /[\x85\u2028\u2029]/, re = /[,\[\]{}]/, P = /^(?:!|!!|![0-9A-Za-z-]+!)$/, Z = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function pe(e) {
    return Object.prototype.toString.call(e);
  }
  function z(e) {
    return e === 10 || e === 13;
  }
  function K(e) {
    return e === 9 || e === 32;
  }
  function Y(e) {
    return e === 9 || e === 32 || e === 10 || e === 13;
  }
  function oe(e) {
    return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
  }
  function Ge(e) {
    if (e >= 48 && e <= 57)
      return e - 48;
    const s = e | 32;
    return s >= 97 && s <= 102 ? s - 97 + 10 : -1;
  }
  function Xe(e) {
    return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
  }
  function Le(e) {
    return e >= 48 && e <= 57 ? e - 48 : -1;
  }
  function be(e) {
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
  function ye(e, s, b) {
    s === "__proto__" ? Object.defineProperty(e, s, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: b
    }) : e[s] = b;
  }
  const Oe = new Array(256), ve = new Array(256);
  for (let e = 0; e < 256; e++)
    Oe[e] = be(e) ? 1 : 0, ve[e] = be(e);
  function F(e, s) {
    this.input = e, this.filename = s.filename || null, this.schema = s.schema || h, this.onWarning = s.onWarning || null, this.legacy = s.legacy || !1, this.json = s.json || !1, this.listener = s.listener || null, this.maxDepth = typeof s.maxDepth == "number" ? s.maxDepth : 100, this.maxTotalMergeKeys = typeof s.maxTotalMergeKeys == "number" ? s.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function Me(e, s) {
    const b = {
      name: e.filename,
      buffer: e.input.slice(0, -1),
      // omit trailing \0
      position: e.position,
      line: e.line,
      column: e.position - e.lineStart
    };
    return b.snippet = o(b), new t(s, b);
  }
  function S(e, s) {
    throw Me(e, s);
  }
  function me(e, s) {
    e.onWarning && e.onWarning.call(null, Me(e, s));
  }
  function ie(e, s, b) {
    const y = e.anchorMapTransactions;
    if (y.length !== 0) {
      const m = y[y.length - 1];
      r.call(m, s) || (m[s] = {
        existed: r.call(e.anchorMap, s),
        value: e.anchorMap[s]
      });
    }
    e.anchorMap[s] = b;
  }
  function Ze(e) {
    e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  function he(e) {
    const s = e.anchorMapTransactions.pop(), b = e.anchorMapTransactions;
    if (b.length === 0) return;
    const y = b[b.length - 1], m = Object.keys(s);
    for (let i = 0, u = m.length; i < u; i += 1) {
      const f = m[i];
      r.call(y, f) || (y[f] = s[f]);
    }
  }
  function Je(e) {
    const s = e.anchorMapTransactions.pop(), b = Object.keys(s);
    for (let y = b.length - 1; y >= 0; y -= 1) {
      const m = s[b[y]];
      m.existed ? e.anchorMap[b[y]] = m.value : delete e.anchorMap[b[y]];
    }
  }
  function xe(e) {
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
  function ge(e, s) {
    e.position = s.position, e.line = s.line, e.lineStart = s.lineStart, e.lineIndent = s.lineIndent, e.firstTabInLine = s.firstTabInLine, e.tag = s.tag, e.anchor = s.anchor, e.kind = s.kind, e.result = s.result;
  }
  const Re = {
    YAML: function(s, b, y) {
      s.version !== null && S(s, "duplication of %YAML directive"), y.length !== 1 && S(s, "YAML directive accepts exactly one argument");
      const m = /^([0-9]+)\.([0-9]+)$/.exec(y[0]);
      m === null && S(s, "ill-formed argument of the YAML directive");
      const i = parseInt(m[1], 10), u = parseInt(m[2], 10);
      i !== 1 && S(s, "unacceptable YAML version of the document"), s.version = y[0], s.checkLineBreaks = u < 2, u !== 1 && u !== 2 && me(s, "unsupported YAML version of the document");
    },
    TAG: function(s, b, y) {
      let m;
      y.length !== 2 && S(s, "TAG directive accepts exactly two arguments");
      const i = y[0];
      m = y[1], P.test(i) || S(s, "ill-formed tag handle (first argument) of the TAG directive"), r.call(s.tagMap, i) && S(s, 'there is a previously declared suffix for "' + i + '" tag handle'), Z.test(m) || S(s, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        m = decodeURIComponent(m);
      } catch {
        S(s, "tag prefix is malformed: " + m);
      }
      s.tagMap[i] = m;
    }
  };
  function Q(e, s, b, y) {
    if (s < b) {
      const m = e.input.slice(s, b);
      if (y)
        for (let i = 0, u = m.length; i < u; i += 1) {
          const f = m.charCodeAt(i);
          f === 9 || f >= 32 && f <= 1114111 || S(e, "expected valid JSON character");
        }
      else I.test(m) && S(e, "the stream contains non-printable characters");
      e.result += m;
    }
  }
  function le(e) {
    e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && S(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
  }
  function we(e, s, b, y) {
    n.isObject(b) || S(e, "cannot merge mappings; the provided source object is unacceptable"), le(e);
    const m = Object.keys(b);
    for (let i = 0, u = m.length; i < u; i += 1) {
      const f = m[i];
      le(e), r.call(s, f) || (ye(s, f, b[f]), y[f] = !0);
    }
  }
  function ne(e, s, b, y, m, i, u, f, v) {
    if (Array.isArray(m)) {
      m = Array.prototype.slice.call(m);
      for (let x = 0, w = m.length; x < w; x += 1)
        Array.isArray(m[x]) && S(e, "nested arrays are not supported inside keys"), typeof m == "object" && pe(m[x]) === "[object Object]" && (m[x] = "[object Object]");
    }
    if (typeof m == "object" && pe(m) === "[object Object]" && (m = "[object Object]"), m = String(m), s === null && (s = {}), y === "tag:yaml.org,2002:merge")
      if (Array.isArray(i)) {
        i.length > 100 && S(e, "abnormal merge sequence size");
        for (let x = 0, w = i.length; x < w; x += 1)
          we(e, s, i[x], b);
      } else
        we(e, s, i, b);
    else
      !e.json && !r.call(b, m) && r.call(s, m) && (e.line = u || e.line, e.lineStart = f || e.lineStart, e.position = v || e.position, S(e, "duplicated mapping key")), ye(s, m, i), delete b[m];
    return s;
  }
  function ke(e) {
    const s = e.input.charCodeAt(e.position);
    s === 10 ? e.position++ : s === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : S(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
  }
  function D(e, s, b) {
    let y = 0, m = e.input.charCodeAt(e.position);
    for (; m !== 0; ) {
      for (; K(m); )
        m === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), m = e.input.charCodeAt(++e.position);
      if (s && m === 35)
        do
          m = e.input.charCodeAt(++e.position);
        while (m !== 10 && m !== 13 && m !== 0);
      if (z(m))
        for (ke(e), m = e.input.charCodeAt(e.position), y++, e.lineIndent = 0; m === 32; )
          e.lineIndent++, m = e.input.charCodeAt(++e.position);
      else
        break;
    }
    return b !== -1 && y !== 0 && e.lineIndent < b && me(e, "deficient indentation"), y;
  }
  function V(e) {
    let s = e.position, b = e.input.charCodeAt(s);
    return !!((b === 45 || b === 46) && b === e.input.charCodeAt(s + 1) && b === e.input.charCodeAt(s + 2) && (s += 3, b = e.input.charCodeAt(s), b === 0 || Y(b)));
  }
  function _e(e, s) {
    s === 1 ? e.result += " " : s > 1 && (e.result += n.repeat(`
`, s - 1));
  }
  function Ne(e, s, b) {
    let y, m, i, u, f, v;
    const x = e.kind, w = e.result;
    let g = e.input.charCodeAt(e.position);
    if (Y(g) || oe(g) || g === 35 || g === 38 || g === 42 || g === 33 || g === 124 || g === 62 || g === 39 || g === 34 || g === 37 || g === 64 || g === 96)
      return !1;
    if (g === 63 || g === 45) {
      const A = e.input.charCodeAt(e.position + 1);
      if (Y(A) || b && oe(A))
        return !1;
    }
    for (e.kind = "scalar", e.result = "", y = m = e.position, i = !1; g !== 0; ) {
      if (g === 58) {
        const A = e.input.charCodeAt(e.position + 1);
        if (Y(A) || b && oe(A))
          break;
      } else if (g === 35) {
        const A = e.input.charCodeAt(e.position - 1);
        if (Y(A))
          break;
      } else {
        if (e.position === e.lineStart && V(e) || b && oe(g))
          break;
        if (z(g))
          if (u = e.line, f = e.lineStart, v = e.lineIndent, D(e, !1, -1), e.lineIndent >= s) {
            i = !0, g = e.input.charCodeAt(e.position);
            continue;
          } else {
            e.position = m, e.line = u, e.lineStart = f, e.lineIndent = v;
            break;
          }
      }
      i && (Q(e, y, m, !1), _e(e, e.line - u), y = m = e.position, i = !1), K(g) || (m = e.position + 1), g = e.input.charCodeAt(++e.position);
    }
    return Q(e, y, m, !1), e.result ? !0 : (e.kind = x, e.result = w, !1);
  }
  function Ae(e, s) {
    let b, y, m = e.input.charCodeAt(e.position);
    if (m !== 39)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, b = y = e.position; (m = e.input.charCodeAt(e.position)) !== 0; )
      if (m === 39)
        if (Q(e, b, e.position, !0), m = e.input.charCodeAt(++e.position), m === 39)
          b = e.position, e.position++, y = e.position;
        else
          return !0;
      else z(m) ? (Q(e, b, y, !0), _e(e, D(e, !1, s)), b = y = e.position) : e.position === e.lineStart && V(e) ? S(e, "unexpected end of the document within a single quoted scalar") : (e.position++, K(m) || (y = e.position));
    S(e, "unexpected end of the stream within a single quoted scalar");
  }
  function Pe(e, s) {
    let b, y, m, i = e.input.charCodeAt(e.position);
    if (i !== 34)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, b = y = e.position; (i = e.input.charCodeAt(e.position)) !== 0; ) {
      if (i === 34)
        return Q(e, b, e.position, !0), e.position++, !0;
      if (i === 92) {
        if (Q(e, b, e.position, !0), i = e.input.charCodeAt(++e.position), z(i))
          D(e, !1, s);
        else if (i < 256 && Oe[i])
          e.result += ve[i], e.position++;
        else if ((m = Xe(i)) > 0) {
          let u = m, f = 0;
          for (; u > 0; u--)
            i = e.input.charCodeAt(++e.position), (m = Ge(i)) >= 0 ? f = (f << 4) + m : S(e, "expected hexadecimal character");
          e.result += Qe(f), e.position++;
        } else
          S(e, "unknown escape sequence");
        b = y = e.position;
      } else z(i) ? (Q(e, b, y, !0), _e(e, D(e, !1, s)), b = y = e.position) : e.position === e.lineStart && V(e) ? S(e, "unexpected end of the document within a double quoted scalar") : (e.position++, K(i) || (y = e.position));
    }
    S(e, "unexpected end of the stream within a double quoted scalar");
  }
  function De(e, s) {
    let b = !0, y, m, i;
    const u = e.tag;
    let f;
    const v = e.anchor;
    let x, w, g, A;
    const $ = /* @__PURE__ */ Object.create(null);
    let T, E, L, O = e.input.charCodeAt(e.position);
    if (O === 91)
      x = 93, A = !1, f = [];
    else if (O === 123)
      x = 125, A = !0, f = {};
    else
      return !1;
    for (e.anchor !== null && ie(e, e.anchor, f), O = e.input.charCodeAt(++e.position); O !== 0; ) {
      if (D(e, !0, s), O = e.input.charCodeAt(e.position), O === x)
        return e.position++, e.tag = u, e.anchor = v, e.kind = A ? "mapping" : "sequence", e.result = f, !0;
      if (b ? O === 44 && S(e, "expected the node content, but found ','") : S(e, "missed comma between flow collection entries"), E = T = L = null, w = g = !1, O === 63) {
        const ce = e.input.charCodeAt(e.position + 1);
        Y(ce) && (w = g = !0, e.position++, D(e, !0, s));
      }
      y = e.line, m = e.lineStart, i = e.position, ae(e, s, a, !1, !0), E = e.tag, T = e.result, D(e, !0, s), O = e.input.charCodeAt(e.position), (g || e.line === y) && O === 58 && (w = !0, O = e.input.charCodeAt(++e.position), D(e, !0, s), ae(e, s, a, !1, !0), L = e.result), A ? ne(e, f, $, E, T, L, y, m, i) : w ? f.push(ne(e, null, $, E, T, L, y, m, i)) : f.push(T), D(e, !0, s), O = e.input.charCodeAt(e.position), O === 44 ? (b = !0, O = e.input.charCodeAt(++e.position)) : b = !1;
    }
    S(e, "unexpected end of the stream within a flow collection");
  }
  function se(e, s) {
    let b, y = l, m = !1, i = !1, u = s, f = 0, v = !1, x, w = e.input.charCodeAt(e.position);
    if (w === 124)
      b = !1;
    else if (w === 62)
      b = !0;
    else
      return !1;
    for (e.kind = "scalar", e.result = ""; w !== 0; )
      if (w = e.input.charCodeAt(++e.position), w === 43 || w === 45)
        l === y ? y = w === 43 ? k : p : S(e, "repeat of a chomping mode identifier");
      else if ((x = Le(w)) >= 0)
        x === 0 ? S(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : i ? S(e, "repeat of an indentation width identifier") : (u = s + x - 1, i = !0);
      else
        break;
    if (K(w)) {
      do
        w = e.input.charCodeAt(++e.position);
      while (K(w));
      if (w === 35)
        do
          w = e.input.charCodeAt(++e.position);
        while (!z(w) && w !== 0);
    }
    for (; w !== 0; ) {
      for (ke(e), e.lineIndent = 0, w = e.input.charCodeAt(e.position); (!i || e.lineIndent < u) && w === 32; )
        e.lineIndent++, w = e.input.charCodeAt(++e.position);
      if (!i && e.lineIndent > u && (u = e.lineIndent), z(w)) {
        f++;
        continue;
      }
      if (!i && u === 0 && S(e, "missing indentation for block scalar"), e.lineIndent < u) {
        y === k ? e.result += n.repeat(`
`, m ? 1 + f : f) : y === l && m && (e.result += `
`);
        break;
      }
      b ? K(w) ? (v = !0, e.result += n.repeat(`
`, m ? 1 + f : f)) : v ? (v = !1, e.result += n.repeat(`
`, f + 1)) : f === 0 ? m && (e.result += " ") : e.result += n.repeat(`
`, f) : e.result += n.repeat(`
`, m ? 1 + f : f), m = !0, i = !0, f = 0;
      const g = e.position;
      for (; !z(w) && w !== 0; )
        w = e.input.charCodeAt(++e.position);
      Q(e, g, e.position, !1);
    }
    return !0;
  }
  function Fe(e, s) {
    const b = e.tag, y = e.anchor, m = [];
    let i = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && ie(e, e.anchor, m);
    let u = e.input.charCodeAt(e.position);
    for (; u !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, S(e, "tab characters must not be used in indentation")), u === 45); ) {
      const f = e.input.charCodeAt(e.position + 1);
      if (!Y(f))
        break;
      if (i = !0, e.position++, D(e, !0, -1) && e.lineIndent <= s) {
        m.push(null), u = e.input.charCodeAt(e.position);
        continue;
      }
      const v = e.line;
      if (ae(e, s, c, !1, !0), m.push(e.result), D(e, !0, -1), u = e.input.charCodeAt(e.position), (e.line === v || e.lineIndent > s) && u !== 0)
        S(e, "bad indentation of a sequence entry");
      else if (e.lineIndent < s)
        break;
    }
    return i ? (e.tag = b, e.anchor = y, e.kind = "sequence", e.result = m, !0) : !1;
  }
  function Ye(e, s, b) {
    let y, m, i, u;
    const f = e.tag, v = e.anchor, x = {}, w = /* @__PURE__ */ Object.create(null);
    let g = null, A = null, $ = null, T = !1, E = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && ie(e, e.anchor, x);
    let L = e.input.charCodeAt(e.position);
    for (; L !== 0; ) {
      !T && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, S(e, "tab characters must not be used in indentation"));
      const O = e.input.charCodeAt(e.position + 1), ce = e.line;
      if ((L === 63 || L === 58) && Y(O))
        L === 63 ? (T && (ne(e, x, w, g, A, null, m, i, u), g = A = $ = null), E = !0, T = !0, y = !0) : T ? (T = !1, y = !0) : S(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, L = O;
      else {
        if (m = e.line, i = e.lineStart, u = e.position, !ae(e, b, d, !1, !0))
          break;
        if (e.line === ce) {
          for (L = e.input.charCodeAt(e.position); K(L); )
            L = e.input.charCodeAt(++e.position);
          if (L === 58)
            L = e.input.charCodeAt(++e.position), Y(L) || S(e, "a whitespace character is expected after the key-value separator within a block mapping"), T && (ne(e, x, w, g, A, null, m, i, u), g = A = $ = null), E = !0, T = !1, y = !1, g = e.tag, A = e.result;
          else if (E)
            S(e, "can not read an implicit mapping pair; a colon is missed");
          else
            return e.tag = f, e.anchor = v, !0;
        } else if (E)
          S(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return e.tag = f, e.anchor = v, !0;
      }
      if ((e.line === ce || e.lineIndent > s) && (T && (m = e.line, i = e.lineStart, u = e.position), ae(e, s, _, !0, y) && (T ? A = e.result : $ = e.result), T || (ne(e, x, w, g, A, $, m, i, u), g = A = $ = null), D(e, !0, -1), L = e.input.charCodeAt(e.position)), (e.line === ce || e.lineIndent > s) && L !== 0)
        S(e, "bad indentation of a mapping entry");
      else if (e.lineIndent < s)
        break;
    }
    return T && ne(e, x, w, g, A, null, m, i, u), E && (e.tag = f, e.anchor = v, e.kind = "mapping", e.result = x), E;
  }
  function qe(e) {
    let s = !1, b = !1, y, m, i = e.input.charCodeAt(e.position);
    if (i !== 33) return !1;
    e.tag !== null && S(e, "duplication of a tag property"), i = e.input.charCodeAt(++e.position), i === 60 ? (s = !0, i = e.input.charCodeAt(++e.position)) : i === 33 ? (b = !0, y = "!!", i = e.input.charCodeAt(++e.position)) : y = "!";
    let u = e.position;
    if (s) {
      do
        i = e.input.charCodeAt(++e.position);
      while (i !== 0 && i !== 62);
      e.position < e.length ? (m = e.input.slice(u, e.position), i = e.input.charCodeAt(++e.position)) : S(e, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; i !== 0 && !Y(i); )
        i === 33 && (b ? S(e, "tag suffix cannot contain exclamation marks") : (y = e.input.slice(u - 1, e.position + 1), P.test(y) || S(e, "named tag handle cannot contain such characters"), b = !0, u = e.position + 1)), i = e.input.charCodeAt(++e.position);
      m = e.input.slice(u, e.position), re.test(m) && S(e, "tag suffix cannot contain flow indicator characters");
    }
    m && !Z.test(m) && S(e, "tag name cannot contain such characters: " + m);
    try {
      m = decodeURIComponent(m);
    } catch {
      S(e, "tag name is malformed: " + m);
    }
    return s ? e.tag = m : r.call(e.tagMap, y) ? e.tag = e.tagMap[y] + m : y === "!" ? e.tag = "!" + m : y === "!!" ? e.tag = "tag:yaml.org,2002:" + m : S(e, 'undeclared tag handle "' + y + '"'), !0;
  }
  function je(e) {
    let s = e.input.charCodeAt(e.position);
    if (s !== 38) return !1;
    e.anchor !== null && S(e, "duplication of an anchor property"), s = e.input.charCodeAt(++e.position);
    const b = e.position;
    for (; s !== 0 && !Y(s) && !oe(s); )
      s = e.input.charCodeAt(++e.position);
    return e.position === b && S(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(b, e.position), !0;
  }
  function Ve(e) {
    let s = e.input.charCodeAt(e.position);
    if (s !== 42) return !1;
    s = e.input.charCodeAt(++e.position);
    const b = e.position;
    for (; s !== 0 && !Y(s) && !oe(s); )
      s = e.input.charCodeAt(++e.position);
    e.position === b && S(e, "name of an alias node must contain at least one character");
    const y = e.input.slice(b, e.position);
    return r.call(e.anchorMap, y) || S(e, 'unidentified alias "' + y + '"'), e.result = e.anchorMap[y], D(e, !0, -1), !0;
  }
  function He(e, s, b, y) {
    const m = xe(e);
    return Ze(e), ge(e, s), e.tag = null, e.anchor = null, e.kind = null, e.result = null, Ye(e, b, y) && e.kind === "mapping" ? (he(e), !0) : (Je(e), ge(e, m), !1);
  }
  function ae(e, s, b, y, m) {
    let i, u, f = 1, v = !1, x = !1, w = null, g, A, $;
    e.depth >= e.maxDepth && S(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
    const T = i = u = _ === b || c === b;
    if (y && D(e, !0, -1) && (v = !0, e.lineIndent > s ? f = 1 : e.lineIndent === s ? f = 0 : e.lineIndent < s && (f = -1)), f === 1)
      for (; ; ) {
        const E = e.input.charCodeAt(e.position), L = xe(e);
        if (v && (E === 33 && e.tag !== null || E === 38 && e.anchor !== null) || !qe(e) && !je(e))
          break;
        w === null && (w = L), D(e, !0, -1) ? (v = !0, u = T, e.lineIndent > s ? f = 1 : e.lineIndent === s ? f = 0 : e.lineIndent < s && (f = -1)) : u = !1;
      }
    if (u && (u = v || m), f === 1 || _ === b)
      if (a === b || d === b ? A = s : A = s + 1, $ = e.position - e.lineStart, f === 1)
        if (u && (Fe(e, $) || Ye(e, $, A)) || De(e, A))
          x = !0;
        else {
          const E = e.input.charCodeAt(e.position);
          w !== null && T && !u && E !== 124 && E !== 62 && He(
            e,
            w,
            w.position - w.lineStart,
            A
          ) || i && se(e, A) || Ae(e, A) || Pe(e, A) ? x = !0 : Ve(e) ? (x = !0, (e.tag !== null || e.anchor !== null) && S(e, "alias node should not have any properties")) : Ne(e, A, a === b) && (x = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && ie(e, e.anchor, e.result);
        }
      else f === 0 && (x = u && Fe(e, $));
    if (e.tag === null)
      e.anchor !== null && ie(e, e.anchor, e.result);
    else if (e.tag === "?") {
      e.result !== null && e.kind !== "scalar" && S(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"');
      for (let E = 0, L = e.implicitTypes.length; E < L; E += 1)
        if (g = e.implicitTypes[E], g.resolve(e.result)) {
          e.result = g.construct(e.result), e.tag = g.tag, e.anchor !== null && ie(e, e.anchor, e.result);
          break;
        }
    } else if (e.tag !== "!") {
      if (r.call(e.typeMap[e.kind || "fallback"], e.tag))
        g = e.typeMap[e.kind || "fallback"][e.tag];
      else {
        g = null;
        const E = e.typeMap.multi[e.kind || "fallback"];
        for (let L = 0, O = E.length; L < O; L += 1)
          if (e.tag.slice(0, E[L].tag.length) === E[L].tag) {
            g = E[L];
            break;
          }
      }
      g || S(e, "unknown tag !<" + e.tag + ">"), e.result !== null && g.kind !== e.kind && S(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + g.kind + '", not "' + e.kind + '"'), g.resolve(e.result, e.tag) ? (e.result = g.construct(e.result, e.tag), e.anchor !== null && ie(e, e.anchor, e.result)) : S(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
    }
    return e.listener !== null && e.listener("close", e), e.depth -= 1, e.tag !== null || e.anchor !== null || x;
  }
  function ei(e) {
    const s = e.position;
    let b = !1, y;
    for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (y = e.input.charCodeAt(e.position)) !== 0 && (D(e, !0, -1), y = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || y !== 37)); ) {
      b = !0, y = e.input.charCodeAt(++e.position);
      let m = e.position;
      for (; y !== 0 && !Y(y); )
        y = e.input.charCodeAt(++e.position);
      const i = e.input.slice(m, e.position), u = [];
      for (i.length < 1 && S(e, "directive name must not be less than one character in length"); y !== 0; ) {
        for (; K(y); )
          y = e.input.charCodeAt(++e.position);
        if (y === 35) {
          do
            y = e.input.charCodeAt(++e.position);
          while (y !== 0 && !z(y));
          break;
        }
        if (z(y)) break;
        for (m = e.position; y !== 0 && !Y(y); )
          y = e.input.charCodeAt(++e.position);
        u.push(e.input.slice(m, e.position));
      }
      y !== 0 && ke(e), r.call(Re, i) ? Re[i](e, i, u) : me(e, 'unknown document directive "' + i + '"');
    }
    if (D(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, D(e, !0, -1)) : b && S(e, "directives end mark is expected"), ae(e, e.lineIndent - 1, _, !1, !0), D(e, !0, -1), e.checkLineBreaks && M.test(e.input.slice(s, e.position)) && me(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && V(e)) {
      e.input.charCodeAt(e.position) === 46 && (e.position += 3, D(e, !0, -1));
      return;
    }
    e.position < e.length - 1 && S(e, "end of the stream or a document separator is expected");
  }
  function $e(e, s) {
    e = String(e), s = s || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
    const b = new F(e, s), y = e.indexOf("\0");
    for (y !== -1 && (b.position = y, S(b, "null byte is not allowed in input")), b.input += "\0"; b.input.charCodeAt(b.position) === 32; )
      b.lineIndent += 1, b.position += 1;
    for (; b.position < b.length - 1; )
      ei(b);
    return b.documents;
  }
  function ii(e, s, b) {
    s !== null && typeof s == "object" && typeof b > "u" && (b = s, s = null);
    const y = $e(e, b);
    if (typeof s != "function")
      return y;
    for (let m = 0, i = y.length; m < i; m += 1)
      s(y[m]);
  }
  function ni(e, s) {
    const b = $e(e, s);
    if (b.length !== 0) {
      if (b.length === 1)
        return b[0];
      throw new t("expected a single document in the stream, but found more");
    }
  }
  return Be.loadAll = ii, Be.load = ni, Be;
}
var Ai = {}, Ji;
function Cn() {
  if (Ji) return Ai;
  Ji = 1;
  const n = Ee(), t = Ie(), o = Ti(), h = Object.prototype.toString, r = Object.prototype.hasOwnProperty, a = 65279, d = 9, c = 10, _ = 13, l = 32, p = 33, k = 34, I = 35, M = 37, re = 38, P = 39, Z = 42, pe = 44, z = 45, K = 58, Y = 61, oe = 62, Ge = 63, Xe = 64, Le = 91, be = 93, Qe = 96, ye = 123, Oe = 124, ve = 125, F = {};
  F[0] = "\\0", F[7] = "\\a", F[8] = "\\b", F[9] = "\\t", F[10] = "\\n", F[11] = "\\v", F[12] = "\\f", F[13] = "\\r", F[27] = "\\e", F[34] = '\\"', F[92] = "\\\\", F[133] = "\\N", F[160] = "\\_", F[8232] = "\\L", F[8233] = "\\P";
  const Me = [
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
  function me(i, u) {
    if (u === null) return {};
    const f = {}, v = Object.keys(u);
    for (let x = 0, w = v.length; x < w; x += 1) {
      let g = v[x], A = String(u[g]);
      g.slice(0, 2) === "!!" && (g = "tag:yaml.org,2002:" + g.slice(2));
      const $ = i.compiledTypeMap.fallback[g];
      $ && r.call($.styleAliases, A) && (A = $.styleAliases[A]), f[g] = A;
    }
    return f;
  }
  function ie(i) {
    let u, f;
    const v = i.toString(16).toUpperCase();
    if (i <= 255)
      u = "x", f = 2;
    else if (i <= 65535)
      u = "u", f = 4;
    else if (i <= 4294967295)
      u = "U", f = 8;
    else
      throw new t("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + u + n.repeat("0", f - v.length) + v;
  }
  const Ze = 1, he = 2;
  function Je(i) {
    this.schema = i.schema || o, this.indent = Math.max(1, i.indent || 2), this.noArrayIndent = i.noArrayIndent || !1, this.skipInvalid = i.skipInvalid || !1, this.flowLevel = n.isNothing(i.flowLevel) ? -1 : i.flowLevel, this.styleMap = me(this.schema, i.styles || null), this.sortKeys = i.sortKeys || !1, this.lineWidth = i.lineWidth || 80, this.noRefs = i.noRefs || !1, this.noCompatMode = i.noCompatMode || !1, this.condenseFlow = i.condenseFlow || !1, this.quotingType = i.quotingType === '"' ? he : Ze, this.forceQuotes = i.forceQuotes || !1, this.replacer = typeof i.replacer == "function" ? i.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function xe(i, u) {
    const f = n.repeat(" ", u);
    let v = 0, x = "";
    const w = i.length;
    for (; v < w; ) {
      let g;
      const A = i.indexOf(`
`, v);
      A === -1 ? (g = i.slice(v), v = w) : (g = i.slice(v, A + 1), v = A + 1), g.length && g !== `
` && (x += f), x += g;
    }
    return x;
  }
  function ge(i, u) {
    return `
` + n.repeat(" ", i.indent * u);
  }
  function Re(i, u) {
    for (let f = 0, v = i.implicitTypes.length; f < v; f += 1)
      if (i.implicitTypes[f].resolve(u))
        return !0;
    return !1;
  }
  function Q(i) {
    return i === l || i === d;
  }
  function le(i) {
    return i >= 32 && i <= 126 || i >= 161 && i <= 55295 && i !== 8232 && i !== 8233 || i >= 57344 && i <= 65533 && i !== a || i >= 65536 && i <= 1114111;
  }
  function we(i) {
    return le(i) && i !== a && // - b-char
    i !== _ && i !== c;
  }
  function ne(i, u, f) {
    const v = we(i), x = v && !Q(i);
    return (
      // ns-plain-safe
      (f ? v : v && // - c-flow-indicator
      i !== pe && i !== Le && i !== be && i !== ye && i !== ve) && // ns-plain-char
      i !== I && // false on '#'
      !(u === K && !x) || // false on ': '
      we(u) && !Q(u) && i === I || // change to true on '[^ ]#'
      u === K && x
    );
  }
  function ke(i) {
    return le(i) && i !== a && !Q(i) && // - s-white
    // - (c-indicator ::=
    // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
    i !== z && i !== Ge && i !== K && i !== pe && i !== Le && i !== be && i !== ye && i !== ve && // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
    i !== I && i !== re && i !== Z && i !== p && i !== Oe && i !== Y && i !== oe && i !== P && i !== k && // | “%” | “@” | “`”)
    i !== M && i !== Xe && i !== Qe;
  }
  function D(i) {
    return !Q(i) && i !== K;
  }
  function V(i, u) {
    const f = i.charCodeAt(u);
    let v;
    return f >= 55296 && f <= 56319 && u + 1 < i.length && (v = i.charCodeAt(u + 1), v >= 56320 && v <= 57343) ? (f - 55296) * 1024 + v - 56320 + 65536 : f;
  }
  function _e(i) {
    return /^\n* /.test(i);
  }
  const Ne = 1, Ae = 2, Pe = 3, De = 4, se = 5;
  function Fe(i, u, f, v, x, w, g, A) {
    let $, T = 0, E = null, L = !1, O = !1;
    const ce = v !== -1;
    let Se = -1, Ce = ke(V(i, 0)) && D(V(i, i.length - 1));
    if (u || g)
      for ($ = 0; $ < i.length; T >= 65536 ? $ += 2 : $++) {
        if (T = V(i, $), !le(T))
          return se;
        Ce = Ce && ne(T, E, A), E = T;
      }
    else {
      for ($ = 0; $ < i.length; T >= 65536 ? $ += 2 : $++) {
        if (T = V(i, $), T === c)
          L = !0, ce && (O = O || // Foldable line = too long, and not more-indented.
          $ - Se - 1 > v && i[Se + 1] !== " ", Se = $);
        else if (!le(T))
          return se;
        Ce = Ce && ne(T, E, A), E = T;
      }
      O = O || ce && $ - Se - 1 > v && i[Se + 1] !== " ";
    }
    return !L && !O ? Ce && !g && !x(i) ? Ne : w === he ? se : Ae : f > 9 && _e(i) ? se : g ? w === he ? se : Ae : O ? De : Pe;
  }
  function Ye(i, u, f, v, x) {
    i.dump = (function() {
      if (u.length === 0)
        return i.quotingType === he ? '""' : "''";
      if (!i.noCompatMode && (Me.indexOf(u) !== -1 || S.test(u)))
        return i.quotingType === he ? '"' + u + '"' : "'" + u + "'";
      const w = i.indent * Math.max(1, f), g = i.lineWidth === -1 ? -1 : Math.max(Math.min(i.lineWidth, 40), i.lineWidth - w), A = v || // No block styles in flow mode.
      i.flowLevel > -1 && f >= i.flowLevel;
      function $(T) {
        return Re(i, T);
      }
      switch (Fe(
        u,
        A,
        i.indent,
        g,
        $,
        i.quotingType,
        i.forceQuotes && !v,
        x
      )) {
        case Ne:
          return u;
        case Ae:
          return "'" + u.replace(/'/g, "''") + "'";
        case Pe:
          return "|" + qe(u, i.indent) + je(xe(u, w));
        case De:
          return ">" + qe(u, i.indent) + je(xe(Ve(u, g), w));
        case se:
          return '"' + ae(u) + '"';
        default:
          throw new t("impossible error: invalid scalar style");
      }
    })();
  }
  function qe(i, u) {
    const f = _e(i) ? String(u) : "", v = i[i.length - 1] === `
`, w = v && (i[i.length - 2] === `
` || i === `
`) ? "+" : v ? "" : "-";
    return f + w + `
`;
  }
  function je(i) {
    return i[i.length - 1] === `
` ? i.slice(0, -1) : i;
  }
  function Ve(i, u) {
    const f = /(\n+)([^\n]*)/g;
    let v = (function() {
      let A = i.indexOf(`
`);
      return A = A !== -1 ? A : i.length, f.lastIndex = A, He(i.slice(0, A), u);
    })(), x = i[0] === `
` || i[0] === " ", w, g;
    for (; g = f.exec(i); ) {
      const A = g[1], $ = g[2];
      w = $[0] === " ", v += A + (!x && !w && $ !== "" ? `
` : "") + He($, u), x = w;
    }
    return v;
  }
  function He(i, u) {
    if (i === "" || i[0] === " ") return i;
    const f = / [^ ]/g;
    let v, x = 0, w, g = 0, A = 0, $ = "";
    for (; v = f.exec(i); )
      A = v.index, A - x > u && (w = g > x ? g : A, $ += `
` + i.slice(x, w), x = w + 1), g = A;
    return $ += `
`, i.length - x > u && g > x ? $ += i.slice(x, g) + `
` + i.slice(g + 1) : $ += i.slice(x), $.slice(1);
  }
  function ae(i) {
    let u = "", f = 0;
    for (let v = 0; v < i.length; f >= 65536 ? v += 2 : v++) {
      f = V(i, v);
      const x = F[f];
      !x && le(f) ? (u += i[v], f >= 65536 && (u += i[v + 1])) : u += x || ie(f);
    }
    return u;
  }
  function ei(i, u, f) {
    let v = "";
    const x = i.tag;
    for (let w = 0, g = f.length; w < g; w += 1) {
      let A = f[w];
      i.replacer && (A = i.replacer.call(f, String(w), A)), (s(i, u, A, !1, !1) || typeof A > "u" && s(i, u, null, !1, !1)) && (v !== "" && (v += "," + (i.condenseFlow ? "" : " ")), v += i.dump);
    }
    i.tag = x, i.dump = "[" + v + "]";
  }
  function $e(i, u, f, v) {
    let x = "";
    const w = i.tag;
    for (let g = 0, A = f.length; g < A; g += 1) {
      let $ = f[g];
      i.replacer && ($ = i.replacer.call(f, String(g), $)), (s(i, u + 1, $, !0, !0, !1, !0) || typeof $ > "u" && s(i, u + 1, null, !0, !0, !1, !0)) && ((!v || x !== "") && (x += ge(i, u)), i.dump && c === i.dump.charCodeAt(0) ? x += "-" : x += "- ", x += i.dump);
    }
    i.tag = w, i.dump = x || "[]";
  }
  function ii(i, u, f) {
    let v = "";
    const x = i.tag, w = Object.keys(f);
    for (let g = 0, A = w.length; g < A; g += 1) {
      let $ = "";
      v !== "" && ($ += ", "), i.condenseFlow && ($ += '"');
      const T = w[g];
      let E = f[T];
      i.replacer && (E = i.replacer.call(f, T, E)), s(i, u, T, !1, !1) && (i.dump.length > 1024 && ($ += "? "), $ += i.dump + (i.condenseFlow ? '"' : "") + ":" + (i.condenseFlow ? "" : " "), s(i, u, E, !1, !1) && ($ += i.dump, v += $));
    }
    i.tag = x, i.dump = "{" + v + "}";
  }
  function ni(i, u, f, v) {
    let x = "";
    const w = i.tag, g = Object.keys(f);
    if (i.sortKeys === !0)
      g.sort();
    else if (typeof i.sortKeys == "function")
      g.sort(i.sortKeys);
    else if (i.sortKeys)
      throw new t("sortKeys must be a boolean or a function");
    for (let A = 0, $ = g.length; A < $; A += 1) {
      let T = "";
      (!v || x !== "") && (T += ge(i, u));
      const E = g[A];
      let L = f[E];
      if (i.replacer && (L = i.replacer.call(f, E, L)), !s(i, u + 1, E, !0, !0, !0))
        continue;
      const O = i.tag !== null && i.tag !== "?" || i.dump && i.dump.length > 1024;
      O && (i.dump && c === i.dump.charCodeAt(0) ? T += "?" : T += "? "), T += i.dump, O && (T += ge(i, u)), s(i, u + 1, L, !0, O) && (i.dump && c === i.dump.charCodeAt(0) ? T += ":" : T += ": ", T += i.dump, x += T);
    }
    i.tag = w, i.dump = x || "{}";
  }
  function e(i, u, f) {
    const v = f ? i.explicitTypes : i.implicitTypes;
    for (let x = 0, w = v.length; x < w; x += 1) {
      const g = v[x];
      if ((g.instanceOf || g.predicate) && (!g.instanceOf || typeof u == "object" && u instanceof g.instanceOf) && (!g.predicate || g.predicate(u))) {
        if (f ? g.multi && g.representName ? i.tag = g.representName(u) : i.tag = g.tag : i.tag = "?", g.represent) {
          const A = i.styleMap[g.tag] || g.defaultStyle;
          let $;
          if (h.call(g.represent) === "[object Function]")
            $ = g.represent(u, A);
          else if (r.call(g.represent, A))
            $ = g.represent[A](u, A);
          else
            throw new t("!<" + g.tag + '> tag resolver accepts not "' + A + '" style');
          i.dump = $;
        }
        return !0;
      }
    }
    return !1;
  }
  function s(i, u, f, v, x, w, g) {
    i.tag = null, i.dump = f, e(i, f, !1) || e(i, f, !0);
    const A = h.call(i.dump), $ = v;
    v && (v = i.flowLevel < 0 || i.flowLevel > u);
    const T = A === "[object Object]" || A === "[object Array]";
    let E, L;
    if (T && (E = i.duplicates.indexOf(f), L = E !== -1), (i.tag !== null && i.tag !== "?" || L || i.indent !== 2 && u > 0) && (x = !1), L && i.usedDuplicates[E])
      i.dump = "*ref_" + E;
    else {
      if (T && L && !i.usedDuplicates[E] && (i.usedDuplicates[E] = !0), A === "[object Object]")
        v && Object.keys(i.dump).length !== 0 ? (ni(i, u, i.dump, x), L && (i.dump = "&ref_" + E + i.dump)) : (ii(i, u, i.dump), L && (i.dump = "&ref_" + E + " " + i.dump));
      else if (A === "[object Array]")
        v && i.dump.length !== 0 ? (i.noArrayIndent && !g && u > 0 ? $e(i, u - 1, i.dump, x) : $e(i, u, i.dump, x), L && (i.dump = "&ref_" + E + i.dump)) : (ei(i, u, i.dump), L && (i.dump = "&ref_" + E + " " + i.dump));
      else if (A === "[object String]")
        i.tag !== "?" && Ye(i, i.dump, u, w, $);
      else {
        if (A === "[object Undefined]")
          return !1;
        if (i.skipInvalid) return !1;
        throw new t("unacceptable kind of an object to dump " + A);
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
  function b(i, u) {
    const f = [], v = [];
    y(i, f, v);
    const x = v.length;
    for (let w = 0; w < x; w += 1)
      u.duplicates.push(f[v[w]]);
    u.usedDuplicates = new Array(x);
  }
  function y(i, u, f) {
    if (i !== null && typeof i == "object") {
      const v = u.indexOf(i);
      if (v !== -1)
        f.indexOf(v) === -1 && f.push(v);
      else if (u.push(i), Array.isArray(i))
        for (let x = 0, w = i.length; x < w; x += 1)
          y(i[x], u, f);
      else {
        const x = Object.keys(i);
        for (let w = 0, g = x.length; w < g; w += 1)
          y(i[x[w]], u, f);
      }
    }
  }
  function m(i, u) {
    u = u || {};
    const f = new Je(u);
    f.noRefs || b(i, f);
    let v = i;
    return f.replacer && (v = f.replacer.call({ "": v }, "", v)), s(f, 0, v, !0, !0) ? f.dump + `
` : "";
  }
  return Ai.dump = m, Ai;
}
var Vi;
function Tn() {
  if (Vi) return q;
  Vi = 1;
  const n = Sn(), t = Cn();
  function o(h, r) {
    return function() {
      throw new Error("Function yaml." + h + " is removed in js-yaml 4. Use yaml." + r + " instead, which is now safe by default.");
    };
  }
  return q.Type = U(), q.Schema = rn(), q.FAILSAFE_SCHEMA = an(), q.JSON_SCHEMA = hn(), q.CORE_SCHEMA = fn(), q.DEFAULT_SCHEMA = Ti(), q.load = n.load, q.loadAll = n.loadAll, q.dump = t.dump, q.YAMLException = Ie(), q.types = {
    binary: _n(),
    float: pn(),
    map: sn(),
    null: cn(),
    pairs: yn(),
    set: vn(),
    timestamp: mn(),
    bool: un(),
    int: dn(),
    merge: gn(),
    omap: bn(),
    seq: ln(),
    str: on()
  }, q.safeLoad = o("safeLoad", "load"), q.safeLoadAll = o("safeLoadAll", "loadAll"), q.safeDump = o("safeDump", "dump"), q;
}
var En = Tn();
const In = /* @__PURE__ */ An(En), {
  Type: Hn,
  Schema: Bn,
  FAILSAFE_SCHEMA: Un,
  JSON_SCHEMA: zn,
  CORE_SCHEMA: Kn,
  DEFAULT_SCHEMA: Wn,
  load: xn,
  loadAll: Gn,
  dump: Ke,
  YAMLException: Xn,
  types: Qn,
  safeLoad: Zn,
  safeLoadAll: Jn,
  safeDump: Vn
} = In, Ln = (n, t) => `# Example: a 60-second escape-room scene. Times are in milliseconds,
# on the 100 ms grid. Replace the entity ids with your own.
id: ${n}
name: ${t}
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
`, j = 100, Te = (n) => n == null ? [] : Array.isArray(n) ? n : [n], W = (n, t, o) => Math.min(o, Math.max(t, n)), fe = (n, t) => {
  const o = Math.max(j, t);
  return Math.round(n / o) * o;
}, Ue = (n, t) => {
  const o = new Set(t);
  let h = 1;
  for (; o.has(`${n}_${h}`); ) h++;
  return `${n}_${h}`;
}, ze = (n) => [
  ...n.lanes.map((t) => t.id),
  ...n.lanes.flatMap((t) => t.cues.map((o) => o.id)),
  ...n.gates.map((t) => t.id)
], de = (n, t = !0) => {
  const o = Math.max(0, n) / 1e3, h = Math.floor(o / 60), r = o - h * 60;
  return `${h}:${t ? r.toFixed(1).padStart(4, "0") : String(Math.floor(r)).padStart(2, "0")}`;
}, On = (n) => {
  const t = Te(n)[0];
  if (!t) return "No action yet";
  const o = t.action ?? t.service, h = t.target?.entity_id ?? t.entity_id;
  return o ? h ? `${o} → ${Te(h).join(", ")}` : o : t.event ? `event ${t.event}` : t.delay ? "delay" : Object.keys(t)[0] ?? "action";
};
let en;
const nn = (n, t) => Promise.race([n, new Promise((o, h) => setTimeout(() => h(new Error("timeout")), t))]), Mn = () => customElements.get("ha-automation-action") && customElements.get("ha-automation-trigger") ? Promise.resolve(!0) : (en ??= (async () => {
  try {
    return await nn(customElements.whenDefined("partial-panel-resolver"), 5e3), await document.createElement("partial-panel-resolver")._getRoutes?.([{ component_name: "config", url_path: "tl-config" }])?.routes?.["tl-config"]?.load?.(), await document.createElement("ha-panel-config")?.routerOptions?.routes?.automation?.load?.(), await nn(
      Promise.all([
        customElements.whenDefined("ha-automation-action"),
        customElements.whenDefined("ha-automation-trigger")
      ]),
      5e3
    ), !0;
  } catch (n) {
    return console.warn("Timelines: HA's action/trigger editors are not available, using YAML.", n), !1;
  }
})(), en);
var Rn = Object.defineProperty, Nn = Object.getOwnPropertyDescriptor, te = (n, t, o, h) => {
  for (var r = h > 1 ? void 0 : h ? Nn(t, o) : t, a = n.length - 1, d; a >= 0; a--)
    (d = n[a]) && (r = (h ? d(t, o, r) : d(r)) || r);
  return h && r && Rn(t, o, r), r;
};
let J = class extends Si {
  constructor() {
    super(...arguments), this.value = [], this.kind = "action", this.label = "", this._haReady = !1, this._yaml = !1, this._text = "", this._error = "";
  }
  connectedCallback() {
    super.connectedCallback(), Mn().then((n) => this._haReady = n);
  }
  willUpdate(n) {
    n.has("value") && this._yaml && !this._error && (this._text = this.value.length ? Ke(this.value, { lineWidth: 100, noRefs: !0 }) : "");
  }
  _emit(n) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: n }, bubbles: !0, composed: !0 }));
  }
  _toggleYaml() {
    if (!this._yaml)
      this._text = this.value.length ? Ke(this.value, { lineWidth: 100, noRefs: !0 }) : "", this._error = "";
    else if (this._error)
      return;
    this._yaml = !this._yaml;
  }
  _onYaml(n) {
    this._text = n.target.value;
    try {
      const t = this._text.trim() ? xn(this._text) : [], o = t == null ? [] : Array.isArray(t) ? t : [t];
      if (!o.every((h) => h && typeof h == "object" && !Array.isArray(h)))
        throw new Error(`Each ${this.kind} must be a mapping`);
      this._error = "", this._emit(o);
    } catch (t) {
      this._error = t.message;
    }
  }
  render() {
    const n = this._haReady && !this._yaml;
    return C`
      <div class="head">
        <span class="label">${this.label}</span>
        ${this._haReady ? C`<button class="link" @click=${this._toggleYaml}>${this._yaml ? "Visual editor" : "Edit in YAML"}</button>` : R}
      </div>
      ${n ? this.kind === "action" ? C`<ha-automation-action
              .hass=${this.hass}
              .actions=${this.value}
              @value-changed=${(t) => {
      t.stopPropagation(), this._emit(t.detail.value);
    }}
            ></ha-automation-action>` : C`<ha-automation-trigger
              .hass=${this.hass}
              .triggers=${this.value}
              @value-changed=${(t) => {
      t.stopPropagation(), this._emit(t.detail.value);
    }}
            ></ha-automation-trigger>` : C`<textarea
              spellcheck="false"
              .value=${this._yaml ? this._text : this.value.length ? Ke(this.value, { lineWidth: 100, noRefs: !0 }) : ""}
              @input=${(t) => {
      this._yaml = !0, this._onYaml(t);
    }}
              placeholder=${this.kind === "action" ? `- action: light.turn_on
  target:
    entity_id: light.room` : `- trigger: state
  entity_id: binary_sensor.door
  to: "on"`}
            ></textarea>
            ${this._error ? C`<p class="error">YAML: ${this._error}</p>` : R}`}
    `;
  }
};
J.styles = $i`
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
te([
  ee({ attribute: !1 })
], J.prototype, "hass", 2);
te([
  ee({ attribute: !1 })
], J.prototype, "value", 2);
te([
  ee()
], J.prototype, "kind", 2);
te([
  ee()
], J.prototype, "label", 2);
te([
  N()
], J.prototype, "_haReady", 2);
te([
  N()
], J.prototype, "_yaml", 2);
te([
  N()
], J.prototype, "_text", 2);
te([
  N()
], J.prototype, "_error", 2);
J = te([
  Ci("tl-config-editor")
], J);
var Pn = Object.defineProperty, Dn = Object.getOwnPropertyDescriptor, G = (n, t, o, h) => {
  for (var r = h > 1 ? void 0 : h ? Dn(t, o) : t, a = n.length - 1, d; a >= 0; a--)
    (d = n[a]) && (r = (h ? d(t, o, r) : d(r)) || r);
  return h && r && Pn(t, o, r), r;
};
const tn = ["#f5c451", "#8b9cff", "#4dd0c8", "#e58cf0", "#ff9e7a", "#7fd37f", "#64b5f6", "#f48fb1"], We = 168, Fn = [100, 500, 1e3];
let H = class extends Si {
  constructor() {
    super(...arguments), this.timelineId = "", this.narrow = !1, this._sel = null, this._dirty = !1, this._saving = !1, this._error = "", this._notice = "", this._snap = 500, this._pxPerSec = 0, this._drag = null, this._undo = [], this._redo = [], this._entityId = null, this._keyHandler = (n) => this._onKey(n), this._beforeUnload = (n) => {
      this._dirty && n.preventDefault();
    };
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
        const n = await this.hass.callWS({ type: "timelines/list" });
        this._entityId = n.find((t) => t.id === this.timelineId)?.entity_id ?? null, this._dirty = !1, this._undo = [], this._redo = [];
      } catch (n) {
        this._error = `Could not open the timeline: ${n.message ?? n}`;
      }
  }
  async _save() {
    if (!(!this.hass || !this._tl)) {
      this._saving = !0;
      try {
        this._tl = await this.hass.callWS({ type: "timelines/save", timeline: this._tl }), this._dirty = !1, this._error = "", this._flash("Saved");
      } catch (n) {
        this._error = `Not saved: ${n.message ?? n}`;
      } finally {
        this._saving = !1;
      }
    }
  }
  _flash(n) {
    this._notice = n, window.setTimeout(() => this._notice === n ? this._notice = "" : void 0, 1800);
  }
  /** Apply a change with undo support. */
  _change(n, t = !0) {
    if (!this._tl) return;
    t && (this._undo.push(JSON.stringify(this._tl)), this._undo.length > 100 && this._undo.shift(), this._redo = []);
    const o = structuredClone(this._tl);
    n(o), this._tl = o, this._dirty = !0;
  }
  _undoStep(n = !1) {
    const t = n ? this._redo : this._undo, o = n ? this._undo : this._redo, h = t.pop();
    !h || !this._tl || (o.push(JSON.stringify(this._tl)), this._tl = JSON.parse(h), this._dirty = !0, this._sel && !this._find(this._sel) && (this._sel = null));
  }
  _onKey(n) {
    const t = n.composedPath().some(
      (h) => h instanceof HTMLElement && (["INPUT", "TEXTAREA", "SELECT"].includes(h.tagName) || h.isContentEditable)
    ), o = n.ctrlKey || n.metaKey;
    o && n.key.toLowerCase() === "s" ? (n.preventDefault(), this._save()) : !t && o && n.key.toLowerCase() === "z" ? (n.preventDefault(), this._undoStep(n.shiftKey)) : !t && o && n.key.toLowerCase() === "y" ? (n.preventDefault(), this._undoStep(!0)) : !t && (n.key === "Delete" || n.key === "Backspace") && this._sel ? (n.preventDefault(), this._deleteSelected()) : !t && n.key === "Escape" && (this._sel = null);
  }
  // ------------------------------------------------------------- helpers
  get _entity() {
    return this._entityId ? this.hass?.states[this._entityId] : void 0;
  }
  get _pps() {
    if (this._pxPerSec) return this._pxPerSec;
    const n = (this._tracksEl?.clientWidth ?? 900) - We - 24, t = (this._tl?.duration_ms ?? 6e4) / 1e3;
    return W(n / t, 2, 400);
  }
  _x(n) {
    return n / 1e3 * this._pps;
  }
  _positionMs() {
    const n = this._entity;
    if (!n) return 0;
    let t = Number(n.attributes.media_position ?? 0);
    return n.attributes.timeline_state === "playing" && !n.attributes.waiting && n.attributes.media_position_updated_at && (t += (Date.now() - new Date(n.attributes.media_position_updated_at).getTime()) / 1e3), W(t * 1e3, 0, Number(n.attributes.media_duration ?? 0) * 1e3);
  }
  _find(n) {
    if (!(!n || !this._tl))
      return n.kind === "gate" ? this._tl.gates.find((t) => t.id === n.id) : n.kind === "lane" ? this._tl.lanes.find((t) => t.id === n.id) : this._tl.lanes.find((t) => t.id === n.laneId)?.cues.find((t) => t.id === n.id);
  }
  _laneOf(n, t) {
    return n.lanes.find((o) => o.id === t);
  }
  _ticks() {
    const n = this._tl?.duration_ms ?? 0, t = this._pps, h = ([1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600].find((a) => a * t >= 70) ?? 3600) * 1e3, r = [];
    for (let a = 0; a <= n; a += h) r.push({ ms: a, label: de(a, !1) });
    return r;
  }
  // ------------------------------------------------------------- editing
  _addLane() {
    this._change((n) => {
      const t = Ue("lane", ze(n));
      n.lanes.push({ id: t, name: `Lane ${n.lanes.length + 1}`, muted: !1, cues: [] }), this._sel = { kind: "lane", id: t };
    });
  }
  _addCue(n, t) {
    this._change((o) => {
      const h = this._laneOf(o, n), r = Ue("cue", ze(o)), a = W(fe(t ?? this._positionMs(), this._snap), 0, o.duration_ms - j);
      h.cues.push({ id: r, name: `Cue ${h.cues.length + 1}`, start_ms: a, action: [], enabled: !0 }), this._sel = { kind: "cue", laneId: n, id: r };
    });
  }
  _addGate() {
    this._change((n) => {
      const t = Ue("gate", ze(n)), o = W(fe(this._positionMs() || n.duration_ms / 2, this._snap), 0, n.duration_ms - j);
      n.gates.push({ id: t, name: `Gate ${n.gates.length + 1}`, at_ms: o, triggers: [], on_timeout: "continue" }), this._sel = { kind: "gate", id: t };
    });
  }
  _deleteSelected() {
    const n = this._sel;
    if (n) {
      if (n.kind === "lane") {
        const t = this._tl?.lanes.find((o) => o.id === n.id);
        if (t?.cues.length && !confirm(`Delete lane “${t.name}” and its ${t.cues.length} cues?`)) return;
        this._change((o) => o.lanes = o.lanes.filter((h) => h.id !== n.id));
      } else n.kind === "gate" ? this._change((t) => t.gates = t.gates.filter((o) => o.id !== n.id)) : this._change((t) => {
        const o = this._laneOf(t, n.laneId);
        o.cues = o.cues.filter((h) => h.id !== n.id);
      });
      this._sel = null;
    }
  }
  _duplicateCue() {
    const n = this._sel;
    n?.kind === "cue" && this._change((t) => {
      const o = this._laneOf(t, n.laneId), h = o.cues.find((c) => c.id === n.id), r = Ue("cue", ze(t)), a = h.duration_ms ?? 1e3, d = W(h.start_ms + a, 0, t.duration_ms - (h.duration_ms ?? j));
      o.cues.push({ ...structuredClone(h), id: r, name: `${h.name} copy`, start_ms: d }), this._sel = { kind: "cue", laneId: n.laneId, id: r };
    });
  }
  _moveLane(n, t) {
    this._change((o) => {
      const h = o.lanes.findIndex((a) => a.id === n), r = h + t;
      r < 0 || r >= o.lanes.length || ([o.lanes[h], o.lanes[r]] = [o.lanes[r], o.lanes[h]]);
    });
  }
  _setDuration(n) {
    const t = W(fe(n, j), 1e3, 864e5), o = this._tl;
    (o.lanes.some((r) => r.cues.some((a) => a.start_ms + (a.duration_ms ?? 0) > t || a.start_ms >= t)) || o.gates.some((r) => r.at_ms >= t)) && !confirm("Some cues or gates are past the new end. Move them inside?") || this._change((r) => {
      r.duration_ms = t;
      for (const a of r.lanes)
        for (const d of a.cues)
          d.duration_ms && (d.duration_ms = Math.min(d.duration_ms, t - j)), d.start_ms = W(d.start_ms, 0, t - (d.duration_ms ?? j));
      for (const a of r.gates) a.at_ms = W(a.at_ms, 0, t - j);
    });
  }
  // ------------------------------------------------------------ dragging
  _down(n, t) {
    n.button === 0 && (n.stopPropagation(), n.currentTarget.setPointerCapture(n.pointerId), this._sel = t.kind === "gate" ? { kind: "gate", id: t.id } : { kind: "cue", laneId: t.laneId, id: t.id }, this._drag = { ...t, startX: n.clientX, moved: !1 });
  }
  _move(n) {
    const t = this._drag;
    if (!t || !this._tl) return;
    const o = (n.clientX - t.startX) / this._pps * 1e3;
    !t.moved && Math.abs(n.clientX - t.startX) < 3 || (t.moved || (this._undo.push(JSON.stringify(this._tl)), this._redo = [], t.moved = !0), this._change((h) => {
      const r = h.duration_ms;
      if (t.kind === "gate") {
        const d = h.gates.find((c) => c.id === t.id);
        d.at_ms = W(fe(t.orig + o, this._snap), 0, r - j);
        return;
      }
      const a = this._laneOf(h, t.laneId).cues.find((d) => d.id === t.id);
      t.mode === "resize" ? a.duration_ms = W(fe(t.orig + o, this._snap), j, r - a.start_ms) : a.start_ms = W(fe(t.orig + o, this._snap), 0, r - (a.duration_ms ?? j));
    }, !1));
  }
  _up() {
    this._drag = null;
  }
  _laneDblClick(n, t) {
    const o = n.currentTarget.getBoundingClientRect();
    this._addCue(t, (n.clientX - o.left) / this._pps * 1e3);
  }
  // ------------------------------------------------------------- service
  async _call(n, t) {
    if (!(!this.hass || !this._entityId) && !(this._dirty && n === "media_player" && t === "media_play" && this._entity?.state === "idle" && (!confirm("Play uses the last saved version. Save your changes first?") || (await this._save(), this._dirty))))
      try {
        await this.hass.callService(n, t, { entity_id: this._entityId });
      } catch (o) {
        this._error = o.message ?? String(o);
      }
  }
  async _testCue(n) {
    if (this.hass)
      try {
        await this.hass.callWS({ type: "timelines/test_actions", actions: Te(n.action) }), this._flash(`Tested “${n.name}”`);
      } catch (t) {
        this._error = `Test failed: ${t.message ?? t}`;
      }
  }
  _back() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  // -------------------------------------------------------------- render
  render() {
    const n = this._tl;
    if (!n) return C`<div class="pad">${this._error || "Loading…"}</div>`;
    const t = this._entity, o = t?.attributes.timeline_state ?? "idle", h = !!t?.attributes.waiting;
    return C`
      <div class="header">
        <button class="icon" aria-label="Back to timelines" @click=${this._back}>
          <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <input
          class="title"
          aria-label="Timeline name"
          .value=${n.name}
          @change=${(r) => this._change((a) => a.name = r.target.value.trim() || a.name)}
        />
        <span class="spacer"></span>
        ${this._notice ? C`<span class="notice">${this._notice}</span>` : R}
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
        <button @click=${() => this._call("timelines", "reset")}>Reset room</button>
        ${h ? C`<button class="go" @click=${() => this._call("timelines", "release_gate")}>Go</button>` : R}
        <span class="mono pos">${de(this._positionMs())} / ${de(n.duration_ms, !1)}</span>
        ${h ? C`<span class="chip waiting">Waiting: ${t?.attributes.waiting_for}</span>` : R}
        ${t?.attributes.game_clock_remaining != null ? C`<span class="mono">Game clock ${de(t.attributes.game_clock_remaining * 1e3, !1)}</span>` : R}
        <span class="spacer"></span>
        <label class="field">Snap
          <select @change=${(r) => this._snap = Number(r.target.value)}>
            ${Fn.map((r) => C`<option value=${r} ?selected=${r === this._snap}>${r / 1e3} s</option>`)}
          </select>
        </label>
        <label class="field">Zoom
          <input type="range" min="0" max="100" .value=${String(this._zoomSlider())}
            @input=${(r) => this._setZoom(Number(r.target.value))} />
        </label>
        <button @click=${this._addLane}>+ Lane</button>
        <button @click=${this._addGate}>+ Gate</button>
      </div>

      ${this._error ? C`<p class="error" role="alert">${this._error} <button class="link" @click=${() => this._error = ""}>Dismiss</button></p>` : R}
      ${t?.attributes.last_error ? C`<p class="error">${t.attributes.last_error}</p>` : R}

      <div class="body ${this.narrow ? "narrow" : ""}">
        <div class="tracks" @pointermove=${this._move} @pointerup=${this._up} @pointercancel=${this._up}>
          ${this._renderTracks(n)}
        </div>
        <aside class="inspector">${this._renderInspector(n)}</aside>
      </div>
    `;
  }
  _zoomSlider() {
    return this._pxPerSec ? Math.round(Math.log(this._pxPerSec / 2) / Math.log(200) * 100) : 0;
  }
  _setZoom(n) {
    this._pxPerSec = n === 0 ? 0 : 2 * Math.pow(200, n / 100);
  }
  _renderTracks(n) {
    const t = this._x(n.duration_ms), o = this._x(this._positionMs()), h = this._entity?.attributes.current_cue, r = this._entity?.attributes.timeline_state !== "idle" && !!this._entity;
    return C`
      <div class="grid" style="width:${We + t + 48}px">
        <div class="ruler-row">
          <div class="label-col ruler-corner">
            <label class="field small">Length
              <input class="mono" .value=${de(n.duration_ms, !1)} aria-label="Timeline length (m:ss)"
                @change=${(a) => {
      const [d, c] = a.target.value.split(":").map(Number), _ = ((d || 0) * 60 + (c || 0)) * 1e3;
      _ > 0 && this._setDuration(_), this.requestUpdate();
    }} />
            </label>
          </div>
          <div class="ruler" style="width:${t}px">
            ${this._ticks().map((a) => C`<span class="tick" style="left:${this._x(a.ms)}px">${a.label}</span>`)}
          </div>
        </div>

        ${n.lanes.map((a, d) => {
      const c = tn[d % tn.length], _ = this._sel?.kind === "lane" && this._sel.id === a.id;
      return C`
            <div class="lane-row ${a.muted ? "muted" : ""}">
              <button class="label-col lane-label ${_ ? "selected" : ""}" @click=${() => this._sel = { kind: "lane", id: a.id }}>
                <span class="swatch" style="background:${c}"></span>
                <span class="lane-name">${a.name}</span>
                ${a.muted ? C`<span class="tag">muted</span>` : R}
              </button>
              <div class="lane" style="width:${t}px" @dblclick=${(l) => this._laneDblClick(l, a.id)}
                title="Double-click to add a cue here">
                ${a.cues.map((l) => {
        const p = this._sel?.kind === "cue" && this._sel.id === l.id, k = r && h === l.name, I = Math.max(this._x(l.duration_ms ?? 0), 64);
        return C`
                    <div class="cue ${p ? "selected" : ""} ${k ? "active" : ""} ${l.enabled ? "" : "disabled"}"
                      role="button" tabindex="0" aria-label="Cue ${l.name} at ${de(l.start_ms)}"
                      style="left:${this._x(l.start_ms)}px;width:${I}px;--c:${c}"
                      @pointerdown=${(M) => this._down(M, { kind: "cue", id: l.id, laneId: a.id, mode: "move", orig: l.start_ms })}
                      @keydown=${(M) => M.key === "Enter" && (this._sel = { kind: "cue", laneId: a.id, id: l.id })}>
                      <div class="cue-name">${l.name}</div>
                      <div class="cue-sub">${On(l.action)}</div>
                      ${l.duration_ms ? C`<div class="resize" title="Drag to change the length"
                            @pointerdown=${(M) => this._down(M, { kind: "cue", id: l.id, laneId: a.id, mode: "resize", orig: l.duration_ms })}></div>` : C`<div class="instant" title="Instant cue"></div>`}
                    </div>`;
      })}
              </div>
            </div>`;
    })}

        <div class="lane-row add-row">
          <div class="label-col"><button class="ghost" @click=${this._addLane}>+ Add lane</button></div>
          <div class="lane empty" style="width:${t}px">
            ${n.lanes.length === 0 ? C`<span class="hint">Add a lane, then double-click in it to place a cue.</span>` : R}
          </div>
        </div>

        <div class="overlay" style="left:${We}px;width:${t}px">
          ${n.gates.map((a) => {
      const d = this._sel?.kind === "gate" && this._sel.id === a.id, c = this._entity?.attributes.waiting_for === a.name && this._entity?.attributes.waiting;
      return C`
              <div class="gate-line ${c ? "waiting" : ""}" style="left:${this._x(a.at_ms)}px"></div>
              <div class="gate-tag ${d ? "selected" : ""} ${c ? "waiting" : ""}" role="button" tabindex="0"
                aria-label="Gate ${a.name} at ${de(a.at_ms)}" style="left:${this._x(a.at_ms)}px"
                @pointerdown=${(_) => this._down(_, { kind: "gate", id: a.id, mode: "move", orig: a.at_ms })}
                @keydown=${(_) => _.key === "Enter" && (this._sel = { kind: "gate", id: a.id })}>
                Wait: ${a.name}
              </div>`;
    })}
          ${this._entity ? C`<div class="playhead" style="left:${o}px"></div>` : R}
        </div>
      </div>
      <p class="hint">Drag cues and gates to move them, drag a cue's right edge to change its length. Double-click a lane to add a cue. Delete removes the selection.</p>
    `;
  }
  // ------------------------------------------------------------ inspector
  _renderInspector(n) {
    const t = this._find(this._sel);
    if (!this._sel || !t) return this._renderSettings(n);
    const o = this._sel, h = (c) => C`
      <div class="insp-head">
        <span class="insp-title">${c}</span>
        <button class="link" @click=${() => this._sel = null}>Timeline settings</button>
      </div>`;
    if (o.kind === "lane") {
      const c = t, _ = n.lanes.indexOf(n.lanes.find((l) => l.id === c.id));
      return C`${h("Lane")}
        ${this._text("Name", c.name, (l) => this._change((p) => this._laneOf(p, c.id).name = l))}
        <label class="check"><input type="checkbox" .checked=${c.muted}
          @change=${(l) => this._change((p) => this._laneOf(p, c.id).muted = l.target.checked)} />
          Muted (its cues don't run)</label>
        <div class="row">
          <button ?disabled=${_ === 0} @click=${() => this._moveLane(c.id, -1)}>Move up</button>
          <button ?disabled=${_ === n.lanes.length - 1} @click=${() => this._moveLane(c.id, 1)}>Move down</button>
        </div>
        <div class="row">
          <button @click=${() => this._addCue(c.id)}>+ Cue at playhead</button>
          <button class="danger" @click=${this._deleteSelected}>Delete lane</button>
        </div>`;
    }
    if (o.kind === "gate") {
      const c = t, _ = (l) => this._change((p) => l(p.gates.find((k) => k.id === c.id)));
      return C`${h("Gate")}
        ${this._text("Name", c.name, (l) => _((p) => p.name = l))}
        ${this._time("At", c.at_ms, (l) => _((p) => p.at_ms = W(l, 0, n.duration_ms - j)))}
        <tl-config-editor .hass=${this.hass} kind="trigger" label="Continue when (any of these triggers)"
          .value=${c.triggers} @value-changed=${(l) => _((p) => p.triggers = l.detail.value)}></tl-config-editor>
        <label class="check"><input type="checkbox" .checked=${c.timeout_ms != null}
          @change=${(l) => _((p) => {
        l.target.checked ? p.timeout_ms = 6e4 : delete p.timeout_ms;
      })} /> Timeout</label>
        ${c.timeout_ms != null ? C`${this._time("Wait at most", c.timeout_ms, (l) => _((p) => p.timeout_ms = Math.max(j, l)))}
              <label class="field">Then
                <select @change=${(l) => _((p) => p.on_timeout = l.target.value)}>
                  <option value="continue" ?selected=${c.on_timeout === "continue"}>Continue the show</option>
                  <option value="stop" ?selected=${c.on_timeout === "stop"}>Stop the show</option>
                </select></label>` : C`<p class="muted">No timeout: waits until a trigger fires or someone presses Go.</p>`}
        <div class="row"><button class="danger" @click=${this._deleteSelected}>Delete gate</button></div>`;
    }
    const r = t, a = o.laneId, d = (c) => this._change((_) => c(this._laneOf(_, a).cues.find((l) => l.id === r.id)));
    return C`${h("Cue")}
      ${this._text("Name", r.name, (c) => d((_) => _.name = c))}
      ${this._time("Start", r.start_ms, (c) => d((_) => _.start_ms = W(c, 0, n.duration_ms - (_.duration_ms ?? j))))}
      <label class="check"><input type="checkbox" .checked=${r.duration_ms != null}
        @change=${(c) => d((_) => {
      c.target.checked ? _.duration_ms = Math.min(5e3, n.duration_ms - _.start_ms) : (delete _.duration_ms, delete _.end_action);
    })} /> Has a length (with an end action)</label>
      ${r.duration_ms != null ? this._time("Length", r.duration_ms, (c) => d((_) => _.duration_ms = W(c, j, n.duration_ms - _.start_ms))) : R}
      <label class="check"><input type="checkbox" .checked=${r.enabled}
        @change=${(c) => d((_) => _.enabled = c.target.checked)} /> Enabled</label>
      <tl-config-editor .hass=${this.hass} kind="action" label="Action"
        .value=${Te(r.action)} @value-changed=${(c) => d((_) => _.action = c.detail.value)}></tl-config-editor>
      ${r.duration_ms != null ? C`<tl-config-editor .hass=${this.hass} kind="action" label="End action (when the length is over)"
            .value=${Te(r.end_action)} @value-changed=${(c) => d((_) => _.end_action = c.detail.value)}></tl-config-editor>` : R}
      <div class="row">
        <button @click=${() => this._testCue(r)}>Test cue now</button>
        <button @click=${this._duplicateCue}>Duplicate</button>
        <button class="danger" @click=${this._deleteSelected}>Delete</button>
      </div>`;
  }
  _renderSettings(n) {
    const t = n.settings;
    return C`
      <div class="insp-head"><span class="insp-title">Timeline settings</span></div>
      <p class="muted small">Select a cue, gate or lane to edit it.</p>
      ${this._time("Length", n.duration_ms, (o) => this._setDuration(o))}
      <label class="check"><input type="checkbox" .checked=${t.loop.enabled}
        @change=${(o) => this._change((h) => h.settings.loop.enabled = o.target.checked)} /> Loop</label>
      ${t.loop.enabled ? C`<label class="field">Play
            <input type="number" min="1" placeholder="forever" .value=${t.loop.count == null ? "" : String(t.loop.count)}
              @change=${(o) => {
      const h = o.target.value;
      this._change((r) => r.settings.loop.count = h ? Math.max(1, Math.round(Number(h))) : null);
    }} /> times (empty = forever)</label>` : R}
      <label class="check"><input type="checkbox" .checked=${t.game_clock_ms != null}
        @change=${(o) => this._change((h) => h.settings.game_clock_ms = o.target.checked ? 36e5 : null)} />
        Game clock (keeps running while gates wait)</label>
      ${t.game_clock_ms != null ? this._time("Game time", t.game_clock_ms, (o) => this._change((h) => h.settings.game_clock_ms = Math.max(1e3, o))) : R}
      <label class="field">If HA restarts mid-show
        <select @change=${(o) => this._change((h) => h.settings.on_restart = o.target.value)}>
          <option value="paused" ?selected=${t.on_restart === "paused"}>Stay paused (game master resumes)</option>
          <option value="resume" ?selected=${t.on_restart === "resume"}>Resume where it was</option>
          <option value="stopped" ?selected=${t.on_restart === "stopped"}>Stay stopped</option>
        </select></label>
      <label class="field">Reset room
        <select @change=${(o) => this._change((h) => h.settings.reset.mode = o.target.value)}>
          <option value="lane" ?selected=${t.reset.mode === "lane"}>Run the reset actions below</option>
          <option value="restore" ?selected=${t.reset.mode === "restore"}>Restore everything to how it was before play</option>
        </select></label>
      ${t.reset.mode === "lane" ? C`<tl-config-editor .hass=${this.hass} kind="action" label="Reset actions"
            .value=${t.reset.actions} @value-changed=${(o) => this._change((h) => h.settings.reset.actions = o.detail.value)}></tl-config-editor>` : R}
    `;
  }
  _text(n, t, o) {
    return C`<label class="field">${n}
      <input .value=${t} @change=${(h) => {
      const r = h.target.value.trim();
      r && o(r);
    }} /></label>`;
  }
  /** A time field in seconds (one decimal), stored in ms on the grid. */
  _time(n, t, o) {
    return C`<label class="field">${n}
      <span class="with-unit"><input type="number" step="0.1" min="0" .value=${(t / 1e3).toFixed(1)}
        @change=${(h) => {
      const r = Number(h.target.value);
      Number.isNaN(r) || o(fe(r * 1e3, j)), this.requestUpdate();
    }} /> s <span class="muted mono">${de(t)}</span></span></label>`;
  }
};
H.styles = $i`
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
      width: ${We}px; flex: none; box-sizing: border-box; position: sticky; left: 0; z-index: 3;
      background: var(--card-background-color); border-right: 1px solid var(--divider-color);
    }
    .ruler-corner { display: flex; align-items: center; padding: 0 10px; height: 40px; border-bottom: 1px solid var(--divider-color); }
    .ruler-corner .field { flex-direction: row; align-items: center; }
    .ruler { position: relative; height: 40px; border-bottom: 1px solid var(--divider-color); }
    .tick {
      position: absolute; top: 22px; font-size: 11px; color: var(--secondary-text-color); padding-left: 4px;
      border-left: 1px solid var(--divider-color); height: 18px; font-family: ui-monospace, monospace;
    }
    .lane-row { height: 56px; border-bottom: 1px solid var(--divider-color); }
    .lane-label {
      display: flex; align-items: center; gap: 8px; padding: 0 12px; text-align: left; border-radius: 0; border-width: 0 1px 0 0;
      min-height: 0; height: 100%; font-weight: 500;
    }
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

    .overlay { position: absolute; top: 0; bottom: 0; pointer-events: none; z-index: 2; }
    .gate-line { position: absolute; top: 40px; bottom: 0; border-left: 2px dashed var(--warning-color, #ffa600); }
    .gate-tag {
      position: absolute; top: 3px; transform: translateX(-2px); pointer-events: auto; cursor: grab; touch-action: none;
      font-size: 11.5px; font-weight: 600; padding: 2px 8px; border-radius: 6px; white-space: nowrap; z-index: 4;
      background: color-mix(in srgb, var(--warning-color, #ffa600) 25%, var(--card-background-color));
      border: 1px solid var(--warning-color, #ffa600);
    }
    .gate-tag.selected { outline: 2px solid var(--primary-text-color); }
    .gate-tag.waiting, .gate-line.waiting { animation: pulse 1.2s ease-in-out infinite; }
    .playhead { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--primary-color); z-index: 5; }
    .playhead::before {
      content: ""; position: absolute; top: 0; left: -6px; border: 7px solid transparent; border-top-color: var(--primary-color);
    }
    @keyframes pulse { 50% { opacity: 0.5; } }
  `;
G([
  ee({ attribute: !1 })
], H.prototype, "hass", 2);
G([
  ee()
], H.prototype, "timelineId", 2);
G([
  ee({ type: Boolean })
], H.prototype, "narrow", 2);
G([
  N()
], H.prototype, "_tl", 2);
G([
  N()
], H.prototype, "_sel", 2);
G([
  N()
], H.prototype, "_dirty", 2);
G([
  N()
], H.prototype, "_saving", 2);
G([
  N()
], H.prototype, "_error", 2);
G([
  N()
], H.prototype, "_notice", 2);
G([
  N()
], H.prototype, "_snap", 2);
G([
  N()
], H.prototype, "_pxPerSec", 2);
G([
  N()
], H.prototype, "_drag", 2);
G([
  kn(".tracks")
], H.prototype, "_tracksEl", 2);
H = G([
  Ci("timeline-editor")
], H);
var Yn = Object.defineProperty, qn = Object.getOwnPropertyDescriptor, X = (n, t, o, h) => {
  for (var r = h > 1 ? void 0 : h ? qn(t, o) : t, a = n.length - 1, d; a >= 0; a--)
    (d = n[a]) && (r = (h ? d(t, o, r) : d(r)) || r);
  return h && r && Yn(t, o, r), r;
};
let B = class extends Si {
  constructor() {
    super(...arguments), this.narrow = !1, this._timelines = [], this._loading = !0, this._error = "", this._newName = "", this._logOpen = {}, this._logs = {}, this._editId = null, this._editText = "", this._editError = "", this._saving = !1, this._loaded = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this._ticker = window.setInterval(() => {
      this._timelines.some((n) => this._entity(n)?.attributes.timeline_state === "playing") && this.requestUpdate();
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
    const n = this.route?.path?.match(/^\/edit\/([^/]+)/);
    return n ? decodeURIComponent(n[1]) : null;
  }
  _navigate(n) {
    history.pushState(null, "", `${this.route?.prefix ?? "/timelines"}${n}`), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
  }
  _closeEditor() {
    const n = this.shadowRoot?.querySelector("timeline-editor");
    n && !n.canLeave() || (this._navigate(""), this._refresh());
  }
  // ------------------------------------------------------------------ data
  async _refresh() {
    if (this.hass)
      try {
        this._timelines = await this.hass.callWS({ type: "timelines/list" }), this._error = "";
      } catch (n) {
        this._error = `Could not load timelines: ${this._msg(n)}`;
      } finally {
        this._loading = !1;
      }
  }
  async _pollLogs() {
    if (this.hass)
      for (const n of Object.keys(this._logOpen).filter((t) => this._logOpen[t]))
        try {
          const t = await this.hass.callWS({ type: "timelines/run_log", timeline_id: n, limit: 30 });
          this._logs = { ...this._logs, [n]: t };
        } catch {
        }
  }
  _msg(n) {
    return n?.message ?? String(n);
  }
  _entity(n) {
    return n.entity_id ? this.hass?.states[n.entity_id] : void 0;
  }
  _position(n) {
    if (!n) return 0;
    let t = Number(n.attributes.media_position ?? 0);
    return n.attributes.timeline_state === "playing" && !n.attributes.waiting && n.attributes.media_position_updated_at && (t += (Date.now() - new Date(n.attributes.media_position_updated_at).getTime()) / 1e3), Math.min(t, Number(n.attributes.media_duration ?? t));
  }
  _fmt(n, t = !1) {
    const o = Math.max(0, n), h = Math.floor(o / 60), r = o - h * 60, a = t ? r.toFixed(1).padStart(4, "0") : String(Math.floor(r)).padStart(2, "0");
    return `${h}:${a}`;
  }
  // -------------------------------------------------------------- controls
  async _service(n, t, o) {
    if (!(!this.hass || !o.entity_id))
      try {
        await this.hass.callService(n, t, { entity_id: o.entity_id }), this._error = "";
      } catch (h) {
        this._error = `${o.name}: ${this._msg(h)}`;
      }
  }
  async _create(n) {
    n.preventDefault();
    const t = this._newName.trim();
    if (!(!t || !this.hass))
      try {
        const o = await this.hass.callWS({ type: "timelines/create", name: t });
        this._newName = "", await this._refresh(), this._navigate(`/edit/${encodeURIComponent(o.id)}`);
      } catch (o) {
        this._error = `Could not create timeline: ${this._msg(o)}`;
      }
  }
  async _delete(n) {
    if (!(!this.hass || !confirm(`Delete timeline “${n.name}”? This cannot be undone.`)))
      try {
        await this.hass.callWS({ type: "timelines/delete", timeline_id: n.id }), await this._refresh();
      } catch (t) {
        this._error = `Could not delete timeline: ${this._msg(t)}`;
      }
  }
  async _openEditor(n) {
    if (this.hass)
      try {
        const t = await this.hass.callWS({ type: "timelines/get", timeline_id: n.id });
        this._editText = Ke(t, { lineWidth: 120, noRefs: !0 }), this._editError = "", this._editId = n.id;
      } catch (t) {
        this._error = `Could not open timeline: ${this._msg(t)}`;
      }
  }
  async _saveEditor() {
    if (!this.hass || !this._editId) return;
    let n;
    try {
      if (n = xn(this._editText), !n || typeof n != "object") throw new Error("The YAML must describe one timeline.");
    } catch (t) {
      this._editError = `YAML error: ${this._msg(t)}`;
      return;
    }
    n.id = this._editId, this._saving = !0;
    try {
      await this.hass.callWS({ type: "timelines/save", timeline: n }), this._editId = null, await this._refresh();
    } catch (t) {
      this._editError = this._msg(t);
    } finally {
      this._saving = !1;
    }
  }
  _insertExample() {
    const n = this._timelines.find((t) => t.id === this._editId);
    n && (this._editText.trim() && !confirm("Replace the editor content with the example?") || (this._editText = Ln(n.id, n.name)));
  }
  // ---------------------------------------------------------------- render
  render() {
    const n = this._editingId;
    return n ? C`<div class="toolbar">
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
          <div class="title">Timelines</div>
        </div>
        <timeline-editor
          .hass=${this.hass}
          .narrow=${this.narrow}
          .timelineId=${n}
          @close=${this._closeEditor}
        ></timeline-editor>` : C`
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
            @input=${(t) => this._newName = t.target.value}
            placeholder="e.g. The Lab"
            maxlength="100"
          />
          <button type="submit" ?disabled=${!this._newName.trim()}>Create</button>
        </form>

        ${this._error ? C`<p class="error" role="alert">${this._error}</p>` : R}

        ${this._loading ? C`<p class="muted">Loading…</p>` : this._timelines.length === 0 ? C`<p class="muted">No timelines yet. Create one above.</p>` : C`<div class="list">${this._timelines.map((t) => this._renderTimeline(t))}</div>`}
        <p class="muted note">
          Open a timeline with “Edit” to build it on the timeline; “YAML” edits the same timeline as text.
        </p>
      </div>
      ${this._editId ? this._renderEditor() : R}
    `;
  }
  _renderTimeline(n) {
    const t = this._entity(n), o = t?.attributes.timeline_state ?? t?.state ?? "unavailable", h = o === "playing", r = !!t?.attributes.waiting, a = this._position(t), d = n.duration_ms / 1e3, c = d ? Math.min(100, a / d * 100) : 0, _ = t?.attributes.game_clock_remaining, l = r ? "waiting" : o, p = !!this._logOpen[n.id];
    return C`
      <section class="card">
        <div class="row">
          <div class="grow">
            <div class="name">${n.name}</div>
            <div class="muted">
              ${this._fmt(d)} · ${n.lanes} lanes · ${n.cues} cues · ${n.gates} gates
              ${n.entity_id ? C`· <span class="mono">${n.entity_id}</span>` : R}
            </div>
          </div>
          <span class="chip ${l}">${l}</span>
        </div>

        <div class="progress" aria-hidden="true"><div style="width:${c}%"></div></div>
        <div class="row small">
          <span class="mono">${this._fmt(a, !0)} / ${this._fmt(d)}</span>
          <span class="grow">
            ${r ? C`Waiting at gate: <b>${t?.attributes.waiting_for}</b>` : t?.attributes.current_cue ? C`Now: ${t.attributes.current_cue}` : R}
          </span>
          ${_ != null ? C`<span class="mono">Game clock ${this._fmt(_)}</span>` : R}
        </div>
        ${t?.attributes.last_error ? C`<p class="error">${t.attributes.last_error}</p>` : R}

        <div class="row buttons">
          <button @click=${() => this._service("media_player", h ? "media_pause" : "media_play", n)}>
            ${h ? "Pause" : o === "paused" ? "Resume" : "Play"}
          </button>
          <button class="secondary" @click=${() => this._service("media_player", "media_stop", n)}>Stop</button>
          <button class="secondary" @click=${() => this._service("timelines", "reset", n)}>Reset room</button>
          ${r ? C`<button class="go" @click=${() => this._service("timelines", "release_gate", n)}>Go</button>` : R}
          <span class="grow"></span>
          <button @click=${() => this._navigate(`/edit/${encodeURIComponent(n.id)}`)}>Edit</button>
          <button class="secondary" @click=${() => this._openEditor(n)}>YAML</button>
          <button
            class="secondary"
            aria-expanded=${p}
            @click=${() => {
      this._logOpen = { ...this._logOpen, [n.id]: !p }, p || this._pollLogs();
    }}
          >
            Run log
          </button>
          <button class="danger" @click=${() => this._delete(n)}>Delete</button>
        </div>

        ${p ? C`<ol class="log">
              ${(this._logs[n.id] ?? []).map(
      (k) => C`<li class=${k.kind}>
                  <span class="mono">${this._fmt(k.t_ms / 1e3, !0)}</span>
                  <span class="grow">${k.text}</span>
                  ${k.drift_ms != null ? C`<span class="mono muted">+${k.drift_ms} ms</span>` : R}
                </li>`
    )}
              ${(this._logs[n.id] ?? []).length === 0 ? C`<li class="muted">Nothing yet. Press Play.</li>` : R}
            </ol>` : R}
      </section>
    `;
  }
  _renderEditor() {
    const n = this._timelines.find((t) => t.id === this._editId);
    return C`
      <div class="backdrop" @click=${(t) => t.target === t.currentTarget && (this._editId = null)}>
        <div class="dialog" role="dialog" aria-modal="true" aria-label="Edit timeline as YAML">
          <div class="row">
            <div class="name grow">Edit “${n?.name}” as YAML</div>
            <button class="secondary" @click=${this._insertExample}>Insert example</button>
          </div>
          <p class="muted small">
            Times are in milliseconds on the 100 ms grid. Cue actions and gate triggers use the same YAML as
            scripts and automations.
          </p>
          <textarea
            spellcheck="false"
            .value=${this._editText}
            @input=${(t) => this._editText = t.target.value}
          ></textarea>
          ${this._editError ? C`<p class="error" role="alert">${this._editError}</p>` : R}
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
B.styles = $i`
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
  ee({ attribute: !1 })
], B.prototype, "hass", 2);
X([
  ee({ type: Boolean })
], B.prototype, "narrow", 2);
X([
  ee({ attribute: !1 })
], B.prototype, "route", 2);
X([
  N()
], B.prototype, "_timelines", 2);
X([
  N()
], B.prototype, "_loading", 2);
X([
  N()
], B.prototype, "_error", 2);
X([
  N()
], B.prototype, "_newName", 2);
X([
  N()
], B.prototype, "_logOpen", 2);
X([
  N()
], B.prototype, "_logs", 2);
X([
  N()
], B.prototype, "_editId", 2);
X([
  N()
], B.prototype, "_editText", 2);
X([
  N()
], B.prototype, "_editError", 2);
X([
  N()
], B.prototype, "_saving", 2);
B = X([
  Ci("timelines-panel")
], B);
export {
  B as TimelinesPanel
};
