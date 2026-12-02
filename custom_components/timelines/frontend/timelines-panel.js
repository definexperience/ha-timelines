/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const st = globalThis, Bt = st.ShadowRoot && (st.ShadyCSS === void 0 || st.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Wt = Symbol(), ei = /* @__PURE__ */ new WeakMap();
let Fi = class {
  constructor(t, r, s) {
    if (this._$cssResult$ = !0, s !== Wt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = r;
  }
  get styleSheet() {
    let t = this.o;
    const r = this.t;
    if (Bt && t === void 0) {
      const s = r !== void 0 && r.length === 1;
      s && (t = ei.get(r)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && ei.set(r, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const cn = (i) => new Fi(typeof i == "string" ? i : i + "", void 0, Wt), Kt = (i, ...t) => {
  const r = i.length === 1 ? i[0] : t.reduce((s, o, l) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + i[l + 1], i[0]);
  return new Fi(r, i, Wt);
}, un = (i, t) => {
  if (Bt) i.adoptedStyleSheets = t.map((r) => r instanceof CSSStyleSheet ? r : r.styleSheet);
  else for (const r of t) {
    const s = document.createElement("style"), o = st.litNonce;
    o !== void 0 && s.setAttribute("nonce", o), s.textContent = r.cssText, i.appendChild(s);
  }
}, ti = Bt ? (i) => i : (i) => i instanceof CSSStyleSheet ? ((t) => {
  let r = "";
  for (const s of t.cssRules) r += s.cssText;
  return cn(r);
})(i) : i;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: dn, defineProperty: hn, getOwnPropertyDescriptor: pn, getOwnPropertyNames: fn, getOwnPropertySymbols: mn, getPrototypeOf: gn } = Object, dt = globalThis, ii = dt.trustedTypes, _n = ii ? ii.emptyScript : "", yn = dt.reactiveElementPolyfillSupport, De = (i, t) => i, ct = { toAttribute(i, t) {
  switch (t) {
    case Boolean:
      i = i ? _n : null;
      break;
    case Object:
    case Array:
      i = i == null ? i : JSON.stringify(i);
  }
  return i;
}, fromAttribute(i, t) {
  let r = i;
  switch (t) {
    case Boolean:
      r = i !== null;
      break;
    case Number:
      r = i === null ? null : Number(i);
      break;
    case Object:
    case Array:
      try {
        r = JSON.parse(i);
      } catch {
        r = null;
      }
  }
  return r;
} }, Gt = (i, t) => !dn(i, t), ni = { attribute: !0, type: String, converter: ct, reflect: !1, useDefault: !1, hasChanged: Gt };
Symbol.metadata ??= Symbol("metadata"), dt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let we = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, r = ni) {
    if (r.state && (r.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((r = Object.create(r)).wrapped = !0), this.elementProperties.set(t, r), !r.noAccessor) {
      const s = Symbol(), o = this.getPropertyDescriptor(t, s, r);
      o !== void 0 && hn(this.prototype, t, o);
    }
  }
  static getPropertyDescriptor(t, r, s) {
    const { get: o, set: l } = pn(this.prototype, t) ?? { get() {
      return this[r];
    }, set(a) {
      this[r] = a;
    } };
    return { get: o, set(a) {
      const u = o?.call(this);
      l?.call(this, a), this.requestUpdate(t, u, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? ni;
  }
  static _$Ei() {
    if (this.hasOwnProperty(De("elementProperties"))) return;
    const t = gn(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(De("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(De("properties"))) {
      const r = this.properties, s = [...fn(r), ...mn(r)];
      for (const o of s) this.createProperty(o, r[o]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const r = litPropertyMetadata.get(t);
      if (r !== void 0) for (const [s, o] of r) this.elementProperties.set(s, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [r, s] of this.elementProperties) {
      const o = this._$Eu(r, s);
      o !== void 0 && this._$Eh.set(o, r);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const r = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const o of s) r.unshift(ti(o));
    } else t !== void 0 && r.push(ti(t));
    return r;
  }
  static _$Eu(t, r) {
    const s = r.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), r = this.constructor.elementProperties;
    for (const s of r.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return un(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, r, s) {
    this._$AK(t, s);
  }
  _$ET(t, r) {
    const s = this.constructor.elementProperties.get(t), o = this.constructor._$Eu(t, s);
    if (o !== void 0 && s.reflect === !0) {
      const l = (s.converter?.toAttribute !== void 0 ? s.converter : ct).toAttribute(r, s.type);
      this._$Em = t, l == null ? this.removeAttribute(o) : this.setAttribute(o, l), this._$Em = null;
    }
  }
  _$AK(t, r) {
    const s = this.constructor, o = s._$Eh.get(t);
    if (o !== void 0 && this._$Em !== o) {
      const l = s.getPropertyOptions(o), a = typeof l.converter == "function" ? { fromAttribute: l.converter } : l.converter?.fromAttribute !== void 0 ? l.converter : ct;
      this._$Em = o;
      const u = a.fromAttribute(r, l.type);
      this[o] = u ?? this._$Ej?.get(o) ?? u, this._$Em = null;
    }
  }
  requestUpdate(t, r, s, o = !1, l) {
    if (t !== void 0) {
      const a = this.constructor;
      if (o === !1 && (l = this[t]), s ??= a.getPropertyOptions(t), !((s.hasChanged ?? Gt)(l, r) || s.useDefault && s.reflect && l === this._$Ej?.get(t) && !this.hasAttribute(a._$Eu(t, s)))) return;
      this.C(t, r, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, r, { useDefault: s, reflect: o, wrapped: l }, a) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, a ?? r ?? this[t]), l !== !0 || a !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (r = void 0), this._$AL.set(t, r)), o === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (r) {
      Promise.reject(r);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [o, l] of this._$Ep) this[o] = l;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [o, l] of s) {
        const { wrapped: a } = l, u = this[o];
        a !== !0 || this._$AL.has(o) || u === void 0 || this.C(o, void 0, l, u);
      }
    }
    let t = !1;
    const r = this._$AL;
    try {
      t = this.shouldUpdate(r), t ? (this.willUpdate(r), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(r)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
    }
    t && this._$AE(r);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((r) => r.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq &&= this._$Eq.forEach((r) => this._$ET(r, this[r])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
we.elementStyles = [], we.shadowRootOptions = { mode: "open" }, we[De("elementProperties")] = /* @__PURE__ */ new Map(), we[De("finalized")] = /* @__PURE__ */ new Map(), yn?.({ ReactiveElement: we }), (dt.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Vt = globalThis, ri = (i) => i, ut = Vt.trustedTypes, oi = ut ? ut.createPolicy("lit-html", { createHTML: (i) => i }) : void 0, Hi = "$lit$", he = `lit$${Math.random().toFixed(9).slice(2)}$`, qi = "?" + he, bn = `<${qi}>`, be = document, Fe = () => be.createComment(""), He = (i) => i === null || typeof i != "object" && typeof i != "function", Xt = Array.isArray, vn = (i) => Xt(i) || typeof i?.[Symbol.iterator] == "function", $t = `[ 	
\f\r]`, Pe = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, si = /-->/g, li = />/g, me = RegExp(`>|${$t}(?:([^\\s"'>=/]+)(${$t}*=${$t}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), ai = /'/g, ci = /"/g, ji = /^(?:script|style|textarea|title)$/i, xn = (i) => (t, ...r) => ({ _$litType$: i, strings: t, values: r }), C = xn(1), Ae = Symbol.for("lit-noChange"), I = Symbol.for("lit-nothing"), ui = /* @__PURE__ */ new WeakMap(), _e = be.createTreeWalker(be, 129);
function Yi(i, t) {
  if (!Xt(i) || !i.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return oi !== void 0 ? oi.createHTML(t) : t;
}
const $n = (i, t) => {
  const r = i.length - 1, s = [];
  let o, l = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", a = Pe;
  for (let u = 0; u < r; u++) {
    const h = i[u];
    let c, p, b = -1, E = 0;
    for (; E < h.length && (a.lastIndex = E, p = a.exec(h), p !== null); ) E = a.lastIndex, a === Pe ? p[1] === "!--" ? a = si : p[1] !== void 0 ? a = li : p[2] !== void 0 ? (ji.test(p[2]) && (o = RegExp("</" + p[2], "g")), a = me) : p[3] !== void 0 && (a = me) : a === me ? p[0] === ">" ? (a = o ?? Pe, b = -1) : p[1] === void 0 ? b = -2 : (b = a.lastIndex - p[2].length, c = p[1], a = p[3] === void 0 ? me : p[3] === '"' ? ci : ai) : a === ci || a === ai ? a = me : a === si || a === li ? a = Pe : (a = me, o = void 0);
    const L = a === me && i[u + 1].startsWith("/>") ? " " : "";
    l += a === Pe ? h + bn : b >= 0 ? (s.push(c), h.slice(0, b) + Hi + h.slice(b) + he + L) : h + he + (b === -2 ? u : L);
  }
  return [Yi(i, l + (i[r] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class qe {
  constructor({ strings: t, _$litType$: r }, s) {
    let o;
    this.parts = [];
    let l = 0, a = 0;
    const u = t.length - 1, h = this.parts, [c, p] = $n(t, r);
    if (this.el = qe.createElement(c, s), _e.currentNode = this.el.content, r === 2 || r === 3) {
      const b = this.el.content.firstChild;
      b.replaceWith(...b.childNodes);
    }
    for (; (o = _e.nextNode()) !== null && h.length < u; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const b of o.getAttributeNames()) if (b.endsWith(Hi)) {
          const E = p[a++], L = o.getAttribute(b).split(he), X = /([.?@])?(.*)/.exec(E);
          h.push({ type: 1, index: l, name: X[2], strings: L, ctor: X[1] === "." ? An : X[1] === "?" ? kn : X[1] === "@" ? Sn : ht }), o.removeAttribute(b);
        } else b.startsWith(he) && (h.push({ type: 6, index: l }), o.removeAttribute(b));
        if (ji.test(o.tagName)) {
          const b = o.textContent.split(he), E = b.length - 1;
          if (E > 0) {
            o.textContent = ut ? ut.emptyScript : "";
            for (let L = 0; L < E; L++) o.append(b[L], Fe()), _e.nextNode(), h.push({ type: 2, index: ++l });
            o.append(b[E], Fe());
          }
        }
      } else if (o.nodeType === 8) if (o.data === qi) h.push({ type: 2, index: l });
      else {
        let b = -1;
        for (; (b = o.data.indexOf(he, b + 1)) !== -1; ) h.push({ type: 7, index: l }), b += he.length - 1;
      }
      l++;
    }
  }
  static createElement(t, r) {
    const s = be.createElement("template");
    return s.innerHTML = t, s;
  }
}
function ke(i, t, r = i, s) {
  if (t === Ae) return t;
  let o = s !== void 0 ? r._$Co?.[s] : r._$Cl;
  const l = He(t) ? void 0 : t._$litDirective$;
  return o?.constructor !== l && (o?._$AO?.(!1), l === void 0 ? o = void 0 : (o = new l(i), o._$AT(i, r, s)), s !== void 0 ? (r._$Co ??= [])[s] = o : r._$Cl = o), o !== void 0 && (t = ke(i, o._$AS(i, t.values), o, s)), t;
}
class wn {
  constructor(t, r) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = r;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: r }, parts: s } = this._$AD, o = (t?.creationScope ?? be).importNode(r, !0);
    _e.currentNode = o;
    let l = _e.nextNode(), a = 0, u = 0, h = s[0];
    for (; h !== void 0; ) {
      if (a === h.index) {
        let c;
        h.type === 2 ? c = new je(l, l.nextSibling, this, t) : h.type === 1 ? c = new h.ctor(l, h.name, h.strings, this, t) : h.type === 6 && (c = new En(l, this, t)), this._$AV.push(c), h = s[++u];
      }
      a !== h?.index && (l = _e.nextNode(), a++);
    }
    return _e.currentNode = be, o;
  }
  p(t) {
    let r = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, r), r += s.strings.length - 2) : s._$AI(t[r])), r++;
  }
}
class je {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, r, s, o) {
    this.type = 2, this._$AH = I, this._$AN = void 0, this._$AA = t, this._$AB = r, this._$AM = s, this.options = o, this._$Cv = o?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const r = this._$AM;
    return r !== void 0 && t?.nodeType === 11 && (t = r.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, r = this) {
    t = ke(this, t, r), He(t) ? t === I || t == null || t === "" ? (this._$AH !== I && this._$AR(), this._$AH = I) : t !== this._$AH && t !== Ae && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : vn(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== I && He(this._$AH) ? this._$AA.nextSibling.data = t : this.T(be.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: r, _$litType$: s } = t, o = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = qe.createElement(Yi(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === o) this._$AH.p(r);
    else {
      const l = new wn(o, this), a = l.u(this.options);
      l.p(r), this.T(a), this._$AH = l;
    }
  }
  _$AC(t) {
    let r = ui.get(t.strings);
    return r === void 0 && ui.set(t.strings, r = new qe(t)), r;
  }
  k(t) {
    Xt(this._$AH) || (this._$AH = [], this._$AR());
    const r = this._$AH;
    let s, o = 0;
    for (const l of t) o === r.length ? r.push(s = new je(this.O(Fe()), this.O(Fe()), this, this.options)) : s = r[o], s._$AI(l), o++;
    o < r.length && (this._$AR(s && s._$AB.nextSibling, o), r.length = o);
  }
  _$AR(t = this._$AA.nextSibling, r) {
    for (this._$AP?.(!1, !0, r); t !== this._$AB; ) {
      const s = ri(t).nextSibling;
      ri(t).remove(), t = s;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class ht {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, r, s, o, l) {
    this.type = 1, this._$AH = I, this._$AN = void 0, this.element = t, this.name = r, this._$AM = o, this.options = l, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = I;
  }
  _$AI(t, r = this, s, o) {
    const l = this.strings;
    let a = !1;
    if (l === void 0) t = ke(this, t, r, 0), a = !He(t) || t !== this._$AH && t !== Ae, a && (this._$AH = t);
    else {
      const u = t;
      let h, c;
      for (t = l[0], h = 0; h < l.length - 1; h++) c = ke(this, u[s + h], r, h), c === Ae && (c = this._$AH[h]), a ||= !He(c) || c !== this._$AH[h], c === I ? t = I : t !== I && (t += (c ?? "") + l[h + 1]), this._$AH[h] = c;
    }
    a && !o && this.j(t);
  }
  j(t) {
    t === I ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class An extends ht {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === I ? void 0 : t;
  }
}
class kn extends ht {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== I);
  }
}
class Sn extends ht {
  constructor(t, r, s, o, l) {
    super(t, r, s, o, l), this.type = 5;
  }
  _$AI(t, r = this) {
    if ((t = ke(this, t, r, 0) ?? I) === Ae) return;
    const s = this._$AH, o = t === I && s !== I || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, l = t !== I && (s === I || o);
    o && this.element.removeEventListener(this.name, this, s), l && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class En {
  constructor(t, r, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = r, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    ke(this, t);
  }
}
const Cn = Vt.litHtmlPolyfillSupport;
Cn?.(qe, je), (Vt.litHtmlVersions ??= []).push("3.3.3");
const Tn = (i, t, r) => {
  const s = r?.renderBefore ?? t;
  let o = s._$litPart$;
  if (o === void 0) {
    const l = r?.renderBefore ?? null;
    s._$litPart$ = o = new je(t.insertBefore(Fe(), l), l, void 0, r ?? {});
  }
  return o._$AI(i), o;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Zt = globalThis;
class ye extends we {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const r = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = Tn(r, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Ae;
  }
}
ye._$litElement$ = !0, ye.finalized = !0, Zt.litElementHydrateSupport?.({ LitElement: ye });
const On = Zt.litElementPolyfillSupport;
On?.({ LitElement: ye });
(Zt.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Qt = (i) => (t, r) => {
  r !== void 0 ? r.addInitializer(() => {
    customElements.define(i, t);
  }) : customElements.define(i, t);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const In = { attribute: !0, type: String, converter: ct, reflect: !1, hasChanged: Gt }, Mn = (i = In, t, r) => {
  const { kind: s, metadata: o } = r;
  let l = globalThis.litPropertyMetadata.get(o);
  if (l === void 0 && globalThis.litPropertyMetadata.set(o, l = /* @__PURE__ */ new Map()), s === "setter" && ((i = Object.create(i)).wrapped = !0), l.set(r.name, i), s === "accessor") {
    const { name: a } = r;
    return { set(u) {
      const h = t.get.call(this);
      t.set.call(this, u), this.requestUpdate(a, h, i, !0, u);
    }, init(u) {
      return u !== void 0 && this.C(a, void 0, i, u), u;
    } };
  }
  if (s === "setter") {
    const { name: a } = r;
    return function(u) {
      const h = this[a];
      t.call(this, u), this.requestUpdate(a, h, i, !0, u);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function ee(i) {
  return (t, r) => typeof r == "object" ? Mn(i, t, r) : ((s, o, l) => {
    const a = o.hasOwnProperty(l);
    return o.constructor.createProperty(l, s), a ? Object.getOwnPropertyDescriptor(o, l) : void 0;
  })(i, t, r);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function R(i) {
  return ee({ ...i, state: !0, attribute: !1 });
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ln = (i, t, r) => (r.configurable = !0, r.enumerable = !0, Reflect.decorate && typeof t != "object" && Object.defineProperty(i, t, r), r);
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function Nn(i, t) {
  return (r, s, o) => {
    const l = (a) => a.renderRoot?.querySelector(i) ?? null;
    return Ln(r, s, { get() {
      return l(this);
    } });
  };
}
function Rn(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var H = {}, nt = {}, ue = {}, di;
function Ye() {
  if (di) return ue;
  di = 1;
  function i(a) {
    return typeof a > "u" || a === null;
  }
  function t(a) {
    return typeof a == "object" && a !== null;
  }
  function r(a) {
    return Array.isArray(a) ? a : i(a) ? [] : [a];
  }
  function s(a, u) {
    if (u) {
      const h = Object.keys(u);
      for (let c = 0, p = h.length; c < p; c += 1) {
        const b = h[c];
        a[b] = u[b];
      }
    }
    return a;
  }
  function o(a, u) {
    let h = "";
    for (let c = 0; c < u; c += 1)
      h += a;
    return h;
  }
  function l(a) {
    return a === 0 && Number.NEGATIVE_INFINITY === 1 / a;
  }
  return ue.isNothing = i, ue.isObject = t, ue.toArray = r, ue.repeat = o, ue.isNegativeZero = l, ue.extend = s, ue;
}
var wt, hi;
function ze() {
  if (hi) return wt;
  hi = 1;
  function i(r, s) {
    let o = "";
    const l = r.reason || "(unknown reason)";
    return r.mark ? (r.mark.name && (o += 'in "' + r.mark.name + '" '), o += "(" + (r.mark.line + 1) + ":" + (r.mark.column + 1) + ")", !s && r.mark.snippet && (o += `

` + r.mark.snippet), l + " " + o) : l;
  }
  function t(r, s) {
    Error.call(this), this.name = "YAMLException", this.reason = r, this.mark = s, this.message = i(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
  }
  return t.prototype = Object.create(Error.prototype), t.prototype.constructor = t, t.prototype.toString = function(s) {
    return this.name + ": " + i(this, s);
  }, wt = t, wt;
}
var At, pi;
function Pn() {
  if (pi) return At;
  pi = 1;
  const i = Ye();
  function t(o, l, a, u, h) {
    let c = "", p = "";
    const b = Math.floor(h / 2) - 1;
    return u - l > b && (c = " ... ", l = u - b + c.length), a - u > b && (p = " ...", a = u + b - p.length), {
      str: c + o.slice(l, a).replace(/\t/g, "→") + p,
      pos: u - l + c.length
      // relative position
    };
  }
  function r(o, l) {
    return i.repeat(" ", l - o.length) + o;
  }
  function s(o, l) {
    if (l = Object.create(l || null), !o.buffer) return null;
    l.maxLength || (l.maxLength = 79), typeof l.indent != "number" && (l.indent = 1), typeof l.linesBefore != "number" && (l.linesBefore = 3), typeof l.linesAfter != "number" && (l.linesAfter = 2);
    const a = /\r?\n|\r|\0/g, u = [0], h = [];
    let c, p = -1;
    for (; c = a.exec(o.buffer); )
      h.push(c.index), u.push(c.index + c[0].length), o.position <= c.index && p < 0 && (p = u.length - 2);
    p < 0 && (p = u.length - 1);
    let b = "";
    const E = Math.min(o.line + l.linesAfter, h.length).toString().length, L = l.maxLength - (l.indent + E + 3);
    for (let P = 1; P <= l.linesBefore && !(p - P < 0); P++) {
      const Q = t(
        o.buffer,
        u[p - P],
        h[p - P],
        o.position - (u[p] - u[p - P]),
        L
      );
      b = i.repeat(" ", l.indent) + r((o.line - P + 1).toString(), E) + " | " + Q.str + `
` + b;
    }
    const X = t(o.buffer, u[p], h[p], o.position, L);
    b += i.repeat(" ", l.indent) + r((o.line + 1).toString(), E) + " | " + X.str + `
`, b += i.repeat("-", l.indent + E + 3 + X.pos) + `^
`;
    for (let P = 1; P <= l.linesAfter && !(p + P >= h.length); P++) {
      const Q = t(
        o.buffer,
        u[p + P],
        h[p + P],
        o.position - (u[p] - u[p + P]),
        L
      );
      b += i.repeat(" ", l.indent) + r((o.line + P + 1).toString(), E) + " | " + Q.str + `
`;
    }
    return b.replace(/\n$/, "");
  }
  return At = s, At;
}
var kt, fi;
function z() {
  if (fi) return kt;
  fi = 1;
  const i = ze(), t = [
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
  ], r = [
    "scalar",
    "sequence",
    "mapping"
  ];
  function s(l) {
    const a = {};
    return l !== null && Object.keys(l).forEach(function(u) {
      l[u].forEach(function(h) {
        a[String(h)] = u;
      });
    }), a;
  }
  function o(l, a) {
    if (a = a || {}, Object.keys(a).forEach(function(u) {
      if (t.indexOf(u) === -1)
        throw new i('Unknown option "' + u + '" is met in definition of "' + l + '" YAML type.');
    }), this.options = a, this.tag = l, this.kind = a.kind || null, this.resolve = a.resolve || function() {
      return !0;
    }, this.construct = a.construct || function(u) {
      return u;
    }, this.instanceOf = a.instanceOf || null, this.predicate = a.predicate || null, this.represent = a.represent || null, this.representName = a.representName || null, this.defaultStyle = a.defaultStyle || null, this.multi = a.multi || !1, this.styleAliases = s(a.styleAliases || null), r.indexOf(this.kind) === -1)
      throw new i('Unknown kind "' + this.kind + '" is specified for "' + l + '" YAML type.');
  }
  return kt = o, kt;
}
var St, mi;
function zi() {
  if (mi) return St;
  mi = 1;
  const i = ze(), t = z();
  function r(l, a) {
    const u = [];
    return l[a].forEach(function(h) {
      let c = u.length;
      u.forEach(function(p, b) {
        p.tag === h.tag && p.kind === h.kind && p.multi === h.multi && (c = b);
      }), u[c] = h;
    }), u;
  }
  function s() {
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
    function a(u) {
      u.multi ? (l.multi[u.kind].push(u), l.multi.fallback.push(u)) : l[u.kind][u.tag] = l.fallback[u.tag] = u;
    }
    for (let u = 0, h = arguments.length; u < h; u += 1)
      arguments[u].forEach(a);
    return l;
  }
  function o(l) {
    return this.extend(l);
  }
  return o.prototype.extend = function(a) {
    let u = [], h = [];
    if (a instanceof t)
      h.push(a);
    else if (Array.isArray(a))
      h = h.concat(a);
    else if (a && (Array.isArray(a.implicit) || Array.isArray(a.explicit)))
      a.implicit && (u = u.concat(a.implicit)), a.explicit && (h = h.concat(a.explicit));
    else
      throw new i("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    u.forEach(function(p) {
      if (!(p instanceof t))
        throw new i("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (p.loadKind && p.loadKind !== "scalar")
        throw new i("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (p.multi)
        throw new i("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), h.forEach(function(p) {
      if (!(p instanceof t))
        throw new i("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const c = Object.create(o.prototype);
    return c.implicit = (this.implicit || []).concat(u), c.explicit = (this.explicit || []).concat(h), c.compiledImplicit = r(c, "implicit"), c.compiledExplicit = r(c, "explicit"), c.compiledTypeMap = s(c.compiledImplicit, c.compiledExplicit), c;
  }, St = o, St;
}
var Et, gi;
function Bi() {
  if (gi) return Et;
  gi = 1;
  const i = z();
  return Et = new i("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(t) {
      return t !== null ? t : "";
    }
  }), Et;
}
var Ct, _i;
function Wi() {
  if (_i) return Ct;
  _i = 1;
  const i = z();
  return Ct = new i("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(t) {
      return t !== null ? t : [];
    }
  }), Ct;
}
var Tt, yi;
function Ki() {
  if (yi) return Tt;
  yi = 1;
  const i = z();
  return Tt = new i("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(t) {
      return t !== null ? t : {};
    }
  }), Tt;
}
var Ot, bi;
function Gi() {
  if (bi) return Ot;
  bi = 1;
  const i = zi();
  return Ot = new i({
    explicit: [
      Bi(),
      Wi(),
      Ki()
    ]
  }), Ot;
}
var It, vi;
function Vi() {
  if (vi) return It;
  vi = 1;
  const i = z();
  function t(o) {
    if (o === null) return !0;
    const l = o.length;
    return l === 1 && o === "~" || l === 4 && (o === "null" || o === "Null" || o === "NULL");
  }
  function r() {
    return null;
  }
  function s(o) {
    return o === null;
  }
  return It = new i("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: t,
    construct: r,
    predicate: s,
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
  }), It;
}
var Mt, xi;
function Xi() {
  if (xi) return Mt;
  xi = 1;
  const i = z();
  function t(o) {
    if (o === null) return !1;
    const l = o.length;
    return l === 4 && (o === "true" || o === "True" || o === "TRUE") || l === 5 && (o === "false" || o === "False" || o === "FALSE");
  }
  function r(o) {
    return o === "true" || o === "True" || o === "TRUE";
  }
  function s(o) {
    return Object.prototype.toString.call(o) === "[object Boolean]";
  }
  return Mt = new i("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: t,
    construct: r,
    predicate: s,
    represent: {
      lowercase: function(o) {
        return o ? "true" : "false";
      },
      uppercase: function(o) {
        return o ? "TRUE" : "FALSE";
      },
      camelcase: function(o) {
        return o ? "True" : "False";
      }
    },
    defaultStyle: "lowercase"
  }), Mt;
}
var Lt, $i;
function Zi() {
  if ($i) return Lt;
  $i = 1;
  const i = Ye(), t = z();
  function r(c) {
    return c >= 48 && c <= 57 || c >= 65 && c <= 70 || c >= 97 && c <= 102;
  }
  function s(c) {
    return c >= 48 && c <= 55;
  }
  function o(c) {
    return c >= 48 && c <= 57;
  }
  function l(c) {
    if (c === null) return !1;
    const p = c.length;
    let b = 0, E = !1;
    if (!p) return !1;
    let L = c[b];
    if ((L === "-" || L === "+") && (L = c[++b]), L === "0") {
      if (b + 1 === p) return !0;
      if (L = c[++b], L === "b") {
        for (b++; b < p; b++) {
          if (L = c[b], L !== "0" && L !== "1") return !1;
          E = !0;
        }
        return E && isFinite(a(c));
      }
      if (L === "x") {
        for (b++; b < p; b++) {
          if (!r(c.charCodeAt(b))) return !1;
          E = !0;
        }
        return E && isFinite(a(c));
      }
      if (L === "o") {
        for (b++; b < p; b++) {
          if (!s(c.charCodeAt(b))) return !1;
          E = !0;
        }
        return E && isFinite(a(c));
      }
    }
    for (; b < p; b++) {
      if (!o(c.charCodeAt(b)))
        return !1;
      E = !0;
    }
    return E ? isFinite(a(c)) : !1;
  }
  function a(c) {
    let p = c, b = 1, E = p[0];
    if ((E === "-" || E === "+") && (E === "-" && (b = -1), p = p.slice(1), E = p[0]), p === "0") return 0;
    if (E === "0") {
      if (p[1] === "b") return b * parseInt(p.slice(2), 2);
      if (p[1] === "x") return b * parseInt(p.slice(2), 16);
      if (p[1] === "o") return b * parseInt(p.slice(2), 8);
    }
    return b * parseInt(p, 10);
  }
  function u(c) {
    return a(c);
  }
  function h(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && c % 1 === 0 && !i.isNegativeZero(c);
  }
  return Lt = new t("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: l,
    construct: u,
    predicate: h,
    represent: {
      binary: function(c) {
        return c >= 0 ? "0b" + c.toString(2) : "-0b" + c.toString(2).slice(1);
      },
      octal: function(c) {
        return c >= 0 ? "0o" + c.toString(8) : "-0o" + c.toString(8).slice(1);
      },
      decimal: function(c) {
        return c.toString(10);
      },
      hexadecimal: function(c) {
        return c >= 0 ? "0x" + c.toString(16).toUpperCase() : "-0x" + c.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), Lt;
}
var Nt, wi;
function Qi() {
  if (wi) return Nt;
  wi = 1;
  const i = Ye(), t = z(), r = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  ), s = new RegExp(
    "^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function o(c) {
    return c === null || !r.test(c) ? !1 : isFinite(parseFloat(c, 10)) ? !0 : s.test(c);
  }
  function l(c) {
    let p = c.toLowerCase();
    const b = p[0] === "-" ? -1 : 1;
    return "+-".indexOf(p[0]) >= 0 && (p = p.slice(1)), p === ".inf" ? b === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : p === ".nan" ? NaN : b * parseFloat(p, 10);
  }
  const a = /^[-+]?[0-9]+e/;
  function u(c, p) {
    if (isNaN(c))
      switch (p) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    else if (Number.POSITIVE_INFINITY === c)
      switch (p) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    else if (Number.NEGATIVE_INFINITY === c)
      switch (p) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    else if (i.isNegativeZero(c))
      return "-0.0";
    const b = c.toString(10);
    return a.test(b) ? b.replace("e", ".e") : b;
  }
  function h(c) {
    return Object.prototype.toString.call(c) === "[object Number]" && (c % 1 !== 0 || i.isNegativeZero(c));
  }
  return Nt = new t("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: o,
    construct: l,
    predicate: h,
    represent: u,
    defaultStyle: "lowercase"
  }), Nt;
}
var Rt, Ai;
function Ji() {
  return Ai || (Ai = 1, Rt = Gi().extend({
    implicit: [
      Vi(),
      Xi(),
      Zi(),
      Qi()
    ]
  })), Rt;
}
var Pt, ki;
function en() {
  return ki || (ki = 1, Pt = Ji()), Pt;
}
var Dt, Si;
function tn() {
  if (Si) return Dt;
  Si = 1;
  const i = z(), t = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  ), r = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function s(a) {
    return a === null ? !1 : t.exec(a) !== null || r.exec(a) !== null;
  }
  function o(a) {
    let u = 0, h = null, c = t.exec(a);
    if (c === null && (c = r.exec(a)), c === null) throw new Error("Date resolve error");
    const p = +c[1], b = +c[2] - 1, E = +c[3];
    if (!c[4])
      return new Date(Date.UTC(p, b, E));
    const L = +c[4], X = +c[5], P = +c[6];
    if (c[7]) {
      for (u = c[7].slice(0, 3); u.length < 3; )
        u += "0";
      u = +u;
    }
    if (c[9]) {
      const pe = +c[10], B = +(c[11] || 0);
      h = (pe * 60 + B) * 6e4, c[9] === "-" && (h = -h);
    }
    const Q = new Date(Date.UTC(p, b, E, L, X, P, u));
    return h && Q.setTime(Q.getTime() - h), Q;
  }
  function l(a) {
    return a.toISOString();
  }
  return Dt = new i("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: s,
    construct: o,
    instanceOf: Date,
    represent: l
  }), Dt;
}
var Ut, Ei;
function nn() {
  if (Ei) return Ut;
  Ei = 1;
  const i = z();
  function t(r) {
    return r === "<<" || r === null;
  }
  return Ut = new i("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: t
  }), Ut;
}
var Ft, Ci;
function rn() {
  if (Ci) return Ft;
  Ci = 1;
  const i = z(), t = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function r(a) {
    if (a === null) return !1;
    let u = 0;
    const h = a.length, c = t;
    for (let p = 0; p < h; p++) {
      const b = c.indexOf(a.charAt(p));
      if (!(b > 64)) {
        if (b < 0) return !1;
        u += 6;
      }
    }
    return u % 8 === 0;
  }
  function s(a) {
    const u = a.replace(/[\r\n=]/g, ""), h = u.length, c = t;
    let p = 0;
    const b = [];
    for (let L = 0; L < h; L++)
      L % 4 === 0 && L && (b.push(p >> 16 & 255), b.push(p >> 8 & 255), b.push(p & 255)), p = p << 6 | c.indexOf(u.charAt(L));
    const E = h % 4 * 6;
    return E === 0 ? (b.push(p >> 16 & 255), b.push(p >> 8 & 255), b.push(p & 255)) : E === 18 ? (b.push(p >> 10 & 255), b.push(p >> 2 & 255)) : E === 12 && b.push(p >> 4 & 255), new Uint8Array(b);
  }
  function o(a) {
    let u = "", h = 0;
    const c = a.length, p = t;
    for (let E = 0; E < c; E++)
      E % 3 === 0 && E && (u += p[h >> 18 & 63], u += p[h >> 12 & 63], u += p[h >> 6 & 63], u += p[h & 63]), h = (h << 8) + a[E];
    const b = c % 3;
    return b === 0 ? (u += p[h >> 18 & 63], u += p[h >> 12 & 63], u += p[h >> 6 & 63], u += p[h & 63]) : b === 2 ? (u += p[h >> 10 & 63], u += p[h >> 4 & 63], u += p[h << 2 & 63], u += p[64]) : b === 1 && (u += p[h >> 2 & 63], u += p[h << 4 & 63], u += p[64], u += p[64]), u;
  }
  function l(a) {
    return Object.prototype.toString.call(a) === "[object Uint8Array]";
  }
  return Ft = new i("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: r,
    construct: s,
    predicate: l,
    represent: o
  }), Ft;
}
var Ht, Ti;
function on() {
  if (Ti) return Ht;
  Ti = 1;
  const i = z(), t = Object.prototype.hasOwnProperty, r = Object.prototype.toString;
  function s(l) {
    if (l === null) return !0;
    const a = {}, u = l;
    for (let h = 0, c = u.length; h < c; h += 1) {
      const p = u[h];
      let b = !1;
      if (r.call(p) !== "[object Object]") return !1;
      let E;
      for (E in p)
        if (t.call(p, E))
          if (!b) b = !0;
          else return !1;
      if (!b || t.call(a, E)) return !1;
      Object.defineProperty(a, E, { value: !0 });
    }
    return !0;
  }
  function o(l) {
    return l !== null ? l : [];
  }
  return Ht = new i("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: s,
    construct: o
  }), Ht;
}
var qt, Oi;
function sn() {
  if (Oi) return qt;
  Oi = 1;
  const i = z(), t = Object.prototype.toString;
  function r(o) {
    if (o === null) return !0;
    const l = o, a = new Array(l.length);
    for (let u = 0, h = l.length; u < h; u += 1) {
      const c = l[u];
      if (t.call(c) !== "[object Object]") return !1;
      const p = Object.keys(c);
      if (p.length !== 1) return !1;
      a[u] = [p[0], c[p[0]]];
    }
    return !0;
  }
  function s(o) {
    if (o === null) return [];
    const l = o, a = new Array(l.length);
    for (let u = 0, h = l.length; u < h; u += 1) {
      const c = l[u], p = Object.keys(c);
      a[u] = [p[0], c[p[0]]];
    }
    return a;
  }
  return qt = new i("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: r,
    construct: s
  }), qt;
}
var jt, Ii;
function ln() {
  if (Ii) return jt;
  Ii = 1;
  const i = z(), t = Object.prototype.hasOwnProperty;
  function r(o) {
    if (o === null) return !0;
    const l = o;
    for (const a in l)
      if (t.call(l, a) && l[a] !== null)
        return !1;
    return !0;
  }
  function s(o) {
    return o !== null ? o : {};
  }
  return jt = new i("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: r,
    construct: s
  }), jt;
}
var Yt, Mi;
function Jt() {
  return Mi || (Mi = 1, Yt = en().extend({
    implicit: [
      tn(),
      nn()
    ],
    explicit: [
      rn(),
      on(),
      sn(),
      ln()
    ]
  })), Yt;
}
var Li;
function Dn() {
  if (Li) return nt;
  Li = 1;
  const i = Ye(), t = ze(), r = Pn(), s = Jt(), o = Object.prototype.hasOwnProperty, l = 1, a = 2, u = 3, h = 4, c = 1, p = 2, b = 3, E = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, L = /[\x85\u2028\u2029]/, X = /[,\[\]{}]/, P = /^(?:!|!!|![0-9A-Za-z-]+!)$/, Q = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function pe(e) {
    return Object.prototype.toString.call(e);
  }
  function B(e) {
    return e === 10 || e === 13;
  }
  function W(e) {
    return e === 9 || e === 32;
  }
  function F(e) {
    return e === 9 || e === 32 || e === 10 || e === 13;
  }
  function oe(e) {
    return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
  }
  function pt(e) {
    if (e >= 48 && e <= 57)
      return e - 48;
    const d = e | 32;
    return d >= 97 && d <= 102 ? d - 97 + 10 : -1;
  }
  function ft(e) {
    return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
  }
  function Be(e) {
    return e >= 48 && e <= 57 ? e - 48 : -1;
  }
  function Se(e) {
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
  function mt(e) {
    return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(
      (e - 65536 >> 10) + 55296,
      (e - 65536 & 1023) + 56320
    );
  }
  function Ee(e, d, y) {
    d === "__proto__" ? Object.defineProperty(e, d, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: y
    }) : e[d] = y;
  }
  const We = new Array(256), Ce = new Array(256);
  for (let e = 0; e < 256; e++)
    We[e] = Se(e) ? 1 : 0, Ce[e] = Se(e);
  function U(e, d) {
    this.input = e, this.filename = d.filename || null, this.schema = d.schema || s, this.onWarning = d.onWarning || null, this.legacy = d.legacy || !1, this.json = d.json || !1, this.listener = d.listener || null, this.maxDepth = typeof d.maxDepth == "number" ? d.maxDepth : 100, this.maxTotalMergeKeys = typeof d.maxTotalMergeKeys == "number" ? d.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function Ke(e, d) {
    const y = {
      name: e.filename,
      buffer: e.input.slice(0, -1),
      // omit trailing \0
      position: e.position,
      line: e.line,
      column: e.position - e.lineStart
    };
    return y.snippet = r(y), new t(d, y);
  }
  function S(e, d) {
    throw Ke(e, d);
  }
  function ve(e, d) {
    e.onWarning && e.onWarning.call(null, Ke(e, d));
  }
  function ie(e, d, y) {
    const v = e.anchorMapTransactions;
    if (v.length !== 0) {
      const g = v[v.length - 1];
      o.call(g, d) || (g[d] = {
        existed: o.call(e.anchorMap, d),
        value: e.anchorMap[d]
      });
    }
    e.anchorMap[d] = y;
  }
  function gt(e) {
    e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  function fe(e) {
    const d = e.anchorMapTransactions.pop(), y = e.anchorMapTransactions;
    if (y.length === 0) return;
    const v = y[y.length - 1], g = Object.keys(d);
    for (let n = 0, f = g.length; n < f; n += 1) {
      const m = g[n];
      o.call(v, m) || (v[m] = d[m]);
    }
  }
  function _t(e) {
    const d = e.anchorMapTransactions.pop(), y = Object.keys(d);
    for (let v = y.length - 1; v >= 0; v -= 1) {
      const g = d[y[v]];
      g.existed ? e.anchorMap[y[v]] = g.value : delete e.anchorMap[y[v]];
    }
  }
  function Te(e) {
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
  function xe(e, d) {
    e.position = d.position, e.line = d.line, e.lineStart = d.lineStart, e.lineIndent = d.lineIndent, e.firstTabInLine = d.firstTabInLine, e.tag = d.tag, e.anchor = d.anchor, e.kind = d.kind, e.result = d.result;
  }
  const Ge = {
    YAML: function(d, y, v) {
      d.version !== null && S(d, "duplication of %YAML directive"), v.length !== 1 && S(d, "YAML directive accepts exactly one argument");
      const g = /^([0-9]+)\.([0-9]+)$/.exec(v[0]);
      g === null && S(d, "ill-formed argument of the YAML directive");
      const n = parseInt(g[1], 10), f = parseInt(g[2], 10);
      n !== 1 && S(d, "unacceptable YAML version of the document"), d.version = v[0], d.checkLineBreaks = f < 2, f !== 1 && f !== 2 && ve(d, "unsupported YAML version of the document");
    },
    TAG: function(d, y, v) {
      let g;
      v.length !== 2 && S(d, "TAG directive accepts exactly two arguments");
      const n = v[0];
      g = v[1], P.test(n) || S(d, "ill-formed tag handle (first argument) of the TAG directive"), o.call(d.tagMap, n) && S(d, 'there is a previously declared suffix for "' + n + '" tag handle'), Q.test(g) || S(d, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        g = decodeURIComponent(g);
      } catch {
        S(d, "tag prefix is malformed: " + g);
      }
      d.tagMap[n] = g;
    }
  };
  function Z(e, d, y, v) {
    if (d < y) {
      const g = e.input.slice(d, y);
      if (v)
        for (let n = 0, f = g.length; n < f; n += 1) {
          const m = g.charCodeAt(n);
          m === 9 || m >= 32 && m <= 1114111 || S(e, "expected valid JSON character");
        }
      else E.test(g) && S(e, "the stream contains non-printable characters");
      e.result += g;
    }
  }
  function se(e) {
    e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && S(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
  }
  function Oe(e, d, y, v) {
    i.isObject(y) || S(e, "cannot merge mappings; the provided source object is unacceptable"), se(e);
    const g = Object.keys(y);
    for (let n = 0, f = g.length; n < f; n += 1) {
      const m = g[n];
      se(e), o.call(d, m) || (Ee(d, m, y[m]), v[m] = !0);
    }
  }
  function ne(e, d, y, v, g, n, f, m, x) {
    if (Array.isArray(g)) {
      g = Array.prototype.slice.call(g);
      for (let $ = 0, w = g.length; $ < w; $ += 1)
        Array.isArray(g[$]) && S(e, "nested arrays are not supported inside keys"), typeof g == "object" && pe(g[$]) === "[object Object]" && (g[$] = "[object Object]");
    }
    if (typeof g == "object" && pe(g) === "[object Object]" && (g = "[object Object]"), g = String(g), d === null && (d = {}), v === "tag:yaml.org,2002:merge")
      if (Array.isArray(n)) {
        n.length > 100 && S(e, "abnormal merge sequence size");
        for (let $ = 0, w = n.length; $ < w; $ += 1)
          Oe(e, d, n[$], y);
      } else
        Oe(e, d, n, y);
    else
      !e.json && !o.call(y, g) && o.call(d, g) && (e.line = f || e.line, e.lineStart = m || e.lineStart, e.position = x || e.position, S(e, "duplicated mapping key")), Ee(d, g, n), delete y[g];
    return d;
  }
  function Ie(e) {
    const d = e.input.charCodeAt(e.position);
    d === 10 ? e.position++ : d === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : S(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
  }
  function D(e, d, y) {
    let v = 0, g = e.input.charCodeAt(e.position);
    for (; g !== 0; ) {
      for (; W(g); )
        g === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), g = e.input.charCodeAt(++e.position);
      if (d && g === 35)
        do
          g = e.input.charCodeAt(++e.position);
        while (g !== 10 && g !== 13 && g !== 0);
      if (B(g))
        for (Ie(e), g = e.input.charCodeAt(e.position), v++, e.lineIndent = 0; g === 32; )
          e.lineIndent++, g = e.input.charCodeAt(++e.position);
      else
        break;
    }
    return y !== -1 && v !== 0 && e.lineIndent < y && ve(e, "deficient indentation"), v;
  }
  function te(e) {
    let d = e.position, y = e.input.charCodeAt(d);
    return !!((y === 45 || y === 46) && y === e.input.charCodeAt(d + 1) && y === e.input.charCodeAt(d + 2) && (d += 3, y = e.input.charCodeAt(d), y === 0 || F(y)));
  }
  function $e(e, d) {
    d === 1 ? e.result += " " : d > 1 && (e.result += i.repeat(`
`, d - 1));
  }
  function Ve(e, d, y) {
    let v, g, n, f, m, x;
    const $ = e.kind, w = e.result;
    let _ = e.input.charCodeAt(e.position);
    if (F(_) || oe(_) || _ === 35 || _ === 38 || _ === 42 || _ === 33 || _ === 124 || _ === 62 || _ === 39 || _ === 34 || _ === 37 || _ === 64 || _ === 96)
      return !1;
    if (_ === 63 || _ === 45) {
      const A = e.input.charCodeAt(e.position + 1);
      if (F(A) || y && oe(A))
        return !1;
    }
    for (e.kind = "scalar", e.result = "", v = g = e.position, n = !1; _ !== 0; ) {
      if (_ === 58) {
        const A = e.input.charCodeAt(e.position + 1);
        if (F(A) || y && oe(A))
          break;
      } else if (_ === 35) {
        const A = e.input.charCodeAt(e.position - 1);
        if (F(A))
          break;
      } else {
        if (e.position === e.lineStart && te(e) || y && oe(_))
          break;
        if (B(_))
          if (f = e.line, m = e.lineStart, x = e.lineIndent, D(e, !1, -1), e.lineIndent >= d) {
            n = !0, _ = e.input.charCodeAt(e.position);
            continue;
          } else {
            e.position = g, e.line = f, e.lineStart = m, e.lineIndent = x;
            break;
          }
      }
      n && (Z(e, v, g, !1), $e(e, e.line - f), v = g = e.position, n = !1), W(_) || (g = e.position + 1), _ = e.input.charCodeAt(++e.position);
    }
    return Z(e, v, g, !1), e.result ? !0 : (e.kind = $, e.result = w, !1);
  }
  function Me(e, d) {
    let y, v, g = e.input.charCodeAt(e.position);
    if (g !== 39)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = v = e.position; (g = e.input.charCodeAt(e.position)) !== 0; )
      if (g === 39)
        if (Z(e, y, e.position, !0), g = e.input.charCodeAt(++e.position), g === 39)
          y = e.position, e.position++, v = e.position;
        else
          return !0;
      else B(g) ? (Z(e, y, v, !0), $e(e, D(e, !1, d)), y = v = e.position) : e.position === e.lineStart && te(e) ? S(e, "unexpected end of the document within a single quoted scalar") : (e.position++, W(g) || (v = e.position));
    S(e, "unexpected end of the stream within a single quoted scalar");
  }
  function Xe(e, d) {
    let y, v, g, n = e.input.charCodeAt(e.position);
    if (n !== 34)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = v = e.position; (n = e.input.charCodeAt(e.position)) !== 0; ) {
      if (n === 34)
        return Z(e, y, e.position, !0), e.position++, !0;
      if (n === 92) {
        if (Z(e, y, e.position, !0), n = e.input.charCodeAt(++e.position), B(n))
          D(e, !1, d);
        else if (n < 256 && We[n])
          e.result += Ce[n], e.position++;
        else if ((g = ft(n)) > 0) {
          let f = g, m = 0;
          for (; f > 0; f--)
            n = e.input.charCodeAt(++e.position), (g = pt(n)) >= 0 ? m = (m << 4) + g : S(e, "expected hexadecimal character");
          e.result += mt(m), e.position++;
        } else
          S(e, "unknown escape sequence");
        y = v = e.position;
      } else B(n) ? (Z(e, y, v, !0), $e(e, D(e, !1, d)), y = v = e.position) : e.position === e.lineStart && te(e) ? S(e, "unexpected end of the document within a double quoted scalar") : (e.position++, W(n) || (v = e.position));
    }
    S(e, "unexpected end of the stream within a double quoted scalar");
  }
  function Ze(e, d) {
    let y = !0, v, g, n;
    const f = e.tag;
    let m;
    const x = e.anchor;
    let $, w, _, A;
    const k = /* @__PURE__ */ Object.create(null);
    let T, O, M, N = e.input.charCodeAt(e.position);
    if (N === 91)
      $ = 93, A = !1, m = [];
    else if (N === 123)
      $ = 125, A = !0, m = {};
    else
      return !1;
    for (e.anchor !== null && ie(e, e.anchor, m), N = e.input.charCodeAt(++e.position); N !== 0; ) {
      if (D(e, !0, d), N = e.input.charCodeAt(e.position), N === $)
        return e.position++, e.tag = f, e.anchor = x, e.kind = A ? "mapping" : "sequence", e.result = m, !0;
      if (y ? N === 44 && S(e, "expected the node content, but found ','") : S(e, "missed comma between flow collection entries"), O = T = M = null, w = _ = !1, N === 63) {
        const ce = e.input.charCodeAt(e.position + 1);
        F(ce) && (w = _ = !0, e.position++, D(e, !0, d));
      }
      v = e.line, g = e.lineStart, n = e.position, ae(e, d, l, !1, !0), O = e.tag, T = e.result, D(e, !0, d), N = e.input.charCodeAt(e.position), (_ || e.line === v) && N === 58 && (w = !0, N = e.input.charCodeAt(++e.position), D(e, !0, d), ae(e, d, l, !1, !0), M = e.result), A ? ne(e, m, k, O, T, M, v, g, n) : w ? m.push(ne(e, null, k, O, T, M, v, g, n)) : m.push(T), D(e, !0, d), N = e.input.charCodeAt(e.position), N === 44 ? (y = !0, N = e.input.charCodeAt(++e.position)) : y = !1;
    }
    S(e, "unexpected end of the stream within a flow collection");
  }
  function le(e, d) {
    let y, v = c, g = !1, n = !1, f = d, m = 0, x = !1, $, w = e.input.charCodeAt(e.position);
    if (w === 124)
      y = !1;
    else if (w === 62)
      y = !0;
    else
      return !1;
    for (e.kind = "scalar", e.result = ""; w !== 0; )
      if (w = e.input.charCodeAt(++e.position), w === 43 || w === 45)
        c === v ? v = w === 43 ? b : p : S(e, "repeat of a chomping mode identifier");
      else if (($ = Be(w)) >= 0)
        $ === 0 ? S(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : n ? S(e, "repeat of an indentation width identifier") : (f = d + $ - 1, n = !0);
      else
        break;
    if (W(w)) {
      do
        w = e.input.charCodeAt(++e.position);
      while (W(w));
      if (w === 35)
        do
          w = e.input.charCodeAt(++e.position);
        while (!B(w) && w !== 0);
    }
    for (; w !== 0; ) {
      for (Ie(e), e.lineIndent = 0, w = e.input.charCodeAt(e.position); (!n || e.lineIndent < f) && w === 32; )
        e.lineIndent++, w = e.input.charCodeAt(++e.position);
      if (!n && e.lineIndent > f && (f = e.lineIndent), B(w)) {
        m++;
        continue;
      }
      if (!n && f === 0 && S(e, "missing indentation for block scalar"), e.lineIndent < f) {
        v === b ? e.result += i.repeat(`
`, g ? 1 + m : m) : v === c && g && (e.result += `
`);
        break;
      }
      y ? W(w) ? (x = !0, e.result += i.repeat(`
`, g ? 1 + m : m)) : x ? (x = !1, e.result += i.repeat(`
`, m + 1)) : m === 0 ? g && (e.result += " ") : e.result += i.repeat(`
`, m) : e.result += i.repeat(`
`, g ? 1 + m : m), g = !0, n = !0, m = 0;
      const _ = e.position;
      for (; !B(w) && w !== 0; )
        w = e.input.charCodeAt(++e.position);
      Z(e, _, e.position, !1);
    }
    return !0;
  }
  function Qe(e, d) {
    const y = e.tag, v = e.anchor, g = [];
    let n = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && ie(e, e.anchor, g);
    let f = e.input.charCodeAt(e.position);
    for (; f !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, S(e, "tab characters must not be used in indentation")), f === 45); ) {
      const m = e.input.charCodeAt(e.position + 1);
      if (!F(m))
        break;
      if (n = !0, e.position++, D(e, !0, -1) && e.lineIndent <= d) {
        g.push(null), f = e.input.charCodeAt(e.position);
        continue;
      }
      const x = e.line;
      if (ae(e, d, u, !1, !0), g.push(e.result), D(e, !0, -1), f = e.input.charCodeAt(e.position), (e.line === x || e.lineIndent > d) && f !== 0)
        S(e, "bad indentation of a sequence entry");
      else if (e.lineIndent < d)
        break;
    }
    return n ? (e.tag = y, e.anchor = v, e.kind = "sequence", e.result = g, !0) : !1;
  }
  function Je(e, d, y) {
    let v, g, n, f;
    const m = e.tag, x = e.anchor, $ = {}, w = /* @__PURE__ */ Object.create(null);
    let _ = null, A = null, k = null, T = !1, O = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && ie(e, e.anchor, $);
    let M = e.input.charCodeAt(e.position);
    for (; M !== 0; ) {
      !T && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, S(e, "tab characters must not be used in indentation"));
      const N = e.input.charCodeAt(e.position + 1), ce = e.line;
      if ((M === 63 || M === 58) && F(N))
        M === 63 ? (T && (ne(e, $, w, _, A, null, g, n, f), _ = A = k = null), O = !0, T = !0, v = !0) : T ? (T = !1, v = !0) : S(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, M = N;
      else {
        if (g = e.line, n = e.lineStart, f = e.position, !ae(e, y, a, !1, !0))
          break;
        if (e.line === ce) {
          for (M = e.input.charCodeAt(e.position); W(M); )
            M = e.input.charCodeAt(++e.position);
          if (M === 58)
            M = e.input.charCodeAt(++e.position), F(M) || S(e, "a whitespace character is expected after the key-value separator within a block mapping"), T && (ne(e, $, w, _, A, null, g, n, f), _ = A = k = null), O = !0, T = !1, v = !1, _ = e.tag, A = e.result;
          else if (O)
            S(e, "can not read an implicit mapping pair; a colon is missed");
          else
            return e.tag = m, e.anchor = x, !0;
        } else if (O)
          S(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return e.tag = m, e.anchor = x, !0;
      }
      if ((e.line === ce || e.lineIndent > d) && (T && (g = e.line, n = e.lineStart, f = e.position), ae(e, d, h, !0, v) && (T ? A = e.result : k = e.result), T || (ne(e, $, w, _, A, k, g, n, f), _ = A = k = null), D(e, !0, -1), M = e.input.charCodeAt(e.position)), (e.line === ce || e.lineIndent > d) && M !== 0)
        S(e, "bad indentation of a mapping entry");
      else if (e.lineIndent < d)
        break;
    }
    return T && ne(e, $, w, _, A, null, g, n, f), O && (e.tag = m, e.anchor = x, e.kind = "mapping", e.result = $), O;
  }
  function et(e) {
    let d = !1, y = !1, v, g, n = e.input.charCodeAt(e.position);
    if (n !== 33) return !1;
    e.tag !== null && S(e, "duplication of a tag property"), n = e.input.charCodeAt(++e.position), n === 60 ? (d = !0, n = e.input.charCodeAt(++e.position)) : n === 33 ? (y = !0, v = "!!", n = e.input.charCodeAt(++e.position)) : v = "!";
    let f = e.position;
    if (d) {
      do
        n = e.input.charCodeAt(++e.position);
      while (n !== 0 && n !== 62);
      e.position < e.length ? (g = e.input.slice(f, e.position), n = e.input.charCodeAt(++e.position)) : S(e, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; n !== 0 && !F(n); )
        n === 33 && (y ? S(e, "tag suffix cannot contain exclamation marks") : (v = e.input.slice(f - 1, e.position + 1), P.test(v) || S(e, "named tag handle cannot contain such characters"), y = !0, f = e.position + 1)), n = e.input.charCodeAt(++e.position);
      g = e.input.slice(f, e.position), X.test(g) && S(e, "tag suffix cannot contain flow indicator characters");
    }
    g && !Q.test(g) && S(e, "tag name cannot contain such characters: " + g);
    try {
      g = decodeURIComponent(g);
    } catch {
      S(e, "tag name is malformed: " + g);
    }
    return d ? e.tag = g : o.call(e.tagMap, v) ? e.tag = e.tagMap[v] + g : v === "!" ? e.tag = "!" + g : v === "!!" ? e.tag = "tag:yaml.org,2002:" + g : S(e, 'undeclared tag handle "' + v + '"'), !0;
  }
  function tt(e) {
    let d = e.input.charCodeAt(e.position);
    if (d !== 38) return !1;
    e.anchor !== null && S(e, "duplication of an anchor property"), d = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; d !== 0 && !F(d) && !oe(d); )
      d = e.input.charCodeAt(++e.position);
    return e.position === y && S(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(y, e.position), !0;
  }
  function yt(e) {
    let d = e.input.charCodeAt(e.position);
    if (d !== 42) return !1;
    d = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; d !== 0 && !F(d) && !oe(d); )
      d = e.input.charCodeAt(++e.position);
    e.position === y && S(e, "name of an alias node must contain at least one character");
    const v = e.input.slice(y, e.position);
    return o.call(e.anchorMap, v) || S(e, 'unidentified alias "' + v + '"'), e.result = e.anchorMap[v], D(e, !0, -1), !0;
  }
  function it(e, d, y, v) {
    const g = Te(e);
    return gt(e), xe(e, d), e.tag = null, e.anchor = null, e.kind = null, e.result = null, Je(e, y, v) && e.kind === "mapping" ? (fe(e), !0) : (_t(e), xe(e, g), !1);
  }
  function ae(e, d, y, v, g) {
    let n, f, m = 1, x = !1, $ = !1, w = null, _, A, k;
    e.depth >= e.maxDepth && S(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
    const T = n = f = h === y || u === y;
    if (v && D(e, !0, -1) && (x = !0, e.lineIndent > d ? m = 1 : e.lineIndent === d ? m = 0 : e.lineIndent < d && (m = -1)), m === 1)
      for (; ; ) {
        const O = e.input.charCodeAt(e.position), M = Te(e);
        if (x && (O === 33 && e.tag !== null || O === 38 && e.anchor !== null) || !et(e) && !tt(e))
          break;
        w === null && (w = M), D(e, !0, -1) ? (x = !0, f = T, e.lineIndent > d ? m = 1 : e.lineIndent === d ? m = 0 : e.lineIndent < d && (m = -1)) : f = !1;
      }
    if (f && (f = x || g), m === 1 || h === y)
      if (l === y || a === y ? A = d : A = d + 1, k = e.position - e.lineStart, m === 1)
        if (f && (Qe(e, k) || Je(e, k, A)) || Ze(e, A))
          $ = !0;
        else {
          const O = e.input.charCodeAt(e.position);
          w !== null && T && !f && O !== 124 && O !== 62 && it(
            e,
            w,
            w.position - w.lineStart,
            A
          ) || n && le(e, A) || Me(e, A) || Xe(e, A) ? $ = !0 : yt(e) ? ($ = !0, (e.tag !== null || e.anchor !== null) && S(e, "alias node should not have any properties")) : Ve(e, A, l === y) && ($ = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && ie(e, e.anchor, e.result);
        }
      else m === 0 && ($ = f && Qe(e, k));
    if (e.tag === null)
      e.anchor !== null && ie(e, e.anchor, e.result);
    else if (e.tag === "?") {
      e.result !== null && e.kind !== "scalar" && S(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"');
      for (let O = 0, M = e.implicitTypes.length; O < M; O += 1)
        if (_ = e.implicitTypes[O], _.resolve(e.result)) {
          e.result = _.construct(e.result), e.tag = _.tag, e.anchor !== null && ie(e, e.anchor, e.result);
          break;
        }
    } else if (e.tag !== "!") {
      if (o.call(e.typeMap[e.kind || "fallback"], e.tag))
        _ = e.typeMap[e.kind || "fallback"][e.tag];
      else {
        _ = null;
        const O = e.typeMap.multi[e.kind || "fallback"];
        for (let M = 0, N = O.length; M < N; M += 1)
          if (e.tag.slice(0, O[M].tag.length) === O[M].tag) {
            _ = O[M];
            break;
          }
      }
      _ || S(e, "unknown tag !<" + e.tag + ">"), e.result !== null && _.kind !== e.kind && S(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + _.kind + '", not "' + e.kind + '"'), _.resolve(e.result, e.tag) ? (e.result = _.construct(e.result, e.tag), e.anchor !== null && ie(e, e.anchor, e.result)) : S(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
    }
    return e.listener !== null && e.listener("close", e), e.depth -= 1, e.tag !== null || e.anchor !== null || $;
  }
  function bt(e) {
    const d = e.position;
    let y = !1, v;
    for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (v = e.input.charCodeAt(e.position)) !== 0 && (D(e, !0, -1), v = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || v !== 37)); ) {
      y = !0, v = e.input.charCodeAt(++e.position);
      let g = e.position;
      for (; v !== 0 && !F(v); )
        v = e.input.charCodeAt(++e.position);
      const n = e.input.slice(g, e.position), f = [];
      for (n.length < 1 && S(e, "directive name must not be less than one character in length"); v !== 0; ) {
        for (; W(v); )
          v = e.input.charCodeAt(++e.position);
        if (v === 35) {
          do
            v = e.input.charCodeAt(++e.position);
          while (v !== 0 && !B(v));
          break;
        }
        if (B(v)) break;
        for (g = e.position; v !== 0 && !F(v); )
          v = e.input.charCodeAt(++e.position);
        f.push(e.input.slice(g, e.position));
      }
      v !== 0 && Ie(e), o.call(Ge, n) ? Ge[n](e, n, f) : ve(e, 'unknown document directive "' + n + '"');
    }
    if (D(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, D(e, !0, -1)) : y && S(e, "directives end mark is expected"), ae(e, e.lineIndent - 1, h, !1, !0), D(e, !0, -1), e.checkLineBreaks && L.test(e.input.slice(d, e.position)) && ve(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && te(e)) {
      e.input.charCodeAt(e.position) === 46 && (e.position += 3, D(e, !0, -1));
      return;
    }
    e.position < e.length - 1 && S(e, "end of the stream or a document separator is expected");
  }
  function Le(e, d) {
    e = String(e), d = d || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
    const y = new U(e, d), v = e.indexOf("\0");
    for (v !== -1 && (y.position = v, S(y, "null byte is not allowed in input")), y.input += "\0"; y.input.charCodeAt(y.position) === 32; )
      y.lineIndent += 1, y.position += 1;
    for (; y.position < y.length - 1; )
      bt(y);
    return y.documents;
  }
  function vt(e, d, y) {
    d !== null && typeof d == "object" && typeof y > "u" && (y = d, d = null);
    const v = Le(e, y);
    if (typeof d != "function")
      return v;
    for (let g = 0, n = v.length; g < n; g += 1)
      d(v[g]);
  }
  function xt(e, d) {
    const y = Le(e, d);
    if (y.length !== 0) {
      if (y.length === 1)
        return y[0];
      throw new t("expected a single document in the stream, but found more");
    }
  }
  return nt.loadAll = vt, nt.load = xt, nt;
}
var zt = {}, Ni;
function Un() {
  if (Ni) return zt;
  Ni = 1;
  const i = Ye(), t = ze(), r = Jt(), s = Object.prototype.toString, o = Object.prototype.hasOwnProperty, l = 65279, a = 9, u = 10, h = 13, c = 32, p = 33, b = 34, E = 35, L = 37, X = 38, P = 39, Q = 42, pe = 44, B = 45, W = 58, F = 61, oe = 62, pt = 63, ft = 64, Be = 91, Se = 93, mt = 96, Ee = 123, We = 124, Ce = 125, U = {};
  U[0] = "\\0", U[7] = "\\a", U[8] = "\\b", U[9] = "\\t", U[10] = "\\n", U[11] = "\\v", U[12] = "\\f", U[13] = "\\r", U[27] = "\\e", U[34] = '\\"', U[92] = "\\\\", U[133] = "\\N", U[160] = "\\_", U[8232] = "\\L", U[8233] = "\\P";
  const Ke = [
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
  function ve(n, f) {
    if (f === null) return {};
    const m = {}, x = Object.keys(f);
    for (let $ = 0, w = x.length; $ < w; $ += 1) {
      let _ = x[$], A = String(f[_]);
      _.slice(0, 2) === "!!" && (_ = "tag:yaml.org,2002:" + _.slice(2));
      const k = n.compiledTypeMap.fallback[_];
      k && o.call(k.styleAliases, A) && (A = k.styleAliases[A]), m[_] = A;
    }
    return m;
  }
  function ie(n) {
    let f, m;
    const x = n.toString(16).toUpperCase();
    if (n <= 255)
      f = "x", m = 2;
    else if (n <= 65535)
      f = "u", m = 4;
    else if (n <= 4294967295)
      f = "U", m = 8;
    else
      throw new t("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + f + i.repeat("0", m - x.length) + x;
  }
  const gt = 1, fe = 2;
  function _t(n) {
    this.schema = n.schema || r, this.indent = Math.max(1, n.indent || 2), this.noArrayIndent = n.noArrayIndent || !1, this.skipInvalid = n.skipInvalid || !1, this.flowLevel = i.isNothing(n.flowLevel) ? -1 : n.flowLevel, this.styleMap = ve(this.schema, n.styles || null), this.sortKeys = n.sortKeys || !1, this.lineWidth = n.lineWidth || 80, this.noRefs = n.noRefs || !1, this.noCompatMode = n.noCompatMode || !1, this.condenseFlow = n.condenseFlow || !1, this.quotingType = n.quotingType === '"' ? fe : gt, this.forceQuotes = n.forceQuotes || !1, this.replacer = typeof n.replacer == "function" ? n.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function Te(n, f) {
    const m = i.repeat(" ", f);
    let x = 0, $ = "";
    const w = n.length;
    for (; x < w; ) {
      let _;
      const A = n.indexOf(`
`, x);
      A === -1 ? (_ = n.slice(x), x = w) : (_ = n.slice(x, A + 1), x = A + 1), _.length && _ !== `
` && ($ += m), $ += _;
    }
    return $;
  }
  function xe(n, f) {
    return `
` + i.repeat(" ", n.indent * f);
  }
  function Ge(n, f) {
    for (let m = 0, x = n.implicitTypes.length; m < x; m += 1)
      if (n.implicitTypes[m].resolve(f))
        return !0;
    return !1;
  }
  function Z(n) {
    return n === c || n === a;
  }
  function se(n) {
    return n >= 32 && n <= 126 || n >= 161 && n <= 55295 && n !== 8232 && n !== 8233 || n >= 57344 && n <= 65533 && n !== l || n >= 65536 && n <= 1114111;
  }
  function Oe(n) {
    return se(n) && n !== l && // - b-char
    n !== h && n !== u;
  }
  function ne(n, f, m) {
    const x = Oe(n), $ = x && !Z(n);
    return (
      // ns-plain-safe
      (m ? x : x && // - c-flow-indicator
      n !== pe && n !== Be && n !== Se && n !== Ee && n !== Ce) && // ns-plain-char
      n !== E && // false on '#'
      !(f === W && !$) || // false on ': '
      Oe(f) && !Z(f) && n === E || // change to true on '[^ ]#'
      f === W && $
    );
  }
  function Ie(n) {
    return se(n) && n !== l && !Z(n) && // - s-white
    // - (c-indicator ::=
    // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
    n !== B && n !== pt && n !== W && n !== pe && n !== Be && n !== Se && n !== Ee && n !== Ce && // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
    n !== E && n !== X && n !== Q && n !== p && n !== We && n !== F && n !== oe && n !== P && n !== b && // | “%” | “@” | “`”)
    n !== L && n !== ft && n !== mt;
  }
  function D(n) {
    return !Z(n) && n !== W;
  }
  function te(n, f) {
    const m = n.charCodeAt(f);
    let x;
    return m >= 55296 && m <= 56319 && f + 1 < n.length && (x = n.charCodeAt(f + 1), x >= 56320 && x <= 57343) ? (m - 55296) * 1024 + x - 56320 + 65536 : m;
  }
  function $e(n) {
    return /^\n* /.test(n);
  }
  const Ve = 1, Me = 2, Xe = 3, Ze = 4, le = 5;
  function Qe(n, f, m, x, $, w, _, A) {
    let k, T = 0, O = null, M = !1, N = !1;
    const ce = x !== -1;
    let Ne = -1, Re = Ie(te(n, 0)) && D(te(n, n.length - 1));
    if (f || _)
      for (k = 0; k < n.length; T >= 65536 ? k += 2 : k++) {
        if (T = te(n, k), !se(T))
          return le;
        Re = Re && ne(T, O, A), O = T;
      }
    else {
      for (k = 0; k < n.length; T >= 65536 ? k += 2 : k++) {
        if (T = te(n, k), T === u)
          M = !0, ce && (N = N || // Foldable line = too long, and not more-indented.
          k - Ne - 1 > x && n[Ne + 1] !== " ", Ne = k);
        else if (!se(T))
          return le;
        Re = Re && ne(T, O, A), O = T;
      }
      N = N || ce && k - Ne - 1 > x && n[Ne + 1] !== " ";
    }
    return !M && !N ? Re && !_ && !$(n) ? Ve : w === fe ? le : Me : m > 9 && $e(n) ? le : _ ? w === fe ? le : Me : N ? Ze : Xe;
  }
  function Je(n, f, m, x, $) {
    n.dump = (function() {
      if (f.length === 0)
        return n.quotingType === fe ? '""' : "''";
      if (!n.noCompatMode && (Ke.indexOf(f) !== -1 || S.test(f)))
        return n.quotingType === fe ? '"' + f + '"' : "'" + f + "'";
      const w = n.indent * Math.max(1, m), _ = n.lineWidth === -1 ? -1 : Math.max(Math.min(n.lineWidth, 40), n.lineWidth - w), A = x || // No block styles in flow mode.
      n.flowLevel > -1 && m >= n.flowLevel;
      function k(T) {
        return Ge(n, T);
      }
      switch (Qe(
        f,
        A,
        n.indent,
        _,
        k,
        n.quotingType,
        n.forceQuotes && !x,
        $
      )) {
        case Ve:
          return f;
        case Me:
          return "'" + f.replace(/'/g, "''") + "'";
        case Xe:
          return "|" + et(f, n.indent) + tt(Te(f, w));
        case Ze:
          return ">" + et(f, n.indent) + tt(Te(yt(f, _), w));
        case le:
          return '"' + ae(f) + '"';
        default:
          throw new t("impossible error: invalid scalar style");
      }
    })();
  }
  function et(n, f) {
    const m = $e(n) ? String(f) : "", x = n[n.length - 1] === `
`, w = x && (n[n.length - 2] === `
` || n === `
`) ? "+" : x ? "" : "-";
    return m + w + `
`;
  }
  function tt(n) {
    return n[n.length - 1] === `
` ? n.slice(0, -1) : n;
  }
  function yt(n, f) {
    const m = /(\n+)([^\n]*)/g;
    let x = (function() {
      let A = n.indexOf(`
`);
      return A = A !== -1 ? A : n.length, m.lastIndex = A, it(n.slice(0, A), f);
    })(), $ = n[0] === `
` || n[0] === " ", w, _;
    for (; _ = m.exec(n); ) {
      const A = _[1], k = _[2];
      w = k[0] === " ", x += A + (!$ && !w && k !== "" ? `
` : "") + it(k, f), $ = w;
    }
    return x;
  }
  function it(n, f) {
    if (n === "" || n[0] === " ") return n;
    const m = / [^ ]/g;
    let x, $ = 0, w, _ = 0, A = 0, k = "";
    for (; x = m.exec(n); )
      A = x.index, A - $ > f && (w = _ > $ ? _ : A, k += `
` + n.slice($, w), $ = w + 1), _ = A;
    return k += `
`, n.length - $ > f && _ > $ ? k += n.slice($, _) + `
` + n.slice(_ + 1) : k += n.slice($), k.slice(1);
  }
  function ae(n) {
    let f = "", m = 0;
    for (let x = 0; x < n.length; m >= 65536 ? x += 2 : x++) {
      m = te(n, x);
      const $ = U[m];
      !$ && se(m) ? (f += n[x], m >= 65536 && (f += n[x + 1])) : f += $ || ie(m);
    }
    return f;
  }
  function bt(n, f, m) {
    let x = "";
    const $ = n.tag;
    for (let w = 0, _ = m.length; w < _; w += 1) {
      let A = m[w];
      n.replacer && (A = n.replacer.call(m, String(w), A)), (d(n, f, A, !1, !1) || typeof A > "u" && d(n, f, null, !1, !1)) && (x !== "" && (x += "," + (n.condenseFlow ? "" : " ")), x += n.dump);
    }
    n.tag = $, n.dump = "[" + x + "]";
  }
  function Le(n, f, m, x) {
    let $ = "";
    const w = n.tag;
    for (let _ = 0, A = m.length; _ < A; _ += 1) {
      let k = m[_];
      n.replacer && (k = n.replacer.call(m, String(_), k)), (d(n, f + 1, k, !0, !0, !1, !0) || typeof k > "u" && d(n, f + 1, null, !0, !0, !1, !0)) && ((!x || $ !== "") && ($ += xe(n, f)), n.dump && u === n.dump.charCodeAt(0) ? $ += "-" : $ += "- ", $ += n.dump);
    }
    n.tag = w, n.dump = $ || "[]";
  }
  function vt(n, f, m) {
    let x = "";
    const $ = n.tag, w = Object.keys(m);
    for (let _ = 0, A = w.length; _ < A; _ += 1) {
      let k = "";
      x !== "" && (k += ", "), n.condenseFlow && (k += '"');
      const T = w[_];
      let O = m[T];
      n.replacer && (O = n.replacer.call(m, T, O)), d(n, f, T, !1, !1) && (n.dump.length > 1024 && (k += "? "), k += n.dump + (n.condenseFlow ? '"' : "") + ":" + (n.condenseFlow ? "" : " "), d(n, f, O, !1, !1) && (k += n.dump, x += k));
    }
    n.tag = $, n.dump = "{" + x + "}";
  }
  function xt(n, f, m, x) {
    let $ = "";
    const w = n.tag, _ = Object.keys(m);
    if (n.sortKeys === !0)
      _.sort();
    else if (typeof n.sortKeys == "function")
      _.sort(n.sortKeys);
    else if (n.sortKeys)
      throw new t("sortKeys must be a boolean or a function");
    for (let A = 0, k = _.length; A < k; A += 1) {
      let T = "";
      (!x || $ !== "") && (T += xe(n, f));
      const O = _[A];
      let M = m[O];
      if (n.replacer && (M = n.replacer.call(m, O, M)), !d(n, f + 1, O, !0, !0, !0))
        continue;
      const N = n.tag !== null && n.tag !== "?" || n.dump && n.dump.length > 1024;
      N && (n.dump && u === n.dump.charCodeAt(0) ? T += "?" : T += "? "), T += n.dump, N && (T += xe(n, f)), d(n, f + 1, M, !0, N) && (n.dump && u === n.dump.charCodeAt(0) ? T += ":" : T += ": ", T += n.dump, $ += T);
    }
    n.tag = w, n.dump = $ || "{}";
  }
  function e(n, f, m) {
    const x = m ? n.explicitTypes : n.implicitTypes;
    for (let $ = 0, w = x.length; $ < w; $ += 1) {
      const _ = x[$];
      if ((_.instanceOf || _.predicate) && (!_.instanceOf || typeof f == "object" && f instanceof _.instanceOf) && (!_.predicate || _.predicate(f))) {
        if (m ? _.multi && _.representName ? n.tag = _.representName(f) : n.tag = _.tag : n.tag = "?", _.represent) {
          const A = n.styleMap[_.tag] || _.defaultStyle;
          let k;
          if (s.call(_.represent) === "[object Function]")
            k = _.represent(f, A);
          else if (o.call(_.represent, A))
            k = _.represent[A](f, A);
          else
            throw new t("!<" + _.tag + '> tag resolver accepts not "' + A + '" style');
          n.dump = k;
        }
        return !0;
      }
    }
    return !1;
  }
  function d(n, f, m, x, $, w, _) {
    n.tag = null, n.dump = m, e(n, m, !1) || e(n, m, !0);
    const A = s.call(n.dump), k = x;
    x && (x = n.flowLevel < 0 || n.flowLevel > f);
    const T = A === "[object Object]" || A === "[object Array]";
    let O, M;
    if (T && (O = n.duplicates.indexOf(m), M = O !== -1), (n.tag !== null && n.tag !== "?" || M || n.indent !== 2 && f > 0) && ($ = !1), M && n.usedDuplicates[O])
      n.dump = "*ref_" + O;
    else {
      if (T && M && !n.usedDuplicates[O] && (n.usedDuplicates[O] = !0), A === "[object Object]")
        x && Object.keys(n.dump).length !== 0 ? (xt(n, f, n.dump, $), M && (n.dump = "&ref_" + O + n.dump)) : (vt(n, f, n.dump), M && (n.dump = "&ref_" + O + " " + n.dump));
      else if (A === "[object Array]")
        x && n.dump.length !== 0 ? (n.noArrayIndent && !_ && f > 0 ? Le(n, f - 1, n.dump, $) : Le(n, f, n.dump, $), M && (n.dump = "&ref_" + O + n.dump)) : (bt(n, f, n.dump), M && (n.dump = "&ref_" + O + " " + n.dump));
      else if (A === "[object String]")
        n.tag !== "?" && Je(n, n.dump, f, w, k);
      else {
        if (A === "[object Undefined]")
          return !1;
        if (n.skipInvalid) return !1;
        throw new t("unacceptable kind of an object to dump " + A);
      }
      if (n.tag !== null && n.tag !== "?") {
        let N = encodeURI(
          n.tag[0] === "!" ? n.tag.slice(1) : n.tag
        ).replace(/!/g, "%21");
        n.tag[0] === "!" ? N = "!" + N : N.slice(0, 18) === "tag:yaml.org,2002:" ? N = "!!" + N.slice(18) : N = "!<" + N + ">", n.dump = N + " " + n.dump;
      }
    }
    return !0;
  }
  function y(n, f) {
    const m = [], x = [];
    v(n, m, x);
    const $ = x.length;
    for (let w = 0; w < $; w += 1)
      f.duplicates.push(m[x[w]]);
    f.usedDuplicates = new Array($);
  }
  function v(n, f, m) {
    if (n !== null && typeof n == "object") {
      const x = f.indexOf(n);
      if (x !== -1)
        m.indexOf(x) === -1 && m.push(x);
      else if (f.push(n), Array.isArray(n))
        for (let $ = 0, w = n.length; $ < w; $ += 1)
          v(n[$], f, m);
      else {
        const $ = Object.keys(n);
        for (let w = 0, _ = $.length; w < _; w += 1)
          v(n[$[w]], f, m);
      }
    }
  }
  function g(n, f) {
    f = f || {};
    const m = new _t(f);
    m.noRefs || y(n, m);
    let x = n;
    return m.replacer && (x = m.replacer.call({ "": x }, "", x)), d(m, 0, x, !0, !0) ? m.dump + `
` : "";
  }
  return zt.dump = g, zt;
}
var Ri;
function Fn() {
  if (Ri) return H;
  Ri = 1;
  const i = Dn(), t = Un();
  function r(s, o) {
    return function() {
      throw new Error("Function yaml." + s + " is removed in js-yaml 4. Use yaml." + o + " instead, which is now safe by default.");
    };
  }
  return H.Type = z(), H.Schema = zi(), H.FAILSAFE_SCHEMA = Gi(), H.JSON_SCHEMA = Ji(), H.CORE_SCHEMA = en(), H.DEFAULT_SCHEMA = Jt(), H.load = i.load, H.loadAll = i.loadAll, H.dump = t.dump, H.YAMLException = ze(), H.types = {
    binary: rn(),
    float: Qi(),
    map: Ki(),
    null: Vi(),
    pairs: sn(),
    set: ln(),
    timestamp: tn(),
    bool: Xi(),
    int: Zi(),
    merge: nn(),
    omap: on(),
    seq: Wi(),
    str: Bi()
  }, H.safeLoad = r("safeLoad", "load"), H.safeLoadAll = r("safeLoadAll", "loadAll"), H.safeDump = r("safeDump", "dump"), H;
}
var Hn = Fn();
const qn = /* @__PURE__ */ Rn(Hn), {
  Type: er,
  Schema: tr,
  FAILSAFE_SCHEMA: ir,
  JSON_SCHEMA: nr,
  CORE_SCHEMA: rr,
  DEFAULT_SCHEMA: or,
  load: an,
  loadAll: sr,
  dump: lt,
  YAMLException: lr,
  types: ar,
  safeLoad: cr,
  safeLoadAll: ur,
  safeDump: dr
} = qn, jn = (i, t) => `# Example: a 60-second escape-room scene. Times are in milliseconds,
# on the 100 ms grid. Replace the entity ids with your own.
id: ${i}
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
`, q = 100, Ue = (i) => i == null ? [] : Array.isArray(i) ? i : [i], K = (i, t, r) => Math.min(r, Math.max(t, i)), ge = (i, t) => {
  const r = Math.max(q, t);
  return Math.round(i / r) * r;
}, rt = (i, t) => {
  const r = new Set(t);
  let s = 1;
  for (; r.has(`${i}_${s}`); ) s++;
  return `${i}_${s}`;
}, ot = (i) => [
  ...i.lanes.map((t) => t.id),
  ...i.lanes.flatMap((t) => t.cues.map((r) => r.id)),
  ...i.gates.map((t) => t.id)
], de = (i, t = !0) => {
  const r = Math.max(0, i) / 1e3, s = Math.floor(r / 60), o = r - s * 60;
  return `${s}:${t ? o.toFixed(1).padStart(4, "0") : String(Math.floor(o)).padStart(2, "0")}`;
}, Yn = (i) => {
  const t = Ue(i)[0];
  if (!t) return "No action yet";
  const r = t.action ?? t.service, s = t.target?.entity_id ?? t.entity_id;
  return r ? s ? `${r} → ${Ue(s).join(", ")}` : r : t.event ? `event ${t.event}` : t.delay ? "delay" : Object.keys(t)[0] ?? "action";
};
let Pi;
const Di = (i, t) => Promise.race([i, new Promise((r, s) => setTimeout(() => s(new Error("timeout")), t))]), zn = () => customElements.get("ha-automation-action") && customElements.get("ha-automation-trigger") ? Promise.resolve(!0) : (Pi ??= (async () => {
  try {
    return await Di(customElements.whenDefined("partial-panel-resolver"), 5e3), await document.createElement("partial-panel-resolver")._getRoutes?.([{ component_name: "config", url_path: "tl-config" }])?.routes?.["tl-config"]?.load?.(), await document.createElement("ha-panel-config")?.routerOptions?.routes?.automation?.load?.(), await Di(
      Promise.all([
        customElements.whenDefined("ha-automation-action"),
        customElements.whenDefined("ha-automation-trigger")
      ]),
      5e3
    ), !0;
  } catch (i) {
    return console.warn("Timelines: HA's action/trigger editors are not available, using YAML.", i), !1;
  }
})(), Pi);
var Bn = Object.defineProperty, Wn = Object.getOwnPropertyDescriptor, re = (i, t, r, s) => {
  for (var o = s > 1 ? void 0 : s ? Wn(t, r) : t, l = i.length - 1, a; l >= 0; l--)
    (a = i[l]) && (o = (s ? a(t, r, o) : a(o)) || o);
  return s && o && Bn(t, r, o), o;
};
let J = class extends ye {
  constructor() {
    super(...arguments), this.value = [], this.kind = "action", this.label = "", this._haReady = !1, this._yaml = !1, this._text = "", this._error = "";
  }
  connectedCallback() {
    super.connectedCallback(), zn().then((i) => this._haReady = i);
  }
  willUpdate(i) {
    i.has("value") && this._yaml && !this._error && (this._text = this.value.length ? lt(this.value, { lineWidth: 100, noRefs: !0 }) : "");
  }
  _emit(i) {
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: i }, bubbles: !0, composed: !0 }));
  }
  _toggleYaml() {
    if (!this._yaml)
      this._text = this.value.length ? lt(this.value, { lineWidth: 100, noRefs: !0 }) : "", this._error = "";
    else if (this._error)
      return;
    this._yaml = !this._yaml;
  }
  _onYaml(i) {
    this._text = i.target.value;
    try {
      const t = this._text.trim() ? an(this._text) : [], r = t == null ? [] : Array.isArray(t) ? t : [t];
      if (!r.every((s) => s && typeof s == "object" && !Array.isArray(s)))
        throw new Error(`Each ${this.kind} must be a mapping`);
      this._error = "", this._emit(r);
    } catch (t) {
      this._error = t.message;
    }
  }
  render() {
    const i = this._haReady && !this._yaml;
    return C`
      <div class="head">
        <span class="label">${this.label}</span>
        ${this._haReady ? C`<button class="link" @click=${this._toggleYaml}>${this._yaml ? "Visual editor" : "Edit in YAML"}</button>` : I}
      </div>
      ${i ? this.kind === "action" ? C`<ha-automation-action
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
              .value=${this._yaml ? this._text : this.value.length ? lt(this.value, { lineWidth: 100, noRefs: !0 }) : ""}
              @input=${(t) => {
      this._yaml = !0, this._onYaml(t);
    }}
              placeholder=${this.kind === "action" ? `- action: light.turn_on
  target:
    entity_id: light.room` : `- trigger: state
  entity_id: binary_sensor.door
  to: "on"`}
            ></textarea>
            ${this._error ? C`<p class="error">YAML: ${this._error}</p>` : I}`}
    `;
  }
};
J.styles = Kt`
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
re([
  ee({ attribute: !1 })
], J.prototype, "hass", 2);
re([
  ee({ attribute: !1 })
], J.prototype, "value", 2);
re([
  ee()
], J.prototype, "kind", 2);
re([
  ee()
], J.prototype, "label", 2);
re([
  R()
], J.prototype, "_haReady", 2);
re([
  R()
], J.prototype, "_yaml", 2);
re([
  R()
], J.prototype, "_text", 2);
re([
  R()
], J.prototype, "_error", 2);
J = re([
  Qt("tl-config-editor")
], J);
var Kn = Object.defineProperty, Gn = Object.getOwnPropertyDescriptor, G = (i, t, r, s) => {
  for (var o = s > 1 ? void 0 : s ? Gn(t, r) : t, l = i.length - 1, a; l >= 0; l--)
    (a = i[l]) && (o = (s ? a(t, r, o) : a(o)) || o);
  return s && o && Kn(t, r, o), o;
};
const Ui = ["#f5c451", "#8b9cff", "#4dd0c8", "#e58cf0", "#ff9e7a", "#7fd37f", "#64b5f6", "#f48fb1"], at = 168, Vn = [100, 500, 1e3];
let j = class extends ye {
  constructor() {
    super(...arguments), this.timelineId = "", this.narrow = !1, this._sel = null, this._dirty = !1, this._saving = !1, this._error = "", this._notice = "", this._snap = 500, this._pxPerSec = 0, this._drag = null, this._undo = [], this._redo = [], this._entityId = null, this._keyHandler = (i) => this._onKey(i), this._beforeUnload = (i) => {
      this._dirty && i.preventDefault();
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
        const i = await this.hass.callWS({ type: "timelines/list" });
        this._entityId = i.find((t) => t.id === this.timelineId)?.entity_id ?? null, this._dirty = !1, this._undo = [], this._redo = [];
      } catch (i) {
        this._error = `Could not open the timeline: ${i.message ?? i}`;
      }
  }
  async _save() {
    if (!(!this.hass || !this._tl)) {
      this._saving = !0;
      try {
        this._tl = await this.hass.callWS({ type: "timelines/save", timeline: this._tl }), this._dirty = !1, this._error = "", this._flash("Saved");
      } catch (i) {
        this._error = `Not saved: ${i.message ?? i}`;
      } finally {
        this._saving = !1;
      }
    }
  }
  _flash(i) {
    this._notice = i, window.setTimeout(() => this._notice === i ? this._notice = "" : void 0, 1800);
  }
  /** Apply a change with undo support. */
  _change(i, t = !0) {
    if (!this._tl) return;
    t && (this._undo.push(JSON.stringify(this._tl)), this._undo.length > 100 && this._undo.shift(), this._redo = []);
    const r = structuredClone(this._tl);
    i(r), this._tl = r, this._dirty = !0;
  }
  _undoStep(i = !1) {
    const t = i ? this._redo : this._undo, r = i ? this._undo : this._redo, s = t.pop();
    !s || !this._tl || (r.push(JSON.stringify(this._tl)), this._tl = JSON.parse(s), this._dirty = !0, this._sel && !this._find(this._sel) && (this._sel = null));
  }
  _onKey(i) {
    const t = i.composedPath().some(
      (s) => s instanceof HTMLElement && (["INPUT", "TEXTAREA", "SELECT"].includes(s.tagName) || s.isContentEditable)
    ), r = i.ctrlKey || i.metaKey;
    r && i.key.toLowerCase() === "s" ? (i.preventDefault(), this._save()) : !t && r && i.key.toLowerCase() === "z" ? (i.preventDefault(), this._undoStep(i.shiftKey)) : !t && r && i.key.toLowerCase() === "y" ? (i.preventDefault(), this._undoStep(!0)) : !t && (i.key === "Delete" || i.key === "Backspace") && this._sel ? (i.preventDefault(), this._deleteSelected()) : !t && i.key === "Escape" && (this._sel = null);
  }
  // ------------------------------------------------------------- helpers
  get _entity() {
    return this._entityId ? this.hass?.states[this._entityId] : void 0;
  }
  get _pps() {
    if (this._pxPerSec) return this._pxPerSec;
    const i = (this._tracksEl?.clientWidth ?? 900) - at - 24, t = (this._tl?.duration_ms ?? 6e4) / 1e3;
    return K(i / t, 2, 400);
  }
  _x(i) {
    return i / 1e3 * this._pps;
  }
  _positionMs() {
    const i = this._entity;
    if (!i) return 0;
    let t = Number(i.attributes.media_position ?? 0);
    return i.attributes.timeline_state === "playing" && !i.attributes.waiting && i.attributes.media_position_updated_at && (t += (Date.now() - new Date(i.attributes.media_position_updated_at).getTime()) / 1e3), K(t * 1e3, 0, Number(i.attributes.media_duration ?? 0) * 1e3);
  }
  _find(i) {
    if (!(!i || !this._tl))
      return i.kind === "gate" ? this._tl.gates.find((t) => t.id === i.id) : i.kind === "lane" ? this._tl.lanes.find((t) => t.id === i.id) : this._tl.lanes.find((t) => t.id === i.laneId)?.cues.find((t) => t.id === i.id);
  }
  _laneOf(i, t) {
    return i.lanes.find((r) => r.id === t);
  }
  _ticks() {
    const i = this._tl?.duration_ms ?? 0, t = this._pps, s = ([1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600].find((l) => l * t >= 70) ?? 3600) * 1e3, o = [];
    for (let l = 0; l <= i; l += s) o.push({ ms: l, label: de(l, !1) });
    return o;
  }
  // ------------------------------------------------------------- editing
  _addLane() {
    this._change((i) => {
      const t = rt("lane", ot(i));
      i.lanes.push({ id: t, name: `Lane ${i.lanes.length + 1}`, muted: !1, cues: [] }), this._sel = { kind: "lane", id: t };
    });
  }
  _addCue(i, t) {
    this._change((r) => {
      const s = this._laneOf(r, i), o = rt("cue", ot(r)), l = K(ge(t ?? this._positionMs(), this._snap), 0, r.duration_ms - q);
      s.cues.push({ id: o, name: `Cue ${s.cues.length + 1}`, start_ms: l, action: [], enabled: !0 }), this._sel = { kind: "cue", laneId: i, id: o };
    });
  }
  _addGate() {
    this._change((i) => {
      const t = rt("gate", ot(i)), r = K(ge(this._positionMs() || i.duration_ms / 2, this._snap), 0, i.duration_ms - q);
      i.gates.push({ id: t, name: `Gate ${i.gates.length + 1}`, at_ms: r, triggers: [], on_timeout: "continue" }), this._sel = { kind: "gate", id: t };
    });
  }
  _deleteSelected() {
    const i = this._sel;
    if (i) {
      if (i.kind === "lane") {
        const t = this._tl?.lanes.find((r) => r.id === i.id);
        if (t?.cues.length && !confirm(`Delete lane “${t.name}” and its ${t.cues.length} cues?`)) return;
        this._change((r) => r.lanes = r.lanes.filter((s) => s.id !== i.id));
      } else i.kind === "gate" ? this._change((t) => t.gates = t.gates.filter((r) => r.id !== i.id)) : this._change((t) => {
        const r = this._laneOf(t, i.laneId);
        r.cues = r.cues.filter((s) => s.id !== i.id);
      });
      this._sel = null;
    }
  }
  _duplicateCue() {
    const i = this._sel;
    i?.kind === "cue" && this._change((t) => {
      const r = this._laneOf(t, i.laneId), s = r.cues.find((u) => u.id === i.id), o = rt("cue", ot(t)), l = s.duration_ms ?? 1e3, a = K(s.start_ms + l, 0, t.duration_ms - (s.duration_ms ?? q));
      r.cues.push({ ...structuredClone(s), id: o, name: `${s.name} copy`, start_ms: a }), this._sel = { kind: "cue", laneId: i.laneId, id: o };
    });
  }
  _moveLane(i, t) {
    this._change((r) => {
      const s = r.lanes.findIndex((l) => l.id === i), o = s + t;
      o < 0 || o >= r.lanes.length || ([r.lanes[s], r.lanes[o]] = [r.lanes[o], r.lanes[s]]);
    });
  }
  _setDuration(i) {
    const t = K(ge(i, q), 1e3, 864e5), r = this._tl;
    (r.lanes.some((o) => o.cues.some((l) => l.start_ms + (l.duration_ms ?? 0) > t || l.start_ms >= t)) || r.gates.some((o) => o.at_ms >= t)) && !confirm("Some cues or gates are past the new end. Move them inside?") || this._change((o) => {
      o.duration_ms = t;
      for (const l of o.lanes)
        for (const a of l.cues)
          a.duration_ms && (a.duration_ms = Math.min(a.duration_ms, t - q)), a.start_ms = K(a.start_ms, 0, t - (a.duration_ms ?? q));
      for (const l of o.gates) l.at_ms = K(l.at_ms, 0, t - q);
    });
  }
  // ------------------------------------------------------------ dragging
  _down(i, t) {
    i.button === 0 && (i.stopPropagation(), i.currentTarget.setPointerCapture(i.pointerId), this._sel = t.kind === "gate" ? { kind: "gate", id: t.id } : { kind: "cue", laneId: t.laneId, id: t.id }, this._drag = { ...t, startX: i.clientX, moved: !1 });
  }
  _move(i) {
    const t = this._drag;
    if (!t || !this._tl) return;
    const r = (i.clientX - t.startX) / this._pps * 1e3;
    !t.moved && Math.abs(i.clientX - t.startX) < 3 || (t.moved || (this._undo.push(JSON.stringify(this._tl)), this._redo = [], t.moved = !0), this._change((s) => {
      const o = s.duration_ms;
      if (t.kind === "gate") {
        const a = s.gates.find((u) => u.id === t.id);
        a.at_ms = K(ge(t.orig + r, this._snap), 0, o - q);
        return;
      }
      const l = this._laneOf(s, t.laneId).cues.find((a) => a.id === t.id);
      t.mode === "resize" ? l.duration_ms = K(ge(t.orig + r, this._snap), q, o - l.start_ms) : l.start_ms = K(ge(t.orig + r, this._snap), 0, o - (l.duration_ms ?? q));
    }, !1));
  }
  _up() {
    this._drag = null;
  }
  _laneDblClick(i, t) {
    const r = i.currentTarget.getBoundingClientRect();
    this._addCue(t, (i.clientX - r.left) / this._pps * 1e3);
  }
  // ------------------------------------------------------------- service
  async _call(i, t) {
    if (!(!this.hass || !this._entityId) && !(this._dirty && i === "media_player" && t === "media_play" && this._entity?.state === "idle" && (!confirm("Play uses the last saved version. Save your changes first?") || (await this._save(), this._dirty))))
      try {
        await this.hass.callService(i, t, { entity_id: this._entityId });
      } catch (r) {
        this._error = r.message ?? String(r);
      }
  }
  async _testCue(i) {
    if (this.hass)
      try {
        await this.hass.callWS({ type: "timelines/test_actions", actions: Ue(i.action) }), this._flash(`Tested “${i.name}”`);
      } catch (t) {
        this._error = `Test failed: ${t.message ?? t}`;
      }
  }
  _back() {
    this.dispatchEvent(new CustomEvent("close", { bubbles: !0, composed: !0 }));
  }
  // -------------------------------------------------------------- render
  render() {
    const i = this._tl;
    if (!i) return C`<div class="pad">${this._error || "Loading…"}</div>`;
    const t = this._entity, r = t?.attributes.timeline_state ?? "idle", s = !!t?.attributes.waiting;
    return C`
      <div class="header">
        <button class="icon" aria-label="Back to timelines" @click=${this._back}>
          <svg viewBox="0 0 24 24" width="22" height="22"><path fill="currentColor" d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
        </button>
        <input
          class="title"
          aria-label="Timeline name"
          .value=${i.name}
          @change=${(o) => this._change((l) => l.name = o.target.value.trim() || l.name)}
        />
        <span class="spacer"></span>
        ${this._notice ? C`<span class="notice">${this._notice}</span>` : I}
        <button class="ghost" ?disabled=${!this._undo.length} @click=${() => this._undoStep()} title="Undo (Ctrl+Z)">Undo</button>
        <button class="ghost" ?disabled=${!this._redo.length} @click=${() => this._undoStep(!0)} title="Redo (Ctrl+Shift+Z)">Redo</button>
        <button class="primary" ?disabled=${!this._dirty || this._saving} @click=${this._save} title="Save (Ctrl+S)">
          ${this._saving ? "Saving…" : this._dirty ? "Save" : "Saved"}
        </button>
      </div>

      <div class="transport">
        <button class="primary" @click=${() => this._call("media_player", r === "playing" ? "media_pause" : "media_play")}>
          ${r === "playing" ? "Pause" : r === "paused" ? "Resume" : "Play"}
        </button>
        <button @click=${() => this._call("media_player", "media_stop")}>Stop</button>
        <button @click=${() => this._call("timelines", "reset")}>Reset room</button>
        ${s ? C`<button class="go" @click=${() => this._call("timelines", "release_gate")}>Go</button>` : I}
        <span class="mono pos">${de(this._positionMs())} / ${de(i.duration_ms, !1)}</span>
        ${s ? C`<span class="chip waiting">Waiting: ${t?.attributes.waiting_for}</span>` : I}
        ${t?.attributes.game_clock_remaining != null ? C`<span class="mono">Game clock ${de(t.attributes.game_clock_remaining * 1e3, !1)}</span>` : I}
        <span class="spacer"></span>
        <label class="field">Snap
          <select @change=${(o) => this._snap = Number(o.target.value)}>
            ${Vn.map((o) => C`<option value=${o} ?selected=${o === this._snap}>${o / 1e3} s</option>`)}
          </select>
        </label>
        <label class="field">Zoom
          <input type="range" min="0" max="100" .value=${String(this._zoomSlider())}
            @input=${(o) => this._setZoom(Number(o.target.value))} />
        </label>
        <button @click=${this._addLane}>+ Lane</button>
        <button @click=${this._addGate}>+ Gate</button>
      </div>

      ${this._error ? C`<p class="error" role="alert">${this._error} <button class="link" @click=${() => this._error = ""}>Dismiss</button></p>` : I}
      ${t?.attributes.last_error ? C`<p class="error">${t.attributes.last_error}</p>` : I}

      <div class="body ${this.narrow ? "narrow" : ""}">
        <div class="tracks" @pointermove=${this._move} @pointerup=${this._up} @pointercancel=${this._up}>
          ${this._renderTracks(i)}
        </div>
        <aside class="inspector">${this._renderInspector(i)}</aside>
      </div>
    `;
  }
  _zoomSlider() {
    return this._pxPerSec ? Math.round(Math.log(this._pxPerSec / 2) / Math.log(200) * 100) : 0;
  }
  _setZoom(i) {
    this._pxPerSec = i === 0 ? 0 : 2 * Math.pow(200, i / 100);
  }
  _renderTracks(i) {
    const t = this._x(i.duration_ms), r = this._x(this._positionMs()), s = this._entity?.attributes.current_cue, o = this._entity?.attributes.timeline_state !== "idle" && !!this._entity;
    return C`
      <div class="grid" style="width:${at + t + 48}px">
        <div class="ruler-row">
          <div class="label-col ruler-corner">
            <label class="field small">Length
              <input class="mono" .value=${de(i.duration_ms, !1)} aria-label="Timeline length (m:ss)"
                @change=${(l) => {
      const [a, u] = l.target.value.split(":").map(Number), h = ((a || 0) * 60 + (u || 0)) * 1e3;
      h > 0 && this._setDuration(h), this.requestUpdate();
    }} />
            </label>
          </div>
          <div class="ruler" style="width:${t}px">
            ${this._ticks().map((l) => C`<span class="tick" style="left:${this._x(l.ms)}px">${l.label}</span>`)}
          </div>
        </div>

        ${i.lanes.map((l, a) => {
      const u = Ui[a % Ui.length], h = this._sel?.kind === "lane" && this._sel.id === l.id;
      return C`
            <div class="lane-row ${l.muted ? "muted" : ""}">
              <button class="label-col lane-label ${h ? "selected" : ""}" @click=${() => this._sel = { kind: "lane", id: l.id }}>
                <span class="swatch" style="background:${u}"></span>
                <span class="lane-name">${l.name}</span>
                ${l.muted ? C`<span class="tag">muted</span>` : I}
              </button>
              <div class="lane" style="width:${t}px" @dblclick=${(c) => this._laneDblClick(c, l.id)}
                title="Double-click to add a cue here">
                ${l.cues.map((c) => {
        const p = this._sel?.kind === "cue" && this._sel.id === c.id, b = o && s === c.name, E = Math.max(this._x(c.duration_ms ?? 0), 64);
        return C`
                    <div class="cue ${p ? "selected" : ""} ${b ? "active" : ""} ${c.enabled ? "" : "disabled"}"
                      role="button" tabindex="0" aria-label="Cue ${c.name} at ${de(c.start_ms)}"
                      style="left:${this._x(c.start_ms)}px;width:${E}px;--c:${u}"
                      @pointerdown=${(L) => this._down(L, { kind: "cue", id: c.id, laneId: l.id, mode: "move", orig: c.start_ms })}
                      @keydown=${(L) => L.key === "Enter" && (this._sel = { kind: "cue", laneId: l.id, id: c.id })}>
                      <div class="cue-name">${c.name}</div>
                      <div class="cue-sub">${Yn(c.action)}</div>
                      ${c.duration_ms ? C`<div class="resize" title="Drag to change the length"
                            @pointerdown=${(L) => this._down(L, { kind: "cue", id: c.id, laneId: l.id, mode: "resize", orig: c.duration_ms })}></div>` : C`<div class="instant" title="Instant cue"></div>`}
                    </div>`;
      })}
              </div>
            </div>`;
    })}

        <div class="lane-row add-row">
          <div class="label-col"><button class="ghost" @click=${this._addLane}>+ Add lane</button></div>
          <div class="lane empty" style="width:${t}px">
            ${i.lanes.length === 0 ? C`<span class="hint">Add a lane, then double-click in it to place a cue.</span>` : I}
          </div>
        </div>

        <div class="overlay" style="left:${at}px;width:${t}px">
          ${i.gates.map((l) => {
      const a = this._sel?.kind === "gate" && this._sel.id === l.id, u = this._entity?.attributes.waiting_for === l.name && this._entity?.attributes.waiting;
      return C`
              <div class="gate-line ${u ? "waiting" : ""}" style="left:${this._x(l.at_ms)}px"></div>
              <div class="gate-tag ${a ? "selected" : ""} ${u ? "waiting" : ""}" role="button" tabindex="0"
                aria-label="Gate ${l.name} at ${de(l.at_ms)}" style="left:${this._x(l.at_ms)}px"
                @pointerdown=${(h) => this._down(h, { kind: "gate", id: l.id, mode: "move", orig: l.at_ms })}
                @keydown=${(h) => h.key === "Enter" && (this._sel = { kind: "gate", id: l.id })}>
                Wait: ${l.name}
              </div>`;
    })}
          ${this._entity ? C`<div class="playhead" style="left:${r}px"></div>` : I}
        </div>
      </div>
      <p class="hint">Drag cues and gates to move them, drag a cue's right edge to change its length. Double-click a lane to add a cue. Delete removes the selection.</p>
    `;
  }
  // ------------------------------------------------------------ inspector
  _renderInspector(i) {
    const t = this._find(this._sel);
    if (!this._sel || !t) return this._renderSettings(i);
    const r = this._sel, s = (u) => C`
      <div class="insp-head">
        <span class="insp-title">${u}</span>
        <button class="link" @click=${() => this._sel = null}>Timeline settings</button>
      </div>`;
    if (r.kind === "lane") {
      const u = t, h = i.lanes.indexOf(i.lanes.find((c) => c.id === u.id));
      return C`${s("Lane")}
        ${this._text("Name", u.name, (c) => this._change((p) => this._laneOf(p, u.id).name = c))}
        <label class="check"><input type="checkbox" .checked=${u.muted}
          @change=${(c) => this._change((p) => this._laneOf(p, u.id).muted = c.target.checked)} />
          Muted (its cues don't run)</label>
        <div class="row">
          <button ?disabled=${h === 0} @click=${() => this._moveLane(u.id, -1)}>Move up</button>
          <button ?disabled=${h === i.lanes.length - 1} @click=${() => this._moveLane(u.id, 1)}>Move down</button>
        </div>
        <div class="row">
          <button @click=${() => this._addCue(u.id)}>+ Cue at playhead</button>
          <button class="danger" @click=${this._deleteSelected}>Delete lane</button>
        </div>`;
    }
    if (r.kind === "gate") {
      const u = t, h = (c) => this._change((p) => c(p.gates.find((b) => b.id === u.id)));
      return C`${s("Gate")}
        ${this._text("Name", u.name, (c) => h((p) => p.name = c))}
        ${this._time("At", u.at_ms, (c) => h((p) => p.at_ms = K(c, 0, i.duration_ms - q)))}
        <tl-config-editor .hass=${this.hass} kind="trigger" label="Continue when (any of these triggers)"
          .value=${u.triggers} @value-changed=${(c) => h((p) => p.triggers = c.detail.value)}></tl-config-editor>
        <label class="check"><input type="checkbox" .checked=${u.timeout_ms != null}
          @change=${(c) => h((p) => {
        c.target.checked ? p.timeout_ms = 6e4 : delete p.timeout_ms;
      })} /> Timeout</label>
        ${u.timeout_ms != null ? C`${this._time("Wait at most", u.timeout_ms, (c) => h((p) => p.timeout_ms = Math.max(q, c)))}
              <label class="field">Then
                <select @change=${(c) => h((p) => p.on_timeout = c.target.value)}>
                  <option value="continue" ?selected=${u.on_timeout === "continue"}>Continue the show</option>
                  <option value="stop" ?selected=${u.on_timeout === "stop"}>Stop the show</option>
                </select></label>` : C`<p class="muted">No timeout: waits until a trigger fires or someone presses Go.</p>`}
        <div class="row"><button class="danger" @click=${this._deleteSelected}>Delete gate</button></div>`;
    }
    const o = t, l = r.laneId, a = (u) => this._change((h) => u(this._laneOf(h, l).cues.find((c) => c.id === o.id)));
    return C`${s("Cue")}
      ${this._text("Name", o.name, (u) => a((h) => h.name = u))}
      ${this._time("Start", o.start_ms, (u) => a((h) => h.start_ms = K(u, 0, i.duration_ms - (h.duration_ms ?? q))))}
      <label class="check"><input type="checkbox" .checked=${o.duration_ms != null}
        @change=${(u) => a((h) => {
      u.target.checked ? h.duration_ms = Math.min(5e3, i.duration_ms - h.start_ms) : (delete h.duration_ms, delete h.end_action);
    })} /> Has a length (with an end action)</label>
      ${o.duration_ms != null ? this._time("Length", o.duration_ms, (u) => a((h) => h.duration_ms = K(u, q, i.duration_ms - h.start_ms))) : I}
      <label class="check"><input type="checkbox" .checked=${o.enabled}
        @change=${(u) => a((h) => h.enabled = u.target.checked)} /> Enabled</label>
      <tl-config-editor .hass=${this.hass} kind="action" label="Action"
        .value=${Ue(o.action)} @value-changed=${(u) => a((h) => h.action = u.detail.value)}></tl-config-editor>
      ${o.duration_ms != null ? C`<tl-config-editor .hass=${this.hass} kind="action" label="End action (when the length is over)"
            .value=${Ue(o.end_action)} @value-changed=${(u) => a((h) => h.end_action = u.detail.value)}></tl-config-editor>` : I}
      <div class="row">
        <button @click=${() => this._testCue(o)}>Test cue now</button>
        <button @click=${this._duplicateCue}>Duplicate</button>
        <button class="danger" @click=${this._deleteSelected}>Delete</button>
      </div>`;
  }
  _renderSettings(i) {
    const t = i.settings;
    return C`
      <div class="insp-head"><span class="insp-title">Timeline settings</span></div>
      <p class="muted small">Select a cue, gate or lane to edit it.</p>
      ${this._time("Length", i.duration_ms, (r) => this._setDuration(r))}
      <label class="check"><input type="checkbox" .checked=${t.loop.enabled}
        @change=${(r) => this._change((s) => s.settings.loop.enabled = r.target.checked)} /> Loop</label>
      ${t.loop.enabled ? C`<label class="field">Play
            <input type="number" min="1" placeholder="forever" .value=${t.loop.count == null ? "" : String(t.loop.count)}
              @change=${(r) => {
      const s = r.target.value;
      this._change((o) => o.settings.loop.count = s ? Math.max(1, Math.round(Number(s))) : null);
    }} /> times (empty = forever)</label>` : I}
      <label class="check"><input type="checkbox" .checked=${t.game_clock_ms != null}
        @change=${(r) => this._change((s) => s.settings.game_clock_ms = r.target.checked ? 36e5 : null)} />
        Game clock (keeps running while gates wait)</label>
      ${t.game_clock_ms != null ? this._time("Game time", t.game_clock_ms, (r) => this._change((s) => s.settings.game_clock_ms = Math.max(1e3, r))) : I}
      <label class="field">If HA restarts mid-show
        <select @change=${(r) => this._change((s) => s.settings.on_restart = r.target.value)}>
          <option value="paused" ?selected=${t.on_restart === "paused"}>Stay paused (game master resumes)</option>
          <option value="resume" ?selected=${t.on_restart === "resume"}>Resume where it was</option>
          <option value="stopped" ?selected=${t.on_restart === "stopped"}>Stay stopped</option>
        </select></label>
      <label class="field">Reset room
        <select @change=${(r) => this._change((s) => s.settings.reset.mode = r.target.value)}>
          <option value="lane" ?selected=${t.reset.mode === "lane"}>Run the reset actions below</option>
          <option value="restore" ?selected=${t.reset.mode === "restore"}>Restore everything to how it was before play</option>
        </select></label>
      ${t.reset.mode === "lane" ? C`<tl-config-editor .hass=${this.hass} kind="action" label="Reset actions"
            .value=${t.reset.actions} @value-changed=${(r) => this._change((s) => s.settings.reset.actions = r.detail.value)}></tl-config-editor>` : I}
    `;
  }
  _text(i, t, r) {
    return C`<label class="field">${i}
      <input .value=${t} @change=${(s) => {
      const o = s.target.value.trim();
      o && r(o);
    }} /></label>`;
  }
  /** A time field in seconds (one decimal), stored in ms on the grid. */
  _time(i, t, r) {
    return C`<label class="field">${i}
      <span class="with-unit"><input type="number" step="0.1" min="0" .value=${(t / 1e3).toFixed(1)}
        @change=${(s) => {
      const o = Number(s.target.value);
      Number.isNaN(o) || r(ge(o * 1e3, q)), this.requestUpdate();
    }} /> s <span class="muted mono">${de(t)}</span></span></label>`;
  }
};
j.styles = Kt`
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
      width: ${at}px; flex: none; box-sizing: border-box; position: sticky; left: 0; z-index: 3;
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
], j.prototype, "hass", 2);
G([
  ee()
], j.prototype, "timelineId", 2);
G([
  ee({ type: Boolean })
], j.prototype, "narrow", 2);
G([
  R()
], j.prototype, "_tl", 2);
G([
  R()
], j.prototype, "_sel", 2);
G([
  R()
], j.prototype, "_dirty", 2);
G([
  R()
], j.prototype, "_saving", 2);
G([
  R()
], j.prototype, "_error", 2);
G([
  R()
], j.prototype, "_notice", 2);
G([
  R()
], j.prototype, "_snap", 2);
G([
  R()
], j.prototype, "_pxPerSec", 2);
G([
  R()
], j.prototype, "_drag", 2);
G([
  Nn(".tracks")
], j.prototype, "_tracksEl", 2);
j = G([
  Qt("timeline-editor")
], j);
var Xn = Object.defineProperty, Zn = Object.getOwnPropertyDescriptor, V = (i, t, r, s) => {
  for (var o = s > 1 ? void 0 : s ? Zn(t, r) : t, l = i.length - 1, a; l >= 0; l--)
    (a = i[l]) && (o = (s ? a(t, r, o) : a(o)) || o);
  return s && o && Xn(t, r, o), o;
};
let Y = class extends ye {
  constructor() {
    super(...arguments), this.narrow = !1, this._timelines = [], this._loading = !0, this._error = "", this._newName = "", this._logOpen = {}, this._logs = {}, this._editId = null, this._editText = "", this._editError = "", this._saving = !1, this._loaded = !1;
  }
  connectedCallback() {
    super.connectedCallback(), this._ticker = window.setInterval(() => {
      this._timelines.some((i) => this._entity(i)?.attributes.timeline_state === "playing") && this.requestUpdate();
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
    const i = this.route?.path?.match(/^\/edit\/([^/]+)/);
    return i ? decodeURIComponent(i[1]) : null;
  }
  _navigate(i) {
    history.pushState(null, "", `${this.route?.prefix ?? "/timelines"}${i}`), window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !1 } }));
  }
  _closeEditor() {
    const i = this.shadowRoot?.querySelector("timeline-editor");
    i && !i.canLeave() || (this._navigate(""), this._refresh());
  }
  // ------------------------------------------------------------------ data
  async _refresh() {
    if (this.hass)
      try {
        this._timelines = await this.hass.callWS({ type: "timelines/list" }), this._error = "";
      } catch (i) {
        this._error = `Could not load timelines: ${this._msg(i)}`;
      } finally {
        this._loading = !1;
      }
  }
  async _pollLogs() {
    if (this.hass)
      for (const i of Object.keys(this._logOpen).filter((t) => this._logOpen[t]))
        try {
          const t = await this.hass.callWS({ type: "timelines/run_log", timeline_id: i, limit: 30 });
          this._logs = { ...this._logs, [i]: t };
        } catch {
        }
  }
  _msg(i) {
    return i?.message ?? String(i);
  }
  _entity(i) {
    return i.entity_id ? this.hass?.states[i.entity_id] : void 0;
  }
  _position(i) {
    if (!i) return 0;
    let t = Number(i.attributes.media_position ?? 0);
    return i.attributes.timeline_state === "playing" && !i.attributes.waiting && i.attributes.media_position_updated_at && (t += (Date.now() - new Date(i.attributes.media_position_updated_at).getTime()) / 1e3), Math.min(t, Number(i.attributes.media_duration ?? t));
  }
  _fmt(i, t = !1) {
    const r = Math.max(0, i), s = Math.floor(r / 60), o = r - s * 60, l = t ? o.toFixed(1).padStart(4, "0") : String(Math.floor(o)).padStart(2, "0");
    return `${s}:${l}`;
  }
  // -------------------------------------------------------------- controls
  async _service(i, t, r) {
    if (!(!this.hass || !r.entity_id))
      try {
        await this.hass.callService(i, t, { entity_id: r.entity_id }), this._error = "";
      } catch (s) {
        this._error = `${r.name}: ${this._msg(s)}`;
      }
  }
  async _create(i) {
    i.preventDefault();
    const t = this._newName.trim();
    if (!(!t || !this.hass))
      try {
        const r = await this.hass.callWS({ type: "timelines/create", name: t });
        this._newName = "", await this._refresh(), this._navigate(`/edit/${encodeURIComponent(r.id)}`);
      } catch (r) {
        this._error = `Could not create timeline: ${this._msg(r)}`;
      }
  }
  async _delete(i) {
    if (!(!this.hass || !confirm(`Delete timeline “${i.name}”? This cannot be undone.`)))
      try {
        await this.hass.callWS({ type: "timelines/delete", timeline_id: i.id }), await this._refresh();
      } catch (t) {
        this._error = `Could not delete timeline: ${this._msg(t)}`;
      }
  }
  async _openEditor(i) {
    if (this.hass)
      try {
        const t = await this.hass.callWS({ type: "timelines/get", timeline_id: i.id });
        this._editText = lt(t, { lineWidth: 120, noRefs: !0 }), this._editError = "", this._editId = i.id;
      } catch (t) {
        this._error = `Could not open timeline: ${this._msg(t)}`;
      }
  }
  async _saveEditor() {
    if (!this.hass || !this._editId) return;
    let i;
    try {
      if (i = an(this._editText), !i || typeof i != "object") throw new Error("The YAML must describe one timeline.");
    } catch (t) {
      this._editError = `YAML error: ${this._msg(t)}`;
      return;
    }
    i.id = this._editId, this._saving = !0;
    try {
      await this.hass.callWS({ type: "timelines/save", timeline: i }), this._editId = null, await this._refresh();
    } catch (t) {
      this._editError = this._msg(t);
    } finally {
      this._saving = !1;
    }
  }
  _insertExample() {
    const i = this._timelines.find((t) => t.id === this._editId);
    i && (this._editText.trim() && !confirm("Replace the editor content with the example?") || (this._editText = jn(i.id, i.name)));
  }
  // ---------------------------------------------------------------- render
  render() {
    const i = this._editingId;
    return i ? C`<div class="toolbar">
          <ha-menu-button .hass=${this.hass} .narrow=${this.narrow}></ha-menu-button>
          <div class="title">Timelines</div>
        </div>
        <timeline-editor
          .hass=${this.hass}
          .narrow=${this.narrow}
          .timelineId=${i}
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

        ${this._error ? C`<p class="error" role="alert">${this._error}</p>` : I}

        ${this._loading ? C`<p class="muted">Loading…</p>` : this._timelines.length === 0 ? C`<p class="muted">No timelines yet. Create one above.</p>` : C`<div class="list">${this._timelines.map((t) => this._renderTimeline(t))}</div>`}
        <p class="muted note">
          Open a timeline with “Edit” to build it on the timeline; “YAML” edits the same timeline as text.
        </p>
      </div>
      ${this._editId ? this._renderEditor() : I}
    `;
  }
  _renderTimeline(i) {
    const t = this._entity(i), r = t?.attributes.timeline_state ?? t?.state ?? "unavailable", s = r === "playing", o = !!t?.attributes.waiting, l = this._position(t), a = i.duration_ms / 1e3, u = a ? Math.min(100, l / a * 100) : 0, h = t?.attributes.game_clock_remaining, c = o ? "waiting" : r, p = !!this._logOpen[i.id];
    return C`
      <section class="card">
        <div class="row">
          <div class="grow">
            <div class="name">${i.name}</div>
            <div class="muted">
              ${this._fmt(a)} · ${i.lanes} lanes · ${i.cues} cues · ${i.gates} gates
              ${i.entity_id ? C`· <span class="mono">${i.entity_id}</span>` : I}
            </div>
          </div>
          <span class="chip ${c}">${c}</span>
        </div>

        <div class="progress" aria-hidden="true"><div style="width:${u}%"></div></div>
        <div class="row small">
          <span class="mono">${this._fmt(l, !0)} / ${this._fmt(a)}</span>
          <span class="grow">
            ${o ? C`Waiting at gate: <b>${t?.attributes.waiting_for}</b>` : t?.attributes.current_cue ? C`Now: ${t.attributes.current_cue}` : I}
          </span>
          ${h != null ? C`<span class="mono">Game clock ${this._fmt(h)}</span>` : I}
        </div>
        ${t?.attributes.last_error ? C`<p class="error">${t.attributes.last_error}</p>` : I}

        <div class="row buttons">
          <button @click=${() => this._service("media_player", s ? "media_pause" : "media_play", i)}>
            ${s ? "Pause" : r === "paused" ? "Resume" : "Play"}
          </button>
          <button class="secondary" @click=${() => this._service("media_player", "media_stop", i)}>Stop</button>
          <button class="secondary" @click=${() => this._service("timelines", "reset", i)}>Reset room</button>
          ${o ? C`<button class="go" @click=${() => this._service("timelines", "release_gate", i)}>Go</button>` : I}
          <span class="grow"></span>
          <button @click=${() => this._navigate(`/edit/${encodeURIComponent(i.id)}`)}>Edit</button>
          <button class="secondary" @click=${() => this._openEditor(i)}>YAML</button>
          <button
            class="secondary"
            aria-expanded=${p}
            @click=${() => {
      this._logOpen = { ...this._logOpen, [i.id]: !p }, p || this._pollLogs();
    }}
          >
            Run log
          </button>
          <button class="danger" @click=${() => this._delete(i)}>Delete</button>
        </div>

        ${p ? C`<ol class="log">
              ${(this._logs[i.id] ?? []).map(
      (b) => C`<li class=${b.kind}>
                  <span class="mono">${this._fmt(b.t_ms / 1e3, !0)}</span>
                  <span class="grow">${b.text}</span>
                  ${b.drift_ms != null ? C`<span class="mono muted">+${b.drift_ms} ms</span>` : I}
                </li>`
    )}
              ${(this._logs[i.id] ?? []).length === 0 ? C`<li class="muted">Nothing yet. Press Play.</li>` : I}
            </ol>` : I}
      </section>
    `;
  }
  _renderEditor() {
    const i = this._timelines.find((t) => t.id === this._editId);
    return C`
      <div class="backdrop" @click=${(t) => t.target === t.currentTarget && (this._editId = null)}>
        <div class="dialog" role="dialog" aria-modal="true" aria-label="Edit timeline as YAML">
          <div class="row">
            <div class="name grow">Edit “${i?.name}” as YAML</div>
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
          ${this._editError ? C`<p class="error" role="alert">${this._editError}</p>` : I}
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
Y.styles = Kt`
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
V([
  ee({ attribute: !1 })
], Y.prototype, "hass", 2);
V([
  ee({ type: Boolean })
], Y.prototype, "narrow", 2);
V([
  ee({ attribute: !1 })
], Y.prototype, "route", 2);
V([
  R()
], Y.prototype, "_timelines", 2);
V([
  R()
], Y.prototype, "_loading", 2);
V([
  R()
], Y.prototype, "_error", 2);
V([
  R()
], Y.prototype, "_newName", 2);
V([
  R()
], Y.prototype, "_logOpen", 2);
V([
  R()
], Y.prototype, "_logs", 2);
V([
  R()
], Y.prototype, "_editId", 2);
V([
  R()
], Y.prototype, "_editText", 2);
V([
  R()
], Y.prototype, "_editError", 2);
V([
  R()
], Y.prototype, "_saving", 2);
Y = V([
  Qt("timelines-panel")
], Y);
export {
  Y as TimelinesPanel
};
