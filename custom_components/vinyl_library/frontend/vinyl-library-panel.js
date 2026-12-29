/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const F = globalThis, te = F.ShadowRoot && (F.ShadyCSS === void 0 || F.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, se = Symbol(), ie = /* @__PURE__ */ new WeakMap();
let _e = class {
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
const ze = (n) => new _e(typeof n == "string" ? n : n + "", void 0, se), Y = (n, ...e) => {
  const t = n.length === 1 ? n[0] : e.reduce((s, o, i) => s + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(o) + n[i + 1], n[0]);
  return new _e(t, n, se);
}, Ee = (n, e) => {
  if (te) n.adoptedStyleSheets = e.map((t) => t instanceof CSSStyleSheet ? t : t.styleSheet);
  else for (const t of e) {
    const s = document.createElement("style"), o = F.litNonce;
    o !== void 0 && s.setAttribute("nonce", o), s.textContent = t.cssText, n.appendChild(s);
  }
}, ne = te ? (n) => n : (n) => n instanceof CSSStyleSheet ? ((e) => {
  let t = "";
  for (const s of e.cssRules) t += s.cssText;
  return ze(t);
})(n) : n;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const { is: je, defineProperty: He, getOwnPropertyDescriptor: Fe, getOwnPropertyNames: Me, getOwnPropertySymbols: Le, getPrototypeOf: Ue } = Object, g = globalThis, re = g.trustedTypes, Ge = re ? re.emptyScript : "", q = g.reactiveElementPolyfillSupport, R = (n, e) => n, Z = { toAttribute(n, e) {
  switch (e) {
    case Boolean:
      n = n ? Ge : null;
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
} }, ke = (n, e) => !je(n, e), le = { attribute: !0, type: String, converter: Z, reflect: !1, useDefault: !1, hasChanged: ke };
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
      o !== void 0 && He(this.prototype, e, o);
    }
  }
  static getPropertyDescriptor(e, t, s) {
    const { get: o, set: i } = Fe(this.prototype, e) ?? { get() {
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
    const e = Ue(this);
    e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(R("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(R("properties"))) {
      const t = this.properties, s = [...Me(t), ...Le(t)];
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
    return Ee(e, this.constructor.elementStyles), e;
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
      if (o === !1 && (i = this[e]), s ?? (s = d.getPropertyOptions(e)), !((s.hasChanged ?? ke)(i, t) || s.useDefault && s.reflect && i === ((a = this._$Ej) == null ? void 0 : a.get(e)) && !this.hasAttribute(d._$Eu(e, s)))) return;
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
const T = globalThis, ce = (n) => n, L = T.trustedTypes, de = L ? L.createPolicy("lit-html", { createHTML: (n) => n }) : void 0, Se = "$lit$", f = `lit$${Math.random().toFixed(9).slice(2)}$`, we = "?" + f, Oe = `<${we}>`, S = document, N = () => S.createComment(""), D = (n) => n === null || typeof n != "object" && typeof n != "function", oe = Array.isArray, Ye = (n) => oe(n) || typeof (n == null ? void 0 : n[Symbol.iterator]) == "function", V = `[ 	
\f\r]`, P = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, me = /-->/g, pe = />/g, v = RegExp(`>|${V}(?:([^\\s"'>=/]+)(${V}*=${V}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), $e = /'/g, he = /"/g, Ae = /^(?:script|style|textarea|title)$/i, Be = (n) => (e, ...t) => ({ _$litType$: n, strings: e, values: t }), r = Be(1), A = Symbol.for("lit-noChange"), c = Symbol.for("lit-nothing"), ye = /* @__PURE__ */ new WeakMap(), b = S.createTreeWalker(S, 129);
function xe(n, e) {
  if (!oe(n) || !n.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return de !== void 0 ? de.createHTML(e) : e;
}
const qe = (n, e) => {
  const t = n.length - 1, s = [];
  let o, i = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = P;
  for (let d = 0; d < t; d++) {
    const l = n[d];
    let m, h, p = -1, y = 0;
    for (; y < l.length && (a.lastIndex = y, h = a.exec(l), h !== null); ) y = a.lastIndex, a === P ? h[1] === "!--" ? a = me : h[1] !== void 0 ? a = pe : h[2] !== void 0 ? (Ae.test(h[2]) && (o = RegExp("</" + h[2], "g")), a = v) : h[3] !== void 0 && (a = v) : a === v ? h[0] === ">" ? (a = o ?? P, p = -1) : h[1] === void 0 ? p = -2 : (p = a.lastIndex - h[2].length, m = h[1], a = h[3] === void 0 ? v : h[3] === '"' ? he : $e) : a === he || a === $e ? a = v : a === me || a === pe ? a = P : (a = v, o = void 0);
    const u = a === v && n[d + 1].startsWith("/>") ? " " : "";
    i += a === P ? l + Oe : p >= 0 ? (s.push(m), l.slice(0, p) + Se + l.slice(p) + f + u) : l + f + (p === -2 ? d : u);
  }
  return [xe(n, i + (n[t] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), s];
};
class C {
  constructor({ strings: e, _$litType$: t }, s) {
    let o;
    this.parts = [];
    let i = 0, a = 0;
    const d = e.length - 1, l = this.parts, [m, h] = qe(e, t);
    if (this.el = C.createElement(m, s), b.currentNode = this.el.content, t === 2 || t === 3) {
      const p = this.el.content.firstChild;
      p.replaceWith(...p.childNodes);
    }
    for (; (o = b.nextNode()) !== null && l.length < d; ) {
      if (o.nodeType === 1) {
        if (o.hasAttributes()) for (const p of o.getAttributeNames()) if (p.endsWith(Se)) {
          const y = h[a++], u = o.getAttribute(p).split(f), E = /([.?@])?(.*)/.exec(y);
          l.push({ type: 1, index: i, name: E[2], strings: u, ctor: E[1] === "." ? We : E[1] === "?" ? Ke : E[1] === "@" ? Ie : B }), o.removeAttribute(p);
        } else p.startsWith(f) && (l.push({ type: 6, index: i }), o.removeAttribute(p));
        if (Ae.test(o.tagName)) {
          const p = o.textContent.split(f), y = p.length - 1;
          if (y > 0) {
            o.textContent = L ? L.emptyScript : "";
            for (let u = 0; u < y; u++) o.append(p[u], N()), b.nextNode(), l.push({ type: 2, index: ++i });
            o.append(p[y], N());
          }
        }
      } else if (o.nodeType === 8) if (o.data === we) l.push({ type: 2, index: i });
      else {
        let p = -1;
        for (; (p = o.data.indexOf(f, p + 1)) !== -1; ) l.push({ type: 7, index: i }), p += f.length - 1;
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
class Ve {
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
        l.type === 2 ? m = new z(i, i.nextSibling, this, e) : l.type === 1 ? m = new l.ctor(i, l.name, l.strings, this, e) : l.type === 6 && (m = new Ze(i, this, e)), this._$AV.push(m), l = s[++d];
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
    e = x(this, e, t), D(e) ? e === c || e == null || e === "" ? (this._$AH !== c && this._$AR(), this._$AH = c) : e !== this._$AH && e !== A && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Ye(e) ? this.k(e) : this._(e);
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
    const { values: t, _$litType$: s } = e, o = typeof s == "number" ? this._$AC(e) : (s.el === void 0 && (s.el = C.createElement(xe(s.h, s.h[0]), this.options)), s);
    if (((i = this._$AH) == null ? void 0 : i._$AD) === o) this._$AH.p(t);
    else {
      const a = new Ve(o, this), d = a.u(this.options);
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
class We extends B {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === c ? void 0 : e;
  }
}
class Ke extends B {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== c);
  }
}
class Ie extends B {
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
class Ze {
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
const Je = (n, e, t) => {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = Je(t, this.renderRoot, this.renderOptions);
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
var be;
k._$litElement$ = !0, k.finalized = !0, (be = _.litElementHydrateSupport) == null || be.call(_, { LitElement: k });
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
], Pe = ["Generic", "No Cover", ...ae], Qe = ["artist", "genre", "style", "year"];
class ue {
  constructor(e) {
    this.hass = e, this.scopes = () => this.call("scopes"), this.sync = () => this.call("sync"), this.records = (t) => this.call("records", t), this.facets = (t) => this.call("facets", { scope: t }), this.record = (t) => this.call("record", { key: t }), this.plays = (t) => this.call("plays", { record: t }), this.pick = (t, s, o) => this.call("pick", { scope: t, rediscovery: o, ...s }), this.logPlay = (t, s) => this.call("log_play", { record: t, ...s && { timestamp: s } }), this.deletePlay = (t) => this.call("delete_play", { play_id: t }), this.stats = (t) => this.call("stats", { scope: t }), this.shelving = (t, s) => this.call("shelving", { scope: t, ...s && { mode: s } }), this.setRayon = (t, s) => this.call("set_rayon", { rayon: t, enabled: s }), this.families = () => this.call("families"), this.applyPreset = (t) => this.call("apply_preset", { preset: t }), this.setFamilies = (t) => this.call("set_families", { families: t }), this.setFamilyOverride = (t, s) => this.call("set_family_override", { record: t, family: s }), this.sortArtists = () => this.call("sort_artists"), this.setSortOverride = (t, s, o) => this.call("set_sort_override", { key: t, name: s, trigram: o }), this.setSetting = (t, s, o) => this.call("set_setting", { scope: t, name: s, value: o }), this.updateRecord = (t, s) => this.call("update_record", { record: t, ...s }), this.remove = (t) => this.call("remove_record", { record: t, confirm: !0 });
  }
  call(e, t = {}) {
    return this.hass.callWS({ type: `vinyl_library/${e}`, ...t });
  }
}
const fe = { zh: "zh-Hans", "zh-cn": "zh-Hans", "zh-sg": "zh-Hans", no: "nb", nn: "nb" }, Xe = /* @__PURE__ */ new Set(["zh-hant", "zh-tw", "zh-hk", "zh-mo"]);
function Re(n, e) {
  if (!n) return "en";
  const t = n.trim().replace(/_/g, "-").toLowerCase();
  if (Xe.has(t)) return "en";
  const s = new Map(e.map((i) => [i.toLowerCase(), i])), o = t.split("-")[0];
  for (const i of [t, fe[t], o, fe[o]]) {
    const a = i && s.get(i.toLowerCase());
    if (a) return a;
  }
  return "en";
}
const et = "Vinyl Library", tt = "Sbírka", st = "Výběr", ot = "Řazení", at = "Statistiky", it = "Hledat název nebo interpreta", nt = "Ostatní", rt = "Žánry", lt = "Styly", ct = "Vlastníci", dt = "Formáty", mt = "Desetiletí", pt = "Bez roku", $t = "Zrušit filtry", ht = "Filtry", yt = "Odebrat", ut = "Obaly", ft = "Seznam", gt = "Upravit", vt = "Vydavatel", bt = "Nastavení", _t = "Zavřít", kt = "Zrušit vše", St = "Vymazat pole", wt = "Hledat…", At = "Nic k výběru", xt = "Přehráno dne (volitelné)", Pt = "Nepřehráno už (dny)", Rt = "{count, plural, one {# deska} few {# desky} many {# desky} other {# desek}}", Tt = "Nebyla nalezena žádná deska.", Nt = "Předchozí", Dt = "Další", Ct = "Vlastník", zt = "Stav desky", Et = "Stav obalu", jt = "Poznámky", Ht = "Uložit", Ft = "Přehrání", Mt = "Naposledy přehráno:", Lt = "Nikdy", Ut = "Smazat", Gt = "Odebrat z Discogs", Ot = "Odebrat tuto desku z Discogs? Její přehrání zůstanou zachována.", Yt = "Zpět", Bt = "Pustit něco", qt = "Pustit něco jiného", Vt = "Znovuobjevit něco", Wt = "Znovuobjevit něco jiného", Kt = "Označit jako přehráno", It = "Přehráno ✓", Zt = "Nikdy nepřehráno", Jt = "Zobrazit podrobnosti", Qt = "Upřesnit výběr", Xt = "Police", es = "Režim řazení", ts = "Všechny účty dohromady", ss = "Police", os = "Police sdružuje styly a žánry z Discogs. Deska patří na první polici (s nejnižším číslem priority), která uvádí některý z jejích stylů; pokud žádná, pak na první polici, která uvádí některý z jejích žánrů.", as = "Pokročilé: upravit police", is = "Volitelné police", ns = "Zapněte police, které chcete. Deska pak opustí svůj žánr a přejde na polici, která jí sedí lépe.", rs = "Zpět na výchozí police", ls = "Nahradit vaše police výchozími? Vaše volby pro jednotlivé desky zůstanou zachovány.", cs = "Zapnutá", ds = "Název", ms = "Žánry Discogs (použijí se, když nesedí žádný styl)", ps = "Styly (oddělené čárkami, kontrolují se jako první)", $s = "Priorita", hs = "Posunout nahoru", ys = "Posunout dolů", us = "Smazat", fs = "Přidat polici", gs = "Nová police", vs = "{count, plural, one {# deska} few {# desky} many {# desky} other {# desek}}", bs = "Uložit police", _s = "Police uloženy.", ks = "Styly mimo police", Ss = "Přidat do…", ws = "Přesunout na jinou polici", As = "Zařazeno pod", xs = "Jméno pro zařazení", Ps = "Trigram", Rs = "Uložit", Ts = "Zpět na automatické", Ns = "První tři písmena jména, pod kterým je deska zařazena. Změňte jméno a trigram se změní s ním; nebo zadejte vlastní.", Ds = "Uloženo.", Cs = "Interpreti", zs = "Všichni interpreti v pořadí polic, s trigramem napsaným na polici. Opravte trigram, chcete-li interpreta zařadit jinam.", Es = "{count, plural, one {# deska} few {# desky} many {# desky} other {# desek}}", js = "Automaticky", Hs = "Interpret", Fs = "Žánr", Ms = "Styl", Ls = "Rok", Us = "Desky", Gs = "Nikdy nepřehrané", Os = "Přehrání tento týden", Ys = "Přehrání tento měsíc", Bs = "Přehrání letos", qs = "Přehrání celkem", Vs = "Nejhranější desky", Ws = "Nejhranější interpreti", Ks = "Nejhranější žánry", Is = "Účet", Zs = "—", Js = "Něco se pokazilo", Qs = "Synchronizovat", Xs = "Synchronizace…", eo = "Synchronizováno. Přidáno: {added} · Odebráno: {removed}", to = "Synchronizace se nezdařila:", so = {
  title: et,
  tabCollection: tt,
  tabPick: st,
  tabShelving: ot,
  tabStats: at,
  search: it,
  genreNonMusic: nt,
  genres: rt,
  styles: lt,
  owners: ct,
  formats: dt,
  decades: mt,
  noYear: pt,
  clearFilters: $t,
  filtersButton: ht,
  removeFilter: yt,
  viewCovers: ut,
  viewList: ft,
  edit: gt,
  label: vt,
  settings: bt,
  close: _t,
  clearSelection: kt,
  erase: St,
  filterSearch: wt,
  noChoice: At,
  playedAt: xt,
  notPlayedDays: Pt,
  records: Rt,
  noRecords: Tt,
  previous: Nt,
  next: Dt,
  owner: Ct,
  mediaCondition: zt,
  sleeveCondition: Et,
  notes: jt,
  save: Ht,
  plays: Ft,
  lastPlayed: Mt,
  never: Lt,
  deletePlay: Ut,
  remove: Gt,
  confirmRemove: Ot,
  back: Yt,
  pick: Bt,
  reroll: qt,
  rediscover: Vt,
  rediscoverAgain: Wt,
  markPlayed: Kt,
  played: It,
  neverPlayed: Zt,
  openDetails: Jt,
  refine: Qt,
  shelfPosition: Xt,
  shelvingMode: es,
  allAccounts: ts,
  familiesTitle: ss,
  familiesHelp: os,
  familiesToggle: as,
  rayonsTitle: is,
  rayonsHelp: ns,
  resetShelves: rs,
  confirmReset: ls,
  familyEnabled: cs,
  familyName: ds,
  familyGenres: ms,
  familyStyles: ps,
  familyPriority: $s,
  familyUp: hs,
  familyDown: ys,
  familyDelete: us,
  familyAdd: fs,
  familyNew: gs,
  familyRecords: vs,
  familiesSave: bs,
  familiesSaved: _s,
  familiesUnclassified: ks,
  familiesAddTo: Ss,
  familyOverride: ws,
  sortedUnder: As,
  sortName: xs,
  sortTrigram: Ps,
  sortSave: Rs,
  sortReset: Ts,
  sortHelp: Ns,
  sortSaved: Ds,
  artistsTitle: Cs,
  artistsHelp: zs,
  artistRecords: Es,
  familyAuto: js,
  modeArtist: Hs,
  modeGenre: Fs,
  modeStyle: Ms,
  modeYear: Ls,
  statsRecords: Us,
  statsNever: Gs,
  statsWeek: Os,
  statsMonth: Ys,
  statsYear: Bs,
  statsTotal: qs,
  topRecords: Vs,
  topArtists: Ws,
  topGenres: Ks,
  account: Is,
  none: Zs,
  error: Js,
  sync: Qs,
  syncing: Xs,
  synced: eo,
  syncFailed: to
}, oo = "Vinyl Library", ao = "Samling", io = "Valg", no = "Opstilling", ro = "Statistik", lo = "Søg efter titel eller kunstner", co = "Andet", mo = "Genrer", po = "Stilarter", $o = "Ejere", ho = "Formater", yo = "Årtier", uo = "Uden år", fo = "Ryd filtre", go = "Filtre", vo = "Fjern", bo = "Covers", _o = "Liste", ko = "Rediger", So = "Label", wo = "Indstillinger", Ao = "Luk", xo = "Fravælg alle", Po = "Ryd feltet", Ro = "Søg…", To = "Intet at vælge", No = "Afspillet den (valgfrit)", Do = "Ikke afspillet i (dage)", Co = "{count, plural, one {# plade} other {# plader}}", zo = "Ingen plader fundet.", Eo = "Forrige", jo = "Næste", Ho = "Ejer", Fo = "Pladens stand", Mo = "Omslagets stand", Lo = "Noter", Uo = "Gem", Go = "Afspilninger", Oo = "Sidst afspillet:", Yo = "Aldrig", Bo = "Slet", qo = "Fjern fra Discogs", Vo = "Vil du fjerne denne plade fra Discogs? Dens afspilninger bevares.", Wo = "Tilbage", Ko = "Spil noget", Io = "Spil noget andet", Zo = "Genopdag noget", Jo = "Genopdag noget andet", Qo = "Markér som afspillet", Xo = "Afspillet ✓", ea = "Aldrig afspillet", ta = "Vis detaljer", sa = "Præcisér valget", oa = "Hylde", aa = "Opstillingsmåde", ia = "Alle konti samlet", na = "Hylder", ra = "En hylde samler Discogs-stilarter og -genrer. En plade kommer på den første hylde (laveste prioritetsnummer), der har en af dens stilarter. Hvis ingen har det, kommer den på den første hylde, der har en af dens genrer.", la = "Avanceret: rediger hylderne", ca = "Valgfrie hylder", da = "Slå de hylder til, du vil have. En plade forlader så sin genre til fordel for den hylde, der passer bedre til den.", ma = "Tilbage til standardhylderne", pa = "Vil du erstatte dine hylder med standardhylderne? Dine valg for de enkelte plader bevares.", $a = "Aktiv", ha = "Navn", ya = "Discogs-genrer (bruges, når ingen stil passer)", ua = "Stilarter (adskilt med komma, tjekkes først)", fa = "Prioritet", ga = "Flyt op", va = "Flyt ned", ba = "Slet", _a = "Tilføj en hylde", ka = "Ny hylde", Sa = "{count, plural, one {# plade} other {# plader}}", wa = "Gem hylderne", Aa = "Hylderne er gemt.", xa = "Stilarter uden hylde", Pa = "Føj til…", Ra = "Stil på en anden hylde", Ta = "Sorteret under", Na = "Navn at sortere under", Da = "Trigram", Ca = "Gem", za = "Tilbage til automatisk", Ea = "De første tre bogstaver i det navn, pladen er sorteret under. Ændrer du navnet, følger trigrammet med. Du kan også skrive dit eget.", ja = "Gemt.", Ha = "Kunstnere", Fa = "Alle kunstnere i hyldernes rækkefølge, med det trigram, der står på hylden. Ret et trigram for at sortere en kunstner et andet sted.", Ma = "{count, plural, one {# plade} other {# plader}}", La = "Automatisk", Ua = "Kunstner", Ga = "Genre", Oa = "Stil", Ya = "År", Ba = "Plader", qa = "Aldrig afspillet", Va = "Afspilninger denne uge", Wa = "Afspilninger denne måned", Ka = "Afspilninger i år", Ia = "Afspilninger i alt", Za = "Mest afspillede plader", Ja = "Mest afspillede kunstnere", Qa = "Mest afspillede genrer", Xa = "Konto", ei = "—", ti = "Noget gik galt", si = "Synkroniser", oi = "Synkroniserer…", ai = "Synkroniseret. Tilføjet: {added} · Fjernet: {removed}", ii = "Kunne ikke synkronisere:", ni = {
  title: oo,
  tabCollection: ao,
  tabPick: io,
  tabShelving: no,
  tabStats: ro,
  search: lo,
  genreNonMusic: co,
  genres: mo,
  styles: po,
  owners: $o,
  formats: ho,
  decades: yo,
  noYear: uo,
  clearFilters: fo,
  filtersButton: go,
  removeFilter: vo,
  viewCovers: bo,
  viewList: _o,
  edit: ko,
  label: So,
  settings: wo,
  close: Ao,
  clearSelection: xo,
  erase: Po,
  filterSearch: Ro,
  noChoice: To,
  playedAt: No,
  notPlayedDays: Do,
  records: Co,
  noRecords: zo,
  previous: Eo,
  next: jo,
  owner: Ho,
  mediaCondition: Fo,
  sleeveCondition: Mo,
  notes: Lo,
  save: Uo,
  plays: Go,
  lastPlayed: Oo,
  never: Yo,
  deletePlay: Bo,
  remove: qo,
  confirmRemove: Vo,
  back: Wo,
  pick: Ko,
  reroll: Io,
  rediscover: Zo,
  rediscoverAgain: Jo,
  markPlayed: Qo,
  played: Xo,
  neverPlayed: ea,
  openDetails: ta,
  refine: sa,
  shelfPosition: oa,
  shelvingMode: aa,
  allAccounts: ia,
  familiesTitle: na,
  familiesHelp: ra,
  familiesToggle: la,
  rayonsTitle: ca,
  rayonsHelp: da,
  resetShelves: ma,
  confirmReset: pa,
  familyEnabled: $a,
  familyName: ha,
  familyGenres: ya,
  familyStyles: ua,
  familyPriority: fa,
  familyUp: ga,
  familyDown: va,
  familyDelete: ba,
  familyAdd: _a,
  familyNew: ka,
  familyRecords: Sa,
  familiesSave: wa,
  familiesSaved: Aa,
  familiesUnclassified: xa,
  familiesAddTo: Pa,
  familyOverride: Ra,
  sortedUnder: Ta,
  sortName: Na,
  sortTrigram: Da,
  sortSave: Ca,
  sortReset: za,
  sortHelp: Ea,
  sortSaved: ja,
  artistsTitle: Ha,
  artistsHelp: Fa,
  artistRecords: Ma,
  familyAuto: La,
  modeArtist: Ua,
  modeGenre: Ga,
  modeStyle: Oa,
  modeYear: Ya,
  statsRecords: Ba,
  statsNever: qa,
  statsWeek: Va,
  statsMonth: Wa,
  statsYear: Ka,
  statsTotal: Ia,
  topRecords: Za,
  topArtists: Ja,
  topGenres: Qa,
  account: Xa,
  none: ei,
  error: ti,
  sync: si,
  syncing: oi,
  synced: ai,
  syncFailed: ii
}, ri = "Vinyl Library", li = "Sammlung", ci = "Auswahl", di = "Regalordnung", mi = "Statistik", pi = "Titel oder Künstler suchen", $i = "Sonstiges", hi = "Genres", yi = "Stile", ui = "Besitzer", fi = "Formate", gi = "Jahrzehnte", vi = "Ohne Jahr", bi = "Filter löschen", _i = "Filter", ki = "Entfernen", Si = "Cover", wi = "Liste", Ai = "Bearbeiten", xi = "Label", Pi = "Einstellungen", Ri = "Schließen", Ti = "Auswahl löschen", Ni = "Feld leeren", Di = "Suchen…", Ci = "Nichts vorhanden", zi = "Gespielt am (optional)", Ei = "Nicht gespielt seit (Tagen)", ji = "{count, plural, one {# Platte} other {# Platten}}", Hi = "Keine Platte gefunden.", Fi = "Zurück", Mi = "Weiter", Li = "Besitzer", Ui = "Zustand der Platte", Gi = "Zustand der Hülle", Oi = "Notizen", Yi = "Speichern", Bi = "Wiedergaben", qi = "Zuletzt gespielt:", Vi = "Nie", Wi = "Löschen", Ki = "Aus Discogs entfernen", Ii = "Diese Platte aus Discogs entfernen? Ihre Wiedergaben bleiben erhalten.", Zi = "Zurück", Ji = "Etwas auflegen", Qi = "Etwas anderes auflegen", Xi = "Etwas wiederentdecken", en = "Etwas anderes wiederentdecken", tn = "Als gespielt markieren", sn = "Gespielt ✓", on = "Nie gespielt", an = "Details anzeigen", nn = "Auswahl eingrenzen", rn = "Regal", ln = "Regalmodus", cn = "Alle Konten zusammen", dn = "Regale", mn = "Ein Regal fasst Discogs-Stile und -Genres zusammen. Eine Platte kommt in das erste Regal (mit der niedrigsten Prioritätsnummer), das einen ihrer Stile enthält. Gibt es keins, kommt sie in das erste Regal, das eines ihrer Genres enthält.", pn = "Erweitert: Regale bearbeiten", $n = "Zusatzregale", hn = "Schalte die Regale ein, die dir gefallen. Eine Platte wechselt dann von ihrem Genre in das Regal, das besser zu ihr passt.", yn = "Zurück zu den Standardregalen", un = "Deine Regale durch die Standardregale ersetzen? Deine Entscheidungen für einzelne Platten bleiben erhalten.", fn = "Aktiv", gn = "Name", vn = "Discogs-Genres (gelten, wenn kein Stil passt)", bn = "Stile (durch Kommas getrennt, werden zuerst geprüft)", _n = "Priorität", kn = "Nach oben", Sn = "Nach unten", wn = "Löschen", An = "Regal hinzufügen", xn = "Neues Regal", Pn = "{count, plural, one {# Platte} other {# Platten}}", Rn = "Regale speichern", Tn = "Regale gespeichert.", Nn = "Stile ohne Regal", Dn = "Hinzufügen zu…", Cn = "In ein anderes Regal stellen", zn = "Einsortiert unter", En = "Name zum Einsortieren", jn = "Kürzel", Hn = "Speichern", Fn = "Zurück zu automatisch", Mn = "Die ersten drei Buchstaben des Namens, unter dem die Platte einsortiert ist. Ändere den Namen, dann folgt das Kürzel, oder gib ein eigenes ein.", Ln = "Gespeichert.", Un = "Künstler", Gn = "Alle Künstler in der Reihenfolge der Regale, mit dem Kürzel, das am Regal steht. Korrigiere ein Kürzel, um einen Künstler woanders einzusortieren.", On = "{count, plural, one {# Platte} other {# Platten}}", Yn = "Automatisch", Bn = "Künstler", qn = "Genre", Vn = "Stil", Wn = "Jahr", Kn = "Platten", In = "Nie gespielt", Zn = "Wiedergaben diese Woche", Jn = "Wiedergaben diesen Monat", Qn = "Wiedergaben dieses Jahr", Xn = "Wiedergaben insgesamt", er = "Meistgespielte Platten", tr = "Meistgespielte Künstler", sr = "Meistgespielte Genres", or = "Konto", ar = "—", ir = "Etwas ist schiefgelaufen", nr = "Synchronisieren", rr = "Wird synchronisiert…", lr = "Synchronisiert. Hinzugefügt: {added} · Entfernt: {removed}", cr = "Synchronisierung fehlgeschlagen:", dr = {
  title: ri,
  tabCollection: li,
  tabPick: ci,
  tabShelving: di,
  tabStats: mi,
  search: pi,
  genreNonMusic: $i,
  genres: hi,
  styles: yi,
  owners: ui,
  formats: fi,
  decades: gi,
  noYear: vi,
  clearFilters: bi,
  filtersButton: _i,
  removeFilter: ki,
  viewCovers: Si,
  viewList: wi,
  edit: Ai,
  label: xi,
  settings: Pi,
  close: Ri,
  clearSelection: Ti,
  erase: Ni,
  filterSearch: Di,
  noChoice: Ci,
  playedAt: zi,
  notPlayedDays: Ei,
  records: ji,
  noRecords: Hi,
  previous: Fi,
  next: Mi,
  owner: Li,
  mediaCondition: Ui,
  sleeveCondition: Gi,
  notes: Oi,
  save: Yi,
  plays: Bi,
  lastPlayed: qi,
  never: Vi,
  deletePlay: Wi,
  remove: Ki,
  confirmRemove: Ii,
  back: Zi,
  pick: Ji,
  reroll: Qi,
  rediscover: Xi,
  rediscoverAgain: en,
  markPlayed: tn,
  played: sn,
  neverPlayed: on,
  openDetails: an,
  refine: nn,
  shelfPosition: rn,
  shelvingMode: ln,
  allAccounts: cn,
  familiesTitle: dn,
  familiesHelp: mn,
  familiesToggle: pn,
  rayonsTitle: $n,
  rayonsHelp: hn,
  resetShelves: yn,
  confirmReset: un,
  familyEnabled: fn,
  familyName: gn,
  familyGenres: vn,
  familyStyles: bn,
  familyPriority: _n,
  familyUp: kn,
  familyDown: Sn,
  familyDelete: wn,
  familyAdd: An,
  familyNew: xn,
  familyRecords: Pn,
  familiesSave: Rn,
  familiesSaved: Tn,
  familiesUnclassified: Nn,
  familiesAddTo: Dn,
  familyOverride: Cn,
  sortedUnder: zn,
  sortName: En,
  sortTrigram: jn,
  sortSave: Hn,
  sortReset: Fn,
  sortHelp: Mn,
  sortSaved: Ln,
  artistsTitle: Un,
  artistsHelp: Gn,
  artistRecords: On,
  familyAuto: Yn,
  modeArtist: Bn,
  modeGenre: qn,
  modeStyle: Vn,
  modeYear: Wn,
  statsRecords: Kn,
  statsNever: In,
  statsWeek: Zn,
  statsMonth: Jn,
  statsYear: Qn,
  statsTotal: Xn,
  topRecords: er,
  topArtists: tr,
  topGenres: sr,
  account: or,
  none: ar,
  error: ir,
  sync: nr,
  syncing: rr,
  synced: lr,
  syncFailed: cr
}, mr = "Vinyl Library", pr = "Collection", $r = "Pick", hr = "Shelving", yr = "Stats", ur = "Search title or artist", fr = "Other", gr = "Genres", vr = "Styles", br = "Owners", _r = "Formats", kr = "Decades", Sr = "No year", wr = "Clear filters", Ar = "Filters", xr = "Remove", Pr = "Covers", Rr = "List", Tr = "Edit", Nr = "Label", Dr = "Settings", Cr = "Close", zr = "Clear", Er = "Clear the field", jr = "Search…", Hr = "Nothing here", Fr = "Played on (optional)", Mr = "Not played for (days)", Lr = "{count, plural, one {# record} other {# records}}", Ur = "No record found.", Gr = "Previous", Or = "Next", Yr = "Owner", Br = "Media condition", qr = "Sleeve condition", Vr = "Notes", Wr = "Save", Kr = "Plays", Ir = "Last played", Zr = "Never", Jr = "Delete", Qr = "Remove from Discogs", Xr = "Remove this record from Discogs? Its plays are kept.", el = "Back", tl = "Play something", sl = "Play something else", ol = "Rediscover something", al = "Rediscover something else", il = "Mark as played", nl = "Played ✓", rl = "Never played", ll = "Show the details", cl = "Refine the pick", dl = "Shelf", ml = "Shelving mode", pl = "All accounts together", $l = "Shelves", hl = "A shelf gathers Discogs styles and genres. A record goes on the first shelf (lowest priority number) that lists one of its styles; if none does, on the first shelf that lists one of its genres.", yl = "Advanced: edit the shelves", ul = "Optional shelves", fl = "Switch on the shelves you want. A record then leaves its genre for the shelf that fits it better.", gl = "Back to the default shelves", vl = "Replace your shelves by the default ones? Your record-by-record choices are kept.", bl = "Enabled", _l = "Name", kl = "Discogs genres (used when no style matches)", Sl = "Styles (comma-separated, checked first)", wl = "Priority", Al = "Move up", xl = "Move down", Pl = "Delete", Rl = "Add a shelf", Tl = "New shelf", Nl = "{count, plural, one {# record} other {# records}}", Dl = "Save the shelves", Cl = "Shelves saved.", zl = "Styles on no shelf", El = "Add to…", jl = "Put on another shelf", Hl = "Filed under", Fl = "Name to file under", Ml = "Trigram", Ll = "Save", Ul = "Back to automatic", Gl = "The first three letters of the name the record is filed under. Change the name and the trigram follows; or type your own.", Ol = "Saved.", Yl = "Artists", Bl = "Every artist in shelf order, with the trigram written on the shelf. Correct a trigram to file an artist elsewhere.", ql = "{count, plural, one {# record} other {# records}}", Vl = "Automatic", Wl = "Artist", Kl = "Genre", Il = "Style", Zl = "Year", Jl = "Records", Ql = "Never played", Xl = "Plays this week", ec = "Plays this month", tc = "Plays this year", sc = "Plays in total", oc = "Top records", ac = "Top artists", ic = "Top genres", nc = "Account", rc = "—", lc = "Something went wrong", cc = "Sync", dc = "Syncing…", mc = "Synced. Added: {added} · Removed: {removed}", pc = "Could not sync:", Te = {
  title: mr,
  tabCollection: pr,
  tabPick: $r,
  tabShelving: hr,
  tabStats: yr,
  search: ur,
  genreNonMusic: fr,
  genres: gr,
  styles: vr,
  owners: br,
  formats: _r,
  decades: kr,
  noYear: Sr,
  clearFilters: wr,
  filtersButton: Ar,
  removeFilter: xr,
  viewCovers: Pr,
  viewList: Rr,
  edit: Tr,
  label: Nr,
  settings: Dr,
  close: Cr,
  clearSelection: zr,
  erase: Er,
  filterSearch: jr,
  noChoice: Hr,
  playedAt: Fr,
  notPlayedDays: Mr,
  records: Lr,
  noRecords: Ur,
  previous: Gr,
  next: Or,
  owner: Yr,
  mediaCondition: Br,
  sleeveCondition: qr,
  notes: Vr,
  save: Wr,
  plays: Kr,
  lastPlayed: Ir,
  never: Zr,
  deletePlay: Jr,
  remove: Qr,
  confirmRemove: Xr,
  back: el,
  pick: tl,
  reroll: sl,
  rediscover: ol,
  rediscoverAgain: al,
  markPlayed: il,
  played: nl,
  neverPlayed: rl,
  openDetails: ll,
  refine: cl,
  shelfPosition: dl,
  shelvingMode: ml,
  allAccounts: pl,
  familiesTitle: $l,
  familiesHelp: hl,
  familiesToggle: yl,
  rayonsTitle: ul,
  rayonsHelp: fl,
  resetShelves: gl,
  confirmReset: vl,
  familyEnabled: bl,
  familyName: _l,
  familyGenres: kl,
  familyStyles: Sl,
  familyPriority: wl,
  familyUp: Al,
  familyDown: xl,
  familyDelete: Pl,
  familyAdd: Rl,
  familyNew: Tl,
  familyRecords: Nl,
  familiesSave: Dl,
  familiesSaved: Cl,
  familiesUnclassified: zl,
  familiesAddTo: El,
  familyOverride: jl,
  sortedUnder: Hl,
  sortName: Fl,
  sortTrigram: Ml,
  sortSave: Ll,
  sortReset: Ul,
  sortHelp: Gl,
  sortSaved: Ol,
  artistsTitle: Yl,
  artistsHelp: Bl,
  artistRecords: ql,
  familyAuto: Vl,
  modeArtist: Wl,
  modeGenre: Kl,
  modeStyle: Il,
  modeYear: Zl,
  statsRecords: Jl,
  statsNever: Ql,
  statsWeek: Xl,
  statsMonth: ec,
  statsYear: tc,
  statsTotal: sc,
  topRecords: oc,
  topArtists: ac,
  topGenres: ic,
  account: nc,
  none: rc,
  error: lc,
  sync: cc,
  syncing: dc,
  synced: mc,
  syncFailed: pc
}, $c = "Vinyl Library", hc = "Colección", yc = "Elegir", uc = "Estantería", fc = "Estadísticas", gc = "Buscar título o artista", vc = "Otros", bc = "Géneros", _c = "Estilos", kc = "Propietarios", Sc = "Formatos", wc = "Décadas", Ac = "Sin año", xc = "Quitar filtros", Pc = "Filtros", Rc = "Quitar", Tc = "Portadas", Nc = "Lista", Dc = "Editar", Cc = "Sello", zc = "Ajustes", Ec = "Cerrar", jc = "Borrar", Hc = "Vaciar el campo", Fc = "Buscar…", Mc = "Nada por aquí", Lc = "Escuchado el (opcional)", Uc = "Sin escuchar desde hace (días)", Gc = "{count, plural, one {# disco} other {# discos}}", Oc = "No se ha encontrado ningún disco.", Yc = "Anterior", Bc = "Siguiente", qc = "Propietario", Vc = "Estado del disco", Wc = "Estado de la funda", Kc = "Notas", Ic = "Guardar", Zc = "Escuchas", Jc = "Última escucha:", Qc = "Nunca", Xc = "Eliminar", ed = "Quitar de Discogs", td = "¿Quitar este disco de Discogs? Sus escuchas se conservan.", sd = "Volver", od = "Escuchar algo", ad = "Escuchar otra cosa", id = "Redescubrir algo", nd = "Redescubrir otra cosa", rd = "Marcar como escuchado", ld = "Escuchado ✓", cd = "Nunca escuchado", dd = "Ver los detalles", md = "Afinar la elección", pd = "Estante", $d = "Modo de estantería", hd = "Todas las cuentas juntas", yd = "Estantes", ud = "Un estante reúne estilos y géneros de Discogs. Un disco va al primer estante (el de número de prioridad más bajo) que incluye uno de sus estilos; si ninguno lo hace, al primer estante que incluye uno de sus géneros.", fd = "Avanzado: editar los estantes", gd = "Estantes opcionales", vd = "Activa los estantes que quieras. Así, un disco deja su género para ir al estante que mejor le encaje.", bd = "Volver a los estantes por defecto", _d = "¿Sustituir tus estantes por los de por defecto? Se conservan las elecciones que hayas hecho disco a disco.", kd = "Activado", Sd = "Nombre", wd = "Géneros de Discogs (se usan si ningún estilo coincide)", Ad = "Estilos (separados por comas, se comprueban primero)", xd = "Prioridad", Pd = "Subir", Rd = "Bajar", Td = "Eliminar", Nd = "Añadir un estante", Dd = "Estante nuevo", Cd = "{count, plural, one {# disco} other {# discos}}", zd = "Guardar los estantes", Ed = "Estantes guardados.", jd = "Estilos sin estante", Hd = "Añadir a…", Fd = "Poner en otro estante", Md = "Archivado como", Ld = "Nombre para archivar", Ud = "Trigrama", Gd = "Guardar", Od = "Volver a automático", Yd = "Las tres primeras letras del nombre con el que se archiva el disco. Cambia el nombre y el trigrama lo sigue; o escribe el tuyo.", Bd = "Guardado.", qd = "Artistas", Vd = "Todos los artistas en el orden de los estantes, con el trigrama escrito en el estante. Corrige un trigrama para archivar a un artista en otro sitio.", Wd = "{count, plural, one {# disco} other {# discos}}", Kd = "Automático", Id = "Artista", Zd = "Género", Jd = "Estilo", Qd = "Año", Xd = "Discos", em = "Nunca escuchados", tm = "Escuchas esta semana", sm = "Escuchas este mes", om = "Escuchas este año", am = "Escuchas en total", im = "Discos más escuchados", nm = "Artistas más escuchados", rm = "Géneros más escuchados", lm = "Cuenta", cm = "—", dm = "Algo ha salido mal", mm = "Sincronizar", pm = "Sincronizando…", $m = "Sincronizado. Añadidos: {added} · Quitados: {removed}", hm = "No se pudo sincronizar:", ym = {
  title: $c,
  tabCollection: hc,
  tabPick: yc,
  tabShelving: uc,
  tabStats: fc,
  search: gc,
  genreNonMusic: vc,
  genres: bc,
  styles: _c,
  owners: kc,
  formats: Sc,
  decades: wc,
  noYear: Ac,
  clearFilters: xc,
  filtersButton: Pc,
  removeFilter: Rc,
  viewCovers: Tc,
  viewList: Nc,
  edit: Dc,
  label: Cc,
  settings: zc,
  close: Ec,
  clearSelection: jc,
  erase: Hc,
  filterSearch: Fc,
  noChoice: Mc,
  playedAt: Lc,
  notPlayedDays: Uc,
  records: Gc,
  noRecords: Oc,
  previous: Yc,
  next: Bc,
  owner: qc,
  mediaCondition: Vc,
  sleeveCondition: Wc,
  notes: Kc,
  save: Ic,
  plays: Zc,
  lastPlayed: Jc,
  never: Qc,
  deletePlay: Xc,
  remove: ed,
  confirmRemove: td,
  back: sd,
  pick: od,
  reroll: ad,
  rediscover: id,
  rediscoverAgain: nd,
  markPlayed: rd,
  played: ld,
  neverPlayed: cd,
  openDetails: dd,
  refine: md,
  shelfPosition: pd,
  shelvingMode: $d,
  allAccounts: hd,
  familiesTitle: yd,
  familiesHelp: ud,
  familiesToggle: fd,
  rayonsTitle: gd,
  rayonsHelp: vd,
  resetShelves: bd,
  confirmReset: _d,
  familyEnabled: kd,
  familyName: Sd,
  familyGenres: wd,
  familyStyles: Ad,
  familyPriority: xd,
  familyUp: Pd,
  familyDown: Rd,
  familyDelete: Td,
  familyAdd: Nd,
  familyNew: Dd,
  familyRecords: Cd,
  familiesSave: zd,
  familiesSaved: Ed,
  familiesUnclassified: jd,
  familiesAddTo: Hd,
  familyOverride: Fd,
  sortedUnder: Md,
  sortName: Ld,
  sortTrigram: Ud,
  sortSave: Gd,
  sortReset: Od,
  sortHelp: Yd,
  sortSaved: Bd,
  artistsTitle: qd,
  artistsHelp: Vd,
  artistRecords: Wd,
  familyAuto: Kd,
  modeArtist: Id,
  modeGenre: Zd,
  modeStyle: Jd,
  modeYear: Qd,
  statsRecords: Xd,
  statsNever: em,
  statsWeek: tm,
  statsMonth: sm,
  statsYear: om,
  statsTotal: am,
  topRecords: im,
  topArtists: nm,
  topGenres: rm,
  account: lm,
  none: cm,
  error: dm,
  sync: mm,
  syncing: pm,
  synced: $m,
  syncFailed: hm
}, um = "Vinyl Library", fm = "Kokoelma", gm = "Valinta", vm = "Hyllytys", bm = "Tilastot", _m = "Hae nimeä tai esittäjää", km = "Muut", Sm = "Genret", wm = "Tyylit", Am = "Omistajat", xm = "Formaatit", Pm = "Vuosikymmenet", Rm = "Ei vuotta", Tm = "Tyhjennä suodattimet", Nm = "Suodattimet", Dm = "Poista", Cm = "Kannet", zm = "Lista", Em = "Muokkaa", jm = "Levy-yhtiö", Hm = "Asetukset", Fm = "Sulje", Mm = "Tyhjennä", Lm = "Tyhjennä kenttä", Um = "Hae…", Gm = "Ei vaihtoehtoja", Om = "Soitettu (valinnainen)", Ym = "Soittamatta (päivää)", Bm = "{count, plural, one {# levy} other {# levyä}}", qm = "Levyjä ei löytynyt.", Vm = "Edellinen", Wm = "Seuraava", Km = "Omistaja", Im = "Levyn kunto", Zm = "Kannen kunto", Jm = "Muistiinpanot", Qm = "Tallenna", Xm = "Soitot", ep = "Viimeksi soitettu:", tp = "Ei koskaan", sp = "Poista", op = "Poista Discogsista", ap = "Poistetaanko tämä levy Discogsista? Sen soitot säilyvät.", ip = "Takaisin", np = "Soita jotain", rp = "Soita jotain muuta", lp = "Löydä uudelleen jotain", cp = "Löydä uudelleen jotain muuta", dp = "Merkitse soitetuksi", mp = "Soitettu ✓", pp = "Ei koskaan soitettu", $p = "Näytä tiedot", hp = "Tarkenna valintaa", yp = "Hylly", up = "Hyllytystapa", fp = "Kaikki tilit yhdessä", gp = "Hyllyt", vp = "Hylly kokoaa yhteen Discogsin tyylejä ja genrejä. Levy menee ensimmäiselle hyllylle (pienin tärkeysnumero), joka listaa jonkin sen tyyleistä. Jos mikään ei listaa, levy menee ensimmäiselle hyllylle, joka listaa jonkin sen genreistä.", bp = "Lisäasetus: muokkaa hyllyjä", _p = "Valinnaiset hyllyt", kp = "Ota käyttöön haluamasi hyllyt. Levy siirtyy silloin genrestään hyllylle, joka sopii sille paremmin.", Sp = "Palauta oletushyllyt", wp = "Korvataanko hyllysi oletushyllyillä? Levykohtaiset valintasi säilyvät.", Ap = "Käytössä", xp = "Nimi", Pp = "Discogs-genret (käytetään, kun tyyli ei täsmää)", Rp = "Tyylit (pilkulla erotettuina, tarkistetaan ensin)", Tp = "Tärkeys", Np = "Siirrä ylös", Dp = "Siirrä alas", Cp = "Poista", zp = "Lisää hylly", Ep = "Uusi hylly", jp = "{count, plural, one {# levy} other {# levyä}}", Hp = "Tallenna hyllyt", Fp = "Hyllyt tallennettu.", Mp = "Tyylit ilman hyllyä", Lp = "Lisää hyllylle…", Up = "Siirrä toiselle hyllylle", Gp = "Hyllytetty nimellä", Op = "Hyllytysnimi", Yp = "Kolmikirjain", Bp = "Tallenna", qp = "Takaisin automaattiseen", Vp = "Kolme ensimmäistä kirjainta nimestä, jolla levy hyllytetään. Kun muutat nimeä, kolmikirjain seuraa mukana, tai voit kirjoittaa oman.", Wp = "Tallennettu.", Kp = "Esittäjät", Ip = "Kaikki esittäjät hyllyjärjestyksessä sekä hyllyyn merkitty kolmikirjain. Korjaa kolmikirjain, jos haluat hyllyttää esittäjän muualle.", Zp = "{count, plural, one {# levy} other {# levyä}}", Jp = "Automaattinen", Qp = "Esittäjä", Xp = "Genre", e$ = "Tyyli", t$ = "Vuosi", s$ = "Levyt", o$ = "Ei koskaan soitettu", a$ = "Soitot tällä viikolla", i$ = "Soitot tässä kuussa", n$ = "Soitot tänä vuonna", r$ = "Soitot yhteensä", l$ = "Suosituimmat levyt", c$ = "Suosituimmat esittäjät", d$ = "Suosituimmat genret", m$ = "Tili", p$ = "—", $$ = "Jokin meni pieleen", h$ = "Synkronoi", y$ = "Synkronoidaan…", u$ = "Synkronoitu. Lisätty: {added} · Poistettu: {removed}", f$ = "Synkronointi epäonnistui:", g$ = {
  title: um,
  tabCollection: fm,
  tabPick: gm,
  tabShelving: vm,
  tabStats: bm,
  search: _m,
  genreNonMusic: km,
  genres: Sm,
  styles: wm,
  owners: Am,
  formats: xm,
  decades: Pm,
  noYear: Rm,
  clearFilters: Tm,
  filtersButton: Nm,
  removeFilter: Dm,
  viewCovers: Cm,
  viewList: zm,
  edit: Em,
  label: jm,
  settings: Hm,
  close: Fm,
  clearSelection: Mm,
  erase: Lm,
  filterSearch: Um,
  noChoice: Gm,
  playedAt: Om,
  notPlayedDays: Ym,
  records: Bm,
  noRecords: qm,
  previous: Vm,
  next: Wm,
  owner: Km,
  mediaCondition: Im,
  sleeveCondition: Zm,
  notes: Jm,
  save: Qm,
  plays: Xm,
  lastPlayed: ep,
  never: tp,
  deletePlay: sp,
  remove: op,
  confirmRemove: ap,
  back: ip,
  pick: np,
  reroll: rp,
  rediscover: lp,
  rediscoverAgain: cp,
  markPlayed: dp,
  played: mp,
  neverPlayed: pp,
  openDetails: $p,
  refine: hp,
  shelfPosition: yp,
  shelvingMode: up,
  allAccounts: fp,
  familiesTitle: gp,
  familiesHelp: vp,
  familiesToggle: bp,
  rayonsTitle: _p,
  rayonsHelp: kp,
  resetShelves: Sp,
  confirmReset: wp,
  familyEnabled: Ap,
  familyName: xp,
  familyGenres: Pp,
  familyStyles: Rp,
  familyPriority: Tp,
  familyUp: Np,
  familyDown: Dp,
  familyDelete: Cp,
  familyAdd: zp,
  familyNew: Ep,
  familyRecords: jp,
  familiesSave: Hp,
  familiesSaved: Fp,
  familiesUnclassified: Mp,
  familiesAddTo: Lp,
  familyOverride: Up,
  sortedUnder: Gp,
  sortName: Op,
  sortTrigram: Yp,
  sortSave: Bp,
  sortReset: qp,
  sortHelp: Vp,
  sortSaved: Wp,
  artistsTitle: Kp,
  artistsHelp: Ip,
  artistRecords: Zp,
  familyAuto: Jp,
  modeArtist: Qp,
  modeGenre: Xp,
  modeStyle: e$,
  modeYear: t$,
  statsRecords: s$,
  statsNever: o$,
  statsWeek: a$,
  statsMonth: i$,
  statsYear: n$,
  statsTotal: r$,
  topRecords: l$,
  topArtists: c$,
  topGenres: d$,
  account: m$,
  none: p$,
  error: $$,
  sync: h$,
  syncing: y$,
  synced: u$,
  syncFailed: f$
}, v$ = "Vinyl Library", b$ = "Collection", _$ = "Tirage", k$ = "Rangement", S$ = "Stats", w$ = "Rechercher un titre ou un artiste", A$ = "Autre", x$ = "Genres", P$ = "Styles", R$ = "Propriétaires", T$ = "Formats", N$ = "Décennies", D$ = "Sans année", C$ = "Effacer les filtres", z$ = "Filtres", E$ = "Retirer", j$ = "Pochettes", H$ = "Liste", F$ = "Modifier", M$ = "Label", L$ = "Réglages", U$ = "Fermer", G$ = "Tout décocher", O$ = "Vider le champ", Y$ = "Rechercher…", B$ = "Rien à choisir", q$ = "Écouté le (facultatif)", V$ = "Non écouté depuis (jours)", W$ = "{count, plural, one {# disque} other {# disques}}", K$ = "Aucun disque trouvé.", I$ = "Précédent", Z$ = "Suivant", J$ = "Propriétaire", Q$ = "État du disque", X$ = "État de la pochette", eh = "Notes", th = "Enregistrer", sh = "Écoutes", oh = "Dernière écoute :", ah = "Jamais", ih = "Supprimer", nh = "Retirer de Discogs", rh = "Retirer ce disque de Discogs ? Ses écoutes sont conservées.", lh = "Retour", ch = "Écouter quelque chose", dh = "Écouter autre chose", mh = "Redécouvrir quelque chose", ph = "Redécouvrir autre chose", $h = "Indiquer comme écouté", hh = "Écouté ✓", yh = "Jamais écouté", uh = "Voir le détail", fh = "Affiner le tirage", gh = "Étagère", vh = "Mode de rangement", bh = "Tous les comptes ensemble", _h = "Étagères", kh = "Une étagère réunit des styles et des genres Discogs. Un disque va sur la première étagère (numéro de priorité le plus bas) qui contient l'un de ses styles ; sinon, sur la première qui contient l'un de ses genres.", Sh = "Avancé : modifier les étagères", wh = "Rayons en option", Ah = "Activez les rayons qui vous conviennent. Un disque quitte alors son genre pour le rayon qui lui va mieux.", xh = "Revenir aux étagères d'origine", Ph = "Remplacer vos étagères par celles d'origine ? Vos choix disque par disque sont conservés.", Rh = "Activée", Th = "Nom", Nh = "Genres Discogs (utilisés si aucun style ne correspond)", Dh = "Styles (séparés par des virgules, vérifiés en premier)", Ch = "Priorité", zh = "Monter", Eh = "Descendre", jh = "Supprimer", Hh = "Ajouter une étagère", Fh = "Nouvelle étagère", Mh = "{count, plural, one {# disque} other {# disques}}", Lh = "Enregistrer les étagères", Uh = "Étagères enregistrées.", Gh = "Styles sur aucune étagère", Oh = "Ajouter à…", Yh = "Ranger sur une autre étagère", Bh = "Rangé sous", qh = "Nom de rangement", Vh = "Trigramme", Wh = "Enregistrer", Kh = "Revenir au calcul automatique", Ih = "Les trois premières lettres du nom sous lequel le disque est rangé. Changez le nom et le trigramme suit ; ou saisissez le vôtre.", Zh = "Enregistré.", Jh = "Artistes", Qh = "Tous les artistes dans l'ordre des étagères, avec le trigramme écrit sur l'étagère. Corrigez un trigramme pour ranger un artiste ailleurs.", Xh = "{count, plural, one {# disque} other {# disques}}", ey = "Automatique", ty = "Artiste", sy = "Genre", oy = "Style", ay = "Année", iy = "Disques", ny = "Jamais écoutés", ry = "Écoutes cette semaine", ly = "Écoutes ce mois-ci", cy = "Écoutes cette année", dy = "Écoutes au total", my = "Disques les plus écoutés", py = "Artistes les plus écoutés", $y = "Genres les plus écoutés", hy = "Compte", yy = "—", uy = "Une erreur est survenue", fy = "Synchroniser", gy = "Synchronisation…", vy = "Collection synchronisée. Ajoutés : {added} · Retirés : {removed}", by = "Échec de la synchronisation :", _y = {
  title: v$,
  tabCollection: b$,
  tabPick: _$,
  tabShelving: k$,
  tabStats: S$,
  search: w$,
  genreNonMusic: A$,
  genres: x$,
  styles: P$,
  owners: R$,
  formats: T$,
  decades: N$,
  noYear: D$,
  clearFilters: C$,
  filtersButton: z$,
  removeFilter: E$,
  viewCovers: j$,
  viewList: H$,
  edit: F$,
  label: M$,
  settings: L$,
  close: U$,
  clearSelection: G$,
  erase: O$,
  filterSearch: Y$,
  noChoice: B$,
  playedAt: q$,
  notPlayedDays: V$,
  records: W$,
  noRecords: K$,
  previous: I$,
  next: Z$,
  owner: J$,
  mediaCondition: Q$,
  sleeveCondition: X$,
  notes: eh,
  save: th,
  plays: sh,
  lastPlayed: oh,
  never: ah,
  deletePlay: ih,
  remove: nh,
  confirmRemove: rh,
  back: lh,
  pick: ch,
  reroll: dh,
  rediscover: mh,
  rediscoverAgain: ph,
  markPlayed: $h,
  played: hh,
  neverPlayed: yh,
  openDetails: uh,
  refine: fh,
  shelfPosition: gh,
  shelvingMode: vh,
  allAccounts: bh,
  familiesTitle: _h,
  familiesHelp: kh,
  familiesToggle: Sh,
  rayonsTitle: wh,
  rayonsHelp: Ah,
  resetShelves: xh,
  confirmReset: Ph,
  familyEnabled: Rh,
  familyName: Th,
  familyGenres: Nh,
  familyStyles: Dh,
  familyPriority: Ch,
  familyUp: zh,
  familyDown: Eh,
  familyDelete: jh,
  familyAdd: Hh,
  familyNew: Fh,
  familyRecords: Mh,
  familiesSave: Lh,
  familiesSaved: Uh,
  familiesUnclassified: Gh,
  familiesAddTo: Oh,
  familyOverride: Yh,
  sortedUnder: Bh,
  sortName: qh,
  sortTrigram: Vh,
  sortSave: Wh,
  sortReset: Kh,
  sortHelp: Ih,
  sortSaved: Zh,
  artistsTitle: Jh,
  artistsHelp: Qh,
  artistRecords: Xh,
  familyAuto: ey,
  modeArtist: ty,
  modeGenre: sy,
  modeStyle: oy,
  modeYear: ay,
  statsRecords: iy,
  statsNever: ny,
  statsWeek: ry,
  statsMonth: ly,
  statsYear: cy,
  statsTotal: dy,
  topRecords: my,
  topArtists: py,
  topGenres: $y,
  account: hy,
  none: yy,
  error: uy,
  sync: fy,
  syncing: gy,
  synced: vy,
  syncFailed: by
}, ky = "Vinyl Library", Sy = "Collezione", wy = "Scelta", Ay = "Scaffali", xy = "Statistiche", Py = "Cerca titolo o artista", Ry = "Altro", Ty = "Generi", Ny = "Stili", Dy = "Proprietari", Cy = "Formati", zy = "Decenni", Ey = "Senza anno", jy = "Cancella filtri", Hy = "Filtri", Fy = "Rimuovi", My = "Copertine", Ly = "Elenco", Uy = "Modifica", Gy = "Etichetta", Oy = "Impostazioni", Yy = "Chiudi", By = "Azzera", qy = "Svuota il campo", Vy = "Cerca…", Wy = "Niente da scegliere", Ky = "Ascoltato il (opzionale)", Iy = "Non ascoltato da (giorni)", Zy = "{count, plural, one {# disco} other {# dischi}}", Jy = "Nessun disco trovato.", Qy = "Precedente", Xy = "Successivo", eu = "Proprietario", tu = "Condizione del disco", su = "Condizione della copertina", ou = "Note", au = "Salva", iu = "Ascolti", nu = "Ultimo ascolto:", ru = "Mai", lu = "Elimina", cu = "Rimuovi da Discogs", du = "Rimuovere questo disco da Discogs? I suoi ascolti vengono conservati.", mu = "Indietro", pu = "Ascolta qualcosa", $u = "Ascolta altro", hu = "Riscopri qualcosa", yu = "Riscopri altro", uu = "Segna come ascoltato", fu = "Ascoltato ✓", gu = "Mai ascoltato", vu = "Mostra i dettagli", bu = "Affina la scelta", _u = "Scaffale", ku = "Modalità di disposizione", Su = "Tutti gli account insieme", wu = "Scaffali", Au = "Uno scaffale raccoglie stili e generi Discogs. Un disco va sul primo scaffale (numero di priorità più basso) che elenca uno dei suoi stili; se nessuno lo fa, sul primo scaffale che elenca uno dei suoi generi.", xu = "Avanzate: modifica gli scaffali", Pu = "Scaffali opzionali", Ru = "Attiva gli scaffali che vuoi. Un disco lascia così il suo genere per lo scaffale che gli si addice di più.", Tu = "Torna agli scaffali predefiniti", Nu = "Sostituire i tuoi scaffali con quelli predefiniti? Le scelte fatte disco per disco vengono conservate.", Du = "Attivo", Cu = "Nome", zu = "Generi Discogs (usati se nessuno stile corrisponde)", Eu = "Stili (separati da virgole, controllati per primi)", ju = "Priorità", Hu = "Sposta su", Fu = "Sposta giù", Mu = "Elimina", Lu = "Aggiungi uno scaffale", Uu = "Nuovo scaffale", Gu = "{count, plural, one {# disco} other {# dischi}}", Ou = "Salva gli scaffali", Yu = "Scaffali salvati.", Bu = "Stili senza scaffale", qu = "Aggiungi a…", Vu = "Metti su un altro scaffale", Wu = "Archiviato sotto", Ku = "Nome di archiviazione", Iu = "Trigramma", Zu = "Salva", Ju = "Torna all'automatico", Qu = "Le prime tre lettere del nome sotto cui il disco è archiviato. Cambia il nome e il trigramma si adegua; oppure scrivi il tuo.", Xu = "Salvato.", ef = "Artisti", tf = "Tutti gli artisti nell'ordine degli scaffali, con il trigramma scritto sullo scaffale. Correggi un trigramma per archiviare un artista altrove.", sf = "{count, plural, one {# disco} other {# dischi}}", of = "Automatico", af = "Artista", nf = "Genere", rf = "Stile", lf = "Anno", cf = "Dischi", df = "Mai ascoltati", mf = "Ascolti questa settimana", pf = "Ascolti questo mese", $f = "Ascolti quest'anno", hf = "Ascolti in totale", yf = "Dischi più ascoltati", uf = "Artisti più ascoltati", ff = "Generi più ascoltati", gf = "Account", vf = "—", bf = "Qualcosa è andato storto", _f = "Sincronizza", kf = "Sincronizzazione…", Sf = "Sincronizzato. Aggiunti: {added} · Rimossi: {removed}", wf = "Sincronizzazione non riuscita:", Af = {
  title: ky,
  tabCollection: Sy,
  tabPick: wy,
  tabShelving: Ay,
  tabStats: xy,
  search: Py,
  genreNonMusic: Ry,
  genres: Ty,
  styles: Ny,
  owners: Dy,
  formats: Cy,
  decades: zy,
  noYear: Ey,
  clearFilters: jy,
  filtersButton: Hy,
  removeFilter: Fy,
  viewCovers: My,
  viewList: Ly,
  edit: Uy,
  label: Gy,
  settings: Oy,
  close: Yy,
  clearSelection: By,
  erase: qy,
  filterSearch: Vy,
  noChoice: Wy,
  playedAt: Ky,
  notPlayedDays: Iy,
  records: Zy,
  noRecords: Jy,
  previous: Qy,
  next: Xy,
  owner: eu,
  mediaCondition: tu,
  sleeveCondition: su,
  notes: ou,
  save: au,
  plays: iu,
  lastPlayed: nu,
  never: ru,
  deletePlay: lu,
  remove: cu,
  confirmRemove: du,
  back: mu,
  pick: pu,
  reroll: $u,
  rediscover: hu,
  rediscoverAgain: yu,
  markPlayed: uu,
  played: fu,
  neverPlayed: gu,
  openDetails: vu,
  refine: bu,
  shelfPosition: _u,
  shelvingMode: ku,
  allAccounts: Su,
  familiesTitle: wu,
  familiesHelp: Au,
  familiesToggle: xu,
  rayonsTitle: Pu,
  rayonsHelp: Ru,
  resetShelves: Tu,
  confirmReset: Nu,
  familyEnabled: Du,
  familyName: Cu,
  familyGenres: zu,
  familyStyles: Eu,
  familyPriority: ju,
  familyUp: Hu,
  familyDown: Fu,
  familyDelete: Mu,
  familyAdd: Lu,
  familyNew: Uu,
  familyRecords: Gu,
  familiesSave: Ou,
  familiesSaved: Yu,
  familiesUnclassified: Bu,
  familiesAddTo: qu,
  familyOverride: Vu,
  sortedUnder: Wu,
  sortName: Ku,
  sortTrigram: Iu,
  sortSave: Zu,
  sortReset: Ju,
  sortHelp: Qu,
  sortSaved: Xu,
  artistsTitle: ef,
  artistsHelp: tf,
  artistRecords: sf,
  familyAuto: of,
  modeArtist: af,
  modeGenre: nf,
  modeStyle: rf,
  modeYear: lf,
  statsRecords: cf,
  statsNever: df,
  statsWeek: mf,
  statsMonth: pf,
  statsYear: $f,
  statsTotal: hf,
  topRecords: yf,
  topArtists: uf,
  topGenres: ff,
  account: gf,
  none: vf,
  error: bf,
  sync: _f,
  syncing: kf,
  synced: Sf,
  syncFailed: wf
}, xf = "Vinyl Library", Pf = "コレクション", Rf = "おまかせ", Tf = "棚割り", Nf = "統計", Df = "タイトルまたはアーティストを検索", Cf = "その他", zf = "ジャンル", Ef = "スタイル", jf = "所有者", Hf = "フォーマット", Ff = "年代", Mf = "年なし", Lf = "フィルターをクリア", Uf = "フィルター", Gf = "外す", Of = "ジャケット", Yf = "リスト", Bf = "編集", qf = "レーベル", Vf = "設定", Wf = "閉じる", Kf = "選択を解除", If = "入力を消去", Zf = "検索…", Jf = "選択肢がありません", Qf = "再生日（任意）", Xf = "未再生の日数", eg = "{count, plural, other {#枚}}", tg = "レコードが見つかりません。", sg = "前へ", og = "次へ", ag = "所有者", ig = "盤のコンディション", ng = "ジャケットのコンディション", rg = "メモ", lg = "保存", cg = "再生", dg = "最終再生：", mg = "なし", pg = "削除", $g = "Discogsから削除", hg = "このレコードをDiscogsから削除しますか？再生の記録は残ります。", yg = "戻る", ug = "何か聴く", fg = "別のを聴く", gg = "何か再発見", vg = "別のを再発見", bg = "再生済みにする", _g = "再生済み ✓", kg = "未再生", Sg = "詳細を表示", wg = "おまかせを絞り込む", Ag = "棚", xg = "棚割りモード", Pg = "すべてのアカウントをまとめる", Rg = "棚", Tg = "棚はDiscogsのスタイルとジャンルをまとめたものです。レコードは、スタイルのどれかを含む最初の棚（優先度の番号が最も小さい棚）に入ります。該当する棚がなければ、ジャンルのどれかを含む最初の棚に入ります。", Ng = "詳細設定：棚を編集", Dg = "オプション棚", Cg = "使いたい棚をオンにしてください。レコードはジャンルの棚から、より合う棚に移ります。", zg = "デフォルトの棚に戻す", Eg = "棚をデフォルトのものに置き換えますか？レコードごとの設定は残ります。", jg = "有効", Hg = "名前", Fg = "Discogsのジャンル（合うスタイルがないときに使用）", Mg = "スタイル（カンマ区切り、最優先で判定）", Lg = "優先度", Ug = "上へ", Gg = "下へ", Og = "削除", Yg = "棚を追加", Bg = "新しい棚", qg = "{count, plural, other {#枚}}", Vg = "棚を保存", Wg = "棚を保存しました。", Kg = "どの棚にもないスタイル", Ig = "追加先…", Zg = "別の棚に入れる", Jg = "分類名", Qg = "分類に使う名前", Xg = "3文字コード", ev = "保存", tv = "自動に戻す", sv = "レコードを分類する名前の最初の3文字です。名前を変えると3文字コードも変わります。自分で入力することもできます。", ov = "保存しました。", av = "アーティスト", iv = "すべてのアーティストを棚の順に表示します。棚に書かれている3文字コードも一緒に表示されます。3文字コードを直すと、アーティストを別の場所に分類できます。", nv = "{count, plural, other {#枚}}", rv = "自動", lv = "アーティスト", cv = "ジャンル", dv = "スタイル", mv = "年", pv = "レコード", $v = "未再生", hv = "今週の再生", yv = "今月の再生", uv = "今年の再生", fv = "再生の合計", gv = "よく聴くレコード", vv = "よく聴くアーティスト", bv = "よく聴くジャンル", _v = "アカウント", kv = "—", Sv = "問題が発生しました", wv = "同期", Av = "同期中…", xv = "同期しました。追加：{added} · 削除：{removed}", Pv = "同期できませんでした：", Rv = {
  title: xf,
  tabCollection: Pf,
  tabPick: Rf,
  tabShelving: Tf,
  tabStats: Nf,
  search: Df,
  genreNonMusic: Cf,
  genres: zf,
  styles: Ef,
  owners: jf,
  formats: Hf,
  decades: Ff,
  noYear: Mf,
  clearFilters: Lf,
  filtersButton: Uf,
  removeFilter: Gf,
  viewCovers: Of,
  viewList: Yf,
  edit: Bf,
  label: qf,
  settings: Vf,
  close: Wf,
  clearSelection: Kf,
  erase: If,
  filterSearch: Zf,
  noChoice: Jf,
  playedAt: Qf,
  notPlayedDays: Xf,
  records: eg,
  noRecords: tg,
  previous: sg,
  next: og,
  owner: ag,
  mediaCondition: ig,
  sleeveCondition: ng,
  notes: rg,
  save: lg,
  plays: cg,
  lastPlayed: dg,
  never: mg,
  deletePlay: pg,
  remove: $g,
  confirmRemove: hg,
  back: yg,
  pick: ug,
  reroll: fg,
  rediscover: gg,
  rediscoverAgain: vg,
  markPlayed: bg,
  played: _g,
  neverPlayed: kg,
  openDetails: Sg,
  refine: wg,
  shelfPosition: Ag,
  shelvingMode: xg,
  allAccounts: Pg,
  familiesTitle: Rg,
  familiesHelp: Tg,
  familiesToggle: Ng,
  rayonsTitle: Dg,
  rayonsHelp: Cg,
  resetShelves: zg,
  confirmReset: Eg,
  familyEnabled: jg,
  familyName: Hg,
  familyGenres: Fg,
  familyStyles: Mg,
  familyPriority: Lg,
  familyUp: Ug,
  familyDown: Gg,
  familyDelete: Og,
  familyAdd: Yg,
  familyNew: Bg,
  familyRecords: qg,
  familiesSave: Vg,
  familiesSaved: Wg,
  familiesUnclassified: Kg,
  familiesAddTo: Ig,
  familyOverride: Zg,
  sortedUnder: Jg,
  sortName: Qg,
  sortTrigram: Xg,
  sortSave: ev,
  sortReset: tv,
  sortHelp: sv,
  sortSaved: ov,
  artistsTitle: av,
  artistsHelp: iv,
  artistRecords: nv,
  familyAuto: rv,
  modeArtist: lv,
  modeGenre: cv,
  modeStyle: dv,
  modeYear: mv,
  statsRecords: pv,
  statsNever: $v,
  statsWeek: hv,
  statsMonth: yv,
  statsYear: uv,
  statsTotal: fv,
  topRecords: gv,
  topArtists: vv,
  topGenres: bv,
  account: _v,
  none: kv,
  error: Sv,
  sync: wv,
  syncing: Av,
  synced: xv,
  syncFailed: Pv
}, Tv = "Vinyl Library", Nv = "Samling", Dv = "Velg", Cv = "Hyller", zv = "Statistikk", Ev = "Søk etter tittel eller artist", jv = "Annet", Hv = "Sjangere", Fv = "Stiler", Mv = "Eiere", Lv = "Formater", Uv = "Tiår", Gv = "Uten år", Ov = "Fjern filtre", Yv = "Filtre", Bv = "Fjern", qv = "Omslag", Vv = "Liste", Wv = "Rediger", Kv = "Plateselskap", Iv = "Innstillinger", Zv = "Lukk", Jv = "Tøm", Qv = "Tøm feltet", Xv = "Søk…", eb = "Ingenting her", tb = "Spilt den (valgfritt)", sb = "Ikke spilt på (dager)", ob = "{count, plural, one {# plate} other {# plater}}", ab = "Ingen plater funnet.", ib = "Forrige", nb = "Neste", rb = "Eier", lb = "Tilstand, plate", cb = "Tilstand, omslag", db = "Notater", mb = "Lagre", pb = "Avspillinger", $b = "Sist spilt:", hb = "Aldri", yb = "Slett", ub = "Fjern fra Discogs", fb = "Fjerne denne platen fra Discogs? Avspillingene beholdes.", gb = "Tilbake", vb = "Spill noe", bb = "Spill noe annet", _b = "Gjenoppdag noe", kb = "Gjenoppdag noe annet", Sb = "Merk som spilt", wb = "Spilt ✓", Ab = "Aldri spilt", xb = "Vis detaljer", Pb = "Begrens valget", Rb = "Hylle", Tb = "Hyllemodus", Nb = "Alle kontoer samlet", Db = "Hyller", Cb = "En hylle samler Discogs-stiler og -sjangere. En plate havner på den første hyllen (laveste prioritetsnummer) som har en av stilene dens. Hvis ingen har det, havner den på den første hyllen som har en av sjangrene dens.", zb = "Avansert: rediger hyllene", Eb = "Valgfrie hyller", jb = "Slå på hyllene du vil ha. En plate forlater da sjangeren sin for hyllen som passer bedre.", Hb = "Tilbake til standardhyllene", Fb = "Erstatte hyllene dine med standardhyllene? Valgene dine for enkeltplater beholdes.", Mb = "På", Lb = "Navn", Ub = "Discogs-sjangere (brukes når ingen stil passer)", Gb = "Stiler (kommaseparert, sjekkes først)", Ob = "Prioritet", Yb = "Flytt opp", Bb = "Flytt ned", qb = "Slett", Vb = "Legg til en hylle", Wb = "Ny hylle", Kb = "{count, plural, one {# plate} other {# plater}}", Ib = "Lagre hyllene", Zb = "Hyllene er lagret.", Jb = "Stiler uten hylle", Qb = "Legg til i…", Xb = "Legg på en annen hylle", e_ = "Sortert under", t_ = "Navn å sortere under", s_ = "Trigram", o_ = "Lagre", a_ = "Tilbake til automatisk", i_ = "De tre første bokstavene i navnet platen er sortert under. Endre navnet, så følger trigrammet med, eller skriv inn ditt eget.", n_ = "Lagret.", r_ = "Artister", l_ = "Alle artister i hyllerekkefølge, med trigrammet som står på hyllen. Rett et trigram for å sortere en artist et annet sted.", c_ = "{count, plural, one {# plate} other {# plater}}", d_ = "Automatisk", m_ = "Artist", p_ = "Sjanger", $_ = "Stil", h_ = "År", y_ = "Plater", u_ = "Aldri spilt", f_ = "Avspillinger denne uken", g_ = "Avspillinger denne måneden", v_ = "Avspillinger i år", b_ = "Avspillinger totalt", __ = "Mest spilte plater", k_ = "Mest spilte artister", S_ = "Mest spilte sjangere", w_ = "Konto", A_ = "—", x_ = "Noe gikk galt", P_ = "Synkroniser", R_ = "Synkroniserer…", T_ = "Synkronisert. Lagt til: {added} · Fjernet: {removed}", N_ = "Kunne ikke synkronisere:", D_ = {
  title: Tv,
  tabCollection: Nv,
  tabPick: Dv,
  tabShelving: Cv,
  tabStats: zv,
  search: Ev,
  genreNonMusic: jv,
  genres: Hv,
  styles: Fv,
  owners: Mv,
  formats: Lv,
  decades: Uv,
  noYear: Gv,
  clearFilters: Ov,
  filtersButton: Yv,
  removeFilter: Bv,
  viewCovers: qv,
  viewList: Vv,
  edit: Wv,
  label: Kv,
  settings: Iv,
  close: Zv,
  clearSelection: Jv,
  erase: Qv,
  filterSearch: Xv,
  noChoice: eb,
  playedAt: tb,
  notPlayedDays: sb,
  records: ob,
  noRecords: ab,
  previous: ib,
  next: nb,
  owner: rb,
  mediaCondition: lb,
  sleeveCondition: cb,
  notes: db,
  save: mb,
  plays: pb,
  lastPlayed: $b,
  never: hb,
  deletePlay: yb,
  remove: ub,
  confirmRemove: fb,
  back: gb,
  pick: vb,
  reroll: bb,
  rediscover: _b,
  rediscoverAgain: kb,
  markPlayed: Sb,
  played: wb,
  neverPlayed: Ab,
  openDetails: xb,
  refine: Pb,
  shelfPosition: Rb,
  shelvingMode: Tb,
  allAccounts: Nb,
  familiesTitle: Db,
  familiesHelp: Cb,
  familiesToggle: zb,
  rayonsTitle: Eb,
  rayonsHelp: jb,
  resetShelves: Hb,
  confirmReset: Fb,
  familyEnabled: Mb,
  familyName: Lb,
  familyGenres: Ub,
  familyStyles: Gb,
  familyPriority: Ob,
  familyUp: Yb,
  familyDown: Bb,
  familyDelete: qb,
  familyAdd: Vb,
  familyNew: Wb,
  familyRecords: Kb,
  familiesSave: Ib,
  familiesSaved: Zb,
  familiesUnclassified: Jb,
  familiesAddTo: Qb,
  familyOverride: Xb,
  sortedUnder: e_,
  sortName: t_,
  sortTrigram: s_,
  sortSave: o_,
  sortReset: a_,
  sortHelp: i_,
  sortSaved: n_,
  artistsTitle: r_,
  artistsHelp: l_,
  artistRecords: c_,
  familyAuto: d_,
  modeArtist: m_,
  modeGenre: p_,
  modeStyle: $_,
  modeYear: h_,
  statsRecords: y_,
  statsNever: u_,
  statsWeek: f_,
  statsMonth: g_,
  statsYear: v_,
  statsTotal: b_,
  topRecords: __,
  topArtists: k_,
  topGenres: S_,
  account: w_,
  none: A_,
  error: x_,
  sync: P_,
  syncing: R_,
  synced: T_,
  syncFailed: N_
}, C_ = "Vinyl Library", z_ = "Collectie", E_ = "Keuze", j_ = "Indeling", H_ = "Statistieken", F_ = "Zoek op titel of artiest", M_ = "Overig", L_ = "Genres", U_ = "Stijlen", G_ = "Eigenaren", O_ = "Formaten", Y_ = "Decennia", B_ = "Geen jaar", q_ = "Filters wissen", V_ = "Filters", W_ = "Verwijderen", K_ = "Hoezen", I_ = "Lijst", Z_ = "Bewerken", J_ = "Label", Q_ = "Instellingen", X_ = "Sluiten", ek = "Wissen", tk = "Veld leegmaken", sk = "Zoeken…", ok = "Niets te kiezen", ak = "Gedraaid op (optioneel)", ik = "Niet gedraaid sinds (dagen)", nk = "{count, plural, one {# plaat} other {# platen}}", rk = "Geen platen gevonden.", lk = "Vorige", ck = "Volgende", dk = "Eigenaar", mk = "Conditie van de plaat", pk = "Conditie van de hoes", $k = "Notities", hk = "Opslaan", yk = "Draaibeurten", uk = "Laatst gedraaid:", fk = "Nooit", gk = "Verwijderen", vk = "Verwijderen uit Discogs", bk = "Deze plaat uit Discogs verwijderen? De draaibeurten blijven bewaard.", _k = "Terug", kk = "Draai iets", Sk = "Draai iets anders", wk = "Herontdek iets", Ak = "Herontdek iets anders", xk = "Markeer als gedraaid", Pk = "Gedraaid ✓", Rk = "Nooit gedraaid", Tk = "Toon de details", Nk = "Keuze verfijnen", Dk = "Plank", Ck = "Indelingsmodus", zk = "Alle accounts samen", Ek = "Planken", jk = "Een plank bundelt Discogs-stijlen en -genres. Een plaat komt op de eerste plank (laagste prioriteitsnummer) die een van haar stijlen bevat; is er geen, dan op de eerste plank die een van haar genres bevat.", Hk = "Geavanceerd: planken bewerken", Fk = "Optionele planken", Mk = "Zet de planken aan die je wilt. Een plaat verlaat dan haar genre voor de plank die beter bij haar past.", Lk = "Terug naar de standaardplanken", Uk = "Je planken vervangen door de standaardplanken? Je keuzes per plaat blijven bewaard.", Gk = "Ingeschakeld", Ok = "Naam", Yk = "Discogs-genres (gebruikt als geen stijl past)", Bk = "Stijlen (gescheiden door komma's, eerst gecontroleerd)", qk = "Prioriteit", Vk = "Omhoog", Wk = "Omlaag", Kk = "Verwijderen", Ik = "Plank toevoegen", Zk = "Nieuwe plank", Jk = "{count, plural, one {# plaat} other {# platen}}", Qk = "Planken opslaan", Xk = "Planken opgeslagen.", eS = "Stijlen zonder plank", tS = "Toevoegen aan…", sS = "Op een andere plank zetten", oS = "Gesorteerd onder", aS = "Sorteernaam", iS = "Lettercode", nS = "Opslaan", rS = "Terug naar automatisch", lS = "De eerste drie letters van de naam waaronder de plaat is gesorteerd. Pas de naam aan en de lettercode volgt vanzelf; of typ er zelf een.", cS = "Opgeslagen.", dS = "Artiesten", mS = "Alle artiesten in plankvolgorde, met de lettercode die op de plank staat. Corrigeer een lettercode om een artiest elders te sorteren.", pS = "{count, plural, one {# plaat} other {# platen}}", $S = "Automatisch", hS = "Artiest", yS = "Genre", uS = "Stijl", fS = "Jaar", gS = "Platen", vS = "Nooit gedraaid", bS = "Draaibeurten deze week", _S = "Draaibeurten deze maand", kS = "Draaibeurten dit jaar", SS = "Draaibeurten in totaal", wS = "Topplaten", AS = "Topartiesten", xS = "Topgenres", PS = "Account", RS = "—", TS = "Er ging iets mis", NS = "Synchroniseren", DS = "Bezig met synchroniseren…", CS = "Gesynchroniseerd. Toegevoegd: {added} · Verwijderd: {removed}", zS = "Synchroniseren mislukt:", ES = {
  title: C_,
  tabCollection: z_,
  tabPick: E_,
  tabShelving: j_,
  tabStats: H_,
  search: F_,
  genreNonMusic: M_,
  genres: L_,
  styles: U_,
  owners: G_,
  formats: O_,
  decades: Y_,
  noYear: B_,
  clearFilters: q_,
  filtersButton: V_,
  removeFilter: W_,
  viewCovers: K_,
  viewList: I_,
  edit: Z_,
  label: J_,
  settings: Q_,
  close: X_,
  clearSelection: ek,
  erase: tk,
  filterSearch: sk,
  noChoice: ok,
  playedAt: ak,
  notPlayedDays: ik,
  records: nk,
  noRecords: rk,
  previous: lk,
  next: ck,
  owner: dk,
  mediaCondition: mk,
  sleeveCondition: pk,
  notes: $k,
  save: hk,
  plays: yk,
  lastPlayed: uk,
  never: fk,
  deletePlay: gk,
  remove: vk,
  confirmRemove: bk,
  back: _k,
  pick: kk,
  reroll: Sk,
  rediscover: wk,
  rediscoverAgain: Ak,
  markPlayed: xk,
  played: Pk,
  neverPlayed: Rk,
  openDetails: Tk,
  refine: Nk,
  shelfPosition: Dk,
  shelvingMode: Ck,
  allAccounts: zk,
  familiesTitle: Ek,
  familiesHelp: jk,
  familiesToggle: Hk,
  rayonsTitle: Fk,
  rayonsHelp: Mk,
  resetShelves: Lk,
  confirmReset: Uk,
  familyEnabled: Gk,
  familyName: Ok,
  familyGenres: Yk,
  familyStyles: Bk,
  familyPriority: qk,
  familyUp: Vk,
  familyDown: Wk,
  familyDelete: Kk,
  familyAdd: Ik,
  familyNew: Zk,
  familyRecords: Jk,
  familiesSave: Qk,
  familiesSaved: Xk,
  familiesUnclassified: eS,
  familiesAddTo: tS,
  familyOverride: sS,
  sortedUnder: oS,
  sortName: aS,
  sortTrigram: iS,
  sortSave: nS,
  sortReset: rS,
  sortHelp: lS,
  sortSaved: cS,
  artistsTitle: dS,
  artistsHelp: mS,
  artistRecords: pS,
  familyAuto: $S,
  modeArtist: hS,
  modeGenre: yS,
  modeStyle: uS,
  modeYear: fS,
  statsRecords: gS,
  statsNever: vS,
  statsWeek: bS,
  statsMonth: _S,
  statsYear: kS,
  statsTotal: SS,
  topRecords: wS,
  topArtists: AS,
  topGenres: xS,
  account: PS,
  none: RS,
  error: TS,
  sync: NS,
  syncing: DS,
  synced: CS,
  syncFailed: zS
}, jS = "Vinyl Library", HS = "Kolekcja", FS = "Losowanie", MS = "Ułożenie", LS = "Statystyki", US = "Szukaj tytułu lub wykonawcy", GS = "Inne", OS = "Gatunki", YS = "Style", BS = "Właściciele", qS = "Formaty", VS = "Dekady", WS = "Bez roku", KS = "Wyczyść filtry", IS = "Filtry", ZS = "Usuń", JS = "Okładki", QS = "Lista", XS = "Edytuj", ew = "Wytwórnia", tw = "Ustawienia", sw = "Zamknij", ow = "Wyczyść", aw = "Wyczyść pole", iw = "Szukaj…", nw = "Nic tu nie ma", rw = "Odtworzona dnia (opcjonalnie)", lw = "Nie odtwarzana od (dni)", cw = "{count, plural, one {# płyta} few {# płyty} many {# płyt} other {# płyty}}", dw = "Nie znaleziono żadnej płyty.", mw = "Poprzednia", pw = "Następna", $w = "Właściciel", hw = "Stan nośnika", yw = "Stan okładki", uw = "Notatki", fw = "Zapisz", gw = "Odtworzenia", vw = "Ostatnie odtworzenie:", bw = "Nigdy", _w = "Usuń", kw = "Usuń z Discogs", Sw = "Usunąć tę płytę z Discogs? Jej odtworzenia zostaną zachowane.", ww = "Wstecz", Aw = "Zagraj coś", xw = "Zagraj coś innego", Pw = "Odkryj coś na nowo", Rw = "Odkryj coś innego na nowo", Tw = "Oznacz jako odtworzoną", Nw = "Odtworzona ✓", Dw = "Nigdy nie odtwarzana", Cw = "Pokaż szczegóły", zw = "Doprecyzuj losowanie", Ew = "Półka", jw = "Tryb ułożenia", Hw = "Wszystkie konta razem", Fw = "Półki", Mw = "Półka zbiera style i gatunki Discogs. Płyta trafia na pierwszą półkę (o najniższym numerze priorytetu), która wymienia jeden z jej stylów; jeśli żadna nie wymienia, na pierwszą półkę, która wymienia jeden z jej gatunków.", Lw = "Zaawansowane: edytuj półki", Uw = "Półki opcjonalne", Gw = "Włącz półki, które chcesz mieć. Płyta opuści wtedy swój gatunek i trafi na półkę, która pasuje do niej lepiej.", Ow = "Wróć do domyślnych półek", Yw = "Zastąpić Twoje półki domyślnymi? Twoje wybory dla poszczególnych płyt zostaną zachowane.", Bw = "Włączona", qw = "Nazwa", Vw = "Gatunki Discogs (gdy żaden styl nie pasuje)", Ww = "Style (oddzielone przecinkami, sprawdzane najpierw)", Kw = "Priorytet", Iw = "Przesuń w górę", Zw = "Przesuń w dół", Jw = "Usuń", Qw = "Dodaj półkę", Xw = "Nowa półka", eA = "{count, plural, one {# płyta} few {# płyty} many {# płyt} other {# płyty}}", tA = "Zapisz półki", sA = "Zapisano półki.", oA = "Style bez półki", aA = "Dodaj do…", iA = "Przenieś na inną półkę", nA = "Ułożona pod", rA = "Nazwa do ułożenia", lA = "Trygram", cA = "Zapisz", dA = "Wróć do automatycznego", mA = "Pierwsze trzy litery nazwy, pod którą ułożona jest płyta. Zmień nazwę, a trygram zmieni się razem z nią; albo wpisz własny.", pA = "Zapisano.", $A = "Wykonawcy", hA = "Wszyscy wykonawcy w kolejności na półkach, z trygramem zapisanym na półce. Popraw trygram, aby ułożyć wykonawcę gdzie indziej.", yA = "{count, plural, one {# płyta} few {# płyty} many {# płyt} other {# płyty}}", uA = "Automatycznie", fA = "Wykonawca", gA = "Gatunek", vA = "Styl", bA = "Rok", _A = "Płyty", kA = "Nigdy nie odtwarzane", SA = "Odtworzenia w tym tygodniu", wA = "Odtworzenia w tym miesiącu", AA = "Odtworzenia w tym roku", xA = "Odtworzenia łącznie", PA = "Najczęściej odtwarzane płyty", RA = "Najczęstsi wykonawcy", TA = "Najczęstsze gatunki", NA = "Konto", DA = "—", CA = "Coś poszło nie tak", zA = "Synchronizuj", EA = "Synchronizowanie…", jA = "Zsynchronizowano. Dodane: {added} · Usunięte: {removed}", HA = "Nie udało się zsynchronizować:", FA = {
  title: jS,
  tabCollection: HS,
  tabPick: FS,
  tabShelving: MS,
  tabStats: LS,
  search: US,
  genreNonMusic: GS,
  genres: OS,
  styles: YS,
  owners: BS,
  formats: qS,
  decades: VS,
  noYear: WS,
  clearFilters: KS,
  filtersButton: IS,
  removeFilter: ZS,
  viewCovers: JS,
  viewList: QS,
  edit: XS,
  label: ew,
  settings: tw,
  close: sw,
  clearSelection: ow,
  erase: aw,
  filterSearch: iw,
  noChoice: nw,
  playedAt: rw,
  notPlayedDays: lw,
  records: cw,
  noRecords: dw,
  previous: mw,
  next: pw,
  owner: $w,
  mediaCondition: hw,
  sleeveCondition: yw,
  notes: uw,
  save: fw,
  plays: gw,
  lastPlayed: vw,
  never: bw,
  deletePlay: _w,
  remove: kw,
  confirmRemove: Sw,
  back: ww,
  pick: Aw,
  reroll: xw,
  rediscover: Pw,
  rediscoverAgain: Rw,
  markPlayed: Tw,
  played: Nw,
  neverPlayed: Dw,
  openDetails: Cw,
  refine: zw,
  shelfPosition: Ew,
  shelvingMode: jw,
  allAccounts: Hw,
  familiesTitle: Fw,
  familiesHelp: Mw,
  familiesToggle: Lw,
  rayonsTitle: Uw,
  rayonsHelp: Gw,
  resetShelves: Ow,
  confirmReset: Yw,
  familyEnabled: Bw,
  familyName: qw,
  familyGenres: Vw,
  familyStyles: Ww,
  familyPriority: Kw,
  familyUp: Iw,
  familyDown: Zw,
  familyDelete: Jw,
  familyAdd: Qw,
  familyNew: Xw,
  familyRecords: eA,
  familiesSave: tA,
  familiesSaved: sA,
  familiesUnclassified: oA,
  familiesAddTo: aA,
  familyOverride: iA,
  sortedUnder: nA,
  sortName: rA,
  sortTrigram: lA,
  sortSave: cA,
  sortReset: dA,
  sortHelp: mA,
  sortSaved: pA,
  artistsTitle: $A,
  artistsHelp: hA,
  artistRecords: yA,
  familyAuto: uA,
  modeArtist: fA,
  modeGenre: gA,
  modeStyle: vA,
  modeYear: bA,
  statsRecords: _A,
  statsNever: kA,
  statsWeek: SA,
  statsMonth: wA,
  statsYear: AA,
  statsTotal: xA,
  topRecords: PA,
  topArtists: RA,
  topGenres: TA,
  account: NA,
  none: DA,
  error: CA,
  sync: zA,
  syncing: EA,
  synced: jA,
  syncFailed: HA
}, MA = "Vinyl Library", LA = "Coleção", UA = "Sorteio", GA = "Organização", OA = "Estatísticas", YA = "Pesquisar título ou artista", BA = "Outros", qA = "Gêneros", VA = "Estilos", WA = "Proprietários", KA = "Formatos", IA = "Décadas", ZA = "Sem ano", JA = "Limpar filtros", QA = "Filtros", XA = "Remover", ex = "Capas", tx = "Lista", sx = "Editar", ox = "Selo", ax = "Configurações", ix = "Fechar", nx = "Limpar", rx = "Limpar o campo", lx = "Pesquisar…", cx = "Nada para escolher", dx = "Ouvido em (opcional)", mx = "Não ouvido há (dias)", px = "{count, plural, one {# disco} other {# discos}}", $x = "Nenhum disco encontrado.", hx = "Anterior", yx = "Próximo", ux = "Proprietário", fx = "Condição do disco", gx = "Condição da capa", vx = "Notas", bx = "Salvar", _x = "Audições", kx = "Última audição:", Sx = "Nunca", wx = "Excluir", Ax = "Remover do Discogs", xx = "Remover este disco do Discogs? As audições dele são mantidas.", Px = "Voltar", Rx = "Ouvir algo", Tx = "Ouvir outra coisa", Nx = "Redescobrir algo", Dx = "Redescobrir outra coisa", Cx = "Marcar como ouvido", zx = "Ouvido ✓", Ex = "Nunca ouvido", jx = "Ver detalhes", Hx = "Refinar o sorteio", Fx = "Prateleira", Mx = "Modo de organização", Lx = "Todas as contas juntas", Ux = "Prateleiras", Gx = "Uma prateleira reúne estilos e gêneros do Discogs. Um disco vai para a primeira prateleira (menor número de prioridade) que lista um dos seus estilos; se nenhuma listar, vai para a primeira que listar um dos seus gêneros.", Ox = "Avançado: editar as prateleiras", Yx = "Prateleiras opcionais", Bx = "Ative as prateleiras que quiser. Um disco então sai do seu gênero e vai para a prateleira que combina melhor com ele.", qx = "Voltar às prateleiras padrão", Vx = "Substituir suas prateleiras pelas padrão? Suas escolhas disco a disco são mantidas.", Wx = "Ativada", Kx = "Nome", Ix = "Gêneros do Discogs (usados quando nenhum estilo corresponde)", Zx = "Estilos (separados por vírgulas, verificados primeiro)", Jx = "Prioridade", Qx = "Subir", Xx = "Descer", eP = "Excluir", tP = "Adicionar uma prateleira", sP = "Nova prateleira", oP = "{count, plural, one {# disco} other {# discos}}", aP = "Salvar as prateleiras", iP = "Prateleiras salvas.", nP = "Estilos sem prateleira", rP = "Adicionar a…", lP = "Colocar em outra prateleira", cP = "Arquivado em", dP = "Nome para arquivar", mP = "Trigrama", pP = "Salvar", $P = "Voltar ao automático", hP = "As três primeiras letras do nome sob o qual o disco é arquivado. Mude o nome e o trigrama acompanha; ou digite o seu.", yP = "Salvo.", uP = "Artistas", fP = "Todos os artistas na ordem das prateleiras, com o trigrama escrito na prateleira. Corrija um trigrama para arquivar um artista em outro lugar.", gP = "{count, plural, one {# disco} other {# discos}}", vP = "Automática", bP = "Artista", _P = "Gênero", kP = "Estilo", SP = "Ano", wP = "Discos", AP = "Nunca ouvidos", xP = "Audições esta semana", PP = "Audições este mês", RP = "Audições este ano", TP = "Audições no total", NP = "Discos mais ouvidos", DP = "Artistas mais ouvidos", CP = "Gêneros mais ouvidos", zP = "Conta", EP = "—", jP = "Algo deu errado", HP = "Sincronizar", FP = "Sincronizando…", MP = "Sincronizado. Adicionados: {added} · Removidos: {removed}", LP = "Falha ao sincronizar:", UP = {
  title: MA,
  tabCollection: LA,
  tabPick: UA,
  tabShelving: GA,
  tabStats: OA,
  search: YA,
  genreNonMusic: BA,
  genres: qA,
  styles: VA,
  owners: WA,
  formats: KA,
  decades: IA,
  noYear: ZA,
  clearFilters: JA,
  filtersButton: QA,
  removeFilter: XA,
  viewCovers: ex,
  viewList: tx,
  edit: sx,
  label: ox,
  settings: ax,
  close: ix,
  clearSelection: nx,
  erase: rx,
  filterSearch: lx,
  noChoice: cx,
  playedAt: dx,
  notPlayedDays: mx,
  records: px,
  noRecords: $x,
  previous: hx,
  next: yx,
  owner: ux,
  mediaCondition: fx,
  sleeveCondition: gx,
  notes: vx,
  save: bx,
  plays: _x,
  lastPlayed: kx,
  never: Sx,
  deletePlay: wx,
  remove: Ax,
  confirmRemove: xx,
  back: Px,
  pick: Rx,
  reroll: Tx,
  rediscover: Nx,
  rediscoverAgain: Dx,
  markPlayed: Cx,
  played: zx,
  neverPlayed: Ex,
  openDetails: jx,
  refine: Hx,
  shelfPosition: Fx,
  shelvingMode: Mx,
  allAccounts: Lx,
  familiesTitle: Ux,
  familiesHelp: Gx,
  familiesToggle: Ox,
  rayonsTitle: Yx,
  rayonsHelp: Bx,
  resetShelves: qx,
  confirmReset: Vx,
  familyEnabled: Wx,
  familyName: Kx,
  familyGenres: Ix,
  familyStyles: Zx,
  familyPriority: Jx,
  familyUp: Qx,
  familyDown: Xx,
  familyDelete: eP,
  familyAdd: tP,
  familyNew: sP,
  familyRecords: oP,
  familiesSave: aP,
  familiesSaved: iP,
  familiesUnclassified: nP,
  familiesAddTo: rP,
  familyOverride: lP,
  sortedUnder: cP,
  sortName: dP,
  sortTrigram: mP,
  sortSave: pP,
  sortReset: $P,
  sortHelp: hP,
  sortSaved: yP,
  artistsTitle: uP,
  artistsHelp: fP,
  artistRecords: gP,
  familyAuto: vP,
  modeArtist: bP,
  modeGenre: _P,
  modeStyle: kP,
  modeYear: SP,
  statsRecords: wP,
  statsNever: AP,
  statsWeek: xP,
  statsMonth: PP,
  statsYear: RP,
  statsTotal: TP,
  topRecords: NP,
  topArtists: DP,
  topGenres: CP,
  account: zP,
  none: EP,
  error: jP,
  sync: HP,
  syncing: FP,
  synced: MP,
  syncFailed: LP
}, GP = "Vinyl Library", OP = "Коллекция", YP = "Выбор", BP = "Расстановка", qP = "Статистика", VP = "Поиск по названию или исполнителю", WP = "Другое", KP = "Жанры", IP = "Стили", ZP = "Владельцы", JP = "Форматы", QP = "Десятилетия", XP = "Без года", eR = "Сбросить фильтры", tR = "Фильтры", sR = "Убрать", oR = "Обложки", aR = "Список", iR = "Изменить", nR = "Лейбл", rR = "Настройки", lR = "Закрыть", cR = "Снять все", dR = "Очистить поле", mR = "Поиск…", pR = "Выбирать не из чего", $R = "Дата прослушивания (необязательно)", hR = "Не прослушана (дней)", yR = "{count, plural, one {# пластинка} few {# пластинки} many {# пластинок} other {# пластинки}}", uR = "Пластинки не найдены.", fR = "Назад", gR = "Далее", vR = "Владелец", bR = "Состояние диска", _R = "Состояние конверта", kR = "Заметки", SR = "Сохранить", wR = "Прослушивания", AR = "Последнее прослушивание:", xR = "Никогда", PR = "Удалить", RR = "Удалить из Discogs", TR = "Удалить эту пластинку из Discogs? Её прослушивания сохранятся.", NR = "Назад", DR = "Поставить что-нибудь", CR = "Поставить что-то другое", zR = "Переоткрыть что-нибудь", ER = "Переоткрыть что-то другое", jR = "Отметить как прослушанную", HR = "Прослушана ✓", FR = "Не прослушивалась", MR = "Показать подробности", LR = "Уточнить выбор", UR = "Полка", GR = "Режим расстановки", OR = "Все аккаунты вместе", YR = "Полки", BR = "Полка объединяет стили и жанры Discogs. Пластинка попадает на первую полку (с наименьшим номером приоритета), в которой указан один из её стилей; если такой нет, то на первую полку, в которой указан один из её жанров.", qR = "Дополнительно: изменить полки", VR = "Дополнительные полки", WR = "Включите нужные вам полки. Тогда пластинка уйдёт из своего жанра на полку, которая подходит ей лучше.", KR = "Вернуть стандартные полки", IR = "Заменить ваши полки стандартными? Ваш выбор для отдельных пластинок сохранится.", ZR = "Включена", JR = "Название", QR = "Жанры Discogs (если ни один стиль не подходит)", XR = "Стили (через запятую, проверяются первыми)", e0 = "Приоритет", t0 = "Выше", s0 = "Ниже", o0 = "Удалить", a0 = "Добавить полку", i0 = "Новая полка", n0 = "{count, plural, one {# пластинка} few {# пластинки} many {# пластинок} other {# пластинки}}", r0 = "Сохранить полки", l0 = "Полки сохранены.", c0 = "Стили без полки", d0 = "Добавить на…", m0 = "Поставить на другую полку", p0 = "Расставлено как", $0 = "Имя для расстановки", h0 = "Триграмма", y0 = "Сохранить", u0 = "Вернуть автоматически", f0 = "Первые три буквы имени, под которым расставлена пластинка. Измените имя, и триграмма изменится вслед за ним, или введите свою.", g0 = "Сохранено.", v0 = "Исполнители", b0 = "Все исполнители в порядке расстановки, с триграммой, указанной на полке. Измените триграмму, чтобы поставить исполнителя в другое место.", _0 = "{count, plural, one {# пластинка} few {# пластинки} many {# пластинок} other {# пластинки}}", k0 = "Автоматически", S0 = "Исполнитель", w0 = "Жанр", A0 = "Стиль", x0 = "Год", P0 = "Пластинки", R0 = "Не прослушаны", T0 = "Прослушиваний за неделю", N0 = "Прослушиваний за месяц", D0 = "Прослушиваний за год", C0 = "Прослушиваний всего", z0 = "Лучшие пластинки", E0 = "Лучшие исполнители", j0 = "Лучшие жанры", H0 = "Аккаунт", F0 = "—", M0 = "Что-то пошло не так", L0 = "Синхронизировать", U0 = "Синхронизация…", G0 = "Синхронизировано. Добавлено: {added} · Удалено: {removed}", O0 = "Не удалось синхронизировать:", Y0 = {
  title: GP,
  tabCollection: OP,
  tabPick: YP,
  tabShelving: BP,
  tabStats: qP,
  search: VP,
  genreNonMusic: WP,
  genres: KP,
  styles: IP,
  owners: ZP,
  formats: JP,
  decades: QP,
  noYear: XP,
  clearFilters: eR,
  filtersButton: tR,
  removeFilter: sR,
  viewCovers: oR,
  viewList: aR,
  edit: iR,
  label: nR,
  settings: rR,
  close: lR,
  clearSelection: cR,
  erase: dR,
  filterSearch: mR,
  noChoice: pR,
  playedAt: $R,
  notPlayedDays: hR,
  records: yR,
  noRecords: uR,
  previous: fR,
  next: gR,
  owner: vR,
  mediaCondition: bR,
  sleeveCondition: _R,
  notes: kR,
  save: SR,
  plays: wR,
  lastPlayed: AR,
  never: xR,
  deletePlay: PR,
  remove: RR,
  confirmRemove: TR,
  back: NR,
  pick: DR,
  reroll: CR,
  rediscover: zR,
  rediscoverAgain: ER,
  markPlayed: jR,
  played: HR,
  neverPlayed: FR,
  openDetails: MR,
  refine: LR,
  shelfPosition: UR,
  shelvingMode: GR,
  allAccounts: OR,
  familiesTitle: YR,
  familiesHelp: BR,
  familiesToggle: qR,
  rayonsTitle: VR,
  rayonsHelp: WR,
  resetShelves: KR,
  confirmReset: IR,
  familyEnabled: ZR,
  familyName: JR,
  familyGenres: QR,
  familyStyles: XR,
  familyPriority: e0,
  familyUp: t0,
  familyDown: s0,
  familyDelete: o0,
  familyAdd: a0,
  familyNew: i0,
  familyRecords: n0,
  familiesSave: r0,
  familiesSaved: l0,
  familiesUnclassified: c0,
  familiesAddTo: d0,
  familyOverride: m0,
  sortedUnder: p0,
  sortName: $0,
  sortTrigram: h0,
  sortSave: y0,
  sortReset: u0,
  sortHelp: f0,
  sortSaved: g0,
  artistsTitle: v0,
  artistsHelp: b0,
  artistRecords: _0,
  familyAuto: k0,
  modeArtist: S0,
  modeGenre: w0,
  modeStyle: A0,
  modeYear: x0,
  statsRecords: P0,
  statsNever: R0,
  statsWeek: T0,
  statsMonth: N0,
  statsYear: D0,
  statsTotal: C0,
  topRecords: z0,
  topArtists: E0,
  topGenres: j0,
  account: H0,
  none: F0,
  error: M0,
  sync: L0,
  syncing: U0,
  synced: G0,
  syncFailed: O0
}, B0 = "Vinyl Library", q0 = "Samling", V0 = "Slumpa", W0 = "Hyllordning", K0 = "Statistik", I0 = "Sök titel eller artist", Z0 = "Övrigt", J0 = "Genrer", Q0 = "Stilar", X0 = "Ägare", eT = "Format", tT = "Årtionden", sT = "Inget år", oT = "Rensa filter", aT = "Filter", iT = "Ta bort", nT = "Omslag", rT = "Lista", lT = "Redigera", cT = "Skivbolag", dT = "Inställningar", mT = "Stäng", pT = "Avmarkera allt", $T = "Töm fältet", hT = "Sök…", yT = "Inget att välja", uT = "Spelad den (valfritt)", fT = "Inte spelad på (dagar)", gT = "{count, plural, one {# skiva} other {# skivor}}", vT = "Ingen skiva hittades.", bT = "Föregående", _T = "Nästa", kT = "Ägare", ST = "Skivans skick", wT = "Omslagets skick", AT = "Anteckningar", xT = "Spara", PT = "Lyssningar", RT = "Senast spelad:", TT = "Aldrig", NT = "Ta bort", DT = "Ta bort från Discogs", CT = "Ta bort den här skivan från Discogs? Lyssningarna behålls.", zT = "Tillbaka", ET = "Spela något", jT = "Spela något annat", HT = "Återupptäck något", FT = "Återupptäck något annat", MT = "Markera som spelad", LT = "Spelad ✓", UT = "Aldrig spelad", GT = "Visa detaljer", OT = "Förfina slumpvalet", YT = "Hylla", BT = "Läge för hyllordning", qT = "Alla konton tillsammans", VT = "Hyllor", WT = "En hylla samlar Discogs-stilar och -genrer. En skiva hamnar på den första hyllan (lägst prioritetsnummer) som listar någon av dess stilar. Om ingen gör det hamnar den på den första hyllan som listar någon av dess genrer.", KT = "Avancerat: redigera hyllorna", IT = "Valfria hyllor", ZT = "Slå på de hyllor du vill ha. En skiva lämnar då sin genre för den hylla som passar den bättre.", JT = "Tillbaka till standardhyllorna", QT = "Ersätta dina hyllor med standardhyllorna? Dina val skiva för skiva behålls.", XT = "Aktiv", e1 = "Namn", t1 = "Discogs-genrer (används när ingen stil matchar)", s1 = "Stilar (kommaseparerade, kontrolleras först)", o1 = "Prioritet", a1 = "Flytta upp", i1 = "Flytta ned", n1 = "Ta bort", r1 = "Lägg till en hylla", l1 = "Ny hylla", c1 = "{count, plural, one {# skiva} other {# skivor}}", d1 = "Spara hyllorna", m1 = "Hyllorna är sparade.", p1 = "Stilar utan hylla", $1 = "Lägg till i…", h1 = "Ställ på en annan hylla", y1 = "Sorterad under", u1 = "Namn att sortera under", f1 = "Trigram", g1 = "Spara", v1 = "Tillbaka till automatiskt", b1 = "De tre första bokstäverna i namnet som skivan sorteras under. Ändra namnet så följer trigrammet med, eller skriv ett eget.", _1 = "Sparat.", k1 = "Artister", S1 = "Alla artister i hyllordning, med trigrammet som står på hyllan. Rätta ett trigram för att sortera in en artist någon annanstans.", w1 = "{count, plural, one {# skiva} other {# skivor}}", A1 = "Automatisk", x1 = "Artist", P1 = "Genre", R1 = "Stil", T1 = "År", N1 = "Skivor", D1 = "Aldrig spelade", C1 = "Lyssningar den här veckan", z1 = "Lyssningar den här månaden", E1 = "Lyssningar i år", j1 = "Lyssningar totalt", H1 = "Mest spelade skivor", F1 = "Mest spelade artister", M1 = "Mest spelade genrer", L1 = "Konto", U1 = "—", G1 = "Något gick fel", O1 = "Synkronisera", Y1 = "Synkroniserar…", B1 = "Synkroniserat. Tillagda: {added} · Borttagna: {removed}", q1 = "Kunde inte synkronisera:", V1 = {
  title: B0,
  tabCollection: q0,
  tabPick: V0,
  tabShelving: W0,
  tabStats: K0,
  search: I0,
  genreNonMusic: Z0,
  genres: J0,
  styles: Q0,
  owners: X0,
  formats: eT,
  decades: tT,
  noYear: sT,
  clearFilters: oT,
  filtersButton: aT,
  removeFilter: iT,
  viewCovers: nT,
  viewList: rT,
  edit: lT,
  label: cT,
  settings: dT,
  close: mT,
  clearSelection: pT,
  erase: $T,
  filterSearch: hT,
  noChoice: yT,
  playedAt: uT,
  notPlayedDays: fT,
  records: gT,
  noRecords: vT,
  previous: bT,
  next: _T,
  owner: kT,
  mediaCondition: ST,
  sleeveCondition: wT,
  notes: AT,
  save: xT,
  plays: PT,
  lastPlayed: RT,
  never: TT,
  deletePlay: NT,
  remove: DT,
  confirmRemove: CT,
  back: zT,
  pick: ET,
  reroll: jT,
  rediscover: HT,
  rediscoverAgain: FT,
  markPlayed: MT,
  played: LT,
  neverPlayed: UT,
  openDetails: GT,
  refine: OT,
  shelfPosition: YT,
  shelvingMode: BT,
  allAccounts: qT,
  familiesTitle: VT,
  familiesHelp: WT,
  familiesToggle: KT,
  rayonsTitle: IT,
  rayonsHelp: ZT,
  resetShelves: JT,
  confirmReset: QT,
  familyEnabled: XT,
  familyName: e1,
  familyGenres: t1,
  familyStyles: s1,
  familyPriority: o1,
  familyUp: a1,
  familyDown: i1,
  familyDelete: n1,
  familyAdd: r1,
  familyNew: l1,
  familyRecords: c1,
  familiesSave: d1,
  familiesSaved: m1,
  familiesUnclassified: p1,
  familiesAddTo: $1,
  familyOverride: h1,
  sortedUnder: y1,
  sortName: u1,
  sortTrigram: f1,
  sortSave: g1,
  sortReset: v1,
  sortHelp: b1,
  sortSaved: _1,
  artistsTitle: k1,
  artistsHelp: S1,
  artistRecords: w1,
  familyAuto: A1,
  modeArtist: x1,
  modeGenre: P1,
  modeStyle: R1,
  modeYear: T1,
  statsRecords: N1,
  statsNever: D1,
  statsWeek: C1,
  statsMonth: z1,
  statsYear: E1,
  statsTotal: j1,
  topRecords: H1,
  topArtists: F1,
  topGenres: M1,
  account: L1,
  none: U1,
  error: G1,
  sync: O1,
  syncing: Y1,
  synced: B1,
  syncFailed: q1
}, W1 = "Vinyl Library", K1 = "Koleksiyon", I1 = "Seçim", Z1 = "Raf düzeni", J1 = "İstatistik", Q1 = "Başlık veya sanatçı ara", X1 = "Diğer", eN = "Türler", tN = "Stiller", sN = "Sahipler", oN = "Formatlar", aN = "On yıllar", iN = "Yılsız", nN = "Filtreleri temizle", rN = "Filtreler", lN = "Kaldır", cN = "Kapaklar", dN = "Liste", mN = "Düzenle", pN = "Plak şirketi", $N = "Ayarlar", hN = "Kapat", yN = "Temizle", uN = "Alanı temizle", fN = "Ara…", gN = "Burada hiçbir şey yok", vN = "Dinlenme tarihi (isteğe bağlı)", bN = "Kaç gündür dinlenmedi", _N = "{count, plural, one {# plak} other {# plak}}", kN = "Plak bulunamadı.", SN = "Önceki", wN = "Sonraki", AN = "Sahibi", xN = "Plak durumu", PN = "Kapak durumu", RN = "Notlar", TN = "Kaydet", NN = "Dinlemeler", DN = "Son dinleme:", CN = "Hiç", zN = "Sil", EN = "Discogs'tan kaldır", jN = "Bu plak Discogs'tan kaldırılsın mı? Dinlemeleri saklanır.", HN = "Geri", FN = "Bir şey dinle", MN = "Başka bir şey dinle", LN = "Bir şeyi yeniden keşfet", UN = "Başka birini yeniden keşfet", GN = "Dinlendi olarak işaretle", ON = "Dinlendi ✓", YN = "Hiç dinlenmedi", BN = "Ayrıntıları göster", qN = "Seçimi daralt", VN = "Raf", WN = "Raf düzeni modu", KN = "Tüm hesaplar birlikte", IN = "Raflar", ZN = "Bir raf, Discogs stillerini ve türlerini bir araya getirir. Bir plak, stillerinden birini listeleyen ilk rafa (öncelik numarası en düşük olana) gider; hiçbiri yoksa türlerinden birini listeleyen ilk rafa gider.", JN = "Gelişmiş: rafları düzenle", QN = "İsteğe bağlı raflar", XN = "İstediğiniz rafları açın. Böylece plak, türünden ayrılıp kendisine daha uygun olan rafa geçer.", eD = "Varsayılan raflara dön", tD = "Raflarınız varsayılan raflarla değiştirilsin mi? Plak plak yaptığınız seçimler saklanır.", sD = "Açık", oD = "Ad", aD = "Discogs türleri (hiçbir stil uymazsa kullanılır)", iD = "Stiller (virgülle ayrılmış, önce bunlara bakılır)", nD = "Öncelik", rD = "Yukarı taşı", lD = "Aşağı taşı", cD = "Sil", dD = "Raf ekle", mD = "Yeni raf", pD = "{count, plural, one {# plak} other {# plak}}", $D = "Rafları kaydet", hD = "Raflar kaydedildi.", yD = "Hiçbir rafta olmayan stiller", uD = "Şuraya ekle…", fD = "Başka bir rafa koy", gD = "Şu adla dizili", vD = "Dizilecek ad", bD = "Üç harfli kod", _D = "Kaydet", kD = "Otomatiğe dön", SD = "Plağın dizildiği adın ilk üç harfi. Adı değiştirirseniz üç harfli kod da değişir; ya da kendi kodunuzu yazın.", wD = "Kaydedildi.", AD = "Sanatçılar", xD = "Tüm sanatçılar raf sırasıyla, rafta yazan üç harfli kodla birlikte. Bir sanatçıyı başka bir yere dizmek için kodu düzeltin.", PD = "{count, plural, one {# plak} other {# plak}}", RD = "Otomatik", TD = "Sanatçı", ND = "Tür", DD = "Stil", CD = "Yıl", zD = "Plaklar", ED = "Hiç dinlenmeyenler", jD = "Bu haftaki dinlemeler", HD = "Bu ayki dinlemeler", FD = "Bu yılki dinlemeler", MD = "Toplam dinleme", LD = "En çok dinlenen plaklar", UD = "En çok dinlenen sanatçılar", GD = "En çok dinlenen türler", OD = "Hesap", YD = "—", BD = "Bir şeyler ters gitti", qD = "Eşitle", VD = "Eşitleniyor…", WD = "Eşitlendi. Eklenen: {added} · Kaldırılan: {removed}", KD = "Eşitlenemedi:", ID = {
  title: W1,
  tabCollection: K1,
  tabPick: I1,
  tabShelving: Z1,
  tabStats: J1,
  search: Q1,
  genreNonMusic: X1,
  genres: eN,
  styles: tN,
  owners: sN,
  formats: oN,
  decades: aN,
  noYear: iN,
  clearFilters: nN,
  filtersButton: rN,
  removeFilter: lN,
  viewCovers: cN,
  viewList: dN,
  edit: mN,
  label: pN,
  settings: $N,
  close: hN,
  clearSelection: yN,
  erase: uN,
  filterSearch: fN,
  noChoice: gN,
  playedAt: vN,
  notPlayedDays: bN,
  records: _N,
  noRecords: kN,
  previous: SN,
  next: wN,
  owner: AN,
  mediaCondition: xN,
  sleeveCondition: PN,
  notes: RN,
  save: TN,
  plays: NN,
  lastPlayed: DN,
  never: CN,
  deletePlay: zN,
  remove: EN,
  confirmRemove: jN,
  back: HN,
  pick: FN,
  reroll: MN,
  rediscover: LN,
  rediscoverAgain: UN,
  markPlayed: GN,
  played: ON,
  neverPlayed: YN,
  openDetails: BN,
  refine: qN,
  shelfPosition: VN,
  shelvingMode: WN,
  allAccounts: KN,
  familiesTitle: IN,
  familiesHelp: ZN,
  familiesToggle: JN,
  rayonsTitle: QN,
  rayonsHelp: XN,
  resetShelves: eD,
  confirmReset: tD,
  familyEnabled: sD,
  familyName: oD,
  familyGenres: aD,
  familyStyles: iD,
  familyPriority: nD,
  familyUp: rD,
  familyDown: lD,
  familyDelete: cD,
  familyAdd: dD,
  familyNew: mD,
  familyRecords: pD,
  familiesSave: $D,
  familiesSaved: hD,
  familiesUnclassified: yD,
  familiesAddTo: uD,
  familyOverride: fD,
  sortedUnder: gD,
  sortName: vD,
  sortTrigram: bD,
  sortSave: _D,
  sortReset: kD,
  sortHelp: SD,
  sortSaved: wD,
  artistsTitle: AD,
  artistsHelp: xD,
  artistRecords: PD,
  familyAuto: RD,
  modeArtist: TD,
  modeGenre: ND,
  modeStyle: DD,
  modeYear: CD,
  statsRecords: zD,
  statsNever: ED,
  statsWeek: jD,
  statsMonth: HD,
  statsYear: FD,
  statsTotal: MD,
  topRecords: LD,
  topArtists: UD,
  topGenres: GD,
  account: OD,
  none: YD,
  error: BD,
  sync: qD,
  syncing: VD,
  synced: WD,
  syncFailed: KD
}, ZD = "Vinyl Library", JD = "收藏", QD = "挑选", XD = "排架", eC = "统计", tC = "搜索标题或艺术家", sC = "其他", oC = "流派", aC = "风格", iC = "所有者", nC = "格式", rC = "年代", lC = "无年份", cC = "清除筛选", dC = "筛选", mC = "移除", pC = "封面", $C = "列表", hC = "编辑", yC = "厂牌", uC = "设置", fC = "关闭", gC = "清除", vC = "清空此栏", bC = "搜索…", _C = "这里没有内容", kC = "播放时间（可选）", SC = "未播放天数", wC = "{count, plural, other {#张唱片}}", AC = "没有找到唱片。", xC = "上一页", PC = "下一页", RC = "所有者", TC = "唱片成色", NC = "封套成色", DC = "备注", CC = "保存", zC = "播放", EC = "上次播放", jC = "从未", HC = "删除", FC = "从 Discogs 移除", MC = "要从 Discogs 移除这张唱片吗？其播放记录会保留。", LC = "返回", UC = "听点什么", GC = "换一张听听", OC = "重温点什么", YC = "再重温一张", BC = "标记为已播放", qC = "已播放 ✓", VC = "从未播放", WC = "查看详情", KC = "细化挑选", IC = "架位", ZC = "排架模式", JC = "所有账户合并", QC = "架位", XC = "一个架位汇集若干 Discogs 风格和流派。唱片会放在第一个列出其某个风格的架位（优先级数字最小）；若没有，则放在第一个列出其某个流派的架位。", ez = "高级：编辑架位", tz = "可选架位", sz = "开启你想要的架位。之后，唱片会离开其所属流派，移到更适合它的架位。", oz = "恢复默认架位", az = "要用默认架位替换你的架位吗？你为单张唱片所做的选择会保留。", iz = "启用", nz = "名称", rz = "Discogs 流派（没有风格匹配时使用）", lz = "风格（用逗号分隔，优先检查）", cz = "优先级", dz = "上移", mz = "下移", pz = "删除", $z = "添加架位", hz = "新架位", yz = "{count, plural, other {#张唱片}}", uz = "保存架位", fz = "架位已保存。", gz = "未归入任何架位的风格", vz = "添加到…", bz = "放到其他架位", _z = "归档于", kz = "归档名称", Sz = "三字码", wz = "保存", Az = "恢复自动", xz = "唱片归档名称的前三个字母。修改名称，三字码会随之改变；也可以自己输入。", Pz = "已保存。", Rz = "艺术家", Tz = "所有艺术家按架位顺序排列，并附上写在架位上的三字码。修改三字码，即可把艺术家归到别处。", Nz = "{count, plural, other {#张唱片}}", Dz = "自动", Cz = "艺术家", zz = "流派", Ez = "风格", jz = "年份", Hz = "唱片", Fz = "从未播放", Mz = "本周播放", Lz = "本月播放", Uz = "今年播放", Gz = "累计播放", Oz = "热门唱片", Yz = "热门艺术家", Bz = "热门流派", qz = "账户", Vz = "—", Wz = "出了点问题", Kz = "同步", Iz = "同步中…", Zz = "已同步。新增：{added} · 移除：{removed}", Jz = "同步失败：", Qz = {
  title: ZD,
  tabCollection: JD,
  tabPick: QD,
  tabShelving: XD,
  tabStats: eC,
  search: tC,
  genreNonMusic: sC,
  genres: oC,
  styles: aC,
  owners: iC,
  formats: nC,
  decades: rC,
  noYear: lC,
  clearFilters: cC,
  filtersButton: dC,
  removeFilter: mC,
  viewCovers: pC,
  viewList: $C,
  edit: hC,
  label: yC,
  settings: uC,
  close: fC,
  clearSelection: gC,
  erase: vC,
  filterSearch: bC,
  noChoice: _C,
  playedAt: kC,
  notPlayedDays: SC,
  records: wC,
  noRecords: AC,
  previous: xC,
  next: PC,
  owner: RC,
  mediaCondition: TC,
  sleeveCondition: NC,
  notes: DC,
  save: CC,
  plays: zC,
  lastPlayed: EC,
  never: jC,
  deletePlay: HC,
  remove: FC,
  confirmRemove: MC,
  back: LC,
  pick: UC,
  reroll: GC,
  rediscover: OC,
  rediscoverAgain: YC,
  markPlayed: BC,
  played: qC,
  neverPlayed: VC,
  openDetails: WC,
  refine: KC,
  shelfPosition: IC,
  shelvingMode: ZC,
  allAccounts: JC,
  familiesTitle: QC,
  familiesHelp: XC,
  familiesToggle: ez,
  rayonsTitle: tz,
  rayonsHelp: sz,
  resetShelves: oz,
  confirmReset: az,
  familyEnabled: iz,
  familyName: nz,
  familyGenres: rz,
  familyStyles: lz,
  familyPriority: cz,
  familyUp: dz,
  familyDown: mz,
  familyDelete: pz,
  familyAdd: $z,
  familyNew: hz,
  familyRecords: yz,
  familiesSave: uz,
  familiesSaved: fz,
  familiesUnclassified: gz,
  familiesAddTo: vz,
  familyOverride: bz,
  sortedUnder: _z,
  sortName: kz,
  sortTrigram: Sz,
  sortSave: wz,
  sortReset: Az,
  sortHelp: xz,
  sortSaved: Pz,
  artistsTitle: Rz,
  artistsHelp: Tz,
  artistRecords: Nz,
  familyAuto: Dz,
  modeArtist: Cz,
  modeGenre: zz,
  modeStyle: Ez,
  modeYear: jz,
  statsRecords: Hz,
  statsNever: Fz,
  statsWeek: Mz,
  statsMonth: Lz,
  statsYear: Uz,
  statsTotal: Gz,
  topRecords: Oz,
  topArtists: Yz,
  topGenres: Bz,
  account: qz,
  none: Vz,
  error: Wz,
  sync: Kz,
  syncing: Iz,
  synced: Zz,
  syncFailed: Jz
}, Xz = /* @__PURE__ */ Object.assign({ "./cs.json": so, "./da.json": ni, "./de.json": dr, "./en.json": Te, "./es.json": ym, "./fi.json": g$, "./fr.json": _y, "./it.json": Af, "./ja.json": Rv, "./nb.json": D_, "./nl.json": ES, "./pl.json": FA, "./pt.json": UP, "./ru.json": Y0, "./sv.json": V1, "./tr.json": ID, "./zh-Hans.json": Qz }), M = { en: Te };
for (const [n, e] of Object.entries(Xz).sort(([t], [s]) => t.localeCompare(s))) {
  const t = n.replace(/^.*\/([^/]+)\.json$/, "$1");
  t !== "en" && (M[t] = e);
}
function eE(n) {
  const e = M[Re(n, Object.keys(M))];
  return (t) => e[t] ?? M.en[t];
}
const tE = /\{count, plural,((?:\s*(?:=\d+|\w+)\s*\{[^{}]*\})+)\s*\}/g, sE = /(=\d+|\w+)\s*\{([^{}]*)\}/g;
function oE(n) {
  try {
    return new Intl.PluralRules(n);
  } catch {
    return new Intl.PluralRules("en");
  }
}
function j(n, e, t) {
  return n.replace(tE, (s, o) => {
    const i = /* @__PURE__ */ new Map();
    for (const h of o.matchAll(sE)) i.set(h[1], h[2]);
    const a = `=${e}`, d = i.has(a) ? a : oE(t).select(e), l = i.get(d) ?? i.get("other") ?? "";
    let m;
    try {
      m = e.toLocaleString(t);
    } catch {
      m = String(e);
    }
    return l.replace(/#/g, m);
  });
}
const aE = 8, ge = (n) => n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), U = class U extends k {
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
            ${e.length >= aE ? r`<span class="ms-searchbox">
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
const iE = (n, e) => n.callWS({ type: "vinyl_library/search_releases", ...e }), nE = (n, e, t) => n.callWS({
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
}, Ne = {
  token_rejected: "Discogs rejected the token. Home Assistant is asking for a new one in Settings.",
  discogs_unavailable: "Discogs did not answer. Try again in a moment.",
  unknown_release: "Discogs no longer has this release. Nothing was added.",
  add_not_confirmed: "Discogs did not confirm the add. Press Sync and check your collection before trying again.",
  account_unavailable: "This account is not available right now.",
  unauthorized: "Only an administrator can add records.",
  invalid_format: "This search is not valid."
}, rE = ["token_rejected", "unknown_release", "account_unavailable", "unauthorized", "invalid_format"];
function lE(n) {
  const e = String(n == null ? void 0 : n.code);
  return rE.includes(e) ? De(n) : Ne.add_not_confirmed;
}
function De(n) {
  const { code: e, message: t } = n ?? {};
  return e && Ne[e] || t || "Something went wrong.";
}
const ve = [
  ["text", $.byText, $.placeholderText],
  ["barcode", $.byBarcode, $.placeholderBarcode],
  ["catno", $.byCatno, $.placeholderCatno]
], cE = (n) => /^[\d\s-]+$/.test(n) && [12, 13].includes(n.replace(/\D/g, "").length), G = class G extends k {
  constructor() {
    super(), this._shown = null, this._page = 1, this._asked = 0, this._search = async (e) => {
      e.preventDefault();
      const t = this._text.trim();
      if (!t || !this._account || this._adding) return;
      const s = this._by === "text" && cE(t) ? "barcode" : this._by;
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
        const { key: a, details_saved: d } = await nE(this.hass, s, i);
        this._added = { key: a, title: t.title, detailsSaved: d }, this._open = null, this._releases = (this._releases ?? []).map(
          (m) => m.release_id === t.release_id ? { ...m, owned: { ...m.owned, [s]: (m.owned[s] ?? 0) + 1 } } : m
        ), this.dispatchEvent(new CustomEvent("vl-added", { detail: { key: a } })), await this.updateComplete;
        const l = this.renderRoot.querySelector("#add-text");
        l == null || l.focus(), l == null || l.select();
      } catch (a) {
        this._error = lE(a);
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
      const { releases: s, more: o } = await iE(this.hass, { ...this._shown, page: e });
      if (t !== this._asked) return;
      const i = e === 1 ? [] : this._releases ?? [], a = new Set(i.map((d) => d.release_id));
      this._releases = [...i, ...s.filter((d) => !a.has(d.release_id))], this._more = o, this._page = e;
    } catch (s) {
      t === this._asked && (this._error = De(s));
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
    const e = ve.find(([s]) => s === this._by)[2];
    return r`
      <form id="add-search" @submit=${this._search}>
        <div class="seg" role="group" aria-label=${$.searchBy}>
          ${ve.map(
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
      ${s("sleeve_condition", $.sleeveCondition, Pe)}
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
function dE(n, e, t = /* @__PURE__ */ new Date()) {
  const s = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime(), o = Math.round((s(t) - s(new Date(n))) / 864e5), i = new Intl.RelativeTimeFormat(e, { numeric: "auto" });
  if (o < 45) return i.format(-o, "day");
  const a = Math.round(o / 30.44);
  return a < 24 ? i.format(-a, "month") : i.format(-Math.round(o / 365.25), "year");
}
function mE(n, e = "Non-Music") {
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
    ${n.shelf ? r`<p class="place">${mE(n, t.genreNonMusic)}</p>` : c}
    <p
      class="last-played muted"
      title=${n.last_played ? new Date(n.last_played).toLocaleDateString(e, { dateStyle: "long" }) : ""}
    >
      ${n.last_played ? r`${t.lastPlayed} ${dE(n.last_played, e)}` : t.neverPlayed}
    </p>
  </div>`;
}
function pE(n) {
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
const $E = Y`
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
`, H = 50, I = "vinylSheet", Ce = "vinyl_library.view";
function hE() {
  try {
    return localStorage.getItem(Ce) === "list" ? "list" : "grid";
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
    }, this._scopes = [], this._scope = "", this._tab = "collection", this._records = [], this._total = 0, this._offset = 0, this._query = "", this._selected = null, this._plays = [], this._picked = null, this._filters = {}, this._facets = { genres: [], styles: [], owners: [], decades: [], formats: [] }, this._notPlayedDays = "", this._lastRediscovery = !1, this._pickedPlayed = !1, this._shelving = null, this._allTogether = !1, this._families = null, this._choices = [], this._editing = !1, this._view = hE(), this._filtersOpen = !1, this._showRayons = !1, this._showArtists = !1, this._sortArtists = [], this._draft = [], this._stats = null, this._message = "", this._error = "", this._syncing = !1;
  }
  get api() {
    return this._api ?? (this._api = new ue(this.hass)), this._api;
  }
  get t() {
    var e;
    return eE((e = this.hass) == null ? void 0 : e.language);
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
    e.has("hass") && this.hass && !this._booted && (this._booted = !0, this._api = new ue(this.hass), this._boot());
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
    return t[Re(this.hass.language, Object.keys(t))] ?? e.name;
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
      localStorage.setItem(Ce, e);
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
                  <select name="sleeve_condition">${this._gradeOptions(Pe, e.sleeve_condition)}</select>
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
              ${pE({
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
          ${Qe.map(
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
                    (${h.filter((y) => y.format === l.format).reduce((y, u) => y + u.count, 0)})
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
    ${$E}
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
