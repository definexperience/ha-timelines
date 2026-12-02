/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Ge = globalThis, Ln = Ge.ShadowRoot && (Ge.ShadyCSS === void 0 || Ge.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Mn = Symbol(), Dn = /* @__PURE__ */ new WeakMap();
let wi = class {
  constructor(i, o, l) {
    if (this._$cssResult$ = !0, l !== Mn) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = i, this.t = o;
  }
  get styleSheet() {
    let i = this.o;
    const o = this.t;
    if (Ln && i === void 0) {
      const l = o !== void 0 && o.length === 1;
      l && (i = Dn.get(o)), i === void 0 && ((this.o = i = new CSSStyleSheet()).replaceSync(this.cssText), l && Dn.set(o, i));
    }
    return i;
  }
  toString() {
    return this.cssText;
  }
};
const Bi = (t) => new wi(typeof t == "string" ? t : t + "", void 0, Mn), Ki = (t, ...i) => {
  const o = t.length === 1 ? t[0] : i.reduce((l, r, a) => l + ((s) => {
    if (s._$cssResult$ === !0) return s.cssText;
    if (typeof s == "number") return s;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + s + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(r) + t[a + 1], t[0]);
  return new wi(o, t, Mn);
}, Wi = (t, i) => {
  if (Ln) t.adoptedStyleSheets = i.map((o) => o instanceof CSSStyleSheet ? o : o.styleSheet);
  else for (const o of i) {
    const l = document.createElement("style"), r = Ge.litNonce;
    r !== void 0 && l.setAttribute("nonce", r), l.textContent = o.cssText, t.appendChild(l);
  }
}, qn = Ln ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((i) => {
  let o = "";
  for (const l of i.cssRules) o += l.cssText;
  return Bi(o);
})(t) : t;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: zi, defineProperty: Gi, getOwnPropertyDescriptor: Vi, getOwnPropertyNames: Qi, getOwnPropertySymbols: Zi, getPrototypeOf: Ji } = Object, Ze = globalThis, Yn = Ze.trustedTypes, Xi = Yn ? Yn.emptyScript : "", et = Ze.reactiveElementPolyfillSupport, Ce = (t, i) => t, Ve = { toAttribute(t, i) {
  switch (i) {
    case Boolean:
      t = t ? Xi : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, i) {
  let o = t;
  switch (i) {
    case Boolean:
      o = t !== null;
      break;
    case Number:
      o = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        o = JSON.parse(t);
      } catch {
        o = null;
      }
  }
  return o;
} }, Nn = (t, i) => !zi(t, i), jn = { attribute: !0, type: String, converter: Ve, reflect: !1, useDefault: !1, hasChanged: Nn };
Symbol.metadata ??= Symbol("metadata"), Ze.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let he = class extends HTMLElement {
  static addInitializer(i) {
    this._$Ei(), (this.l ??= []).push(i);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(i, o = jn) {
    if (o.state && (o.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(i) && ((o = Object.create(o)).wrapped = !0), this.elementProperties.set(i, o), !o.noAccessor) {
      const l = Symbol(), r = this.getPropertyDescriptor(i, l, o);
      r !== void 0 && Gi(this.prototype, i, r);
    }
  }
  static getPropertyDescriptor(i, o, l) {
    const { get: r, set: a } = Vi(this.prototype, i) ?? { get() {
      return this[o];
    }, set(s) {
      this[o] = s;
    } };
    return { get: r, set(s) {
      const f = r?.call(this);
      a?.call(this, s), this.requestUpdate(i, f, l);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(i) {
    return this.elementProperties.get(i) ?? jn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ce("elementProperties"))) return;
    const i = Ji(this);
    i.finalize(), i.l !== void 0 && (this.l = [...i.l]), this.elementProperties = new Map(i.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ce("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ce("properties"))) {
      const o = this.properties, l = [...Qi(o), ...Zi(o)];
      for (const r of l) this.createProperty(r, o[r]);
    }
    const i = this[Symbol.metadata];
    if (i !== null) {
      const o = litPropertyMetadata.get(i);
      if (o !== void 0) for (const [l, r] of o) this.elementProperties.set(l, r);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [o, l] of this.elementProperties) {
      const r = this._$Eu(o, l);
      r !== void 0 && this._$Eh.set(r, o);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(i) {
    const o = [];
    if (Array.isArray(i)) {
      const l = new Set(i.flat(1 / 0).reverse());
      for (const r of l) o.unshift(qn(r));
    } else i !== void 0 && o.push(qn(i));
    return o;
  }
  static _$Eu(i, o) {
    const l = o.attribute;
    return l === !1 ? void 0 : typeof l == "string" ? l : typeof i == "string" ? i.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((i) => this.enableUpdating = i), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((i) => i(this));
  }
  addController(i) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(i), this.renderRoot !== void 0 && this.isConnected && i.hostConnected?.();
  }
  removeController(i) {
    this._$EO?.delete(i);
  }
  _$E_() {
    const i = /* @__PURE__ */ new Map(), o = this.constructor.elementProperties;
    for (const l of o.keys()) this.hasOwnProperty(l) && (i.set(l, this[l]), delete this[l]);
    i.size > 0 && (this._$Ep = i);
  }
  createRenderRoot() {
    const i = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return Wi(i, this.constructor.elementStyles), i;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((i) => i.hostConnected?.());
  }
  enableUpdating(i) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((i) => i.hostDisconnected?.());
  }
  attributeChangedCallback(i, o, l) {
    this._$AK(i, l);
  }
  _$ET(i, o) {
    const l = this.constructor.elementProperties.get(i), r = this.constructor._$Eu(i, l);
    if (r !== void 0 && l.reflect === !0) {
      const a = (l.converter?.toAttribute !== void 0 ? l.converter : Ve).toAttribute(o, l.type);
      this._$Em = i, a == null ? this.removeAttribute(r) : this.setAttribute(r, a), this._$Em = null;
    }
  }
  _$AK(i, o) {
    const l = this.constructor, r = l._$Eh.get(i);
    if (r !== void 0 && this._$Em !== r) {
      const a = l.getPropertyOptions(r), s = typeof a.converter == "function" ? { fromAttribute: a.converter } : a.converter?.fromAttribute !== void 0 ? a.converter : Ve;
      this._$Em = r;
      const f = s.fromAttribute(o, a.type);
      this[r] = f ?? this._$Ej?.get(r) ?? f, this._$Em = null;
    }
  }
  requestUpdate(i, o, l, r = !1, a) {
    if (i !== void 0) {
      const s = this.constructor;
      if (r === !1 && (a = this[i]), l ??= s.getPropertyOptions(i), !((l.hasChanged ?? Nn)(a, o) || l.useDefault && l.reflect && a === this._$Ej?.get(i) && !this.hasAttribute(s._$Eu(i, l)))) return;
      this.C(i, o, l);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(i, o, { useDefault: l, reflect: r, wrapped: a }, s) {
    l && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(i) && (this._$Ej.set(i, s ?? o ?? this[i]), a !== !0 || s !== void 0) || (this._$AL.has(i) || (this.hasUpdated || l || (o = void 0), this._$AL.set(i, o)), r === !0 && this._$Em !== i && (this._$Eq ??= /* @__PURE__ */ new Set()).add(i));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (o) {
      Promise.reject(o);
    }
    const i = this.scheduleUpdate();
    return i != null && await i, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [r, a] of this._$Ep) this[r] = a;
        this._$Ep = void 0;
      }
      const l = this.constructor.elementProperties;
      if (l.size > 0) for (const [r, a] of l) {
        const { wrapped: s } = a, f = this[r];
        s !== !0 || this._$AL.has(r) || f === void 0 || this.C(r, void 0, a, f);
      }
    }
    let i = !1;
    const o = this._$AL;
    try {
      i = this.shouldUpdate(o), i ? (this.willUpdate(o), this._$EO?.forEach((l) => l.hostUpdate?.()), this.update(o)) : this._$EM();
    } catch (l) {
      throw i = !1, this._$EM(), l;
    }
    i && this._$AE(o);
  }
  willUpdate(i) {
  }
  _$AE(i) {
    this._$EO?.forEach((o) => o.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(i)), this.updated(i);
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
  shouldUpdate(i) {
    return !0;
  }
  update(i) {
    this._$Eq &&= this._$Eq.forEach((o) => this._$ET(o, this[o])), this._$EM();
  }
  updated(i) {
  }
  firstUpdated(i) {
  }
};
he.elementStyles = [], he.shadowRootOptions = { mode: "open" }, he[Ce("elementProperties")] = /* @__PURE__ */ new Map(), he[Ce("finalized")] = /* @__PURE__ */ new Map(), et?.({ ReactiveElement: he }), (Ze.reactiveElementVersions ??= []).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Rn = globalThis, Bn = (t) => t, Qe = Rn.trustedTypes, Kn = Qe ? Qe.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, xi = "$lit$", re = `lit$${Math.random().toFixed(9).slice(2)}$`, $i = "?" + re, nt = `<${$i}>`, ae = document, ke = () => ae.createComment(""), Oe = (t) => t === null || typeof t != "object" && typeof t != "function", Pn = Array.isArray, it = (t) => Pn(t) || typeof t?.[Symbol.iterator] == "function", an = `[ 	
\f\r]`, Ee = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Wn = /-->/g, zn = />/g, se = RegExp(`>|${an}(?:([^\\s"'>=/]+)(${an}*=${an}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Gn = /'/g, Vn = /"/g, Si = /^(?:script|style|textarea|title)$/i, tt = (t) => (i, ...o) => ({ _$litType$: t, strings: i, values: o }), F = tt(1), de = Symbol.for("lit-noChange"), M = Symbol.for("lit-nothing"), Qn = /* @__PURE__ */ new WeakMap(), ce = ae.createTreeWalker(ae, 129);
function Ei(t, i) {
  if (!Pn(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Kn !== void 0 ? Kn.createHTML(i) : i;
}
const rt = (t, i) => {
  const o = t.length - 1, l = [];
  let r, a = i === 2 ? "<svg>" : i === 3 ? "<math>" : "", s = Ee;
  for (let f = 0; f < o; f++) {
    const _ = t[f];
    let u, h, b = -1, C = 0;
    for (; C < _.length && (s.lastIndex = C, h = s.exec(_), h !== null); ) C = s.lastIndex, s === Ee ? h[1] === "!--" ? s = Wn : h[1] !== void 0 ? s = zn : h[2] !== void 0 ? (Si.test(h[2]) && (r = RegExp("</" + h[2], "g")), s = se) : h[3] !== void 0 && (s = se) : s === se ? h[0] === ">" ? (s = r ?? Ee, b = -1) : h[1] === void 0 ? b = -2 : (b = s.lastIndex - h[2].length, u = h[1], s = h[3] === void 0 ? se : h[3] === '"' ? Vn : Gn) : s === Vn || s === Gn ? s = se : s === Wn || s === zn ? s = Ee : (s = se, r = void 0);
    const L = s === se && t[f + 1].startsWith("/>") ? " " : "";
    a += s === Ee ? _ + nt : b >= 0 ? (l.push(u), _.slice(0, b) + xi + _.slice(b) + re + L) : _ + re + (b === -2 ? f : L);
  }
  return [Ei(t, a + (t[o] || "<?>") + (i === 2 ? "</svg>" : i === 3 ? "</math>" : "")), l];
};
class Ie {
  constructor({ strings: i, _$litType$: o }, l) {
    let r;
    this.parts = [];
    let a = 0, s = 0;
    const f = i.length - 1, _ = this.parts, [u, h] = rt(i, o);
    if (this.el = Ie.createElement(u, l), ce.currentNode = this.el.content, o === 2 || o === 3) {
      const b = this.el.content.firstChild;
      b.replaceWith(...b.childNodes);
    }
    for (; (r = ce.nextNode()) !== null && _.length < f; ) {
      if (r.nodeType === 1) {
        if (r.hasAttributes()) for (const b of r.getAttributeNames()) if (b.endsWith(xi)) {
          const C = h[s++], L = r.getAttribute(b).split(re), B = /([.?@])?(.*)/.exec(C);
          _.push({ type: 1, index: a, name: B[2], strings: L, ctor: B[1] === "." ? lt : B[1] === "?" ? st : B[1] === "@" ? ct : Je }), r.removeAttribute(b);
        } else b.startsWith(re) && (_.push({ type: 6, index: a }), r.removeAttribute(b));
        if (Si.test(r.tagName)) {
          const b = r.textContent.split(re), C = b.length - 1;
          if (C > 0) {
            r.textContent = Qe ? Qe.emptyScript : "";
            for (let L = 0; L < C; L++) r.append(b[L], ke()), ce.nextNode(), _.push({ type: 2, index: ++a });
            r.append(b[C], ke());
          }
        }
      } else if (r.nodeType === 8) if (r.data === $i) _.push({ type: 2, index: a });
      else {
        let b = -1;
        for (; (b = r.data.indexOf(re, b + 1)) !== -1; ) _.push({ type: 7, index: a }), b += re.length - 1;
      }
      a++;
    }
  }
  static createElement(i, o) {
    const l = ae.createElement("template");
    return l.innerHTML = i, l;
  }
}
function me(t, i, o = t, l) {
  if (i === de) return i;
  let r = l !== void 0 ? o._$Co?.[l] : o._$Cl;
  const a = Oe(i) ? void 0 : i._$litDirective$;
  return r?.constructor !== a && (r?._$AO?.(!1), a === void 0 ? r = void 0 : (r = new a(t), r._$AT(t, o, l)), l !== void 0 ? (o._$Co ??= [])[l] = r : o._$Cl = r), r !== void 0 && (i = me(t, r._$AS(t, i.values), r, l)), i;
}
class ot {
  constructor(i, o) {
    this._$AV = [], this._$AN = void 0, this._$AD = i, this._$AM = o;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(i) {
    const { el: { content: o }, parts: l } = this._$AD, r = (i?.creationScope ?? ae).importNode(o, !0);
    ce.currentNode = r;
    let a = ce.nextNode(), s = 0, f = 0, _ = l[0];
    for (; _ !== void 0; ) {
      if (s === _.index) {
        let u;
        _.type === 2 ? u = new Le(a, a.nextSibling, this, i) : _.type === 1 ? u = new _.ctor(a, _.name, _.strings, this, i) : _.type === 6 && (u = new at(a, this, i)), this._$AV.push(u), _ = l[++f];
      }
      s !== _?.index && (a = ce.nextNode(), s++);
    }
    return ce.currentNode = ae, r;
  }
  p(i) {
    let o = 0;
    for (const l of this._$AV) l !== void 0 && (l.strings !== void 0 ? (l._$AI(i, l, o), o += l.strings.length - 2) : l._$AI(i[o])), o++;
  }
}
class Le {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(i, o, l, r) {
    this.type = 2, this._$AH = M, this._$AN = void 0, this._$AA = i, this._$AB = o, this._$AM = l, this.options = r, this._$Cv = r?.isConnected ?? !0;
  }
  get parentNode() {
    let i = this._$AA.parentNode;
    const o = this._$AM;
    return o !== void 0 && i?.nodeType === 11 && (i = o.parentNode), i;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(i, o = this) {
    i = me(this, i, o), Oe(i) ? i === M || i == null || i === "" ? (this._$AH !== M && this._$AR(), this._$AH = M) : i !== this._$AH && i !== de && this._(i) : i._$litType$ !== void 0 ? this.$(i) : i.nodeType !== void 0 ? this.T(i) : it(i) ? this.k(i) : this._(i);
  }
  O(i) {
    return this._$AA.parentNode.insertBefore(i, this._$AB);
  }
  T(i) {
    this._$AH !== i && (this._$AR(), this._$AH = this.O(i));
  }
  _(i) {
    this._$AH !== M && Oe(this._$AH) ? this._$AA.nextSibling.data = i : this.T(ae.createTextNode(i)), this._$AH = i;
  }
  $(i) {
    const { values: o, _$litType$: l } = i, r = typeof l == "number" ? this._$AC(i) : (l.el === void 0 && (l.el = Ie.createElement(Ei(l.h, l.h[0]), this.options)), l);
    if (this._$AH?._$AD === r) this._$AH.p(o);
    else {
      const a = new ot(r, this), s = a.u(this.options);
      a.p(o), this.T(s), this._$AH = a;
    }
  }
  _$AC(i) {
    let o = Qn.get(i.strings);
    return o === void 0 && Qn.set(i.strings, o = new Ie(i)), o;
  }
  k(i) {
    Pn(this._$AH) || (this._$AH = [], this._$AR());
    const o = this._$AH;
    let l, r = 0;
    for (const a of i) r === o.length ? o.push(l = new Le(this.O(ke()), this.O(ke()), this, this.options)) : l = o[r], l._$AI(a), r++;
    r < o.length && (this._$AR(l && l._$AB.nextSibling, r), o.length = r);
  }
  _$AR(i = this._$AA.nextSibling, o) {
    for (this._$AP?.(!1, !0, o); i !== this._$AB; ) {
      const l = Bn(i).nextSibling;
      Bn(i).remove(), i = l;
    }
  }
  setConnected(i) {
    this._$AM === void 0 && (this._$Cv = i, this._$AP?.(i));
  }
}
class Je {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(i, o, l, r, a) {
    this.type = 1, this._$AH = M, this._$AN = void 0, this.element = i, this.name = o, this._$AM = r, this.options = a, l.length > 2 || l[0] !== "" || l[1] !== "" ? (this._$AH = Array(l.length - 1).fill(new String()), this.strings = l) : this._$AH = M;
  }
  _$AI(i, o = this, l, r) {
    const a = this.strings;
    let s = !1;
    if (a === void 0) i = me(this, i, o, 0), s = !Oe(i) || i !== this._$AH && i !== de, s && (this._$AH = i);
    else {
      const f = i;
      let _, u;
      for (i = a[0], _ = 0; _ < a.length - 1; _++) u = me(this, f[l + _], o, _), u === de && (u = this._$AH[_]), s ||= !Oe(u) || u !== this._$AH[_], u === M ? i = M : i !== M && (i += (u ?? "") + a[_ + 1]), this._$AH[_] = u;
    }
    s && !r && this.j(i);
  }
  j(i) {
    i === M ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, i ?? "");
  }
}
class lt extends Je {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(i) {
    this.element[this.name] = i === M ? void 0 : i;
  }
}
class st extends Je {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(i) {
    this.element.toggleAttribute(this.name, !!i && i !== M);
  }
}
class ct extends Je {
  constructor(i, o, l, r, a) {
    super(i, o, l, r, a), this.type = 5;
  }
  _$AI(i, o = this) {
    if ((i = me(this, i, o, 0) ?? M) === de) return;
    const l = this._$AH, r = i === M && l !== M || i.capture !== l.capture || i.once !== l.once || i.passive !== l.passive, a = i !== M && (l === M || r);
    r && this.element.removeEventListener(this.name, this, l), a && this.element.addEventListener(this.name, this, i), this._$AH = i;
  }
  handleEvent(i) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, i) : this._$AH.handleEvent(i);
  }
}
class at {
  constructor(i, o, l) {
    this.element = i, this.type = 6, this._$AN = void 0, this._$AM = o, this.options = l;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(i) {
    me(this, i);
  }
}
const ut = Rn.litHtmlPolyfillSupport;
ut?.(Ie, Le), (Rn.litHtmlVersions ??= []).push("3.3.3");
const pt = (t, i, o) => {
  const l = o?.renderBefore ?? i;
  let r = l._$litPart$;
  if (r === void 0) {
    const a = o?.renderBefore ?? null;
    l._$litPart$ = r = new Le(i.insertBefore(ke(), a), a, void 0, o ?? {});
  }
  return r._$AI(t), r;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const Fn = globalThis;
class Te extends he {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const i = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= i.firstChild, i;
  }
  update(i) {
    const o = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(i), this._$Do = pt(o, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return de;
  }
}
Te._$litElement$ = !0, Te.finalized = !0, Fn.litElementHydrateSupport?.({ LitElement: Te });
const ft = Fn.litElementPolyfillSupport;
ft?.({ LitElement: Te });
(Fn.litElementVersions ??= []).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ht = (t) => (i, o) => {
  o !== void 0 ? o.addInitializer(() => {
    customElements.define(t, i);
  }) : customElements.define(t, i);
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const dt = { attribute: !0, type: String, converter: Ve, reflect: !1, hasChanged: Nn }, mt = (t = dt, i, o) => {
  const { kind: l, metadata: r } = o;
  let a = globalThis.litPropertyMetadata.get(r);
  if (a === void 0 && globalThis.litPropertyMetadata.set(r, a = /* @__PURE__ */ new Map()), l === "setter" && ((t = Object.create(t)).wrapped = !0), a.set(o.name, t), l === "accessor") {
    const { name: s } = o;
    return { set(f) {
      const _ = i.get.call(this);
      i.set.call(this, f), this.requestUpdate(s, _, t, !0, f);
    }, init(f) {
      return f !== void 0 && this.C(s, void 0, t, f), f;
    } };
  }
  if (l === "setter") {
    const { name: s } = o;
    return function(f) {
      const _ = this[s];
      i.call(this, f), this.requestUpdate(s, _, t, !0, f);
    };
  }
  throw Error("Unsupported decorator location: " + l);
};
function Un(t) {
  return (i, o) => typeof o == "object" ? mt(t, i, o) : ((l, r, a) => {
    const s = r.hasOwnProperty(a);
    return r.constructor.createProperty(a, l), s ? Object.getOwnPropertyDescriptor(r, a) : void 0;
  })(t, i, o);
}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
function V(t) {
  return Un({ ...t, state: !0, attribute: !1 });
}
function gt(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var H = {}, ze = {}, te = {}, Zn;
function Me() {
  if (Zn) return te;
  Zn = 1;
  function t(s) {
    return typeof s > "u" || s === null;
  }
  function i(s) {
    return typeof s == "object" && s !== null;
  }
  function o(s) {
    return Array.isArray(s) ? s : t(s) ? [] : [s];
  }
  function l(s, f) {
    if (f) {
      const _ = Object.keys(f);
      for (let u = 0, h = _.length; u < h; u += 1) {
        const b = _[u];
        s[b] = f[b];
      }
    }
    return s;
  }
  function r(s, f) {
    let _ = "";
    for (let u = 0; u < f; u += 1)
      _ += s;
    return _;
  }
  function a(s) {
    return s === 0 && Number.NEGATIVE_INFINITY === 1 / s;
  }
  return te.isNothing = t, te.isObject = i, te.toArray = o, te.repeat = r, te.isNegativeZero = a, te.extend = l, te;
}
var un, Jn;
function Ne() {
  if (Jn) return un;
  Jn = 1;
  function t(o, l) {
    let r = "";
    const a = o.reason || "(unknown reason)";
    return o.mark ? (o.mark.name && (r += 'in "' + o.mark.name + '" '), r += "(" + (o.mark.line + 1) + ":" + (o.mark.column + 1) + ")", !l && o.mark.snippet && (r += `

` + o.mark.snippet), a + " " + r) : a;
  }
  function i(o, l) {
    Error.call(this), this.name = "YAMLException", this.reason = o, this.mark = l, this.message = t(this, !1), Error.captureStackTrace ? Error.captureStackTrace(this, this.constructor) : this.stack = new Error().stack || "";
  }
  return i.prototype = Object.create(Error.prototype), i.prototype.constructor = i, i.prototype.toString = function(l) {
    return this.name + ": " + t(this, l);
  }, un = i, un;
}
var pn, Xn;
function _t() {
  if (Xn) return pn;
  Xn = 1;
  const t = Me();
  function i(r, a, s, f, _) {
    let u = "", h = "";
    const b = Math.floor(_ / 2) - 1;
    return f - a > b && (u = " ... ", a = f - b + u.length), s - f > b && (h = " ...", s = f + b - h.length), {
      str: u + r.slice(a, s).replace(/\t/g, "→") + h,
      pos: f - a + u.length
      // relative position
    };
  }
  function o(r, a) {
    return t.repeat(" ", a - r.length) + r;
  }
  function l(r, a) {
    if (a = Object.create(a || null), !r.buffer) return null;
    a.maxLength || (a.maxLength = 79), typeof a.indent != "number" && (a.indent = 1), typeof a.linesBefore != "number" && (a.linesBefore = 3), typeof a.linesAfter != "number" && (a.linesAfter = 2);
    const s = /\r?\n|\r|\0/g, f = [0], _ = [];
    let u, h = -1;
    for (; u = s.exec(r.buffer); )
      _.push(u.index), f.push(u.index + u[0].length), r.position <= u.index && h < 0 && (h = f.length - 2);
    h < 0 && (h = f.length - 1);
    let b = "";
    const C = Math.min(r.line + a.linesAfter, _.length).toString().length, L = a.maxLength - (a.indent + C + 3);
    for (let N = 1; N <= a.linesBefore && !(h - N < 0); N++) {
      const z = i(
        r.buffer,
        f[h - N],
        _[h - N],
        r.position - (f[h] - f[h - N]),
        L
      );
      b = t.repeat(" ", a.indent) + o((r.line - N + 1).toString(), C) + " | " + z.str + `
` + b;
    }
    const B = i(r.buffer, f[h], _[h], r.position, L);
    b += t.repeat(" ", a.indent) + o((r.line + 1).toString(), C) + " | " + B.str + `
`, b += t.repeat("-", a.indent + C + 3 + B.pos) + `^
`;
    for (let N = 1; N <= a.linesAfter && !(h + N >= _.length); N++) {
      const z = i(
        r.buffer,
        f[h + N],
        _[h + N],
        r.position - (f[h] - f[h + N]),
        L
      );
      b += t.repeat(" ", a.indent) + o((r.line + N + 1).toString(), C) + " | " + z.str + `
`;
    }
    return b.replace(/\n$/, "");
  }
  return pn = l, pn;
}
var fn, ei;
function q() {
  if (ei) return fn;
  ei = 1;
  const t = Ne(), i = [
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
  function l(a) {
    const s = {};
    return a !== null && Object.keys(a).forEach(function(f) {
      a[f].forEach(function(_) {
        s[String(_)] = f;
      });
    }), s;
  }
  function r(a, s) {
    if (s = s || {}, Object.keys(s).forEach(function(f) {
      if (i.indexOf(f) === -1)
        throw new t('Unknown option "' + f + '" is met in definition of "' + a + '" YAML type.');
    }), this.options = s, this.tag = a, this.kind = s.kind || null, this.resolve = s.resolve || function() {
      return !0;
    }, this.construct = s.construct || function(f) {
      return f;
    }, this.instanceOf = s.instanceOf || null, this.predicate = s.predicate || null, this.represent = s.represent || null, this.representName = s.representName || null, this.defaultStyle = s.defaultStyle || null, this.multi = s.multi || !1, this.styleAliases = l(s.styleAliases || null), o.indexOf(this.kind) === -1)
      throw new t('Unknown kind "' + this.kind + '" is specified for "' + a + '" YAML type.');
  }
  return fn = r, fn;
}
var hn, ni;
function Ci() {
  if (ni) return hn;
  ni = 1;
  const t = Ne(), i = q();
  function o(a, s) {
    const f = [];
    return a[s].forEach(function(_) {
      let u = f.length;
      f.forEach(function(h, b) {
        h.tag === _.tag && h.kind === _.kind && h.multi === _.multi && (u = b);
      }), f[u] = _;
    }), f;
  }
  function l() {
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
    function s(f) {
      f.multi ? (a.multi[f.kind].push(f), a.multi.fallback.push(f)) : a[f.kind][f.tag] = a.fallback[f.tag] = f;
    }
    for (let f = 0, _ = arguments.length; f < _; f += 1)
      arguments[f].forEach(s);
    return a;
  }
  function r(a) {
    return this.extend(a);
  }
  return r.prototype.extend = function(s) {
    let f = [], _ = [];
    if (s instanceof i)
      _.push(s);
    else if (Array.isArray(s))
      _ = _.concat(s);
    else if (s && (Array.isArray(s.implicit) || Array.isArray(s.explicit)))
      s.implicit && (f = f.concat(s.implicit)), s.explicit && (_ = _.concat(s.explicit));
    else
      throw new t("Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })");
    f.forEach(function(h) {
      if (!(h instanceof i))
        throw new t("Specified list of YAML types (or a single Type object) contains a non-Type object.");
      if (h.loadKind && h.loadKind !== "scalar")
        throw new t("There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.");
      if (h.multi)
        throw new t("There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.");
    }), _.forEach(function(h) {
      if (!(h instanceof i))
        throw new t("Specified list of YAML types (or a single Type object) contains a non-Type object.");
    });
    const u = Object.create(r.prototype);
    return u.implicit = (this.implicit || []).concat(f), u.explicit = (this.explicit || []).concat(_), u.compiledImplicit = o(u, "implicit"), u.compiledExplicit = o(u, "explicit"), u.compiledTypeMap = l(u.compiledImplicit, u.compiledExplicit), u;
  }, hn = r, hn;
}
var dn, ii;
function Ti() {
  if (ii) return dn;
  ii = 1;
  const t = q();
  return dn = new t("tag:yaml.org,2002:str", {
    kind: "scalar",
    construct: function(i) {
      return i !== null ? i : "";
    }
  }), dn;
}
var mn, ti;
function ki() {
  if (ti) return mn;
  ti = 1;
  const t = q();
  return mn = new t("tag:yaml.org,2002:seq", {
    kind: "sequence",
    construct: function(i) {
      return i !== null ? i : [];
    }
  }), mn;
}
var gn, ri;
function Oi() {
  if (ri) return gn;
  ri = 1;
  const t = q();
  return gn = new t("tag:yaml.org,2002:map", {
    kind: "mapping",
    construct: function(i) {
      return i !== null ? i : {};
    }
  }), gn;
}
var _n, oi;
function Ii() {
  if (oi) return _n;
  oi = 1;
  const t = Ci();
  return _n = new t({
    explicit: [
      Ti(),
      ki(),
      Oi()
    ]
  }), _n;
}
var yn, li;
function Li() {
  if (li) return yn;
  li = 1;
  const t = q();
  function i(r) {
    if (r === null) return !0;
    const a = r.length;
    return a === 1 && r === "~" || a === 4 && (r === "null" || r === "Null" || r === "NULL");
  }
  function o() {
    return null;
  }
  function l(r) {
    return r === null;
  }
  return yn = new t("tag:yaml.org,2002:null", {
    kind: "scalar",
    resolve: i,
    construct: o,
    predicate: l,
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
  }), yn;
}
var An, si;
function Mi() {
  if (si) return An;
  si = 1;
  const t = q();
  function i(r) {
    if (r === null) return !1;
    const a = r.length;
    return a === 4 && (r === "true" || r === "True" || r === "TRUE") || a === 5 && (r === "false" || r === "False" || r === "FALSE");
  }
  function o(r) {
    return r === "true" || r === "True" || r === "TRUE";
  }
  function l(r) {
    return Object.prototype.toString.call(r) === "[object Boolean]";
  }
  return An = new t("tag:yaml.org,2002:bool", {
    kind: "scalar",
    resolve: i,
    construct: o,
    predicate: l,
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
  }), An;
}
var bn, ci;
function Ni() {
  if (ci) return bn;
  ci = 1;
  const t = Me(), i = q();
  function o(u) {
    return u >= 48 && u <= 57 || u >= 65 && u <= 70 || u >= 97 && u <= 102;
  }
  function l(u) {
    return u >= 48 && u <= 55;
  }
  function r(u) {
    return u >= 48 && u <= 57;
  }
  function a(u) {
    if (u === null) return !1;
    const h = u.length;
    let b = 0, C = !1;
    if (!h) return !1;
    let L = u[b];
    if ((L === "-" || L === "+") && (L = u[++b]), L === "0") {
      if (b + 1 === h) return !0;
      if (L = u[++b], L === "b") {
        for (b++; b < h; b++) {
          if (L = u[b], L !== "0" && L !== "1") return !1;
          C = !0;
        }
        return C && isFinite(s(u));
      }
      if (L === "x") {
        for (b++; b < h; b++) {
          if (!o(u.charCodeAt(b))) return !1;
          C = !0;
        }
        return C && isFinite(s(u));
      }
      if (L === "o") {
        for (b++; b < h; b++) {
          if (!l(u.charCodeAt(b))) return !1;
          C = !0;
        }
        return C && isFinite(s(u));
      }
    }
    for (; b < h; b++) {
      if (!r(u.charCodeAt(b)))
        return !1;
      C = !0;
    }
    return C ? isFinite(s(u)) : !1;
  }
  function s(u) {
    let h = u, b = 1, C = h[0];
    if ((C === "-" || C === "+") && (C === "-" && (b = -1), h = h.slice(1), C = h[0]), h === "0") return 0;
    if (C === "0") {
      if (h[1] === "b") return b * parseInt(h.slice(2), 2);
      if (h[1] === "x") return b * parseInt(h.slice(2), 16);
      if (h[1] === "o") return b * parseInt(h.slice(2), 8);
    }
    return b * parseInt(h, 10);
  }
  function f(u) {
    return s(u);
  }
  function _(u) {
    return Object.prototype.toString.call(u) === "[object Number]" && u % 1 === 0 && !t.isNegativeZero(u);
  }
  return bn = new i("tag:yaml.org,2002:int", {
    kind: "scalar",
    resolve: a,
    construct: f,
    predicate: _,
    represent: {
      binary: function(u) {
        return u >= 0 ? "0b" + u.toString(2) : "-0b" + u.toString(2).slice(1);
      },
      octal: function(u) {
        return u >= 0 ? "0o" + u.toString(8) : "-0o" + u.toString(8).slice(1);
      },
      decimal: function(u) {
        return u.toString(10);
      },
      hexadecimal: function(u) {
        return u >= 0 ? "0x" + u.toString(16).toUpperCase() : "-0x" + u.toString(16).toUpperCase().slice(1);
      }
    },
    defaultStyle: "decimal",
    styleAliases: {
      binary: [2, "bin"],
      octal: [8, "oct"],
      decimal: [10, "dec"],
      hexadecimal: [16, "hex"]
    }
  }), bn;
}
var vn, ai;
function Ri() {
  if (ai) return vn;
  ai = 1;
  const t = Me(), i = q(), o = new RegExp(
    // 2.5e4, 2.5 and integers
    "^(?:[-+]?(?:[0-9]+)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  ), l = new RegExp(
    "^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"
  );
  function r(u) {
    return u === null || !o.test(u) ? !1 : isFinite(parseFloat(u, 10)) ? !0 : l.test(u);
  }
  function a(u) {
    let h = u.toLowerCase();
    const b = h[0] === "-" ? -1 : 1;
    return "+-".indexOf(h[0]) >= 0 && (h = h.slice(1)), h === ".inf" ? b === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : h === ".nan" ? NaN : b * parseFloat(h, 10);
  }
  const s = /^[-+]?[0-9]+e/;
  function f(u, h) {
    if (isNaN(u))
      switch (h) {
        case "lowercase":
          return ".nan";
        case "uppercase":
          return ".NAN";
        case "camelcase":
          return ".NaN";
      }
    else if (Number.POSITIVE_INFINITY === u)
      switch (h) {
        case "lowercase":
          return ".inf";
        case "uppercase":
          return ".INF";
        case "camelcase":
          return ".Inf";
      }
    else if (Number.NEGATIVE_INFINITY === u)
      switch (h) {
        case "lowercase":
          return "-.inf";
        case "uppercase":
          return "-.INF";
        case "camelcase":
          return "-.Inf";
      }
    else if (t.isNegativeZero(u))
      return "-0.0";
    const b = u.toString(10);
    return s.test(b) ? b.replace("e", ".e") : b;
  }
  function _(u) {
    return Object.prototype.toString.call(u) === "[object Number]" && (u % 1 !== 0 || t.isNegativeZero(u));
  }
  return vn = new i("tag:yaml.org,2002:float", {
    kind: "scalar",
    resolve: r,
    construct: a,
    predicate: _,
    represent: f,
    defaultStyle: "lowercase"
  }), vn;
}
var wn, ui;
function Pi() {
  return ui || (ui = 1, wn = Ii().extend({
    implicit: [
      Li(),
      Mi(),
      Ni(),
      Ri()
    ]
  })), wn;
}
var xn, pi;
function Fi() {
  return pi || (pi = 1, xn = Pi()), xn;
}
var $n, fi;
function Ui() {
  if (fi) return $n;
  fi = 1;
  const t = q(), i = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"
  ), o = new RegExp(
    "^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$"
  );
  function l(s) {
    return s === null ? !1 : i.exec(s) !== null || o.exec(s) !== null;
  }
  function r(s) {
    let f = 0, _ = null, u = i.exec(s);
    if (u === null && (u = o.exec(s)), u === null) throw new Error("Date resolve error");
    const h = +u[1], b = +u[2] - 1, C = +u[3];
    if (!u[4])
      return new Date(Date.UTC(h, b, C));
    const L = +u[4], B = +u[5], N = +u[6];
    if (u[7]) {
      for (f = u[7].slice(0, 3); f.length < 3; )
        f += "0";
      f = +f;
    }
    if (u[9]) {
      const oe = +u[10], Y = +(u[11] || 0);
      _ = (oe * 60 + Y) * 6e4, u[9] === "-" && (_ = -_);
    }
    const z = new Date(Date.UTC(h, b, C, L, B, N, f));
    return _ && z.setTime(z.getTime() - _), z;
  }
  function a(s) {
    return s.toISOString();
  }
  return $n = new t("tag:yaml.org,2002:timestamp", {
    kind: "scalar",
    resolve: l,
    construct: r,
    instanceOf: Date,
    represent: a
  }), $n;
}
var Sn, hi;
function Hi() {
  if (hi) return Sn;
  hi = 1;
  const t = q();
  function i(o) {
    return o === "<<" || o === null;
  }
  return Sn = new t("tag:yaml.org,2002:merge", {
    kind: "scalar",
    resolve: i
  }), Sn;
}
var En, di;
function Di() {
  if (di) return En;
  di = 1;
  const t = q(), i = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
  function o(s) {
    if (s === null) return !1;
    let f = 0;
    const _ = s.length, u = i;
    for (let h = 0; h < _; h++) {
      const b = u.indexOf(s.charAt(h));
      if (!(b > 64)) {
        if (b < 0) return !1;
        f += 6;
      }
    }
    return f % 8 === 0;
  }
  function l(s) {
    const f = s.replace(/[\r\n=]/g, ""), _ = f.length, u = i;
    let h = 0;
    const b = [];
    for (let L = 0; L < _; L++)
      L % 4 === 0 && L && (b.push(h >> 16 & 255), b.push(h >> 8 & 255), b.push(h & 255)), h = h << 6 | u.indexOf(f.charAt(L));
    const C = _ % 4 * 6;
    return C === 0 ? (b.push(h >> 16 & 255), b.push(h >> 8 & 255), b.push(h & 255)) : C === 18 ? (b.push(h >> 10 & 255), b.push(h >> 2 & 255)) : C === 12 && b.push(h >> 4 & 255), new Uint8Array(b);
  }
  function r(s) {
    let f = "", _ = 0;
    const u = s.length, h = i;
    for (let C = 0; C < u; C++)
      C % 3 === 0 && C && (f += h[_ >> 18 & 63], f += h[_ >> 12 & 63], f += h[_ >> 6 & 63], f += h[_ & 63]), _ = (_ << 8) + s[C];
    const b = u % 3;
    return b === 0 ? (f += h[_ >> 18 & 63], f += h[_ >> 12 & 63], f += h[_ >> 6 & 63], f += h[_ & 63]) : b === 2 ? (f += h[_ >> 10 & 63], f += h[_ >> 4 & 63], f += h[_ << 2 & 63], f += h[64]) : b === 1 && (f += h[_ >> 2 & 63], f += h[_ << 4 & 63], f += h[64], f += h[64]), f;
  }
  function a(s) {
    return Object.prototype.toString.call(s) === "[object Uint8Array]";
  }
  return En = new t("tag:yaml.org,2002:binary", {
    kind: "scalar",
    resolve: o,
    construct: l,
    predicate: a,
    represent: r
  }), En;
}
var Cn, mi;
function qi() {
  if (mi) return Cn;
  mi = 1;
  const t = q(), i = Object.prototype.hasOwnProperty, o = Object.prototype.toString;
  function l(a) {
    if (a === null) return !0;
    const s = {}, f = a;
    for (let _ = 0, u = f.length; _ < u; _ += 1) {
      const h = f[_];
      let b = !1;
      if (o.call(h) !== "[object Object]") return !1;
      let C;
      for (C in h)
        if (i.call(h, C))
          if (!b) b = !0;
          else return !1;
      if (!b || i.call(s, C)) return !1;
      Object.defineProperty(s, C, { value: !0 });
    }
    return !0;
  }
  function r(a) {
    return a !== null ? a : [];
  }
  return Cn = new t("tag:yaml.org,2002:omap", {
    kind: "sequence",
    resolve: l,
    construct: r
  }), Cn;
}
var Tn, gi;
function Yi() {
  if (gi) return Tn;
  gi = 1;
  const t = q(), i = Object.prototype.toString;
  function o(r) {
    if (r === null) return !0;
    const a = r, s = new Array(a.length);
    for (let f = 0, _ = a.length; f < _; f += 1) {
      const u = a[f];
      if (i.call(u) !== "[object Object]") return !1;
      const h = Object.keys(u);
      if (h.length !== 1) return !1;
      s[f] = [h[0], u[h[0]]];
    }
    return !0;
  }
  function l(r) {
    if (r === null) return [];
    const a = r, s = new Array(a.length);
    for (let f = 0, _ = a.length; f < _; f += 1) {
      const u = a[f], h = Object.keys(u);
      s[f] = [h[0], u[h[0]]];
    }
    return s;
  }
  return Tn = new t("tag:yaml.org,2002:pairs", {
    kind: "sequence",
    resolve: o,
    construct: l
  }), Tn;
}
var kn, _i;
function ji() {
  if (_i) return kn;
  _i = 1;
  const t = q(), i = Object.prototype.hasOwnProperty;
  function o(r) {
    if (r === null) return !0;
    const a = r;
    for (const s in a)
      if (i.call(a, s) && a[s] !== null)
        return !1;
    return !0;
  }
  function l(r) {
    return r !== null ? r : {};
  }
  return kn = new t("tag:yaml.org,2002:set", {
    kind: "mapping",
    resolve: o,
    construct: l
  }), kn;
}
var On, yi;
function Hn() {
  return yi || (yi = 1, On = Fi().extend({
    implicit: [
      Ui(),
      Hi()
    ],
    explicit: [
      Di(),
      qi(),
      Yi(),
      ji()
    ]
  })), On;
}
var Ai;
function yt() {
  if (Ai) return ze;
  Ai = 1;
  const t = Me(), i = Ne(), o = _t(), l = Hn(), r = Object.prototype.hasOwnProperty, a = 1, s = 2, f = 3, _ = 4, u = 1, h = 2, b = 3, C = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, L = /[\x85\u2028\u2029]/, B = /[,\[\]{}]/, N = /^(?:!|!!|![0-9A-Za-z-]+!)$/, z = /^(?:!|[^,\[\]{}])(?:%[0-9a-f]{2}|[0-9a-z\-#;/?:@&=+$,_.!~*'()\[\]])*$/i;
  function oe(e) {
    return Object.prototype.toString.call(e);
  }
  function Y(e) {
    return e === 10 || e === 13;
  }
  function j(e) {
    return e === 9 || e === 32;
  }
  function U(e) {
    return e === 9 || e === 32 || e === 10 || e === 13;
  }
  function J(e) {
    return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
  }
  function Xe(e) {
    if (e >= 48 && e <= 57)
      return e - 48;
    const c = e | 32;
    return c >= 97 && c <= 102 ? c - 97 + 10 : -1;
  }
  function en(e) {
    return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
  }
  function Re(e) {
    return e >= 48 && e <= 57 ? e - 48 : -1;
  }
  function ge(e) {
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
  function nn(e) {
    return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode(
      (e - 65536 >> 10) + 55296,
      (e - 65536 & 1023) + 56320
    );
  }
  function _e(e, c, y) {
    c === "__proto__" ? Object.defineProperty(e, c, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: y
    }) : e[c] = y;
  }
  const Pe = new Array(256), ye = new Array(256);
  for (let e = 0; e < 256; e++)
    Pe[e] = ge(e) ? 1 : 0, ye[e] = ge(e);
  function P(e, c) {
    this.input = e, this.filename = c.filename || null, this.schema = c.schema || l, this.onWarning = c.onWarning || null, this.legacy = c.legacy || !1, this.json = c.json || !1, this.listener = c.listener || null, this.maxDepth = typeof c.maxDepth == "number" ? c.maxDepth : 100, this.maxTotalMergeKeys = typeof c.maxTotalMergeKeys == "number" ? c.maxTotalMergeKeys : 1e4, this.implicitTypes = this.schema.compiledImplicit, this.typeMap = this.schema.compiledTypeMap, this.length = e.length, this.position = 0, this.line = 0, this.lineStart = 0, this.lineIndent = 0, this.depth = 0, this.totalMergeKeys = 0, this.firstTabInLine = -1, this.documents = [], this.anchorMapTransactions = [];
  }
  function Fe(e, c) {
    const y = {
      name: e.filename,
      buffer: e.input.slice(0, -1),
      // omit trailing \0
      position: e.position,
      line: e.line,
      column: e.position - e.lineStart
    };
    return y.snippet = o(y), new i(c, y);
  }
  function E(e, c) {
    throw Fe(e, c);
  }
  function ue(e, c) {
    e.onWarning && e.onWarning.call(null, Fe(e, c));
  }
  function Q(e, c, y) {
    const A = e.anchorMapTransactions;
    if (A.length !== 0) {
      const m = A[A.length - 1];
      r.call(m, c) || (m[c] = {
        existed: r.call(e.anchorMap, c),
        value: e.anchorMap[c]
      });
    }
    e.anchorMap[c] = y;
  }
  function tn(e) {
    e.anchorMapTransactions.push(/* @__PURE__ */ Object.create(null));
  }
  function le(e) {
    const c = e.anchorMapTransactions.pop(), y = e.anchorMapTransactions;
    if (y.length === 0) return;
    const A = y[y.length - 1], m = Object.keys(c);
    for (let n = 0, p = m.length; n < p; n += 1) {
      const d = m[n];
      r.call(A, d) || (A[d] = c[d]);
    }
  }
  function rn(e) {
    const c = e.anchorMapTransactions.pop(), y = Object.keys(c);
    for (let A = y.length - 1; A >= 0; A -= 1) {
      const m = c[y[A]];
      m.existed ? e.anchorMap[y[A]] = m.value : delete e.anchorMap[y[A]];
    }
  }
  function Ae(e) {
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
  function pe(e, c) {
    e.position = c.position, e.line = c.line, e.lineStart = c.lineStart, e.lineIndent = c.lineIndent, e.firstTabInLine = c.firstTabInLine, e.tag = c.tag, e.anchor = c.anchor, e.kind = c.kind, e.result = c.result;
  }
  const Ue = {
    YAML: function(c, y, A) {
      c.version !== null && E(c, "duplication of %YAML directive"), A.length !== 1 && E(c, "YAML directive accepts exactly one argument");
      const m = /^([0-9]+)\.([0-9]+)$/.exec(A[0]);
      m === null && E(c, "ill-formed argument of the YAML directive");
      const n = parseInt(m[1], 10), p = parseInt(m[2], 10);
      n !== 1 && E(c, "unacceptable YAML version of the document"), c.version = A[0], c.checkLineBreaks = p < 2, p !== 1 && p !== 2 && ue(c, "unsupported YAML version of the document");
    },
    TAG: function(c, y, A) {
      let m;
      A.length !== 2 && E(c, "TAG directive accepts exactly two arguments");
      const n = A[0];
      m = A[1], N.test(n) || E(c, "ill-formed tag handle (first argument) of the TAG directive"), r.call(c.tagMap, n) && E(c, 'there is a previously declared suffix for "' + n + '" tag handle'), z.test(m) || E(c, "ill-formed tag prefix (second argument) of the TAG directive");
      try {
        m = decodeURIComponent(m);
      } catch {
        E(c, "tag prefix is malformed: " + m);
      }
      c.tagMap[n] = m;
    }
  };
  function K(e, c, y, A) {
    if (c < y) {
      const m = e.input.slice(c, y);
      if (A)
        for (let n = 0, p = m.length; n < p; n += 1) {
          const d = m.charCodeAt(n);
          d === 9 || d >= 32 && d <= 1114111 || E(e, "expected valid JSON character");
        }
      else C.test(m) && E(e, "the stream contains non-printable characters");
      e.result += m;
    }
  }
  function X(e) {
    e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && E(e, "merge keys exceeded maxTotalMergeKeys (" + e.maxTotalMergeKeys + ")");
  }
  function be(e, c, y, A) {
    t.isObject(y) || E(e, "cannot merge mappings; the provided source object is unacceptable"), X(e);
    const m = Object.keys(y);
    for (let n = 0, p = m.length; n < p; n += 1) {
      const d = m[n];
      X(e), r.call(c, d) || (_e(c, d, y[d]), A[d] = !0);
    }
  }
  function Z(e, c, y, A, m, n, p, d, v) {
    if (Array.isArray(m)) {
      m = Array.prototype.slice.call(m);
      for (let w = 0, x = m.length; w < x; w += 1)
        Array.isArray(m[w]) && E(e, "nested arrays are not supported inside keys"), typeof m == "object" && oe(m[w]) === "[object Object]" && (m[w] = "[object Object]");
    }
    if (typeof m == "object" && oe(m) === "[object Object]" && (m = "[object Object]"), m = String(m), c === null && (c = {}), A === "tag:yaml.org,2002:merge")
      if (Array.isArray(n)) {
        n.length > 100 && E(e, "abnormal merge sequence size");
        for (let w = 0, x = n.length; w < x; w += 1)
          be(e, c, n[w], y);
      } else
        be(e, c, n, y);
    else
      !e.json && !r.call(y, m) && r.call(c, m) && (e.line = p || e.line, e.lineStart = d || e.lineStart, e.position = v || e.position, E(e, "duplicated mapping key")), _e(c, m, n), delete y[m];
    return c;
  }
  function ve(e) {
    const c = e.input.charCodeAt(e.position);
    c === 10 ? e.position++ : c === 13 ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++) : E(e, "a line break is expected"), e.line += 1, e.lineStart = e.position, e.firstTabInLine = -1;
  }
  function R(e, c, y) {
    let A = 0, m = e.input.charCodeAt(e.position);
    for (; m !== 0; ) {
      for (; j(m); )
        m === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), m = e.input.charCodeAt(++e.position);
      if (c && m === 35)
        do
          m = e.input.charCodeAt(++e.position);
        while (m !== 10 && m !== 13 && m !== 0);
      if (Y(m))
        for (ve(e), m = e.input.charCodeAt(e.position), A++, e.lineIndent = 0; m === 32; )
          e.lineIndent++, m = e.input.charCodeAt(++e.position);
      else
        break;
    }
    return y !== -1 && A !== 0 && e.lineIndent < y && ue(e, "deficient indentation"), A;
  }
  function G(e) {
    let c = e.position, y = e.input.charCodeAt(c);
    return !!((y === 45 || y === 46) && y === e.input.charCodeAt(c + 1) && y === e.input.charCodeAt(c + 2) && (c += 3, y = e.input.charCodeAt(c), y === 0 || U(y)));
  }
  function fe(e, c) {
    c === 1 ? e.result += " " : c > 1 && (e.result += t.repeat(`
`, c - 1));
  }
  function He(e, c, y) {
    let A, m, n, p, d, v;
    const w = e.kind, x = e.result;
    let g = e.input.charCodeAt(e.position);
    if (U(g) || J(g) || g === 35 || g === 38 || g === 42 || g === 33 || g === 124 || g === 62 || g === 39 || g === 34 || g === 37 || g === 64 || g === 96)
      return !1;
    if (g === 63 || g === 45) {
      const $ = e.input.charCodeAt(e.position + 1);
      if (U($) || y && J($))
        return !1;
    }
    for (e.kind = "scalar", e.result = "", A = m = e.position, n = !1; g !== 0; ) {
      if (g === 58) {
        const $ = e.input.charCodeAt(e.position + 1);
        if (U($) || y && J($))
          break;
      } else if (g === 35) {
        const $ = e.input.charCodeAt(e.position - 1);
        if (U($))
          break;
      } else {
        if (e.position === e.lineStart && G(e) || y && J(g))
          break;
        if (Y(g))
          if (p = e.line, d = e.lineStart, v = e.lineIndent, R(e, !1, -1), e.lineIndent >= c) {
            n = !0, g = e.input.charCodeAt(e.position);
            continue;
          } else {
            e.position = m, e.line = p, e.lineStart = d, e.lineIndent = v;
            break;
          }
      }
      n && (K(e, A, m, !1), fe(e, e.line - p), A = m = e.position, n = !1), j(g) || (m = e.position + 1), g = e.input.charCodeAt(++e.position);
    }
    return K(e, A, m, !1), e.result ? !0 : (e.kind = w, e.result = x, !1);
  }
  function we(e, c) {
    let y, A, m = e.input.charCodeAt(e.position);
    if (m !== 39)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = A = e.position; (m = e.input.charCodeAt(e.position)) !== 0; )
      if (m === 39)
        if (K(e, y, e.position, !0), m = e.input.charCodeAt(++e.position), m === 39)
          y = e.position, e.position++, A = e.position;
        else
          return !0;
      else Y(m) ? (K(e, y, A, !0), fe(e, R(e, !1, c)), y = A = e.position) : e.position === e.lineStart && G(e) ? E(e, "unexpected end of the document within a single quoted scalar") : (e.position++, j(m) || (A = e.position));
    E(e, "unexpected end of the stream within a single quoted scalar");
  }
  function De(e, c) {
    let y, A, m, n = e.input.charCodeAt(e.position);
    if (n !== 34)
      return !1;
    for (e.kind = "scalar", e.result = "", e.position++, y = A = e.position; (n = e.input.charCodeAt(e.position)) !== 0; ) {
      if (n === 34)
        return K(e, y, e.position, !0), e.position++, !0;
      if (n === 92) {
        if (K(e, y, e.position, !0), n = e.input.charCodeAt(++e.position), Y(n))
          R(e, !1, c);
        else if (n < 256 && Pe[n])
          e.result += ye[n], e.position++;
        else if ((m = en(n)) > 0) {
          let p = m, d = 0;
          for (; p > 0; p--)
            n = e.input.charCodeAt(++e.position), (m = Xe(n)) >= 0 ? d = (d << 4) + m : E(e, "expected hexadecimal character");
          e.result += nn(d), e.position++;
        } else
          E(e, "unknown escape sequence");
        y = A = e.position;
      } else Y(n) ? (K(e, y, A, !0), fe(e, R(e, !1, c)), y = A = e.position) : e.position === e.lineStart && G(e) ? E(e, "unexpected end of the document within a double quoted scalar") : (e.position++, j(n) || (A = e.position));
    }
    E(e, "unexpected end of the stream within a double quoted scalar");
  }
  function qe(e, c) {
    let y = !0, A, m, n;
    const p = e.tag;
    let d;
    const v = e.anchor;
    let w, x, g, $;
    const S = /* @__PURE__ */ Object.create(null);
    let T, k, O, I = e.input.charCodeAt(e.position);
    if (I === 91)
      w = 93, $ = !1, d = [];
    else if (I === 123)
      w = 125, $ = !0, d = {};
    else
      return !1;
    for (e.anchor !== null && Q(e, e.anchor, d), I = e.input.charCodeAt(++e.position); I !== 0; ) {
      if (R(e, !0, c), I = e.input.charCodeAt(e.position), I === w)
        return e.position++, e.tag = p, e.anchor = v, e.kind = $ ? "mapping" : "sequence", e.result = d, !0;
      if (y ? I === 44 && E(e, "expected the node content, but found ','") : E(e, "missed comma between flow collection entries"), k = T = O = null, x = g = !1, I === 63) {
        const ie = e.input.charCodeAt(e.position + 1);
        U(ie) && (x = g = !0, e.position++, R(e, !0, c));
      }
      A = e.line, m = e.lineStart, n = e.position, ne(e, c, a, !1, !0), k = e.tag, T = e.result, R(e, !0, c), I = e.input.charCodeAt(e.position), (g || e.line === A) && I === 58 && (x = !0, I = e.input.charCodeAt(++e.position), R(e, !0, c), ne(e, c, a, !1, !0), O = e.result), $ ? Z(e, d, S, k, T, O, A, m, n) : x ? d.push(Z(e, null, S, k, T, O, A, m, n)) : d.push(T), R(e, !0, c), I = e.input.charCodeAt(e.position), I === 44 ? (y = !0, I = e.input.charCodeAt(++e.position)) : y = !1;
    }
    E(e, "unexpected end of the stream within a flow collection");
  }
  function ee(e, c) {
    let y, A = u, m = !1, n = !1, p = c, d = 0, v = !1, w, x = e.input.charCodeAt(e.position);
    if (x === 124)
      y = !1;
    else if (x === 62)
      y = !0;
    else
      return !1;
    for (e.kind = "scalar", e.result = ""; x !== 0; )
      if (x = e.input.charCodeAt(++e.position), x === 43 || x === 45)
        u === A ? A = x === 43 ? b : h : E(e, "repeat of a chomping mode identifier");
      else if ((w = Re(x)) >= 0)
        w === 0 ? E(e, "bad explicit indentation width of a block scalar; it cannot be less than one") : n ? E(e, "repeat of an indentation width identifier") : (p = c + w - 1, n = !0);
      else
        break;
    if (j(x)) {
      do
        x = e.input.charCodeAt(++e.position);
      while (j(x));
      if (x === 35)
        do
          x = e.input.charCodeAt(++e.position);
        while (!Y(x) && x !== 0);
    }
    for (; x !== 0; ) {
      for (ve(e), e.lineIndent = 0, x = e.input.charCodeAt(e.position); (!n || e.lineIndent < p) && x === 32; )
        e.lineIndent++, x = e.input.charCodeAt(++e.position);
      if (!n && e.lineIndent > p && (p = e.lineIndent), Y(x)) {
        d++;
        continue;
      }
      if (!n && p === 0 && E(e, "missing indentation for block scalar"), e.lineIndent < p) {
        A === b ? e.result += t.repeat(`
`, m ? 1 + d : d) : A === u && m && (e.result += `
`);
        break;
      }
      y ? j(x) ? (v = !0, e.result += t.repeat(`
`, m ? 1 + d : d)) : v ? (v = !1, e.result += t.repeat(`
`, d + 1)) : d === 0 ? m && (e.result += " ") : e.result += t.repeat(`
`, d) : e.result += t.repeat(`
`, m ? 1 + d : d), m = !0, n = !0, d = 0;
      const g = e.position;
      for (; !Y(x) && x !== 0; )
        x = e.input.charCodeAt(++e.position);
      K(e, g, e.position, !1);
    }
    return !0;
  }
  function Ye(e, c) {
    const y = e.tag, A = e.anchor, m = [];
    let n = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && Q(e, e.anchor, m);
    let p = e.input.charCodeAt(e.position);
    for (; p !== 0 && (e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation")), p === 45); ) {
      const d = e.input.charCodeAt(e.position + 1);
      if (!U(d))
        break;
      if (n = !0, e.position++, R(e, !0, -1) && e.lineIndent <= c) {
        m.push(null), p = e.input.charCodeAt(e.position);
        continue;
      }
      const v = e.line;
      if (ne(e, c, f, !1, !0), m.push(e.result), R(e, !0, -1), p = e.input.charCodeAt(e.position), (e.line === v || e.lineIndent > c) && p !== 0)
        E(e, "bad indentation of a sequence entry");
      else if (e.lineIndent < c)
        break;
    }
    return n ? (e.tag = y, e.anchor = A, e.kind = "sequence", e.result = m, !0) : !1;
  }
  function je(e, c, y) {
    let A, m, n, p;
    const d = e.tag, v = e.anchor, w = {}, x = /* @__PURE__ */ Object.create(null);
    let g = null, $ = null, S = null, T = !1, k = !1;
    if (e.firstTabInLine !== -1) return !1;
    e.anchor !== null && Q(e, e.anchor, w);
    let O = e.input.charCodeAt(e.position);
    for (; O !== 0; ) {
      !T && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, E(e, "tab characters must not be used in indentation"));
      const I = e.input.charCodeAt(e.position + 1), ie = e.line;
      if ((O === 63 || O === 58) && U(I))
        O === 63 ? (T && (Z(e, w, x, g, $, null, m, n, p), g = $ = S = null), k = !0, T = !0, A = !0) : T ? (T = !1, A = !0) : E(e, "incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line"), e.position += 1, O = I;
      else {
        if (m = e.line, n = e.lineStart, p = e.position, !ne(e, y, s, !1, !0))
          break;
        if (e.line === ie) {
          for (O = e.input.charCodeAt(e.position); j(O); )
            O = e.input.charCodeAt(++e.position);
          if (O === 58)
            O = e.input.charCodeAt(++e.position), U(O) || E(e, "a whitespace character is expected after the key-value separator within a block mapping"), T && (Z(e, w, x, g, $, null, m, n, p), g = $ = S = null), k = !0, T = !1, A = !1, g = e.tag, $ = e.result;
          else if (k)
            E(e, "can not read an implicit mapping pair; a colon is missed");
          else
            return e.tag = d, e.anchor = v, !0;
        } else if (k)
          E(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
        else
          return e.tag = d, e.anchor = v, !0;
      }
      if ((e.line === ie || e.lineIndent > c) && (T && (m = e.line, n = e.lineStart, p = e.position), ne(e, c, _, !0, A) && (T ? $ = e.result : S = e.result), T || (Z(e, w, x, g, $, S, m, n, p), g = $ = S = null), R(e, !0, -1), O = e.input.charCodeAt(e.position)), (e.line === ie || e.lineIndent > c) && O !== 0)
        E(e, "bad indentation of a mapping entry");
      else if (e.lineIndent < c)
        break;
    }
    return T && Z(e, w, x, g, $, null, m, n, p), k && (e.tag = d, e.anchor = v, e.kind = "mapping", e.result = w), k;
  }
  function Be(e) {
    let c = !1, y = !1, A, m, n = e.input.charCodeAt(e.position);
    if (n !== 33) return !1;
    e.tag !== null && E(e, "duplication of a tag property"), n = e.input.charCodeAt(++e.position), n === 60 ? (c = !0, n = e.input.charCodeAt(++e.position)) : n === 33 ? (y = !0, A = "!!", n = e.input.charCodeAt(++e.position)) : A = "!";
    let p = e.position;
    if (c) {
      do
        n = e.input.charCodeAt(++e.position);
      while (n !== 0 && n !== 62);
      e.position < e.length ? (m = e.input.slice(p, e.position), n = e.input.charCodeAt(++e.position)) : E(e, "unexpected end of the stream within a verbatim tag");
    } else {
      for (; n !== 0 && !U(n); )
        n === 33 && (y ? E(e, "tag suffix cannot contain exclamation marks") : (A = e.input.slice(p - 1, e.position + 1), N.test(A) || E(e, "named tag handle cannot contain such characters"), y = !0, p = e.position + 1)), n = e.input.charCodeAt(++e.position);
      m = e.input.slice(p, e.position), B.test(m) && E(e, "tag suffix cannot contain flow indicator characters");
    }
    m && !z.test(m) && E(e, "tag name cannot contain such characters: " + m);
    try {
      m = decodeURIComponent(m);
    } catch {
      E(e, "tag name is malformed: " + m);
    }
    return c ? e.tag = m : r.call(e.tagMap, A) ? e.tag = e.tagMap[A] + m : A === "!" ? e.tag = "!" + m : A === "!!" ? e.tag = "tag:yaml.org,2002:" + m : E(e, 'undeclared tag handle "' + A + '"'), !0;
  }
  function Ke(e) {
    let c = e.input.charCodeAt(e.position);
    if (c !== 38) return !1;
    e.anchor !== null && E(e, "duplication of an anchor property"), c = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; c !== 0 && !U(c) && !J(c); )
      c = e.input.charCodeAt(++e.position);
    return e.position === y && E(e, "name of an anchor node must contain at least one character"), e.anchor = e.input.slice(y, e.position), !0;
  }
  function on(e) {
    let c = e.input.charCodeAt(e.position);
    if (c !== 42) return !1;
    c = e.input.charCodeAt(++e.position);
    const y = e.position;
    for (; c !== 0 && !U(c) && !J(c); )
      c = e.input.charCodeAt(++e.position);
    e.position === y && E(e, "name of an alias node must contain at least one character");
    const A = e.input.slice(y, e.position);
    return r.call(e.anchorMap, A) || E(e, 'unidentified alias "' + A + '"'), e.result = e.anchorMap[A], R(e, !0, -1), !0;
  }
  function We(e, c, y, A) {
    const m = Ae(e);
    return tn(e), pe(e, c), e.tag = null, e.anchor = null, e.kind = null, e.result = null, je(e, y, A) && e.kind === "mapping" ? (le(e), !0) : (rn(e), pe(e, m), !1);
  }
  function ne(e, c, y, A, m) {
    let n, p, d = 1, v = !1, w = !1, x = null, g, $, S;
    e.depth >= e.maxDepth && E(e, "nesting exceeded maxDepth (" + e.maxDepth + ")"), e.depth += 1, e.listener !== null && e.listener("open", e), e.tag = null, e.anchor = null, e.kind = null, e.result = null;
    const T = n = p = _ === y || f === y;
    if (A && R(e, !0, -1) && (v = !0, e.lineIndent > c ? d = 1 : e.lineIndent === c ? d = 0 : e.lineIndent < c && (d = -1)), d === 1)
      for (; ; ) {
        const k = e.input.charCodeAt(e.position), O = Ae(e);
        if (v && (k === 33 && e.tag !== null || k === 38 && e.anchor !== null) || !Be(e) && !Ke(e))
          break;
        x === null && (x = O), R(e, !0, -1) ? (v = !0, p = T, e.lineIndent > c ? d = 1 : e.lineIndent === c ? d = 0 : e.lineIndent < c && (d = -1)) : p = !1;
      }
    if (p && (p = v || m), d === 1 || _ === y)
      if (a === y || s === y ? $ = c : $ = c + 1, S = e.position - e.lineStart, d === 1)
        if (p && (Ye(e, S) || je(e, S, $)) || qe(e, $))
          w = !0;
        else {
          const k = e.input.charCodeAt(e.position);
          x !== null && T && !p && k !== 124 && k !== 62 && We(
            e,
            x,
            x.position - x.lineStart,
            $
          ) || n && ee(e, $) || we(e, $) || De(e, $) ? w = !0 : on(e) ? (w = !0, (e.tag !== null || e.anchor !== null) && E(e, "alias node should not have any properties")) : He(e, $, a === y) && (w = !0, e.tag === null && (e.tag = "?")), e.anchor !== null && Q(e, e.anchor, e.result);
        }
      else d === 0 && (w = p && Ye(e, S));
    if (e.tag === null)
      e.anchor !== null && Q(e, e.anchor, e.result);
    else if (e.tag === "?") {
      e.result !== null && e.kind !== "scalar" && E(e, 'unacceptable node kind for !<?> tag; it should be "scalar", not "' + e.kind + '"');
      for (let k = 0, O = e.implicitTypes.length; k < O; k += 1)
        if (g = e.implicitTypes[k], g.resolve(e.result)) {
          e.result = g.construct(e.result), e.tag = g.tag, e.anchor !== null && Q(e, e.anchor, e.result);
          break;
        }
    } else if (e.tag !== "!") {
      if (r.call(e.typeMap[e.kind || "fallback"], e.tag))
        g = e.typeMap[e.kind || "fallback"][e.tag];
      else {
        g = null;
        const k = e.typeMap.multi[e.kind || "fallback"];
        for (let O = 0, I = k.length; O < I; O += 1)
          if (e.tag.slice(0, k[O].tag.length) === k[O].tag) {
            g = k[O];
            break;
          }
      }
      g || E(e, "unknown tag !<" + e.tag + ">"), e.result !== null && g.kind !== e.kind && E(e, "unacceptable node kind for !<" + e.tag + '> tag; it should be "' + g.kind + '", not "' + e.kind + '"'), g.resolve(e.result, e.tag) ? (e.result = g.construct(e.result, e.tag), e.anchor !== null && Q(e, e.anchor, e.result)) : E(e, "cannot resolve a node with !<" + e.tag + "> explicit tag");
    }
    return e.listener !== null && e.listener("close", e), e.depth -= 1, e.tag !== null || e.anchor !== null || w;
  }
  function ln(e) {
    const c = e.position;
    let y = !1, A;
    for (e.version = null, e.checkLineBreaks = e.legacy, e.tagMap = /* @__PURE__ */ Object.create(null), e.anchorMap = /* @__PURE__ */ Object.create(null); (A = e.input.charCodeAt(e.position)) !== 0 && (R(e, !0, -1), A = e.input.charCodeAt(e.position), !(e.lineIndent > 0 || A !== 37)); ) {
      y = !0, A = e.input.charCodeAt(++e.position);
      let m = e.position;
      for (; A !== 0 && !U(A); )
        A = e.input.charCodeAt(++e.position);
      const n = e.input.slice(m, e.position), p = [];
      for (n.length < 1 && E(e, "directive name must not be less than one character in length"); A !== 0; ) {
        for (; j(A); )
          A = e.input.charCodeAt(++e.position);
        if (A === 35) {
          do
            A = e.input.charCodeAt(++e.position);
          while (A !== 0 && !Y(A));
          break;
        }
        if (Y(A)) break;
        for (m = e.position; A !== 0 && !U(A); )
          A = e.input.charCodeAt(++e.position);
        p.push(e.input.slice(m, e.position));
      }
      A !== 0 && ve(e), r.call(Ue, n) ? Ue[n](e, n, p) : ue(e, 'unknown document directive "' + n + '"');
    }
    if (R(e, !0, -1), e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 ? (e.position += 3, R(e, !0, -1)) : y && E(e, "directives end mark is expected"), ne(e, e.lineIndent - 1, _, !1, !0), R(e, !0, -1), e.checkLineBreaks && L.test(e.input.slice(c, e.position)) && ue(e, "non-ASCII line breaks are interpreted as content"), e.documents.push(e.result), e.position === e.lineStart && G(e)) {
      e.input.charCodeAt(e.position) === 46 && (e.position += 3, R(e, !0, -1));
      return;
    }
    e.position < e.length - 1 && E(e, "end of the stream or a document separator is expected");
  }
  function xe(e, c) {
    e = String(e), c = c || {}, e.length !== 0 && (e.charCodeAt(e.length - 1) !== 10 && e.charCodeAt(e.length - 1) !== 13 && (e += `
`), e.charCodeAt(0) === 65279 && (e = e.slice(1)));
    const y = new P(e, c), A = e.indexOf("\0");
    for (A !== -1 && (y.position = A, E(y, "null byte is not allowed in input")), y.input += "\0"; y.input.charCodeAt(y.position) === 32; )
      y.lineIndent += 1, y.position += 1;
    for (; y.position < y.length - 1; )
      ln(y);
    return y.documents;
  }
  function sn(e, c, y) {
    c !== null && typeof c == "object" && typeof y > "u" && (y = c, c = null);
    const A = xe(e, y);
    if (typeof c != "function")
      return A;
    for (let m = 0, n = A.length; m < n; m += 1)
      c(A[m]);
  }
  function cn(e, c) {
    const y = xe(e, c);
    if (y.length !== 0) {
      if (y.length === 1)
        return y[0];
      throw new i("expected a single document in the stream, but found more");
    }
  }
  return ze.loadAll = sn, ze.load = cn, ze;
}
var In = {}, bi;
function At() {
  if (bi) return In;
  bi = 1;
  const t = Me(), i = Ne(), o = Hn(), l = Object.prototype.toString, r = Object.prototype.hasOwnProperty, a = 65279, s = 9, f = 10, _ = 13, u = 32, h = 33, b = 34, C = 35, L = 37, B = 38, N = 39, z = 42, oe = 44, Y = 45, j = 58, U = 61, J = 62, Xe = 63, en = 64, Re = 91, ge = 93, nn = 96, _e = 123, Pe = 124, ye = 125, P = {};
  P[0] = "\\0", P[7] = "\\a", P[8] = "\\b", P[9] = "\\t", P[10] = "\\n", P[11] = "\\v", P[12] = "\\f", P[13] = "\\r", P[27] = "\\e", P[34] = '\\"', P[92] = "\\\\", P[133] = "\\N", P[160] = "\\_", P[8232] = "\\L", P[8233] = "\\P";
  const Fe = [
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
  ], E = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
  function ue(n, p) {
    if (p === null) return {};
    const d = {}, v = Object.keys(p);
    for (let w = 0, x = v.length; w < x; w += 1) {
      let g = v[w], $ = String(p[g]);
      g.slice(0, 2) === "!!" && (g = "tag:yaml.org,2002:" + g.slice(2));
      const S = n.compiledTypeMap.fallback[g];
      S && r.call(S.styleAliases, $) && ($ = S.styleAliases[$]), d[g] = $;
    }
    return d;
  }
  function Q(n) {
    let p, d;
    const v = n.toString(16).toUpperCase();
    if (n <= 255)
      p = "x", d = 2;
    else if (n <= 65535)
      p = "u", d = 4;
    else if (n <= 4294967295)
      p = "U", d = 8;
    else
      throw new i("code point within a string may not be greater than 0xFFFFFFFF");
    return "\\" + p + t.repeat("0", d - v.length) + v;
  }
  const tn = 1, le = 2;
  function rn(n) {
    this.schema = n.schema || o, this.indent = Math.max(1, n.indent || 2), this.noArrayIndent = n.noArrayIndent || !1, this.skipInvalid = n.skipInvalid || !1, this.flowLevel = t.isNothing(n.flowLevel) ? -1 : n.flowLevel, this.styleMap = ue(this.schema, n.styles || null), this.sortKeys = n.sortKeys || !1, this.lineWidth = n.lineWidth || 80, this.noRefs = n.noRefs || !1, this.noCompatMode = n.noCompatMode || !1, this.condenseFlow = n.condenseFlow || !1, this.quotingType = n.quotingType === '"' ? le : tn, this.forceQuotes = n.forceQuotes || !1, this.replacer = typeof n.replacer == "function" ? n.replacer : null, this.implicitTypes = this.schema.compiledImplicit, this.explicitTypes = this.schema.compiledExplicit, this.tag = null, this.result = "", this.duplicates = [], this.usedDuplicates = null;
  }
  function Ae(n, p) {
    const d = t.repeat(" ", p);
    let v = 0, w = "";
    const x = n.length;
    for (; v < x; ) {
      let g;
      const $ = n.indexOf(`
`, v);
      $ === -1 ? (g = n.slice(v), v = x) : (g = n.slice(v, $ + 1), v = $ + 1), g.length && g !== `
` && (w += d), w += g;
    }
    return w;
  }
  function pe(n, p) {
    return `
` + t.repeat(" ", n.indent * p);
  }
  function Ue(n, p) {
    for (let d = 0, v = n.implicitTypes.length; d < v; d += 1)
      if (n.implicitTypes[d].resolve(p))
        return !0;
    return !1;
  }
  function K(n) {
    return n === u || n === s;
  }
  function X(n) {
    return n >= 32 && n <= 126 || n >= 161 && n <= 55295 && n !== 8232 && n !== 8233 || n >= 57344 && n <= 65533 && n !== a || n >= 65536 && n <= 1114111;
  }
  function be(n) {
    return X(n) && n !== a && // - b-char
    n !== _ && n !== f;
  }
  function Z(n, p, d) {
    const v = be(n), w = v && !K(n);
    return (
      // ns-plain-safe
      (d ? v : v && // - c-flow-indicator
      n !== oe && n !== Re && n !== ge && n !== _e && n !== ye) && // ns-plain-char
      n !== C && // false on '#'
      !(p === j && !w) || // false on ': '
      be(p) && !K(p) && n === C || // change to true on '[^ ]#'
      p === j && w
    );
  }
  function ve(n) {
    return X(n) && n !== a && !K(n) && // - s-white
    // - (c-indicator ::=
    // “-” | “?” | “:” | “,” | “[” | “]” | “{” | “}”
    n !== Y && n !== Xe && n !== j && n !== oe && n !== Re && n !== ge && n !== _e && n !== ye && // | “#” | “&” | “*” | “!” | “|” | “=” | “>” | “'” | “"”
    n !== C && n !== B && n !== z && n !== h && n !== Pe && n !== U && n !== J && n !== N && n !== b && // | “%” | “@” | “`”)
    n !== L && n !== en && n !== nn;
  }
  function R(n) {
    return !K(n) && n !== j;
  }
  function G(n, p) {
    const d = n.charCodeAt(p);
    let v;
    return d >= 55296 && d <= 56319 && p + 1 < n.length && (v = n.charCodeAt(p + 1), v >= 56320 && v <= 57343) ? (d - 55296) * 1024 + v - 56320 + 65536 : d;
  }
  function fe(n) {
    return /^\n* /.test(n);
  }
  const He = 1, we = 2, De = 3, qe = 4, ee = 5;
  function Ye(n, p, d, v, w, x, g, $) {
    let S, T = 0, k = null, O = !1, I = !1;
    const ie = v !== -1;
    let $e = -1, Se = ve(G(n, 0)) && R(G(n, n.length - 1));
    if (p || g)
      for (S = 0; S < n.length; T >= 65536 ? S += 2 : S++) {
        if (T = G(n, S), !X(T))
          return ee;
        Se = Se && Z(T, k, $), k = T;
      }
    else {
      for (S = 0; S < n.length; T >= 65536 ? S += 2 : S++) {
        if (T = G(n, S), T === f)
          O = !0, ie && (I = I || // Foldable line = too long, and not more-indented.
          S - $e - 1 > v && n[$e + 1] !== " ", $e = S);
        else if (!X(T))
          return ee;
        Se = Se && Z(T, k, $), k = T;
      }
      I = I || ie && S - $e - 1 > v && n[$e + 1] !== " ";
    }
    return !O && !I ? Se && !g && !w(n) ? He : x === le ? ee : we : d > 9 && fe(n) ? ee : g ? x === le ? ee : we : I ? qe : De;
  }
  function je(n, p, d, v, w) {
    n.dump = (function() {
      if (p.length === 0)
        return n.quotingType === le ? '""' : "''";
      if (!n.noCompatMode && (Fe.indexOf(p) !== -1 || E.test(p)))
        return n.quotingType === le ? '"' + p + '"' : "'" + p + "'";
      const x = n.indent * Math.max(1, d), g = n.lineWidth === -1 ? -1 : Math.max(Math.min(n.lineWidth, 40), n.lineWidth - x), $ = v || // No block styles in flow mode.
      n.flowLevel > -1 && d >= n.flowLevel;
      function S(T) {
        return Ue(n, T);
      }
      switch (Ye(
        p,
        $,
        n.indent,
        g,
        S,
        n.quotingType,
        n.forceQuotes && !v,
        w
      )) {
        case He:
          return p;
        case we:
          return "'" + p.replace(/'/g, "''") + "'";
        case De:
          return "|" + Be(p, n.indent) + Ke(Ae(p, x));
        case qe:
          return ">" + Be(p, n.indent) + Ke(Ae(on(p, g), x));
        case ee:
          return '"' + ne(p) + '"';
        default:
          throw new i("impossible error: invalid scalar style");
      }
    })();
  }
  function Be(n, p) {
    const d = fe(n) ? String(p) : "", v = n[n.length - 1] === `
`, x = v && (n[n.length - 2] === `
` || n === `
`) ? "+" : v ? "" : "-";
    return d + x + `
`;
  }
  function Ke(n) {
    return n[n.length - 1] === `
` ? n.slice(0, -1) : n;
  }
  function on(n, p) {
    const d = /(\n+)([^\n]*)/g;
    let v = (function() {
      let $ = n.indexOf(`
`);
      return $ = $ !== -1 ? $ : n.length, d.lastIndex = $, We(n.slice(0, $), p);
    })(), w = n[0] === `
` || n[0] === " ", x, g;
    for (; g = d.exec(n); ) {
      const $ = g[1], S = g[2];
      x = S[0] === " ", v += $ + (!w && !x && S !== "" ? `
` : "") + We(S, p), w = x;
    }
    return v;
  }
  function We(n, p) {
    if (n === "" || n[0] === " ") return n;
    const d = / [^ ]/g;
    let v, w = 0, x, g = 0, $ = 0, S = "";
    for (; v = d.exec(n); )
      $ = v.index, $ - w > p && (x = g > w ? g : $, S += `
` + n.slice(w, x), w = x + 1), g = $;
    return S += `
`, n.length - w > p && g > w ? S += n.slice(w, g) + `
` + n.slice(g + 1) : S += n.slice(w), S.slice(1);
  }
  function ne(n) {
    let p = "", d = 0;
    for (let v = 0; v < n.length; d >= 65536 ? v += 2 : v++) {
      d = G(n, v);
      const w = P[d];
      !w && X(d) ? (p += n[v], d >= 65536 && (p += n[v + 1])) : p += w || Q(d);
    }
    return p;
  }
  function ln(n, p, d) {
    let v = "";
    const w = n.tag;
    for (let x = 0, g = d.length; x < g; x += 1) {
      let $ = d[x];
      n.replacer && ($ = n.replacer.call(d, String(x), $)), (c(n, p, $, !1, !1) || typeof $ > "u" && c(n, p, null, !1, !1)) && (v !== "" && (v += "," + (n.condenseFlow ? "" : " ")), v += n.dump);
    }
    n.tag = w, n.dump = "[" + v + "]";
  }
  function xe(n, p, d, v) {
    let w = "";
    const x = n.tag;
    for (let g = 0, $ = d.length; g < $; g += 1) {
      let S = d[g];
      n.replacer && (S = n.replacer.call(d, String(g), S)), (c(n, p + 1, S, !0, !0, !1, !0) || typeof S > "u" && c(n, p + 1, null, !0, !0, !1, !0)) && ((!v || w !== "") && (w += pe(n, p)), n.dump && f === n.dump.charCodeAt(0) ? w += "-" : w += "- ", w += n.dump);
    }
    n.tag = x, n.dump = w || "[]";
  }
  function sn(n, p, d) {
    let v = "";
    const w = n.tag, x = Object.keys(d);
    for (let g = 0, $ = x.length; g < $; g += 1) {
      let S = "";
      v !== "" && (S += ", "), n.condenseFlow && (S += '"');
      const T = x[g];
      let k = d[T];
      n.replacer && (k = n.replacer.call(d, T, k)), c(n, p, T, !1, !1) && (n.dump.length > 1024 && (S += "? "), S += n.dump + (n.condenseFlow ? '"' : "") + ":" + (n.condenseFlow ? "" : " "), c(n, p, k, !1, !1) && (S += n.dump, v += S));
    }
    n.tag = w, n.dump = "{" + v + "}";
  }
  function cn(n, p, d, v) {
    let w = "";
    const x = n.tag, g = Object.keys(d);
    if (n.sortKeys === !0)
      g.sort();
    else if (typeof n.sortKeys == "function")
      g.sort(n.sortKeys);
    else if (n.sortKeys)
      throw new i("sortKeys must be a boolean or a function");
    for (let $ = 0, S = g.length; $ < S; $ += 1) {
      let T = "";
      (!v || w !== "") && (T += pe(n, p));
      const k = g[$];
      let O = d[k];
      if (n.replacer && (O = n.replacer.call(d, k, O)), !c(n, p + 1, k, !0, !0, !0))
        continue;
      const I = n.tag !== null && n.tag !== "?" || n.dump && n.dump.length > 1024;
      I && (n.dump && f === n.dump.charCodeAt(0) ? T += "?" : T += "? "), T += n.dump, I && (T += pe(n, p)), c(n, p + 1, O, !0, I) && (n.dump && f === n.dump.charCodeAt(0) ? T += ":" : T += ": ", T += n.dump, w += T);
    }
    n.tag = x, n.dump = w || "{}";
  }
  function e(n, p, d) {
    const v = d ? n.explicitTypes : n.implicitTypes;
    for (let w = 0, x = v.length; w < x; w += 1) {
      const g = v[w];
      if ((g.instanceOf || g.predicate) && (!g.instanceOf || typeof p == "object" && p instanceof g.instanceOf) && (!g.predicate || g.predicate(p))) {
        if (d ? g.multi && g.representName ? n.tag = g.representName(p) : n.tag = g.tag : n.tag = "?", g.represent) {
          const $ = n.styleMap[g.tag] || g.defaultStyle;
          let S;
          if (l.call(g.represent) === "[object Function]")
            S = g.represent(p, $);
          else if (r.call(g.represent, $))
            S = g.represent[$](p, $);
          else
            throw new i("!<" + g.tag + '> tag resolver accepts not "' + $ + '" style');
          n.dump = S;
        }
        return !0;
      }
    }
    return !1;
  }
  function c(n, p, d, v, w, x, g) {
    n.tag = null, n.dump = d, e(n, d, !1) || e(n, d, !0);
    const $ = l.call(n.dump), S = v;
    v && (v = n.flowLevel < 0 || n.flowLevel > p);
    const T = $ === "[object Object]" || $ === "[object Array]";
    let k, O;
    if (T && (k = n.duplicates.indexOf(d), O = k !== -1), (n.tag !== null && n.tag !== "?" || O || n.indent !== 2 && p > 0) && (w = !1), O && n.usedDuplicates[k])
      n.dump = "*ref_" + k;
    else {
      if (T && O && !n.usedDuplicates[k] && (n.usedDuplicates[k] = !0), $ === "[object Object]")
        v && Object.keys(n.dump).length !== 0 ? (cn(n, p, n.dump, w), O && (n.dump = "&ref_" + k + n.dump)) : (sn(n, p, n.dump), O && (n.dump = "&ref_" + k + " " + n.dump));
      else if ($ === "[object Array]")
        v && n.dump.length !== 0 ? (n.noArrayIndent && !g && p > 0 ? xe(n, p - 1, n.dump, w) : xe(n, p, n.dump, w), O && (n.dump = "&ref_" + k + n.dump)) : (ln(n, p, n.dump), O && (n.dump = "&ref_" + k + " " + n.dump));
      else if ($ === "[object String]")
        n.tag !== "?" && je(n, n.dump, p, x, S);
      else {
        if ($ === "[object Undefined]")
          return !1;
        if (n.skipInvalid) return !1;
        throw new i("unacceptable kind of an object to dump " + $);
      }
      if (n.tag !== null && n.tag !== "?") {
        let I = encodeURI(
          n.tag[0] === "!" ? n.tag.slice(1) : n.tag
        ).replace(/!/g, "%21");
        n.tag[0] === "!" ? I = "!" + I : I.slice(0, 18) === "tag:yaml.org,2002:" ? I = "!!" + I.slice(18) : I = "!<" + I + ">", n.dump = I + " " + n.dump;
      }
    }
    return !0;
  }
  function y(n, p) {
    const d = [], v = [];
    A(n, d, v);
    const w = v.length;
    for (let x = 0; x < w; x += 1)
      p.duplicates.push(d[v[x]]);
    p.usedDuplicates = new Array(w);
  }
  function A(n, p, d) {
    if (n !== null && typeof n == "object") {
      const v = p.indexOf(n);
      if (v !== -1)
        d.indexOf(v) === -1 && d.push(v);
      else if (p.push(n), Array.isArray(n))
        for (let w = 0, x = n.length; w < x; w += 1)
          A(n[w], p, d);
      else {
        const w = Object.keys(n);
        for (let x = 0, g = w.length; x < g; x += 1)
          A(n[w[x]], p, d);
      }
    }
  }
  function m(n, p) {
    p = p || {};
    const d = new rn(p);
    d.noRefs || y(n, d);
    let v = n;
    return d.replacer && (v = d.replacer.call({ "": v }, "", v)), c(d, 0, v, !0, !0) ? d.dump + `
` : "";
  }
  return In.dump = m, In;
}
var vi;
function bt() {
  if (vi) return H;
  vi = 1;
  const t = yt(), i = At();
  function o(l, r) {
    return function() {
      throw new Error("Function yaml." + l + " is removed in js-yaml 4. Use yaml." + r + " instead, which is now safe by default.");
    };
  }
  return H.Type = q(), H.Schema = Ci(), H.FAILSAFE_SCHEMA = Ii(), H.JSON_SCHEMA = Pi(), H.CORE_SCHEMA = Fi(), H.DEFAULT_SCHEMA = Hn(), H.load = t.load, H.loadAll = t.loadAll, H.dump = i.dump, H.YAMLException = Ne(), H.types = {
    binary: Di(),
    float: Ri(),
    map: Oi(),
    null: Li(),
    pairs: Yi(),
    set: ji(),
    timestamp: Ui(),
    bool: Mi(),
    int: Ni(),
    merge: Hi(),
    omap: qi(),
    seq: ki(),
    str: Ti()
  }, H.safeLoad = o("safeLoad", "load"), H.safeLoadAll = o("safeLoadAll", "loadAll"), H.safeDump = o("safeDump", "dump"), H;
}
var vt = bt();
const wt = /* @__PURE__ */ gt(vt), {
  Type: Ot,
  Schema: It,
  FAILSAFE_SCHEMA: Lt,
  JSON_SCHEMA: Mt,
  CORE_SCHEMA: Nt,
  DEFAULT_SCHEMA: Rt,
  load: xt,
  loadAll: Pt,
  dump: $t,
  YAMLException: Ft,
  types: Ut,
  safeLoad: Ht,
  safeLoadAll: Dt,
  safeDump: qt
} = wt, St = (t, i) => `# Example: a 60-second escape-room scene. Times are in milliseconds,
# on the 100 ms grid. Replace the entity ids with your own.
id: ${t}
name: ${i}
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
var Et = Object.defineProperty, Ct = Object.getOwnPropertyDescriptor, W = (t, i, o, l) => {
  for (var r = l > 1 ? void 0 : l ? Ct(i, o) : i, a = t.length - 1, s; a >= 0; a--)
    (s = t[a]) && (r = (l ? s(i, o, r) : s(r)) || r);
  return l && r && Et(i, o, r), r;
};
let D = class extends Te {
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
      for (const t of Object.keys(this._logOpen).filter((i) => this._logOpen[i]))
        try {
          const i = await this.hass.callWS({ type: "timelines/run_log", timeline_id: t, limit: 30 });
          this._logs = { ...this._logs, [t]: i };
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
    let i = Number(t.attributes.media_position ?? 0);
    return t.attributes.timeline_state === "playing" && !t.attributes.waiting && t.attributes.media_position_updated_at && (i += (Date.now() - new Date(t.attributes.media_position_updated_at).getTime()) / 1e3), Math.min(i, Number(t.attributes.media_duration ?? i));
  }
  _fmt(t, i = !1) {
    const o = Math.max(0, t), l = Math.floor(o / 60), r = o - l * 60, a = i ? r.toFixed(1).padStart(4, "0") : String(Math.floor(r)).padStart(2, "0");
    return `${l}:${a}`;
  }
  // -------------------------------------------------------------- controls
  async _service(t, i, o) {
    if (!(!this.hass || !o.entity_id))
      try {
        await this.hass.callService(t, i, { entity_id: o.entity_id }), this._error = "";
      } catch (l) {
        this._error = `${o.name}: ${this._msg(l)}`;
      }
  }
  async _create(t) {
    t.preventDefault();
    const i = this._newName.trim();
    if (!(!i || !this.hass))
      try {
        await this.hass.callWS({ type: "timelines/create", name: i }), this._newName = "", await this._refresh();
      } catch (o) {
        this._error = `Could not create timeline: ${this._msg(o)}`;
      }
  }
  async _delete(t) {
    if (!(!this.hass || !confirm(`Delete timeline “${t.name}”? This cannot be undone.`)))
      try {
        await this.hass.callWS({ type: "timelines/delete", timeline_id: t.id }), await this._refresh();
      } catch (i) {
        this._error = `Could not delete timeline: ${this._msg(i)}`;
      }
  }
  async _openEditor(t) {
    if (this.hass)
      try {
        const i = await this.hass.callWS({ type: "timelines/get", timeline_id: t.id });
        this._editText = $t(i, { lineWidth: 120, noRefs: !0 }), this._editError = "", this._editId = t.id;
      } catch (i) {
        this._error = `Could not open timeline: ${this._msg(i)}`;
      }
  }
  async _saveEditor() {
    if (!this.hass || !this._editId) return;
    let t;
    try {
      if (t = xt(this._editText), !t || typeof t != "object") throw new Error("The YAML must describe one timeline.");
    } catch (i) {
      this._editError = `YAML error: ${this._msg(i)}`;
      return;
    }
    t.id = this._editId, this._saving = !0;
    try {
      await this.hass.callWS({ type: "timelines/save", timeline: t }), this._editId = null, await this._refresh();
    } catch (i) {
      this._editError = this._msg(i);
    } finally {
      this._saving = !1;
    }
  }
  _insertExample() {
    const t = this._timelines.find((i) => i.id === this._editId);
    t && (this._editText.trim() && !confirm("Replace the editor content with the example?") || (this._editText = St(t.id, t.name)));
  }
  // ---------------------------------------------------------------- render
  render() {
    return F`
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

        ${this._error ? F`<p class="error" role="alert">${this._error}</p>` : M}

        ${this._loading ? F`<p class="muted">Loading…</p>` : this._timelines.length === 0 ? F`<p class="muted">No timelines yet. Create one above.</p>` : F`<div class="list">${this._timelines.map((t) => this._renderTimeline(t))}</div>`}
        <p class="muted note">
          Build a timeline with “Edit YAML” for now; the visual lane editor replaces it in the next milestone.
        </p>
      </div>
      ${this._editId ? this._renderEditor() : M}
    `;
  }
  _renderTimeline(t) {
    const i = this._entity(t), o = i?.attributes.timeline_state ?? i?.state ?? "unavailable", l = o === "playing", r = !!i?.attributes.waiting, a = this._position(i), s = t.duration_ms / 1e3, f = s ? Math.min(100, a / s * 100) : 0, _ = i?.attributes.game_clock_remaining, u = r ? "waiting" : o, h = !!this._logOpen[t.id];
    return F`
      <section class="card">
        <div class="row">
          <div class="grow">
            <div class="name">${t.name}</div>
            <div class="muted">
              ${this._fmt(s)} · ${t.lanes} lanes · ${t.cues} cues · ${t.gates} gates
              ${t.entity_id ? F`· <span class="mono">${t.entity_id}</span>` : M}
            </div>
          </div>
          <span class="chip ${u}">${u}</span>
        </div>

        <div class="progress" aria-hidden="true"><div style="width:${f}%"></div></div>
        <div class="row small">
          <span class="mono">${this._fmt(a, !0)} / ${this._fmt(s)}</span>
          <span class="grow">
            ${r ? F`Waiting at gate: <b>${i?.attributes.waiting_for}</b>` : i?.attributes.current_cue ? F`Now: ${i.attributes.current_cue}` : M}
          </span>
          ${_ != null ? F`<span class="mono">Game clock ${this._fmt(_)}</span>` : M}
        </div>
        ${i?.attributes.last_error ? F`<p class="error">${i.attributes.last_error}</p>` : M}

        <div class="row buttons">
          <button @click=${() => this._service("media_player", l ? "media_pause" : "media_play", t)}>
            ${l ? "Pause" : o === "paused" ? "Resume" : "Play"}
          </button>
          <button class="secondary" @click=${() => this._service("media_player", "media_stop", t)}>Stop</button>
          <button class="secondary" @click=${() => this._service("timelines", "reset", t)}>Reset room</button>
          ${r ? F`<button class="go" @click=${() => this._service("timelines", "release_gate", t)}>Go</button>` : M}
          <span class="grow"></span>
          <button class="secondary" @click=${() => this._openEditor(t)}>Edit YAML</button>
          <button
            class="secondary"
            aria-expanded=${h}
            @click=${() => {
      this._logOpen = { ...this._logOpen, [t.id]: !h }, h || this._pollLogs();
    }}
          >
            Run log
          </button>
          <button class="danger" @click=${() => this._delete(t)}>Delete</button>
        </div>

        ${h ? F`<ol class="log">
              ${(this._logs[t.id] ?? []).map(
      (b) => F`<li class=${b.kind}>
                  <span class="mono">${this._fmt(b.t_ms / 1e3, !0)}</span>
                  <span class="grow">${b.text}</span>
                  ${b.drift_ms != null ? F`<span class="mono muted">+${b.drift_ms} ms</span>` : M}
                </li>`
    )}
              ${(this._logs[t.id] ?? []).length === 0 ? F`<li class="muted">Nothing yet. Press Play.</li>` : M}
            </ol>` : M}
      </section>
    `;
  }
  _renderEditor() {
    const t = this._timelines.find((i) => i.id === this._editId);
    return F`
      <div class="backdrop" @click=${(i) => i.target === i.currentTarget && (this._editId = null)}>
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
            @input=${(i) => this._editText = i.target.value}
          ></textarea>
          ${this._editError ? F`<p class="error" role="alert">${this._editError}</p>` : M}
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
D.styles = Ki`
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
W([
  Un({ attribute: !1 })
], D.prototype, "hass", 2);
W([
  Un({ type: Boolean })
], D.prototype, "narrow", 2);
W([
  V()
], D.prototype, "_timelines", 2);
W([
  V()
], D.prototype, "_loading", 2);
W([
  V()
], D.prototype, "_error", 2);
W([
  V()
], D.prototype, "_newName", 2);
W([
  V()
], D.prototype, "_logOpen", 2);
W([
  V()
], D.prototype, "_logs", 2);
W([
  V()
], D.prototype, "_editId", 2);
W([
  V()
], D.prototype, "_editText", 2);
W([
  V()
], D.prototype, "_editError", 2);
W([
  V()
], D.prototype, "_saving", 2);
D = W([
  ht("timelines-panel")
], D);
export {
  D as TimelinesPanel
};
