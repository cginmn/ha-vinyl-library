/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = globalThis, te = F.ShadowRoot && (F.ShadyCSS === void 0 || F.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, se = Symbol(), ie = /* @__PURE__ */ new WeakMap();
let ke = class {
  constructor(e, t, s) {
    if (this._$cssResult$ = !0, s !== se) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = e, this.t = t;
  }
  get styleSheet() {
    let e = this.o;
    const t = this.t;
    if (te && e === void 0) {
      const s = t !== void 0 && t.length === 1;
      s && (e = ie.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), s && ie.set(t, e));
    }
    return e;
  }
  toString() {
    return this.cssText;
  }
};
const Ce = (n) => new ke(typeof n == "string" ? n : n + "", void 0, se), Y = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((s, o, i) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + n[i + 1], n[0]);
  return new ke(t, n, se);
}, ze = (n, e) => {
  if (te) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), o = F.litNonce;
    o !== void 0 && s.setAttribute("nonce", o), s.textContent = t.cssText, n.appendChild(s);
  }
}, ne = te ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return Ce(t);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: Ee, defineProperty: je, getOwnPropertyDescriptor: He, getOwnPropertyNames: Fe, getOwnPropertySymbols: Me, getPrototypeOf: Le } = Object, g = globalThis, re = g.trustedTypes, Ue = re ? re.emptyScript : "", q = g.reactiveElementPolyfillSupport, R = (n, e) => n, Z = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Ue : null;
      break;
    case Object:
    case Array:
      n = n == null ? n : JSON.stringify(n);
  }
  return n;
}, fromAttribute(n, e) {
  let t = n;
  switch (e) {
    case Boolean:
      t = n !== null;
      break;
    case Number:
      t = n === null ? null : Number(n);
      break;
    case Object:
    case Array:
      try {
        t = JSON.parse(n);
      } catch {
        t = null;
      }
  }
  return t;
} }, Se = (n, e) => !Ee(n, e), le = { attribute: !0, type: String, converter: Z, reflect: !1, useDefault: !1, hasChanged: Se };
Symbol.metadata ?? (Symbol.metadata = Symbol("metadata")), g.litPropertyMetadata ?? (g.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let w = class extends HTMLElement {
  static addInitializer(e) {
    this._$Ei(), (this.l ?? (this.l = [])).push(e);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(e, t = le) {
    if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
      const s = Symbol(), o = this.getPropertyDescriptor(e, s, t);
      o !== void 0 && je(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: o, set: i } = He(this.prototype, e) ?? { get() {
      return this[t];
    }, set(a) {
      this[t] = a;
    } };
    return { get: o, set(a) {
      const d = o == null ? void 0 : o.call(this);
      i == null || i.call(this, a), this.requestUpdate(e, d, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(e) {
    return this.elementProperties.get(e) ?? le;
  }
  static _$Ei() {
    if (this.hasOwnProperty(R("elementProperties"))) return;
    const e = Le(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const t = this.properties, s = [...Fe(t), ...Me(t)];
      for (const o of s) this.createProperty(o, t[o]);
    }
    const e = this[Symbol.metadata];
    if (e !== null) {
      const t = litPropertyMetadata.get(e);
      if (t !== void 0) for (const [s, o] of t) this.elementProperties.set(s, o);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [t, s] of this.elementProperties) {
      const o = this._$Eu(t, s);
      o !== void 0 && this._$Eh.set(o, t);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(e) {
    const t = [];
    if (Array.isArray(e)) {
      const s = new Set(e.flat(1 / 0).reverse());
      for (const o of s) t.unshift(ne(o));
    } else e !== void 0 && t.push(ne(e));
    return t;
  }
  static _$Eu(e, t) {
    const s = t.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof e == "string" ? e.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    var e;
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), (e = this.constructor.l) == null || e.forEach((t) => t(this));
  }
  addController(e) {
    var t;
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(e), this.renderRoot !== void 0 && this.isConnected && ((t = e.hostConnected) == null || t.call(e));
  }
  removeController(e) {
    var t;
    (t = this._$EO) == null || t.delete(e);
  }
  _$E_() {
    const e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
    for (const s of t.keys()) this.hasOwnProperty(s) && (e.set(s, this[s]), delete this[s]);
    e.size > 0 && (this._$Ep = e);
  }
  createRenderRoot() {
    const e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return ze(e, this.constructor.elementStyles), e;
  }
  connectedCallback() {
    var e;
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostConnected) == null ? void 0 : s.call(t);
    });
  }
  enableUpdating(e) {
  }
  disconnectedCallback() {
    var e;
    (e = this._$EO) == null || e.forEach((t) => {
      var s;
      return (s = t.hostDisconnected) == null ? void 0 : s.call(t);
    });
  }
  attributeChangedCallback(e, t, s) {
    this._$AK(e, s);
  }
  _$ET(e, t) {
    var i;
    const s = this.constructor.elementProperties.get(e), o = this.constructor._$Eu(e, s);
    if (o !== void 0 && s.reflect === !0) {
      const a = (((i = s.converter) == null ? void 0 : i.toAttribute) !== void 0 ? s.converter : Z).toAttribute(t, s.type);
      this._$Em = e, a == null ? this.removeAttribute(o) : this.setAttribute(o, a), this._$Em = null;
    }
  }
  _$AK(e, t) {
    var i, a;
    const s = this.constructor, o = s._$Eh.get(e);
    if (o !== void 0 && this._$Em !== o) {
      const d = s.getPropertyOptions(o), l = typeof d.converter == "function" ? { fromAttribute: d.converter } : ((i = d.converter) == null ? void 0 : i.fromAttribute) !== void 0 ? d.converter : Z;
      this._$Em = o;
      const m = l.fromAttribute(t, d.type);
      this[o] = m ?? ((a = this._$Ej) == null ? void 0 : a.get(o)) ?? m, this._$Em = null;
    }
  }
  requestUpdate(e, t, s, o = !1, i) {
    var a;
    if (e !== void 0) {
      const d = this.constructor;
      if (o === !1 && (i = this[e]), s ?? (s = d.getPropertyOptions(e)), !((s.hasChanged ?? Se)(i, t) || s.useDefault && s.reflect && i === ((a = this._$Ej) == null ? void 0 : a.get(e)) && !this.hasAttribute(d._$Eu(e, s)))) return;
      this.C(e, t, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(e, t, { useDefault: s, reflect: o, wrapped: i }, a) {
    s && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), i !== !0 || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || s || (t = void 0), this._$AL.set(e, t)), o === !0 && this._$Em !== e && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(e));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (t) {
      Promise.reject(t);
    }
    const e = this.scheduleUpdate();
    return e != null && await e, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    var s;
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [i, a] of this._$Ep) this[i] = a;
        this._$Ep = void 0;
      }
      const o = this.constructor.elementProperties;
      if (o.size > 0) for (const [i, a] of o) {
        const { wrapped: d } = a, l = this[i];
        d !== !0 || this._$AL.has(i) || l === void 0 || this.C(i, void 0, a, l);
      }
    }
    let e = !1;
    const t = this._$AL;
    try {
      e = this.shouldUpdate(t), e ? (this.willUpdate(t), (s = this._$EO) == null || s.forEach((o) => {
        var i;
        return (i = o.hostUpdate) == null ? void 0 : i.call(o);
      }), this.update(t)) : this._$EM();
    } catch (o) {
      throw e = !1, this._$EM(), o;
    }
    e && this._$AE(t);
  }
  willUpdate(e) {
  }
  _$AE(e) {
    var t;
    (t = this._$EO) == null || t.forEach((s) => {
      var o;
      return (o = s.hostUpdated) == null ? void 0 : o.call(s);
    }), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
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
  shouldUpdate(e) {
    return !0;
  }
  update(e) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((t) => this._$ET(t, this[t]))), this._$EM();
  }
  updated(e) {
  }
  firstUpdated(e) {
  }
};
w.elementStyles = [], w.shadowRootOptions = { mode: "open" }, w[R("elementProperties")] = /* @__PURE__ */ new Map(), w[R("finalized")] = /* @__PURE__ */ new Map(), q == null || q({ ReactiveElement: w }), (g.reactiveElementVersions ?? (g.reactiveElementVersions = [])).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const T = globalThis, ce = (n) => n, L = T.trustedTypes, de = L ? L.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, we = "$lit$", u = `lit$${Math.random().toFixed(9).slice(2)}$`, Ae = "?" + u, Ge = `<${Ae}>`, S = document, N = () => S.createComment(""), D = (n) => n === null || typeof n != "object" && typeof n != "function", oe = Array.isArray, Oe = (n) => oe(n) || typeof (n == null ? void 0 : n[Symbol.iterator]) == "function", V = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, pe = />/g, v = RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), $e = /'/g, he = /"/g, xe = /^(?:script|style|textarea|title)$/i, Ye = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), r = Ye(1), A = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), ye = /* @__PURE__ */ new WeakMap(), b = S.createTreeWalker(S, 129);
function Pe(n, e) {
  if (!oe(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return de !== void 0 ? de.createHTML(e) : e;
}
const Be = (n, e) => {
  const t = n.length - 1, s = [];
  let o, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = P;
  for (let d = 0; d < t; d++) {
    const l = n[d];
    let m, h, p = -1, y = 0;
    for (; y < l.length && (a.lastIndex = y, h = a.exec(l), h !== null); ) y = a.lastIndex, a === P ? h[1] === "!--" ? a = me : h[1] !== void 0 ? a = pe : h[2] !== void 0 ? (xe.test(h[2]) && (o = RegExp("</" + h[2], "g")), a = v) : h[3] !== void 0 && (a = v) : a === v ? h[0] === ">" ? (a = o ?? P, p = -1) : h[1] === void 0 ? p = -2 : (p = a.lastIndex - h[2].length, m = h[1], a = h[3] === void 0 ? v : h[3] === '"' ? he : $e) : a === he || a === $e ? a = v : a === me || a === pe ? a = P : (a = v, o = void 0);
    const f = a === v && n[d + 1].startsWith("/>") ? " " : "";
    i += a === P ? l + Ge : p >= 0 ? (s.push(m), l.slice(0, p) + we + l.slice(p) + u + f) : l + u + (p === -2 ? d : f);
  }
  return [Pe(n, i + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class C {
  constructor({ strings: e, _$litType$: t }, s) {
    let o;
    this.parts = [];
    let i = 0, a = 0;
    const d = e.length - 1, l = this.parts, [m, h] = Be(e, t);
    if (this.el = C.createElement(m, s), b.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (o = b.nextNode()) !== null && l.length < d; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const p of o.getAttributeNames()) if (p.endsWith(we)) {
          const y = h[a++], f = o.getAttribute(p).split(u), E = /([.?@])?(.*)/.exec(y);
          l.push({ type: 1, index: i, name: E[2], strings: f, ctor: E[1] === "." ? Ve : E[1] === "?" ? We : E[1] === "@" ? Ke : B }), o.removeAttribute(p);
        } else p.startsWith(u) && (l.push({ type: 6, index: i }), o.removeAttribute(p));
        if (xe.test(o.tagName)) {
          const p = o.textContent.split(u), y = p.length - 1;
          if (y > 0) {
            o.textContent = L ? L.emptyScript : "";
            for (let f = 0; f < y; f++) o.append(p[f], N()), b.nextNode(), l.push({ type: 2, index: ++i });
            o.append(p[y], N());
          }
        }
      } else if (o.nodeType === 8) if (o.data === Ae) l.push({ type: 2, index: i });
      else {
        let p = -1;
        for (; (p = o.data.indexOf(u, p + 1)) !== -1; ) l.push({ type: 7, index: i }), p += u.length - 1;
      }
      i++;
    }
  }
  static createElement(e, t) {
    const s = S.createElement("template");
    return s.innerHTML = e, s;
  }
}
function x(n, e, t = n, s) {
  var a, d;
  if (e === A) return e;
  let o = s !== void 0 ? (a = t._$Co) == null ? void 0 : a[s] : t._$Cl;
  const i = D(e) ? void 0 : e._$litDirective$;
  return (o == null ? void 0 : o.constructor) !== i && ((d = o == null ? void 0 : o._$AO) == null || d.call(o, !1), i === void 0 ? o = void 0 : (o = new i(n), o._$AT(n, t, s)), s !== void 0 ? (t._$Co ?? (t._$Co = []))[s] = o : t._$Cl = o), o !== void 0 && (e = x(n, o._$AS(n, e.values), o, s)), e;
}
class qe {
  constructor(e, t) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: t }, parts: s } = this._$AD, o = ((e == null ? void 0 : e.creationScope) ?? S).importNode(t, !0);
    b.currentNode = o;
    let i = b.nextNode(), a = 0, d = 0, l = s[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let m;
        l.type === 2 ? m = new z(i, i.nextSibling, this, e) : l.type === 1 ? m = new l.ctor(i, l.name, l.strings, this, e) : l.type === 6 && (m = new Ie(i, this, e)), this._$AV.push(m), l = s[++d];
      }
      a !== (l == null ? void 0 : l.index) && (i = b.nextNode(), a++);
    }
    return b.currentNode = S, o;
  }
  p(e) {
    let t = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(e, s, t), t += s.strings.length - 2) : s._$AI(e[t])), t++;
  }
}
class z {
  get _$AU() {
    var e;
    return ((e = this._$AM) == null ? void 0 : e._$AU) ?? this._$Cv;
  }
  constructor(e, t, s, o) {
    this.type = 2, this._$AH = c, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = s, this.options = o, this._$Cv = (o == null ? void 0 : o.isConnected) ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const t = this._$AM;
    return t !== void 0 && (e == null ? void 0 : e.nodeType) === 11 && (e = t.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, t = this) {
    e = x(this, e, t), D(e) ? e === c || e == null || e === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : e !== this._$AH && e !== A && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Oe(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== c && D(this._$AH) ? this._$AA.nextSibling.data = e : this.T(S.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    var i;
    const { values: t, _$litType$: s } = e, o = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = C.createElement(Pe(s.h, s.h[0]), this.options)), s);
    if (((i = this._$AH) == null ? void 0 : i._$AD) === o) this._$AH.p(t);
    else {
      const a = new qe(o, this), d = a.u(this.options);
      a.p(t), this.T(d), this._$AH = a;
    }
  }
  _$AC(e) {
    let t = ye.get(e.strings);
    return t === void 0 && ye.set(e.strings, t = new C(e)), t;
  }
  k(e) {
    oe(this._$AH) || (this._$AH = [], this._$AR());
    const t = this._$AH;
    let s, o = 0;
    for (const i of e) o === t.length ? t.push(s = new z(this.O(N()), this.O(N()), this, this.options)) : s = t[o], s._$AI(i), o++;
    o < t.length && (this._$AR(s && s._$AB.nextSibling, o), t.length = o);
  }
  _$AR(e = this._$AA.nextSibling, t) {
    var s;
    for ((s = this._$AP) == null ? void 0 : s.call(this, !1, !0, t); e !== this._$AB; ) {
      const o = ce(e).nextSibling;
      ce(e).remove(), e = o;
    }
  }
  setConnected(e) {
    var t;
    this._$AM === void 0 && (this._$Cv = e, (t = this._$AP) == null || t.call(this, e));
  }
}
class B {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, t, s, o, i) {
    this.type = 1, this._$AH = c, this._$AN = void 0, this.element = e, this.name = t, this._$AM = o, this.options = i, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = c;
  }
  _$AI(e, t = this, s, o) {
    const i = this.strings;
    let a = !1;
    if (i === void 0) e = x(this, e, t, 0), a = !D(e) || e !== this._$AH && e !== A, a && (this._$AH = e);
    else {
      const d = e;
      let l, m;
      for (e = i[0], l = 0; l < i.length - 1; l++) m = x(this, d[s + l], t, l), m === A && (m = this._$AH[l]), a || (a = !D(m) || m !== this._$AH[l]), m === c ? e = c : e !== c && (e += (m ?? "") + i[l + 1]), this._$AH[l] = m;
    }
    a && !o && this.j(e);
  }
  j(e) {
    e === c ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Ve extends B {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === c ? void 0 : e;
  }
}
class We extends B {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== c);
  }
}
class Ke extends B {
  constructor(e, t, s, o, i) {
    super(e, t, s, o, i), this.type = 5;
  }
  _$AI(e, t = this) {
    if ((e = x(this, e, t, 0) ?? c) === A) return;
    const s = this._$AH, o = e === c && s !== c || e.capture !== s.capture || e.once !== s.once || e.passive !== s.passive, i = e !== c && (s === c || o);
    o && this.element.removeEventListener(this.name, this, s), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    var t;
    typeof this._$AH == "function" ? this._$AH.call(((t = this.options) == null ? void 0 : t.host) ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class Ie {
  constructor(e, t, s) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    x(this, e);
  }
}
const W = T.litHtmlPolyfillSupport;
W == null || W(C, z), (T.litHtmlVersions ?? (T.litHtmlVersions = [])).push("3.3.3");
const Ze = (n, e, t) => {
  const s = (t == null ? void 0 : t.renderBefore) ?? e;
  let o = s._$litPart$;
  if (o === void 0) {
    const i = (t == null ? void 0 : t.renderBefore) ?? null;
    s._$litPart$ = o = new z(e.insertBefore(N(), i), i, void 0, t ?? {});
  }
  return o._$AI(n), o;
};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const _ = globalThis;
class k extends w {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var t;
    const e = super.createRenderRoot();
    return (t = this.renderOptions).renderBefore ?? (t.renderBefore = e.firstChild), e;
  }
  update(e) {
    const t = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Ze(t, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = this._$Do) == null || e.setConnected(!0);
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this._$Do) == null || e.setConnected(!1);
  }
  render() {
    return A;
  }
}
var _e;
k._$litElement$ = !0, k.finalized = !0, (_e = _.litElementHydrateSupport) == null || _e.call(_, { LitElement: k });
const K = _.litElementPolyfillSupport;
K == null || K({ LitElement: k });
(_.litElementVersions ?? (_.litElementVersions = [])).push("4.2.2");
const ae = [
  "Mint (M)",
  "Near Mint (NM or M-)",
  "Very Good Plus (VG+)",
  "Very Good (VG)",
  "Good Plus (G+)",
  "Good (G)",
  "Fair (F)",
  "Poor (P)"
], Re = ["Generic", "No Cover", ...ae], Je = ["artist", "genre", "style", "year"];
class fe {
  constructor(e) {
    this.hass = e, this.scopes = () => this.call("scopes"), this.sync = () => this.call("sync"), this.records = (t) => this.call("records", t), this.facets = (t) => this.call("facets", { scope: t }), this.record = (t) => this.call("record", { key: t }), this.plays = (t) => this.call("plays", { record: t }), this.pick = (t, s, o) => this.call("pick", { scope: t, rediscovery: o, ...s }), this.logPlay = (t, s) => this.call("log_play", { record: t, ...s && { timestamp: s } }), this.deletePlay = (t) => this.call("delete_play", { play_id: t }), this.stats = (t) => this.call("stats", { scope: t }), this.shelving = (t, s) => this.call("shelving", { scope: t, ...s && { mode: s } }), this.setRayon = (t, s) => this.call("set_rayon", { rayon: t, enabled: s }), this.families = () => this.call("families"), this.applyPreset = (t) => this.call("apply_preset", { preset: t }), this.setFamilies = (t) => this.call("set_families", { families: t }), this.setFamilyOverride = (t, s) => this.call("set_family_override", { record: t, family: s }), this.sortArtists = () => this.call("sort_artists"), this.setSortOverride = (t, s, o) => this.call("set_sort_override", { key: t, name: s, trigram: o }), this.setSetting = (t, s, o) => this.call("set_setting", { scope: t, name: s, value: o }), this.updateRecord = (t, s) => this.call("update_record", { record: t, ...s }), this.remove = (t) => this.call("remove_record", { record: t, confirm: !0 });
  }
  call(e, t = {}) {
    return this.hass.callWS({ type: `vinyl_library/${e}`, ...t });
  }
}
const ue = { zh: "zh-Hans", "zh-cn": "zh-Hans", "zh-sg": "zh-Hans", no: "nb", nn: "nb" }, Qe = /* @__PURE__ */ new Set(["zh-hant", "zh-tw", "zh-hk", "zh-mo"]);
function Te(n, e) {
  if (!n) return "en";
  const t = n.trim().replace(/_/g, "-").toLowerCase();
  if (Qe.has(t)) return "en";
  const s = new Map(e.map((i) => [i.toLowerCase(), i])), o = t.split("-")[0];
  for (const i of [t, ue[t], o, ue[o]]) {
    const a = i && s.get(i.toLowerCase());
    if (a) return a;
  }
  return "en";
}
const Xe = "Vinyl Library", et = "Sbírka", tt = "Výběr", st = "Řazení", ot = "Statistiky", at = "Hledat název nebo interpreta", it = "Ostatní", nt = "Žánry", rt = "Styly", lt = "Vlastníci", ct = "Formáty", dt = "Desetiletí", mt = "Bez roku", pt = "Zrušit filtry", $t = "Filtry", ht = "Odebrat", yt = "Obaly", ft = "Seznam", ut = "Upravit", gt = "Vydavatel", vt = "Nastavení", bt = "Zavřít", _t = "Zrušit vše", kt = "Vymazat pole", St = "Hledat…", wt = "Nic k výběru", At = "Přehráno dne (volitelné)", xt = "Nepřehráno už (dny)", Pt = "{count, plural, one {# deska} few {# desky} many {# desky} other {# desek}}", Rt = "Nebyla nalezena žádná deska.", Tt = "Předchozí", Nt = "Další", Dt = "Vlastník", Ct = "Stav desky", zt = "Stav obalu", Et = "Poznámky", jt = "Uložit", Ht = "Přehrání", Ft = "Naposledy přehráno:", Mt = "Nikdy", Lt = "Smazat", Ut = "Odebrat z Discogs", Gt = "Odebrat tuto desku z Discogs? Její přehrání zůstanou zachována.", Ot = "Zpět", Yt = "Pustit něco", Bt = "Pustit něco jiného", qt = "Znovuobjevit něco", Vt = "Znovuobjevit něco jiného", Wt = "Označit jako přehráno", Kt = "Přehráno ✓", It = "Nikdy nepřehráno", Zt = "Zobrazit podrobnosti", Jt = "Upřesnit výběr", Qt = "Police", Xt = "Režim řazení", es = "Všechny účty dohromady", ts = "Police", ss = "Police sdružuje styly a žánry z Discogs. Deska patří na první polici (s nejnižším číslem priority), která uvádí některý z jejích stylů; pokud žádná, pak na první polici, která uvádí některý z jejích žánrů.", os = "Pokročilé: upravit police", as = "Volitelné police", is = "Zapněte police, které chcete. Deska pak opustí svůj žánr a přejde na polici, která jí sedí lépe.", ns = "Zpět na výchozí police", rs = "Nahradit vaše police výchozími? Vaše volby pro jednotlivé desky zůstanou zachovány.", ls = "Zapnutá", cs = "Název", ds = "Žánry Discogs (použijí se, když nesedí žádný styl)", ms = "Styly (oddělené čárkami, kontrolují se jako první)", ps = "Priorita", $s = "Posunout nahoru", hs = "Posunout dolů", ys = "Smazat", fs = "Přidat polici", us = "Nová police", gs = "{count, plural, one {# deska} few {# desky} many {# desky} other {# desek}}", vs = "Uložit police", bs = "Police uloženy.", _s = "Styly mimo police", ks = "Přidat do…", Ss = "Přesunout na jinou polici", ws = "Zařazeno pod", As = "Jméno pro zařazení", xs = "Trigram", Ps = "Uložit", Rs = "Zpět na automatické", Ts = "První tři písmena jména, pod kterým je deska zařazena. Změňte jméno a trigram se změní s ním; nebo zadejte vlastní.", Ns = "Uloženo.", Ds = "Interpreti", Cs = "Všichni interpreti v pořadí polic, s trigramem napsaným na polici. Opravte trigram, chcete-li interpreta zařadit jinam.", zs = "{count, plural, one {# deska} few {# desky} many {# desky} other {# desek}}", Es = "Automaticky", js = "Interpret", Hs = "Žánr", Fs = "Styl", Ms = "Rok", Ls = "Desky", Us = "Nikdy nepřehrané", Gs = "Přehrání tento týden", Os = "Přehrání tento měsíc", Ys = "Přehrání letos", Bs = "Přehrání celkem", qs = "Nejhranější desky", Vs = "Nejhranější interpreti", Ws = "Nejhranější žánry", Ks = "Účet", Is = "—", Zs = "Něco se pokazilo", Js = "Synchronizovat", Qs = "Synchronizace…", Xs = "Synchronizováno. Přidáno: {added} · Odebráno: {removed}", eo = "Synchronizace se nezdařila:", to = {
  title: Xe,
  tabCollection: et,
  tabPick: tt,
  tabShelving: st,
  tabStats: ot,
  search: at,
  genreNonMusic: it,
  genres: nt,
  styles: rt,
  owners: lt,
  formats: ct,
  decades: dt,
  noYear: mt,
  clearFilters: pt,
  filtersButton: $t,
  removeFilter: ht,
  viewCovers: yt,
  viewList: ft,
  edit: ut,
  label: gt,
  settings: vt,
  close: bt,
  clearSelection: _t,
  erase: kt,
  filterSearch: St,
  noChoice: wt,
  playedAt: At,
  notPlayedDays: xt,
  records: Pt,
  noRecords: Rt,
  previous: Tt,
  next: Nt,
  owner: Dt,
  mediaCondition: Ct,
  sleeveCondition: zt,
  notes: Et,
  save: jt,
  plays: Ht,
  lastPlayed: Ft,
  never: Mt,
  deletePlay: Lt,
  remove: Ut,
  confirmRemove: Gt,
  back: Ot,
  pick: Yt,
  reroll: Bt,
  rediscover: qt,
  rediscoverAgain: Vt,
  markPlayed: Wt,
  played: Kt,
  neverPlayed: It,
  openDetails: Zt,
  refine: Jt,
  shelfPosition: Qt,
  shelvingMode: Xt,
  allAccounts: es,
  familiesTitle: ts,
  familiesHelp: ss,
  familiesToggle: os,
  rayonsTitle: as,
  rayonsHelp: is,
  resetShelves: ns,
  confirmReset: rs,
  familyEnabled: ls,
  familyName: cs,
  familyGenres: ds,
  familyStyles: ms,
  familyPriority: ps,
  familyUp: $s,
  familyDown: hs,
  familyDelete: ys,
  familyAdd: fs,
  familyNew: us,
  familyRecords: gs,
  familiesSave: vs,
  familiesSaved: bs,
  familiesUnclassified: _s,
  familiesAddTo: ks,
  familyOverride: Ss,
  sortedUnder: ws,
  sortName: As,
  sortTrigram: xs,
  sortSave: Ps,
  sortReset: Rs,
  sortHelp: Ts,
  sortSaved: Ns,
  artistsTitle: Ds,
  artistsHelp: Cs,
  artistRecords: zs,
  familyAuto: Es,
  modeArtist: js,
  modeGenre: Hs,
  modeStyle: Fs,
  modeYear: Ms,
  statsRecords: Ls,
  statsNever: Us,
  statsWeek: Gs,
  statsMonth: Os,
  statsYear: Ys,
  statsTotal: Bs,
  topRecords: qs,
  topArtists: Vs,
  topGenres: Ws,
  account: Ks,
  none: Is,
  error: Zs,
  sync: Js,
  syncing: Qs,
  synced: Xs,
  syncFailed: eo
}, so = "Vinyl Library", oo = "Samling", ao = "Valg", io = "Opstilling", no = "Statistik", ro = "Søg efter titel eller kunstner", lo = "Andet", co = "Genrer", mo = "Stilarter", po = "Ejere", $o = "Formater", ho = "Årtier", yo = "Uden år", fo = "Ryd filtre", uo = "Filtre", go = "Fjern", vo = "Covers", bo = "Liste", _o = "Rediger", ko = "Label", So = "Indstillinger", wo = "Luk", Ao = "Fravælg alle", xo = "Ryd feltet", Po = "Søg…", Ro = "Intet at vælge", To = "Afspillet den (valgfrit)", No = "Ikke afspillet i (dage)", Do = "{count, plural, one {# plade} other {# plader}}", Co = "Ingen plader fundet.", zo = "Forrige", Eo = "Næste", jo = "Ejer", Ho = "Pladens stand", Fo = "Omslagets stand", Mo = "Noter", Lo = "Gem", Uo = "Afspilninger", Go = "Sidst afspillet:", Oo = "Aldrig", Yo = "Slet", Bo = "Fjern fra Discogs", qo = "Vil du fjerne denne plade fra Discogs? Dens afspilninger bevares.", Vo = "Tilbage", Wo = "Spil noget", Ko = "Spil noget andet", Io = "Genopdag noget", Zo = "Genopdag noget andet", Jo = "Markér som afspillet", Qo = "Afspillet ✓", Xo = "Aldrig afspillet", ea = "Vis detaljer", ta = "Præcisér valget", sa = "Hylde", oa = "Opstillingsmåde", aa = "Alle konti samlet", ia = "Hylder", na = "En hylde samler Discogs-stilarter og -genrer. En plade kommer på den første hylde (laveste prioritetsnummer), der har en af dens stilarter. Hvis ingen har det, kommer den på den første hylde, der har en af dens genrer.", ra = "Avanceret: rediger hylderne", la = "Valgfrie hylder", ca = "Slå de hylder til, du vil have. En plade forlader så sin genre til fordel for den hylde, der passer bedre til den.", da = "Tilbage til standardhylderne", ma = "Vil du erstatte dine hylder med standardhylderne? Dine valg for de enkelte plader bevares.", pa = "Aktiv", $a = "Navn", ha = "Discogs-genrer (bruges, når ingen stil passer)", ya = "Stilarter (adskilt med komma, tjekkes først)", fa = "Prioritet", ua = "Flyt op", ga = "Flyt ned", va = "Slet", ba = "Tilføj en hylde", _a = "Ny hylde", ka = "{count, plural, one {# plade} other {# plader}}", Sa = "Gem hylderne", wa = "Hylderne er gemt.", Aa = "Stilarter uden hylde", xa = "Føj til…", Pa = "Stil på en anden hylde", Ra = "Sorteret under", Ta = "Navn at sortere under", Na = "Trigram", Da = "Gem", Ca = "Tilbage til automatisk", za = "De første tre bogstaver i det navn, pladen er sorteret under. Ændrer du navnet, følger trigrammet med. Du kan også skrive dit eget.", Ea = "Gemt.", ja = "Kunstnere", Ha = "Alle kunstnere i hyldernes rækkefølge, med det trigram, der står på hylden. Ret et trigram for at sortere en kunstner et andet sted.", Fa = "{count, plural, one {# plade} other {# plader}}", Ma = "Automatisk", La = "Kunstner", Ua = "Genre", Ga = "Stil", Oa = "År", Ya = "Plader", Ba = "Aldrig afspillet", qa = "Afspilninger denne uge", Va = "Afspilninger denne måned", Wa = "Afspilninger i år", Ka = "Afspilninger i alt", Ia = "Mest afspillede plader", Za = "Mest afspillede kunstnere", Ja = "Mest afspillede genrer", Qa = "Konto", Xa = "—", ei = "Noget gik galt", ti = "Synkroniser", si = "Synkroniserer…", oi = "Synkroniseret. Tilføjet: {added} · Fjernet: {removed}", ai = "Kunne ikke synkronisere:", ii = {
  title: so,
  tabCollection: oo,
  tabPick: ao,
  tabShelving: io,
  tabStats: no,
  search: ro,
  genreNonMusic: lo,
  genres: co,
  styles: mo,
  owners: po,
  formats: $o,
  decades: ho,
  noYear: yo,
  clearFilters: fo,
  filtersButton: uo,
  removeFilter: go,
  viewCovers: vo,
  viewList: bo,
  edit: _o,
  label: ko,
  settings: So,
  close: wo,
  clearSelection: Ao,
  erase: xo,
  filterSearch: Po,
  noChoice: Ro,
  playedAt: To,
  notPlayedDays: No,
  records: Do,
  noRecords: Co,
  previous: zo,
  next: Eo,
  owner: jo,
  mediaCondition: Ho,
  sleeveCondition: Fo,
  notes: Mo,
  save: Lo,
  plays: Uo,
  lastPlayed: Go,
  never: Oo,
  deletePlay: Yo,
  remove: Bo,
  confirmRemove: qo,
  back: Vo,
  pick: Wo,
  reroll: Ko,
  rediscover: Io,
  rediscoverAgain: Zo,
  markPlayed: Jo,
  played: Qo,
  neverPlayed: Xo,
  openDetails: ea,
  refine: ta,
  shelfPosition: sa,
  shelvingMode: oa,
  allAccounts: aa,
  familiesTitle: ia,
  familiesHelp: na,
  familiesToggle: ra,
  rayonsTitle: la,
  rayonsHelp: ca,
  resetShelves: da,
  confirmReset: ma,
  familyEnabled: pa,
  familyName: $a,
  familyGenres: ha,
  familyStyles: ya,
  familyPriority: fa,
  familyUp: ua,
  familyDown: ga,
  familyDelete: va,
  familyAdd: ba,
  familyNew: _a,
  familyRecords: ka,
  familiesSave: Sa,
  familiesSaved: wa,
  familiesUnclassified: Aa,
  familiesAddTo: xa,
  familyOverride: Pa,
  sortedUnder: Ra,
  sortName: Ta,
  sortTrigram: Na,
  sortSave: Da,
  sortReset: Ca,
  sortHelp: za,
  sortSaved: Ea,
  artistsTitle: ja,
  artistsHelp: Ha,
  artistRecords: Fa,
  familyAuto: Ma,
  modeArtist: La,
  modeGenre: Ua,
  modeStyle: Ga,
  modeYear: Oa,
  statsRecords: Ya,
  statsNever: Ba,
  statsWeek: qa,
  statsMonth: Va,
  statsYear: Wa,
  statsTotal: Ka,
  topRecords: Ia,
  topArtists: Za,
  topGenres: Ja,
  account: Qa,
  none: Xa,
  error: ei,
  sync: ti,
  syncing: si,
  synced: oi,
  syncFailed: ai
}, ni = "Vinyl Library", ri = "Sammlung", li = "Auswahl", ci = "Regalordnung", di = "Statistik", mi = "Titel oder Künstler suchen", pi = "Sonstiges", $i = "Genres", hi = "Stile", yi = "Besitzer", fi = "Formate", ui = "Jahrzehnte", gi = "Ohne Jahr", vi = "Filter löschen", bi = "Filter", _i = "Entfernen", ki = "Cover", Si = "Liste", wi = "Bearbeiten", Ai = "Label", xi = "Einstellungen", Pi = "Schließen", Ri = "Auswahl löschen", Ti = "Feld leeren", Ni = "Suchen…", Di = "Nichts vorhanden", Ci = "Gespielt am (optional)", zi = "Nicht gespielt seit (Tagen)", Ei = "{count, plural, one {# Platte} other {# Platten}}", ji = "Keine Platte gefunden.", Hi = "Zurück", Fi = "Weiter", Mi = "Besitzer", Li = "Zustand der Platte", Ui = "Zustand der Hülle", Gi = "Notizen", Oi = "Speichern", Yi = "Wiedergaben", Bi = "Zuletzt gespielt:", qi = "Nie", Vi = "Löschen", Wi = "Aus Discogs entfernen", Ki = "Diese Platte aus Discogs entfernen? Ihre Wiedergaben bleiben erhalten.", Ii = "Zurück", Zi = "Etwas auflegen", Ji = "Etwas anderes auflegen", Qi = "Etwas wiederentdecken", Xi = "Etwas anderes wiederentdecken", en = "Als gespielt markieren", tn = "Gespielt ✓", sn = "Nie gespielt", on = "Details anzeigen", an = "Auswahl eingrenzen", nn = "Regal", rn = "Regalmodus", ln = "Alle Konten zusammen", cn = "Regale", dn = "Ein Regal fasst Discogs-Stile und -Genres zusammen. Eine Platte kommt in das erste Regal (mit der niedrigsten Prioritätsnummer), das einen ihrer Stile enthält. Gibt es keins, kommt sie in das erste Regal, das eines ihrer Genres enthält.", mn = "Erweitert: Regale bearbeiten", pn = "Zusatzregale", $n = "Schalte die Regale ein, die dir gefallen. Eine Platte wechselt dann von ihrem Genre in das Regal, das besser zu ihr passt.", hn = "Zurück zu den Standardregalen", yn = "Deine Regale durch die Standardregale ersetzen? Deine Entscheidungen für einzelne Platten bleiben erhalten.", fn = "Aktiv", un = "Name", gn = "Discogs-Genres (gelten, wenn kein Stil passt)", vn = "Stile (durch Kommas getrennt, werden zuerst geprüft)", bn = "Priorität", _n = "Nach oben", kn = "Nach unten", Sn = "Löschen", wn = "Regal hinzufügen", An = "Neues Regal", xn = "{count, plural, one {# Platte} other {# Platten}}", Pn = "Regale speichern", Rn = "Regale gespeichert.", Tn = "Stile ohne Regal", Nn = "Hinzufügen zu…", Dn = "In ein anderes Regal stellen", Cn = "Einsortiert unter", zn = "Name zum Einsortieren", En = "Kürzel", jn = "Speichern", Hn = "Zurück zu automatisch", Fn = "Die ersten drei Buchstaben des Namens, unter dem die Platte einsortiert ist. Ändere den Namen, dann folgt das Kürzel, oder gib ein eigenes ein.", Mn = "Gespeichert.", Ln = "Künstler", Un = "Alle Künstler in der Reihenfolge der Regale, mit dem Kürzel, das am Regal steht. Korrigiere ein Kürzel, um einen Künstler woanders einzusortieren.", Gn = "{count, plural, one {# Platte} other {# Platten}}", On = "Automatisch", Yn = "Künstler", Bn = "Genre", qn = "Stil", Vn = "Jahr", Wn = "Platten", Kn = "Nie gespielt", In = "Wiedergaben diese Woche", Zn = "Wiedergaben diesen Monat", Jn = "Wiedergaben dieses Jahr", Qn = "Wiedergaben insgesamt", Xn = "Meistgespielte Platten", er = "Meistgespielte Künstler", tr = "Meistgespielte Genres", sr = "Konto", or = "—", ar = "Etwas ist schiefgelaufen", ir = "Synchronisieren", nr = "Wird synchronisiert…", rr = "Synchronisiert. Hinzugefügt: {added} · Entfernt: {removed}", lr = "Synchronisierung fehlgeschlagen:", cr = {
  title: ni,
  tabCollection: ri,
  tabPick: li,
  tabShelving: ci,
  tabStats: di,
  search: mi,
  genreNonMusic: pi,
  genres: $i,
  styles: hi,
  owners: yi,
  formats: fi,
  decades: ui,
  noYear: gi,
  clearFilters: vi,
  filtersButton: bi,
  removeFilter: _i,
  viewCovers: ki,
  viewList: Si,
  edit: wi,
  label: Ai,
  settings: xi,
  close: Pi,
  clearSelection: Ri,
  erase: Ti,
  filterSearch: Ni,
  noChoice: Di,
  playedAt: Ci,
  notPlayedDays: zi,
  records: Ei,
  noRecords: ji,
  previous: Hi,
  next: Fi,
  owner: Mi,
  mediaCondition: Li,
  sleeveCondition: Ui,
  notes: Gi,
  save: Oi,
  plays: Yi,
  lastPlayed: Bi,
  never: qi,
  deletePlay: Vi,
  remove: Wi,
  confirmRemove: Ki,
  back: Ii,
  pick: Zi,
  reroll: Ji,
  rediscover: Qi,
  rediscoverAgain: Xi,
  markPlayed: en,
  played: tn,
  neverPlayed: sn,
  openDetails: on,
  refine: an,
  shelfPosition: nn,
  shelvingMode: rn,
  allAccounts: ln,
  familiesTitle: cn,
  familiesHelp: dn,
  familiesToggle: mn,
  rayonsTitle: pn,
  rayonsHelp: $n,
  resetShelves: hn,
  confirmReset: yn,
  familyEnabled: fn,
  familyName: un,
  familyGenres: gn,
  familyStyles: vn,
  familyPriority: bn,
  familyUp: _n,
  familyDown: kn,
  familyDelete: Sn,
  familyAdd: wn,
  familyNew: An,
  familyRecords: xn,
  familiesSave: Pn,
  familiesSaved: Rn,
  familiesUnclassified: Tn,
  familiesAddTo: Nn,
  familyOverride: Dn,
  sortedUnder: Cn,
  sortName: zn,
  sortTrigram: En,
  sortSave: jn,
  sortReset: Hn,
  sortHelp: Fn,
  sortSaved: Mn,
  artistsTitle: Ln,
  artistsHelp: Un,
  artistRecords: Gn,
  familyAuto: On,
  modeArtist: Yn,
  modeGenre: Bn,
  modeStyle: qn,
  modeYear: Vn,
  statsRecords: Wn,
  statsNever: Kn,
  statsWeek: In,
  statsMonth: Zn,
  statsYear: Jn,
  statsTotal: Qn,
  topRecords: Xn,
  topArtists: er,
  topGenres: tr,
  account: sr,
  none: or,
  error: ar,
  sync: ir,
  syncing: nr,
  synced: rr,
  syncFailed: lr
}, dr = "Vinyl Library", mr = "Collection", pr = "Pick", $r = "Shelving", hr = "Stats", yr = "Search title or artist", fr = "Other", ur = "Genres", gr = "Styles", vr = "Owners", br = "Formats", _r = "Decades", kr = "No year", Sr = "Clear filters", wr = "Filters", Ar = "Remove", xr = "Covers", Pr = "List", Rr = "Edit", Tr = "Label", Nr = "Settings", Dr = "Close", Cr = "Clear", zr = "Clear the field", Er = "Search…", jr = "Nothing here", Hr = "Played on (optional)", Fr = "Not played for (days)", Mr = "{count, plural, one {# record} other {# records}}", Lr = "No record found.", Ur = "Previous", Gr = "Next", Or = "Owner", Yr = "Media condition", Br = "Sleeve condition", qr = "Notes", Vr = "Save", Wr = "Plays", Kr = "Last played", Ir = "Never", Zr = "Delete", Jr = "Remove from Discogs", Qr = "Remove this record from Discogs? Its plays are kept.", Xr = "Back", el = "Play something", tl = "Play something else", sl = "Rediscover something", ol = "Rediscover something else", al = "Mark as played", il = "Played ✓", nl = "Never played", rl = "Show the details", ll = "Refine the pick", cl = "Shelf", dl = "Shelving mode", ml = "All accounts together", pl = "Shelves", $l = "A shelf gathers Discogs styles and genres. A record goes on the first shelf (lowest priority number) that lists one of its styles; if none does, on the first shelf that lists one of its genres.", hl = "Advanced: edit the shelves", yl = "Optional shelves", fl = "Switch on the shelves you want. A record then leaves its genre for the shelf that fits it better.", ul = "Back to the default shelves", gl = "Replace your shelves by the default ones? Your record-by-record choices are kept.", vl = "Enabled", bl = "Name", _l = "Discogs genres (used when no style matches)", kl = "Styles (comma-separated, checked first)", Sl = "Priority", wl = "Move up", Al = "Move down", xl = "Delete", Pl = "Add a shelf", Rl = "New shelf", Tl = "{count, plural, one {# record} other {# records}}", Nl = "Save the shelves", Dl = "Shelves saved.", Cl = "Styles on no shelf", zl = "Add to…", El = "Put on another shelf", jl = "Filed under", Hl = "Name to file under", Fl = "Trigram", Ml = "Save", Ll = "Back to automatic", Ul = "The first three letters of the name the record is filed under. Change the name and the trigram follows; or type your own.", Gl = "Saved.", Ol = "Artists", Yl = "Every artist in shelf order, with the trigram written on the shelf. Correct a trigram to file an artist elsewhere.", Bl = "{count, plural, one {# record} other {# records}}", ql = "Automatic", Vl = "Artist", Wl = "Genre", Kl = "Style", Il = "Year", Zl = "Records", Jl = "Never played", Ql = "Plays this week", Xl = "Plays this month", ec = "Plays this year", tc = "Plays in total", sc = "Top records", oc = "Top artists", ac = "Top genres", ic = "Account", nc = "—", rc = "Something went wrong", lc = "Sync", cc = "Syncing…", dc = "Synced. Added: {added} · Removed: {removed}", mc = "Could not sync:", Ne = {
  title: dr,
  tabCollection: mr,
  tabPick: pr,
  tabShelving: $r,
  tabStats: hr,
  search: yr,
  genreNonMusic: fr,
  genres: ur,
  styles: gr,
  owners: vr,
  formats: br,
  decades: _r,
  noYear: kr,
  clearFilters: Sr,
  filtersButton: wr,
  removeFilter: Ar,
  viewCovers: xr,
  viewList: Pr,
  edit: Rr,
  label: Tr,
  settings: Nr,
  close: Dr,
  clearSelection: Cr,
  erase: zr,
  filterSearch: Er,
  noChoice: jr,
  playedAt: Hr,
  notPlayedDays: Fr,
  records: Mr,
  noRecords: Lr,
  previous: Ur,
  next: Gr,
  owner: Or,
  mediaCondition: Yr,
  sleeveCondition: Br,
  notes: qr,
  save: Vr,
  plays: Wr,
  lastPlayed: Kr,
  never: Ir,
  deletePlay: Zr,
  remove: Jr,
  confirmRemove: Qr,
  back: Xr,
  pick: el,
  reroll: tl,
  rediscover: sl,
  rediscoverAgain: ol,
  markPlayed: al,
  played: il,
  neverPlayed: nl,
  openDetails: rl,
  refine: ll,
  shelfPosition: cl,
  shelvingMode: dl,
  allAccounts: ml,
  familiesTitle: pl,
  familiesHelp: $l,
  familiesToggle: hl,
  rayonsTitle: yl,
  rayonsHelp: fl,
  resetShelves: ul,
  confirmReset: gl,
  familyEnabled: vl,
  familyName: bl,
  familyGenres: _l,
  familyStyles: kl,
  familyPriority: Sl,
  familyUp: wl,
  familyDown: Al,
  familyDelete: xl,
  familyAdd: Pl,
  familyNew: Rl,
  familyRecords: Tl,
  familiesSave: Nl,
  familiesSaved: Dl,
  familiesUnclassified: Cl,
  familiesAddTo: zl,
  familyOverride: El,
  sortedUnder: jl,
  sortName: Hl,
  sortTrigram: Fl,
  sortSave: Ml,
  sortReset: Ll,
  sortHelp: Ul,
  sortSaved: Gl,
  artistsTitle: Ol,
  artistsHelp: Yl,
  artistRecords: Bl,
  familyAuto: ql,
  modeArtist: Vl,
  modeGenre: Wl,
  modeStyle: Kl,
  modeYear: Il,
  statsRecords: Zl,
  statsNever: Jl,
  statsWeek: Ql,
  statsMonth: Xl,
  statsYear: ec,
  statsTotal: tc,
  topRecords: sc,
  topArtists: oc,
  topGenres: ac,
  account: ic,
  none: nc,
  error: rc,
  sync: lc,
  syncing: cc,
  synced: dc,
  syncFailed: mc
}, pc = "Vinyl Library", $c = "Colección", hc = "Elegir", yc = "Estantería", fc = "Estadísticas", uc = "Buscar título o artista", gc = "Otros", vc = "Géneros", bc = "Estilos", _c = "Propietarios", kc = "Formatos", Sc = "Décadas", wc = "Sin año", Ac = "Quitar filtros", xc = "Filtros", Pc = "Quitar", Rc = "Portadas", Tc = "Lista", Nc = "Editar", Dc = "Sello", Cc = "Ajustes", zc = "Cerrar", Ec = "Borrar", jc = "Vaciar el campo", Hc = "Buscar…", Fc = "Nada por aquí", Mc = "Escuchado el (opcional)", Lc = "Sin escuchar desde hace (días)", Uc = "{count, plural, one {# disco} other {# discos}}", Gc = "No se ha encontrado ningún disco.", Oc = "Anterior", Yc = "Siguiente", Bc = "Propietario", qc = "Estado del disco", Vc = "Estado de la funda", Wc = "Notas", Kc = "Guardar", Ic = "Escuchas", Zc = "Última escucha:", Jc = "Nunca", Qc = "Eliminar", Xc = "Quitar de Discogs", ed = "¿Quitar este disco de Discogs? Sus escuchas se conservan.", td = "Volver", sd = "Escuchar algo", od = "Escuchar otra cosa", ad = "Redescubrir algo", id = "Redescubrir otra cosa", nd = "Marcar como escuchado", rd = "Escuchado ✓", ld = "Nunca escuchado", cd = "Ver los detalles", dd = "Afinar la elección", md = "Estante", pd = "Modo de estantería", $d = "Todas las cuentas juntas", hd = "Estantes", yd = "Un estante reúne estilos y géneros de Discogs. Un disco va al primer estante (el de número de prioridad más bajo) que incluye uno de sus estilos; si ninguno lo hace, al primer estante que incluye uno de sus géneros.", fd = "Avanzado: editar los estantes", ud = "Estantes opcionales", gd = "Activa los estantes que quieras. Así, un disco deja su género para ir al estante que mejor le encaje.", vd = "Volver a los estantes por defecto", bd = "¿Sustituir tus estantes por los de por defecto? Se conservan las elecciones que hayas hecho disco a disco.", _d = "Activado", kd = "Nombre", Sd = "Géneros de Discogs (se usan si ningún estilo coincide)", wd = "Estilos (separados por comas, se comprueban primero)", Ad = "Prioridad", xd = "Subir", Pd = "Bajar", Rd = "Eliminar", Td = "Añadir un estante", Nd = "Estante nuevo", Dd = "{count, plural, one {# disco} other {# discos}}", Cd = "Guardar los estantes", zd = "Estantes guardados.", Ed = "Estilos sin estante", jd = "Añadir a…", Hd = "Poner en otro estante", Fd = "Archivado como", Md = "Nombre para archivar", Ld = "Trigrama", Ud = "Guardar", Gd = "Volver a automático", Od = "Las tres primeras letras del nombre con el que se archiva el disco. Cambia el nombre y el trigrama lo sigue; o escribe el tuyo.", Yd = "Guardado.", Bd = "Artistas", qd = "Todos los artistas en el orden de los estantes, con el trigrama escrito en el estante. Corrige un trigrama para archivar a un artista en otro sitio.", Vd = "{count, plural, one {# disco} other {# discos}}", Wd = "Automático", Kd = "Artista", Id = "Género", Zd = "Estilo", Jd = "Año", Qd = "Discos", Xd = "Nunca escuchados", em = "Escuchas esta semana", tm = "Escuchas este mes", sm = "Escuchas este año", om = "Escuchas en total", am = "Discos más escuchados", im = "Artistas más escuchados", nm = "Géneros más escuchados", rm = "Cuenta", lm = "—", cm = "Algo ha salido mal", dm = "Sincronizar", mm = "Sincronizando…", pm = "Sincronizado. Añadidos: {added} · Quitados: {removed}", $m = "No se pudo sincronizar:", hm = {
  title: pc,
  tabCollection: $c,
  tabPick: hc,
  tabShelving: yc,
  tabStats: fc,
  search: uc,
  genreNonMusic: gc,
  genres: vc,
  styles: bc,
  owners: _c,
  formats: kc,
  decades: Sc,
  noYear: wc,
  clearFilters: Ac,
  filtersButton: xc,
  removeFilter: Pc,
  viewCovers: Rc,
  viewList: Tc,
  edit: Nc,
  label: Dc,
  settings: Cc,
  close: zc,
  clearSelection: Ec,
  erase: jc,
  filterSearch: Hc,
  noChoice: Fc,
  playedAt: Mc,
  notPlayedDays: Lc,
  records: Uc,
  noRecords: Gc,
  previous: Oc,
  next: Yc,
  owner: Bc,
  mediaCondition: qc,
  sleeveCondition: Vc,
  notes: Wc,
  save: Kc,
  plays: Ic,
  lastPlayed: Zc,
  never: Jc,
  deletePlay: Qc,
  remove: Xc,
  confirmRemove: ed,
  back: td,
  pick: sd,
  reroll: od,
  rediscover: ad,
  rediscoverAgain: id,
  markPlayed: nd,
  played: rd,
  neverPlayed: ld,
  openDetails: cd,
  refine: dd,
  shelfPosition: md,
  shelvingMode: pd,
  allAccounts: $d,
  familiesTitle: hd,
  familiesHelp: yd,
  familiesToggle: fd,
  rayonsTitle: ud,
  rayonsHelp: gd,
  resetShelves: vd,
  confirmReset: bd,
  familyEnabled: _d,
  familyName: kd,
  familyGenres: Sd,
  familyStyles: wd,
  familyPriority: Ad,
  familyUp: xd,
  familyDown: Pd,
  familyDelete: Rd,
  familyAdd: Td,
  familyNew: Nd,
  familyRecords: Dd,
  familiesSave: Cd,
  familiesSaved: zd,
  familiesUnclassified: Ed,
  familiesAddTo: jd,
  familyOverride: Hd,
  sortedUnder: Fd,
  sortName: Md,
  sortTrigram: Ld,
  sortSave: Ud,
  sortReset: Gd,
  sortHelp: Od,
  sortSaved: Yd,
  artistsTitle: Bd,
  artistsHelp: qd,
  artistRecords: Vd,
  familyAuto: Wd,
  modeArtist: Kd,
  modeGenre: Id,
  modeStyle: Zd,
  modeYear: Jd,
  statsRecords: Qd,
  statsNever: Xd,
  statsWeek: em,
  statsMonth: tm,
  statsYear: sm,
  statsTotal: om,
  topRecords: am,
  topArtists: im,
  topGenres: nm,
  account: rm,
  none: lm,
  error: cm,
  sync: dm,
  syncing: mm,
  synced: pm,
  syncFailed: $m
}, ym = "Vinyl Library", fm = "Kokoelma", um = "Valinta", gm = "Hyllytys", vm = "Tilastot", bm = "Hae nimeä tai esittäjää", _m = "Muut", km = "Genret", Sm = "Tyylit", wm = "Omistajat", Am = "Formaatit", xm = "Vuosikymmenet", Pm = "Ei vuotta", Rm = "Tyhjennä suodattimet", Tm = "Suodattimet", Nm = "Poista", Dm = "Kannet", Cm = "Lista", zm = "Muokkaa", Em = "Levy-yhtiö", jm = "Asetukset", Hm = "Sulje", Fm = "Tyhjennä", Mm = "Tyhjennä kenttä", Lm = "Hae…", Um = "Ei vaihtoehtoja", Gm = "Soitettu (valinnainen)", Om = "Soittamatta (päivää)", Ym = "{count, plural, one {# levy} other {# levyä}}", Bm = "Levyjä ei löytynyt.", qm = "Edellinen", Vm = "Seuraava", Wm = "Omistaja", Km = "Levyn kunto", Im = "Kannen kunto", Zm = "Muistiinpanot", Jm = "Tallenna", Qm = "Soitot", Xm = "Viimeksi soitettu:", ep = "Ei koskaan", tp = "Poista", sp = "Poista Discogsista", op = "Poistetaanko tämä levy Discogsista? Sen soitot säilyvät.", ap = "Takaisin", ip = "Soita jotain", np = "Soita jotain muuta", rp = "Löydä uudelleen jotain", lp = "Löydä uudelleen jotain muuta", cp = "Merkitse soitetuksi", dp = "Soitettu ✓", mp = "Ei koskaan soitettu", pp = "Näytä tiedot", $p = "Tarkenna valintaa", hp = "Hylly", yp = "Hyllytystapa", fp = "Kaikki tilit yhdessä", up = "Hyllyt", gp = "Hylly kokoaa yhteen Discogsin tyylejä ja genrejä. Levy menee ensimmäiselle hyllylle (pienin tärkeysnumero), joka listaa jonkin sen tyyleistä. Jos mikään ei listaa, levy menee ensimmäiselle hyllylle, joka listaa jonkin sen genreistä.", vp = "Lisäasetus: muokkaa hyllyjä", bp = "Valinnaiset hyllyt", _p = "Ota käyttöön haluamasi hyllyt. Levy siirtyy silloin genrestään hyllylle, joka sopii sille paremmin.", kp = "Palauta oletushyllyt", Sp = "Korvataanko hyllysi oletushyllyillä? Levykohtaiset valintasi säilyvät.", wp = "Käytössä", Ap = "Nimi", xp = "Discogs-genret (käytetään, kun tyyli ei täsmää)", Pp = "Tyylit (pilkulla erotettuina, tarkistetaan ensin)", Rp = "Tärkeys", Tp = "Siirrä ylös", Np = "Siirrä alas", Dp = "Poista", Cp = "Lisää hylly", zp = "Uusi hylly", Ep = "{count, plural, one {# levy} other {# levyä}}", jp = "Tallenna hyllyt", Hp = "Hyllyt tallennettu.", Fp = "Tyylit ilman hyllyä", Mp = "Lisää hyllylle…", Lp = "Siirrä toiselle hyllylle", Up = "Hyllytetty nimellä", Gp = "Hyllytysnimi", Op = "Kolmikirjain", Yp = "Tallenna", Bp = "Takaisin automaattiseen", qp = "Kolme ensimmäistä kirjainta nimestä, jolla levy hyllytetään. Kun muutat nimeä, kolmikirjain seuraa mukana, tai voit kirjoittaa oman.", Vp = "Tallennettu.", Wp = "Esittäjät", Kp = "Kaikki esittäjät hyllyjärjestyksessä sekä hyllyyn merkitty kolmikirjain. Korjaa kolmikirjain, jos haluat hyllyttää esittäjän muualle.", Ip = "{count, plural, one {# levy} other {# levyä}}", Zp = "Automaattinen", Jp = "Esittäjä", Qp = "Genre", Xp = "Tyyli", e$ = "Vuosi", t$ = "Levyt", s$ = "Ei koskaan soitettu", o$ = "Soitot tällä viikolla", a$ = "Soitot tässä kuussa", i$ = "Soitot tänä vuonna", n$ = "Soitot yhteensä", r$ = "Suosituimmat levyt", l$ = "Suosituimmat esittäjät", c$ = "Suosituimmat genret", d$ = "Tili", m$ = "—", p$ = "Jokin meni pieleen", $$ = "Synkronoi", h$ = "Synkronoidaan…", y$ = "Synkronoitu. Lisätty: {added} · Poistettu: {removed}", f$ = "Synkronointi epäonnistui:", u$ = {
  title: ym,
  tabCollection: fm,
  tabPick: um,
  tabShelving: gm,
  tabStats: vm,
  search: bm,
  genreNonMusic: _m,
  genres: km,
  styles: Sm,
  owners: wm,
  formats: Am,
  decades: xm,
  noYear: Pm,
  clearFilters: Rm,
  filtersButton: Tm,
  removeFilter: Nm,
  viewCovers: Dm,
  viewList: Cm,
  edit: zm,
  label: Em,
  settings: jm,
  close: Hm,
  clearSelection: Fm,
  erase: Mm,
  filterSearch: Lm,
  noChoice: Um,
  playedAt: Gm,
  notPlayedDays: Om,
  records: Ym,
  noRecords: Bm,
  previous: qm,
  next: Vm,
  owner: Wm,
  mediaCondition: Km,
  sleeveCondition: Im,
  notes: Zm,
  save: Jm,
  plays: Qm,
  lastPlayed: Xm,
  never: ep,
  deletePlay: tp,
  remove: sp,
  confirmRemove: op,
  back: ap,
  pick: ip,
  reroll: np,
  rediscover: rp,
  rediscoverAgain: lp,
  markPlayed: cp,
  played: dp,
  neverPlayed: mp,
  openDetails: pp,
  refine: $p,
  shelfPosition: hp,
  shelvingMode: yp,
  allAccounts: fp,
  familiesTitle: up,
  familiesHelp: gp,
  familiesToggle: vp,
  rayonsTitle: bp,
  rayonsHelp: _p,
  resetShelves: kp,
  confirmReset: Sp,
  familyEnabled: wp,
  familyName: Ap,
  familyGenres: xp,
  familyStyles: Pp,
  familyPriority: Rp,
  familyUp: Tp,
  familyDown: Np,
  familyDelete: Dp,
  familyAdd: Cp,
  familyNew: zp,
  familyRecords: Ep,
  familiesSave: jp,
  familiesSaved: Hp,
  familiesUnclassified: Fp,
  familiesAddTo: Mp,
  familyOverride: Lp,
  sortedUnder: Up,
  sortName: Gp,
  sortTrigram: Op,
  sortSave: Yp,
  sortReset: Bp,
  sortHelp: qp,
  sortSaved: Vp,
  artistsTitle: Wp,
  artistsHelp: Kp,
  artistRecords: Ip,
  familyAuto: Zp,
  modeArtist: Jp,
  modeGenre: Qp,
  modeStyle: Xp,
  modeYear: e$,
  statsRecords: t$,
  statsNever: s$,
  statsWeek: o$,
  statsMonth: a$,
  statsYear: i$,
  statsTotal: n$,
  topRecords: r$,
  topArtists: l$,
  topGenres: c$,
  account: d$,
  none: m$,
  error: p$,
  sync: $$,
  syncing: h$,
  synced: y$,
  syncFailed: f$
}, g$ = "Vinyl Library", v$ = "Collection", b$ = "Tirage", _$ = "Rangement", k$ = "Stats", S$ = "Rechercher un titre ou un artiste", w$ = "Autre", A$ = "Genres", x$ = "Styles", P$ = "Propriétaires", R$ = "Formats", T$ = "Décennies", N$ = "Sans année", D$ = "Effacer les filtres", C$ = "Filtres", z$ = "Retirer", E$ = "Pochettes", j$ = "Liste", H$ = "Modifier", F$ = "Label", M$ = "Réglages", L$ = "Fermer", U$ = "Tout décocher", G$ = "Vider le champ", O$ = "Rechercher…", Y$ = "Rien à choisir", B$ = "Écouté le (facultatif)", q$ = "Non écouté depuis (jours)", V$ = "{count, plural, one {# disque} other {# disques}}", W$ = "Aucun disque trouvé.", K$ = "Précédent", I$ = "Suivant", Z$ = "Propriétaire", J$ = "État du disque", Q$ = "État de la pochette", X$ = "Notes", eh = "Enregistrer", th = "Écoutes", sh = "Dernière écoute :", oh = "Jamais", ah = "Supprimer", ih = "Retirer de Discogs", nh = "Retirer ce disque de Discogs ? Ses écoutes sont conservées.", rh = "Retour", lh = "Écouter quelque chose", ch = "Écouter autre chose", dh = "Redécouvrir quelque chose", mh = "Redécouvrir autre chose", ph = "Indiquer comme écouté", $h = "Écouté ✓", hh = "Jamais écouté", yh = "Voir le détail", fh = "Affiner le tirage", uh = "Étagère", gh = "Mode de rangement", vh = "Tous les comptes ensemble", bh = "Étagères", _h = "Une étagère réunit des styles et des genres Discogs. Un disque va sur la première étagère (numéro de priorité le plus bas) qui contient l'un de ses styles ; sinon, sur la première qui contient l'un de ses genres.", kh = "Avancé : modifier les étagères", Sh = "Rayons en option", wh = "Activez les rayons qui vous conviennent. Un disque quitte alors son genre pour le rayon qui lui va mieux.", Ah = "Revenir aux étagères d'origine", xh = "Remplacer vos étagères par celles d'origine ? Vos choix disque par disque sont conservés.", Ph = "Activée", Rh = "Nom", Th = "Genres Discogs (utilisés si aucun style ne correspond)", Nh = "Styles (séparés par des virgules, vérifiés en premier)", Dh = "Priorité", Ch = "Monter", zh = "Descendre", Eh = "Supprimer", jh = "Ajouter une étagère", Hh = "Nouvelle étagère", Fh = "{count, plural, one {# disque} other {# disques}}", Mh = "Enregistrer les étagères", Lh = "Étagères enregistrées.", Uh = "Styles sur aucune étagère", Gh = "Ajouter à…", Oh = "Ranger sur une autre étagère", Yh = "Rangé sous", Bh = "Nom de rangement", qh = "Trigramme", Vh = "Enregistrer", Wh = "Revenir au calcul automatique", Kh = "Les trois premières lettres du nom sous lequel le disque est rangé. Changez le nom et le trigramme suit ; ou saisissez le vôtre.", Ih = "Enregistré.", Zh = "Artistes", Jh = "Tous les artistes dans l'ordre des étagères, avec le trigramme écrit sur l'étagère. Corrigez un trigramme pour ranger un artiste ailleurs.", Qh = "{count, plural, one {# disque} other {# disques}}", Xh = "Automatique", ey = "Artiste", ty = "Genre", sy = "Style", oy = "Année", ay = "Disques", iy = "Jamais écoutés", ny = "Écoutes cette semaine", ry = "Écoutes ce mois-ci", ly = "Écoutes cette année", cy = "Écoutes au total", dy = "Disques les plus écoutés", my = "Artistes les plus écoutés", py = "Genres les plus écoutés", $y = "Compte", hy = "—", yy = "Une erreur est survenue", fy = "Synchroniser", uy = "Synchronisation…", gy = "Collection synchronisée. Ajoutés : {added} · Retirés : {removed}", vy = "Échec de la synchronisation :", by = {
  title: g$,
  tabCollection: v$,
  tabPick: b$,
  tabShelving: _$,
  tabStats: k$,
  search: S$,
  genreNonMusic: w$,
  genres: A$,
  styles: x$,
  owners: P$,
  formats: R$,
  decades: T$,
  noYear: N$,
  clearFilters: D$,
  filtersButton: C$,
  removeFilter: z$,
  viewCovers: E$,
  viewList: j$,
  edit: H$,
  label: F$,
  settings: M$,
  close: L$,
  clearSelection: U$,
  erase: G$,
  filterSearch: O$,
  noChoice: Y$,
  playedAt: B$,
  notPlayedDays: q$,
  records: V$,
  noRecords: W$,
  previous: K$,
  next: I$,
  owner: Z$,
  mediaCondition: J$,
  sleeveCondition: Q$,
  notes: X$,
  save: eh,
  plays: th,
  lastPlayed: sh,
  never: oh,
  deletePlay: ah,
  remove: ih,
  confirmRemove: nh,
  back: rh,
  pick: lh,
  reroll: ch,
  rediscover: dh,
  rediscoverAgain: mh,
  markPlayed: ph,
  played: $h,
  neverPlayed: hh,
  openDetails: yh,
  refine: fh,
  shelfPosition: uh,
  shelvingMode: gh,
  allAccounts: vh,
  familiesTitle: bh,
  familiesHelp: _h,
  familiesToggle: kh,
  rayonsTitle: Sh,
  rayonsHelp: wh,
  resetShelves: Ah,
  confirmReset: xh,
  familyEnabled: Ph,
  familyName: Rh,
  familyGenres: Th,
  familyStyles: Nh,
  familyPriority: Dh,
  familyUp: Ch,
  familyDown: zh,
  familyDelete: Eh,
  familyAdd: jh,
  familyNew: Hh,
  familyRecords: Fh,
  familiesSave: Mh,
  familiesSaved: Lh,
  familiesUnclassified: Uh,
  familiesAddTo: Gh,
  familyOverride: Oh,
  sortedUnder: Yh,
  sortName: Bh,
  sortTrigram: qh,
  sortSave: Vh,
  sortReset: Wh,
  sortHelp: Kh,
  sortSaved: Ih,
  artistsTitle: Zh,
  artistsHelp: Jh,
  artistRecords: Qh,
  familyAuto: Xh,
  modeArtist: ey,
  modeGenre: ty,
  modeStyle: sy,
  modeYear: oy,
  statsRecords: ay,
  statsNever: iy,
  statsWeek: ny,
  statsMonth: ry,
  statsYear: ly,
  statsTotal: cy,
  topRecords: dy,
  topArtists: my,
  topGenres: py,
  account: $y,
  none: hy,
  error: yy,
  sync: fy,
  syncing: uy,
  synced: gy,
  syncFailed: vy
}, _y = "Vinyl Library", ky = "Collezione", Sy = "Scelta", wy = "Scaffali", Ay = "Statistiche", xy = "Cerca titolo o artista", Py = "Altro", Ry = "Generi", Ty = "Stili", Ny = "Proprietari", Dy = "Formati", Cy = "Decenni", zy = "Senza anno", Ey = "Cancella filtri", jy = "Filtri", Hy = "Rimuovi", Fy = "Copertine", My = "Elenco", Ly = "Modifica", Uy = "Etichetta", Gy = "Impostazioni", Oy = "Chiudi", Yy = "Azzera", By = "Svuota il campo", qy = "Cerca…", Vy = "Niente da scegliere", Wy = "Ascoltato il (opzionale)", Ky = "Non ascoltato da (giorni)", Iy = "{count, plural, one {# disco} other {# dischi}}", Zy = "Nessun disco trovato.", Jy = "Precedente", Qy = "Successivo", Xy = "Proprietario", ef = "Condizione del disco", tf = "Condizione della copertina", sf = "Note", of = "Salva", af = "Ascolti", nf = "Ultimo ascolto:", rf = "Mai", lf = "Elimina", cf = "Rimuovi da Discogs", df = "Rimuovere questo disco da Discogs? I suoi ascolti vengono conservati.", mf = "Indietro", pf = "Ascolta qualcosa", $f = "Ascolta altro", hf = "Riscopri qualcosa", yf = "Riscopri altro", ff = "Segna come ascoltato", uf = "Ascoltato ✓", gf = "Mai ascoltato", vf = "Mostra i dettagli", bf = "Affina la scelta", _f = "Scaffale", kf = "Modalità di disposizione", Sf = "Tutti gli account insieme", wf = "Scaffali", Af = "Uno scaffale raccoglie stili e generi Discogs. Un disco va sul primo scaffale (numero di priorità più basso) che elenca uno dei suoi stili; se nessuno lo fa, sul primo scaffale che elenca uno dei suoi generi.", xf = "Avanzate: modifica gli scaffali", Pf = "Scaffali opzionali", Rf = "Attiva gli scaffali che vuoi. Un disco lascia così il suo genere per lo scaffale che gli si addice di più.", Tf = "Torna agli scaffali predefiniti", Nf = "Sostituire i tuoi scaffali con quelli predefiniti? Le scelte fatte disco per disco vengono conservate.", Df = "Attivo", Cf = "Nome", zf = "Generi Discogs (usati se nessuno stile corrisponde)", Ef = "Stili (separati da virgole, controllati per primi)", jf = "Priorità", Hf = "Sposta su", Ff = "Sposta giù", Mf = "Elimina", Lf = "Aggiungi uno scaffale", Uf = "Nuovo scaffale", Gf = "{count, plural, one {# disco} other {# dischi}}", Of = "Salva gli scaffali", Yf = "Scaffali salvati.", Bf = "Stili senza scaffale", qf = "Aggiungi a…", Vf = "Metti su un altro scaffale", Wf = "Archiviato sotto", Kf = "Nome di archiviazione", If = "Trigramma", Zf = "Salva", Jf = "Torna all'automatico", Qf = "Le prime tre lettere del nome sotto cui il disco è archiviato. Cambia il nome e il trigramma si adegua; oppure scrivi il tuo.", Xf = "Salvato.", eu = "Artisti", tu = "Tutti gli artisti nell'ordine degli scaffali, con il trigramma scritto sullo scaffale. Correggi un trigramma per archiviare un artista altrove.", su = "{count, plural, one {# disco} other {# dischi}}", ou = "Automatico", au = "Artista", iu = "Genere", nu = "Stile", ru = "Anno", lu = "Dischi", cu = "Mai ascoltati", du = "Ascolti questa settimana", mu = "Ascolti questo mese", pu = "Ascolti quest'anno", $u = "Ascolti in totale", hu = "Dischi più ascoltati", yu = "Artisti più ascoltati", fu = "Generi più ascoltati", uu = "Account", gu = "—", vu = "Qualcosa è andato storto", bu = "Sincronizza", _u = "Sincronizzazione…", ku = "Sincronizzato. Aggiunti: {added} · Rimossi: {removed}", Su = "Sincronizzazione non riuscita:", wu = {
  title: _y,
  tabCollection: ky,
  tabPick: Sy,
  tabShelving: wy,
  tabStats: Ay,
  search: xy,
  genreNonMusic: Py,
  genres: Ry,
  styles: Ty,
  owners: Ny,
  formats: Dy,
  decades: Cy,
  noYear: zy,
  clearFilters: Ey,
  filtersButton: jy,
  removeFilter: Hy,
  viewCovers: Fy,
  viewList: My,
  edit: Ly,
  label: Uy,
  settings: Gy,
  close: Oy,
  clearSelection: Yy,
  erase: By,
  filterSearch: qy,
  noChoice: Vy,
  playedAt: Wy,
  notPlayedDays: Ky,
  records: Iy,
  noRecords: Zy,
  previous: Jy,
  next: Qy,
  owner: Xy,
  mediaCondition: ef,
  sleeveCondition: tf,
  notes: sf,
  save: of,
  plays: af,
  lastPlayed: nf,
  never: rf,
  deletePlay: lf,
  remove: cf,
  confirmRemove: df,
  back: mf,
  pick: pf,
  reroll: $f,
  rediscover: hf,
  rediscoverAgain: yf,
  markPlayed: ff,
  played: uf,
  neverPlayed: gf,
  openDetails: vf,
  refine: bf,
  shelfPosition: _f,
  shelvingMode: kf,
  allAccounts: Sf,
  familiesTitle: wf,
  familiesHelp: Af,
  familiesToggle: xf,
  rayonsTitle: Pf,
  rayonsHelp: Rf,
  resetShelves: Tf,
  confirmReset: Nf,
  familyEnabled: Df,
  familyName: Cf,
  familyGenres: zf,
  familyStyles: Ef,
  familyPriority: jf,
  familyUp: Hf,
  familyDown: Ff,
  familyDelete: Mf,
  familyAdd: Lf,
  familyNew: Uf,
  familyRecords: Gf,
  familiesSave: Of,
  familiesSaved: Yf,
  familiesUnclassified: Bf,
  familiesAddTo: qf,
  familyOverride: Vf,
  sortedUnder: Wf,
  sortName: Kf,
  sortTrigram: If,
  sortSave: Zf,
  sortReset: Jf,
  sortHelp: Qf,
  sortSaved: Xf,
  artistsTitle: eu,
  artistsHelp: tu,
  artistRecords: su,
  familyAuto: ou,
  modeArtist: au,
  modeGenre: iu,
  modeStyle: nu,
  modeYear: ru,
  statsRecords: lu,
  statsNever: cu,
  statsWeek: du,
  statsMonth: mu,
  statsYear: pu,
  statsTotal: $u,
  topRecords: hu,
  topArtists: yu,
  topGenres: fu,
  account: uu,
  none: gu,
  error: vu,
  sync: bu,
  syncing: _u,
  synced: ku,
  syncFailed: Su
}, Au = "Vinyl Library", xu = "コレクション", Pu = "おまかせ", Ru = "棚割り", Tu = "統計", Nu = "タイトルまたはアーティストを検索", Du = "その他", Cu = "ジャンル", zu = "スタイル", Eu = "所有者", ju = "フォーマット", Hu = "年代", Fu = "年なし", Mu = "フィルターをクリア", Lu = "フィルター", Uu = "外す", Gu = "ジャケット", Ou = "リスト", Yu = "編集", Bu = "レーベル", qu = "設定", Vu = "閉じる", Wu = "選択を解除", Ku = "入力を消去", Iu = "検索…", Zu = "選択肢がありません", Ju = "再生日（任意）", Qu = "未再生の日数", Xu = "{count, plural, other {#枚}}", eg = "レコードが見つかりません。", tg = "前へ", sg = "次へ", og = "所有者", ag = "盤のコンディション", ig = "ジャケットのコンディション", ng = "メモ", rg = "保存", lg = "再生", cg = "最終再生：", dg = "なし", mg = "削除", pg = "Discogsから削除", $g = "このレコードをDiscogsから削除しますか？再生の記録は残ります。", hg = "戻る", yg = "何か聴く", fg = "別のを聴く", ug = "何か再発見", gg = "別のを再発見", vg = "再生済みにする", bg = "再生済み ✓", _g = "未再生", kg = "詳細を表示", Sg = "おまかせを絞り込む", wg = "棚", Ag = "棚割りモード", xg = "すべてのアカウントをまとめる", Pg = "棚", Rg = "棚はDiscogsのスタイルとジャンルをまとめたものです。レコードは、スタイルのどれかを含む最初の棚（優先度の番号が最も小さい棚）に入ります。該当する棚がなければ、ジャンルのどれかを含む最初の棚に入ります。", Tg = "詳細設定：棚を編集", Ng = "オプション棚", Dg = "使いたい棚をオンにしてください。レコードはジャンルの棚から、より合う棚に移ります。", Cg = "デフォルトの棚に戻す", zg = "棚をデフォルトのものに置き換えますか？レコードごとの設定は残ります。", Eg = "有効", jg = "名前", Hg = "Discogsのジャンル（合うスタイルがないときに使用）", Fg = "スタイル（カンマ区切り、最優先で判定）", Mg = "優先度", Lg = "上へ", Ug = "下へ", Gg = "削除", Og = "棚を追加", Yg = "新しい棚", Bg = "{count, plural, other {#枚}}", qg = "棚を保存", Vg = "棚を保存しました。", Wg = "どの棚にもないスタイル", Kg = "追加先…", Ig = "別の棚に入れる", Zg = "分類名", Jg = "分類に使う名前", Qg = "3文字コード", Xg = "保存", ev = "自動に戻す", tv = "レコードを分類する名前の最初の3文字です。名前を変えると3文字コードも変わります。自分で入力することもできます。", sv = "保存しました。", ov = "アーティスト", av = "すべてのアーティストを棚の順に表示します。棚に書かれている3文字コードも一緒に表示されます。3文字コードを直すと、アーティストを別の場所に分類できます。", iv = "{count, plural, other {#枚}}", nv = "自動", rv = "アーティスト", lv = "ジャンル", cv = "スタイル", dv = "年", mv = "レコード", pv = "未再生", $v = "今週の再生", hv = "今月の再生", yv = "今年の再生", fv = "再生の合計", uv = "よく聴くレコード", gv = "よく聴くアーティスト", vv = "よく聴くジャンル", bv = "アカウント", _v = "—", kv = "問題が発生しました", Sv = "同期", wv = "同期中…", Av = "同期しました。追加：{added} · 削除：{removed}", xv = "同期できませんでした：", Pv = {
  title: Au,
  tabCollection: xu,
  tabPick: Pu,
  tabShelving: Ru,
  tabStats: Tu,
  search: Nu,
  genreNonMusic: Du,
  genres: Cu,
  styles: zu,
  owners: Eu,
  formats: ju,
  decades: Hu,
  noYear: Fu,
  clearFilters: Mu,
  filtersButton: Lu,
  removeFilter: Uu,
  viewCovers: Gu,
  viewList: Ou,
  edit: Yu,
  label: Bu,
  settings: qu,
  close: Vu,
  clearSelection: Wu,
  erase: Ku,
  filterSearch: Iu,
  noChoice: Zu,
  playedAt: Ju,
  notPlayedDays: Qu,
  records: Xu,
  noRecords: eg,
  previous: tg,
  next: sg,
  owner: og,
  mediaCondition: ag,
  sleeveCondition: ig,
  notes: ng,
  save: rg,
  plays: lg,
  lastPlayed: cg,
  never: dg,
  deletePlay: mg,
  remove: pg,
  confirmRemove: $g,
  back: hg,
  pick: yg,
  reroll: fg,
  rediscover: ug,
  rediscoverAgain: gg,
  markPlayed: vg,
  played: bg,
  neverPlayed: _g,
  openDetails: kg,
  refine: Sg,
  shelfPosition: wg,
  shelvingMode: Ag,
  allAccounts: xg,
  familiesTitle: Pg,
  familiesHelp: Rg,
  familiesToggle: Tg,
  rayonsTitle: Ng,
  rayonsHelp: Dg,
  resetShelves: Cg,
  confirmReset: zg,
  familyEnabled: Eg,
  familyName: jg,
  familyGenres: Hg,
  familyStyles: Fg,
  familyPriority: Mg,
  familyUp: Lg,
  familyDown: Ug,
  familyDelete: Gg,
  familyAdd: Og,
  familyNew: Yg,
  familyRecords: Bg,
  familiesSave: qg,
  familiesSaved: Vg,
  familiesUnclassified: Wg,
  familiesAddTo: Kg,
  familyOverride: Ig,
  sortedUnder: Zg,
  sortName: Jg,
  sortTrigram: Qg,
  sortSave: Xg,
  sortReset: ev,
  sortHelp: tv,
  sortSaved: sv,
  artistsTitle: ov,
  artistsHelp: av,
  artistRecords: iv,
  familyAuto: nv,
  modeArtist: rv,
  modeGenre: lv,
  modeStyle: cv,
  modeYear: dv,
  statsRecords: mv,
  statsNever: pv,
  statsWeek: $v,
  statsMonth: hv,
  statsYear: yv,
  statsTotal: fv,
  topRecords: uv,
  topArtists: gv,
  topGenres: vv,
  account: bv,
  none: _v,
  error: kv,
  sync: Sv,
  syncing: wv,
  synced: Av,
  syncFailed: xv
}, Rv = "Vinyl Library", Tv = "Samling", Nv = "Velg", Dv = "Hyller", Cv = "Statistikk", zv = "Søk etter tittel eller artist", Ev = "Annet", jv = "Sjangere", Hv = "Stiler", Fv = "Eiere", Mv = "Formater", Lv = "Tiår", Uv = "Uten år", Gv = "Fjern filtre", Ov = "Filtre", Yv = "Fjern", Bv = "Omslag", qv = "Liste", Vv = "Rediger", Wv = "Plateselskap", Kv = "Innstillinger", Iv = "Lukk", Zv = "Tøm", Jv = "Tøm feltet", Qv = "Søk…", Xv = "Ingenting her", eb = "Spilt den (valgfritt)", tb = "Ikke spilt på (dager)", sb = "{count, plural, one {# plate} other {# plater}}", ob = "Ingen plater funnet.", ab = "Forrige", ib = "Neste", nb = "Eier", rb = "Tilstand, plate", lb = "Tilstand, omslag", cb = "Notater", db = "Lagre", mb = "Avspillinger", pb = "Sist spilt:", $b = "Aldri", hb = "Slett", yb = "Fjern fra Discogs", fb = "Fjerne denne platen fra Discogs? Avspillingene beholdes.", ub = "Tilbake", gb = "Spill noe", vb = "Spill noe annet", bb = "Gjenoppdag noe", _b = "Gjenoppdag noe annet", kb = "Merk som spilt", Sb = "Spilt ✓", wb = "Aldri spilt", Ab = "Vis detaljer", xb = "Begrens valget", Pb = "Hylle", Rb = "Hyllemodus", Tb = "Alle kontoer samlet", Nb = "Hyller", Db = "En hylle samler Discogs-stiler og -sjangere. En plate havner på den første hyllen (laveste prioritetsnummer) som har en av stilene dens. Hvis ingen har det, havner den på den første hyllen som har en av sjangrene dens.", Cb = "Avansert: rediger hyllene", zb = "Valgfrie hyller", Eb = "Slå på hyllene du vil ha. En plate forlater da sjangeren sin for hyllen som passer bedre.", jb = "Tilbake til standardhyllene", Hb = "Erstatte hyllene dine med standardhyllene? Valgene dine for enkeltplater beholdes.", Fb = "På", Mb = "Navn", Lb = "Discogs-sjangere (brukes når ingen stil passer)", Ub = "Stiler (kommaseparert, sjekkes først)", Gb = "Prioritet", Ob = "Flytt opp", Yb = "Flytt ned", Bb = "Slett", qb = "Legg til en hylle", Vb = "Ny hylle", Wb = "{count, plural, one {# plate} other {# plater}}", Kb = "Lagre hyllene", Ib = "Hyllene er lagret.", Zb = "Stiler uten hylle", Jb = "Legg til i…", Qb = "Legg på en annen hylle", Xb = "Sortert under", e_ = "Navn å sortere under", t_ = "Trigram", s_ = "Lagre", o_ = "Tilbake til automatisk", a_ = "De tre første bokstavene i navnet platen er sortert under. Endre navnet, så følger trigrammet med, eller skriv inn ditt eget.", i_ = "Lagret.", n_ = "Artister", r_ = "Alle artister i hyllerekkefølge, med trigrammet som står på hyllen. Rett et trigram for å sortere en artist et annet sted.", l_ = "{count, plural, one {# plate} other {# plater}}", c_ = "Automatisk", d_ = "Artist", m_ = "Sjanger", p_ = "Stil", $_ = "År", h_ = "Plater", y_ = "Aldri spilt", f_ = "Avspillinger denne uken", u_ = "Avspillinger denne måneden", g_ = "Avspillinger i år", v_ = "Avspillinger totalt", b_ = "Mest spilte plater", __ = "Mest spilte artister", k_ = "Mest spilte sjangere", S_ = "Konto", w_ = "—", A_ = "Noe gikk galt", x_ = "Synkroniser", P_ = "Synkroniserer…", R_ = "Synkronisert. Lagt til: {added} · Fjernet: {removed}", T_ = "Kunne ikke synkronisere:", N_ = {
  title: Rv,
  tabCollection: Tv,
  tabPick: Nv,
  tabShelving: Dv,
  tabStats: Cv,
  search: zv,
  genreNonMusic: Ev,
  genres: jv,
  styles: Hv,
  owners: Fv,
  formats: Mv,
  decades: Lv,
  noYear: Uv,
  clearFilters: Gv,
  filtersButton: Ov,
  removeFilter: Yv,
  viewCovers: Bv,
  viewList: qv,
  edit: Vv,
  label: Wv,
  settings: Kv,
  close: Iv,
  clearSelection: Zv,
  erase: Jv,
  filterSearch: Qv,
  noChoice: Xv,
  playedAt: eb,
  notPlayedDays: tb,
  records: sb,
  noRecords: ob,
  previous: ab,
  next: ib,
  owner: nb,
  mediaCondition: rb,
  sleeveCondition: lb,
  notes: cb,
  save: db,
  plays: mb,
  lastPlayed: pb,
  never: $b,
  deletePlay: hb,
  remove: yb,
  confirmRemove: fb,
  back: ub,
  pick: gb,
  reroll: vb,
  rediscover: bb,
  rediscoverAgain: _b,
  markPlayed: kb,
  played: Sb,
  neverPlayed: wb,
  openDetails: Ab,
  refine: xb,
  shelfPosition: Pb,
  shelvingMode: Rb,
  allAccounts: Tb,
  familiesTitle: Nb,
  familiesHelp: Db,
  familiesToggle: Cb,
  rayonsTitle: zb,
  rayonsHelp: Eb,
  resetShelves: jb,
  confirmReset: Hb,
  familyEnabled: Fb,
  familyName: Mb,
  familyGenres: Lb,
  familyStyles: Ub,
  familyPriority: Gb,
  familyUp: Ob,
  familyDown: Yb,
  familyDelete: Bb,
  familyAdd: qb,
  familyNew: Vb,
  familyRecords: Wb,
  familiesSave: Kb,
  familiesSaved: Ib,
  familiesUnclassified: Zb,
  familiesAddTo: Jb,
  familyOverride: Qb,
  sortedUnder: Xb,
  sortName: e_,
  sortTrigram: t_,
  sortSave: s_,
  sortReset: o_,
  sortHelp: a_,
  sortSaved: i_,
  artistsTitle: n_,
  artistsHelp: r_,
  artistRecords: l_,
  familyAuto: c_,
  modeArtist: d_,
  modeGenre: m_,
  modeStyle: p_,
  modeYear: $_,
  statsRecords: h_,
  statsNever: y_,
  statsWeek: f_,
  statsMonth: u_,
  statsYear: g_,
  statsTotal: v_,
  topRecords: b_,
  topArtists: __,
  topGenres: k_,
  account: S_,
  none: w_,
  error: A_,
  sync: x_,
  syncing: P_,
  synced: R_,
  syncFailed: T_
}, D_ = "Vinyl Library", C_ = "Collectie", z_ = "Keuze", E_ = "Indeling", j_ = "Statistieken", H_ = "Zoek op titel of artiest", F_ = "Overig", M_ = "Genres", L_ = "Stijlen", U_ = "Eigenaren", G_ = "Formaten", O_ = "Decennia", Y_ = "Geen jaar", B_ = "Filters wissen", q_ = "Filters", V_ = "Verwijderen", W_ = "Hoezen", K_ = "Lijst", I_ = "Bewerken", Z_ = "Label", J_ = "Instellingen", Q_ = "Sluiten", X_ = "Wissen", ek = "Veld leegmaken", tk = "Zoeken…", sk = "Niets te kiezen", ok = "Gedraaid op (optioneel)", ak = "Niet gedraaid sinds (dagen)", ik = "{count, plural, one {# plaat} other {# platen}}", nk = "Geen platen gevonden.", rk = "Vorige", lk = "Volgende", ck = "Eigenaar", dk = "Conditie van de plaat", mk = "Conditie van de hoes", pk = "Notities", $k = "Opslaan", hk = "Draaibeurten", yk = "Laatst gedraaid:", fk = "Nooit", uk = "Verwijderen", gk = "Verwijderen uit Discogs", vk = "Deze plaat uit Discogs verwijderen? De draaibeurten blijven bewaard.", bk = "Terug", _k = "Draai iets", kk = "Draai iets anders", Sk = "Herontdek iets", wk = "Herontdek iets anders", Ak = "Markeer als gedraaid", xk = "Gedraaid ✓", Pk = "Nooit gedraaid", Rk = "Toon de details", Tk = "Keuze verfijnen", Nk = "Plank", Dk = "Indelingsmodus", Ck = "Alle accounts samen", zk = "Planken", Ek = "Een plank bundelt Discogs-stijlen en -genres. Een plaat komt op de eerste plank (laagste prioriteitsnummer) die een van haar stijlen bevat; is er geen, dan op de eerste plank die een van haar genres bevat.", jk = "Geavanceerd: planken bewerken", Hk = "Optionele planken", Fk = "Zet de planken aan die je wilt. Een plaat verlaat dan haar genre voor de plank die beter bij haar past.", Mk = "Terug naar de standaardplanken", Lk = "Je planken vervangen door de standaardplanken? Je keuzes per plaat blijven bewaard.", Uk = "Ingeschakeld", Gk = "Naam", Ok = "Discogs-genres (gebruikt als geen stijl past)", Yk = "Stijlen (gescheiden door komma's, eerst gecontroleerd)", Bk = "Prioriteit", qk = "Omhoog", Vk = "Omlaag", Wk = "Verwijderen", Kk = "Plank toevoegen", Ik = "Nieuwe plank", Zk = "{count, plural, one {# plaat} other {# platen}}", Jk = "Planken opslaan", Qk = "Planken opgeslagen.", Xk = "Stijlen zonder plank", eS = "Toevoegen aan…", tS = "Op een andere plank zetten", sS = "Gesorteerd onder", oS = "Sorteernaam", aS = "Lettercode", iS = "Opslaan", nS = "Terug naar automatisch", rS = "De eerste drie letters van de naam waaronder de plaat is gesorteerd. Pas de naam aan en de lettercode volgt vanzelf; of typ er zelf een.", lS = "Opgeslagen.", cS = "Artiesten", dS = "Alle artiesten in plankvolgorde, met de lettercode die op de plank staat. Corrigeer een lettercode om een artiest elders te sorteren.", mS = "{count, plural, one {# plaat} other {# platen}}", pS = "Automatisch", $S = "Artiest", hS = "Genre", yS = "Stijl", fS = "Jaar", uS = "Platen", gS = "Nooit gedraaid", vS = "Draaibeurten deze week", bS = "Draaibeurten deze maand", _S = "Draaibeurten dit jaar", kS = "Draaibeurten in totaal", SS = "Topplaten", wS = "Topartiesten", AS = "Topgenres", xS = "Account", PS = "—", RS = "Er ging iets mis", TS = "Synchroniseren", NS = "Bezig met synchroniseren…", DS = "Gesynchroniseerd. Toegevoegd: {added} · Verwijderd: {removed}", CS = "Synchroniseren mislukt:", zS = {
  title: D_,
  tabCollection: C_,
  tabPick: z_,
  tabShelving: E_,
  tabStats: j_,
  search: H_,
  genreNonMusic: F_,
  genres: M_,
  styles: L_,
  owners: U_,
  formats: G_,
  decades: O_,
  noYear: Y_,
  clearFilters: B_,
  filtersButton: q_,
  removeFilter: V_,
  viewCovers: W_,
  viewList: K_,
  edit: I_,
  label: Z_,
  settings: J_,
  close: Q_,
  clearSelection: X_,
  erase: ek,
  filterSearch: tk,
  noChoice: sk,
  playedAt: ok,
  notPlayedDays: ak,
  records: ik,
  noRecords: nk,
  previous: rk,
  next: lk,
  owner: ck,
  mediaCondition: dk,
  sleeveCondition: mk,
  notes: pk,
  save: $k,
  plays: hk,
  lastPlayed: yk,
  never: fk,
  deletePlay: uk,
  remove: gk,
  confirmRemove: vk,
  back: bk,
  pick: _k,
  reroll: kk,
  rediscover: Sk,
  rediscoverAgain: wk,
  markPlayed: Ak,
  played: xk,
  neverPlayed: Pk,
  openDetails: Rk,
  refine: Tk,
  shelfPosition: Nk,
  shelvingMode: Dk,
  allAccounts: Ck,
  familiesTitle: zk,
  familiesHelp: Ek,
  familiesToggle: jk,
  rayonsTitle: Hk,
  rayonsHelp: Fk,
  resetShelves: Mk,
  confirmReset: Lk,
  familyEnabled: Uk,
  familyName: Gk,
  familyGenres: Ok,
  familyStyles: Yk,
  familyPriority: Bk,
  familyUp: qk,
  familyDown: Vk,
  familyDelete: Wk,
  familyAdd: Kk,
  familyNew: Ik,
  familyRecords: Zk,
  familiesSave: Jk,
  familiesSaved: Qk,
  familiesUnclassified: Xk,
  familiesAddTo: eS,
  familyOverride: tS,
  sortedUnder: sS,
  sortName: oS,
  sortTrigram: aS,
  sortSave: iS,
  sortReset: nS,
  sortHelp: rS,
  sortSaved: lS,
  artistsTitle: cS,
  artistsHelp: dS,
  artistRecords: mS,
  familyAuto: pS,
  modeArtist: $S,
  modeGenre: hS,
  modeStyle: yS,
  modeYear: fS,
  statsRecords: uS,
  statsNever: gS,
  statsWeek: vS,
  statsMonth: bS,
  statsYear: _S,
  statsTotal: kS,
  topRecords: SS,
  topArtists: wS,
  topGenres: AS,
  account: xS,
  none: PS,
  error: RS,
  sync: TS,
  syncing: NS,
  synced: DS,
  syncFailed: CS
}, ES = "Vinyl Library", jS = "Kolekcja", HS = "Losowanie", FS = "Ułożenie", MS = "Statystyki", LS = "Szukaj tytułu lub wykonawcy", US = "Inne", GS = "Gatunki", OS = "Style", YS = "Właściciele", BS = "Formaty", qS = "Dekady", VS = "Bez roku", WS = "Wyczyść filtry", KS = "Filtry", IS = "Usuń", ZS = "Okładki", JS = "Lista", QS = "Edytuj", XS = "Wytwórnia", ew = "Ustawienia", tw = "Zamknij", sw = "Wyczyść", ow = "Wyczyść pole", aw = "Szukaj…", iw = "Nic tu nie ma", nw = "Odtworzona dnia (opcjonalnie)", rw = "Nie odtwarzana od (dni)", lw = "{count, plural, one {# płyta} few {# płyty} many {# płyt} other {# płyty}}", cw = "Nie znaleziono żadnej płyty.", dw = "Poprzednia", mw = "Następna", pw = "Właściciel", $w = "Stan nośnika", hw = "Stan okładki", yw = "Notatki", fw = "Zapisz", uw = "Odtworzenia", gw = "Ostatnie odtworzenie:", vw = "Nigdy", bw = "Usuń", _w = "Usuń z Discogs", kw = "Usunąć tę płytę z Discogs? Jej odtworzenia zostaną zachowane.", Sw = "Wstecz", ww = "Zagraj coś", Aw = "Zagraj coś innego", xw = "Odkryj coś na nowo", Pw = "Odkryj coś innego na nowo", Rw = "Oznacz jako odtworzoną", Tw = "Odtworzona ✓", Nw = "Nigdy nie odtwarzana", Dw = "Pokaż szczegóły", Cw = "Doprecyzuj losowanie", zw = "Półka", Ew = "Tryb ułożenia", jw = "Wszystkie konta razem", Hw = "Półki", Fw = "Półka zbiera style i gatunki Discogs. Płyta trafia na pierwszą półkę (o najniższym numerze priorytetu), która wymienia jeden z jej stylów; jeśli żadna nie wymienia, na pierwszą półkę, która wymienia jeden z jej gatunków.", Mw = "Zaawansowane: edytuj półki", Lw = "Półki opcjonalne", Uw = "Włącz półki, które chcesz mieć. Płyta opuści wtedy swój gatunek i trafi na półkę, która pasuje do niej lepiej.", Gw = "Wróć do domyślnych półek", Ow = "Zastąpić Twoje półki domyślnymi? Twoje wybory dla poszczególnych płyt zostaną zachowane.", Yw = "Włączona", Bw = "Nazwa", qw = "Gatunki Discogs (gdy żaden styl nie pasuje)", Vw = "Style (oddzielone przecinkami, sprawdzane najpierw)", Ww = "Priorytet", Kw = "Przesuń w górę", Iw = "Przesuń w dół", Zw = "Usuń", Jw = "Dodaj półkę", Qw = "Nowa półka", Xw = "{count, plural, one {# płyta} few {# płyty} many {# płyt} other {# płyty}}", eA = "Zapisz półki", tA = "Zapisano półki.", sA = "Style bez półki", oA = "Dodaj do…", aA = "Przenieś na inną półkę", iA = "Ułożona pod", nA = "Nazwa do ułożenia", rA = "Trygram", lA = "Zapisz", cA = "Wróć do automatycznego", dA = "Pierwsze trzy litery nazwy, pod którą ułożona jest płyta. Zmień nazwę, a trygram zmieni się razem z nią; albo wpisz własny.", mA = "Zapisano.", pA = "Wykonawcy", $A = "Wszyscy wykonawcy w kolejności na półkach, z trygramem zapisanym na półce. Popraw trygram, aby ułożyć wykonawcę gdzie indziej.", hA = "{count, plural, one {# płyta} few {# płyty} many {# płyt} other {# płyty}}", yA = "Automatycznie", fA = "Wykonawca", uA = "Gatunek", gA = "Styl", vA = "Rok", bA = "Płyty", _A = "Nigdy nie odtwarzane", kA = "Odtworzenia w tym tygodniu", SA = "Odtworzenia w tym miesiącu", wA = "Odtworzenia w tym roku", AA = "Odtworzenia łącznie", xA = "Najczęściej odtwarzane płyty", PA = "Najczęstsi wykonawcy", RA = "Najczęstsze gatunki", TA = "Konto", NA = "—", DA = "Coś poszło nie tak", CA = "Synchronizuj", zA = "Synchronizowanie…", EA = "Zsynchronizowano. Dodane: {added} · Usunięte: {removed}", jA = "Nie udało się zsynchronizować:", HA = {
  title: ES,
  tabCollection: jS,
  tabPick: HS,
  tabShelving: FS,
  tabStats: MS,
  search: LS,
  genreNonMusic: US,
  genres: GS,
  styles: OS,
  owners: YS,
  formats: BS,
  decades: qS,
  noYear: VS,
  clearFilters: WS,
  filtersButton: KS,
  removeFilter: IS,
  viewCovers: ZS,
  viewList: JS,
  edit: QS,
  label: XS,
  settings: ew,
  close: tw,
  clearSelection: sw,
  erase: ow,
  filterSearch: aw,
  noChoice: iw,
  playedAt: nw,
  notPlayedDays: rw,
  records: lw,
  noRecords: cw,
  previous: dw,
  next: mw,
  owner: pw,
  mediaCondition: $w,
  sleeveCondition: hw,
  notes: yw,
  save: fw,
  plays: uw,
  lastPlayed: gw,
  never: vw,
  deletePlay: bw,
  remove: _w,
  confirmRemove: kw,
  back: Sw,
  pick: ww,
  reroll: Aw,
  rediscover: xw,
  rediscoverAgain: Pw,
  markPlayed: Rw,
  played: Tw,
  neverPlayed: Nw,
  openDetails: Dw,
  refine: Cw,
  shelfPosition: zw,
  shelvingMode: Ew,
  allAccounts: jw,
  familiesTitle: Hw,
  familiesHelp: Fw,
  familiesToggle: Mw,
  rayonsTitle: Lw,
  rayonsHelp: Uw,
  resetShelves: Gw,
  confirmReset: Ow,
  familyEnabled: Yw,
  familyName: Bw,
  familyGenres: qw,
  familyStyles: Vw,
  familyPriority: Ww,
  familyUp: Kw,
  familyDown: Iw,
  familyDelete: Zw,
  familyAdd: Jw,
  familyNew: Qw,
  familyRecords: Xw,
  familiesSave: eA,
  familiesSaved: tA,
  familiesUnclassified: sA,
  familiesAddTo: oA,
  familyOverride: aA,
  sortedUnder: iA,
  sortName: nA,
  sortTrigram: rA,
  sortSave: lA,
  sortReset: cA,
  sortHelp: dA,
  sortSaved: mA,
  artistsTitle: pA,
  artistsHelp: $A,
  artistRecords: hA,
  familyAuto: yA,
  modeArtist: fA,
  modeGenre: uA,
  modeStyle: gA,
  modeYear: vA,
  statsRecords: bA,
  statsNever: _A,
  statsWeek: kA,
  statsMonth: SA,
  statsYear: wA,
  statsTotal: AA,
  topRecords: xA,
  topArtists: PA,
  topGenres: RA,
  account: TA,
  none: NA,
  error: DA,
  sync: CA,
  syncing: zA,
  synced: EA,
  syncFailed: jA
}, FA = "Vinyl Library", MA = "Coleção", LA = "Sorteio", UA = "Organização", GA = "Estatísticas", OA = "Pesquisar título ou artista", YA = "Outros", BA = "Gêneros", qA = "Estilos", VA = "Proprietários", WA = "Formatos", KA = "Décadas", IA = "Sem ano", ZA = "Limpar filtros", JA = "Filtros", QA = "Remover", XA = "Capas", ex = "Lista", tx = "Editar", sx = "Selo", ox = "Configurações", ax = "Fechar", ix = "Limpar", nx = "Limpar o campo", rx = "Pesquisar…", lx = "Nada para escolher", cx = "Ouvido em (opcional)", dx = "Não ouvido há (dias)", mx = "{count, plural, one {# disco} other {# discos}}", px = "Nenhum disco encontrado.", $x = "Anterior", hx = "Próximo", yx = "Proprietário", fx = "Condição do disco", ux = "Condição da capa", gx = "Notas", vx = "Salvar", bx = "Audições", _x = "Última audição:", kx = "Nunca", Sx = "Excluir", wx = "Remover do Discogs", Ax = "Remover este disco do Discogs? As audições dele são mantidas.", xx = "Voltar", Px = "Ouvir algo", Rx = "Ouvir outra coisa", Tx = "Redescobrir algo", Nx = "Redescobrir outra coisa", Dx = "Marcar como ouvido", Cx = "Ouvido ✓", zx = "Nunca ouvido", Ex = "Ver detalhes", jx = "Refinar o sorteio", Hx = "Prateleira", Fx = "Modo de organização", Mx = "Todas as contas juntas", Lx = "Prateleiras", Ux = "Uma prateleira reúne estilos e gêneros do Discogs. Um disco vai para a primeira prateleira (menor número de prioridade) que lista um dos seus estilos; se nenhuma listar, vai para a primeira que listar um dos seus gêneros.", Gx = "Avançado: editar as prateleiras", Ox = "Prateleiras opcionais", Yx = "Ative as prateleiras que quiser. Um disco então sai do seu gênero e vai para a prateleira que combina melhor com ele.", Bx = "Voltar às prateleiras padrão", qx = "Substituir suas prateleiras pelas padrão? Suas escolhas disco a disco são mantidas.", Vx = "Ativada", Wx = "Nome", Kx = "Gêneros do Discogs (usados quando nenhum estilo corresponde)", Ix = "Estilos (separados por vírgulas, verificados primeiro)", Zx = "Prioridade", Jx = "Subir", Qx = "Descer", Xx = "Excluir", eP = "Adicionar uma prateleira", tP = "Nova prateleira", sP = "{count, plural, one {# disco} other {# discos}}", oP = "Salvar as prateleiras", aP = "Prateleiras salvas.", iP = "Estilos sem prateleira", nP = "Adicionar a…", rP = "Colocar em outra prateleira", lP = "Arquivado em", cP = "Nome para arquivar", dP = "Trigrama", mP = "Salvar", pP = "Voltar ao automático", $P = "As três primeiras letras do nome sob o qual o disco é arquivado. Mude o nome e o trigrama acompanha; ou digite o seu.", hP = "Salvo.", yP = "Artistas", fP = "Todos os artistas na ordem das prateleiras, com o trigrama escrito na prateleira. Corrija um trigrama para arquivar um artista em outro lugar.", uP = "{count, plural, one {# disco} other {# discos}}", gP = "Automática", vP = "Artista", bP = "Gênero", _P = "Estilo", kP = "Ano", SP = "Discos", wP = "Nunca ouvidos", AP = "Audições esta semana", xP = "Audições este mês", PP = "Audições este ano", RP = "Audições no total", TP = "Discos mais ouvidos", NP = "Artistas mais ouvidos", DP = "Gêneros mais ouvidos", CP = "Conta", zP = "—", EP = "Algo deu errado", jP = "Sincronizar", HP = "Sincronizando…", FP = "Sincronizado. Adicionados: {added} · Removidos: {removed}", MP = "Falha ao sincronizar:", LP = {
  title: FA,
  tabCollection: MA,
  tabPick: LA,
  tabShelving: UA,
  tabStats: GA,
  search: OA,
  genreNonMusic: YA,
  genres: BA,
  styles: qA,
  owners: VA,
  formats: WA,
  decades: KA,
  noYear: IA,
  clearFilters: ZA,
  filtersButton: JA,
  removeFilter: QA,
  viewCovers: XA,
  viewList: ex,
  edit: tx,
  label: sx,
  settings: ox,
  close: ax,
  clearSelection: ix,
  erase: nx,
  filterSearch: rx,
  noChoice: lx,
  playedAt: cx,
  notPlayedDays: dx,
  records: mx,
  noRecords: px,
  previous: $x,
  next: hx,
  owner: yx,
  mediaCondition: fx,
  sleeveCondition: ux,
  notes: gx,
  save: vx,
  plays: bx,
  lastPlayed: _x,
  never: kx,
  deletePlay: Sx,
  remove: wx,
  confirmRemove: Ax,
  back: xx,
  pick: Px,
  reroll: Rx,
  rediscover: Tx,
  rediscoverAgain: Nx,
  markPlayed: Dx,
  played: Cx,
  neverPlayed: zx,
  openDetails: Ex,
  refine: jx,
  shelfPosition: Hx,
  shelvingMode: Fx,
  allAccounts: Mx,
  familiesTitle: Lx,
  familiesHelp: Ux,
  familiesToggle: Gx,
  rayonsTitle: Ox,
  rayonsHelp: Yx,
  resetShelves: Bx,
  confirmReset: qx,
  familyEnabled: Vx,
  familyName: Wx,
  familyGenres: Kx,
  familyStyles: Ix,
  familyPriority: Zx,
  familyUp: Jx,
  familyDown: Qx,
  familyDelete: Xx,
  familyAdd: eP,
  familyNew: tP,
  familyRecords: sP,
  familiesSave: oP,
  familiesSaved: aP,
  familiesUnclassified: iP,
  familiesAddTo: nP,
  familyOverride: rP,
  sortedUnder: lP,
  sortName: cP,
  sortTrigram: dP,
  sortSave: mP,
  sortReset: pP,
  sortHelp: $P,
  sortSaved: hP,
  artistsTitle: yP,
  artistsHelp: fP,
  artistRecords: uP,
  familyAuto: gP,
  modeArtist: vP,
  modeGenre: bP,
  modeStyle: _P,
  modeYear: kP,
  statsRecords: SP,
  statsNever: wP,
  statsWeek: AP,
  statsMonth: xP,
  statsYear: PP,
  statsTotal: RP,
  topRecords: TP,
  topArtists: NP,
  topGenres: DP,
  account: CP,
  none: zP,
  error: EP,
  sync: jP,
  syncing: HP,
  synced: FP,
  syncFailed: MP
}, UP = "Vinyl Library", GP = "Коллекция", OP = "Выбор", YP = "Расстановка", BP = "Статистика", qP = "Поиск по названию или исполнителю", VP = "Другое", WP = "Жанры", KP = "Стили", IP = "Владельцы", ZP = "Форматы", JP = "Десятилетия", QP = "Без года", XP = "Сбросить фильтры", eR = "Фильтры", tR = "Убрать", sR = "Обложки", oR = "Список", aR = "Изменить", iR = "Лейбл", nR = "Настройки", rR = "Закрыть", lR = "Снять все", cR = "Очистить поле", dR = "Поиск…", mR = "Выбирать не из чего", pR = "Дата прослушивания (необязательно)", $R = "Не прослушана (дней)", hR = "{count, plural, one {# пластинка} few {# пластинки} many {# пластинок} other {# пластинки}}", yR = "Пластинки не найдены.", fR = "Назад", uR = "Далее", gR = "Владелец", vR = "Состояние диска", bR = "Состояние конверта", _R = "Заметки", kR = "Сохранить", SR = "Прослушивания", wR = "Последнее прослушивание:", AR = "Никогда", xR = "Удалить", PR = "Удалить из Discogs", RR = "Удалить эту пластинку из Discogs? Её прослушивания сохранятся.", TR = "Назад", NR = "Поставить что-нибудь", DR = "Поставить что-то другое", CR = "Переоткрыть что-нибудь", zR = "Переоткрыть что-то другое", ER = "Отметить как прослушанную", jR = "Прослушана ✓", HR = "Не прослушивалась", FR = "Показать подробности", MR = "Уточнить выбор", LR = "Полка", UR = "Режим расстановки", GR = "Все аккаунты вместе", OR = "Полки", YR = "Полка объединяет стили и жанры Discogs. Пластинка попадает на первую полку (с наименьшим номером приоритета), в которой указан один из её стилей; если такой нет, то на первую полку, в которой указан один из её жанров.", BR = "Дополнительно: изменить полки", qR = "Дополнительные полки", VR = "Включите нужные вам полки. Тогда пластинка уйдёт из своего жанра на полку, которая подходит ей лучше.", WR = "Вернуть стандартные полки", KR = "Заменить ваши полки стандартными? Ваш выбор для отдельных пластинок сохранится.", IR = "Включена", ZR = "Название", JR = "Жанры Discogs (если ни один стиль не подходит)", QR = "Стили (через запятую, проверяются первыми)", XR = "Приоритет", e0 = "Выше", t0 = "Ниже", s0 = "Удалить", o0 = "Добавить полку", a0 = "Новая полка", i0 = "{count, plural, one {# пластинка} few {# пластинки} many {# пластинок} other {# пластинки}}", n0 = "Сохранить полки", r0 = "Полки сохранены.", l0 = "Стили без полки", c0 = "Добавить на…", d0 = "Поставить на другую полку", m0 = "Расставлено как", p0 = "Имя для расстановки", $0 = "Триграмма", h0 = "Сохранить", y0 = "Вернуть автоматически", f0 = "Первые три буквы имени, под которым расставлена пластинка. Измените имя, и триграмма изменится вслед за ним, или введите свою.", u0 = "Сохранено.", g0 = "Исполнители", v0 = "Все исполнители в порядке расстановки, с триграммой, указанной на полке. Измените триграмму, чтобы поставить исполнителя в другое место.", b0 = "{count, plural, one {# пластинка} few {# пластинки} many {# пластинок} other {# пластинки}}", _0 = "Автоматически", k0 = "Исполнитель", S0 = "Жанр", w0 = "Стиль", A0 = "Год", x0 = "Пластинки", P0 = "Не прослушаны", R0 = "Прослушиваний за неделю", T0 = "Прослушиваний за месяц", N0 = "Прослушиваний за год", D0 = "Прослушиваний всего", C0 = "Лучшие пластинки", z0 = "Лучшие исполнители", E0 = "Лучшие жанры", j0 = "Аккаунт", H0 = "—", F0 = "Что-то пошло не так", M0 = "Синхронизировать", L0 = "Синхронизация…", U0 = "Синхронизировано. Добавлено: {added} · Удалено: {removed}", G0 = "Не удалось синхронизировать:", O0 = {
  title: UP,
  tabCollection: GP,
  tabPick: OP,
  tabShelving: YP,
  tabStats: BP,
  search: qP,
  genreNonMusic: VP,
  genres: WP,
  styles: KP,
  owners: IP,
  formats: ZP,
  decades: JP,
  noYear: QP,
  clearFilters: XP,
  filtersButton: eR,
  removeFilter: tR,
  viewCovers: sR,
  viewList: oR,
  edit: aR,
  label: iR,
  settings: nR,
  close: rR,
  clearSelection: lR,
  erase: cR,
  filterSearch: dR,
  noChoice: mR,
  playedAt: pR,
  notPlayedDays: $R,
  records: hR,
  noRecords: yR,
  previous: fR,
  next: uR,
  owner: gR,
  mediaCondition: vR,
  sleeveCondition: bR,
  notes: _R,
  save: kR,
  plays: SR,
  lastPlayed: wR,
  never: AR,
  deletePlay: xR,
  remove: PR,
  confirmRemove: RR,
  back: TR,
  pick: NR,
  reroll: DR,
  rediscover: CR,
  rediscoverAgain: zR,
  markPlayed: ER,
  played: jR,
  neverPlayed: HR,
  openDetails: FR,
  refine: MR,
  shelfPosition: LR,
  shelvingMode: UR,
  allAccounts: GR,
  familiesTitle: OR,
  familiesHelp: YR,
  familiesToggle: BR,
  rayonsTitle: qR,
  rayonsHelp: VR,
  resetShelves: WR,
  confirmReset: KR,
  familyEnabled: IR,
  familyName: ZR,
  familyGenres: JR,
  familyStyles: QR,
  familyPriority: XR,
  familyUp: e0,
  familyDown: t0,
  familyDelete: s0,
  familyAdd: o0,
  familyNew: a0,
  familyRecords: i0,
  familiesSave: n0,
  familiesSaved: r0,
  familiesUnclassified: l0,
  familiesAddTo: c0,
  familyOverride: d0,
  sortedUnder: m0,
  sortName: p0,
  sortTrigram: $0,
  sortSave: h0,
  sortReset: y0,
  sortHelp: f0,
  sortSaved: u0,
  artistsTitle: g0,
  artistsHelp: v0,
  artistRecords: b0,
  familyAuto: _0,
  modeArtist: k0,
  modeGenre: S0,
  modeStyle: w0,
  modeYear: A0,
  statsRecords: x0,
  statsNever: P0,
  statsWeek: R0,
  statsMonth: T0,
  statsYear: N0,
  statsTotal: D0,
  topRecords: C0,
  topArtists: z0,
  topGenres: E0,
  account: j0,
  none: H0,
  error: F0,
  sync: M0,
  syncing: L0,
  synced: U0,
  syncFailed: G0
}, Y0 = "Vinyl Library", B0 = "Samling", q0 = "Slumpa", V0 = "Hyllordning", W0 = "Statistik", K0 = "Sök titel eller artist", I0 = "Övrigt", Z0 = "Genrer", J0 = "Stilar", Q0 = "Ägare", X0 = "Format", eT = "Årtionden", tT = "Inget år", sT = "Rensa filter", oT = "Filter", aT = "Ta bort", iT = "Omslag", nT = "Lista", rT = "Redigera", lT = "Skivbolag", cT = "Inställningar", dT = "Stäng", mT = "Avmarkera allt", pT = "Töm fältet", $T = "Sök…", hT = "Inget att välja", yT = "Spelad den (valfritt)", fT = "Inte spelad på (dagar)", uT = "{count, plural, one {# skiva} other {# skivor}}", gT = "Ingen skiva hittades.", vT = "Föregående", bT = "Nästa", _T = "Ägare", kT = "Skivans skick", ST = "Omslagets skick", wT = "Anteckningar", AT = "Spara", xT = "Lyssningar", PT = "Senast spelad:", RT = "Aldrig", TT = "Ta bort", NT = "Ta bort från Discogs", DT = "Ta bort den här skivan från Discogs? Lyssningarna behålls.", CT = "Tillbaka", zT = "Spela något", ET = "Spela något annat", jT = "Återupptäck något", HT = "Återupptäck något annat", FT = "Markera som spelad", MT = "Spelad ✓", LT = "Aldrig spelad", UT = "Visa detaljer", GT = "Förfina slumpvalet", OT = "Hylla", YT = "Läge för hyllordning", BT = "Alla konton tillsammans", qT = "Hyllor", VT = "En hylla samlar Discogs-stilar och -genrer. En skiva hamnar på den första hyllan (lägst prioritetsnummer) som listar någon av dess stilar. Om ingen gör det hamnar den på den första hyllan som listar någon av dess genrer.", WT = "Avancerat: redigera hyllorna", KT = "Valfria hyllor", IT = "Slå på de hyllor du vill ha. En skiva lämnar då sin genre för den hylla som passar den bättre.", ZT = "Tillbaka till standardhyllorna", JT = "Ersätta dina hyllor med standardhyllorna? Dina val skiva för skiva behålls.", QT = "Aktiv", XT = "Namn", e1 = "Discogs-genrer (används när ingen stil matchar)", t1 = "Stilar (kommaseparerade, kontrolleras först)", s1 = "Prioritet", o1 = "Flytta upp", a1 = "Flytta ned", i1 = "Ta bort", n1 = "Lägg till en hylla", r1 = "Ny hylla", l1 = "{count, plural, one {# skiva} other {# skivor}}", c1 = "Spara hyllorna", d1 = "Hyllorna är sparade.", m1 = "Stilar utan hylla", p1 = "Lägg till i…", $1 = "Ställ på en annan hylla", h1 = "Sorterad under", y1 = "Namn att sortera under", f1 = "Trigram", u1 = "Spara", g1 = "Tillbaka till automatiskt", v1 = "De tre första bokstäverna i namnet som skivan sorteras under. Ändra namnet så följer trigrammet med, eller skriv ett eget.", b1 = "Sparat.", _1 = "Artister", k1 = "Alla artister i hyllordning, med trigrammet som står på hyllan. Rätta ett trigram för att sortera in en artist någon annanstans.", S1 = "{count, plural, one {# skiva} other {# skivor}}", w1 = "Automatisk", A1 = "Artist", x1 = "Genre", P1 = "Stil", R1 = "År", T1 = "Skivor", N1 = "Aldrig spelade", D1 = "Lyssningar den här veckan", C1 = "Lyssningar den här månaden", z1 = "Lyssningar i år", E1 = "Lyssningar totalt", j1 = "Mest spelade skivor", H1 = "Mest spelade artister", F1 = "Mest spelade genrer", M1 = "Konto", L1 = "—", U1 = "Något gick fel", G1 = "Synkronisera", O1 = "Synkroniserar…", Y1 = "Synkroniserat. Tillagda: {added} · Borttagna: {removed}", B1 = "Kunde inte synkronisera:", q1 = {
  title: Y0,
  tabCollection: B0,
  tabPick: q0,
  tabShelving: V0,
  tabStats: W0,
  search: K0,
  genreNonMusic: I0,
  genres: Z0,
  styles: J0,
  owners: Q0,
  formats: X0,
  decades: eT,
  noYear: tT,
  clearFilters: sT,
  filtersButton: oT,
  removeFilter: aT,
  viewCovers: iT,
  viewList: nT,
  edit: rT,
  label: lT,
  settings: cT,
  close: dT,
  clearSelection: mT,
  erase: pT,
  filterSearch: $T,
  noChoice: hT,
  playedAt: yT,
  notPlayedDays: fT,
  records: uT,
  noRecords: gT,
  previous: vT,
  next: bT,
  owner: _T,
  mediaCondition: kT,
  sleeveCondition: ST,
  notes: wT,
  save: AT,
  plays: xT,
  lastPlayed: PT,
  never: RT,
  deletePlay: TT,
  remove: NT,
  confirmRemove: DT,
  back: CT,
  pick: zT,
  reroll: ET,
  rediscover: jT,
  rediscoverAgain: HT,
  markPlayed: FT,
  played: MT,
  neverPlayed: LT,
  openDetails: UT,
  refine: GT,
  shelfPosition: OT,
  shelvingMode: YT,
  allAccounts: BT,
  familiesTitle: qT,
  familiesHelp: VT,
  familiesToggle: WT,
  rayonsTitle: KT,
  rayonsHelp: IT,
  resetShelves: ZT,
  confirmReset: JT,
  familyEnabled: QT,
  familyName: XT,
  familyGenres: e1,
  familyStyles: t1,
  familyPriority: s1,
  familyUp: o1,
  familyDown: a1,
  familyDelete: i1,
  familyAdd: n1,
  familyNew: r1,
  familyRecords: l1,
  familiesSave: c1,
  familiesSaved: d1,
  familiesUnclassified: m1,
  familiesAddTo: p1,
  familyOverride: $1,
  sortedUnder: h1,
  sortName: y1,
  sortTrigram: f1,
  sortSave: u1,
  sortReset: g1,
  sortHelp: v1,
  sortSaved: b1,
  artistsTitle: _1,
  artistsHelp: k1,
  artistRecords: S1,
  familyAuto: w1,
  modeArtist: A1,
  modeGenre: x1,
  modeStyle: P1,
  modeYear: R1,
  statsRecords: T1,
  statsNever: N1,
  statsWeek: D1,
  statsMonth: C1,
  statsYear: z1,
  statsTotal: E1,
  topRecords: j1,
  topArtists: H1,
  topGenres: F1,
  account: M1,
  none: L1,
  error: U1,
  sync: G1,
  syncing: O1,
  synced: Y1,
  syncFailed: B1
}, V1 = "Vinyl Library", W1 = "Koleksiyon", K1 = "Seçim", I1 = "Raf düzeni", Z1 = "İstatistik", J1 = "Başlık veya sanatçı ara", Q1 = "Diğer", X1 = "Türler", eN = "Stiller", tN = "Sahipler", sN = "Formatlar", oN = "On yıllar", aN = "Yılsız", iN = "Filtreleri temizle", nN = "Filtreler", rN = "Kaldır", lN = "Kapaklar", cN = "Liste", dN = "Düzenle", mN = "Plak şirketi", pN = "Ayarlar", $N = "Kapat", hN = "Temizle", yN = "Alanı temizle", fN = "Ara…", uN = "Burada hiçbir şey yok", gN = "Dinlenme tarihi (isteğe bağlı)", vN = "Kaç gündür dinlenmedi", bN = "{count, plural, one {# plak} other {# plak}}", _N = "Plak bulunamadı.", kN = "Önceki", SN = "Sonraki", wN = "Sahibi", AN = "Plak durumu", xN = "Kapak durumu", PN = "Notlar", RN = "Kaydet", TN = "Dinlemeler", NN = "Son dinleme:", DN = "Hiç", CN = "Sil", zN = "Discogs'tan kaldır", EN = "Bu plak Discogs'tan kaldırılsın mı? Dinlemeleri saklanır.", jN = "Geri", HN = "Bir şey dinle", FN = "Başka bir şey dinle", MN = "Bir şeyi yeniden keşfet", LN = "Başka birini yeniden keşfet", UN = "Dinlendi olarak işaretle", GN = "Dinlendi ✓", ON = "Hiç dinlenmedi", YN = "Ayrıntıları göster", BN = "Seçimi daralt", qN = "Raf", VN = "Raf düzeni modu", WN = "Tüm hesaplar birlikte", KN = "Raflar", IN = "Bir raf, Discogs stillerini ve türlerini bir araya getirir. Bir plak, stillerinden birini listeleyen ilk rafa (öncelik numarası en düşük olana) gider; hiçbiri yoksa türlerinden birini listeleyen ilk rafa gider.", ZN = "Gelişmiş: rafları düzenle", JN = "İsteğe bağlı raflar", QN = "İstediğiniz rafları açın. Böylece plak, türünden ayrılıp kendisine daha uygun olan rafa geçer.", XN = "Varsayılan raflara dön", eD = "Raflarınız varsayılan raflarla değiştirilsin mi? Plak plak yaptığınız seçimler saklanır.", tD = "Açık", sD = "Ad", oD = "Discogs türleri (hiçbir stil uymazsa kullanılır)", aD = "Stiller (virgülle ayrılmış, önce bunlara bakılır)", iD = "Öncelik", nD = "Yukarı taşı", rD = "Aşağı taşı", lD = "Sil", cD = "Raf ekle", dD = "Yeni raf", mD = "{count, plural, one {# plak} other {# plak}}", pD = "Rafları kaydet", $D = "Raflar kaydedildi.", hD = "Hiçbir rafta olmayan stiller", yD = "Şuraya ekle…", fD = "Başka bir rafa koy", uD = "Şu adla dizili", gD = "Dizilecek ad", vD = "Üç harfli kod", bD = "Kaydet", _D = "Otomatiğe dön", kD = "Plağın dizildiği adın ilk üç harfi. Adı değiştirirseniz üç harfli kod da değişir; ya da kendi kodunuzu yazın.", SD = "Kaydedildi.", wD = "Sanatçılar", AD = "Tüm sanatçılar raf sırasıyla, rafta yazan üç harfli kodla birlikte. Bir sanatçıyı başka bir yere dizmek için kodu düzeltin.", xD = "{count, plural, one {# plak} other {# plak}}", PD = "Otomatik", RD = "Sanatçı", TD = "Tür", ND = "Stil", DD = "Yıl", CD = "Plaklar", zD = "Hiç dinlenmeyenler", ED = "Bu haftaki dinlemeler", jD = "Bu ayki dinlemeler", HD = "Bu yılki dinlemeler", FD = "Toplam dinleme", MD = "En çok dinlenen plaklar", LD = "En çok dinlenen sanatçılar", UD = "En çok dinlenen türler", GD = "Hesap", OD = "—", YD = "Bir şeyler ters gitti", BD = "Eşitle", qD = "Eşitleniyor…", VD = "Eşitlendi. Eklenen: {added} · Kaldırılan: {removed}", WD = "Eşitlenemedi:", KD = {
  title: V1,
  tabCollection: W1,
  tabPick: K1,
  tabShelving: I1,
  tabStats: Z1,
  search: J1,
  genreNonMusic: Q1,
  genres: X1,
  styles: eN,
  owners: tN,
  formats: sN,
  decades: oN,
  noYear: aN,
  clearFilters: iN,
  filtersButton: nN,
  removeFilter: rN,
  viewCovers: lN,
  viewList: cN,
  edit: dN,
  label: mN,
  settings: pN,
  close: $N,
  clearSelection: hN,
  erase: yN,
  filterSearch: fN,
  noChoice: uN,
  playedAt: gN,
  notPlayedDays: vN,
  records: bN,
  noRecords: _N,
  previous: kN,
  next: SN,
  owner: wN,
  mediaCondition: AN,
  sleeveCondition: xN,
  notes: PN,
  save: RN,
  plays: TN,
  lastPlayed: NN,
  never: DN,
  deletePlay: CN,
  remove: zN,
  confirmRemove: EN,
  back: jN,
  pick: HN,
  reroll: FN,
  rediscover: MN,
  rediscoverAgain: LN,
  markPlayed: UN,
  played: GN,
  neverPlayed: ON,
  openDetails: YN,
  refine: BN,
  shelfPosition: qN,
  shelvingMode: VN,
  allAccounts: WN,
  familiesTitle: KN,
  familiesHelp: IN,
  familiesToggle: ZN,
  rayonsTitle: JN,
  rayonsHelp: QN,
  resetShelves: XN,
  confirmReset: eD,
  familyEnabled: tD,
  familyName: sD,
  familyGenres: oD,
  familyStyles: aD,
  familyPriority: iD,
  familyUp: nD,
  familyDown: rD,
  familyDelete: lD,
  familyAdd: cD,
  familyNew: dD,
  familyRecords: mD,
  familiesSave: pD,
  familiesSaved: $D,
  familiesUnclassified: hD,
  familiesAddTo: yD,
  familyOverride: fD,
  sortedUnder: uD,
  sortName: gD,
  sortTrigram: vD,
  sortSave: bD,
  sortReset: _D,
  sortHelp: kD,
  sortSaved: SD,
  artistsTitle: wD,
  artistsHelp: AD,
  artistRecords: xD,
  familyAuto: PD,
  modeArtist: RD,
  modeGenre: TD,
  modeStyle: ND,
  modeYear: DD,
  statsRecords: CD,
  statsNever: zD,
  statsWeek: ED,
  statsMonth: jD,
  statsYear: HD,
  statsTotal: FD,
  topRecords: MD,
  topArtists: LD,
  topGenres: UD,
  account: GD,
  none: OD,
  error: YD,
  sync: BD,
  syncing: qD,
  synced: VD,
  syncFailed: WD
}, ID = "Vinyl Library", ZD = "收藏", JD = "挑选", QD = "排架", XD = "统计", eC = "搜索标题或艺术家", tC = "其他", sC = "流派", oC = "风格", aC = "所有者", iC = "格式", nC = "年代", rC = "无年份", lC = "清除筛选", cC = "筛选", dC = "移除", mC = "封面", pC = "列表", $C = "编辑", hC = "厂牌", yC = "设置", fC = "关闭", uC = "清除", gC = "清空此栏", vC = "搜索…", bC = "这里没有内容", _C = "播放时间（可选）", kC = "未播放天数", SC = "{count, plural, other {#张唱片}}", wC = "没有找到唱片。", AC = "上一页", xC = "下一页", PC = "所有者", RC = "唱片成色", TC = "封套成色", NC = "备注", DC = "保存", CC = "播放", zC = "上次播放", EC = "从未", jC = "删除", HC = "从 Discogs 移除", FC = "要从 Discogs 移除这张唱片吗？其播放记录会保留。", MC = "返回", LC = "听点什么", UC = "换一张听听", GC = "重温点什么", OC = "再重温一张", YC = "标记为已播放", BC = "已播放 ✓", qC = "从未播放", VC = "查看详情", WC = "细化挑选", KC = "架位", IC = "排架模式", ZC = "所有账户合并", JC = "架位", QC = "一个架位汇集若干 Discogs 风格和流派。唱片会放在第一个列出其某个风格的架位（优先级数字最小）；若没有，则放在第一个列出其某个流派的架位。", XC = "高级：编辑架位", ez = "可选架位", tz = "开启你想要的架位。之后，唱片会离开其所属流派，移到更适合它的架位。", sz = "恢复默认架位", oz = "要用默认架位替换你的架位吗？你为单张唱片所做的选择会保留。", az = "启用", iz = "名称", nz = "Discogs 流派（没有风格匹配时使用）", rz = "风格（用逗号分隔，优先检查）", lz = "优先级", cz = "上移", dz = "下移", mz = "删除", pz = "添加架位", $z = "新架位", hz = "{count, plural, other {#张唱片}}", yz = "保存架位", fz = "架位已保存。", uz = "未归入任何架位的风格", gz = "添加到…", vz = "放到其他架位", bz = "归档于", _z = "归档名称", kz = "三字码", Sz = "保存", wz = "恢复自动", Az = "唱片归档名称的前三个字母。修改名称，三字码会随之改变；也可以自己输入。", xz = "已保存。", Pz = "艺术家", Rz = "所有艺术家按架位顺序排列，并附上写在架位上的三字码。修改三字码，即可把艺术家归到别处。", Tz = "{count, plural, other {#张唱片}}", Nz = "自动", Dz = "艺术家", Cz = "流派", zz = "风格", Ez = "年份", jz = "唱片", Hz = "从未播放", Fz = "本周播放", Mz = "本月播放", Lz = "今年播放", Uz = "累计播放", Gz = "热门唱片", Oz = "热门艺术家", Yz = "热门流派", Bz = "账户", qz = "—", Vz = "出了点问题", Wz = "同步", Kz = "同步中…", Iz = "已同步。新增：{added} · 移除：{removed}", Zz = "同步失败：", Jz = {
  title: ID,
  tabCollection: ZD,
  tabPick: JD,
  tabShelving: QD,
  tabStats: XD,
  search: eC,
  genreNonMusic: tC,
  genres: sC,
  styles: oC,
  owners: aC,
  formats: iC,
  decades: nC,
  noYear: rC,
  clearFilters: lC,
  filtersButton: cC,
  removeFilter: dC,
  viewCovers: mC,
  viewList: pC,
  edit: $C,
  label: hC,
  settings: yC,
  close: fC,
  clearSelection: uC,
  erase: gC,
  filterSearch: vC,
  noChoice: bC,
  playedAt: _C,
  notPlayedDays: kC,
  records: SC,
  noRecords: wC,
  previous: AC,
  next: xC,
  owner: PC,
  mediaCondition: RC,
  sleeveCondition: TC,
  notes: NC,
  save: DC,
  plays: CC,
  lastPlayed: zC,
  never: EC,
  deletePlay: jC,
  remove: HC,
  confirmRemove: FC,
  back: MC,
  pick: LC,
  reroll: UC,
  rediscover: GC,
  rediscoverAgain: OC,
  markPlayed: YC,
  played: BC,
  neverPlayed: qC,
  openDetails: VC,
  refine: WC,
  shelfPosition: KC,
  shelvingMode: IC,
  allAccounts: ZC,
  familiesTitle: JC,
  familiesHelp: QC,
  familiesToggle: XC,
  rayonsTitle: ez,
  rayonsHelp: tz,
  resetShelves: sz,
  confirmReset: oz,
  familyEnabled: az,
  familyName: iz,
  familyGenres: nz,
  familyStyles: rz,
  familyPriority: lz,
  familyUp: cz,
  familyDown: dz,
  familyDelete: mz,
  familyAdd: pz,
  familyNew: $z,
  familyRecords: hz,
  familiesSave: yz,
  familiesSaved: fz,
  familiesUnclassified: uz,
  familiesAddTo: gz,
  familyOverride: vz,
  sortedUnder: bz,
  sortName: _z,
  sortTrigram: kz,
  sortSave: Sz,
  sortReset: wz,
  sortHelp: Az,
  sortSaved: xz,
  artistsTitle: Pz,
  artistsHelp: Rz,
  artistRecords: Tz,
  familyAuto: Nz,
  modeArtist: Dz,
  modeGenre: Cz,
  modeStyle: zz,
  modeYear: Ez,
  statsRecords: jz,
  statsNever: Hz,
  statsWeek: Fz,
  statsMonth: Mz,
  statsYear: Lz,
  statsTotal: Uz,
  topRecords: Gz,
  topArtists: Oz,
  topGenres: Yz,
  account: Bz,
  none: qz,
  error: Vz,
  sync: Wz,
  syncing: Kz,
  synced: Iz,
  syncFailed: Zz
}, Qz = /* @__PURE__ */ Object.assign({ "./cs.json": to, "./da.json": ii, "./de.json": cr, "./en.json": Ne, "./es.json": hm, "./fi.json": u$, "./fr.json": by, "./it.json": wu, "./ja.json": Pv, "./nb.json": N_, "./nl.json": zS, "./pl.json": HA, "./pt.json": LP, "./ru.json": O0, "./sv.json": q1, "./tr.json": KD, "./zh-Hans.json": Jz }), M = { en: Ne };
for (const [n, e] of Object.entries(Qz).sort(([t], [s]) => t.localeCompare(s))) {
  const t = n.replace(/^.*\/([^/]+)\.json$/, "$1");
  t !== "en" && (M[t] = e);
}
function Xz(n) {
  const e = M[Te(n, Object.keys(M))];
  return (t) => e[t] ?? M.en[t];
}
const eE = /\{count, plural,((?:\s*(?:=\d+|\w+)\s*\{[^{}]*\})+)\s*\}/g, tE = /(=\d+|\w+)\s*\{([^{}]*)\}/g;
function sE(n) {
  try {
    return new Intl.PluralRules(n);
  } catch {
    return new Intl.PluralRules("en");
  }
}
function j(n, e, t) {
  return n.replace(eE, (s, o) => {
    const i = /* @__PURE__ */ new Map();
    for (const h of o.matchAll(tE)) i.set(h[1], h[2]);
    const a = `=${e}`, d = i.has(a) ? a : sE(t).select(e), l = i.get(d) ?? i.get("other") ?? "";
    let m;
    try {
      m = e.toLocaleString(t);
    } catch {
      m = String(e);
    }
    return l.replace(/#/g, m);
  });
}
const oE = 8, ge = (n) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), U = class U extends k {
  constructor() {
    super(), this._outside = (e) => {
      this._open && !e.composedPath().includes(this) && this._close();
    }, this._erase = () => {
      this._query = "", this.updateComplete.then(() => {
        var e, t;
        return (t = (e = this.shadowRoot) == null ? void 0 : e.querySelector(".ms-search")) == null ? void 0 : t.focus();
      });
    }, this.label = "", this.options = [], this.selected = [], this.searchLabel = "", this.clearLabel = "", this.emptyLabel = "", this.eraseLabel = "", this._open = !1, this._query = "";
  }
  connectedCallback() {
    super.connectedCallback(), document.addEventListener("click", this._outside);
  }
  disconnectedCallback() {
    document.removeEventListener("click", this._outside), super.disconnectedCallback();
  }
  _close() {
    this._open = !1, this._query = "";
  }
  _emit(e) {
    this.dispatchEvent(new CustomEvent("change", { detail: e, bubbles: !0, composed: !0 }));
  }
  _toggle(e, t) {
    const s = this.selected.filter((o) => o !== e);
    this._emit(t ? [...s, e] : s);
  }
  /** What is offered, plus any ticked value that is gone from the list, so it can be unticked. */
  _all() {
    const e = new Set(this.options.map((s) => s.value)), t = this.selected.filter((s) => !e.has(s)).map((s) => ({ value: s, label: s }));
    return [...this.options, ...t];
  }
  /** Keep the list inside the space the panel has: shift it left near the right edge. */
  updated() {
    var a, d;
    const e = (a = this.shadowRoot) == null ? void 0 : a.querySelector(".ms-panel");
    if (!e) return;
    e.style.left = "";
    const t = this.getRootNode(), s = (d = t instanceof ShadowRoot ? t.host : this.parentElement) == null ? void 0 : d.getBoundingClientRect();
    if (!s) return;
    const o = e.getBoundingClientRect(), i = Math.min(0, s.right - 8 - o.right);
    e.style.left = i ? `${Math.max(i, s.left - o.left)}px` : "";
  }
  render() {
    const e = this._all(), t = this._query ? e.filter((o) => ge(o.label).includes(ge(this._query))) : e, s = this.selected.length;
    return r`
      <button
        type="button"
        class="ms-toggle ${s ? "active" : ""}"
        aria-expanded=${this._open ? "true" : "false"}
        @click=${() => this._open ? this._close() : this._open = !0}
      >
        ${this.label}${s ? r` (${s})` : c}
      </button>
      ${this._open ? r`<div class="ms-panel" @keydown=${(o) => o.key === "Escape" && this._close()}>
            ${e.length >= oE ? r`<span class="ms-searchbox">
                  <input
                    class="ms-search"
                    type="search"
                    placeholder=${this.searchLabel}
                    .value=${this._query}
                    @input=${(o) => this._query = o.target.value}
                  />
                  ${this._query ? r`<button type="button" class="ms-erase" aria-label=${this.eraseLabel} title=${this.eraseLabel} @click=${this._erase}>×</button>` : c}
                </span>` : c}
            <div class="ms-list">
              ${t.map(
      (o) => r`<label class="ms-option">
                  <input
                    type="checkbox"
                    data-value=${o.value}
                    .checked=${this.selected.includes(o.value)}
                    @change=${(i) => this._toggle(o.value, i.target.checked)}
                  />
                  <span>${o.label}</span>
                  ${o.count !== void 0 ? r`<small>${o.count}</small>` : c}
                </label>`
    )}
              ${t.length === 0 ? r`<p class="ms-empty">${this.emptyLabel}</p>` : c}
            </div>
            ${s ? r`<button type="button" class="ms-clear" @click=${() => this._emit([])}>${this.clearLabel}</button>` : c}
          </div>` : c}
    `;
  }
};
U.properties = {
  label: { type: String },
  options: { attribute: !1 },
  selected: { attribute: !1 },
  searchLabel: { type: String },
  clearLabel: { type: String },
  emptyLabel: { type: String },
  eraseLabel: { type: String },
  _open: { state: !0 },
  _query: { state: !0 }
}, U.styles = Y`
    :host { position: relative; display: inline-block; }
    button, input { font: inherit; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; }
    button { cursor: pointer; }
    button.active { border-color: var(--primary-color); color: var(--primary-color); }
    .ms-panel { position: absolute; z-index: 10; top: calc(100% + 4px); left: 0; min-width: 240px; max-width: min(92vw, 360px); padding: 8px; display: grid; gap: 8px; border-radius: 10px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25); }
    .ms-searchbox { position: relative; display: block; }
    .ms-search { width: 100%; box-sizing: border-box; padding-right: 34px; }
    .ms-erase { position: absolute; right: 4px; top: 50%; transform: translateY(-50%); padding: 0 8px; border: none; background: none; font-size: 1.3em; line-height: 1.6; color: var(--secondary-text-color); }
    .ms-list { max-height: 260px; overflow: auto; display: grid; gap: 2px; }
    .ms-option { display: flex; align-items: center; gap: 8px; padding: 6px 4px; cursor: pointer; border-radius: 6px; }
    .ms-option:hover { background: var(--secondary-background-color, #eee); }
    .ms-option span { flex: 1; }
    .ms-option small, .ms-empty { color: var(--secondary-text-color); }
    .ms-option input { padding: 0; }
  `;
let J = U;
customElements.get("vl-multiselect") || customElements.define("vl-multiselect", J);
const aE = (n, e) => n.callWS({ type: "vinyl_library/search_releases", ...e }), iE = (n, e, t) => n.callWS({
  type: "vinyl_library/add_record",
  account: e,
  ...t
}), $ = {
  tab: "Add",
  byText: "Title or artist",
  byBarcode: "Barcode",
  byCatno: "Catalog number",
  searchBy: "Search by",
  placeholderText: "Artist, title or both",
  placeholderBarcode: "The digits under the barcode",
  placeholderCatno: "For example BLP 4195",
  vinylOnly: "Vinyl only",
  account: "Add to",
  search: "Search",
  searching: "Searching Discogs…",
  nothing: "Discogs found nothing. Check the spelling, or search another way.",
  more: "Show more",
  owned: "In your collection",
  mediaCondition: "Media condition",
  sleeveCondition: "Sleeve condition",
  notGraded: "Not graded",
  notes: "Notes",
  add: "Add to collection",
  addAnother: "Add another copy",
  adding: "Adding…",
  cancel: "Cancel",
  added: "Added:",
  detailsNotSaved: "The condition or notes were not saved on Discogs. Open the record to set them.",
  show: "Show it"
}, nE = {
  token_rejected: "Discogs rejected the token. Home Assistant is asking for a new one in Settings.",
  discogs_unavailable: "Discogs did not answer. Try again in a moment.",
  unknown_release: "Discogs no longer has this release. Nothing was added.",
  add_not_confirmed: "Discogs did not confirm the add. Press Sync and check your collection before trying again.",
  account_unavailable: "This account is not available right now.",
  unauthorized: "Only an administrator can add records.",
  invalid_format: "This search is not valid."
};
function ve(n) {
  const { code: e, message: t } = n ?? {};
  return e && nE[e] || t || "Something went wrong.";
}
const be = [
  ["text", $.byText, $.placeholderText],
  ["barcode", $.byBarcode, $.placeholderBarcode],
  ["catno", $.byCatno, $.placeholderCatno]
], rE = (n) => /^[\d\s-]+$/.test(n) && [12, 13].includes(n.replace(/\D/g, "").length), G = class G extends k {
  constructor() {
    super(), this._shown = null, this._page = 1, this._asked = 0, this._search = async (e) => {
      e.preventDefault();
      const t = this._text.trim();
      if (!t || !this._account || this._adding) return;
      const s = this._by === "text" && rE(t) ? "barcode" : this._by;
      this._forget(), this._added = null, this._shown = { account: this._account, text: t, by: s, vinyl_only: s !== "barcode" && this._vinylOnly }, await this._fetch(1);
    }, this._add = async (e, t) => {
      if (e.preventDefault(), this._adding) return;
      const s = this._shown.account, o = new FormData(e.target), i = { release_id: t.release_id };
      for (const a of ["media_condition", "sleeve_condition", "notes"]) {
        const d = String(o.get(a) ?? "").trim();
        d && (i[a] = d);
      }
      this._adding = !0, this._error = "", this._added = null;
      try {
        const { key: a, details_saved: d } = await iE(this.hass, s, i);
        this._added = { key: a, title: t.title, detailsSaved: d }, this._open = null, this._releases = (this._releases ?? []).map(
          (m) => m.release_id === t.release_id ? { ...m, owned: { ...m.owned, [s]: (m.owned[s] ?? 0) + 1 } } : m
        ), this.dispatchEvent(new CustomEvent("vl-added", { detail: { key: a } })), await this.updateComplete;
        const l = this.renderRoot.querySelector("#add-text");
        l == null || l.focus(), l == null || l.select();
      } catch (a) {
        this._error = ve(a);
      } finally {
        this._adding = !1;
      }
    }, this.accounts = [], this._account = "", this._by = "text", this._text = "", this._vinylOnly = !0, this._more = !1, this._searching = !1, this._adding = !1, this._error = "", this._added = null, this._releases = null, this._open = null;
  }
  willUpdate(e) {
    var t;
    e.has("accounts") && !this.accounts.some((s) => s.account_id === this._account) && (this._account = ((t = this.accounts[0]) == null ? void 0 : t.account_id) ?? "", this._forget());
  }
  _forget() {
    this._asked++, this._searching = !1, this._releases = null, this._more = !1, this._open = null, this._shown = null;
  }
  async _fetch(e) {
    if (!this._shown) return;
    const t = ++this._asked;
    this._searching = !0, this._error = "";
    try {
      const { releases: s, more: o } = await aE(this.hass, { ...this._shown, page: e });
      if (t !== this._asked) return;
      const i = e === 1 ? [] : this._releases ?? [], a = new Set(i.map((d) => d.release_id));
      this._releases = [...i, ...s.filter((d) => !a.has(d.release_id))], this._more = o, this._page = e;
    } catch (s) {
      t === this._asked && (this._error = ve(s));
    } finally {
      t === this._asked && (this._searching = !1);
    }
  }
  _copies(e) {
    var t;
    return e.owned[((t = this._shown) == null ? void 0 : t.account) ?? ""] ?? 0;
  }
  render() {
    var t;
    const e = be.find(([s]) => s === this._by)[2];
    return r`
      <form id="add-search" @submit=${this._search}>
        <div class="seg" role="group" aria-label=${$.searchBy}>
          ${be.map(
      ([s, o]) => r`<button
              type="button"
              data-by=${s}
              aria-pressed=${this._by === s ? "true" : "false"}
              @click=${() => this._by = s}
            >
              ${o}
            </button>`
    )}
        </div>
        <div class="line">
          <input
            id="add-text"
            type="search"
            maxlength="200"
            autocomplete="off"
            enterkeyhint="search"
            inputmode=${this._by === "barcode" ? "numeric" : "search"}
            placeholder=${e}
            aria-label=${e}
            .value=${this._text}
            @input=${(s) => this._text = s.target.value}
          />
          <button type="submit" class="primary" ?disabled=${this._searching || this._adding || !this._text.trim()}>
            ${$.search}
          </button>
        </div>
        <div class="line">
          ${this._by === "barcode" ? c : r`<label class="inline">
                <input
                  id="vinyl-only"
                  type="checkbox"
                  .checked=${this._vinylOnly}
                  @change=${(s) => this._vinylOnly = s.target.checked}
                />${$.vinylOnly}
              </label>`}
          ${this.accounts.length > 1 ? r`<label class="inline">${$.account}
                <select
                  id="add-account"
                  ?disabled=${this._adding}
                  @change=${(s) => {
      this._account = s.target.value, this._forget();
    }}
                >
                  ${this.accounts.map(
      (s) => r`<option value=${s.account_id} ?selected=${s.account_id === this._account}>${s.username}</option>`
    )}
                </select>
              </label>` : c}
        </div>
      </form>
      <div role="status">
        ${this._searching ? r`<p class="muted">${$.searching}</p>` : c}
        ${this._added ? r`<p class="added">
              <span>${$.added} <strong>${this._added.title}</strong></span>
              <button type="button" id="show-added" @click=${() => this._show(this._added.key)}>${$.show}</button>
            </p>
            ${this._added.detailsSaved ? c : r`<p class="error">${$.detailsNotSaved}</p>`}` : c}
        ${((t = this._releases) == null ? void 0 : t.length) === 0 && !this._searching ? r`<p class="muted">${$.nothing}</p>` : c}
      </div>
      ${this._error ? r`<p class="error" role="alert">${this._error}</p>` : c}
      <ul>
        ${(this._releases ?? []).map((s) => this._renderRelease(s))}
      </ul>
      ${this._more ? r`<button type="button" id="add-more" ?disabled=${this._searching} @click=${() => this._fetch(this._page + 1)}>
            ${$.more}
          </button>` : c}
    `;
  }
  _show(e) {
    this.dispatchEvent(new CustomEvent("vl-open", { detail: { key: e } }));
  }
  _renderRelease(e) {
    const t = this._open === e.release_id, s = this._copies(e), o = [e.formats.join(", "), e.country, e.labels[0], e.catno].filter(Boolean).join(" · ");
    return r`<li class=${t ? "open" : ""} data-release=${e.release_id}>
      <button
        type="button"
        class="release"
        aria-expanded=${t ? "true" : "false"}
        ?disabled=${this._adding}
        @click=${() => this._open = t ? null : e.release_id}
      >
        ${e.thumb_url ? r`<img src=${e.thumb_url} alt="" loading="lazy" />` : r`<span class="no-cover"></span>`}
        <span class="what">
          <strong>${e.title}</strong>
          <span>${[e.artist, e.year || ""].filter(Boolean).join(" · ")}</span>
          <small>${o}</small>
          ${s ? r`<span class="owned">${$.owned}${s > 1 ? ` (${s})` : c}</span>` : c}
        </span>
      </button>
      ${t ? this._renderForm(e, s) : c}
    </li>`;
  }
  _renderForm(e, t) {
    const s = (o, i, a) => r`<label>${i}
      <select name=${o}>
        <option value="">${$.notGraded}</option>
        ${a.map((d) => r`<option value=${d}>${d}</option>`)}
      </select>
    </label>`;
    return r`<form class="add" @submit=${(o) => this._add(o, e)}>
      ${s("media_condition", $.mediaCondition, ae)}
      ${s("sleeve_condition", $.sleeveCondition, Re)}
      <label class="wide">${$.notes}<textarea name="notes" rows="2" maxlength="5000"></textarea></label>
      <div class="line wide">
        <button type="submit" class="primary" ?disabled=${this._adding}>
          ${this._adding ? $.adding : t ? $.addAnother : $.add}
        </button>
        <button type="button" ?disabled=${this._adding} @click=${() => this._open = null}>${$.cancel}</button>
      </div>
    </form>`;
  }
};
G.properties = {
  hass: { attribute: !1 },
  accounts: { attribute: !1 },
  _account: { state: !0 },
  _by: { state: !0 },
  _text: { state: !0 },
  _vinylOnly: { state: !0 },
  _releases: { state: !0 },
  _more: { state: !0 },
  _open: { state: !0 },
  _searching: { state: !0 },
  _adding: { state: !0 },
  _error: { state: !0 },
  _added: { state: !0 }
}, G.styles = Y`
    :host { display: block; }
    p { margin: 8px 0; }
    .muted, small { color: var(--secondary-text-color); }
    .error { color: var(--error-color, #b00020); }
    button, select, input, textarea { font: inherit; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; box-sizing: border-box; }
    button { cursor: pointer; }
    button:hover:not(:disabled) { border-color: var(--secondary-text-color); }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button:disabled { cursor: default; opacity: 0.6; }
    button.primary { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
    #add-search { display: grid; gap: 10px; margin: 0 0 12px; }
    .line { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
    #add-text { flex: 1 1 200px; min-width: 0; border-radius: 999px; padding-left: 16px; }
    #add-search .primary { border-radius: 999px; padding: 8px 20px; }
    label.inline { display: inline-flex; align-items: center; gap: 6px; }
    .seg { display: inline-flex; justify-self: start; max-width: 100%; border: 1px solid var(--divider-color, #ccc); border-radius: 999px; overflow: hidden; background: var(--card-background-color, #fff); }
    .seg button { border: 0; border-radius: 0; background: none; padding: 8px 14px; color: var(--secondary-text-color); }
    .seg button[aria-pressed="true"] { color: var(--primary-text-color); background: color-mix(in srgb, var(--primary-color) 18%, transparent); font-weight: 600; }
    .added { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; padding: 10px 14px; border-radius: 10px; border: 1px solid var(--success-color, #2e7d32); }
    ul { list-style: none; margin: 0 0 12px; padding: 0; }
    li { border-bottom: 1px solid var(--divider-color, #ddd); }
    button.release { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 4px; border: 0; border-radius: 6px; background: none; text-align: left; }
    button.release:hover:not(:disabled) { background: color-mix(in srgb, var(--primary-text-color) 5%, transparent); }
    .release img, .no-cover { width: 64px; height: 64px; flex: none; object-fit: cover; border-radius: 4px; background: var(--secondary-background-color, #eee); }
    .what { display: grid; justify-items: start; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
    .owned { padding: 2px 10px; border-radius: 999px; font-size: 0.85em; background: color-mix(in srgb, var(--success-color, #2e7d32) 22%, transparent); }
    form.add { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px 14px; padding: 4px 4px 16px 80px; }
    form.add label { display: grid; gap: 4px; }
    form.add .wide { grid-column: 1 / -1; }
    @media (max-width: 600px) { form.add { padding-left: 4px; } .seg button { padding: 8px 10px; font-size: 0.9em; } }
  `;
let Q = G;
customElements.get("vl-add-records") || customElements.define("vl-add-records", Q);
function lE(n, e, t = /* @__PURE__ */ new Date()) {
  const s = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), o = Math.round((s(t) - s(new Date(n))) / 864e5), i = new Intl.RelativeTimeFormat(e, { numeric: "auto" });
  if (o < 45) return i.format(-o, "day");
  const a = Math.round(o / 30.44);
  return a < 24 ? i.format(-a, "month") : i.format(-Math.round(o / 365.25), "year");
}
function cE(n, e = "Non-Music") {
  const t = n.shelf;
  if (!t) return c;
  const s = t.section === "Non-Music" ? e : t.section;
  return r`${t.format ? r`${t.format} · ` : c}<strong>${s}</strong> · ${t.rank} / ${t.of}${n.trigram ? r` · <span class="trigram">${n.trigram}</span>` : c}`;
}
function X(n, e, t) {
  const s = (o) => o === "Non-Music" ? t.genreNonMusic : o;
  return r`<div class="record-lines">
    <p>${n.artist} · ${n.year || t.none}</p>
    <p class="muted">${[...n.genres.map(s), ...n.styles].join(" · ")}</p>
    ${n.shelf ? r`<p class="place">${cE(n, t.genreNonMusic)}</p>` : c}
    <p
      class="last-played muted"
      title=${n.last_played ? new Date(n.last_played).toLocaleDateString(e, { dateStyle: "long" }) : ""}
    >
      ${n.last_played ? r`${t.lastPlayed} ${lE(n.last_played, e)}` : t.neverPlayed}
    </p>
  </div>`;
}
function dE(n) {
  const { record: e, text: t } = n, s = (o) => {
    o.key !== "Enter" && o.key !== " " || (o.preventDefault(), n.onOpen());
  };
  return r`<div class="body">
    <div
      class="cover-frame ${n.played ? "played" : ""}"
      role="button"
      tabindex="0"
      aria-label=${t.openDetails}
      @click=${n.onOpen}
      @keydown=${s}
    >
      ${e.cover_url ? r`<img class="cover" src=${e.cover_url} alt="" />` : r`<div class="cover-empty"></div>`}
    </div>
    <div class="info">
      <h2 class="open" @click=${n.onOpen}>${e.title}</h2>
      ${X(e, n.language, t)}
    </div>
  </div>`;
}
const mE = Y`
  .body { display: flex; gap: 16px; align-items: flex-start; }
  .cover-frame { flex: 0 0 38%; max-width: 220px; aspect-ratio: 1; border-radius: 10px; border: 4px solid transparent; box-sizing: border-box; overflow: hidden; background: var(--secondary-background-color, #eee); transition: border-color 0.3s; cursor: pointer; }
  .cover-frame.played { border-color: var(--success-color, #43a047); }
  .cover-frame:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  img.cover, .cover-empty { display: block; width: 100%; height: 100%; object-fit: cover; }
  .info { min-width: 0; flex: 1; }
  .info h2 { margin: 0 0 4px; font-size: 1.25em; font-weight: 500; overflow-wrap: anywhere; }
  .info h2.open { cursor: pointer; }
  .info p, .record-lines p { margin: 2px 0; overflow-wrap: anywhere; }
  .muted { color: var(--secondary-text-color); font-size: 0.9em; }
  .place { margin-top: 8px; padding: 4px 10px; display: inline-block; border-radius: 999px; background: var(--secondary-background-color, #eee); }
  .trigram { font-family: monospace; font-weight: 600; letter-spacing: 0.05em; }
  @media (max-width: 420px) { .body { flex-direction: column; } .cover-frame { flex-basis: auto; width: 70%; max-width: none; align-self: center; } }
`, H = 50, I = "vinylSheet", De = "vinyl_library.view";
function pE() {
  try {
    return localStorage.getItem(De) === "list" ? "list" : "grid";
  } catch {
    return "grid";
  }
}
const O = class O extends k {
  constructor() {
    super(), this._booted = !1, this._sheetPushed = !1, this._savedScroll = [], this._onPopState = (e) => {
      var s;
      const t = (s = e.state) == null ? void 0 : s[I];
      t && !this._selected ? (this._sheetPushed = !0, this._showRecord(t)) : this._selected && this._sheetPushed && (this._sheetPushed = !1, this._hideSheet());
    }, this._onKey = (e) => {
      e.key === "Escape" && this._selected && this._closeRecord();
    }, this._clearFilters = () => this._setFilters({ genres: [], styles: [], owners: [], decades: [], formats: [] }), this._setScope = async (e) => {
      this._scope = e.target.value, this._offset = 0, this._picked = null, this._filters = {}, this._dropSheet(), await this._run(async () => {
        await this._loadFacets(), await this._refreshCurrentTab();
      });
    }, this._sync = async () => {
      this._syncing = !0, this._message = "", await this._run(async () => {
        const { added: e, removed: t, failed: s } = await this.api.sync();
        await this._loadFacets(), await this._refreshCurrentTab(), s.length ? this._error = `${this.t("syncFailed")} ${s.join(", ")}` : this._message = this.t("synced").replace("{added}", `${e}`).replace("{removed}", `${t}`);
      }), this._syncing = !1;
    }, this._openOnKey = (e) => (t) => {
      (t.key === "Enter" || t.key === " ") && (t.preventDefault(), this._openRecord(e));
    }, this._scopes = [], this._scope = "", this._tab = "collection", this._records = [], this._total = 0, this._offset = 0, this._query = "", this._selected = null, this._plays = [], this._picked = null, this._filters = {}, this._facets = { genres: [], styles: [], owners: [], decades: [], formats: [] }, this._notPlayedDays = "", this._lastRediscovery = !1, this._pickedPlayed = !1, this._shelving = null, this._allTogether = !1, this._families = null, this._choices = [], this._editing = !1, this._view = pE(), this._filtersOpen = !1, this._showRayons = !1, this._showArtists = !1, this._sortArtists = [], this._draft = [], this._stats = null, this._message = "", this._error = "", this._syncing = !1;
  }
  get api() {
    return this._api ?? (this._api = new fe(this.hass)), this._api;
  }
  get t() {
    var e;
    return Xz((e = this.hass) == null ? void 0 : e.language);
  }
  get admin() {
    var e, t;
    return !!((t = (e = this.hass) == null ? void 0 : e.user) != null && t.is_admin);
  }
  /**
   * Home Assistant hands over a new `hass` every time any entity changes. The panel draws only the
   * language and the role from it, so an update that changes neither is not worth a redraw.
   */
  shouldUpdate(e) {
    var s, o;
    if (e.size !== 1 || !e.has("hass")) return !0;
    const t = e.get("hass");
    return !t || t.language !== ((s = this.hass) == null ? void 0 : s.language) || !!((o = t.user) != null && o.is_admin) !== this.admin;
  }
  willUpdate(e) {
    e.has("hass") && this.hass && !this._booted && (this._booted = !0, this._api = new fe(this.hass), this._boot());
  }
  connectedCallback() {
    var e;
    super.connectedCallback(), (e = history.state) != null && e[I] && history.replaceState(null, ""), window.addEventListener("popstate", this._onPopState), window.addEventListener("keydown", this._onKey);
  }
  disconnectedCallback() {
    window.removeEventListener("popstate", this._onPopState), window.removeEventListener("keydown", this._onKey), super.disconnectedCallback();
  }
  /** Everything that scrolls around the panel: the page, or a container Home Assistant gives us. */
  _scrollers() {
    const e = [];
    let t = this;
    for (; t; )
      t instanceof HTMLElement && t.scrollHeight > t.clientHeight && /(auto|scroll)/.test(getComputedStyle(t).overflowY) && e.push(t), t = t.assignedSlot ?? t.parentNode ?? t.host ?? null;
    const s = document.scrollingElement;
    return s && s.scrollHeight > s.clientHeight && !e.includes(s) && e.push(s), e;
  }
  _rememberScroll() {
    this._savedScroll = this._scrollers().map((e) => [e, e.scrollTop]);
  }
  _restoreScroll() {
    for (const [e, t] of this._savedScroll) e.scrollTop = t;
    this._savedScroll = [];
  }
  /** Close the sheet the way the user would: through the history, so both stay in step. */
  async _closeRecord() {
    this._sheetPushed ? history.back() : await this._hideSheet();
  }
  /** Close the sheet without touching the history (it is already popped, or never pushed). */
  async _hideSheet() {
    this._selected = null, await this.updateComplete, this._restoreScroll(), this._tab === "shelving" && this._run(() => this._loadShelving());
  }
  /** Leave the sheet because something else takes over (tab, account, removal). */
  _dropSheet() {
    this._selected = null, this._savedScroll = [], this._sheetPushed && (this._sheetPushed = !1, history.back());
  }
  // ---------- data
  async _run(e) {
    this._error = "";
    try {
      await e();
    } catch (t) {
      this._error = (t == null ? void 0 : t.message) ?? this.t("error");
    }
  }
  async _boot() {
    await this._run(async () => {
      var e;
      this._scopes = await this.api.scopes(), this._scope = ((e = this._scopes[0]) == null ? void 0 : e.key) ?? "", await this._loadFacets(), await this._loadRecords();
    });
  }
  /** What can be ticked: only what the account(s) really hold. */
  async _loadFacets() {
    this._scope && (this._facets = await this.api.facets(this._scope));
  }
  /** A change of filter: back to the first page, then reload what is showing. */
  _setFilters(e) {
    const t = { ...this._filters, ...e };
    for (const s of Object.keys(t)) t[s].length === 0 && delete t[s];
    this._filters = t, this._offset = 0, this._tab === "collection" && this._run(() => this._loadRecords());
  }
  /** Read the filters as they are now, not as they were at the last redraw. */
  _toggleDecade(e) {
    const t = this._filters.decades ?? [];
    this._setFilters({ decades: t.includes(e) ? t.filter((s) => s !== e) : [...t, e] });
  }
  async _loadRecords() {
    if (!this._scope) return;
    const e = await this.api.records({
      scope: this._scope,
      query: this._query || void 0,
      ...this._filters,
      offset: this._offset,
      limit: H
    });
    this._records = e.records, this._total = e.total;
  }
  async _refreshCurrentTab() {
    this._tab === "collection" && await this._loadRecords(), this._tab === "shelving" && await this._loadShelving(), this._tab === "stats" && (this._stats = await this.api.stats(this._scope));
  }
  _currentMode() {
    var e;
    return ((e = this._scopes.find((t) => t.key === this._scope)) == null ? void 0 : e.shelving_mode) ?? "artist";
  }
  async _loadShelving(e) {
    var s;
    this._shelving = this._allTogether ? await this.api.shelving("all", e ?? ((s = this._shelving) == null ? void 0 : s.mode) ?? this._currentMode()) : await this.api.shelving(this._scope, e);
    const t = await this.api.families();
    this._families = t, this._editing || (this._draft = t.families.map((o) => ({ ...o, styles: [...o.styles] })));
  }
  async _toggleAll(e) {
    this._allTogether = e.target.checked, await this._run(() => {
      var t;
      return this._loadShelving((t = this._shelving) == null ? void 0 : t.mode);
    });
  }
  // ---------- families
  _adopt(e) {
    this._families = e, this._draft = e.families.map((t) => ({ ...t, styles: [...t.styles] }));
  }
  _toggleFamilies() {
    this._editing = !this._editing, this._editing && this._families && this._adopt(this._families);
  }
  async _setRayon(e, t) {
    await this._run(async () => {
      const s = await this.api.setRayon(e, t);
      this._families = s, await this._loadShelving();
    });
  }
  _patchFamily(e, t) {
    this._draft = this._draft.map((s) => s.id === e ? { ...s, ...t } : s);
  }
  /** The name of a shelf in the language of Home Assistant; a shelf you named yourself keeps your name. */
  _familyLabel(e) {
    const t = e.names ?? {};
    return t[Te(this.hass.language, Object.keys(t))] ?? e.name;
  }
  _renameFamily(e, t) {
    t !== this._familyLabel(e) && this._patchFamily(e.id, { name: t, names: {} });
  }
  _moveFamily(e, t) {
    const s = this._draft.findIndex((a) => a.id === e), o = s + t;
    if (s < 0 || o < 0 || o >= this._draft.length) return;
    const i = [...this._draft];
    [i[s], i[o]] = [i[o], i[s]], this._draft = i;
  }
  _addFamily() {
    let e = this._draft.length + 1;
    for (; this._draft.some((t) => t.id === `family_${e}`); ) e++;
    this._draft = [
      ...this._draft,
      {
        id: `family_${e}`,
        name: this.t("familyNew"),
        names: {},
        styles: [],
        genres: [],
        enabled: !0,
        priority: Math.max(0, ...this._draft.map((t) => t.priority)) + 1,
        count: 0
      }
    ];
  }
  _toggleGenre(e, t, s) {
    const o = this._draft.find((a) => a.id === e);
    if (!o) return;
    const i = o.genres.filter((a) => a !== t);
    this._patchFamily(e, { genres: s ? [...i, t].sort() : i });
  }
  _fileStyle(e, t) {
    if (!t) return;
    const s = this._draft.find((o) => o.id === t);
    s && this._patchFamily(t, { styles: [...s.styles, e] });
  }
  _unclassified() {
    var t;
    const e = new Set(this._draft.flatMap((s) => s.styles));
    return (((t = this._families) == null ? void 0 : t.unclassified) ?? []).filter((s) => !e.has(s.style));
  }
  async _saveFamilies() {
    await this._run(async () => {
      const e = this._draft.map(({ count: t, ...s }) => s);
      this._adopt(await this.api.setFamilies(e)), await this._loadShelving(), this._message = this.t("familiesSaved");
    });
  }
  async _resetShelves() {
    window.confirm(this.t("confirmReset")) && await this._run(async () => {
      this._adopt(await this.api.applyPreset("genre_groups")), await this._loadShelving();
    });
  }
  async _setOverride(e) {
    const t = e.target.value || null;
    await this._run(async () => {
      await this.api.setFamilyOverride(this._selected.key, t), await this._openRecord(this._selected.key);
    });
  }
  _goTab(e) {
    this._tab = e, this._dropSheet(), this._message = "", this._run(() => this._refreshCurrentTab());
  }
  async _openRecord(e) {
    const t = this._selected === null;
    t && this._rememberScroll(), await this._showRecord(e), t && this._selected && !this._sheetPushed && (history.pushState({ [I]: e }, ""), this._sheetPushed = !0);
  }
  async _showRecord(e) {
    await this._run(async () => {
      this._selected = await this.api.record(e), this._plays = await this.api.plays(e), this.admin && (this._choices = (await this.api.families()).families);
    });
  }
  async _wasPlayed(e, t) {
    await this._run(async () => {
      var s, o;
      await this.api.logPlay(e, t), ((s = this._selected) == null ? void 0 : s.key) === e && await this._openRecord(e), ((o = this._picked) == null ? void 0 : o.key) === e && (this._picked = await this.api.record(e), this._pickedPlayed = !0);
    });
  }
  async _pick(e) {
    this._lastRediscovery = e, this._pickedPlayed = !1, await this._run(async () => {
      this._picked = await this.api.pick(
        this._scope,
        { ...this._filters, ...this._notPlayedDays ? { not_played_days: Number(this._notPlayedDays) } : {} },
        e
      );
    });
  }
  _accountName(e) {
    for (const t of this._scopes) {
      const s = t.accounts.find((o) => o.account_id === e);
      if (s) return s.username;
    }
    return e;
  }
  /** The words the shared record lines need. */
  _cardText() {
    const e = this.t;
    return {
      openDetails: e("openDetails"),
      lastPlayed: e("lastPlayed"),
      neverPlayed: e("neverPlayed"),
      none: e("none"),
      genreNonMusic: e("genreNonMusic")
    };
  }
  _genreName(e) {
    return e === "Non-Music" ? this.t("genreNonMusic") : e;
  }
  _q(e) {
    return this.renderRoot.querySelector(e);
  }
  async _saveRecord(e) {
    e.preventDefault();
    const t = new FormData(e.target), s = {};
    for (const i of ["media_condition", "sleeve_condition"]) {
      const a = t.get(i);
      typeof a == "string" && a !== "" && (s[i] = a);
    }
    const o = t.get("notes");
    typeof o == "string" && o !== this._selected.notes && (s.notes = o), Object.keys(s).length !== 0 && await this._run(async () => {
      await this.api.updateRecord(this._selected.key, s), await this._openRecord(this._selected.key);
    });
  }
  async _removeRecord(e) {
    window.confirm(this.t("confirmRemove")) && await this._run(async () => {
      await this.api.remove(e), this._dropSheet(), await this._loadRecords();
    });
  }
  async _setMode(e) {
    await this._run(async () => {
      if (this._allTogether) {
        await this._loadShelving(e);
        return;
      }
      await this.api.setSetting(this._scope, "shelving_mode", e), this._scopes = await this.api.scopes(), await this._loadShelving();
    });
  }
  // ---------- rendering
  render() {
    const e = this.t;
    return r`
      <div class="page">
        <header>
          <h1>${e("title")}</h1>
          ${this._scopes.length > 1 ? r`<select id="scope" @change=${this._setScope}>
                ${this._scopes.map(
      (t) => r`<option value=${t.key} ?selected=${t.key === this._scope}>${t.name}</option>`
    )}
              </select>` : c}
          <button class="sync pill" ?disabled=${this._syncing} @click=${this._sync}>
            ${e(this._syncing ? "syncing" : "sync")}
          </button>
        </header>
        <nav>
          ${this._tabButton("collection", "tabCollection")}
          ${this._tabButton("pick", "tabPick")} ${this._tabButton("shelving", "tabShelving")}
          ${this._tabButton("stats", "tabStats")} ${this.admin ? this._addTabButton() : c}
        </nav>
        ${this._error ? r`<p class="error">${this._error}</p>` : c}
        ${this._message ? r`<p class="message">${this._message}</p>` : c}
        ${this._tab === "collection" ? this._renderCollection() : c}
        ${this._tab === "pick" ? this._renderPick() : c}
        ${this._tab === "shelving" ? this._renderShelving() : c}
        ${this._tab === "stats" ? this._renderStats() : c}
        ${this._tab === "add" && this.admin ? this._renderAdd() : c}
        ${this._selected ? this._renderDetail(this._selected) : c}
      </div>
    `;
  }
  _tabButton(e, t) {
    return r`<button
      class="tab ${this._tab === e ? "active" : ""}"
      data-tab=${e}
      @click=${() => this._goTab(e)}
    >
      ${this.t(t)}
    </button>`;
  }
  // ---------- adding (this fork only: everything else about it is in ./add)
  _addTabButton() {
    return r`<button class="tab ${this._tab === "add" ? "active" : ""}" data-tab="add" @click=${() => this._goTab("add")}>
      ${$.tab}
    </button>`;
  }
  _renderAdd() {
    var e;
    return r`<vl-add-records
      .hass=${this.hass}
      .accounts=${((e = this._scopes.find((t) => t.key === this._scope)) == null ? void 0 : e.accounts) ?? []}
      @vl-added=${() => this._run(() => this._loadFacets())}
      @vl-open=${(t) => this._openRecord(t.detail.key)}
    ></vl-add-records>`;
  }
  _setView(e) {
    this._view = e;
    try {
      localStorage.setItem(De, e);
    } catch {
    }
  }
  _renderCollection() {
    const e = this.t, t = this._chosenFilters(), s = this._view === "grid";
    return r`
      <div class="tools">
        ${this._clearable(
      "clear-search",
      this._query,
      () => this._setQuery(""),
      r`<input
            id="search"
            placeholder=${e("search")}
            .value=${this._query}
            @input=${(o) => this._setQuery(o.target.value)}
            @keydown=${(o) => {
        o.key === "Escape" && this._query && this._setQuery("");
      }}
          />`,
      "search"
    )}
        <button
          type="button"
          id="filters-toggle"
          class="pill"
          aria-expanded=${this._filtersOpen ? "true" : "false"}
          aria-controls="filters-panel"
          @click=${() => this._filtersOpen = !this._filtersOpen}
        >
          ${e("filtersButton")}${t.length ? r` <span class="filters-count">${t.length}</span>` : c}
        </button>
        <span class="seg" role="group">
          <button
            type="button"
            id="view-grid"
            aria-pressed=${s ? "true" : "false"}
            title=${e("viewCovers")}
            aria-label=${e("viewCovers")}
            @click=${() => this._setView("grid")}
          >
            ▦
          </button>
          <button
            type="button"
            id="view-list"
            aria-pressed=${s ? "false" : "true"}
            title=${e("viewList")}
            aria-label=${e("viewList")}
            @click=${() => this._setView("list")}
          >
            ☰
          </button>
        </span>
      </div>
      <div id="filters-panel" class="filters-panel" ?hidden=${!this._filtersOpen}>${this._renderFilters()}</div>
      ${t.length ? r`<div class="chosen">
            ${t.map(
      (o) => r`<button
                type="button"
                class="active-chip"
                data-filter=${o.name}
                data-value=${String(o.value)}
                title=${e("removeFilter")}
                @click=${() => this._removeFilter(o.name, o.value)}
              >
                ${o.label} ×
              </button>`
    )}
          </div>` : c}
      <p class="count">${j(e("records"), this._total, this.hass.language)}</p>
      ${this._records.length === 0 ? r`<p>${e("noRecords")}</p>` : r`<ul class="records ${s ? "grid" : "list"}">
            ${this._records.map((o) => s ? this._renderCell(o) : this._renderRow(o))}
          </ul>`}
      <div class="pager">
        <button ?disabled=${this._offset === 0} @click=${() => this._page(-H)}>${e("previous")}</button>
        <button ?disabled=${this._offset + H >= this._total} @click=${() => this._page(H)}>
          ${e("next")}
        </button>
      </div>
    `;
  }
  _renderCell(e) {
    const t = e.cover_url ?? e.thumb_url;
    return r`<li
      class="record-row cell"
      data-key=${e.key}
      role="button"
      tabindex="0"
      @click=${() => this._openRecord(e.key)}
      @keydown=${this._openOnKey(e.key)}
    >
      <div class="cover">
        ${t ? r`<img src=${t} loading="lazy" alt="" />` : c}
        ${e.trigram ? r`<span class="tri">${e.trigram}</span>` : c}
      </div>
      <strong class="t" title=${e.title}>${e.title}</strong>
      <span class="a">${e.artist} · ${e.year || this.t("none")}</span>
    </li>`;
  }
  _renderRow(e) {
    return r`<li
      class="record-row"
      data-key=${e.key}
      role="button"
      tabindex="0"
      @click=${() => this._openRecord(e.key)}
      @keydown=${this._openOnKey(e.key)}
    >
      ${e.thumb_url ? r`<img class="thumb" src=${e.thumb_url} loading="lazy" alt="" />` : r`<div class="thumb"></div>`}
      <div class="meta">
        <strong class="title">${e.title}</strong>
        ${X(e, this.hass.language, this._cardText())}
      </div>
      <span class="chip">${e.play_count}</span>
    </li>`;
  }
  /** What is ticked, value by value, to show it as chips that can be removed one at a time. */
  _chosenFilters() {
    const e = this._filters, t = new Map(this._facets.owners.map((o) => [o.value, o.label])), s = [];
    for (const o of e.genres ?? []) s.push({ name: "genres", value: o, label: this._genreName(o) });
    for (const o of e.styles ?? []) s.push({ name: "styles", value: o, label: o });
    for (const o of e.owners ?? []) s.push({ name: "owners", value: o, label: t.get(o) ?? o });
    for (const o of e.formats ?? []) s.push({ name: "formats", value: o, label: o });
    for (const o of e.decades ?? []) s.push({ name: "decades", value: o, label: o === 0 ? this.t("noYear") : `${o}s` });
    return s;
  }
  _removeFilter(e, t) {
    const s = this._filters[e] ?? [];
    this._setFilters({ [e]: s.filter((o) => o !== t) });
  }
  _setQuery(e) {
    this._query = e, this._offset = 0, this._run(() => this._loadRecords());
  }
  /** A field with a button that empties it in one tap, shown only when there is something to empty. */
  _clearable(e, t, s, o, i) {
    const a = () => {
      var d;
      return (d = this.renderRoot.querySelector(`#${i}`)) == null ? void 0 : d.focus();
    };
    return r`<span class="clearable">
      ${o}
      ${t ? r`<button
            type="button"
            id=${e}
            class="clear-input"
            aria-label=${this.t("erase")}
            title=${this.t("erase")}
            @click=${() => {
      s(), this.updateComplete.then(a);
    }}
          >
            ×
          </button>` : c}
    </span>`;
  }
  /** The same filters on every tab: genres, styles, owners (when there are several), decades. */
  _renderFilters() {
    var d;
    const e = this.t, t = this._filters, s = this._facets, o = { searchLabel: e("filterSearch"), clearLabel: e("clearSelection"), emptyLabel: e("noChoice") }, i = (l, m, h) => r`
      <vl-multiselect
        data-filter=${l}
        .label=${e(m)}
        .options=${h}
        .selected=${t[l] ?? []}
        .searchLabel=${o.searchLabel}
        .eraseLabel=${e("erase")}
        .clearLabel=${o.clearLabel}
        .emptyLabel=${o.emptyLabel}
        @change=${(p) => this._setFilters({ [l]: p.detail })}
      ></vl-multiselect>`, a = Object.values(t).some((l) => l && l.length > 0);
    return r`
      <div class="filters">
        ${i("genres", "genres", s.genres.map((l) => ({ value: l.value, label: this._genreName(l.value), count: l.count })))}
        ${i("styles", "styles", s.styles.map((l) => ({ value: l.value, label: l.value, count: l.count })))}
        ${s.owners.length > 1 ? i("owners", "owners", s.owners) : c}
        ${(((d = s.formats) == null ? void 0 : d.length) ?? 0) > 1 ? i("formats", "formats", s.formats.map((l) => ({ value: l.value, label: l.value, count: l.count }))) : c}
        ${a ? r`<button type="button" id="clear-filters" @click=${this._clearFilters}>${e("clearFilters")}</button>` : c}
      </div>
      ${s.decades.length > 1 ? r`<div class="decades" role="group" aria-label=${e("decades")}>
            ${s.decades.map((l) => {
      const m = (t.decades ?? []).includes(l.value);
      return r`<button
                type="button"
                class="decade-chip ${m ? "on" : ""}"
                data-decade=${l.value}
                aria-pressed=${m ? "true" : "false"}
                @click=${() => this._toggleDecade(l.value)}
              >
                ${l.value === 0 ? e("noYear") : `${l.value}s`} <small>${l.count}</small>
              </button>`;
    })}
          </div>` : c}
    `;
  }
  _page(e) {
    this._offset = Math.max(0, this._offset + e), this._run(() => this._loadRecords());
  }
  _gradeOptions(e, t) {
    return r`<option value=""></option>${e.map(
      (s) => r`<option value=${s} ?selected=${s === t}>${s}</option>`
    )}`;
  }
  _renderDetail(e) {
    const t = this.t;
    return r`<dialog
      class="sheet-dialog"
      aria-label=${e.title}
      @cancel=${(s) => s.preventDefault()}
      @click=${(s) => {
      s.target === s.currentTarget && this._closeRecord();
    }}
    >
      <div class="sheet">
        <button id="close-sheet" class="close" aria-label=${t("close")} title=${t("close")} @click=${() => this._closeRecord()}>
          ×
        </button>
        ${e.cover_url ? r`<img class="cover" src=${e.cover_url} alt="" />` : c}
        <section class="detail">
          <div>
            <h2>${e.title}</h2>
            ${X(e, this.hass.language, this._cardText())}
            <label>${t("playedAt")}<input id="played-at" type="datetime-local" /></label>
            <button
              id="was-played"
              class="secondary"
              @click=${() => {
      var o;
      const s = (o = this._q("#played-at")) == null ? void 0 : o.value;
      this._wasPlayed(e.key, s ? new Date(s).toISOString() : void 0);
    }}
            >
              ${t("markPlayed")}
            </button>
          </div>
        </section>
        <dl>
          ${e.labels.length ? r`<dt>${t("label")}</dt><dd>${e.labels.join(", ")}</dd>` : c}
          <dt>${t("plays")}</dt><dd>${e.play_count}</dd>
          <dt>${t("mediaCondition")}</dt><dd>${e.media_condition ?? t("none")}</dd>
          <dt>${t("sleeveCondition")}</dt><dd>${e.sleeve_condition ?? t("none")}</dd>
          <dt>${t("notes")}</dt><dd>${e.notes || t("none")}</dd>
        </dl>
        ${this.admin ? r`<details class="edit">
              <summary>${t("edit")}</summary>
              <form id="edit" @submit=${this._saveRecord}>
                <label>${t("mediaCondition")}
                  <select name="media_condition">${this._gradeOptions(ae, e.media_condition)}</select>
                </label>
                <label>${t("sleeveCondition")}
                  <select name="sleeve_condition">${this._gradeOptions(Re, e.sleeve_condition)}</select>
                </label>
                <label>${t("notes")}<textarea name="notes" .value=${e.notes}></textarea></label>
                <button type="submit">${t("save")}</button>
                <button type="button" class="danger" id="remove-record" @click=${() => this._removeRecord(e.key)}>
                  ${t("remove")}
                </button>
              </form>
              ${this._renderOverride(e)} ${e.sort_key ? this._renderSortEditor(e) : c}
            </details>` : c}
        <h3>${t("plays")}</h3>
        <ul class="plays">
          ${this._plays.map(
      (s) => r`<li>
              ${new Date(s.played_at).toLocaleString(this.hass.language)}
              <button class="delete-play" @click=${() => this._deletePlay(s.id, e.key)}>${t("deletePlay")}</button>
            </li>`
    )}
        </ul>
      </div>
    </dialog>`;
  }
  /** A modal dialog goes in the browser's top layer: nothing in Home Assistant can clip or cover it. */
  updated() {
    const e = this.renderRoot.querySelector("dialog.sheet-dialog");
    !e || e.open || (typeof e.showModal == "function" ? e.showModal() : e.setAttribute("open", ""));
  }
  _renderOverride(e) {
    return r`<label class="override">${this.t("familyOverride")}
      <select id="family-override" @change=${this._setOverride}>
        <option value="" ?selected=${!e.family_override}>${this.t("familyAuto")}</option>
        ${this._choices.filter((t) => t.enabled || t.id === e.family_override).map(
      (t) => r`<option value=${t.id} ?selected=${t.id === e.family_override}>${this._familyLabel(t)}</option>`
    )}
      </select>
    </label>`;
  }
  _renderSortEditor(e) {
    const t = this.t;
    return r`<form class="sort-editor" @submit=${(s) => this._saveSort(s, e)}>
      <h3>${t("sortedUnder")}</h3>
      <p><small>${t("sortHelp")}</small></p>
      <label>${t("sortName")}
        <input id="sort-name" name="name" .value=${e.sort_name ?? ""} />
      </label>
      <label>${t("sortTrigram")}
        <input id="sort-trigram" name="trigram" maxlength="3" size="4" .value=${e.trigram ?? ""} />
      </label>
      <button type="submit" id="sort-save">${t("sortSave")}</button>
      ${e.sort_overridden ? r`<button type="button" id="sort-reset" @click=${() => this._correctSort(e, e.sort_key, null, null)}>
            ${t("sortReset")}
          </button>` : c}
    </form>`;
  }
  async _saveSort(e, t) {
    e.preventDefault();
    const s = e.target, o = s.querySelector("#sort-name").value.trim(), i = s.querySelector("#sort-trigram").value.trim(), a = o !== (t.sort_name ?? ""), d = i.toUpperCase() !== (t.trigram ?? "");
    await this._correctSort(
      t,
      t.sort_key,
      a ? o : null,
      d ? i.toUpperCase() : null
    );
  }
  async _correctSort(e, t, s, o) {
    await this._run(async () => {
      await this.api.setSortOverride(t, s, o), e && await this._openRecord(e.key), this._showArtists && (this._sortArtists = (await this.api.sortArtists()).artists), this._tab === "shelving" && await this._loadShelving();
    });
  }
  async _toggleArtists() {
    this._showArtists = !this._showArtists, this._showArtists && await this._run(async () => {
      this._sortArtists = (await this.api.sortArtists()).artists;
    });
  }
  _renderArtists() {
    const e = this.t;
    return r`<section id="artists" class="artists">
      <p><small>${e("artistsHelp")}</small></p>
      ${this._sortArtists.map(
      (t) => r`<div class="artist-row ${t.overridden ? "corrected" : ""}" data-key=${t.key}>
          <input
            class="artist-trigram"
            maxlength="3"
            size="4"
            aria-label=${e("sortTrigram")}
            .value=${t.trigram}
            ?disabled=${!this.admin}
            @change=${(s) => this._correctSort(null, t.key, null, s.target.value.trim().toUpperCase() || null)}
          />
          <span class="artist-name">${t.artist}</span>
          <small>${t.name !== t.artist ? `→ ${t.name} · ` : ""}${j(e("artistRecords"), t.records, this.hass.language)}</small>
          ${this.admin && t.overridden ? r`<button class="artist-reset" @click=${() => this._correctSort(null, t.key, null, null)}>
                ${e("sortReset")}
              </button>` : c}
        </div>`
    )}
    </section>`;
  }
  async _deletePlay(e, t) {
    await this._run(async () => {
      await this.api.deletePlay(e), await this._openRecord(t);
    });
  }
  _renderPick() {
    const e = this.t, t = this._picked, s = this._filters, o = Object.values(s).reduce((i, a) => i + ((a == null ? void 0 : a.length) ?? 0), 0) + (this._notPlayedDays ? 1 : 0);
    return r`
      <div class="pickcard card">
        ${t ? r`<section class="picked">
              ${dE({
      record: t,
      played: this._pickedPlayed,
      language: this.hass.language,
      text: this._cardText(),
      onOpen: () => this._openRecord(t.key)
    })}
            </section>` : c}
        <div class="actions pick-actions">
          <button id="pick" class="primary" @click=${() => this._pick(!1)}>
            ${t && !this._lastRediscovery ? e("reroll") : e("pick")}
          </button>
          <button id="rediscover" class="primary" @click=${() => this._pick(!0)}>
            ${t && this._lastRediscovery ? e("rediscoverAgain") : e("rediscover")}
          </button>
          ${t ? r`<button
                id="picked-was-played"
                class="secondary"
                ?disabled=${this._pickedPlayed}
                @click=${() => this._wasPlayed(t.key)}
              >
                ${this._pickedPlayed ? e("played") : e("markPlayed")}
              </button>` : c}
        </div>
      </div>
      <details class="refine">
        <summary class="pill">
          ${e("refine")}${o ? r` <span class="filters-count">${o}</span>` : c}
        </summary>
        ${this._renderFilters()}
        <div class="filters">
          ${this._clearable(
      "clear-days",
      this._notPlayedDays,
      () => this._notPlayedDays = "",
      r`<input
              id="pick-days"
              type="number"
              min="0"
              placeholder=${e("notPlayedDays")}
              .value=${this._notPlayedDays}
              @input=${(i) => this._notPlayedDays = i.target.value}
              @change=${(i) => this._notPlayedDays = i.target.value}
            />`,
      "pick-days"
    )}
        </div>
      </details>
    `;
  }
  _renderShelving() {
    var a, d;
    const e = this.t, t = this._scopes.find((l) => l.key === this._scope), s = ((a = this._shelving) == null ? void 0 : a.mode) ?? (t == null ? void 0 : t.shelving_mode) ?? "artist", o = (l) => e(`mode${l[0].toUpperCase()}${l.slice(1)}`), i = this.admin ? r`<details class="settings">
          <summary class="pill">${e("settings")}</summary>
          ${this._renderRayons(s)} ${this._renderFamilies()}
        </details>` : c;
    return r`
      <div class="modes">
        <span class="seg" role="group" aria-label=${e("shelvingMode")}>
          ${Je.map(
      (l) => r`<button
              type="button"
              data-mode=${l}
              aria-pressed=${l === s ? "true" : "false"}
              ?disabled=${!this.admin && !this._allTogether}
              @click=${() => this._setMode(l)}
            >
              ${o(l)}
            </button>`
    )}
        </span>
        <span class="modes-extra">
          ${this._scopes.length > 1 ? r`<label class="all inline">
                <input id="all-accounts" type="checkbox" .checked=${this._allTogether} @change=${this._toggleAll} />
                ${e("allAccounts")}
              </label>` : c}
          <button id="artists-toggle" class="pill" aria-pressed=${this._showArtists} @click=${this._toggleArtists}>
            ${e("artistsTitle")}
          </button>
        </span>
      </div>
      ${i} ${this._showArtists ? this._renderArtists() : c}
      ${this._showArtists ? c : (((d = this._shelving) == null ? void 0 : d.sections) ?? []).map(
      (l, m, h) => {
        var p;
        return r`${l.format && l.format !== ((p = h[m - 1]) == null ? void 0 : p.format) ? r`<h2 class="format-head">
                    ${l.format}
                    (${h.filter((y) => y.format === l.format).reduce((y, f) => y + f.count, 0)})
                  </h2>` : c}<details class="shelf" ?open=${m === 0}>
              <summary>
                <h3>
                  ${l.label}
                  <small>(${l.count} · ${l.first_rank}–${l.last_rank}${l.span && l.count >= 8 ? r` · ${l.span}` : c})</small>
                </h3>
                <span class="chev" aria-hidden="true">›</span>
              </summary>
              <ol start=${l.first_rank}>
                ${l.records.map(
          (y) => r`<li
                    class="shelf-record"
                    data-key=${y.key}
                    role="button"
                    tabindex="0"
                    @click=${() => this._openRecord(y.key)}
                    @keydown=${this._openOnKey(y.key)}
                  >
                    <span class="trigram">${y.trigram ?? ""}</span>
                    <span class="what">${y.title} — ${y.artist}${this._allTogether ? r` <small>(${this._accountName(y.account_id)})</small>` : c}</span>
                    <span class="rank">${y.rank}</span>
                  </li>`
        )}
              </ol>
            </details>`;
      }
    )}
    `;
  }
  _renderRayons(e) {
    const t = this._families;
    if (!this.admin || e !== "genre" || !t || t.preset === "custom") return c;
    const s = this.t, o = t.families.filter((a) => a.optional), i = o.filter((a) => a.enabled).length;
    return r`
      <div class="actions">
        <button id="rayons-toggle" @click=${() => this._showRayons = !this._showRayons}>
          ${s("rayonsTitle")} (${i}/${o.length})
        </button>
      </div>
      ${this._showRayons ? r`<section id="rayons" class="rayons">
            <p><small>${s("rayonsHelp")}</small></p>
            ${o.map(
      (a) => r`<label class="rayon inline">
                <input
                  type="checkbox"
                  data-rayon=${a.id}
                  .checked=${a.enabled}
                  @change=${(d) => this._setRayon(a.id, d.target.checked)}
                />
                ${this._familyLabel(a)} <small>(${j(s("familyRecords"), a.count ?? 0, this.hass.language)})</small>
              </label>`
    )}
          </section>` : c}
    `;
  }
  _renderFamilies() {
    const e = this.t, t = this._families, s = r`<button id="families-toggle" @click=${() => this._toggleFamilies()}>
      ${e("familiesToggle")}
    </button>`;
    return !t || !this._editing ? r`<div class="actions">${s}</div>` : r`
      <div class="actions">${s}</div>
      <section id="families" class="families">
        <h3>${e("familiesTitle")}</h3>
        <p><small>${e("familiesHelp")}</small></p>
        <div class="actions">
          <button id="preset-reset" @click=${() => this._resetShelves()}>${e("resetShelves")}</button>
        </div>
        ${this._draft.map(
      (o, i) => r`<div class="family" data-family=${o.id}>
            <label class="inline">
              <input
                class="f-enabled"
                type="checkbox"
                .checked=${o.enabled}
                @change=${(a) => this._patchFamily(o.id, { enabled: a.target.checked })}
              />
              ${e("familyEnabled")}
            </label>
            <label>${e("familyName")}
              <input
                class="f-name"
                .value=${this._familyLabel(o)}
                @change=${(a) => this._renameFamily(o, a.target.value)}
              />
            </label>
            <label>${e("familyPriority")}
              <input
                class="f-priority"
                type="number"
                .value=${String(o.priority)}
                @change=${(a) => this._patchFamily(o.id, { priority: Number(a.target.value) })}
              />
            </label>
            <fieldset class="genres">
              <legend>${e("familyGenres")}</legend>
              ${t.discogs_genres.map(
        (a) => r`<label class="inline">
                  <input
                    type="checkbox"
                    class="f-genre"
                    data-genre=${a}
                    .checked=${o.genres.includes(a)}
                    @change=${(d) => this._toggleGenre(o.id, a, d.target.checked)}
                  />
                  ${this._genreName(a)}
                </label>`
      )}
            </fieldset>
            <label>${e("familyStyles")}
              <textarea
                class="f-styles"
                .value=${o.styles.join(", ")}
                @change=${(a) => this._patchFamily(o.id, {
        styles: a.target.value.split(",").map((d) => d.trim()).filter(Boolean)
      })}
              ></textarea>
            </label>
            <small>${j(e("familyRecords"), o.count ?? 0, this.hass.language)}</small>
            <div class="actions">
              <button class="f-up" ?disabled=${i === 0} @click=${() => this._moveFamily(o.id, -1)}>${e("familyUp")}</button>
              <button class="f-down" ?disabled=${i === this._draft.length - 1} @click=${() => this._moveFamily(o.id, 1)}>${e("familyDown")}</button>
              <button class="f-delete danger" @click=${() => this._draft = this._draft.filter((a) => a.id !== o.id)}>${e("familyDelete")}</button>
            </div>
          </div>`
    )}
        <div class="actions">
          <button id="family-add" @click=${() => this._addFamily()}>${e("familyAdd")}</button>
          <button id="families-save" @click=${() => this._saveFamilies()}>${e("familiesSave")}</button>
        </div>
        ${this._unclassified().length ? r`<h4>${e("familiesUnclassified")}</h4>
              <ul class="unclassified">
                ${this._unclassified().map(
      (o) => r`<li data-style=${o.style}>
                    ${o.style} <small>(${o.count})</small>
                    <select @change=${(i) => this._fileStyle(o.style, i.target.value)}>
                      <option value="">${e("familiesAddTo")}</option>
                      ${this._draft.map((i) => r`<option value=${i.id}>${this._familyLabel(i)}</option>`)}
                    </select>
                  </li>`
    )}
              </ul>` : c}
      </section>
    `;
  }
  _renderStats() {
    const e = this.t, t = this._stats;
    if (!t) return c;
    const s = (i, a) => r`
      <section>
        <h3>${e(i)}</h3>
        <ol>${a.map((d) => r`<li>${d.name} <small>(${d.plays})</small></li>`)}</ol>
      </section>
    `, o = (i, a, d) => r`<div class="figure"><dd id=${d ?? c}>${a}</dd><dt>${e(i)}</dt></div>`;
    return r`
      <dl class="figures">
        ${o("statsRecords", t.records, "stat-records")} ${o("statsNever", `${t.never_played_share} %`)}
        ${o("statsWeek", t.plays_week)} ${o("statsMonth", t.plays_month)}
        ${o("statsYear", t.plays_year)} ${o("statsTotal", t.plays_total)}
      </dl>
      <div class="tops">
        ${s("topRecords", t.top_records)} ${s("topArtists", t.top_artists)} ${s("topGenres", t.top_genres)}
      </div>
    `;
  }
};
O.properties = {
  hass: { attribute: !1 },
  narrow: { type: Boolean },
  panel: { attribute: !1 },
  _scopes: { state: !0 },
  _scope: { state: !0 },
  _tab: { state: !0 },
  _records: { state: !0 },
  _total: { state: !0 },
  _offset: { state: !0 },
  _query: { state: !0 },
  _selected: { state: !0 },
  _plays: { state: !0 },
  _picked: { state: !0 },
  _filters: { state: !0 },
  _facets: { state: !0 },
  _notPlayedDays: { state: !0 },
  _lastRediscovery: { state: !0 },
  _pickedPlayed: { state: !0 },
  _shelving: { state: !0 },
  _allTogether: { state: !0 },
  _families: { state: !0 },
  _choices: { state: !0 },
  _editing: { state: !0 },
  _view: { state: !0 },
  _filtersOpen: { state: !0 },
  _showRayons: { state: !0 },
  _showArtists: { state: !0 },
  _sortArtists: { state: !0 },
  _draft: { state: !0 },
  _stats: { state: !0 },
  _message: { state: !0 },
  _syncing: { state: !0 },
  _error: { state: !0 }
}, O.styles = Y`
    :host { display: block; padding: 16px; color: var(--primary-text-color); font-family: var(--paper-font-body1_-_font-family, sans-serif); }
    .page { max-width: 1100px; margin: 0 auto; }
    .muted { color: var(--secondary-text-color); }

    /* header and tabs: text and an underline, no filled buttons */
    header { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; justify-content: space-between; }
    header h1 { margin: 0 auto 4px 0; font-size: 1.4em; font-weight: 500; }
    nav { display: flex; gap: 22px; margin: 4px 0 16px; border-bottom: 1px solid var(--divider-color, #ddd); overflow-x: auto; scrollbar-width: none; }
    nav::-webkit-scrollbar { display: none; }
    button.tab { background: none; border: 0; border-bottom: 2px solid transparent; border-radius: 0; padding: 10px 0 8px; color: var(--secondary-text-color); white-space: nowrap; flex: none; }
    button.tab:hover { color: var(--primary-text-color); }
    button.tab.active { background: none; color: var(--primary-text-color); border-bottom-color: var(--primary-color); font-weight: 600; }
    button.tab:hover:not(:disabled) { border-color: transparent; }
    button.tab.active:hover:not(:disabled) { border-bottom-color: var(--primary-color); }

    /* controls */
    button, select, input, textarea { font: inherit; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--divider-color, #ccc); background: var(--card-background-color, #fff); color: inherit; }
    button { cursor: pointer; }
    button:hover:not(:disabled) { border-color: var(--secondary-text-color); }
    button:focus-visible, li[role="button"]:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    button.primary { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
    button.danger { color: var(--error-color, #b00020); }
    button.pill { border-radius: 999px; padding: 8px 16px; }
    .filters-count { display: inline-grid; place-items: center; min-width: 18px; height: 18px; padding: 0 5px; margin-left: 4px; border-radius: 999px; background: var(--primary-color); color: var(--text-primary-color, #fff); font-size: 0.75em; }
    .seg { display: inline-flex; border: 1px solid var(--divider-color, #ccc); border-radius: 999px; overflow: hidden; background: var(--card-background-color, #fff); }
    .seg button { border: 0; border-radius: 0; background: none; padding: 8px 14px; color: var(--secondary-text-color); }
    .seg button[aria-pressed="true"] { color: var(--primary-text-color); background: color-mix(in srgb, var(--primary-color) 18%, transparent); font-weight: 600; }

    /* toolbar and filters */
    .tools { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin: 0 0 10px; }
    .tools .clearable { flex: 1 1 140px; min-width: 0; }
    .tools .clearable input { border-radius: 999px; padding-left: 16px; }
    .filters, .actions { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
    .filters input { flex: 1 1 160px; }
    .filters-panel { border: 1px solid var(--divider-color, #ddd); border-radius: 12px; padding: 12px; margin: 0 0 10px; background: var(--card-background-color, #fff); }
    .filters-panel[hidden] { display: none; }
    .filters-panel .filters, .filters-panel .decades { margin: 0 0 8px; }
    .chosen { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 8px; }
    button.active-chip { border: 0; border-radius: 999px; padding: 4px 12px; background: color-mix(in srgb, var(--primary-color) 16%, transparent); }
    .clearable { position: relative; flex: 1 1 160px; display: flex; }
    .clearable input { flex: 1; min-width: 0; padding-right: 34px; }
    button.clear-input { position: absolute; right: 4px; top: 50%; transform: translateY(-50%); padding: 0 8px; border: none; background: none; font-size: 1.3em; line-height: 1.6; color: var(--secondary-text-color); }
    .decades { display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0; }
    button.decade-chip { border-radius: 999px; padding: 4px 12px; }
    button.decade-chip.on { background: var(--primary-color); color: var(--text-primary-color, #fff); border-color: var(--primary-color); }
    button.decade-chip small { opacity: 0.7; }
    .count { margin: 4px 0 12px; color: var(--secondary-text-color); }

    /* place and trigram */
    .place { display: inline-block; margin-top: 2px; padding: 2px 10px; border-radius: 999px; background: var(--secondary-background-color, #eee); font-size: 0.9em; }
    .trigram { font-family: monospace; font-weight: 600; letter-spacing: 0.05em; }

    /* the wall of covers */
    ul.records { list-style: none; padding: 0; margin: 0; }
    ul.records.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(138px, 1fr)); gap: 18px 14px; }
    li.cell { display: block; min-width: 0; cursor: pointer; }
    li.cell .cover { position: relative; aspect-ratio: 1; border-radius: 6px; overflow: hidden; background: var(--secondary-background-color, #eee); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25); transition: transform 0.15s, box-shadow 0.15s; }
    li.cell:hover .cover, li.cell:focus-visible .cover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35); }
    li.cell .cover img { display: block; width: 100%; height: 100%; object-fit: cover; }
    li.cell .tri { position: absolute; left: 6px; bottom: 6px; padding: 4px 6px; border-radius: 4px; background: rgba(0, 0, 0, 0.65); color: #fff; font: 600 11px/1 monospace; letter-spacing: 0.06em; }
    li.cell .t, li.cell .a { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
    li.cell .t { margin-top: 8px; font-weight: 600; }
    li.cell .a { color: var(--secondary-text-color); font-size: 0.9em; }
    @media (prefers-reduced-motion: reduce) { li.cell .cover { transition: none; } }

    /* the list */
    li.record-row:not(.cell), li.result-row { display: flex; gap: 12px; align-items: center; padding: 8px 4px; border-bottom: 1px solid var(--divider-color, #ddd); cursor: pointer; }
    li.record-row:not(.cell):hover { background: color-mix(in srgb, var(--primary-text-color) 5%, transparent); }
    li.record-row .meta { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; flex: 1; }
    .format-head { font-size: 1.05em; margin: 18px 0 6px; padding-bottom: 4px; border-bottom: 1px solid var(--divider-color, #ccc); }
    li.record-row .record-lines p { font-size: 0.9em; }
    .thumb { width: 48px; height: 48px; object-fit: cover; border-radius: 4px; background: var(--secondary-background-color, #eee); flex: none; }
    .chip { background: var(--secondary-background-color, #eee); border-radius: 12px; padding: 2px 10px; }
    li.shelf-record { cursor: pointer; }
    li.shelf-record:hover, li.shelf-record:focus { background: var(--secondary-background-color, #eee); }

    /* the record, in a pop-in */
    dialog.sheet-dialog { padding: 0; border: none; border-radius: 16px; width: min(94vw, 460px); max-height: 92vh; overflow: auto; background: var(--card-background-color, #fff); color: var(--primary-text-color, #212121); box-shadow: 0 12px 40px rgba(0, 0, 0, 0.45); }
    dialog.sheet-dialog::backdrop { background: rgba(0, 0, 0, 0.6); }
    .sheet { position: relative; padding: 16px 20px 20px; }
    .sheet img.cover { display: block; width: min(100%, 320px); height: auto; margin: 0 auto 14px; border-radius: 10px; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35); }
    .sheet h2 { margin: 0 0 4px; font-size: 1.3em; font-weight: 500; overflow-wrap: anywhere; }
    .sheet p { margin: 2px 0; overflow-wrap: anywhere; }
    .sheet dl { display: grid; grid-template-columns: max-content 1fr; gap: 6px 16px; margin: 14px 0 0; }
    .sheet dt { color: var(--secondary-text-color); }
    .sheet dd { margin: 0; overflow-wrap: anywhere; white-space: pre-line; }
    .sheet h3 { margin: 16px 0 6px; font-size: 1em; }
    .sheet ul.plays { list-style: none; padding: 0; margin: 0; }
    .sheet ul.plays li { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 4px 0; border-bottom: 1px solid var(--divider-color, #ddd); }
    button.close { position: absolute; top: 12px; right: 12px; z-index: 1; width: 36px; height: 36px; padding: 0; border-radius: 50%; font-size: 1.4em; line-height: 1; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.4); }
    .detail { display: flex; gap: 16px; flex-wrap: wrap; margin: 4px 0; }
    .detail > div { min-width: 0; flex: 1; }
    .detail label { margin: 8px 0 4px; }
    details.edit { margin-top: 14px; border-top: 1px dashed var(--divider-color, #ccc); padding-top: 10px; }
    details.edit > summary { cursor: pointer; font-weight: 600; padding: 4px 0; }
    .sort-editor { margin: 12px 0; }
    .sort-editor label { display: block; margin: 8px 0; }

    /* shelving */
    .modes { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin: 0 0 12px; }
    .modes-extra { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; }
    .seg button:disabled { opacity: 0.6; cursor: default; }
    details.settings { margin: 0 0 12px; }
    details.settings > summary { display: inline-block; cursor: pointer; list-style: none; border: 1px solid var(--divider-color, #ccc); border-radius: 999px; padding: 8px 16px; background: var(--card-background-color, #fff); }
    details.settings > summary:hover { border-color: var(--secondary-text-color); }
    details.settings > summary::-webkit-details-marker { display: none; }
    details.settings[open] > summary { margin-bottom: 8px; }
    details.shelf { border-top: 1px solid var(--divider-color, #ddd); }
    details.shelf > summary { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 4px; cursor: pointer; list-style: none; }
    details.shelf > summary::-webkit-details-marker { display: none; }
    details.shelf h3 { margin: 0; font-size: 1.15em; font-weight: 600; }
    details.shelf h3 small { font-weight: 400; color: var(--secondary-text-color); font-size: 0.75em; margin-left: 6px; }
    details.shelf .chev { color: var(--secondary-text-color); transition: transform 0.15s; }
    details.shelf[open] .chev { transform: rotate(90deg); }
    details.shelf ol { list-style: none; margin: 0; padding: 0 4px 10px; }
    li.shelf-record { display: grid; grid-template-columns: 3.2em 1fr auto; gap: 12px; align-items: baseline; padding: 6px 8px; border-radius: 6px; }
    li.shelf-record .what { min-width: 0; overflow-wrap: anywhere; }
    li.shelf-record .rank { color: var(--secondary-text-color); font-size: 0.85em; }
    @media (prefers-reduced-motion: reduce) { details.shelf .chev { transition: none; } }

    /* the pick: the same card as on the dashboard */
    ${mE}
    .pickcard.card { border: 1px solid var(--divider-color, #ddd); border-radius: 14px; padding: 16px; margin: 0 0 14px; background: var(--card-background-color, #fff); }
    .pick-actions { margin-top: 16px; }
    .pick-actions button { flex: 1 1 140px; padding: 10px 14px; border-radius: 10px; }
    button.secondary { background: transparent; color: var(--primary-text-color); border-color: var(--divider-color, #727272); }
    button.secondary:disabled { opacity: 0.7; }
    button:disabled { cursor: default; }
    details.refine > summary { display: inline-block; cursor: pointer; list-style: none; border: 1px solid var(--divider-color, #ccc); border-radius: 999px; padding: 8px 16px; background: var(--card-background-color, #fff); }
    details.refine > summary::-webkit-details-marker { display: none; }
    details.refine > summary:hover { border-color: var(--secondary-text-color); }
    details.refine[open] > summary { margin-bottom: 10px; }

    form { display: grid; gap: 8px; max-width: 480px; }
    label { display: grid; gap: 4px; }
    .artist-row { display: flex; gap: 8px; align-items: center; padding: 4px 0; flex-wrap: wrap; }
    .artist-row.corrected .artist-trigram { border-color: var(--primary-color, #03a9f4); }
    .artist-trigram { font-family: monospace; font-weight: 600; text-transform: uppercase; width: 4em; }
    .family { border: 1px solid var(--divider-color, #ccc); border-radius: 8px; padding: 8px; margin: 8px 0; display: grid; gap: 6px; }
    fieldset.genres { display: flex; flex-wrap: wrap; gap: 4px 14px; border: 1px solid var(--divider-color, #ccc); border-radius: 8px; }
    label.inline { display: flex; align-items: center; gap: 6px; }
    .error { color: var(--error-color, #b00020); }
    .message { color: var(--success-color, #2e7d32); }
    .pager { display: flex; gap: 8px; margin-top: 16px; }
    .figures { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 16px; margin: 0 0 24px; }
    .figure { border-bottom: 1px solid var(--divider-color, #ddd); padding: 0 0 10px; }
    .figure dd { margin: 0; font-size: 1.8em; font-weight: 600; line-height: 1.2; }
    .figure dt { color: var(--secondary-text-color); font-size: 0.9em; }
    .tops { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 8px 32px; }
    .tops h3 { margin: 0 0 6px; font-size: 1em; }
    .tops ol { margin: 0; padding-left: 1.4em; }
    .tops li { padding: 2px 0; overflow-wrap: anywhere; }
    video { max-width: 100%; border-radius: 8px; }
  `;
let ee = O;
customElements.get("vinyl-library-panel") || customElements.define("vinyl-library-panel", ee);
