var zu = Object.defineProperty;
var qu = (e, t, n) => t in e ? zu(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Xe = (e, t, n) => qu(e, typeof t != "symbol" ? t + "" : t, n);
/**
* @vue/shared v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function vo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ze = {}, hs = [], cn = () => {
}, Hu = () => !1, er = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), bo = (e) => e.startsWith("onUpdate:"), St = Object.assign, wo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Wu = Object.prototype.hasOwnProperty, He = (e, t) => Wu.call(e, t), de = Array.isArray, ds = (e) => tr(e) === "[object Map]", Tl = (e) => tr(e) === "[object Set]", me = (e) => typeof e == "function", dt = (e) => typeof e == "string", Un = (e) => typeof e == "symbol", at = (e) => e !== null && typeof e == "object", Sl = (e) => (at(e) || me(e)) && me(e.then) && me(e.catch), El = Object.prototype.toString, tr = (e) => El.call(e), ju = (e) => tr(e).slice(8, -1), Cl = (e) => tr(e) === "[object Object]", ko = (e) => dt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Ks = /* @__PURE__ */ vo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), nr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Vu = /-(\w)/g, Fn = nr(
  (e) => e.replace(Vu, (t, n) => n ? n.toUpperCase() : "")
), Ku = /\B([A-Z])/g, zn = nr(
  (e) => e.replace(Ku, "-$1").toLowerCase()
), Rl = nr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Cr = nr(
  (e) => e ? `on${Rl(e)}` : ""
), Mn = (e, t) => !Object.is(e, t), Ri = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Yr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Xr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Aa;
const sr = () => Aa || (Aa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function be(e) {
  if (de(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = dt(s) ? Zu(s) : be(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (dt(e) || at(e))
    return e;
}
const Gu = /;(?![^(]*\))/g, Yu = /:([^]+)/, Xu = /\/\*[^]*?\*\//g;
function Zu(e) {
  const t = {};
  return e.replace(Xu, "").split(Gu).forEach((n) => {
    if (n) {
      const s = n.split(Yu);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function De(e) {
  let t = "";
  if (dt(e))
    t = e;
  else if (de(e))
    for (let n = 0; n < e.length; n++) {
      const s = De(e[n]);
      s && (t += s + " ");
    }
  else if (at(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Ju = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Qu = /* @__PURE__ */ vo(Ju);
function Il(e) {
  return !!e || e === "";
}
const Ll = (e) => !!(e && e.__v_isRef === !0), J = (e) => dt(e) ? e : e == null ? "" : de(e) || at(e) && (e.toString === El || !me(e.toString)) ? Ll(e) ? J(e.value) : JSON.stringify(e, Ol, 2) : String(e), Ol = (e, t) => Ll(t) ? Ol(e, t.value) : ds(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Rr(s, r) + " =>"] = i, n),
    {}
  )
} : Tl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Rr(n))
} : Un(t) ? Rr(t) : at(t) && !de(t) && !Cl(t) ? String(t) : t, Rr = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Un(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ft;
class ef {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Ft, !t && Ft && (this.index = (Ft.scopes || (Ft.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Ft;
      try {
        return Ft = this, t();
      } finally {
        Ft = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ft, Ft = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Ft = this.prevScope, this.prevScope = void 0);
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, s = this.scopes.length; n < s; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function tf() {
  return Ft;
}
let tt;
const Ir = /* @__PURE__ */ new WeakSet();
class Nl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ft && Ft.active && Ft.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Ir.has(this) && (Ir.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Ml(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ta(this), Dl(this);
    const t = tt, n = tn;
    tt = this, tn = !0;
    try {
      return this.fn();
    } finally {
      Fl(this), tt = t, tn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        To(t);
      this.deps = this.depsTail = void 0, Ta(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Ir.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Zr(this) && this.run();
  }
  get dirty() {
    return Zr(this);
  }
}
let Pl = 0, Gs, Ys;
function Ml(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ys, Ys = e;
    return;
  }
  e.next = Gs, Gs = e;
}
function xo() {
  Pl++;
}
function Ao() {
  if (--Pl > 0)
    return;
  if (Ys) {
    let t = Ys;
    for (Ys = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Gs; ) {
    let t = Gs;
    for (Gs = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Dl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Fl(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), To(s), nf(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Zr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && ($l(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function $l(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ti) || (e.globalVersion = ti, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Zr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = tt, s = tn;
  tt = e, tn = !0;
  try {
    Dl(e);
    const i = e.fn(e._value);
    (t.version === 0 || Mn(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    tt = n, tn = s, Fl(e), e.flags &= -3;
  }
}
function To(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      To(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function nf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let tn = !0;
const Bl = [];
function Tn() {
  Bl.push(tn), tn = !1;
}
function Sn() {
  const e = Bl.pop();
  tn = e === void 0 ? !0 : e;
}
function Ta(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = tt;
    tt = void 0;
    try {
      t();
    } finally {
      tt = n;
    }
  }
}
let ti = 0;
class sf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class So {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!tt || !tn || tt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== tt)
      n = this.activeLink = new sf(tt, this), tt.deps ? (n.prevDep = tt.depsTail, tt.depsTail.nextDep = n, tt.depsTail = n) : tt.deps = tt.depsTail = n, Ul(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = tt.depsTail, n.nextDep = void 0, tt.depsTail.nextDep = n, tt.depsTail = n, tt.deps === n && (tt.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, ti++, this.notify(t);
  }
  notify(t) {
    xo();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ao();
    }
  }
}
function Ul(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Ul(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Jr = /* @__PURE__ */ new WeakMap(), Qn = Symbol(
  ""
), Qr = Symbol(
  ""
), ni = Symbol(
  ""
);
function At(e, t, n) {
  if (tn && tt) {
    let s = Jr.get(e);
    s || Jr.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new So()), i.map = s, i.key = n), i.track();
  }
}
function wn(e, t, n, s, i, r) {
  const o = Jr.get(e);
  if (!o) {
    ti++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (xo(), t === "clear")
    o.forEach(a);
  else {
    const l = de(e), d = l && ko(n);
    if (l && n === "length") {
      const f = Number(s);
      o.forEach((w, _) => {
        (_ === "length" || _ === ni || !Un(_) && _ >= f) && a(w);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), d && a(o.get(ni)), t) {
        case "add":
          l ? d && a(o.get("length")) : (a(o.get(Qn)), ds(e) && a(o.get(Qr)));
          break;
        case "delete":
          l || (a(o.get(Qn)), ds(e) && a(o.get(Qr)));
          break;
        case "set":
          ds(e) && a(o.get(Qn));
          break;
      }
  }
  Ao();
}
function cs(e) {
  const t = qe(e);
  return t === e ? t : (At(t, "iterate", ni), Kt(e) ? t : t.map(kt));
}
function ir(e) {
  return At(e = qe(e), "iterate", ni), e;
}
const rf = {
  __proto__: null,
  [Symbol.iterator]() {
    return Lr(this, Symbol.iterator, kt);
  },
  concat(...e) {
    return cs(this).concat(
      ...e.map((t) => de(t) ? cs(t) : t)
    );
  },
  entries() {
    return Lr(this, "entries", (e) => (e[1] = kt(e[1]), e));
  },
  every(e, t) {
    return _n(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return _n(this, "filter", e, t, (n) => n.map(kt), arguments);
  },
  find(e, t) {
    return _n(this, "find", e, t, kt, arguments);
  },
  findIndex(e, t) {
    return _n(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return _n(this, "findLast", e, t, kt, arguments);
  },
  findLastIndex(e, t) {
    return _n(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return _n(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Or(this, "includes", e);
  },
  indexOf(...e) {
    return Or(this, "indexOf", e);
  },
  join(e) {
    return cs(this).join(e);
  },
  // keys() iterator only reads `length`, no optimisation required
  lastIndexOf(...e) {
    return Or(this, "lastIndexOf", e);
  },
  map(e, t) {
    return _n(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ls(this, "pop");
  },
  push(...e) {
    return Ls(this, "push", e);
  },
  reduce(e, ...t) {
    return Sa(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Sa(this, "reduceRight", e, t);
  },
  shift() {
    return Ls(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return _n(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ls(this, "splice", e);
  },
  toReversed() {
    return cs(this).toReversed();
  },
  toSorted(e) {
    return cs(this).toSorted(e);
  },
  toSpliced(...e) {
    return cs(this).toSpliced(...e);
  },
  unshift(...e) {
    return Ls(this, "unshift", e);
  },
  values() {
    return Lr(this, "values", kt);
  }
};
function Lr(e, t, n) {
  const s = ir(e), i = s[t]();
  return s !== e && !Kt(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.value && (r.value = n(r.value)), r;
  }), i;
}
const of = Array.prototype;
function _n(e, t, n, s, i, r) {
  const o = ir(e), a = o !== e && !Kt(e), l = o[t];
  if (l !== of[t]) {
    const w = l.apply(e, r);
    return a ? kt(w) : w;
  }
  let d = n;
  o !== e && (a ? d = function(w, _) {
    return n.call(this, kt(w), _, e);
  } : n.length > 2 && (d = function(w, _) {
    return n.call(this, w, _, e);
  }));
  const f = l.call(o, d, s);
  return a && i ? i(f) : f;
}
function Sa(e, t, n, s) {
  const i = ir(e);
  let r = n;
  return i !== e && (Kt(e) ? n.length > 3 && (r = function(o, a, l) {
    return n.call(this, o, a, l, e);
  }) : r = function(o, a, l) {
    return n.call(this, o, kt(a), l, e);
  }), i[t](r, ...s);
}
function Or(e, t, n) {
  const s = qe(e);
  At(s, "iterate", ni);
  const i = s[t](...n);
  return (i === -1 || i === !1) && Ro(n[0]) ? (n[0] = qe(n[0]), s[t](...n)) : i;
}
function Ls(e, t, n = []) {
  Tn(), xo();
  const s = qe(e)[t].apply(e, n);
  return Ao(), Sn(), s;
}
const af = /* @__PURE__ */ vo("__proto__,__v_isRef,__isVue"), zl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Un)
);
function lf(e) {
  Un(e) || (e = String(e));
  const t = qe(this);
  return At(t, "has", e), t.hasOwnProperty(e);
}
class ql {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const i = this._isReadonly, r = this._isShallow;
    if (n === "__v_isReactive")
      return !i;
    if (n === "__v_isReadonly")
      return i;
    if (n === "__v_isShallow")
      return r;
    if (n === "__v_raw")
      return s === (i ? r ? yf : Vl : r ? jl : Wl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = de(t);
    if (!i) {
      let l;
      if (o && (l = rf[n]))
        return l;
      if (n === "hasOwnProperty")
        return lf;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Tt(t) ? t : s
    );
    return (Un(n) ? zl.has(n) : af(n)) || (i || At(t, "get", n), r) ? a : Tt(a) ? o && ko(n) ? a : a.value : at(a) ? i ? Kl(a) : rr(a) : a;
  }
}
class Hl extends ql {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    if (!this._isShallow) {
      const l = $n(r);
      if (!Kt(s) && !$n(s) && (r = qe(r), s = qe(s)), !de(t) && Tt(r) && !Tt(s))
        return l ? !1 : (r.value = s, !0);
    }
    const o = de(t) && ko(n) ? Number(n) < t.length : He(t, n), a = Reflect.set(
      t,
      n,
      s,
      Tt(t) ? t : i
    );
    return t === qe(i) && (o ? Mn(s, r) && wn(t, "set", n, s) : wn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = He(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && wn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Un(n) || !zl.has(n)) && At(t, "has", n), s;
  }
  ownKeys(t) {
    return At(
      t,
      "iterate",
      de(t) ? "length" : Qn
    ), Reflect.ownKeys(t);
  }
}
class cf extends ql {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const uf = /* @__PURE__ */ new Hl(), ff = /* @__PURE__ */ new cf(), hf = /* @__PURE__ */ new Hl(!0);
const eo = (e) => e, wi = (e) => Reflect.getPrototypeOf(e);
function df(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = qe(i), o = ds(r), a = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = i[e](...s), f = n ? eo : t ? Hi : kt;
    return !t && At(
      r,
      "iterate",
      l ? Qr : Qn
    ), {
      // iterator protocol
      next() {
        const { value: w, done: _ } = d.next();
        return _ ? { value: w, done: _ } : {
          value: a ? [f(w[0]), f(w[1])] : f(w),
          done: _
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function ki(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function pf(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = qe(r), a = qe(i);
      e || (Mn(i, a) && At(o, "get", i), At(o, "get", a));
      const { has: l } = wi(o), d = t ? eo : e ? Hi : kt;
      if (l.call(o, i))
        return d(r.get(i));
      if (l.call(o, a))
        return d(r.get(a));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && At(qe(i), "iterate", Qn), Reflect.get(i, "size", i);
    },
    has(i) {
      const r = this.__v_raw, o = qe(r), a = qe(i);
      return e || (Mn(i, a) && At(o, "has", i), At(o, "has", a)), i === a ? r.has(i) : r.has(i) || r.has(a);
    },
    forEach(i, r) {
      const o = this, a = o.__v_raw, l = qe(a), d = t ? eo : e ? Hi : kt;
      return !e && At(l, "iterate", Qn), a.forEach((f, w) => i.call(r, d(f), d(w), o));
    }
  };
  return St(
    n,
    e ? {
      add: ki("add"),
      set: ki("set"),
      delete: ki("delete"),
      clear: ki("clear")
    } : {
      add(i) {
        !t && !Kt(i) && !$n(i) && (i = qe(i));
        const r = qe(this);
        return wi(r).has.call(r, i) || (r.add(i), wn(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Kt(r) && !$n(r) && (r = qe(r));
        const o = qe(this), { has: a, get: l } = wi(o);
        let d = a.call(o, i);
        d || (i = qe(i), d = a.call(o, i));
        const f = l.call(o, i);
        return o.set(i, r), d ? Mn(r, f) && wn(o, "set", i, r) : wn(o, "add", i, r), this;
      },
      delete(i) {
        const r = qe(this), { has: o, get: a } = wi(r);
        let l = o.call(r, i);
        l || (i = qe(i), l = o.call(r, i)), a && a.call(r, i);
        const d = r.delete(i);
        return l && wn(r, "delete", i, void 0), d;
      },
      clear() {
        const i = qe(this), r = i.size !== 0, o = i.clear();
        return r && wn(
          i,
          "clear",
          void 0,
          void 0
        ), o;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    n[i] = df(i, e, t);
  }), n;
}
function Eo(e, t) {
  const n = pf(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    He(n, i) && i in s ? n : s,
    i,
    r
  );
}
const gf = {
  get: /* @__PURE__ */ Eo(!1, !1)
}, mf = {
  get: /* @__PURE__ */ Eo(!1, !0)
}, _f = {
  get: /* @__PURE__ */ Eo(!0, !1)
};
const Wl = /* @__PURE__ */ new WeakMap(), jl = /* @__PURE__ */ new WeakMap(), Vl = /* @__PURE__ */ new WeakMap(), yf = /* @__PURE__ */ new WeakMap();
function vf(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function bf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : vf(ju(e));
}
function rr(e) {
  return $n(e) ? e : Co(
    e,
    !1,
    uf,
    gf,
    Wl
  );
}
function wf(e) {
  return Co(
    e,
    !1,
    hf,
    mf,
    jl
  );
}
function Kl(e) {
  return Co(
    e,
    !0,
    ff,
    _f,
    Vl
  );
}
function Co(e, t, n, s, i) {
  if (!at(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = bf(e);
  if (r === 0)
    return e;
  const o = i.get(e);
  if (o)
    return o;
  const a = new Proxy(
    e,
    r === 2 ? s : n
  );
  return i.set(e, a), a;
}
function ps(e) {
  return $n(e) ? ps(e.__v_raw) : !!(e && e.__v_isReactive);
}
function $n(e) {
  return !!(e && e.__v_isReadonly);
}
function Kt(e) {
  return !!(e && e.__v_isShallow);
}
function Ro(e) {
  return e ? !!e.__v_raw : !1;
}
function qe(e) {
  const t = e && e.__v_raw;
  return t ? qe(t) : e;
}
function kf(e) {
  return !He(e, "__v_skip") && Object.isExtensible(e) && Yr(e, "__v_skip", !0), e;
}
const kt = (e) => at(e) ? rr(e) : e, Hi = (e) => at(e) ? Kl(e) : e;
function Tt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function re(e) {
  return xf(e, !1);
}
function xf(e, t) {
  return Tt(e) ? e : new Af(e, t);
}
class Af {
  constructor(t, n) {
    this.dep = new So(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : qe(t), this._value = n ? t : kt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Kt(t) || $n(t);
    t = s ? t : qe(t), Mn(t, n) && (this._rawValue = t, this._value = s ? t : kt(t), this.dep.trigger());
  }
}
function E(e) {
  return Tt(e) ? e.value : e;
}
const Tf = {
  get: (e, t, n) => t === "__v_raw" ? e : E(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return Tt(i) && !Tt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Gl(e) {
  return ps(e) ? e : new Proxy(e, Tf);
}
class Sf {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new So(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ti - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    tt !== this)
      return Ml(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return $l(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Ef(e, t, n = !1) {
  let s, i;
  return me(e) ? s = e : (s = e.get, i = e.set), new Sf(s, i, n);
}
const xi = {}, Wi = /* @__PURE__ */ new WeakMap();
let Zn;
function Cf(e, t = !1, n = Zn) {
  if (n) {
    let s = Wi.get(n);
    s || Wi.set(n, s = []), s.push(e);
  }
}
function Rf(e, t, n = Ze) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: a, call: l } = n, d = (S) => i ? S : Kt(S) || i === !1 || i === 0 ? kn(S, 1) : kn(S);
  let f, w, _, M, D = !1, j = !1;
  if (Tt(e) ? (w = () => e.value, D = Kt(e)) : ps(e) ? (w = () => d(e), D = !0) : de(e) ? (j = !0, D = e.some((S) => ps(S) || Kt(S)), w = () => e.map((S) => {
    if (Tt(S))
      return S.value;
    if (ps(S))
      return d(S);
    if (me(S))
      return l ? l(S, 2) : S();
  })) : me(e) ? t ? w = l ? () => l(e, 2) : e : w = () => {
    if (_) {
      Tn();
      try {
        _();
      } finally {
        Sn();
      }
    }
    const S = Zn;
    Zn = f;
    try {
      return l ? l(e, 3, [M]) : e(M);
    } finally {
      Zn = S;
    }
  } : w = cn, t && i) {
    const S = w, R = i === !0 ? 1 / 0 : i;
    w = () => kn(S(), R);
  }
  const Pe = tf(), fe = () => {
    f.stop(), Pe && Pe.active && wo(Pe.effects, f);
  };
  if (r && t) {
    const S = t;
    t = (...R) => {
      S(...R), fe();
    };
  }
  let ge = j ? new Array(e.length).fill(xi) : xi;
  const we = (S) => {
    if (!(!(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const R = f.run();
        if (i || D || (j ? R.some((W, V) => Mn(W, ge[V])) : Mn(R, ge))) {
          _ && _();
          const W = Zn;
          Zn = f;
          try {
            const V = [
              R,
              // pass undefined as the old value when it's changed for the first time
              ge === xi ? void 0 : j && ge[0] === xi ? [] : ge,
              M
            ];
            ge = R, l ? l(t, 3, V) : (
              // @ts-expect-error
              t(...V)
            );
          } finally {
            Zn = W;
          }
        }
      } else
        f.run();
  };
  return a && a(we), f = new Nl(w), f.scheduler = o ? () => o(we, !1) : we, M = (S) => Cf(S, !1, f), _ = f.onStop = () => {
    const S = Wi.get(f);
    if (S) {
      if (l)
        l(S, 4);
      else
        for (const R of S) R();
      Wi.delete(f);
    }
  }, t ? s ? we(!0) : ge = f.run() : o ? o(we.bind(null, !0), !0) : f.run(), fe.pause = f.pause.bind(f), fe.resume = f.resume.bind(f), fe.stop = fe, fe;
}
function kn(e, t = 1 / 0, n) {
  if (t <= 0 || !at(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Set(), n.has(e)))
    return e;
  if (n.add(e), t--, Tt(e))
    kn(e.value, t, n);
  else if (de(e))
    for (let s = 0; s < e.length; s++)
      kn(e[s], t, n);
  else if (Tl(e) || ds(e))
    e.forEach((s) => {
      kn(s, t, n);
    });
  else if (Cl(e)) {
    for (const s in e)
      kn(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && kn(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function ai(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    or(i, t, n);
  }
}
function hn(e, t, n, s) {
  if (me(e)) {
    const i = ai(e, t, n, s);
    return i && Sl(i) && i.catch((r) => {
      or(r, t, n);
    }), i;
  }
  if (de(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(hn(e[r], t, n, s));
    return i;
  }
}
function or(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = t && t.appContext.config || Ze;
  if (t) {
    let a = t.parent;
    const l = t.proxy, d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const f = a.ec;
      if (f) {
        for (let w = 0; w < f.length; w++)
          if (f[w](e, l, d) === !1)
            return;
      }
      a = a.parent;
    }
    if (r) {
      Tn(), ai(r, null, 10, [
        e,
        l,
        d
      ]), Sn();
      return;
    }
  }
  If(e, n, i, s, o);
}
function If(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Lt = [];
let an = -1;
const gs = [];
let Nn = null, us = 0;
const Yl = /* @__PURE__ */ Promise.resolve();
let ji = null;
function ms(e) {
  const t = ji || Yl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Lf(e) {
  let t = an + 1, n = Lt.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Lt[s], r = si(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Io(e) {
  if (!(e.flags & 1)) {
    const t = si(e), n = Lt[Lt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= si(n) ? Lt.push(e) : Lt.splice(Lf(t), 0, e), e.flags |= 1, Xl();
  }
}
function Xl() {
  ji || (ji = Yl.then(Jl));
}
function Of(e) {
  de(e) ? gs.push(...e) : Nn && e.id === -1 ? Nn.splice(us + 1, 0, e) : e.flags & 1 || (gs.push(e), e.flags |= 1), Xl();
}
function Ea(e, t, n = an + 1) {
  for (; n < Lt.length; n++) {
    const s = Lt[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Lt.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Zl(e) {
  if (gs.length) {
    const t = [...new Set(gs)].sort(
      (n, s) => si(n) - si(s)
    );
    if (gs.length = 0, Nn) {
      Nn.push(...t);
      return;
    }
    for (Nn = t, us = 0; us < Nn.length; us++) {
      const n = Nn[us];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Nn = null, us = 0;
  }
}
const si = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Jl(e) {
  try {
    for (an = 0; an < Lt.length; an++) {
      const t = Lt[an];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ai(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; an < Lt.length; an++) {
      const t = Lt[an];
      t && (t.flags &= -2);
    }
    an = -1, Lt.length = 0, Zl(), ji = null, (Lt.length || gs.length) && Jl();
  }
}
let Vt = null, Ql = null;
function Vi(e) {
  const t = Vt;
  return Vt = e, Ql = e && e.type.__scopeId || null, t;
}
function Nf(e, t = Vt, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Da(-1);
    const r = Vi(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Vi(r), s._d && Da(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function On(e, t) {
  if (Vt === null)
    return e;
  const n = fr(Vt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, a, l = Ze] = t[i];
    r && (me(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && kn(o), s.push({
      dir: r,
      instance: n,
      value: o,
      oldValue: void 0,
      arg: a,
      modifiers: l
    }));
  }
  return e;
}
function Gn(e, t, n, s) {
  const i = e.dirs, r = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const a = i[o];
    r && (a.oldValue = r[o].value);
    let l = a.dir[s];
    l && (Tn(), hn(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), Sn());
  }
}
const Pf = Symbol("_vte"), Mf = (e) => e.__isTeleport;
function Lo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Lo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function ec(e, t) {
  return me(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    St({ name: e.name }, t, { setup: e })
  ) : e;
}
function tc(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Xs(e, t, n, s, i = !1) {
  if (de(e)) {
    e.forEach(
      (D, j) => Xs(
        D,
        t && (de(t) ? t[j] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Zs(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Xs(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? fr(s.component) : s.el, o = i ? null : r, { i: a, r: l } = e, d = t && t.r, f = a.refs === Ze ? a.refs = {} : a.refs, w = a.setupState, _ = qe(w), M = w === Ze ? () => !1 : (D) => He(_, D);
  if (d != null && d !== l && (dt(d) ? (f[d] = null, M(d) && (w[d] = null)) : Tt(d) && (d.value = null)), me(l))
    ai(l, a, 12, [o, f]);
  else {
    const D = dt(l), j = Tt(l);
    if (D || j) {
      const Pe = () => {
        if (e.f) {
          const fe = D ? M(l) ? w[l] : f[l] : l.value;
          i ? de(fe) && wo(fe, r) : de(fe) ? fe.includes(r) || fe.push(r) : D ? (f[l] = [r], M(l) && (w[l] = f[l])) : (l.value = [r], e.k && (f[e.k] = l.value));
        } else D ? (f[l] = o, M(l) && (w[l] = o)) : j && (l.value = o, e.k && (f[e.k] = o));
      };
      o ? (Pe.id = -1, Ut(Pe, n)) : Pe();
    }
  }
}
sr().requestIdleCallback;
sr().cancelIdleCallback;
const Zs = (e) => !!e.type.__asyncLoader, nc = (e) => e.type.__isKeepAlive;
function Df(e, t) {
  sc(e, "a", t);
}
function Ff(e, t) {
  sc(e, "da", t);
}
function sc(e, t, n = Ot) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (ar(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      nc(i.parent.vnode) && $f(s, t, n, i), i = i.parent;
  }
}
function $f(e, t, n, s) {
  const i = ar(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  li(() => {
    wo(s[t], i);
  }, n);
}
function ar(e, t, n = Ot, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      Tn();
      const a = ci(n), l = hn(t, n, e, o);
      return a(), Sn(), l;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const En = (e) => (t, n = Ot) => {
  (!ri || e === "sp") && ar(e, (...s) => t(...s), n);
}, Bf = En("bm"), lr = En("m"), Uf = En(
  "bu"
), zf = En("u"), ic = En(
  "bum"
), li = En("um"), qf = En(
  "sp"
), Hf = En("rtg"), Wf = En("rtc");
function jf(e, t = Ot) {
  ar("ec", e, t);
}
const Vf = Symbol.for("v-ndc");
function wt(e, t, n, s) {
  let i;
  const r = n, o = de(e);
  if (o || dt(e)) {
    const a = o && ps(e);
    let l = !1, d = !1;
    a && (l = !Kt(e), d = $n(e), e = ir(e)), i = new Array(e.length);
    for (let f = 0, w = e.length; f < w; f++)
      i[f] = t(
        l ? d ? Hi(kt(e[f])) : kt(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let a = 0; a < e; a++)
      i[a] = t(a + 1, a, void 0, r);
  } else if (at(e))
    if (e[Symbol.iterator])
      i = Array.from(
        e,
        (a, l) => t(a, l, void 0, r)
      );
    else {
      const a = Object.keys(e);
      i = new Array(a.length);
      for (let l = 0, d = a.length; l < d; l++) {
        const f = a[l];
        i[l] = t(e[f], f, l, r);
      }
    }
  else
    i = [];
  return i;
}
const to = (e) => e ? Sc(e) ? fr(e) : to(e.parent) : null, Js = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ St(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => to(e.parent),
    $root: (e) => to(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => oc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Io(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = ms.bind(e.proxy)),
    $watch: (e) => ph.bind(e)
  })
), Nr = (e, t) => e !== Ze && !e.__isScriptSetup && He(e, t), Kf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: o, type: a, appContext: l } = e;
    let d;
    if (t[0] !== "$") {
      const M = o[t];
      if (M !== void 0)
        switch (M) {
          case 1:
            return s[t];
          case 2:
            return i[t];
          case 4:
            return n[t];
          case 3:
            return r[t];
        }
      else {
        if (Nr(s, t))
          return o[t] = 1, s[t];
        if (i !== Ze && He(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && He(d, t)
        )
          return o[t] = 3, r[t];
        if (n !== Ze && He(n, t))
          return o[t] = 4, n[t];
        no && (o[t] = 0);
      }
    }
    const f = Js[t];
    let w, _;
    if (f)
      return t === "$attrs" && At(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (w = a.__cssModules) && (w = w[t])
    )
      return w;
    if (n !== Ze && He(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      _ = l.config.globalProperties, He(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Nr(i, t) ? (i[t] = n, !0) : s !== Ze && He(s, t) ? (s[t] = n, !0) : He(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r }
  }, o) {
    let a;
    return !!n[o] || e !== Ze && He(e, o) || Nr(t, o) || (a = r[0]) && He(a, o) || He(s, o) || He(Js, o) || He(i.config.globalProperties, o);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : He(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ca(e) {
  return de(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let no = !0;
function Gf(e) {
  const t = oc(e), n = e.proxy, s = e.ctx;
  no = !1, t.beforeCreate && Ra(t.beforeCreate, e, "bc");
  const {
    // state
    data: i,
    computed: r,
    methods: o,
    watch: a,
    provide: l,
    inject: d,
    // lifecycle
    created: f,
    beforeMount: w,
    mounted: _,
    beforeUpdate: M,
    updated: D,
    activated: j,
    deactivated: Pe,
    beforeDestroy: fe,
    beforeUnmount: ge,
    destroyed: we,
    unmounted: S,
    render: R,
    renderTracked: W,
    renderTriggered: V,
    errorCaptured: Ae,
    serverPrefetch: Be,
    // public API
    expose: Ke,
    inheritAttrs: Re,
    // assets
    components: _e,
    directives: Ge,
    filters: Je
  } = t;
  if (d && Yf(d, s, null), o)
    for (const pe in o) {
      const oe = o[pe];
      me(oe) && (s[pe] = oe.bind(n));
    }
  if (i) {
    const pe = i.call(n, n);
    at(pe) && (e.data = rr(pe));
  }
  if (no = !0, r)
    for (const pe in r) {
      const oe = r[pe], ct = me(oe) ? oe.bind(n, n) : me(oe.get) ? oe.get.bind(n, n) : cn, nt = !me(oe) && me(oe.set) ? oe.set.bind(n) : cn, ke = ce({
        get: ct,
        set: nt
      });
      Object.defineProperty(s, pe, {
        enumerable: !0,
        configurable: !0,
        get: () => ke.value,
        set: (ye) => ke.value = ye
      });
    }
  if (a)
    for (const pe in a)
      rc(a[pe], s, n, pe);
  if (l) {
    const pe = me(l) ? l.call(n) : l;
    Reflect.ownKeys(pe).forEach((oe) => {
      th(oe, pe[oe]);
    });
  }
  f && Ra(f, e, "c");
  function ue(pe, oe) {
    de(oe) ? oe.forEach((ct) => pe(ct.bind(n))) : oe && pe(oe.bind(n));
  }
  if (ue(Bf, w), ue(lr, _), ue(Uf, M), ue(zf, D), ue(Df, j), ue(Ff, Pe), ue(jf, Ae), ue(Wf, W), ue(Hf, V), ue(ic, ge), ue(li, S), ue(qf, Be), de(Ke))
    if (Ke.length) {
      const pe = e.exposed || (e.exposed = {});
      Ke.forEach((oe) => {
        Object.defineProperty(pe, oe, {
          get: () => n[oe],
          set: (ct) => n[oe] = ct,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === cn && (e.render = R), Re != null && (e.inheritAttrs = Re), _e && (e.components = _e), Ge && (e.directives = Ge), Be && tc(e);
}
function Yf(e, t, n = cn) {
  de(e) && (e = so(e));
  for (const s in e) {
    const i = e[s];
    let r;
    at(i) ? "default" in i ? r = Ii(
      i.from || s,
      i.default,
      !0
    ) : r = Ii(i.from || s) : r = Ii(i), Tt(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function Ra(e, t, n) {
  hn(
    de(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function rc(e, t, n, s) {
  let i = s.includes(".") ? vc(n, s) : () => n[s];
  if (dt(e)) {
    const r = t[e];
    me(r) && jt(i, r);
  } else if (me(e))
    jt(i, e.bind(n));
  else if (at(e))
    if (de(e))
      e.forEach((r) => rc(r, t, n, s));
    else {
      const r = me(e.handler) ? e.handler.bind(n) : t[e.handler];
      me(r) && jt(i, r, e);
    }
}
function oc(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, a = r.get(t);
  let l;
  return a ? l = a : !i.length && !n && !s ? l = t : (l = {}, i.length && i.forEach(
    (d) => Ki(l, d, o, !0)
  ), Ki(l, t, o)), at(t) && r.set(t, l), l;
}
function Ki(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && Ki(e, r, n, !0), i && i.forEach(
    (o) => Ki(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const a = Xf[o] || n && n[o];
      e[o] = a ? a(e[o], t[o]) : t[o];
    }
  return e;
}
const Xf = {
  data: Ia,
  props: La,
  emits: La,
  // objects
  methods: Ws,
  computed: Ws,
  // lifecycle
  beforeCreate: It,
  created: It,
  beforeMount: It,
  mounted: It,
  beforeUpdate: It,
  updated: It,
  beforeDestroy: It,
  beforeUnmount: It,
  destroyed: It,
  unmounted: It,
  activated: It,
  deactivated: It,
  errorCaptured: It,
  serverPrefetch: It,
  // assets
  components: Ws,
  directives: Ws,
  // watch
  watch: Jf,
  // provide / inject
  provide: Ia,
  inject: Zf
};
function Ia(e, t) {
  return t ? e ? function() {
    return St(
      me(e) ? e.call(this, this) : e,
      me(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Zf(e, t) {
  return Ws(so(e), so(t));
}
function so(e) {
  if (de(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function It(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Ws(e, t) {
  return e ? St(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function La(e, t) {
  return e ? de(e) && de(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : St(
    /* @__PURE__ */ Object.create(null),
    Ca(e),
    Ca(t ?? {})
  ) : t;
}
function Jf(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = St(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = It(e[s], t[s]);
  return n;
}
function ac() {
  return {
    app: null,
    config: {
      isNativeTag: Hu,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let Qf = 0;
function eh(e, t) {
  return function(s, i = null) {
    me(s) || (s = St({}, s)), i != null && !at(i) && (i = null);
    const r = ac(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const d = r.app = {
      _uid: Qf++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Mh,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...w) {
        return o.has(f) || (f && me(f.install) ? (o.add(f), f.install(d, ...w)) : me(f) && (o.add(f), f(d, ...w))), d;
      },
      mixin(f) {
        return r.mixins.includes(f) || r.mixins.push(f), d;
      },
      component(f, w) {
        return w ? (r.components[f] = w, d) : r.components[f];
      },
      directive(f, w) {
        return w ? (r.directives[f] = w, d) : r.directives[f];
      },
      mount(f, w, _) {
        if (!l) {
          const M = d._ceVNode || un(s, i);
          return M.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(M, f, _), l = !0, d._container = f, f.__vue_app__ = d, fr(M.component);
        }
      },
      onUnmount(f) {
        a.push(f);
      },
      unmount() {
        l && (hn(
          a,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(f, w) {
        return r.provides[f] = w, d;
      },
      runWithContext(f) {
        const w = _s;
        _s = d;
        try {
          return f();
        } finally {
          _s = w;
        }
      }
    };
    return d;
  };
}
let _s = null;
function th(e, t) {
  if (Ot) {
    let n = Ot.provides;
    const s = Ot.parent && Ot.parent.provides;
    s === n && (n = Ot.provides = Object.create(s)), n[e] = t;
  }
}
function Ii(e, t, n = !1) {
  const s = Rh();
  if (s || _s) {
    let i = _s ? _s._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && me(t) ? t.call(s && s.proxy) : t;
  }
}
const lc = {}, cc = () => Object.create(lc), uc = (e) => Object.getPrototypeOf(e) === lc;
function nh(e, t, n, s = !1) {
  const i = {}, r = cc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), fc(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : wf(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function sh(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, a = qe(i), [l] = e.propsOptions;
  let d = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (s || o > 0) && !(o & 16)
  ) {
    if (o & 8) {
      const f = e.vnode.dynamicProps;
      for (let w = 0; w < f.length; w++) {
        let _ = f[w];
        if (cr(e.emitsOptions, _))
          continue;
        const M = t[_];
        if (l)
          if (He(r, _))
            M !== r[_] && (r[_] = M, d = !0);
          else {
            const D = Fn(_);
            i[D] = io(
              l,
              a,
              D,
              M,
              e,
              !1
            );
          }
        else
          M !== r[_] && (r[_] = M, d = !0);
      }
    }
  } else {
    fc(e, t, i, r) && (d = !0);
    let f;
    for (const w in a)
      (!t || // for camelCase
      !He(t, w) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = zn(w)) === w || !He(t, f))) && (l ? n && // for camelCase
      (n[w] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[w] = io(
        l,
        a,
        w,
        void 0,
        e,
        !0
      )) : delete i[w]);
    if (r !== a)
      for (const w in r)
        (!t || !He(t, w)) && (delete r[w], d = !0);
  }
  d && wn(e.attrs, "set", "");
}
function fc(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, a;
  if (t)
    for (let l in t) {
      if (Ks(l))
        continue;
      const d = t[l];
      let f;
      i && He(i, f = Fn(l)) ? !r || !r.includes(f) ? n[f] = d : (a || (a = {}))[f] = d : cr(e.emitsOptions, l) || (!(l in s) || d !== s[l]) && (s[l] = d, o = !0);
    }
  if (r) {
    const l = qe(n), d = a || Ze;
    for (let f = 0; f < r.length; f++) {
      const w = r[f];
      n[w] = io(
        i,
        l,
        w,
        d[w],
        e,
        !He(d, w)
      );
    }
  }
  return o;
}
function io(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const a = He(o, "default");
    if (a && s === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && me(l)) {
        const { propsDefaults: d } = i;
        if (n in d)
          s = d[n];
        else {
          const f = ci(i);
          s = d[n] = l.call(
            null,
            t
          ), f();
        }
      } else
        s = l;
      i.ce && i.ce._setProp(n, s);
    }
    o[
      0
      /* shouldCast */
    ] && (r && !a ? s = !1 : o[
      1
      /* shouldCastTrue */
    ] && (s === "" || s === zn(n)) && (s = !0));
  }
  return s;
}
const ih = /* @__PURE__ */ new WeakMap();
function hc(e, t, n = !1) {
  const s = n ? ih : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, a = [];
  let l = !1;
  if (!me(e)) {
    const f = (w) => {
      l = !0;
      const [_, M] = hc(w, t, !0);
      St(o, _), M && a.push(...M);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !l)
    return at(e) && s.set(e, hs), hs;
  if (de(r))
    for (let f = 0; f < r.length; f++) {
      const w = Fn(r[f]);
      Oa(w) && (o[w] = Ze);
    }
  else if (r)
    for (const f in r) {
      const w = Fn(f);
      if (Oa(w)) {
        const _ = r[f], M = o[w] = de(_) || me(_) ? { type: _ } : St({}, _), D = M.type;
        let j = !1, Pe = !0;
        if (de(D))
          for (let fe = 0; fe < D.length; ++fe) {
            const ge = D[fe], we = me(ge) && ge.name;
            if (we === "Boolean") {
              j = !0;
              break;
            } else we === "String" && (Pe = !1);
          }
        else
          j = me(D) && D.name === "Boolean";
        M[
          0
          /* shouldCast */
        ] = j, M[
          1
          /* shouldCastTrue */
        ] = Pe, (j || He(M, "default")) && a.push(w);
      }
    }
  const d = [o, a];
  return at(e) && s.set(e, d), d;
}
function Oa(e) {
  return e[0] !== "$" && !Ks(e);
}
const Oo = (e) => e === "_" || e === "__" || e === "_ctx" || e === "$stable", No = (e) => de(e) ? e.map(ln) : [ln(e)], rh = (e, t, n) => {
  if (t._n)
    return t;
  const s = Nf((...i) => No(t(...i)), n);
  return s._c = !1, s;
}, dc = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Oo(i)) continue;
    const r = e[i];
    if (me(r))
      t[i] = rh(i, r, s);
    else if (r != null) {
      const o = No(r);
      t[i] = () => o;
    }
  }
}, pc = (e, t) => {
  const n = No(t);
  e.slots.default = () => n;
}, gc = (e, t, n) => {
  for (const s in t)
    (n || !Oo(s)) && (e[s] = t[s]);
}, oh = (e, t, n) => {
  const s = e.slots = cc();
  if (e.vnode.shapeFlag & 32) {
    const i = t.__;
    i && Yr(s, "__", i, !0);
    const r = t._;
    r ? (gc(s, t, n), n && Yr(s, "_", r, !0)) : dc(t, s);
  } else t && pc(e, t);
}, ah = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = Ze;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : gc(i, t, n) : (r = !t.$stable, dc(t, i)), o = t;
  } else t && (pc(e, t), o = { default: 1 });
  if (r)
    for (const a in i)
      !Oo(a) && o[a] == null && delete i[a];
}, Ut = wh;
function lh(e) {
  return ch(e);
}
function ch(e, t) {
  const n = sr();
  n.__VUE__ = !0;
  const {
    insert: s,
    remove: i,
    patchProp: r,
    createElement: o,
    createText: a,
    createComment: l,
    setText: d,
    setElementText: f,
    parentNode: w,
    nextSibling: _,
    setScopeId: M = cn,
    insertStaticContent: D
  } = e, j = (m, p, x, N = null, L = null, O = null, q = void 0, $ = null, F = !!p.dynamicChildren) => {
    if (m === p)
      return;
    m && !Os(m, p) && (N = ut(m), ye(m, L, O, !0), m = null), p.patchFlag === -2 && (F = !1, p.dynamicChildren = null);
    const { type: P, ref: ne, shapeFlag: H } = p;
    switch (P) {
      case ur:
        Pe(m, p, x, N);
        break;
      case Bn:
        fe(m, p, x, N);
        break;
      case Li:
        m == null && ge(p, x, N, q);
        break;
      case Fe:
        _e(
          m,
          p,
          x,
          N,
          L,
          O,
          q,
          $,
          F
        );
        break;
      default:
        H & 1 ? R(
          m,
          p,
          x,
          N,
          L,
          O,
          q,
          $,
          F
        ) : H & 6 ? Ge(
          m,
          p,
          x,
          N,
          L,
          O,
          q,
          $,
          F
        ) : (H & 64 || H & 128) && P.process(
          m,
          p,
          x,
          N,
          L,
          O,
          q,
          $,
          F,
          Ee
        );
    }
    ne != null && L ? Xs(ne, m && m.ref, O, p || m, !p) : ne == null && m && m.ref != null && Xs(m.ref, null, O, m, !0);
  }, Pe = (m, p, x, N) => {
    if (m == null)
      s(
        p.el = a(p.children),
        x,
        N
      );
    else {
      const L = p.el = m.el;
      p.children !== m.children && d(L, p.children);
    }
  }, fe = (m, p, x, N) => {
    m == null ? s(
      p.el = l(p.children || ""),
      x,
      N
    ) : p.el = m.el;
  }, ge = (m, p, x, N) => {
    [m.el, m.anchor] = D(
      m.children,
      p,
      x,
      N,
      m.el,
      m.anchor
    );
  }, we = ({ el: m, anchor: p }, x, N) => {
    let L;
    for (; m && m !== p; )
      L = _(m), s(m, x, N), m = L;
    s(p, x, N);
  }, S = ({ el: m, anchor: p }) => {
    let x;
    for (; m && m !== p; )
      x = _(m), i(m), m = x;
    i(p);
  }, R = (m, p, x, N, L, O, q, $, F) => {
    p.type === "svg" ? q = "svg" : p.type === "math" && (q = "mathml"), m == null ? W(
      p,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ) : Be(
      m,
      p,
      L,
      O,
      q,
      $,
      F
    );
  }, W = (m, p, x, N, L, O, q, $) => {
    let F, P;
    const { props: ne, shapeFlag: H, transition: K, dirs: Y } = m;
    if (F = m.el = o(
      m.type,
      O,
      ne && ne.is,
      ne
    ), H & 8 ? f(F, m.children) : H & 16 && Ae(
      m.children,
      F,
      null,
      N,
      L,
      Pr(m, O),
      q,
      $
    ), Y && Gn(m, null, N, "created"), V(F, m, m.scopeId, q, N), ne) {
      for (const xe in ne)
        xe !== "value" && !Ks(xe) && r(F, xe, null, ne[xe], O, N);
      "value" in ne && r(F, "value", null, ne.value, O), (P = ne.onVnodeBeforeMount) && rn(P, N, m);
    }
    Y && Gn(m, null, N, "beforeMount");
    const le = uh(L, K);
    le && K.beforeEnter(F), s(F, p, x), ((P = ne && ne.onVnodeMounted) || le || Y) && Ut(() => {
      P && rn(P, N, m), le && K.enter(F), Y && Gn(m, null, N, "mounted");
    }, L);
  }, V = (m, p, x, N, L) => {
    if (x && M(m, x), N)
      for (let O = 0; O < N.length; O++)
        M(m, N[O]);
    if (L) {
      let O = L.subTree;
      if (p === O || wc(O.type) && (O.ssContent === p || O.ssFallback === p)) {
        const q = L.vnode;
        V(
          m,
          q,
          q.scopeId,
          q.slotScopeIds,
          L.parent
        );
      }
    }
  }, Ae = (m, p, x, N, L, O, q, $, F = 0) => {
    for (let P = F; P < m.length; P++) {
      const ne = m[P] = $ ? Pn(m[P]) : ln(m[P]);
      j(
        null,
        ne,
        p,
        x,
        N,
        L,
        O,
        q,
        $
      );
    }
  }, Be = (m, p, x, N, L, O, q) => {
    const $ = p.el = m.el;
    let { patchFlag: F, dynamicChildren: P, dirs: ne } = p;
    F |= m.patchFlag & 16;
    const H = m.props || Ze, K = p.props || Ze;
    let Y;
    if (x && Yn(x, !1), (Y = K.onVnodeBeforeUpdate) && rn(Y, x, p, m), ne && Gn(p, m, x, "beforeUpdate"), x && Yn(x, !0), (H.innerHTML && K.innerHTML == null || H.textContent && K.textContent == null) && f($, ""), P ? Ke(
      m.dynamicChildren,
      P,
      $,
      x,
      N,
      Pr(p, L),
      O
    ) : q || oe(
      m,
      p,
      $,
      null,
      x,
      N,
      Pr(p, L),
      O,
      !1
    ), F > 0) {
      if (F & 16)
        Re($, H, K, x, L);
      else if (F & 2 && H.class !== K.class && r($, "class", null, K.class, L), F & 4 && r($, "style", H.style, K.style, L), F & 8) {
        const le = p.dynamicProps;
        for (let xe = 0; xe < le.length; xe++) {
          const Q = le[xe], je = H[Q], Ne = K[Q];
          (Ne !== je || Q === "value") && r($, Q, je, Ne, L, x);
        }
      }
      F & 1 && m.children !== p.children && f($, p.children);
    } else !q && P == null && Re($, H, K, x, L);
    ((Y = K.onVnodeUpdated) || ne) && Ut(() => {
      Y && rn(Y, x, p, m), ne && Gn(p, m, x, "updated");
    }, N);
  }, Ke = (m, p, x, N, L, O, q) => {
    for (let $ = 0; $ < p.length; $++) {
      const F = m[$], P = p[$], ne = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        F.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (F.type === Fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Os(F, P) || // - In the case of a component, it could contain anything.
        F.shapeFlag & 198) ? w(F.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          x
        )
      );
      j(
        F,
        P,
        ne,
        null,
        N,
        L,
        O,
        q,
        !0
      );
    }
  }, Re = (m, p, x, N, L) => {
    if (p !== x) {
      if (p !== Ze)
        for (const O in p)
          !Ks(O) && !(O in x) && r(
            m,
            O,
            p[O],
            null,
            L,
            N
          );
      for (const O in x) {
        if (Ks(O)) continue;
        const q = x[O], $ = p[O];
        q !== $ && O !== "value" && r(m, O, $, q, L, N);
      }
      "value" in x && r(m, "value", p.value, x.value, L);
    }
  }, _e = (m, p, x, N, L, O, q, $, F) => {
    const P = p.el = m ? m.el : a(""), ne = p.anchor = m ? m.anchor : a("");
    let { patchFlag: H, dynamicChildren: K, slotScopeIds: Y } = p;
    Y && ($ = $ ? $.concat(Y) : Y), m == null ? (s(P, x, N), s(ne, x, N), Ae(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      x,
      ne,
      L,
      O,
      q,
      $,
      F
    )) : H > 0 && H & 64 && K && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren ? (Ke(
      m.dynamicChildren,
      K,
      x,
      L,
      O,
      q,
      $
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (p.key != null || L && p === L.subTree) && mc(
      m,
      p,
      !0
      /* shallow */
    )) : oe(
      m,
      p,
      x,
      ne,
      L,
      O,
      q,
      $,
      F
    );
  }, Ge = (m, p, x, N, L, O, q, $, F) => {
    p.slotScopeIds = $, m == null ? p.shapeFlag & 512 ? L.ctx.activate(
      p,
      x,
      N,
      q,
      F
    ) : Je(
      p,
      x,
      N,
      L,
      O,
      q,
      F
    ) : lt(m, p, F);
  }, Je = (m, p, x, N, L, O, q) => {
    const $ = m.component = Ch(
      m,
      N,
      L
    );
    if (nc(m) && ($.ctx.renderer = Ee), Ih($, !1, q), $.asyncDep) {
      if (L && L.registerDep($, ue, q), !m.el) {
        const F = $.subTree = un(Bn);
        fe(null, F, p, x), m.placeholder = F.el;
      }
    } else
      ue(
        $,
        m,
        p,
        x,
        L,
        O,
        q
      );
  }, lt = (m, p, x) => {
    const N = p.component = m.component;
    if (vh(m, p, x))
      if (N.asyncDep && !N.asyncResolved) {
        pe(N, p, x);
        return;
      } else
        N.next = p, N.update();
    else
      p.el = m.el, N.vnode = p;
  }, ue = (m, p, x, N, L, O, q) => {
    const $ = () => {
      if (m.isMounted) {
        let { next: H, bu: K, u: Y, parent: le, vnode: xe } = m;
        {
          const h = _c(m);
          if (h) {
            H && (H.el = xe.el, pe(m, H, q)), h.asyncDep.then(() => {
              m.isUnmounted || $();
            });
            return;
          }
        }
        let Q = H, je;
        Yn(m, !1), H ? (H.el = xe.el, pe(m, H, q)) : H = xe, K && Ri(K), (je = H.props && H.props.onVnodeBeforeUpdate) && rn(je, le, H, xe), Yn(m, !0);
        const Ne = Pa(m), it = m.subTree;
        m.subTree = Ne, j(
          it,
          Ne,
          // parent may have changed if it's in a teleport
          w(it.el),
          // anchor may have changed if it's in a fragment
          ut(it),
          m,
          L,
          O
        ), H.el = Ne.el, Q === null && bh(m, Ne.el), Y && Ut(Y, L), (je = H.props && H.props.onVnodeUpdated) && Ut(
          () => rn(je, le, H, xe),
          L
        );
      } else {
        let H;
        const { el: K, props: Y } = p, { bm: le, m: xe, parent: Q, root: je, type: Ne } = m, it = Zs(p);
        Yn(m, !1), le && Ri(le), !it && (H = Y && Y.onVnodeBeforeMount) && rn(H, Q, p), Yn(m, !0);
        {
          je.ce && // @ts-expect-error _def is private
          je.ce._def.shadowRoot !== !1 && je.ce._injectChildStyle(Ne);
          const h = m.subTree = Pa(m);
          j(
            null,
            h,
            x,
            N,
            m,
            L,
            O
          ), p.el = h.el;
        }
        if (xe && Ut(xe, L), !it && (H = Y && Y.onVnodeMounted)) {
          const h = p;
          Ut(
            () => rn(H, Q, h),
            L
          );
        }
        (p.shapeFlag & 256 || Q && Zs(Q.vnode) && Q.vnode.shapeFlag & 256) && m.a && Ut(m.a, L), m.isMounted = !0, p = x = N = null;
      }
    };
    m.scope.on();
    const F = m.effect = new Nl($);
    m.scope.off();
    const P = m.update = F.run.bind(F), ne = m.job = F.runIfDirty.bind(F);
    ne.i = m, ne.id = m.uid, F.scheduler = () => Io(ne), Yn(m, !0), P();
  }, pe = (m, p, x) => {
    p.component = m;
    const N = m.vnode.props;
    m.vnode = p, m.next = null, sh(m, p.props, N, x), ah(m, p.children, x), Tn(), Ea(m), Sn();
  }, oe = (m, p, x, N, L, O, q, $, F = !1) => {
    const P = m && m.children, ne = m ? m.shapeFlag : 0, H = p.children, { patchFlag: K, shapeFlag: Y } = p;
    if (K > 0) {
      if (K & 128) {
        nt(
          P,
          H,
          x,
          N,
          L,
          O,
          q,
          $,
          F
        );
        return;
      } else if (K & 256) {
        ct(
          P,
          H,
          x,
          N,
          L,
          O,
          q,
          $,
          F
        );
        return;
      }
    }
    Y & 8 ? (ne & 16 && pt(P, L, O), H !== P && f(x, H)) : ne & 16 ? Y & 16 ? nt(
      P,
      H,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ) : pt(P, L, O, !0) : (ne & 8 && f(x, ""), Y & 16 && Ae(
      H,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ));
  }, ct = (m, p, x, N, L, O, q, $, F) => {
    m = m || hs, p = p || hs;
    const P = m.length, ne = p.length, H = Math.min(P, ne);
    let K;
    for (K = 0; K < H; K++) {
      const Y = p[K] = F ? Pn(p[K]) : ln(p[K]);
      j(
        m[K],
        Y,
        x,
        null,
        L,
        O,
        q,
        $,
        F
      );
    }
    P > ne ? pt(
      m,
      L,
      O,
      !0,
      !1,
      H
    ) : Ae(
      p,
      x,
      N,
      L,
      O,
      q,
      $,
      F,
      H
    );
  }, nt = (m, p, x, N, L, O, q, $, F) => {
    let P = 0;
    const ne = p.length;
    let H = m.length - 1, K = ne - 1;
    for (; P <= H && P <= K; ) {
      const Y = m[P], le = p[P] = F ? Pn(p[P]) : ln(p[P]);
      if (Os(Y, le))
        j(
          Y,
          le,
          x,
          null,
          L,
          O,
          q,
          $,
          F
        );
      else
        break;
      P++;
    }
    for (; P <= H && P <= K; ) {
      const Y = m[H], le = p[K] = F ? Pn(p[K]) : ln(p[K]);
      if (Os(Y, le))
        j(
          Y,
          le,
          x,
          null,
          L,
          O,
          q,
          $,
          F
        );
      else
        break;
      H--, K--;
    }
    if (P > H) {
      if (P <= K) {
        const Y = K + 1, le = Y < ne ? p[Y].el : N;
        for (; P <= K; )
          j(
            null,
            p[P] = F ? Pn(p[P]) : ln(p[P]),
            x,
            le,
            L,
            O,
            q,
            $,
            F
          ), P++;
      }
    } else if (P > K)
      for (; P <= H; )
        ye(m[P], L, O, !0), P++;
    else {
      const Y = P, le = P, xe = /* @__PURE__ */ new Map();
      for (P = le; P <= K; P++) {
        const T = p[P] = F ? Pn(p[P]) : ln(p[P]);
        T.key != null && xe.set(T.key, P);
      }
      let Q, je = 0;
      const Ne = K - le + 1;
      let it = !1, h = 0;
      const y = new Array(Ne);
      for (P = 0; P < Ne; P++) y[P] = 0;
      for (P = Y; P <= H; P++) {
        const T = m[P];
        if (je >= Ne) {
          ye(T, L, O, !0);
          continue;
        }
        let B;
        if (T.key != null)
          B = xe.get(T.key);
        else
          for (Q = le; Q <= K; Q++)
            if (y[Q - le] === 0 && Os(T, p[Q])) {
              B = Q;
              break;
            }
        B === void 0 ? ye(T, L, O, !0) : (y[B - le] = P + 1, B >= h ? h = B : it = !0, j(
          T,
          p[B],
          x,
          null,
          L,
          O,
          q,
          $,
          F
        ), je++);
      }
      const C = it ? fh(y) : hs;
      for (Q = C.length - 1, P = Ne - 1; P >= 0; P--) {
        const T = le + P, B = p[T], G = p[T + 1], te = T + 1 < ne ? (
          // #13559, fallback to el placeholder for unresolved async component
          G.el || G.placeholder
        ) : N;
        y[P] === 0 ? j(
          null,
          B,
          x,
          te,
          L,
          O,
          q,
          $,
          F
        ) : it && (Q < 0 || P !== C[Q] ? ke(B, x, te, 2) : Q--);
      }
    }
  }, ke = (m, p, x, N, L = null) => {
    const { el: O, type: q, transition: $, children: F, shapeFlag: P } = m;
    if (P & 6) {
      ke(m.component.subTree, p, x, N);
      return;
    }
    if (P & 128) {
      m.suspense.move(p, x, N);
      return;
    }
    if (P & 64) {
      q.move(m, p, x, Ee);
      return;
    }
    if (q === Fe) {
      s(O, p, x);
      for (let H = 0; H < F.length; H++)
        ke(F[H], p, x, N);
      s(m.anchor, p, x);
      return;
    }
    if (q === Li) {
      we(m, p, x);
      return;
    }
    if (N !== 2 && P & 1 && $)
      if (N === 0)
        $.beforeEnter(O), s(O, p, x), Ut(() => $.enter(O), L);
      else {
        const { leave: H, delayLeave: K, afterLeave: Y } = $, le = () => {
          m.ctx.isUnmounted ? i(O) : s(O, p, x);
        }, xe = () => {
          H(O, () => {
            le(), Y && Y();
          });
        };
        K ? K(O, le, xe) : xe();
      }
    else
      s(O, p, x);
  }, ye = (m, p, x, N = !1, L = !1) => {
    const {
      type: O,
      props: q,
      ref: $,
      children: F,
      dynamicChildren: P,
      shapeFlag: ne,
      patchFlag: H,
      dirs: K,
      cacheIndex: Y
    } = m;
    if (H === -2 && (L = !1), $ != null && (Tn(), Xs($, null, x, m, !0), Sn()), Y != null && (p.renderCache[Y] = void 0), ne & 256) {
      p.ctx.deactivate(m);
      return;
    }
    const le = ne & 1 && K, xe = !Zs(m);
    let Q;
    if (xe && (Q = q && q.onVnodeBeforeUnmount) && rn(Q, p, m), ne & 6)
      Ie(m.component, x, N);
    else {
      if (ne & 128) {
        m.suspense.unmount(x, N);
        return;
      }
      le && Gn(m, null, p, "beforeUnmount"), ne & 64 ? m.type.remove(
        m,
        p,
        x,
        Ee,
        N
      ) : P && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !P.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (O !== Fe || H > 0 && H & 64) ? pt(
        P,
        p,
        x,
        !1,
        !0
      ) : (O === Fe && H & 384 || !L && ne & 16) && pt(F, p, x), N && Ue(m);
    }
    (xe && (Q = q && q.onVnodeUnmounted) || le) && Ut(() => {
      Q && rn(Q, p, m), le && Gn(m, null, p, "unmounted");
    }, x);
  }, Ue = (m) => {
    const { type: p, el: x, anchor: N, transition: L } = m;
    if (p === Fe) {
      rt(x, N);
      return;
    }
    if (p === Li) {
      S(m);
      return;
    }
    const O = () => {
      i(x), L && !L.persisted && L.afterLeave && L.afterLeave();
    };
    if (m.shapeFlag & 1 && L && !L.persisted) {
      const { leave: q, delayLeave: $ } = L, F = () => q(x, O);
      $ ? $(m.el, O, F) : F();
    } else
      O();
  }, rt = (m, p) => {
    let x;
    for (; m !== p; )
      x = _(m), i(m), m = x;
    i(p);
  }, Ie = (m, p, x) => {
    const {
      bum: N,
      scope: L,
      job: O,
      subTree: q,
      um: $,
      m: F,
      a: P,
      parent: ne,
      slots: { __: H }
    } = m;
    Na(F), Na(P), N && Ri(N), ne && de(H) && H.forEach((K) => {
      ne.renderCache[K] = void 0;
    }), L.stop(), O && (O.flags |= 8, ye(q, m, p, x)), $ && Ut($, p), Ut(() => {
      m.isUnmounted = !0;
    }, p), p && p.pendingBranch && !p.isUnmounted && m.asyncDep && !m.asyncResolved && m.suspenseId === p.pendingId && (p.deps--, p.deps === 0 && p.resolve());
  }, pt = (m, p, x, N = !1, L = !1, O = 0) => {
    for (let q = O; q < m.length; q++)
      ye(m[q], p, x, N, L);
  }, ut = (m) => {
    if (m.shapeFlag & 6)
      return ut(m.component.subTree);
    if (m.shapeFlag & 128)
      return m.suspense.next();
    const p = _(m.anchor || m.el), x = p && p[Pf];
    return x ? _(x) : p;
  };
  let gt = !1;
  const z = (m, p, x) => {
    m == null ? p._vnode && ye(p._vnode, null, null, !0) : j(
      p._vnode || null,
      m,
      p,
      null,
      null,
      null,
      x
    ), p._vnode = m, gt || (gt = !0, Ea(), Zl(), gt = !1);
  }, Ee = {
    p: j,
    um: ye,
    m: ke,
    r: Ue,
    mt: Je,
    mc: Ae,
    pc: oe,
    pbc: Ke,
    n: ut,
    o: e
  };
  return {
    render: z,
    hydrate: void 0,
    createApp: eh(z)
  };
}
function Pr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Yn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function uh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function mc(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (de(s) && de(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let a = i[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[r] = Pn(i[r]), a.el = o.el), !n && a.patchFlag !== -2 && mc(o, a)), a.type === ur && (a.el = o.el), a.type === Bn && !a.el && (a.el = o.el);
    }
}
function fh(e) {
  const t = e.slice(), n = [0];
  let s, i, r, o, a;
  const l = e.length;
  for (s = 0; s < l; s++) {
    const d = e[s];
    if (d !== 0) {
      if (i = n[n.length - 1], e[i] < d) {
        t[s] = i, n.push(s);
        continue;
      }
      for (r = 0, o = n.length - 1; r < o; )
        a = r + o >> 1, e[n[a]] < d ? r = a + 1 : o = a;
      d < e[n[r]] && (r > 0 && (t[s] = n[r - 1]), n[r] = s);
    }
  }
  for (r = n.length, o = n[r - 1]; r-- > 0; )
    n[r] = o, o = t[o];
  return n;
}
function _c(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : _c(t);
}
function Na(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const hh = Symbol.for("v-scx"), dh = () => Ii(hh);
function jt(e, t, n) {
  return yc(e, t, n);
}
function yc(e, t, n = Ze) {
  const { immediate: s, deep: i, flush: r, once: o } = n, a = St({}, n), l = t && s || !t && r !== "post";
  let d;
  if (ri) {
    if (r === "sync") {
      const M = dh();
      d = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!l) {
      const M = () => {
      };
      return M.stop = cn, M.resume = cn, M.pause = cn, M;
    }
  }
  const f = Ot;
  a.call = (M, D, j) => hn(M, f, D, j);
  let w = !1;
  r === "post" ? a.scheduler = (M) => {
    Ut(M, f && f.suspense);
  } : r !== "sync" && (w = !0, a.scheduler = (M, D) => {
    D ? M() : Io(M);
  }), a.augmentJob = (M) => {
    t && (M.flags |= 4), w && (M.flags |= 2, f && (M.id = f.uid, M.i = f));
  };
  const _ = Rf(e, t, a);
  return ri && (d ? d.push(_) : l && _()), _;
}
function ph(e, t, n) {
  const s = this.proxy, i = dt(e) ? e.includes(".") ? vc(s, e) : () => s[e] : e.bind(s, s);
  let r;
  me(t) ? r = t : (r = t.handler, n = t);
  const o = ci(this), a = yc(i, r.bind(s), n);
  return o(), a;
}
function vc(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const gh = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Fn(t)}Modifiers`] || e[`${zn(t)}Modifiers`];
function mh(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Ze;
  let i = n;
  const r = t.startsWith("update:"), o = r && gh(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => dt(f) ? f.trim() : f)), o.number && (i = n.map(Xr)));
  let a, l = s[a = Cr(t)] || // also try camelCase event handler (#2249)
  s[a = Cr(Fn(t))];
  !l && r && (l = s[a = Cr(zn(t))]), l && hn(
    l,
    e,
    6,
    i
  );
  const d = s[a + "Once"];
  if (d) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[a])
      return;
    e.emitted[a] = !0, hn(
      d,
      e,
      6,
      i
    );
  }
}
function bc(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, a = !1;
  if (!me(e)) {
    const l = (d) => {
      const f = bc(d, t, !0);
      f && (a = !0, St(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !r && !a ? (at(e) && s.set(e, null), null) : (de(r) ? r.forEach((l) => o[l] = null) : St(o, r), at(e) && s.set(e, o), o);
}
function cr(e, t) {
  return !e || !er(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), He(e, t[0].toLowerCase() + t.slice(1)) || He(e, zn(t)) || He(e, t));
}
function Pa(e) {
  const {
    type: t,
    vnode: n,
    proxy: s,
    withProxy: i,
    propsOptions: [r],
    slots: o,
    attrs: a,
    emit: l,
    render: d,
    renderCache: f,
    props: w,
    data: _,
    setupState: M,
    ctx: D,
    inheritAttrs: j
  } = e, Pe = Vi(e);
  let fe, ge;
  try {
    if (n.shapeFlag & 4) {
      const S = i || s, R = S;
      fe = ln(
        d.call(
          R,
          S,
          f,
          w,
          M,
          _,
          D
        )
      ), ge = a;
    } else {
      const S = t;
      fe = ln(
        S.length > 1 ? S(
          w,
          { attrs: a, slots: o, emit: l }
        ) : S(
          w,
          null
        )
      ), ge = t.props ? a : _h(a);
    }
  } catch (S) {
    Qs.length = 0, or(S, e, 1), fe = un(Bn);
  }
  let we = fe;
  if (ge && j !== !1) {
    const S = Object.keys(ge), { shapeFlag: R } = we;
    S.length && R & 7 && (r && S.some(bo) && (ge = yh(
      ge,
      r
    )), we = vs(we, ge, !1, !0));
  }
  return n.dirs && (we = vs(we, null, !1, !0), we.dirs = we.dirs ? we.dirs.concat(n.dirs) : n.dirs), n.transition && Lo(we, n.transition), fe = we, Vi(Pe), fe;
}
const _h = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || er(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, yh = (e, t) => {
  const n = {};
  for (const s in e)
    (!bo(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function vh(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: a, patchFlag: l } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return s ? Ma(s, o, d) : !!o;
    if (l & 8) {
      const f = t.dynamicProps;
      for (let w = 0; w < f.length; w++) {
        const _ = f[w];
        if (o[_] !== s[_] && !cr(d, _))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : s === o ? !1 : s ? o ? Ma(s, o, d) : !0 : !!o;
  return !1;
}
function Ma(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (t[r] !== e[r] && !cr(n, r))
      return !0;
  }
  return !1;
}
function bh({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const wc = (e) => e.__isSuspense;
function wh(e, t) {
  t && t.pendingBranch ? de(e) ? t.effects.push(...e) : t.effects.push(e) : Of(e);
}
const Fe = Symbol.for("v-fgt"), ur = Symbol.for("v-txt"), Bn = Symbol.for("v-cmt"), Li = Symbol.for("v-stc"), Qs = [];
let zt = null;
function k(e = !1) {
  Qs.push(zt = e ? null : []);
}
function kh() {
  Qs.pop(), zt = Qs[Qs.length - 1] || null;
}
let ii = 1;
function Da(e, t = !1) {
  ii += e, e < 0 && zt && t && (zt.hasOnce = !0);
}
function kc(e) {
  return e.dynamicChildren = ii > 0 ? zt || hs : null, kh(), ii > 0 && zt && zt.push(e), e;
}
function A(e, t, n, s, i, r) {
  return kc(
    v(
      e,
      t,
      n,
      s,
      i,
      r,
      !0
    )
  );
}
function xc(e, t, n, s, i) {
  return kc(
    un(
      e,
      t,
      n,
      s,
      i,
      !0
    )
  );
}
function Ac(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Os(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Tc = ({ key: e }) => e ?? null, Oi = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? dt(e) || Tt(e) || me(e) ? { i: Vt, r: e, k: t, f: !!n } : e : null);
function v(e, t = null, n = null, s = 0, i = null, r = e === Fe ? 0 : 1, o = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Tc(t),
    ref: t && Oi(t),
    scopeId: Ql,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: r,
    patchFlag: s,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Vt
  };
  return a ? (Po(l, n), r & 128 && e.normalize(l)) : n && (l.shapeFlag |= dt(n) ? 8 : 16), ii > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  zt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && zt.push(l), l;
}
const un = xh;
function xh(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Vf) && (e = Bn), Ac(e)) {
    const a = vs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Po(a, n), ii > 0 && !r && zt && (a.shapeFlag & 6 ? zt[zt.indexOf(e)] = a : zt.push(a)), a.patchFlag = -2, a;
  }
  if (Ph(e) && (e = e.__vccOpts), t) {
    t = Ah(t);
    let { class: a, style: l } = t;
    a && !dt(a) && (t.class = De(a)), at(l) && (Ro(l) && !de(l) && (l = St({}, l)), t.style = be(l));
  }
  const o = dt(e) ? 1 : wc(e) ? 128 : Mf(e) ? 64 : at(e) ? 4 : me(e) ? 2 : 0;
  return v(
    e,
    t,
    n,
    s,
    i,
    o,
    r,
    !0
  );
}
function Ah(e) {
  return e ? Ro(e) || uc(e) ? St({}, e) : e : null;
}
function vs(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: a, transition: l } = e, d = t ? Th(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Tc(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? de(r) ? r.concat(Oi(t)) : [r, Oi(t)] : Oi(t)
    ) : r,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: a,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== Fe ? o === -1 ? 16 : o | 16 : o,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && vs(e.ssContent),
    ssFallback: e.ssFallback && vs(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return l && s && Lo(
    f,
    l.clone(f)
  ), f;
}
function yn(e = " ", t = 0) {
  return un(ur, null, e, t);
}
function Mr(e, t) {
  const n = un(Li, null, e);
  return n.staticCount = t, n;
}
function ee(e = "", t = !1) {
  return t ? (k(), xc(Bn, null, e)) : un(Bn, null, e);
}
function ln(e) {
  return e == null || typeof e == "boolean" ? un(Bn) : de(e) ? un(
    Fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ac(e) ? Pn(e) : un(ur, null, String(e));
}
function Pn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : vs(e);
}
function Po(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (de(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Po(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !uc(t) ? t._ctx = Vt : i === 3 && Vt && (Vt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else me(t) ? (t = { default: t, _ctx: Vt }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [yn(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Th(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = De([t.class, s.class]));
      else if (i === "style")
        t.style = be([t.style, s.style]);
      else if (er(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(de(r) && r.includes(o)) && (t[i] = r ? [].concat(r, o) : o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function rn(e, t, n, s = null) {
  hn(e, t, 7, [
    n,
    s
  ]);
}
const Sh = ac();
let Eh = 0;
function Ch(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Sh, r = {
    uid: Eh++,
    vnode: e,
    type: s,
    parent: t,
    appContext: i,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new ef(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(i.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: hc(s, i),
    emitsOptions: bc(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ze,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: Ze,
    data: Ze,
    props: Ze,
    attrs: Ze,
    slots: Ze,
    refs: Ze,
    setupState: Ze,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = mh.bind(null, r), e.ce && e.ce(r), r;
}
let Ot = null;
const Rh = () => Ot || Vt;
let Gi, ro;
{
  const e = sr(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Gi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ot = n
  ), ro = t(
    "__VUE_SSR_SETTERS__",
    (n) => ri = n
  );
}
const ci = (e) => {
  const t = Ot;
  return Gi(e), e.scope.on(), () => {
    e.scope.off(), Gi(t);
  };
}, Fa = () => {
  Ot && Ot.scope.off(), Gi(null);
};
function Sc(e) {
  return e.vnode.shapeFlag & 4;
}
let ri = !1;
function Ih(e, t = !1, n = !1) {
  t && ro(t);
  const { props: s, children: i } = e.vnode, r = Sc(e);
  nh(e, s, r, t), oh(e, i, n || t);
  const o = r ? Lh(e, t) : void 0;
  return t && ro(!1), o;
}
function Lh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Kf);
  const { setup: s } = n;
  if (s) {
    Tn();
    const i = e.setupContext = s.length > 1 ? Nh(e) : null, r = ci(e), o = ai(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = Sl(o);
    if (Sn(), r(), (a || e.sp) && !Zs(e) && tc(e), a) {
      if (o.then(Fa, Fa), t)
        return o.then((l) => {
          $a(e, l);
        }).catch((l) => {
          or(l, e, 0);
        });
      e.asyncDep = o;
    } else
      $a(e, o);
  } else
    Ec(e);
}
function $a(e, t, n) {
  me(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : at(t) && (e.setupState = Gl(t)), Ec(e);
}
function Ec(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || cn);
  {
    const i = ci(e);
    Tn();
    try {
      Gf(e);
    } finally {
      Sn(), i();
    }
  }
}
const Oh = {
  get(e, t) {
    return At(e, "get", ""), e[t];
  }
};
function Nh(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Oh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function fr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gl(kf(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Js)
        return Js[n](e);
    },
    has(t, n) {
      return n in t || n in Js;
    }
  })) : e.proxy;
}
function Ph(e) {
  return me(e) && "__vccOpts" in e;
}
const ce = (e, t) => Ef(e, t, ri), Mh = "3.5.18";
/**
* @vue/runtime-dom v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let oo;
const Ba = typeof window < "u" && window.trustedTypes;
if (Ba)
  try {
    oo = /* @__PURE__ */ Ba.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Cc = oo ? (e) => oo.createHTML(e) : (e) => e, Dh = "http://www.w3.org/2000/svg", Fh = "http://www.w3.org/1998/Math/MathML", bn = typeof document < "u" ? document : null, Ua = bn && /* @__PURE__ */ bn.createElement("template"), $h = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? bn.createElementNS(Dh, e) : t === "mathml" ? bn.createElementNS(Fh, e) : n ? bn.createElement(e, { is: n }) : bn.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => bn.createTextNode(e),
  createComment: (e) => bn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => bn.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, s, i, r) {
    const o = n ? n.previousSibling : t.lastChild;
    if (i && (i === r || i.nextSibling))
      for (; t.insertBefore(i.cloneNode(!0), n), !(i === r || !(i = i.nextSibling)); )
        ;
    else {
      Ua.innerHTML = Cc(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Ua.content;
      if (s === "svg" || s === "mathml") {
        const l = a.firstChild;
        for (; l.firstChild; )
          a.appendChild(l.firstChild);
        a.removeChild(l);
      }
      t.insertBefore(a, n);
    }
    return [
      // first
      o ? o.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, Bh = Symbol("_vtc");
function Uh(e, t, n) {
  const s = e[Bh];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Yi = Symbol("_vod"), Rc = Symbol("_vsh"), zh = {
  beforeMount(e, { value: t }, { transition: n }) {
    e[Yi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ns(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), Ns(e, !0), s.enter(e)) : s.leave(e, () => {
      Ns(e, !1);
    }) : Ns(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ns(e, t);
  }
};
function Ns(e, t) {
  e.style.display = t ? e[Yi] : "none", e[Rc] = !t;
}
const qh = Symbol(""), Hh = /(^|;)\s*display\s*:/;
function Wh(e, t, n) {
  const s = e.style, i = dt(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (dt(t))
        for (const o of t.split(";")) {
          const a = o.slice(0, o.indexOf(":")).trim();
          n[a] == null && Ni(s, a, "");
        }
      else
        for (const o in t)
          n[o] == null && Ni(s, o, "");
    for (const o in n)
      o === "display" && (r = !0), Ni(s, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = s[qh];
      o && (n += ";" + o), s.cssText = n, r = Hh.test(n);
    }
  } else t && e.removeAttribute("style");
  Yi in e && (e[Yi] = r ? s.display : "", e[Rc] && (s.display = "none"));
}
const za = /\s*!important$/;
function Ni(e, t, n) {
  if (de(n))
    n.forEach((s) => Ni(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = jh(e, t);
    za.test(n) ? e.setProperty(
      zn(s),
      n.replace(za, ""),
      "important"
    ) : e[s] = n;
  }
}
const qa = ["Webkit", "Moz", "ms"], Dr = {};
function jh(e, t) {
  const n = Dr[t];
  if (n)
    return n;
  let s = Fn(t);
  if (s !== "filter" && s in e)
    return Dr[t] = s;
  s = Rl(s);
  for (let i = 0; i < qa.length; i++) {
    const r = qa[i] + s;
    if (r in e)
      return Dr[t] = r;
  }
  return t;
}
const Ha = "http://www.w3.org/1999/xlink";
function Wa(e, t, n, s, i, r = Qu(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ha, t.slice(6, t.length)) : e.setAttributeNS(Ha, t, n) : n == null || r && !Il(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Un(n) ? String(n) : n
  );
}
function ja(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Cc(n) : n);
    return;
  }
  const r = e.tagName;
  if (t === "value" && r !== "PROGRESS" && // custom elements may use _value internally
  !r.includes("-")) {
    const a = r === "OPTION" ? e.getAttribute("value") || "" : e.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (a !== l || !("_value" in e)) && (e.value = l), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let o = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean" ? n = Il(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function fs(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Vh(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Va = Symbol("_vei");
function Kh(e, t, n, s, i = null) {
  const r = e[Va] || (e[Va] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [a, l] = Gh(t);
    if (s) {
      const d = r[t] = Zh(
        s,
        i
      );
      fs(e, a, d, l);
    } else o && (Vh(e, a, o, l), r[t] = void 0);
  }
}
const Ka = /(?:Once|Passive|Capture)$/;
function Gh(e) {
  let t;
  if (Ka.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Ka); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : zn(e.slice(2)), t];
}
let Fr = 0;
const Yh = /* @__PURE__ */ Promise.resolve(), Xh = () => Fr || (Yh.then(() => Fr = 0), Fr = Date.now());
function Zh(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    hn(
      Jh(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = Xh(), n;
}
function Jh(e, t) {
  if (de(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (i) => !i._stopped && s && s(i)
    );
  } else
    return t;
}
const Ga = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Qh = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? Uh(e, s, o) : t === "style" ? Wh(e, n, s) : er(t) ? bo(t) || Kh(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : ed(e, t, s, o)) ? (ja(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Wa(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !dt(s)) ? ja(e, Fn(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Wa(e, t, s, o));
};
function ed(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ga(t) && me(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Ga(t) && dt(n) ? !1 : t in e;
}
const Ya = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return de(t) ? (n) => Ri(t, n) : t;
};
function td(e) {
  e.target.composing = !0;
}
function Xa(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const $r = Symbol("_assign"), Xn = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e[$r] = Ya(i);
    const r = s || i.props && i.props.type === "number";
    fs(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = Xr(a)), e[$r](a);
    }), n && fs(e, "change", () => {
      e.value = e.value.trim();
    }), t || (fs(e, "compositionstart", td), fs(e, "compositionend", Xa), fs(e, "change", Xa));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, o) {
    if (e[$r] = Ya(o), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? Xr(e.value) : e.value, l = t ?? "";
    a !== l && (document.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === l) || (e.value = l));
  }
}, nd = ["ctrl", "shift", "alt", "meta"], sd = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => nd.some((n) => e[`${n}Key`] && !t.includes(n))
}, Jn = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const a = sd[t[o]];
      if (a && a(i, t)) return;
    }
    return e(i, ...r);
  });
}, id = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Pi = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (i) => {
    if (!("key" in i))
      return;
    const r = zn(i.key);
    if (t.some(
      (o) => o === r || id[o] === r
    ))
      return e(i);
  });
}, rd = /* @__PURE__ */ St({ patchProp: Qh }, $h);
let Za;
function od() {
  return Za || (Za = lh(rd));
}
const ad = (...e) => {
  const t = od().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = cd(s);
    if (!i) return;
    const r = t._component;
    !me(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, ld(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
};
function ld(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function cd(e) {
  return dt(e) ? document.querySelector(e) : e;
}
const ys = (e) => {
  const t = e.replace("#", ""), n = parseInt(t.substr(0, 2), 16), s = parseInt(t.substr(2, 2), 16), i = parseInt(t.substr(4, 2), 16);
  return (n * 299 + s * 587 + i * 114) / 1e3 < 128;
}, ud = (e, t) => {
  const n = e.replace("#", ""), s = parseInt(n.substr(0, 2), 16), i = parseInt(n.substr(2, 2), 16), r = parseInt(n.substr(4, 2), 16), o = ys(e), a = o ? Math.min(255, s + t) : Math.max(0, s - t), l = o ? Math.min(255, i + t) : Math.max(0, i - t), d = o ? Math.min(255, r + t) : Math.max(0, r - t);
  return `#${a.toString(16).padStart(2, "0")}${l.toString(16).padStart(2, "0")}${d.toString(16).padStart(2, "0")}`;
}, Ps = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e), fd = (e) => {
  switch (e.type) {
    case "connection_error":
      return "Unable to connect. Please try again later.";
    case "auth_error":
      return "Authentication failed. Please refresh the page.";
    case "chat_error":
      return "Unable to send message. Please try again.";
    case "ai_config_missing":
      return "Chat service is currently unavailable.";
    default:
      return e.error || "Something went wrong. Please try again.";
  }
};
function Mo() {
  return {
    async: !1,
    breaks: !1,
    extensions: null,
    gfm: !0,
    hooks: null,
    pedantic: !1,
    renderer: null,
    silent: !1,
    tokenizer: null,
    walkTokens: null
  };
}
var ts = Mo();
function Ic(e) {
  ts = e;
}
var ei = { exec: () => null };
function We(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const s = {
    replace: (i, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(Nt.caret, "$1"), n = n.replace(i, o), s;
    },
    getRegex: () => new RegExp(n, t)
  };
  return s;
}
var Nt = {
  codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm,
  outputLinkReplace: /\\([\[\]])/g,
  indentCodeCompensation: /^(\s+)(?:```)/,
  beginningSpace: /^\s+/,
  endingHash: /#$/,
  startingSpaceChar: /^ /,
  endingSpaceChar: / $/,
  nonSpaceChar: /[^ ]/,
  newLineCharGlobal: /\n/g,
  tabCharGlobal: /\t/g,
  multipleSpaceGlobal: /\s+/g,
  blankLine: /^[ \t]*$/,
  doubleBlankLine: /\n[ \t]*\n[ \t]*$/,
  blockquoteStart: /^ {0,3}>/,
  blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g,
  blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm,
  listReplaceTabs: /^\t+/,
  listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g,
  listIsTask: /^\[[ xX]\] /,
  listReplaceTask: /^\[[ xX]\] +/,
  anyLine: /\n.*\n/,
  hrefBrackets: /^<(.*)>$/,
  tableDelimiter: /[:|]/,
  tableAlignChars: /^\||\| *$/g,
  tableRowBlankLine: /\n[ \t]*$/,
  tableAlignRight: /^ *-+: *$/,
  tableAlignCenter: /^ *:-+: *$/,
  tableAlignLeft: /^ *:-+ *$/,
  startATag: /^<a /i,
  endATag: /^<\/a>/i,
  startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i,
  endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i,
  startAngleBracket: /^</,
  endAngleBracket: />$/,
  pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/,
  unicodeAlphaNumeric: /[\p{L}\p{N}]/u,
  escapeTest: /[&<>"']/,
  escapeReplace: /[&<>"']/g,
  escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,
  escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,
  unescapeTest: /&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,
  caret: /(^|[^\[])\^/g,
  percentDecode: /%25/g,
  findPipe: /\|/g,
  splitPipe: / \|/,
  slashPipe: /\\\|/g,
  carriageReturn: /\r\n|\r/g,
  spaceLine: /^ +$/gm,
  notSpaceStart: /^\S*/,
  endingNewline: /\n$/,
  listItemRegex: (e) => new RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),
  nextBulletRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
  hrRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
  fencesBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}(?:\`\`\`|~~~)`),
  headingBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}#`),
  htmlBeginRegex: (e) => new RegExp(`^ {0,${Math.min(3, e - 1)}}<(?:[a-z].*>|!--)`, "i")
}, hd = /^(?:[ \t]*(?:\n|$))+/, dd = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, pd = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, ui = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, gd = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Do = /(?:[*+-]|\d{1,9}[.)])/, Lc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Oc = We(Lc).replace(/bull/g, Do).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), md = We(Lc).replace(/bull/g, Do).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Fo = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, _d = /^[^\n]+/, $o = /(?!\s*\])(?:\\.|[^\[\]\\])+/, yd = We(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", $o).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), vd = We(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Do).getRegex(), hr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Bo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, bd = We(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Bo).replace("tag", hr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Nc = We(Fo).replace("hr", ui).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex(), wd = We(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Nc).getRegex(), Uo = {
  blockquote: wd,
  code: dd,
  def: yd,
  fences: pd,
  heading: gd,
  hr: ui,
  html: bd,
  lheading: Oc,
  list: vd,
  newline: hd,
  paragraph: Nc,
  table: ei,
  text: _d
}, Ja = We(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", ui).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex(), kd = {
  ...Uo,
  lheading: md,
  table: Ja,
  paragraph: We(Fo).replace("hr", ui).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Ja).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex()
}, xd = {
  ...Uo,
  html: We(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Bo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: ei,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: We(Fo).replace("hr", ui).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Oc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Ad = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Td = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Pc = /^( {2,}|\\)\n(?!\s*$)/, Sd = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, dr = /[\p{P}\p{S}]/u, zo = /[\s\p{P}\p{S}]/u, Mc = /[^\s\p{P}\p{S}]/u, Ed = We(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, zo).getRegex(), Dc = /(?!~)[\p{P}\p{S}]/u, Cd = /(?!~)[\s\p{P}\p{S}]/u, Rd = /(?:[^\s\p{P}\p{S}]|~)/u, Id = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Fc = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Ld = We(Fc, "u").replace(/punct/g, dr).getRegex(), Od = We(Fc, "u").replace(/punct/g, Dc).getRegex(), $c = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Nd = We($c, "gu").replace(/notPunctSpace/g, Mc).replace(/punctSpace/g, zo).replace(/punct/g, dr).getRegex(), Pd = We($c, "gu").replace(/notPunctSpace/g, Rd).replace(/punctSpace/g, Cd).replace(/punct/g, Dc).getRegex(), Md = We(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Mc).replace(/punctSpace/g, zo).replace(/punct/g, dr).getRegex(), Dd = We(/\\(punct)/, "gu").replace(/punct/g, dr).getRegex(), Fd = We(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), $d = We(Bo).replace("(?:-->|$)", "-->").getRegex(), Bd = We(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", $d).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Xi = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Ud = We(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Xi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Bc = We(/^!?\[(label)\]\[(ref)\]/).replace("label", Xi).replace("ref", $o).getRegex(), Uc = We(/^!?\[(ref)\](?:\[\])?/).replace("ref", $o).getRegex(), zd = We("reflink|nolink(?!\\()", "g").replace("reflink", Bc).replace("nolink", Uc).getRegex(), qo = {
  _backpedal: ei,
  // only used for GFM url
  anyPunctuation: Dd,
  autolink: Fd,
  blockSkip: Id,
  br: Pc,
  code: Td,
  del: ei,
  emStrongLDelim: Ld,
  emStrongRDelimAst: Nd,
  emStrongRDelimUnd: Md,
  escape: Ad,
  link: Ud,
  nolink: Uc,
  punctuation: Ed,
  reflink: Bc,
  reflinkSearch: zd,
  tag: Bd,
  text: Sd,
  url: ei
}, qd = {
  ...qo,
  link: We(/^!?\[(label)\]\((.*?)\)/).replace("label", Xi).getRegex(),
  reflink: We(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Xi).getRegex()
}, ao = {
  ...qo,
  emStrongRDelimAst: Pd,
  emStrongLDelim: Od,
  url: We(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Hd = {
  ...ao,
  br: We(Pc).replace("{2,}", "*").getRegex(),
  text: We(ao.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Ai = {
  normal: Uo,
  gfm: kd,
  pedantic: xd
}, Ms = {
  normal: qo,
  gfm: ao,
  breaks: Hd,
  pedantic: qd
}, Wd = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Qa = (e) => Wd[e];
function on(e, t) {
  if (t) {
    if (Nt.escapeTest.test(e))
      return e.replace(Nt.escapeReplace, Qa);
  } else if (Nt.escapeTestNoEncode.test(e))
    return e.replace(Nt.escapeReplaceNoEncode, Qa);
  return e;
}
function el(e) {
  try {
    e = encodeURI(e).replace(Nt.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function tl(e, t) {
  var r;
  const n = e.replace(Nt.findPipe, (o, a, l) => {
    let d = !1, f = a;
    for (; --f >= 0 && l[f] === "\\"; ) d = !d;
    return d ? "|" : " |";
  }), s = n.split(Nt.splitPipe);
  let i = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !((r = s.at(-1)) != null && r.trim()) && s.pop(), t)
    if (s.length > t)
      s.splice(t);
    else
      for (; s.length < t; ) s.push("");
  for (; i < s.length; i++)
    s[i] = s[i].trim().replace(Nt.slashPipe, "|");
  return s;
}
function Ds(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let i = 0;
  for (; i < s && e.charAt(s - i - 1) === t; )
    i++;
  return e.slice(0, s - i);
}
function jd(e, t) {
  if (e.indexOf(t[1]) === -1)
    return -1;
  let n = 0;
  for (let s = 0; s < e.length; s++)
    if (e[s] === "\\")
      s++;
    else if (e[s] === t[0])
      n++;
    else if (e[s] === t[1] && (n--, n < 0))
      return s;
  return n > 0 ? -2 : -1;
}
function nl(e, t, n, s, i) {
  const r = t.href, o = t.title || null, a = e[1].replace(i.other.outputLinkReplace, "$1");
  s.state.inLink = !0;
  const l = {
    type: e[0].charAt(0) === "!" ? "image" : "link",
    raw: n,
    href: r,
    title: o,
    text: a,
    tokens: s.inlineTokens(a)
  };
  return s.state.inLink = !1, l;
}
function Vd(e, t, n) {
  const s = e.match(n.other.indentCodeCompensation);
  if (s === null)
    return t;
  const i = s[1];
  return t.split(`
`).map((r) => {
    const o = r.match(n.other.beginningSpace);
    if (o === null)
      return r;
    const [a] = o;
    return a.length >= i.length ? r.slice(i.length) : r;
  }).join(`
`);
}
var Zi = class {
  // set by the lexer
  constructor(e) {
    Xe(this, "options");
    Xe(this, "rules");
    // set by the lexer
    Xe(this, "lexer");
    this.options = e || ts;
  }
  space(e) {
    const t = this.rules.block.newline.exec(e);
    if (t && t[0].length > 0)
      return {
        type: "space",
        raw: t[0]
      };
  }
  code(e) {
    const t = this.rules.block.code.exec(e);
    if (t) {
      const n = t[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: t[0],
        codeBlockStyle: "indented",
        text: this.options.pedantic ? n : Ds(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = Vd(n, t[3] || "", this.rules);
      return {
        type: "code",
        raw: n,
        lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2],
        text: s
      };
    }
  }
  heading(e) {
    const t = this.rules.block.heading.exec(e);
    if (t) {
      let n = t[2].trim();
      if (this.rules.other.endingHash.test(n)) {
        const s = Ds(n, "#");
        (this.options.pedantic || !s || this.rules.other.endingSpaceChar.test(s)) && (n = s.trim());
      }
      return {
        type: "heading",
        raw: t[0],
        depth: t[1].length,
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  hr(e) {
    const t = this.rules.block.hr.exec(e);
    if (t)
      return {
        type: "hr",
        raw: Ds(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = Ds(t[0], `
`).split(`
`), s = "", i = "";
      const r = [];
      for (; n.length > 0; ) {
        let o = !1;
        const a = [];
        let l;
        for (l = 0; l < n.length; l++)
          if (this.rules.other.blockquoteStart.test(n[l]))
            a.push(n[l]), o = !0;
          else if (!o)
            a.push(n[l]);
          else
            break;
        n = n.slice(l);
        const d = a.join(`
`), f = d.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        s = s ? `${s}
${d}` : d, i = i ? `${i}
${f}` : f;
        const w = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(f, r, !0), this.lexer.state.top = w, n.length === 0)
          break;
        const _ = r.at(-1);
        if ((_ == null ? void 0 : _.type) === "code")
          break;
        if ((_ == null ? void 0 : _.type) === "blockquote") {
          const M = _, D = M.raw + `
` + n.join(`
`), j = this.blockquote(D);
          r[r.length - 1] = j, s = s.substring(0, s.length - M.raw.length) + j.raw, i = i.substring(0, i.length - M.text.length) + j.text;
          break;
        } else if ((_ == null ? void 0 : _.type) === "list") {
          const M = _, D = M.raw + `
` + n.join(`
`), j = this.list(D);
          r[r.length - 1] = j, s = s.substring(0, s.length - _.raw.length) + j.raw, i = i.substring(0, i.length - M.raw.length) + j.raw, n = D.substring(r.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: s,
        tokens: r,
        text: i
      };
    }
  }
  list(e) {
    let t = this.rules.block.list.exec(e);
    if (t) {
      let n = t[1].trim();
      const s = n.length > 1, i = {
        type: "list",
        raw: "",
        ordered: s,
        start: s ? +n.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      n = s ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = s ? n : "[*+-]");
      const r = this.rules.other.listItemRegex(n);
      let o = !1;
      for (; e; ) {
        let l = !1, d = "", f = "";
        if (!(t = r.exec(e)) || this.rules.block.hr.test(e))
          break;
        d = t[0], e = e.substring(d.length);
        let w = t[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (fe) => " ".repeat(3 * fe.length)), _ = e.split(`
`, 1)[0], M = !w.trim(), D = 0;
        if (this.options.pedantic ? (D = 2, f = w.trimStart()) : M ? D = t[1].length + 1 : (D = t[2].search(this.rules.other.nonSpaceChar), D = D > 4 ? 1 : D, f = w.slice(D), D += t[1].length), M && this.rules.other.blankLine.test(_) && (d += _ + `
`, e = e.substring(_.length + 1), l = !0), !l) {
          const fe = this.rules.other.nextBulletRegex(D), ge = this.rules.other.hrRegex(D), we = this.rules.other.fencesBeginRegex(D), S = this.rules.other.headingBeginRegex(D), R = this.rules.other.htmlBeginRegex(D);
          for (; e; ) {
            const W = e.split(`
`, 1)[0];
            let V;
            if (_ = W, this.options.pedantic ? (_ = _.replace(this.rules.other.listReplaceNesting, "  "), V = _) : V = _.replace(this.rules.other.tabCharGlobal, "    "), we.test(_) || S.test(_) || R.test(_) || fe.test(_) || ge.test(_))
              break;
            if (V.search(this.rules.other.nonSpaceChar) >= D || !_.trim())
              f += `
` + V.slice(D);
            else {
              if (M || w.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || we.test(w) || S.test(w) || ge.test(w))
                break;
              f += `
` + _;
            }
            !M && !_.trim() && (M = !0), d += W + `
`, e = e.substring(W.length + 1), w = V.slice(D);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(d) && (o = !0));
        let j = null, Pe;
        this.options.gfm && (j = this.rules.other.listIsTask.exec(f), j && (Pe = j[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: d,
          task: !!j,
          checked: Pe,
          loose: !1,
          text: f,
          tokens: []
        }), i.raw += d;
      }
      const a = i.items.at(-1);
      if (a)
        a.raw = a.raw.trimEnd(), a.text = a.text.trimEnd();
      else
        return;
      i.raw = i.raw.trimEnd();
      for (let l = 0; l < i.items.length; l++)
        if (this.lexer.state.top = !1, i.items[l].tokens = this.lexer.blockTokens(i.items[l].text, []), !i.loose) {
          const d = i.items[l].tokens.filter((w) => w.type === "space"), f = d.length > 0 && d.some((w) => this.rules.other.anyLine.test(w.raw));
          i.loose = f;
        }
      if (i.loose)
        for (let l = 0; l < i.items.length; l++)
          i.items[l].loose = !0;
      return i;
    }
  }
  html(e) {
    const t = this.rules.block.html.exec(e);
    if (t)
      return {
        type: "html",
        block: !0,
        raw: t[0],
        pre: t[1] === "pre" || t[1] === "script" || t[1] === "style",
        text: t[0]
      };
  }
  def(e) {
    const t = this.rules.block.def.exec(e);
    if (t) {
      const n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), s = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
      return {
        type: "def",
        tag: n,
        raw: t[0],
        href: s,
        title: i
      };
    }
  }
  table(e) {
    var o;
    const t = this.rules.block.table.exec(e);
    if (!t || !this.rules.other.tableDelimiter.test(t[2]))
      return;
    const n = tl(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = (o = t[3]) != null && o.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], r = {
      type: "table",
      raw: t[0],
      header: [],
      align: [],
      rows: []
    };
    if (n.length === s.length) {
      for (const a of s)
        this.rules.other.tableAlignRight.test(a) ? r.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? r.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? r.align.push("left") : r.align.push(null);
      for (let a = 0; a < n.length; a++)
        r.header.push({
          text: n[a],
          tokens: this.lexer.inline(n[a]),
          header: !0,
          align: r.align[a]
        });
      for (const a of i)
        r.rows.push(tl(a, r.header.length).map((l, d) => ({
          text: l,
          tokens: this.lexer.inline(l),
          header: !1,
          align: r.align[d]
        })));
      return r;
    }
  }
  lheading(e) {
    const t = this.rules.block.lheading.exec(e);
    if (t)
      return {
        type: "heading",
        raw: t[0],
        depth: t[2].charAt(0) === "=" ? 1 : 2,
        text: t[1],
        tokens: this.lexer.inline(t[1])
      };
  }
  paragraph(e) {
    const t = this.rules.block.paragraph.exec(e);
    if (t) {
      const n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
      return {
        type: "paragraph",
        raw: t[0],
        text: n,
        tokens: this.lexer.inline(n)
      };
    }
  }
  text(e) {
    const t = this.rules.block.text.exec(e);
    if (t)
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        tokens: this.lexer.inline(t[0])
      };
  }
  escape(e) {
    const t = this.rules.inline.escape.exec(e);
    if (t)
      return {
        type: "escape",
        raw: t[0],
        text: t[1]
      };
  }
  tag(e) {
    const t = this.rules.inline.tag.exec(e);
    if (t)
      return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: t[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: t[0]
      };
  }
  link(e) {
    const t = this.rules.inline.link.exec(e);
    if (t) {
      const n = t[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
        if (!this.rules.other.endAngleBracket.test(n))
          return;
        const r = Ds(n.slice(0, -1), "\\");
        if ((n.length - r.length) % 2 === 0)
          return;
      } else {
        const r = jd(t[2], "()");
        if (r === -2)
          return;
        if (r > -1) {
          const a = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + r;
          t[2] = t[2].substring(0, r), t[0] = t[0].substring(0, a).trim(), t[3] = "";
        }
      }
      let s = t[2], i = "";
      if (this.options.pedantic) {
        const r = this.rules.other.pedanticHrefTitle.exec(s);
        r && (s = r[1], i = r[3]);
      } else
        i = t[3] ? t[3].slice(1, -1) : "";
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), nl(t, {
        href: s && s.replace(this.rules.inline.anyPunctuation, "$1"),
        title: i && i.replace(this.rules.inline.anyPunctuation, "$1")
      }, t[0], this.lexer, this.rules);
    }
  }
  reflink(e, t) {
    let n;
    if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
      const s = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = t[s.toLowerCase()];
      if (!i) {
        const r = n[0].charAt(0);
        return {
          type: "text",
          raw: r,
          text: r
        };
      }
      return nl(n, i, n[0], this.lexer, this.rules);
    }
  }
  emStrong(e, t, n = "") {
    let s = this.rules.inline.emStrongLDelim.exec(e);
    if (!s || s[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(s[1] || s[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
      const r = [...s[0]].length - 1;
      let o, a, l = r, d = 0;
      const f = s[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (f.lastIndex = 0, t = t.slice(-1 * e.length + r); (s = f.exec(t)) != null; ) {
        if (o = s[1] || s[2] || s[3] || s[4] || s[5] || s[6], !o) continue;
        if (a = [...o].length, s[3] || s[4]) {
          l += a;
          continue;
        } else if ((s[5] || s[6]) && r % 3 && !((r + a) % 3)) {
          d += a;
          continue;
        }
        if (l -= a, l > 0) continue;
        a = Math.min(a, a + l + d);
        const w = [...s[0]][0].length, _ = e.slice(0, r + s.index + w + a);
        if (Math.min(r, a) % 2) {
          const D = _.slice(1, -1);
          return {
            type: "em",
            raw: _,
            text: D,
            tokens: this.lexer.inlineTokens(D)
          };
        }
        const M = _.slice(2, -2);
        return {
          type: "strong",
          raw: _,
          text: M,
          tokens: this.lexer.inlineTokens(M)
        };
      }
    }
  }
  codespan(e) {
    const t = this.rules.inline.code.exec(e);
    if (t) {
      let n = t[2].replace(this.rules.other.newLineCharGlobal, " ");
      const s = this.rules.other.nonSpaceChar.test(n), i = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
      return s && i && (n = n.substring(1, n.length - 1)), {
        type: "codespan",
        raw: t[0],
        text: n
      };
    }
  }
  br(e) {
    const t = this.rules.inline.br.exec(e);
    if (t)
      return {
        type: "br",
        raw: t[0]
      };
  }
  del(e) {
    const t = this.rules.inline.del.exec(e);
    if (t)
      return {
        type: "del",
        raw: t[0],
        text: t[2],
        tokens: this.lexer.inlineTokens(t[2])
      };
  }
  autolink(e) {
    const t = this.rules.inline.autolink.exec(e);
    if (t) {
      let n, s;
      return t[2] === "@" ? (n = t[1], s = "mailto:" + n) : (n = t[1], s = n), {
        type: "link",
        raw: t[0],
        text: n,
        href: s,
        tokens: [
          {
            type: "text",
            raw: n,
            text: n
          }
        ]
      };
    }
  }
  url(e) {
    var n;
    let t;
    if (t = this.rules.inline.url.exec(e)) {
      let s, i;
      if (t[2] === "@")
        s = t[0], i = "mailto:" + s;
      else {
        let r;
        do
          r = t[0], t[0] = ((n = this.rules.inline._backpedal.exec(t[0])) == null ? void 0 : n[0]) ?? "";
        while (r !== t[0]);
        s = t[0], t[1] === "www." ? i = "http://" + t[0] : i = t[0];
      }
      return {
        type: "link",
        raw: t[0],
        text: s,
        href: i,
        tokens: [
          {
            type: "text",
            raw: s,
            text: s
          }
        ]
      };
    }
  }
  inlineText(e) {
    const t = this.rules.inline.text.exec(e);
    if (t) {
      const n = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: t[0],
        text: t[0],
        escaped: n
      };
    }
  }
}, xn = class lo {
  constructor(t) {
    Xe(this, "tokens");
    Xe(this, "options");
    Xe(this, "state");
    Xe(this, "tokenizer");
    Xe(this, "inlineQueue");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || ts, this.options.tokenizer = this.options.tokenizer || new Zi(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Nt,
      block: Ai.normal,
      inline: Ms.normal
    };
    this.options.pedantic ? (n.block = Ai.pedantic, n.inline = Ms.pedantic) : this.options.gfm && (n.block = Ai.gfm, this.options.breaks ? n.inline = Ms.breaks : n.inline = Ms.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Ai,
      inline: Ms
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new lo(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new lo(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(Nt.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const s = this.inlineQueue[n];
      this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], s = !1) {
    var i, r, o;
    for (this.options.pedantic && (t = t.replace(Nt.tabCharGlobal, "    ").replace(Nt.spaceLine, "")); t; ) {
      let a;
      if ((r = (i = this.options.extensions) == null ? void 0 : i.block) != null && r.some((d) => (a = d.call({ lexer: this }, t, n)) ? (t = t.substring(a.raw.length), n.push(a), !0) : !1))
        continue;
      if (a = this.tokenizer.space(t)) {
        t = t.substring(a.raw.length);
        const d = n.at(-1);
        a.raw.length === 1 && d !== void 0 ? d.raw += `
` : n.push(a);
        continue;
      }
      if (a = this.tokenizer.code(t)) {
        t = t.substring(a.raw.length);
        const d = n.at(-1);
        (d == null ? void 0 : d.type) === "paragraph" || (d == null ? void 0 : d.type) === "text" ? (d.raw += `
` + a.raw, d.text += `
` + a.text, this.inlineQueue.at(-1).src = d.text) : n.push(a);
        continue;
      }
      if (a = this.tokenizer.fences(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      if (a = this.tokenizer.heading(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      if (a = this.tokenizer.hr(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      if (a = this.tokenizer.blockquote(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      if (a = this.tokenizer.list(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      if (a = this.tokenizer.html(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      if (a = this.tokenizer.def(t)) {
        t = t.substring(a.raw.length);
        const d = n.at(-1);
        (d == null ? void 0 : d.type) === "paragraph" || (d == null ? void 0 : d.type) === "text" ? (d.raw += `
` + a.raw, d.text += `
` + a.raw, this.inlineQueue.at(-1).src = d.text) : this.tokens.links[a.tag] || (this.tokens.links[a.tag] = {
          href: a.href,
          title: a.title
        });
        continue;
      }
      if (a = this.tokenizer.table(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      if (a = this.tokenizer.lheading(t)) {
        t = t.substring(a.raw.length), n.push(a);
        continue;
      }
      let l = t;
      if ((o = this.options.extensions) != null && o.startBlock) {
        let d = 1 / 0;
        const f = t.slice(1);
        let w;
        this.options.extensions.startBlock.forEach((_) => {
          w = _.call({ lexer: this }, f), typeof w == "number" && w >= 0 && (d = Math.min(d, w));
        }), d < 1 / 0 && d >= 0 && (l = t.substring(0, d + 1));
      }
      if (this.state.top && (a = this.tokenizer.paragraph(l))) {
        const d = n.at(-1);
        s && (d == null ? void 0 : d.type) === "paragraph" ? (d.raw += `
` + a.raw, d.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = d.text) : n.push(a), s = l.length !== t.length, t = t.substring(a.raw.length);
        continue;
      }
      if (a = this.tokenizer.text(t)) {
        t = t.substring(a.raw.length);
        const d = n.at(-1);
        (d == null ? void 0 : d.type) === "text" ? (d.raw += `
` + a.raw, d.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = d.text) : n.push(a);
        continue;
      }
      if (t) {
        const d = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(d);
          break;
        } else
          throw new Error(d);
      }
    }
    return this.state.top = !0, n;
  }
  inline(t, n = []) {
    return this.inlineQueue.push({ src: t, tokens: n }), n;
  }
  /**
   * Lexing/Compiling
   */
  inlineTokens(t, n = []) {
    var a, l, d;
    let s = t, i = null;
    if (this.tokens.links) {
      const f = Object.keys(this.tokens.links);
      if (f.length > 0)
        for (; (i = this.tokenizer.rules.inline.reflinkSearch.exec(s)) != null; )
          f.includes(i[0].slice(i[0].lastIndexOf("[") + 1, -1)) && (s = s.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (i = this.tokenizer.rules.inline.anyPunctuation.exec(s)) != null; )
      s = s.slice(0, i.index) + "++" + s.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (i = this.tokenizer.rules.inline.blockSkip.exec(s)) != null; )
      s = s.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + s.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    let r = !1, o = "";
    for (; t; ) {
      r || (o = ""), r = !1;
      let f;
      if ((l = (a = this.options.extensions) == null ? void 0 : a.inline) != null && l.some((_) => (f = _.call({ lexer: this }, t, n)) ? (t = t.substring(f.raw.length), n.push(f), !0) : !1))
        continue;
      if (f = this.tokenizer.escape(t)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (f = this.tokenizer.tag(t)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (f = this.tokenizer.link(t)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (f = this.tokenizer.reflink(t, this.tokens.links)) {
        t = t.substring(f.raw.length);
        const _ = n.at(-1);
        f.type === "text" && (_ == null ? void 0 : _.type) === "text" ? (_.raw += f.raw, _.text += f.text) : n.push(f);
        continue;
      }
      if (f = this.tokenizer.emStrong(t, s, o)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (f = this.tokenizer.codespan(t)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (f = this.tokenizer.br(t)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (f = this.tokenizer.del(t)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (f = this.tokenizer.autolink(t)) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      if (!this.state.inLink && (f = this.tokenizer.url(t))) {
        t = t.substring(f.raw.length), n.push(f);
        continue;
      }
      let w = t;
      if ((d = this.options.extensions) != null && d.startInline) {
        let _ = 1 / 0;
        const M = t.slice(1);
        let D;
        this.options.extensions.startInline.forEach((j) => {
          D = j.call({ lexer: this }, M), typeof D == "number" && D >= 0 && (_ = Math.min(_, D));
        }), _ < 1 / 0 && _ >= 0 && (w = t.substring(0, _ + 1));
      }
      if (f = this.tokenizer.inlineText(w)) {
        t = t.substring(f.raw.length), f.raw.slice(-1) !== "_" && (o = f.raw.slice(-1)), r = !0;
        const _ = n.at(-1);
        (_ == null ? void 0 : _.type) === "text" ? (_.raw += f.raw, _.text += f.text) : n.push(f);
        continue;
      }
      if (t) {
        const _ = "Infinite loop on byte: " + t.charCodeAt(0);
        if (this.options.silent) {
          console.error(_);
          break;
        } else
          throw new Error(_);
      }
    }
    return n;
  }
}, Ji = class {
  // set by the parser
  constructor(e) {
    Xe(this, "options");
    Xe(this, "parser");
    this.options = e || ts;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    var r;
    const s = (r = (t || "").match(Nt.notSpaceStart)) == null ? void 0 : r[0], i = e.replace(Nt.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + on(s) + '">' + (n ? i : on(i, !0)) + `</code></pre>
` : "<pre><code>" + (n ? i : on(i, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: e }) {
    return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
  }
  html({ text: e }) {
    return e;
  }
  heading({ tokens: e, depth: t }) {
    return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
  }
  hr(e) {
    return `<hr>
`;
  }
  list(e) {
    const t = e.ordered, n = e.start;
    let s = "";
    for (let o = 0; o < e.items.length; o++) {
      const a = e.items[o];
      s += this.listitem(a);
    }
    const i = t ? "ol" : "ul", r = t && n !== 1 ? ' start="' + n + '"' : "";
    return "<" + i + r + `>
` + s + "</" + i + `>
`;
  }
  listitem(e) {
    var n;
    let t = "";
    if (e.task) {
      const s = this.checkbox({ checked: !!e.checked });
      e.loose ? ((n = e.tokens[0]) == null ? void 0 : n.type) === "paragraph" ? (e.tokens[0].text = s + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = s + " " + on(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
        type: "text",
        raw: s + " ",
        text: s + " ",
        escaped: !0
      }) : t += s + " ";
    }
    return t += this.parser.parse(e.tokens, !!e.loose), `<li>${t}</li>
`;
  }
  checkbox({ checked: e }) {
    return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph({ tokens: e }) {
    return `<p>${this.parser.parseInline(e)}</p>
`;
  }
  table(e) {
    let t = "", n = "";
    for (let i = 0; i < e.header.length; i++)
      n += this.tablecell(e.header[i]);
    t += this.tablerow({ text: n });
    let s = "";
    for (let i = 0; i < e.rows.length; i++) {
      const r = e.rows[i];
      n = "";
      for (let o = 0; o < r.length; o++)
        n += this.tablecell(r[o]);
      s += this.tablerow({ text: n });
    }
    return s && (s = `<tbody>${s}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + s + `</table>
`;
  }
  tablerow({ text: e }) {
    return `<tr>
${e}</tr>
`;
  }
  tablecell(e) {
    const t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
    return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
  }
  /**
   * span level renderer
   */
  strong({ tokens: e }) {
    return `<strong>${this.parser.parseInline(e)}</strong>`;
  }
  em({ tokens: e }) {
    return `<em>${this.parser.parseInline(e)}</em>`;
  }
  codespan({ text: e }) {
    return `<code>${on(e, !0)}</code>`;
  }
  br(e) {
    return "<br>";
  }
  del({ tokens: e }) {
    return `<del>${this.parser.parseInline(e)}</del>`;
  }
  link({ href: e, title: t, tokens: n }) {
    const s = this.parser.parseInline(n), i = el(e);
    if (i === null)
      return s;
    e = i;
    let r = '<a href="' + e + '"';
    return t && (r += ' title="' + on(t) + '"'), r += ">" + s + "</a>", r;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const i = el(e);
    if (i === null)
      return on(n);
    e = i;
    let r = `<img src="${e}" alt="${n}"`;
    return t && (r += ` title="${on(t)}"`), r += ">", r;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : on(e.text);
  }
}, Ho = class {
  // no need for block level renderers
  strong({ text: e }) {
    return e;
  }
  em({ text: e }) {
    return e;
  }
  codespan({ text: e }) {
    return e;
  }
  del({ text: e }) {
    return e;
  }
  html({ text: e }) {
    return e;
  }
  text({ text: e }) {
    return e;
  }
  link({ text: e }) {
    return "" + e;
  }
  image({ text: e }) {
    return "" + e;
  }
  br() {
    return "";
  }
}, An = class co {
  constructor(t) {
    Xe(this, "options");
    Xe(this, "renderer");
    Xe(this, "textRenderer");
    this.options = t || ts, this.options.renderer = this.options.renderer || new Ji(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Ho();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new co(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new co(n).parseInline(t);
  }
  /**
   * Parse Loop
   */
  parse(t, n = !0) {
    var i, r;
    let s = "";
    for (let o = 0; o < t.length; o++) {
      const a = t[o];
      if ((r = (i = this.options.extensions) == null ? void 0 : i.renderers) != null && r[a.type]) {
        const d = a, f = this.options.extensions.renderers[d.type].call({ parser: this }, d);
        if (f !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(d.type)) {
          s += f || "";
          continue;
        }
      }
      const l = a;
      switch (l.type) {
        case "space": {
          s += this.renderer.space(l);
          continue;
        }
        case "hr": {
          s += this.renderer.hr(l);
          continue;
        }
        case "heading": {
          s += this.renderer.heading(l);
          continue;
        }
        case "code": {
          s += this.renderer.code(l);
          continue;
        }
        case "table": {
          s += this.renderer.table(l);
          continue;
        }
        case "blockquote": {
          s += this.renderer.blockquote(l);
          continue;
        }
        case "list": {
          s += this.renderer.list(l);
          continue;
        }
        case "html": {
          s += this.renderer.html(l);
          continue;
        }
        case "paragraph": {
          s += this.renderer.paragraph(l);
          continue;
        }
        case "text": {
          let d = l, f = this.renderer.text(d);
          for (; o + 1 < t.length && t[o + 1].type === "text"; )
            d = t[++o], f += `
` + this.renderer.text(d);
          n ? s += this.renderer.paragraph({
            type: "paragraph",
            raw: f,
            text: f,
            tokens: [{ type: "text", raw: f, text: f, escaped: !0 }]
          }) : s += f;
          continue;
        }
        default: {
          const d = 'Token with "' + l.type + '" type was not found.';
          if (this.options.silent)
            return console.error(d), "";
          throw new Error(d);
        }
      }
    }
    return s;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(t, n = this.renderer) {
    var i, r;
    let s = "";
    for (let o = 0; o < t.length; o++) {
      const a = t[o];
      if ((r = (i = this.options.extensions) == null ? void 0 : i.renderers) != null && r[a.type]) {
        const d = this.options.extensions.renderers[a.type].call({ parser: this }, a);
        if (d !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(a.type)) {
          s += d || "";
          continue;
        }
      }
      const l = a;
      switch (l.type) {
        case "escape": {
          s += n.text(l);
          break;
        }
        case "html": {
          s += n.html(l);
          break;
        }
        case "link": {
          s += n.link(l);
          break;
        }
        case "image": {
          s += n.image(l);
          break;
        }
        case "strong": {
          s += n.strong(l);
          break;
        }
        case "em": {
          s += n.em(l);
          break;
        }
        case "codespan": {
          s += n.codespan(l);
          break;
        }
        case "br": {
          s += n.br(l);
          break;
        }
        case "del": {
          s += n.del(l);
          break;
        }
        case "text": {
          s += n.text(l);
          break;
        }
        default: {
          const d = 'Token with "' + l.type + '" type was not found.';
          if (this.options.silent)
            return console.error(d), "";
          throw new Error(d);
        }
      }
    }
    return s;
  }
}, Gr, Mi = (Gr = class {
  constructor(e) {
    Xe(this, "options");
    Xe(this, "block");
    this.options = e || ts;
  }
  /**
   * Process markdown before marked
   */
  preprocess(e) {
    return e;
  }
  /**
   * Process HTML after marked is finished
   */
  postprocess(e) {
    return e;
  }
  /**
   * Process all tokens before walk tokens
   */
  processAllTokens(e) {
    return e;
  }
  /**
   * Provide function to tokenize markdown
   */
  provideLexer() {
    return this.block ? xn.lex : xn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? An.parse : An.parseInline;
  }
}, Xe(Gr, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), Gr), Kd = class {
  constructor(...e) {
    Xe(this, "defaults", Mo());
    Xe(this, "options", this.setOptions);
    Xe(this, "parse", this.parseMarkdown(!0));
    Xe(this, "parseInline", this.parseMarkdown(!1));
    Xe(this, "Parser", An);
    Xe(this, "Renderer", Ji);
    Xe(this, "TextRenderer", Ho);
    Xe(this, "Lexer", xn);
    Xe(this, "Tokenizer", Zi);
    Xe(this, "Hooks", Mi);
    this.use(...e);
  }
  /**
   * Run callback for every token
   */
  walkTokens(e, t) {
    var s, i;
    let n = [];
    for (const r of e)
      switch (n = n.concat(t.call(this, r)), r.type) {
        case "table": {
          const o = r;
          for (const a of o.header)
            n = n.concat(this.walkTokens(a.tokens, t));
          for (const a of o.rows)
            for (const l of a)
              n = n.concat(this.walkTokens(l.tokens, t));
          break;
        }
        case "list": {
          const o = r;
          n = n.concat(this.walkTokens(o.items, t));
          break;
        }
        default: {
          const o = r;
          (i = (s = this.defaults.extensions) == null ? void 0 : s.childTokens) != null && i[o.type] ? this.defaults.extensions.childTokens[o.type].forEach((a) => {
            const l = o[a].flat(1 / 0);
            n = n.concat(this.walkTokens(l, t));
          }) : o.tokens && (n = n.concat(this.walkTokens(o.tokens, t)));
        }
      }
    return n;
  }
  use(...e) {
    const t = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return e.forEach((n) => {
      const s = { ...n };
      if (s.async = this.defaults.async || s.async || !1, n.extensions && (n.extensions.forEach((i) => {
        if (!i.name)
          throw new Error("extension name required");
        if ("renderer" in i) {
          const r = t.renderers[i.name];
          r ? t.renderers[i.name] = function(...o) {
            let a = i.renderer.apply(this, o);
            return a === !1 && (a = r.apply(this, o)), a;
          } : t.renderers[i.name] = i.renderer;
        }
        if ("tokenizer" in i) {
          if (!i.level || i.level !== "block" && i.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const r = t[i.level];
          r ? r.unshift(i.tokenizer) : t[i.level] = [i.tokenizer], i.start && (i.level === "block" ? t.startBlock ? t.startBlock.push(i.start) : t.startBlock = [i.start] : i.level === "inline" && (t.startInline ? t.startInline.push(i.start) : t.startInline = [i.start]));
        }
        "childTokens" in i && i.childTokens && (t.childTokens[i.name] = i.childTokens);
      }), s.extensions = t), n.renderer) {
        const i = this.defaults.renderer || new Ji(this.defaults);
        for (const r in n.renderer) {
          if (!(r in i))
            throw new Error(`renderer '${r}' does not exist`);
          if (["options", "parser"].includes(r))
            continue;
          const o = r, a = n.renderer[o], l = i[o];
          i[o] = (...d) => {
            let f = a.apply(i, d);
            return f === !1 && (f = l.apply(i, d)), f || "";
          };
        }
        s.renderer = i;
      }
      if (n.tokenizer) {
        const i = this.defaults.tokenizer || new Zi(this.defaults);
        for (const r in n.tokenizer) {
          if (!(r in i))
            throw new Error(`tokenizer '${r}' does not exist`);
          if (["options", "rules", "lexer"].includes(r))
            continue;
          const o = r, a = n.tokenizer[o], l = i[o];
          i[o] = (...d) => {
            let f = a.apply(i, d);
            return f === !1 && (f = l.apply(i, d)), f;
          };
        }
        s.tokenizer = i;
      }
      if (n.hooks) {
        const i = this.defaults.hooks || new Mi();
        for (const r in n.hooks) {
          if (!(r in i))
            throw new Error(`hook '${r}' does not exist`);
          if (["options", "block"].includes(r))
            continue;
          const o = r, a = n.hooks[o], l = i[o];
          Mi.passThroughHooks.has(r) ? i[o] = (d) => {
            if (this.defaults.async)
              return Promise.resolve(a.call(i, d)).then((w) => l.call(i, w));
            const f = a.call(i, d);
            return l.call(i, f);
          } : i[o] = (...d) => {
            let f = a.apply(i, d);
            return f === !1 && (f = l.apply(i, d)), f;
          };
        }
        s.hooks = i;
      }
      if (n.walkTokens) {
        const i = this.defaults.walkTokens, r = n.walkTokens;
        s.walkTokens = function(o) {
          let a = [];
          return a.push(r.call(this, o)), i && (a = a.concat(i.call(this, o))), a;
        };
      }
      this.defaults = { ...this.defaults, ...s };
    }), this;
  }
  setOptions(e) {
    return this.defaults = { ...this.defaults, ...e }, this;
  }
  lexer(e, t) {
    return xn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return An.parse(e, t ?? this.defaults);
  }
  parseMarkdown(e) {
    return (n, s) => {
      const i = { ...s }, r = { ...this.defaults, ...i }, o = this.onError(!!r.silent, !!r.async);
      if (this.defaults.async === !0 && i.async === !1)
        return o(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof n > "u" || n === null)
        return o(new Error("marked(): input parameter is undefined or null"));
      if (typeof n != "string")
        return o(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
      r.hooks && (r.hooks.options = r, r.hooks.block = e);
      const a = r.hooks ? r.hooks.provideLexer() : e ? xn.lex : xn.lexInline, l = r.hooks ? r.hooks.provideParser() : e ? An.parse : An.parseInline;
      if (r.async)
        return Promise.resolve(r.hooks ? r.hooks.preprocess(n) : n).then((d) => a(d, r)).then((d) => r.hooks ? r.hooks.processAllTokens(d) : d).then((d) => r.walkTokens ? Promise.all(this.walkTokens(d, r.walkTokens)).then(() => d) : d).then((d) => l(d, r)).then((d) => r.hooks ? r.hooks.postprocess(d) : d).catch(o);
      try {
        r.hooks && (n = r.hooks.preprocess(n));
        let d = a(n, r);
        r.hooks && (d = r.hooks.processAllTokens(d)), r.walkTokens && this.walkTokens(d, r.walkTokens);
        let f = l(d, r);
        return r.hooks && (f = r.hooks.postprocess(f)), f;
      } catch (d) {
        return o(d);
      }
    };
  }
  onError(e, t) {
    return (n) => {
      if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
        const s = "<p>An error occurred:</p><pre>" + on(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(s) : s;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, es = new Kd();
function $e(e, t) {
  return es.parse(e, t);
}
$e.options = $e.setOptions = function(e) {
  return es.setOptions(e), $e.defaults = es.defaults, Ic($e.defaults), $e;
};
$e.getDefaults = Mo;
$e.defaults = ts;
$e.use = function(...e) {
  return es.use(...e), $e.defaults = es.defaults, Ic($e.defaults), $e;
};
$e.walkTokens = function(e, t) {
  return es.walkTokens(e, t);
};
$e.parseInline = es.parseInline;
$e.Parser = An;
$e.parser = An.parse;
$e.Renderer = Ji;
$e.TextRenderer = Ho;
$e.Lexer = xn;
$e.lexer = xn.lex;
$e.Tokenizer = Zi;
$e.Hooks = Mi;
$e.parse = $e;
$e.options;
$e.setOptions;
$e.use;
$e.walkTokens;
$e.parseInline;
An.parse;
xn.lex;
/*! @license DOMPurify 3.2.6 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.2.6/LICENSE */
const {
  entries: zc,
  setPrototypeOf: sl,
  isFrozen: Gd,
  getPrototypeOf: Yd,
  getOwnPropertyDescriptor: Xd
} = Object;
let {
  freeze: Pt,
  seal: Gt,
  create: qc
} = Object, {
  apply: uo,
  construct: fo
} = typeof Reflect < "u" && Reflect;
Pt || (Pt = function(t) {
  return t;
});
Gt || (Gt = function(t) {
  return t;
});
uo || (uo = function(t, n, s) {
  return t.apply(n, s);
});
fo || (fo = function(t, n) {
  return new t(...n);
});
const Ti = Mt(Array.prototype.forEach), Zd = Mt(Array.prototype.lastIndexOf), il = Mt(Array.prototype.pop), Fs = Mt(Array.prototype.push), Jd = Mt(Array.prototype.splice), Di = Mt(String.prototype.toLowerCase), Br = Mt(String.prototype.toString), rl = Mt(String.prototype.match), $s = Mt(String.prototype.replace), Qd = Mt(String.prototype.indexOf), ep = Mt(String.prototype.trim), Qt = Mt(Object.prototype.hasOwnProperty), Rt = Mt(RegExp.prototype.test), Bs = tp(TypeError);
function Mt(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++)
      s[i - 1] = arguments[i];
    return uo(e, t, s);
  };
}
function tp(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++)
      n[s] = arguments[s];
    return fo(e, n);
  };
}
function Ce(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Di;
  sl && sl(e, null);
  let s = t.length;
  for (; s--; ) {
    let i = t[s];
    if (typeof i == "string") {
      const r = n(i);
      r !== i && (Gd(t) || (t[s] = r), i = r);
    }
    e[i] = !0;
  }
  return e;
}
function np(e) {
  for (let t = 0; t < e.length; t++)
    Qt(e, t) || (e[t] = null);
  return e;
}
function vn(e) {
  const t = qc(null);
  for (const [n, s] of zc(e))
    Qt(e, n) && (Array.isArray(s) ? t[n] = np(s) : s && typeof s == "object" && s.constructor === Object ? t[n] = vn(s) : t[n] = s);
  return t;
}
function Us(e, t) {
  for (; e !== null; ) {
    const s = Xd(e, t);
    if (s) {
      if (s.get)
        return Mt(s.get);
      if (typeof s.value == "function")
        return Mt(s.value);
    }
    e = Yd(e);
  }
  function n() {
    return null;
  }
  return n;
}
const ol = Pt(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), Ur = Pt(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), zr = Pt(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), sp = Pt(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), qr = Pt(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), ip = Pt(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), al = Pt(["#text"]), ll = Pt(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), Hr = Pt(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), cl = Pt(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Si = Pt(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), rp = Gt(/\{\{[\w\W]*|[\w\W]*\}\}/gm), op = Gt(/<%[\w\W]*|[\w\W]*%>/gm), ap = Gt(/\$\{[\w\W]*/gm), lp = Gt(/^data-[\-\w.\u00B7-\uFFFF]+$/), cp = Gt(/^aria-[\-\w]+$/), Hc = Gt(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), up = Gt(/^(?:\w+script|data):/i), fp = Gt(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Wc = Gt(/^html$/i), hp = Gt(/^[a-z][.\w]*(-[.\w]+)+$/i);
var ul = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ARIA_ATTR: cp,
  ATTR_WHITESPACE: fp,
  CUSTOM_ELEMENT: hp,
  DATA_ATTR: lp,
  DOCTYPE_NAME: Wc,
  ERB_EXPR: op,
  IS_ALLOWED_URI: Hc,
  IS_SCRIPT_OR_DATA: up,
  MUSTACHE_EXPR: rp,
  TMPLIT_EXPR: ap
});
const zs = {
  element: 1,
  text: 3,
  // Deprecated
  progressingInstruction: 7,
  comment: 8,
  document: 9
}, dp = function() {
  return typeof window > "u" ? null : window;
}, pp = function(t, n) {
  if (typeof t != "object" || typeof t.createPolicy != "function")
    return null;
  let s = null;
  const i = "data-tt-policy-suffix";
  n && n.hasAttribute(i) && (s = n.getAttribute(i));
  const r = "dompurify" + (s ? "#" + s : "");
  try {
    return t.createPolicy(r, {
      createHTML(o) {
        return o;
      },
      createScriptURL(o) {
        return o;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + r + " could not be created."), null;
  }
}, fl = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
};
function jc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : dp();
  const t = (se) => jc(se);
  if (t.version = "3.2.6", t.removed = [], !e || !e.document || e.document.nodeType !== zs.document || !e.Element)
    return t.isSupported = !1, t;
  let {
    document: n
  } = e;
  const s = n, i = s.currentScript, {
    DocumentFragment: r,
    HTMLTemplateElement: o,
    Node: a,
    Element: l,
    NodeFilter: d,
    NamedNodeMap: f = e.NamedNodeMap || e.MozNamedAttrMap,
    HTMLFormElement: w,
    DOMParser: _,
    trustedTypes: M
  } = e, D = l.prototype, j = Us(D, "cloneNode"), Pe = Us(D, "remove"), fe = Us(D, "nextSibling"), ge = Us(D, "childNodes"), we = Us(D, "parentNode");
  if (typeof o == "function") {
    const se = n.createElement("template");
    se.content && se.content.ownerDocument && (n = se.content.ownerDocument);
  }
  let S, R = "";
  const {
    implementation: W,
    createNodeIterator: V,
    createDocumentFragment: Ae,
    getElementsByTagName: Be
  } = n, {
    importNode: Ke
  } = s;
  let Re = fl();
  t.isSupported = typeof zc == "function" && typeof we == "function" && W && W.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: _e,
    ERB_EXPR: Ge,
    TMPLIT_EXPR: Je,
    DATA_ATTR: lt,
    ARIA_ATTR: ue,
    IS_SCRIPT_OR_DATA: pe,
    ATTR_WHITESPACE: oe,
    CUSTOM_ELEMENT: ct
  } = ul;
  let {
    IS_ALLOWED_URI: nt
  } = ul, ke = null;
  const ye = Ce({}, [...ol, ...Ur, ...zr, ...qr, ...al]);
  let Ue = null;
  const rt = Ce({}, [...ll, ...Hr, ...cl, ...Si]);
  let Ie = Object.seal(qc(null, {
    tagNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeNameCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    allowCustomizedBuiltInElements: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: !1
    }
  })), pt = null, ut = null, gt = !0, z = !0, Ee = !1, ae = !0, m = !1, p = !0, x = !1, N = !1, L = !1, O = !1, q = !1, $ = !1, F = !0, P = !1;
  const ne = "user-content-";
  let H = !0, K = !1, Y = {}, le = null;
  const xe = Ce({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let Q = null;
  const je = Ce({}, ["audio", "video", "img", "source", "image", "track"]);
  let Ne = null;
  const it = Ce({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), h = "http://www.w3.org/1998/Math/MathML", y = "http://www.w3.org/2000/svg", C = "http://www.w3.org/1999/xhtml";
  let T = C, B = !1, G = null;
  const te = Ce({}, [h, y, C], Br);
  let Te = Ce({}, ["mi", "mo", "mn", "ms", "mtext"]), Se = Ce({}, ["annotation-xml"]);
  const Me = Ce({}, ["title", "style", "font", "a", "script"]);
  let ve = null;
  const ft = ["application/xhtml+xml", "text/html"], st = "text/html";
  let Ye = null, Yt = null;
  const qt = n.createElement("form"), fi = function(b) {
    return b instanceof RegExp || b instanceof Function;
  }, pn = function() {
    let b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(Yt && Yt === b)) {
      if ((!b || typeof b != "object") && (b = {}), b = vn(b), ve = // eslint-disable-next-line unicorn/prefer-includes
      ft.indexOf(b.PARSER_MEDIA_TYPE) === -1 ? st : b.PARSER_MEDIA_TYPE, Ye = ve === "application/xhtml+xml" ? Br : Di, ke = Qt(b, "ALLOWED_TAGS") ? Ce({}, b.ALLOWED_TAGS, Ye) : ye, Ue = Qt(b, "ALLOWED_ATTR") ? Ce({}, b.ALLOWED_ATTR, Ye) : rt, G = Qt(b, "ALLOWED_NAMESPACES") ? Ce({}, b.ALLOWED_NAMESPACES, Br) : te, Ne = Qt(b, "ADD_URI_SAFE_ATTR") ? Ce(vn(it), b.ADD_URI_SAFE_ATTR, Ye) : it, Q = Qt(b, "ADD_DATA_URI_TAGS") ? Ce(vn(je), b.ADD_DATA_URI_TAGS, Ye) : je, le = Qt(b, "FORBID_CONTENTS") ? Ce({}, b.FORBID_CONTENTS, Ye) : xe, pt = Qt(b, "FORBID_TAGS") ? Ce({}, b.FORBID_TAGS, Ye) : vn({}), ut = Qt(b, "FORBID_ATTR") ? Ce({}, b.FORBID_ATTR, Ye) : vn({}), Y = Qt(b, "USE_PROFILES") ? b.USE_PROFILES : !1, gt = b.ALLOW_ARIA_ATTR !== !1, z = b.ALLOW_DATA_ATTR !== !1, Ee = b.ALLOW_UNKNOWN_PROTOCOLS || !1, ae = b.ALLOW_SELF_CLOSE_IN_ATTR !== !1, m = b.SAFE_FOR_TEMPLATES || !1, p = b.SAFE_FOR_XML !== !1, x = b.WHOLE_DOCUMENT || !1, O = b.RETURN_DOM || !1, q = b.RETURN_DOM_FRAGMENT || !1, $ = b.RETURN_TRUSTED_TYPE || !1, L = b.FORCE_BODY || !1, F = b.SANITIZE_DOM !== !1, P = b.SANITIZE_NAMED_PROPS || !1, H = b.KEEP_CONTENT !== !1, K = b.IN_PLACE || !1, nt = b.ALLOWED_URI_REGEXP || Hc, T = b.NAMESPACE || C, Te = b.MATHML_TEXT_INTEGRATION_POINTS || Te, Se = b.HTML_INTEGRATION_POINTS || Se, Ie = b.CUSTOM_ELEMENT_HANDLING || {}, b.CUSTOM_ELEMENT_HANDLING && fi(b.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (Ie.tagNameCheck = b.CUSTOM_ELEMENT_HANDLING.tagNameCheck), b.CUSTOM_ELEMENT_HANDLING && fi(b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (Ie.attributeNameCheck = b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), b.CUSTOM_ELEMENT_HANDLING && typeof b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (Ie.allowCustomizedBuiltInElements = b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), m && (z = !1), q && (O = !0), Y && (ke = Ce({}, al), Ue = [], Y.html === !0 && (Ce(ke, ol), Ce(Ue, ll)), Y.svg === !0 && (Ce(ke, Ur), Ce(Ue, Hr), Ce(Ue, Si)), Y.svgFilters === !0 && (Ce(ke, zr), Ce(Ue, Hr), Ce(Ue, Si)), Y.mathMl === !0 && (Ce(ke, qr), Ce(Ue, cl), Ce(Ue, Si))), b.ADD_TAGS && (ke === ye && (ke = vn(ke)), Ce(ke, b.ADD_TAGS, Ye)), b.ADD_ATTR && (Ue === rt && (Ue = vn(Ue)), Ce(Ue, b.ADD_ATTR, Ye)), b.ADD_URI_SAFE_ATTR && Ce(Ne, b.ADD_URI_SAFE_ATTR, Ye), b.FORBID_CONTENTS && (le === xe && (le = vn(le)), Ce(le, b.FORBID_CONTENTS, Ye)), H && (ke["#text"] = !0), x && Ce(ke, ["html", "head", "body"]), ke.table && (Ce(ke, ["tbody"]), delete pt.tbody), b.TRUSTED_TYPES_POLICY) {
        if (typeof b.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw Bs('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof b.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw Bs('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        S = b.TRUSTED_TYPES_POLICY, R = S.createHTML("");
      } else
        S === void 0 && (S = pp(M, i)), S !== null && typeof R == "string" && (R = S.createHTML(""));
      Pt && Pt(b), Yt = b;
    }
  }, ns = Ce({}, [...Ur, ...zr, ...sp]), hi = Ce({}, [...qr, ...ip]), ss = function(b) {
    let U = we(b);
    (!U || !U.tagName) && (U = {
      namespaceURI: T,
      tagName: "template"
    });
    const Z = Di(b.tagName), Qe = Di(U.tagName);
    return G[b.namespaceURI] ? b.namespaceURI === y ? U.namespaceURI === C ? Z === "svg" : U.namespaceURI === h ? Z === "svg" && (Qe === "annotation-xml" || Te[Qe]) : !!ns[Z] : b.namespaceURI === h ? U.namespaceURI === C ? Z === "math" : U.namespaceURI === y ? Z === "math" && Se[Qe] : !!hi[Z] : b.namespaceURI === C ? U.namespaceURI === y && !Se[Qe] || U.namespaceURI === h && !Te[Qe] ? !1 : !hi[Z] && (Me[Z] || !ns[Z]) : !!(ve === "application/xhtml+xml" && G[b.namespaceURI]) : !1;
  }, $t = function(b) {
    Fs(t.removed, {
      element: b
    });
    try {
      we(b).removeChild(b);
    } catch {
      Pe(b);
    }
  }, gn = function(b, U) {
    try {
      Fs(t.removed, {
        attribute: U.getAttributeNode(b),
        from: U
      });
    } catch {
      Fs(t.removed, {
        attribute: null,
        from: U
      });
    }
    if (U.removeAttribute(b), b === "is")
      if (O || q)
        try {
          $t(U);
        } catch {
        }
      else
        try {
          U.setAttribute(b, "");
        } catch {
        }
  }, ws = function(b) {
    let U = null, Z = null;
    if (L)
      b = "<remove></remove>" + b;
    else {
      const ot = rl(b, /^[\r\n\t ]+/);
      Z = ot && ot[0];
    }
    ve === "application/xhtml+xml" && T === C && (b = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + b + "</body></html>");
    const Qe = S ? S.createHTML(b) : b;
    if (T === C)
      try {
        U = new _().parseFromString(Qe, ve);
      } catch {
      }
    if (!U || !U.documentElement) {
      U = W.createDocument(T, "template", null);
      try {
        U.documentElement.innerHTML = B ? R : Qe;
      } catch {
      }
    }
    const vt = U.body || U.documentElement;
    return b && Z && vt.insertBefore(n.createTextNode(Z), vt.childNodes[0] || null), T === C ? Be.call(U, x ? "html" : "body")[0] : x ? U.documentElement : vt;
  }, ks = function(b) {
    return V.call(
      b.ownerDocument || b,
      b,
      // eslint-disable-next-line no-bitwise
      d.SHOW_ELEMENT | d.SHOW_COMMENT | d.SHOW_TEXT | d.SHOW_PROCESSING_INSTRUCTION | d.SHOW_CDATA_SECTION,
      null
    );
  }, is = function(b) {
    return b instanceof w && (typeof b.nodeName != "string" || typeof b.textContent != "string" || typeof b.removeChild != "function" || !(b.attributes instanceof f) || typeof b.removeAttribute != "function" || typeof b.setAttribute != "function" || typeof b.namespaceURI != "string" || typeof b.insertBefore != "function" || typeof b.hasChildNodes != "function");
  }, xs = function(b) {
    return typeof a == "function" && b instanceof a;
  };
  function Xt(se, b, U) {
    Ti(se, (Z) => {
      Z.call(t, b, U, Yt);
    });
  }
  const rs = function(b) {
    let U = null;
    if (Xt(Re.beforeSanitizeElements, b, null), is(b))
      return $t(b), !0;
    const Z = Ye(b.nodeName);
    if (Xt(Re.uponSanitizeElement, b, {
      tagName: Z,
      allowedTags: ke
    }), p && b.hasChildNodes() && !xs(b.firstElementChild) && Rt(/<[/\w!]/g, b.innerHTML) && Rt(/<[/\w!]/g, b.textContent) || b.nodeType === zs.progressingInstruction || p && b.nodeType === zs.comment && Rt(/<[/\w]/g, b.data))
      return $t(b), !0;
    if (!ke[Z] || pt[Z]) {
      if (!pt[Z] && As(Z) && (Ie.tagNameCheck instanceof RegExp && Rt(Ie.tagNameCheck, Z) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(Z)))
        return !1;
      if (H && !le[Z]) {
        const Qe = we(b) || b.parentNode, vt = ge(b) || b.childNodes;
        if (vt && Qe) {
          const ot = vt.length;
          for (let xt = ot - 1; xt >= 0; --xt) {
            const Et = j(vt[xt], !0);
            Et.__removalCount = (b.__removalCount || 0) + 1, Qe.insertBefore(Et, fe(b));
          }
        }
      }
      return $t(b), !0;
    }
    return b instanceof l && !ss(b) || (Z === "noscript" || Z === "noembed" || Z === "noframes") && Rt(/<\/no(script|embed|frames)/i, b.innerHTML) ? ($t(b), !0) : (m && b.nodeType === zs.text && (U = b.textContent, Ti([_e, Ge, Je], (Qe) => {
      U = $s(U, Qe, " ");
    }), b.textContent !== U && (Fs(t.removed, {
      element: b.cloneNode()
    }), b.textContent = U)), Xt(Re.afterSanitizeElements, b, null), !1);
  }, qn = function(b, U, Z) {
    if (F && (U === "id" || U === "name") && (Z in n || Z in qt))
      return !1;
    if (!(z && !ut[U] && Rt(lt, U))) {
      if (!(gt && Rt(ue, U))) {
        if (!Ue[U] || ut[U]) {
          if (
            // First condition does a very basic check if a) it's basically a valid custom element tagname AND
            // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
            !(As(b) && (Ie.tagNameCheck instanceof RegExp && Rt(Ie.tagNameCheck, b) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(b)) && (Ie.attributeNameCheck instanceof RegExp && Rt(Ie.attributeNameCheck, U) || Ie.attributeNameCheck instanceof Function && Ie.attributeNameCheck(U)) || // Alternative, second condition checks if it's an `is`-attribute, AND
            // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            U === "is" && Ie.allowCustomizedBuiltInElements && (Ie.tagNameCheck instanceof RegExp && Rt(Ie.tagNameCheck, Z) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(Z)))
          ) return !1;
        } else if (!Ne[U]) {
          if (!Rt(nt, $s(Z, oe, ""))) {
            if (!((U === "src" || U === "xlink:href" || U === "href") && b !== "script" && Qd(Z, "data:") === 0 && Q[b])) {
              if (!(Ee && !Rt(pe, $s(Z, oe, "")))) {
                if (Z)
                  return !1;
              }
            }
          }
        }
      }
    }
    return !0;
  }, As = function(b) {
    return b !== "annotation-xml" && rl(b, ct);
  }, Ts = function(b) {
    Xt(Re.beforeSanitizeAttributes, b, null);
    const {
      attributes: U
    } = b;
    if (!U || is(b))
      return;
    const Z = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Ue,
      forceKeepAttr: void 0
    };
    let Qe = U.length;
    for (; Qe--; ) {
      const vt = U[Qe], {
        name: ot,
        namespaceURI: xt,
        value: Et
      } = vt, Cn = Ye(ot), Ss = Et;
      let mt = ot === "value" ? Ss : ep(Ss);
      if (Z.attrName = Cn, Z.attrValue = mt, Z.keepAttr = !0, Z.forceKeepAttr = void 0, Xt(Re.uponSanitizeAttribute, b, Z), mt = Z.attrValue, P && (Cn === "id" || Cn === "name") && (gn(ot, b), mt = ne + mt), p && Rt(/((--!?|])>)|<\/(style|title)/i, mt)) {
        gn(ot, b);
        continue;
      }
      if (Z.forceKeepAttr)
        continue;
      if (!Z.keepAttr) {
        gn(ot, b);
        continue;
      }
      if (!ae && Rt(/\/>/i, mt)) {
        gn(ot, b);
        continue;
      }
      m && Ti([_e, Ge, Je], (di) => {
        mt = $s(mt, di, " ");
      });
      const Rn = Ye(b.nodeName);
      if (!qn(Rn, Cn, mt)) {
        gn(ot, b);
        continue;
      }
      if (S && typeof M == "object" && typeof M.getAttributeType == "function" && !xt)
        switch (M.getAttributeType(Rn, Cn)) {
          case "TrustedHTML": {
            mt = S.createHTML(mt);
            break;
          }
          case "TrustedScriptURL": {
            mt = S.createScriptURL(mt);
            break;
          }
        }
      if (mt !== Ss)
        try {
          xt ? b.setAttributeNS(xt, ot, mt) : b.setAttribute(ot, mt), is(b) ? $t(b) : il(t.removed);
        } catch {
          gn(ot, b);
        }
    }
    Xt(Re.afterSanitizeAttributes, b, null);
  }, Zt = function se(b) {
    let U = null;
    const Z = ks(b);
    for (Xt(Re.beforeSanitizeShadowDOM, b, null); U = Z.nextNode(); )
      Xt(Re.uponSanitizeShadowNode, U, null), rs(U), Ts(U), U.content instanceof r && se(U.content);
    Xt(Re.afterSanitizeShadowDOM, b, null);
  };
  return t.sanitize = function(se) {
    let b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, U = null, Z = null, Qe = null, vt = null;
    if (B = !se, B && (se = "<!-->"), typeof se != "string" && !xs(se))
      if (typeof se.toString == "function") {
        if (se = se.toString(), typeof se != "string")
          throw Bs("dirty is not a string, aborting");
      } else
        throw Bs("toString is not a function");
    if (!t.isSupported)
      return se;
    if (N || pn(b), t.removed = [], typeof se == "string" && (K = !1), K) {
      if (se.nodeName) {
        const Et = Ye(se.nodeName);
        if (!ke[Et] || pt[Et])
          throw Bs("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (se instanceof a)
      U = ws("<!---->"), Z = U.ownerDocument.importNode(se, !0), Z.nodeType === zs.element && Z.nodeName === "BODY" || Z.nodeName === "HTML" ? U = Z : U.appendChild(Z);
    else {
      if (!O && !m && !x && // eslint-disable-next-line unicorn/prefer-includes
      se.indexOf("<") === -1)
        return S && $ ? S.createHTML(se) : se;
      if (U = ws(se), !U)
        return O ? null : $ ? R : "";
    }
    U && L && $t(U.firstChild);
    const ot = ks(K ? se : U);
    for (; Qe = ot.nextNode(); )
      rs(Qe), Ts(Qe), Qe.content instanceof r && Zt(Qe.content);
    if (K)
      return se;
    if (O) {
      if (q)
        for (vt = Ae.call(U.ownerDocument); U.firstChild; )
          vt.appendChild(U.firstChild);
      else
        vt = U;
      return (Ue.shadowroot || Ue.shadowrootmode) && (vt = Ke.call(s, vt, !0)), vt;
    }
    let xt = x ? U.outerHTML : U.innerHTML;
    return x && ke["!doctype"] && U.ownerDocument && U.ownerDocument.doctype && U.ownerDocument.doctype.name && Rt(Wc, U.ownerDocument.doctype.name) && (xt = "<!DOCTYPE " + U.ownerDocument.doctype.name + `>
` + xt), m && Ti([_e, Ge, Je], (Et) => {
      xt = $s(xt, Et, " ");
    }), S && $ ? S.createHTML(xt) : xt;
  }, t.setConfig = function() {
    let se = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    pn(se), N = !0;
  }, t.clearConfig = function() {
    Yt = null, N = !1;
  }, t.isValidAttribute = function(se, b, U) {
    Yt || pn({});
    const Z = Ye(se), Qe = Ye(b);
    return qn(Z, Qe, U);
  }, t.addHook = function(se, b) {
    typeof b == "function" && Fs(Re[se], b);
  }, t.removeHook = function(se, b) {
    if (b !== void 0) {
      const U = Zd(Re[se], b);
      return U === -1 ? void 0 : Jd(Re[se], U, 1)[0];
    }
    return il(Re[se]);
  }, t.removeHooks = function(se) {
    Re[se] = [];
  }, t.removeAllHooks = function() {
    Re = fl();
  }, t;
}
var Wo = jc();
Wo.addHook("uponSanitizeElement", (e, t) => {
  var i, r, o, a, l;
  if (t.tagName === "svg") {
    (i = e.parentNode) == null || i.removeChild(e);
    return;
  }
  if (t.tagName === "math") {
    (r = e.parentNode) == null || r.removeChild(e);
    return;
  }
  if (t.tagName === "foreignobject") {
    (o = e.parentNode) == null || o.removeChild(e);
    return;
  }
  const n = e, s = (a = t.tagName) == null ? void 0 : a.toUpperCase();
  (s === "IMG" || s === "AREA" || s === "MAP") && ((l = n.parentNode) == null || l.removeChild(n));
});
Wo.addHook("afterSanitizeAttributes", (e) => {
  if (e.hasAttribute("href")) {
    const t = e.getAttribute("href") || "";
    try {
      const n = decodeURIComponent(t.toLowerCase());
      (n.includes("javascript:") || n.includes("data:text/html") || n.includes("vbscript:") || n.includes("about:") || n.includes("file:")) && e.removeAttribute("href");
    } catch {
      (t.toLowerCase().includes("javascript:") || t.toLowerCase().includes("data:text/html") || t.toLowerCase().includes("vbscript:") || t.toLowerCase().includes("about:") || t.toLowerCase().includes("file:")) && e.removeAttribute("href");
    }
  }
  if (e.nodeName === "A") {
    const t = (e.getAttribute("href") || "").trim();
    /^(https?:|mailto:)/i.test(t) ? (e.setAttribute("target", "_blank"), e.setAttribute("rel", "noopener noreferrer nofollow")) : e.removeAttribute("href");
  }
  if (e.hasAttribute("src")) {
    const t = e.getAttribute("src") || "";
    try {
      const n = decodeURIComponent(t.toLowerCase());
      (n.includes("javascript:") || n.includes("data:text/html") || n.includes("vbscript:") || n.includes("about:") || n.includes("file:")) && e.removeAttribute("src");
    } catch {
      (t.toLowerCase().includes("javascript:") || t.toLowerCase().includes("data:text/html") || t.toLowerCase().includes("vbscript:") || t.toLowerCase().includes("about:") || t.toLowerCase().includes("file:")) && e.removeAttribute("src");
    }
  }
  if (e.hasAttribute("style")) {
    const t = e.getAttribute("style") || "";
    try {
      const n = decodeURIComponent(t.toLowerCase());
      (n.includes("expression(") || n.includes("behavior:") || n.includes("-moz-binding") || n.includes("import") || n.includes("javascript:") || n.includes("vbscript:")) && e.removeAttribute("style");
    } catch {
      (t.toLowerCase().includes("expression(") || t.toLowerCase().includes("behavior:") || t.toLowerCase().includes("-moz-binding") || t.toLowerCase().includes("import") || t.toLowerCase().includes("javascript:") || t.toLowerCase().includes("vbscript:")) && e.removeAttribute("style");
    }
  }
  Array.from(e.attributes).forEach((t) => {
    t.name.toLowerCase().startsWith("on") && e.removeAttribute(t.name);
  });
});
function gp(e) {
  const t = {
    // Block all dangerous tags including SVG, form elements and images.
    // NOTE: 'a' must NOT be in this list — FORBID_TAGS beats ALLOWED_TAGS, and
    // anchors are intentionally kept (markdown links) then hardened by the
    // afterSanitizeAttributes hook (http(s)/mailto only, forced target+rel).
    FORBID_TAGS: [
      "iframe",
      "frame",
      "frameset",
      "object",
      "embed",
      "applet",
      "script",
      "base",
      "link",
      "meta",
      "style",
      "svg",
      "math",
      "form",
      "input",
      "button",
      "textarea",
      "select",
      "option",
      "xml",
      "xss",
      "import",
      "video",
      "audio",
      "track",
      "source",
      "canvas",
      "details",
      "template",
      "slot",
      "noscript",
      "marquee",
      "bgsound",
      "keygen",
      "command",
      "img",
      "area",
      "map"
      // SECURITY: Remove image/map tags completely
    ],
    // Block dangerous attributes
    FORBID_ATTR: [
      // Event handlers
      "onerror",
      "onload",
      "onclick",
      "onmouseover",
      "onmouseout",
      "onmousemove",
      "onkeydown",
      "onkeyup",
      "onkeypress",
      "onfocus",
      "onblur",
      "onchange",
      "onsubmit",
      "ondblclick",
      "oncontextmenu",
      "oninput",
      "oninvalid",
      "onreset",
      "onsearch",
      "onselect",
      "onabort",
      "oncanplay",
      "oncanplaythrough",
      "oncuechange",
      "ondurationchange",
      "onemptied",
      "onended",
      "onloadeddata",
      "onloadedmetadata",
      "onloadstart",
      "onpause",
      "onplay",
      "onplaying",
      "onprogress",
      "onratechange",
      "onseeked",
      "onseeking",
      "onstalled",
      "onsuspend",
      "ontimeupdate",
      "onvolumechange",
      "onwaiting",
      "ontoggle",
      "onauxclick",
      "ongotpointercapture",
      "onlostpointercapture",
      "onpointercancel",
      "onpointerdown",
      "onpointerenter",
      "onpointerleave",
      "onpointermove",
      "onpointerout",
      "onpointerover",
      "onpointerup",
      "onwheel",
      "onanimationcancel",
      "onanimationend",
      "onanimationiteration",
      "onanimationstart",
      "ontransitioncancel",
      "ontransitionend",
      "ontransitionrun",
      "ontransitionstart",
      "ondrag",
      "ondragend",
      "ondragenter",
      "ondragleave",
      "ondragover",
      "ondragstart",
      "ondrop",
      "oncopy",
      "oncut",
      "onpaste",
      "onscroll",
      "onmessage",
      "onmouseenter",
      "onmouseleave",
      "onmousewheel",
      "onbeforeunload",
      "onerrorupdate",
      "onhelp",
      "onmove",
      "onreadystatechange",
      "onresize",
      "onstart",
      "onstop",
      "onunload",
      "onactivate",
      "onafterprint",
      "onafterupdate",
      "onbeforeactivate",
      "onbeforecopy",
      "onbeforecut",
      "onbeforedeactivate",
      "onbeforeeditfocus",
      "onbeforepaste",
      "onbeforeprint",
      "onbeforeupdate",
      "onbounce",
      "oncellchange",
      "oncontrolselect",
      "ondataavailable",
      "ondatasetchanged",
      "ondatasetcomplete",
      "ondeactivate",
      "onfilterchange",
      "onfinish",
      "onfocusin",
      "onfocusout",
      "onlayoutcomplete",
      "onlosecapture",
      "onmoveend",
      "onmovestart",
      "onpropertychange",
      "onresizeend",
      "onresizestart",
      "onrowenter",
      "onrowexit",
      "onrowsdelete",
      "onrowsinserted",
      "onselectionchange",
      "onselectstart",
      "onshow",
      "onsort",
      "onpointerrawupdate",
      // Dangerous attributes
      "formaction",
      "action",
      "form",
      "srcdoc",
      "srcset",
      "dynsrc",
      "lowsrc",
      "ping",
      "poster",
      "background",
      "code",
      "codebase",
      "archive",
      "profile",
      "xmlns",
      "xlink:href",
      "attributename",
      "from",
      "to",
      "values",
      "begin",
      "autofocus",
      "autoplay",
      "controls",
      "manifest",
      "sandbox",
      // SECURITY: block resource-loading attributes. 'href' is intentionally NOT
      // here (FORBID_ATTR beats ALLOWED_ATTR): markdown links need it, and the
      // afterSanitizeAttributes hook strips any href that isn't http(s)/mailto.
      "src",
      "data"
    ],
    // Only allow safe protocols
    ALLOWED_URI_REGEXP: /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i,
    // SECURITY: Strip ALL HTML tags to prevent rendering exploits
    // Only allow basic text formatting for markdown (no links, images, or any potentially dangerous tags)
    ALLOWED_TAGS: [
      "a",
      "b",
      "i",
      "u",
      "strong",
      "em",
      "p",
      "br",
      "ul",
      "ol",
      "li",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "blockquote",
      "code",
      "pre",
      "table",
      "thead",
      "tbody",
      "tr",
      "th",
      "td",
      "span",
      "div",
      "del",
      "hr",
      "sup",
      "sub",
      "abbr",
      "cite",
      "dfn",
      "kbd",
      "mark",
      "q",
      "samp",
      "small",
      "time",
      "var"
    ],
    // Allow safe link attributes only (href is protocol-restricted + target/rel are
    // forced by the afterSanitizeAttributes hook above). No src or resource-loading attrs.
    ALLOWED_ATTR: [
      "href",
      "target",
      "rel",
      "title",
      "class",
      "id",
      "align",
      "colspan",
      "rowspan"
    ],
    // Return a string instead of a document
    RETURN_DOM: !1,
    RETURN_DOM_FRAGMENT: !1,
    // Keep HTML comments removed
    ALLOW_DATA_ATTR: !1
    // NOTE: do NOT set USE_PROFILES here — it overrides ALLOWED_TAGS/ALLOWED_ATTR,
    // which would drop the <a> tags we explicitly allow above. The explicit
    // ALLOWED_TAGS/ALLOWED_ATTR allowlist is authoritative; protocols are still
    // restricted by the afterSanitizeAttributes hook (href → http/https/mailto only).
  };
  return Wo.sanitize(e, t);
}
$e.setOptions({
  renderer: new $e.Renderer(),
  gfm: !0,
  breaks: !0
});
const Fi = (e) => gp($e(e || "")), mp = { class: "askai" }, _p = { class: "askai__bar" }, yp = ["value", "placeholder", "disabled", "aria-label", "onKeydown"], vp = ["disabled", "title", "aria-label"], bp = {
  key: 0,
  class: "askai__new-hint"
}, wp = { class: "askai__intro" }, kp = { class: "askai__title" }, xp = {
  key: 0,
  class: "askai__subtitle"
}, Ap = {
  key: 0,
  class: "askai__suggestions"
}, Tp = ["disabled", "onClick"], Sp = ["aria-live"], Ep = {
  key: 0,
  class: "askai__question"
}, Cp = {
  key: 1,
  class: "askai__system"
}, Rp = ["innerHTML"], Ip = {
  key: 0,
  class: "askai__sources"
}, Lp = ["title"], Op = {
  key: 0,
  class: "askai__thinking",
  role: "status",
  "aria-live": "polite"
}, Np = { class: "askai__thinking-text" }, Pp = { class: "askai__foot" }, Mp = { key: 0 }, Dp = /* @__PURE__ */ ec({
  __name: "AskAiPanel",
  props: {
    messages: {},
    draft: {},
    agentName: {},
    suggestions: {},
    welcomeTitle: {},
    welcomeSubtitle: {},
    placeholder: {},
    inputEnabled: { type: Boolean },
    loading: { type: Boolean },
    showCitations: { type: Boolean },
    disclaimer: {},
    active: { type: Boolean },
    hotkey: { type: Boolean },
    citationLabel: { type: Function },
    citationTooltip: { type: Function },
    displayText: { type: Function },
    isStreaming: { type: Function },
    canStartNewChat: { type: Boolean },
    startingNewChat: { type: Boolean },
    newChatArmed: { type: Boolean }
  },
  emits: ["update:draft", "send", "ask", "close", "newChat", "cancelNewChat"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = re(null), r = re(null), o = re(null), a = ["user", "bot", "agent", "system"], l = ce(
      () => n.messages.map((S, R) => ({ message: S, index: R })).filter(({ message: S }) => a.includes(S.message_type))
    ), d = ce(() => l.value.length > 0), f = (S) => {
      s("update:draft", S.target.value);
    }, w = () => {
      !n.inputEnabled || !n.draft.trim() || s("send");
    }, _ = (S) => {
      n.inputEnabled && s("ask", S);
    }, M = typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform || ""), D = (S) => {
      if (S.key === "Escape") {
        S.preventDefault(), s("close");
        return;
      }
      const R = M ? S.metaKey && !S.ctrlKey : S.ctrlKey && !S.metaKey;
      n.hotkey && R && !S.altKey && (S.key === "k" || S.key === "K") && (S.preventDefault(), s("close"));
    }, j = () => {
      ms(() => {
        var S;
        return (S = i.value) == null ? void 0 : S.focus();
      });
    };
    let Pe = 0;
    const fe = () => {
      if (!o.value) return;
      const S = o.value.closest(".askai"), R = r.value;
      if (!S || !R) return;
      const W = S.offsetHeight - R.offsetHeight, V = getComputedStyle(R), Ae = parseFloat(V.paddingTop) + parseFloat(V.paddingBottom), Be = Math.ceil(W + Ae + o.value.getBoundingClientRect().height);
      Math.abs(Be - Pe) < 3 || (Pe = Be, window.parent.postMessage({ type: "WIDGET_RESIZE", height: Be }, "*"));
    };
    let ge = null;
    const we = ce(
      () => l.value.reduce((S, { message: R, index: W }) => S + n.displayText(W, R.message || "").length, 0)
    );
    return jt(
      () => [l.value.length, we.value, n.loading],
      () => ms(() => {
        r.value && (r.value.scrollTop = r.value.scrollHeight);
      })
    ), jt(() => n.active, (S) => {
      S && j();
    }), lr(() => {
      n.active && j(), window.addEventListener("keydown", D), o.value && typeof ResizeObserver < "u" && (ge = new ResizeObserver(() => fe()), ge.observe(o.value)), fe();
    }), ic(() => {
      window.removeEventListener("keydown", D), ge == null || ge.disconnect(), ge = null;
    }), (S, R) => (k(), A("div", mp, [
      v("div", _p, [
        R[5] || (R[5] = v("svg", {
          class: "askai__bar-icon",
          width: "18",
          height: "18",
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "1.8",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        }, [
          v("path", { d: "M12 3l1.9 4.9L19 9.8l-4.9 1.9L12 17l-1.9-5.3L5 9.8l5.1-1.9L12 3z" })
        ], -1)),
        v("input", {
          ref_key: "inputEl",
          ref: i,
          type: "text",
          class: "askai__input",
          value: S.draft,
          placeholder: S.placeholder,
          disabled: !S.inputEnabled,
          "aria-label": S.placeholder,
          autocomplete: "off",
          spellcheck: "false",
          onInput: f,
          onKeydown: Pi(Jn(w, ["prevent"]), ["enter"])
        }, null, 40, yp),
        S.canStartNewChat ? (k(), A("button", {
          key: 0,
          type: "button",
          class: De(["askai__new", { "askai__new--armed": S.newChatArmed }]),
          disabled: S.startingNewChat,
          title: S.newChatArmed ? "This ends the current chat — click again to confirm" : "Start a new chat",
          "aria-label": S.newChatArmed ? "Confirm starting a new chat" : "Start a new chat",
          onClick: R[0] || (R[0] = (W) => s("newChat")),
          onBlur: R[1] || (R[1] = (W) => s("cancelNewChat"))
        }, [
          R[3] || (R[3] = v("svg", {
            width: "15",
            height: "15",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "aria-hidden": "true"
          }, [
            v("path", { d: "M12 20h9" }),
            v("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" })
          ], -1)),
          S.newChatArmed ? (k(), A("span", bp, "Click again to confirm")) : ee("", !0)
        ], 42, vp)) : ee("", !0),
        v("button", {
          type: "button",
          class: "askai__close",
          "aria-label": "Close",
          title: "Close (Esc)",
          onClick: R[2] || (R[2] = (W) => s("close"))
        }, R[4] || (R[4] = [
          v("span", { class: "askai__kbd" }, "Esc", -1)
        ]))
      ]),
      v("div", {
        ref_key: "bodyEl",
        ref: r,
        class: "askai__body"
      }, [
        v("div", {
          ref_key: "contentEl",
          ref: o,
          class: "askai__content"
        }, [
          d.value ? (k(), A(Fe, { key: 1 }, [
            (k(!0), A(Fe, null, wt(l.value, ({ message: W, index: V }) => (k(), A("div", {
              key: V,
              class: "askai__turn",
              "aria-live": S.isStreaming(V) ? "off" : "polite"
            }, [
              W.message_type === "user" ? (k(), A("p", Ep, J(W.message), 1)) : W.message_type === "system" ? (k(), A("p", Cp, J(W.message), 1)) : (k(), A(Fe, { key: 2 }, [
                v("div", {
                  class: De(["askai__answer", { "askai__answer--streaming": S.isStreaming(V) }]),
                  innerHTML: E(Fi)(S.isStreaming(V) ? S.displayText(V, W.message || "") : W.message || "")
                }, null, 10, Rp),
                S.showCitations && !S.isStreaming(V) && W.sources && W.sources.length ? (k(), A("div", Ip, [
                  R[8] || (R[8] = v("span", { class: "askai__label" }, "Sources", -1)),
                  (k(!0), A(Fe, null, wt(W.sources, (Ae, Be) => (k(), A("span", {
                    key: Be,
                    class: "askai__source",
                    title: S.citationTooltip(Ae)
                  }, J(S.citationLabel(Ae)), 9, Lp))), 128))
                ])) : ee("", !0)
              ], 64))
            ], 8, Sp))), 128)),
            S.loading ? (k(), A("div", Op, [
              R[9] || (R[9] = v("span", { class: "askai__dot" }, null, -1)),
              R[10] || (R[10] = v("span", { class: "askai__dot" }, null, -1)),
              R[11] || (R[11] = v("span", { class: "askai__dot" }, null, -1)),
              v("span", Np, J(S.showCitations ? "Searching the knowledge base" : "Thinking"), 1)
            ])) : ee("", !0)
          ], 64)) : (k(), A(Fe, { key: 0 }, [
            v("div", wp, [
              v("h2", kp, J(S.welcomeTitle || `Ask ${S.agentName}`), 1),
              S.welcomeSubtitle ? (k(), A("p", xp, J(S.welcomeSubtitle), 1)) : ee("", !0)
            ]),
            S.suggestions.length && !S.draft.trim() ? (k(), A("div", Ap, [
              R[7] || (R[7] = v("p", { class: "askai__label" }, "Suggested", -1)),
              (k(!0), A(Fe, null, wt(S.suggestions, (W) => (k(), A("button", {
                key: W,
                type: "button",
                class: "askai__suggestion",
                disabled: !S.inputEnabled,
                onClick: (V) => _(W)
              }, [
                v("span", null, J(W), 1),
                R[6] || (R[6] = v("svg", {
                  width: "15",
                  height: "15",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round",
                  "aria-hidden": "true"
                }, [
                  v("path", { d: "M5 12h14M13 6l6 6-6 6" })
                ], -1))
              ], 8, Tp))), 128))
            ])) : ee("", !0)
          ], 64))
        ], 512)
      ], 512),
      v("div", Pp, [
        S.disclaimer ? (k(), A("span", Mp, J(S.disclaimer), 1)) : ee("", !0),
        R[12] || (R[12] = v("a", {
          class: "askai__brand",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Powered by Growmiq mini", -1))
      ])
    ]));
  }
}), Vc = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, Fp = /* @__PURE__ */ Vc(Dp, [["__scopeId", "data-v-213b5b9d"]]), js = [
  { stops: "#9D8CFF, #5FE3D6, #C9F24E", glow: "rgba(157,140,255,0.45)" },
  // aurora (default)
  { stops: "#FF8A73, #9D8CFF, #5FE3D6", glow: "rgba(255,138,115,0.40)" },
  // coral
  { stops: "#5FE3D6, #C9F24E, #9D8CFF", glow: "rgba(95,227,214,0.40)" },
  // teal
  { stops: "#C9F24E, #5FE3D6, #FF8A73", glow: "rgba(201,242,78,0.35)" },
  // lime
  { stops: "#6EA8FF, #9D8CFF, #5FE3D6", glow: "rgba(110,168,255,0.42)" },
  // blue
  { stops: "#FF7AC6, #9D8CFF, #6EA8FF", glow: "rgba(255,122,198,0.42)" },
  // pink
  { stops: "#FF8A73, #FFC857, #FF7AC6", glow: "rgba(255,200,87,0.40)" },
  // sunset
  { stops: "#7C5CFF, #B388FF, #5FE3D6", glow: "rgba(124,92,255,0.45)" },
  // violet
  { stops: "#0EA5A5, #5FE3D6, #C9F24E", glow: "rgba(14,165,165,0.40)" },
  // emerald
  { stops: "#F34611, #FF8A73, #FFC857", glow: "rgba(243,70,17,0.38)" }
  // ember
], $p = (e) => (e || "").split("").reduce((t, n) => t + n.charCodeAt(0), 0) % js.length, Bp = (e) => {
  const t = js[(e % js.length + js.length) % js.length];
  return {
    background: `
            radial-gradient(circle at 32% 28%, rgba(255,255,255,0.22) 0%, transparent 42%),
            radial-gradient(circle at 68% 72%, rgba(0,0,0,0.25) 0%, transparent 38%),
            radial-gradient(ellipse at 50% 50%, ${t.stops})
        `.trim(),
    boxShadow: `0 4px 28px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
    borderRadius: "50%"
  };
}, Up = (e, t) => {
  const n = typeof t == "number" && Number.isFinite(t) ? t : $p(e);
  return Bp(n);
}, hl = (e) => {
  var t;
  return !!((t = e == null ? void 0 : e.attributes) != null && t.end_chat);
}, dl = "AI can make mistakes. Check important info.";
function zp(e, t = !1) {
  return e !== !1 && !t;
}
const Kc = (e) => !!e && (/^https?:\/\//i.test(e) || e.startsWith("data:")), qp = (e, t) => e ? Kc(e) || e.startsWith("blob:") ? e : `${t.replace(/\/api\/v1\/?$/, "")}${e.startsWith("/") ? "" : "/"}${e}` : "";
function pl() {
  return typeof window < "u" && window.APP_CONFIG ? window.APP_CONFIG : {};
}
const oi = {
  get API_URL() {
    return pl().API_URL || "http://localhost:8000/api/v1";
  },
  get WS_URL() {
    return pl().WS_URL || "ws://localhost:8000";
  }
};
function Qi(e) {
  return qp(e, oi.API_URL);
}
function Hp(e) {
  const t = ce(() => ({
    backgroundColor: "var(--cm-card)",
    color: "var(--cm-text)"
  })), n = ce(() => ({
    backgroundColor: e.value.chat_bubble_color || "#C9F24E",
    color: ys(e.value.chat_bubble_color || "#C9F24E") ? "#FFFFFF" : "#000000"
  })), s = ce(() => ({
    backgroundColor: "var(--cm-agent-bg)",
    color: "var(--cm-text)"
  })), i = ce(() => ({
    backgroundColor: "var(--cm-accent)",
    color: "var(--cm-on-accent)"
  })), r = ce(() => ({
    color: "var(--cm-text)"
  })), o = ce(() => ({
    borderBottom: "1px solid var(--cm-hairline)"
  })), a = ce(() => Qi(e.value.photo_url)), l = ce(() => {
    const d = e.value.chat_background_color || "#ffffff";
    return {
      boxShadow: `0 8px 5px ${ys(d) ? "rgba(0, 0, 0, 0.24)" : "rgba(0, 0, 0, 0.12)"}`
    };
  });
  return {
    chatStyles: t,
    chatIconStyles: n,
    agentBubbleStyles: s,
    userBubbleStyles: i,
    messageNameStyles: r,
    headerBorderStyles: o,
    photoUrl: a,
    shadowStyle: l
  };
}
const Wp = /* @__PURE__ */ new Set(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]), jp = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);
[...Wp, ...jp];
function Vp(e, t) {
  const n = re([]), s = re(!1), i = re(null), r = (R) => {
    if (R === 0) return "0 Bytes";
    const W = 1024, V = ["Bytes", "KB", "MB", "GB"], Ae = Math.floor(Math.log(R) / Math.log(W));
    return parseFloat((R / Math.pow(W, Ae)).toFixed(2)) + " " + V[Ae];
  }, o = (R) => R.startsWith("image/"), a = (R) => R ? Qi(R) : "", l = (R) => {
    const W = R.file_url || R.url;
    return W ? Qi(W) : "";
  }, d = async (R) => {
    const W = R.target;
    W.files && W.files.length > 0 && (await j(Array.from(W.files)), W.value = "");
  }, f = async (R) => {
    var V;
    R.preventDefault();
    const W = (V = R.dataTransfer) == null ? void 0 : V.files;
    W && W.length > 0 && await j(Array.from(W));
  }, w = (R) => {
    R.preventDefault();
  }, _ = (R) => {
    R.preventDefault();
  }, M = async (R) => {
    var Ae;
    const W = (Ae = R.clipboardData) == null ? void 0 : Ae.items;
    if (!W) return;
    const V = [];
    for (const Be of Array.from(W))
      if (Be.kind === "file") {
        const Ke = Be.getAsFile();
        Ke && V.push(Ke);
      }
    V.length > 0 && await j(V);
  }, D = async (R, W = 500) => new Promise((V, Ae) => {
    const Be = new FileReader();
    Be.onload = (Ke) => {
      var _e;
      const Re = new Image();
      Re.onload = () => {
        const Ge = document.createElement("canvas");
        let Je = Re.width, lt = Re.height;
        const ue = 1920;
        (Je > ue || lt > ue) && (Je > lt ? (lt = lt / Je * ue, Je = ue) : (Je = Je / lt * ue, lt = ue)), Ge.width = Je, Ge.height = lt;
        const pe = Ge.getContext("2d");
        if (!pe) {
          Ae(new Error("Failed to get canvas context"));
          return;
        }
        pe.drawImage(Re, 0, 0, Je, lt);
        let oe = 0.9;
        const ct = () => {
          Ge.toBlob((nt) => {
            if (!nt) {
              Ae(new Error("Failed to compress image"));
              return;
            }
            if (nt.size / 1024 > W && oe > 0.3)
              oe -= 0.1, ct();
            else {
              const ye = new FileReader();
              ye.onload = () => {
                const Ue = ye.result.split(",")[1];
                V({ blob: nt, base64: Ue });
              }, ye.readAsDataURL(nt);
            }
          }, R.type === "image/png" ? "image/png" : "image/jpeg", oe);
        };
        ct();
      }, Re.onerror = () => Ae(new Error("Failed to load image")), Re.src = (_e = Ke.target) == null ? void 0 : _e.result;
    }, Be.onerror = () => Ae(new Error("Failed to read file")), Be.readAsDataURL(R);
  }), j = async (R) => {
    if (n.value.length >= 3) {
      alert("Maximum 3 files allowed per message");
      return;
    }
    const Ke = 3 - n.value.length, Re = R.slice(0, Ke);
    R.length > Ke && alert(`Only ${Ke} more file(s) can be uploaded. Maximum 3 files per message.`);
    for (const _e of Re)
      try {
        if (n.value.some((ue) => ue.filename === _e.name)) {
          console.warn(`File ${_e.name} is already selected`), alert(`File "${_e.name}" is already selected`);
          continue;
        }
        const Je = _e.type.startsWith("image/"), lt = Je ? 5242880 : 10485760;
        if (_e.size > lt) {
          const ue = lt / 1048576;
          console.error(`File ${_e.name} is too large. Maximum size is ${ue}MB`), alert(`File "${_e.name}" is too large. Maximum size for ${Je ? "images" : "documents"} is ${ue}MB`);
          continue;
        }
        if (Je)
          try {
            const { blob: ue, base64: pe } = await D(_e, 500), oe = ue.size;
            console.log(`Compressed ${_e.name}: ${(_e.size / 1024).toFixed(2)}KB → ${(oe / 1024).toFixed(2)}KB`), n.value.push({
              content: pe,
              filename: _e.name,
              type: _e.type,
              size: oe,
              url: URL.createObjectURL(ue),
              file_url: URL.createObjectURL(ue)
            });
          } catch (ue) {
            console.error("Image compression failed, uploading original:", ue);
            const pe = new FileReader();
            pe.onload = (oe) => {
              var ke;
              const nt = ((ke = oe.target) == null ? void 0 : ke.result).split(",")[1];
              n.value.push({
                content: nt,
                filename: _e.name,
                type: _e.type,
                size: _e.size,
                url: URL.createObjectURL(_e),
                file_url: URL.createObjectURL(_e)
              });
            }, pe.readAsDataURL(_e);
          }
        else {
          const ue = new FileReader();
          ue.onload = (pe) => {
            var nt;
            const ct = ((nt = pe.target) == null ? void 0 : nt.result).split(",")[1];
            n.value.push({
              content: ct,
              filename: _e.name,
              type: _e.type || "application/octet-stream",
              size: _e.size,
              url: "",
              file_url: ""
            });
          }, ue.readAsDataURL(_e);
        }
      } catch (Ge) {
        console.error("File upload error:", Ge);
      }
  };
  return {
    uploadedAttachments: n,
    previewModal: s,
    previewFile: i,
    formatFileSize: r,
    isImageAttachment: o,
    getDownloadUrl: a,
    getPreviewUrl: l,
    handleFileSelect: d,
    handleDrop: f,
    handleDragOver: w,
    handleDragLeave: _,
    handlePaste: M,
    uploadFiles: j,
    removeAttachment: async (R) => {
      const W = n.value[R];
      if (W) {
        try {
          let V = W.url;
          if (V.startsWith("/uploads/") ? V = V.substring(9) : V.startsWith("/") && (V = V.substring(1)), Kc(V))
            try {
              V = new URL(V).pathname.replace(/^\/+/, "");
            } catch {
            }
          const Ae = {};
          e.value && (Ae.Authorization = `Bearer ${e.value}`);
          const Be = await fetch(`${oi.API_URL}/files/upload/${V}`, {
            method: "DELETE",
            headers: Ae
          });
          if (Be.ok)
            console.log("File deleted successfully from backend.");
          else {
            const Ke = await Be.json();
            console.error("Failed to delete file:", Ke.detail);
          }
        } catch (V) {
          console.error("Error calling delete API:", V);
        }
        W.url && W.url.startsWith("blob:") && URL.revokeObjectURL(W.url), W.file_url && W.file_url.startsWith("blob:") && URL.revokeObjectURL(W.file_url), n.value.splice(R, 1);
      }
    },
    openPreview: (R) => {
      i.value = R, s.value = !0;
    },
    closePreview: () => {
      s.value = !1, setTimeout(() => {
        i.value = null;
      }, 300);
    },
    openFilePicker: () => {
      var R;
      (R = t.value) == null || R.click();
    },
    isImage: (R) => R.startsWith("image/")
  };
}
const dn = /* @__PURE__ */ Object.create(null);
dn.open = "0";
dn.close = "1";
dn.ping = "2";
dn.pong = "3";
dn.message = "4";
dn.upgrade = "5";
dn.noop = "6";
const $i = /* @__PURE__ */ Object.create(null);
Object.keys(dn).forEach((e) => {
  $i[dn[e]] = e;
});
const ho = { type: "error", data: "parser error" }, Gc = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", Yc = typeof ArrayBuffer == "function", Xc = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer, jo = ({ type: e, data: t }, n, s) => Gc && t instanceof Blob ? n ? s(t) : gl(t, s) : Yc && (t instanceof ArrayBuffer || Xc(t)) ? n ? s(t) : gl(new Blob([t]), s) : s(dn[e] + (t || "")), gl = (e, t) => {
  const n = new FileReader();
  return n.onload = function() {
    const s = n.result.split(",")[1];
    t("b" + (s || ""));
  }, n.readAsDataURL(e);
};
function ml(e) {
  return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
let Wr;
function Kp(e, t) {
  if (Gc && e.data instanceof Blob)
    return e.data.arrayBuffer().then(ml).then(t);
  if (Yc && (e.data instanceof ArrayBuffer || Xc(e.data)))
    return t(ml(e.data));
  jo(e, !1, (n) => {
    Wr || (Wr = new TextEncoder()), t(Wr.encode(n));
  });
}
const _l = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Vs = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let e = 0; e < _l.length; e++)
  Vs[_l.charCodeAt(e)] = e;
const Gp = (e) => {
  let t = e.length * 0.75, n = e.length, s, i = 0, r, o, a, l;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  const d = new ArrayBuffer(t), f = new Uint8Array(d);
  for (s = 0; s < n; s += 4)
    r = Vs[e.charCodeAt(s)], o = Vs[e.charCodeAt(s + 1)], a = Vs[e.charCodeAt(s + 2)], l = Vs[e.charCodeAt(s + 3)], f[i++] = r << 2 | o >> 4, f[i++] = (o & 15) << 4 | a >> 2, f[i++] = (a & 3) << 6 | l & 63;
  return d;
}, Yp = typeof ArrayBuffer == "function", Vo = (e, t) => {
  if (typeof e != "string")
    return {
      type: "message",
      data: Zc(e, t)
    };
  const n = e.charAt(0);
  return n === "b" ? {
    type: "message",
    data: Xp(e.substring(1), t)
  } : $i[n] ? e.length > 1 ? {
    type: $i[n],
    data: e.substring(1)
  } : {
    type: $i[n]
  } : ho;
}, Xp = (e, t) => {
  if (Yp) {
    const n = Gp(e);
    return Zc(n, t);
  } else
    return { base64: !0, data: e };
}, Zc = (e, t) => {
  switch (t) {
    case "blob":
      return e instanceof Blob ? e : new Blob([e]);
    case "arraybuffer":
    default:
      return e instanceof ArrayBuffer ? e : e.buffer;
  }
}, Jc = "", Zp = (e, t) => {
  const n = e.length, s = new Array(n);
  let i = 0;
  e.forEach((r, o) => {
    jo(r, !1, (a) => {
      s[o] = a, ++i === n && t(s.join(Jc));
    });
  });
}, Jp = (e, t) => {
  const n = e.split(Jc), s = [];
  for (let i = 0; i < n.length; i++) {
    const r = Vo(n[i], t);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function Qp() {
  return new TransformStream({
    transform(e, t) {
      Kp(e, (n) => {
        const s = n.length;
        let i;
        if (s < 126)
          i = new Uint8Array(1), new DataView(i.buffer).setUint8(0, s);
        else if (s < 65536) {
          i = new Uint8Array(3);
          const r = new DataView(i.buffer);
          r.setUint8(0, 126), r.setUint16(1, s);
        } else {
          i = new Uint8Array(9);
          const r = new DataView(i.buffer);
          r.setUint8(0, 127), r.setBigUint64(1, BigInt(s));
        }
        e.data && typeof e.data != "string" && (i[0] |= 128), t.enqueue(i), t.enqueue(n);
      });
    }
  });
}
let jr;
function Ei(e) {
  return e.reduce((t, n) => t + n.length, 0);
}
function Ci(e, t) {
  if (e[0].length === t)
    return e.shift();
  const n = new Uint8Array(t);
  let s = 0;
  for (let i = 0; i < t; i++)
    n[i] = e[0][s++], s === e[0].length && (e.shift(), s = 0);
  return e.length && s < e[0].length && (e[0] = e[0].slice(s)), n;
}
function eg(e, t) {
  jr || (jr = new TextDecoder());
  const n = [];
  let s = 0, i = -1, r = !1;
  return new TransformStream({
    transform(o, a) {
      for (n.push(o); ; ) {
        if (s === 0) {
          if (Ei(n) < 1)
            break;
          const l = Ci(n, 1);
          r = (l[0] & 128) === 128, i = l[0] & 127, i < 126 ? s = 3 : i === 126 ? s = 1 : s = 2;
        } else if (s === 1) {
          if (Ei(n) < 2)
            break;
          const l = Ci(n, 2);
          i = new DataView(l.buffer, l.byteOffset, l.length).getUint16(0), s = 3;
        } else if (s === 2) {
          if (Ei(n) < 8)
            break;
          const l = Ci(n, 8), d = new DataView(l.buffer, l.byteOffset, l.length), f = d.getUint32(0);
          if (f > Math.pow(2, 21) - 1) {
            a.enqueue(ho);
            break;
          }
          i = f * Math.pow(2, 32) + d.getUint32(4), s = 3;
        } else {
          if (Ei(n) < i)
            break;
          const l = Ci(n, i);
          a.enqueue(Vo(r ? l : jr.decode(l), t)), s = 0;
        }
        if (i === 0 || i > e) {
          a.enqueue(ho);
          break;
        }
      }
    }
  });
}
const Qc = 4;
function ht(e) {
  if (e) return tg(e);
}
function tg(e) {
  for (var t in ht.prototype)
    e[t] = ht.prototype[t];
  return e;
}
ht.prototype.on = ht.prototype.addEventListener = function(e, t) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e] = this._callbacks["$" + e] || []).push(t), this;
};
ht.prototype.once = function(e, t) {
  function n() {
    this.off(e, n), t.apply(this, arguments);
  }
  return n.fn = t, this.on(e, n), this;
};
ht.prototype.off = ht.prototype.removeListener = ht.prototype.removeAllListeners = ht.prototype.removeEventListener = function(e, t) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0)
    return this._callbacks = {}, this;
  var n = this._callbacks["$" + e];
  if (!n) return this;
  if (arguments.length == 1)
    return delete this._callbacks["$" + e], this;
  for (var s, i = 0; i < n.length; i++)
    if (s = n[i], s === t || s.fn === t) {
      n.splice(i, 1);
      break;
    }
  return n.length === 0 && delete this._callbacks["$" + e], this;
};
ht.prototype.emit = function(e) {
  this._callbacks = this._callbacks || {};
  for (var t = new Array(arguments.length - 1), n = this._callbacks["$" + e], s = 1; s < arguments.length; s++)
    t[s - 1] = arguments[s];
  if (n) {
    n = n.slice(0);
    for (var s = 0, i = n.length; s < i; ++s)
      n[s].apply(this, t);
  }
  return this;
};
ht.prototype.emitReserved = ht.prototype.emit;
ht.prototype.listeners = function(e) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + e] || [];
};
ht.prototype.hasListeners = function(e) {
  return !!this.listeners(e).length;
};
const pr = typeof Promise == "function" && typeof Promise.resolve == "function" ? (t) => Promise.resolve().then(t) : (t, n) => n(t, 0), Ht = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), ng = "arraybuffer";
function eu(e, ...t) {
  return t.reduce((n, s) => (e.hasOwnProperty(s) && (n[s] = e[s]), n), {});
}
const sg = Ht.setTimeout, ig = Ht.clearTimeout;
function gr(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = sg.bind(Ht), e.clearTimeoutFn = ig.bind(Ht)) : (e.setTimeoutFn = Ht.setTimeout.bind(Ht), e.clearTimeoutFn = Ht.clearTimeout.bind(Ht));
}
const rg = 1.33;
function og(e) {
  return typeof e == "string" ? ag(e) : Math.ceil((e.byteLength || e.size) * rg);
}
function ag(e) {
  let t = 0, n = 0;
  for (let s = 0, i = e.length; s < i; s++)
    t = e.charCodeAt(s), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (s++, n += 4);
  return n;
}
function tu() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function lg(e) {
  let t = "";
  for (let n in e)
    e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t;
}
function cg(e) {
  let t = {}, n = e.split("&");
  for (let s = 0, i = n.length; s < i; s++) {
    let r = n[s].split("=");
    t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
  }
  return t;
}
class ug extends Error {
  constructor(t, n, s) {
    super(t), this.description = n, this.context = s, this.type = "TransportError";
  }
}
class Ko extends ht {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(t) {
    super(), this.writable = !1, gr(this, t), this.opts = t, this.query = t.query, this.socket = t.socket, this.supportsBinary = !t.forceBase64;
  }
  /**
   * Emits an error.
   *
   * @param {String} reason
   * @param description
   * @param context - the error context
   * @return {Transport} for chaining
   * @protected
   */
  onError(t, n, s) {
    return super.emitReserved("error", new ug(t, n, s)), this;
  }
  /**
   * Opens the transport.
   */
  open() {
    return this.readyState = "opening", this.doOpen(), this;
  }
  /**
   * Closes the transport.
   */
  close() {
    return (this.readyState === "opening" || this.readyState === "open") && (this.doClose(), this.onClose()), this;
  }
  /**
   * Sends multiple packets.
   *
   * @param {Array} packets
   */
  send(t) {
    this.readyState === "open" && this.write(t);
  }
  /**
   * Called upon open
   *
   * @protected
   */
  onOpen() {
    this.readyState = "open", this.writable = !0, super.emitReserved("open");
  }
  /**
   * Called with data.
   *
   * @param {String} data
   * @protected
   */
  onData(t) {
    const n = Vo(t, this.socket.binaryType);
    this.onPacket(n);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(t) {
    super.emitReserved("packet", t);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(t) {
    this.readyState = "closed", super.emitReserved("close", t);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(t) {
  }
  createUri(t, n = {}) {
    return t + "://" + this._hostname() + this._port() + this.opts.path + this._query(n);
  }
  _hostname() {
    const t = this.opts.hostname;
    return t.indexOf(":") === -1 ? t : "[" + t + "]";
  }
  _port() {
    return this.opts.port && (this.opts.secure && +(this.opts.port !== 443) || !this.opts.secure && Number(this.opts.port) !== 80) ? ":" + this.opts.port : "";
  }
  _query(t) {
    const n = lg(t);
    return n.length ? "?" + n : "";
  }
}
class fg extends Ko {
  constructor() {
    super(...arguments), this._polling = !1;
  }
  get name() {
    return "polling";
  }
  /**
   * Opens the socket (triggers polling). We write a PING message to determine
   * when the transport is open.
   *
   * @protected
   */
  doOpen() {
    this._poll();
  }
  /**
   * Pauses polling.
   *
   * @param {Function} onPause - callback upon buffers are flushed and transport is paused
   * @package
   */
  pause(t) {
    this.readyState = "pausing";
    const n = () => {
      this.readyState = "paused", t();
    };
    if (this._polling || !this.writable) {
      let s = 0;
      this._polling && (s++, this.once("pollComplete", function() {
        --s || n();
      })), this.writable || (s++, this.once("drain", function() {
        --s || n();
      }));
    } else
      n();
  }
  /**
   * Starts polling cycle.
   *
   * @private
   */
  _poll() {
    this._polling = !0, this.doPoll(), this.emitReserved("poll");
  }
  /**
   * Overloads onData to detect payloads.
   *
   * @protected
   */
  onData(t) {
    const n = (s) => {
      if (this.readyState === "opening" && s.type === "open" && this.onOpen(), s.type === "close")
        return this.onClose({ description: "transport closed by the server" }), !1;
      this.onPacket(s);
    };
    Jp(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const t = () => {
      this.write([{ type: "close" }]);
    };
    this.readyState === "open" ? t() : this.once("open", t);
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(t) {
    this.writable = !1, Zp(t, (n) => {
      this.doWrite(n, () => {
        this.writable = !0, this.emitReserved("drain");
      });
    });
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const t = this.opts.secure ? "https" : "http", n = this.query || {};
    return this.opts.timestampRequests !== !1 && (n[this.opts.timestampParam] = tu()), !this.supportsBinary && !n.sid && (n.b64 = 1), this.createUri(t, n);
  }
}
let nu = !1;
try {
  nu = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const hg = nu;
function dg() {
}
class pg extends fg {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(t) {
    if (super(t), typeof location < "u") {
      const n = location.protocol === "https:";
      let s = location.port;
      s || (s = n ? "443" : "80"), this.xd = typeof location < "u" && t.hostname !== location.hostname || s !== t.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data to send.
   * @param {Function} called upon flush.
   * @private
   */
  doWrite(t, n) {
    const s = this.request({
      method: "POST",
      data: t
    });
    s.on("success", n), s.on("error", (i, r) => {
      this.onError("xhr post error", i, r);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const t = this.request();
    t.on("data", this.onData.bind(this)), t.on("error", (n, s) => {
      this.onError("xhr poll error", n, s);
    }), this.pollXhr = t;
  }
}
class fn extends ht {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(t, n, s) {
    super(), this.createRequest = t, gr(this, s), this._opts = s, this._method = s.method || "GET", this._uri = n, this._data = s.data !== void 0 ? s.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var t;
    const n = eu(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    n.xdomain = !!this._opts.xd;
    const s = this._xhr = this.createRequest(n);
    try {
      s.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          s.setDisableHeaderCheck && s.setDisableHeaderCheck(!0);
          for (let i in this._opts.extraHeaders)
            this._opts.extraHeaders.hasOwnProperty(i) && s.setRequestHeader(i, this._opts.extraHeaders[i]);
        }
      } catch {
      }
      if (this._method === "POST")
        try {
          s.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch {
        }
      try {
        s.setRequestHeader("Accept", "*/*");
      } catch {
      }
      (t = this._opts.cookieJar) === null || t === void 0 || t.addCookies(s), "withCredentials" in s && (s.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (s.timeout = this._opts.requestTimeout), s.onreadystatechange = () => {
        var i;
        s.readyState === 3 && ((i = this._opts.cookieJar) === null || i === void 0 || i.parseCookies(
          // @ts-ignore
          s.getResponseHeader("set-cookie")
        )), s.readyState === 4 && (s.status === 200 || s.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof s.status == "number" ? s.status : 0);
        }, 0));
      }, s.send(this._data);
    } catch (i) {
      this.setTimeoutFn(() => {
        this._onError(i);
      }, 0);
      return;
    }
    typeof document < "u" && (this._index = fn.requestsCount++, fn.requests[this._index] = this);
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(t) {
    this.emitReserved("error", t, this._xhr), this._cleanup(!0);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(t) {
    if (!(typeof this._xhr > "u" || this._xhr === null)) {
      if (this._xhr.onreadystatechange = dg, t)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete fn.requests[this._index], this._xhr = null;
    }
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const t = this._xhr.responseText;
    t !== null && (this.emitReserved("data", t), this.emitReserved("success"), this._cleanup());
  }
  /**
   * Aborts the request.
   *
   * @package
   */
  abort() {
    this._cleanup();
  }
}
fn.requestsCount = 0;
fn.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", yl);
  else if (typeof addEventListener == "function") {
    const e = "onpagehide" in Ht ? "pagehide" : "unload";
    addEventListener(e, yl, !1);
  }
}
function yl() {
  for (let e in fn.requests)
    fn.requests.hasOwnProperty(e) && fn.requests[e].abort();
}
const gg = function() {
  const e = su({
    xdomain: !1
  });
  return e && e.responseType !== null;
}();
class mg extends pg {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = gg && !n;
  }
  request(t = {}) {
    return Object.assign(t, { xd: this.xd }, this.opts), new fn(su, this.uri(), t);
  }
}
function su(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || hg))
      return new XMLHttpRequest();
  } catch {
  }
  if (!t)
    try {
      return new Ht[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const iu = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class _g extends Ko {
  get name() {
    return "websocket";
  }
  doOpen() {
    const t = this.uri(), n = this.opts.protocols, s = iu ? {} : eu(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (s.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(t, n, s);
    } catch (i) {
      return this.emitReserved("error", i);
    }
    this.ws.binaryType = this.socket.binaryType, this.addEventListeners();
  }
  /**
   * Adds event listeners to the socket
   *
   * @private
   */
  addEventListeners() {
    this.ws.onopen = () => {
      this.opts.autoUnref && this.ws._socket.unref(), this.onOpen();
    }, this.ws.onclose = (t) => this.onClose({
      description: "websocket connection closed",
      context: t
    }), this.ws.onmessage = (t) => this.onData(t.data), this.ws.onerror = (t) => this.onError("websocket error", t);
  }
  write(t) {
    this.writable = !1;
    for (let n = 0; n < t.length; n++) {
      const s = t[n], i = n === t.length - 1;
      jo(s, this.supportsBinary, (r) => {
        try {
          this.doWrite(s, r);
        } catch {
        }
        i && pr(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    typeof this.ws < "u" && (this.ws.onerror = () => {
    }, this.ws.close(), this.ws = null);
  }
  /**
   * Generates uri for connection.
   *
   * @private
   */
  uri() {
    const t = this.opts.secure ? "wss" : "ws", n = this.query || {};
    return this.opts.timestampRequests && (n[this.opts.timestampParam] = tu()), this.supportsBinary || (n.b64 = 1), this.createUri(t, n);
  }
}
const Vr = Ht.WebSocket || Ht.MozWebSocket;
class yg extends _g {
  createSocket(t, n, s) {
    return iu ? new Vr(t, n, s) : n ? new Vr(t, n) : new Vr(t);
  }
  doWrite(t, n) {
    this.ws.send(n);
  }
}
class vg extends Ko {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (t) {
      return this.emitReserved("error", t);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((t) => {
      this.onError("webtransport error", t);
    }), this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((t) => {
        const n = eg(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = t.readable.pipeThrough(n).getReader(), i = Qp();
        i.readable.pipeTo(t.writable), this._writer = i.writable.getWriter();
        const r = () => {
          s.read().then(({ done: a, value: l }) => {
            a || (this.onPacket(l), r());
          }).catch((a) => {
          });
        };
        r();
        const o = { type: "open" };
        this.query.sid && (o.data = `{"sid":"${this.query.sid}"}`), this._writer.write(o).then(() => this.onOpen());
      });
    });
  }
  write(t) {
    this.writable = !1;
    for (let n = 0; n < t.length; n++) {
      const s = t[n], i = n === t.length - 1;
      this._writer.write(s).then(() => {
        i && pr(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    var t;
    (t = this._transport) === null || t === void 0 || t.close();
  }
}
const bg = {
  websocket: yg,
  webtransport: vg,
  polling: mg
}, wg = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, kg = [
  "source",
  "protocol",
  "authority",
  "userInfo",
  "user",
  "password",
  "host",
  "port",
  "relative",
  "path",
  "directory",
  "file",
  "query",
  "anchor"
];
function po(e) {
  if (e.length > 8e3)
    throw "URI too long";
  const t = e, n = e.indexOf("["), s = e.indexOf("]");
  n != -1 && s != -1 && (e = e.substring(0, n) + e.substring(n, s).replace(/:/g, ";") + e.substring(s, e.length));
  let i = wg.exec(e || ""), r = {}, o = 14;
  for (; o--; )
    r[kg[o]] = i[o] || "";
  return n != -1 && s != -1 && (r.source = t, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = xg(r, r.path), r.queryKey = Ag(r, r.query), r;
}
function xg(e, t) {
  const n = /\/{2,9}/g, s = t.replace(n, "/").split("/");
  return (t.slice(0, 1) == "/" || t.length === 0) && s.splice(0, 1), t.slice(-1) == "/" && s.splice(s.length - 1, 1), s;
}
function Ag(e, t) {
  const n = {};
  return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(s, i, r) {
    i && (n[i] = r);
  }), n;
}
const go = typeof addEventListener == "function" && typeof removeEventListener == "function", Bi = [];
go && addEventListener("offline", () => {
  Bi.forEach((e) => e());
}, !1);
class Dn extends ht {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(t, n) {
    if (super(), this.binaryType = ng, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
      const s = po(t);
      n.hostname = s.host, n.secure = s.protocol === "https" || s.protocol === "wss", n.port = s.port, s.query && (n.query = s.query);
    } else n.host && (n.hostname = po(n.host).host);
    gr(this, n), this.secure = n.secure != null ? n.secure : typeof location < "u" && location.protocol === "https:", n.hostname && !n.port && (n.port = this.secure ? "443" : "80"), this.hostname = n.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = n.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), this.transports = [], this._transportsByName = {}, n.transports.forEach((s) => {
      const i = s.prototype.name;
      this.transports.push(i), this._transportsByName[i] = s;
    }), this.opts = Object.assign({
      path: "/engine.io",
      agent: !1,
      withCredentials: !1,
      upgrade: !0,
      timestampParam: "t",
      rememberUpgrade: !1,
      addTrailingSlash: !0,
      rejectUnauthorized: !0,
      perMessageDeflate: {
        threshold: 1024
      },
      transportOptions: {},
      closeOnBeforeunload: !1
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = cg(this.opts.query)), go && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, Bi.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(t) {
    const n = Object.assign({}, this.opts.query);
    n.EIO = Qc, n.transport = t, this.id && (n.sid = this.id);
    const s = Object.assign({}, this.opts, {
      query: n,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[t]);
    return new this._transportsByName[t](s);
  }
  /**
   * Initializes transport to use and starts probe.
   *
   * @private
   */
  _open() {
    if (this.transports.length === 0) {
      this.setTimeoutFn(() => {
        this.emitReserved("error", "No transports available");
      }, 0);
      return;
    }
    const t = this.opts.rememberUpgrade && Dn.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const n = this.createTransport(t);
    n.open(), this.setTransport(n);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(t) {
    this.transport && this.transport.removeAllListeners(), this.transport = t, t.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (n) => this._onClose("transport close", n));
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    this.readyState = "open", Dn.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush();
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(t) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing")
      switch (this.emitReserved("packet", t), this.emitReserved("heartbeat"), t.type) {
        case "open":
          this.onHandshake(JSON.parse(t.data));
          break;
        case "ping":
          this._sendPacket("pong"), this.emitReserved("ping"), this.emitReserved("pong"), this._resetPingTimeout();
          break;
        case "error":
          const n = new Error("server error");
          n.code = t.data, this._onError(n);
          break;
        case "message":
          this.emitReserved("data", t.data), this.emitReserved("message", t.data);
          break;
      }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(t) {
    this.emitReserved("handshake", t), this.id = t.sid, this.transport.query.sid = t.sid, this._pingInterval = t.pingInterval, this._pingTimeout = t.pingTimeout, this._maxPayload = t.maxPayload, this.onOpen(), this.readyState !== "closed" && this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const t = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + t, this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, t), this.opts.autoUnref && this._pingTimeoutTimer.unref();
  }
  /**
   * Called on `drain` event
   *
   * @private
   */
  _onDrain() {
    this.writeBuffer.splice(0, this._prevBufferLen), this._prevBufferLen = 0, this.writeBuffer.length === 0 ? this.emitReserved("drain") : this.flush();
  }
  /**
   * Flush write buffers.
   *
   * @private
   */
  flush() {
    if (this.readyState !== "closed" && this.transport.writable && !this.upgrading && this.writeBuffer.length) {
      const t = this._getWritablePackets();
      this.transport.send(t), this._prevBufferLen = t.length, this.emitReserved("flush");
    }
  }
  /**
   * Ensure the encoded size of the writeBuffer is below the maxPayload value sent by the server (only for HTTP
   * long-polling)
   *
   * @private
   */
  _getWritablePackets() {
    if (!(this._maxPayload && this.transport.name === "polling" && this.writeBuffer.length > 1))
      return this.writeBuffer;
    let n = 1;
    for (let s = 0; s < this.writeBuffer.length; s++) {
      const i = this.writeBuffer[s].data;
      if (i && (n += og(i)), s > 0 && n > this._maxPayload)
        return this.writeBuffer.slice(0, s);
      n += 2;
    }
    return this.writeBuffer;
  }
  /**
   * Checks whether the heartbeat timer has expired but the socket has not yet been notified.
   *
   * Note: this method is private for now because it does not really fit the WebSocket API, but if we put it in the
   * `write()` method then the message would not be buffered by the Socket.IO client.
   *
   * @return {boolean}
   * @private
   */
  /* private */
  _hasPingExpired() {
    if (!this._pingTimeoutTime)
      return !0;
    const t = Date.now() > this._pingTimeoutTime;
    return t && (this._pingTimeoutTime = 0, pr(() => {
      this._onClose("ping timeout");
    }, this.setTimeoutFn)), t;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(t, n, s) {
    return this._sendPacket("message", t, n, s), this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(t, n, s) {
    return this._sendPacket("message", t, n, s), this;
  }
  /**
   * Sends a packet.
   *
   * @param {String} type: packet type.
   * @param {String} data.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @private
   */
  _sendPacket(t, n, s, i) {
    if (typeof n == "function" && (i = n, n = void 0), typeof s == "function" && (i = s, s = null), this.readyState === "closing" || this.readyState === "closed")
      return;
    s = s || {}, s.compress = s.compress !== !1;
    const r = {
      type: t,
      data: n,
      options: s
    };
    this.emitReserved("packetCreate", r), this.writeBuffer.push(r), i && this.once("flush", i), this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const t = () => {
      this._onClose("forced close"), this.transport.close();
    }, n = () => {
      this.off("upgrade", n), this.off("upgradeError", n), t();
    }, s = () => {
      this.once("upgrade", n), this.once("upgradeError", n);
    };
    return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
      this.upgrading ? s() : t();
    }) : this.upgrading ? s() : t()), this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(t) {
    if (Dn.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
      return this.transports.shift(), this._open();
    this.emitReserved("error", t), this._onClose("transport error", t);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(t, n) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), go && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const s = Bi.indexOf(this._offlineEventListener);
        s !== -1 && Bi.splice(s, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", t, n), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
}
Dn.protocol = Qc;
class Tg extends Dn {
  constructor() {
    super(...arguments), this._upgrades = [];
  }
  onOpen() {
    if (super.onOpen(), this.readyState === "open" && this.opts.upgrade)
      for (let t = 0; t < this._upgrades.length; t++)
        this._probe(this._upgrades[t]);
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(t) {
    let n = this.createTransport(t), s = !1;
    Dn.priorWebsocketSuccess = !1;
    const i = () => {
      s || (n.send([{ type: "ping", data: "probe" }]), n.once("packet", (w) => {
        if (!s)
          if (w.type === "pong" && w.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", n), !n)
              return;
            Dn.priorWebsocketSuccess = n.name === "websocket", this.transport.pause(() => {
              s || this.readyState !== "closed" && (f(), this.setTransport(n), n.send([{ type: "upgrade" }]), this.emitReserved("upgrade", n), n = null, this.upgrading = !1, this.flush());
            });
          } else {
            const _ = new Error("probe error");
            _.transport = n.name, this.emitReserved("upgradeError", _);
          }
      }));
    };
    function r() {
      s || (s = !0, f(), n.close(), n = null);
    }
    const o = (w) => {
      const _ = new Error("probe error: " + w);
      _.transport = n.name, r(), this.emitReserved("upgradeError", _);
    };
    function a() {
      o("transport closed");
    }
    function l() {
      o("socket closed");
    }
    function d(w) {
      n && w.name !== n.name && r();
    }
    const f = () => {
      n.removeListener("open", i), n.removeListener("error", o), n.removeListener("close", a), this.off("close", l), this.off("upgrading", d);
    };
    n.once("open", i), n.once("error", o), n.once("close", a), this.once("close", l), this.once("upgrading", d), this._upgrades.indexOf("webtransport") !== -1 && t !== "webtransport" ? this.setTimeoutFn(() => {
      s || n.open();
    }, 200) : n.open();
  }
  onHandshake(t) {
    this._upgrades = this._filterUpgrades(t.upgrades), super.onHandshake(t);
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(t) {
    const n = [];
    for (let s = 0; s < t.length; s++)
      ~this.transports.indexOf(t[s]) && n.push(t[s]);
    return n;
  }
}
let Sg = class extends Tg {
  constructor(t, n = {}) {
    const s = typeof t == "object" ? t : n;
    (!s.transports || s.transports && typeof s.transports[0] == "string") && (s.transports = (s.transports || ["polling", "websocket", "webtransport"]).map((i) => bg[i]).filter((i) => !!i)), super(t, s);
  }
};
function Eg(e, t = "", n) {
  let s = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), s = po(e)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + t, s.href = s.protocol + "://" + r + (n && n.port === s.port ? "" : ":" + s.port), s;
}
const Cg = typeof ArrayBuffer == "function", Rg = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer, ru = Object.prototype.toString, Ig = typeof Blob == "function" || typeof Blob < "u" && ru.call(Blob) === "[object BlobConstructor]", Lg = typeof File == "function" || typeof File < "u" && ru.call(File) === "[object FileConstructor]";
function Go(e) {
  return Cg && (e instanceof ArrayBuffer || Rg(e)) || Ig && e instanceof Blob || Lg && e instanceof File;
}
function Ui(e, t) {
  if (!e || typeof e != "object")
    return !1;
  if (Array.isArray(e)) {
    for (let n = 0, s = e.length; n < s; n++)
      if (Ui(e[n]))
        return !0;
    return !1;
  }
  if (Go(e))
    return !0;
  if (e.toJSON && typeof e.toJSON == "function" && arguments.length === 1)
    return Ui(e.toJSON(), !0);
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && Ui(e[n]))
      return !0;
  return !1;
}
function Og(e) {
  const t = [], n = e.data, s = e;
  return s.data = mo(n, t), s.attachments = t.length, { packet: s, buffers: t };
}
function mo(e, t) {
  if (!e)
    return e;
  if (Go(e)) {
    const n = { _placeholder: !0, num: t.length };
    return t.push(e), n;
  } else if (Array.isArray(e)) {
    const n = new Array(e.length);
    for (let s = 0; s < e.length; s++)
      n[s] = mo(e[s], t);
    return n;
  } else if (typeof e == "object" && !(e instanceof Date)) {
    const n = {};
    for (const s in e)
      Object.prototype.hasOwnProperty.call(e, s) && (n[s] = mo(e[s], t));
    return n;
  }
  return e;
}
function Ng(e, t) {
  return e.data = _o(e.data, t), delete e.attachments, e;
}
function _o(e, t) {
  if (!e)
    return e;
  if (e && e._placeholder === !0) {
    if (typeof e.num == "number" && e.num >= 0 && e.num < t.length)
      return t[e.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(e))
    for (let n = 0; n < e.length; n++)
      e[n] = _o(e[n], t);
  else if (typeof e == "object")
    for (const n in e)
      Object.prototype.hasOwnProperty.call(e, n) && (e[n] = _o(e[n], t));
  return e;
}
const Pg = [
  "connect",
  "connect_error",
  "disconnect",
  "disconnecting",
  "newListener",
  "removeListener"
  // used by the Node.js EventEmitter
];
var Oe;
(function(e) {
  e[e.CONNECT = 0] = "CONNECT", e[e.DISCONNECT = 1] = "DISCONNECT", e[e.EVENT = 2] = "EVENT", e[e.ACK = 3] = "ACK", e[e.CONNECT_ERROR = 4] = "CONNECT_ERROR", e[e.BINARY_EVENT = 5] = "BINARY_EVENT", e[e.BINARY_ACK = 6] = "BINARY_ACK";
})(Oe || (Oe = {}));
class Mg {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(t) {
    this.replacer = t;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(t) {
    return (t.type === Oe.EVENT || t.type === Oe.ACK) && Ui(t) ? this.encodeAsBinary({
      type: t.type === Oe.EVENT ? Oe.BINARY_EVENT : Oe.BINARY_ACK,
      nsp: t.nsp,
      data: t.data,
      id: t.id
    }) : [this.encodeAsString(t)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(t) {
    let n = "" + t.type;
    return (t.type === Oe.BINARY_EVENT || t.type === Oe.BINARY_ACK) && (n += t.attachments + "-"), t.nsp && t.nsp !== "/" && (n += t.nsp + ","), t.id != null && (n += t.id), t.data != null && (n += JSON.stringify(t.data, this.replacer)), n;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(t) {
    const n = Og(t), s = this.encodeAsString(n.packet), i = n.buffers;
    return i.unshift(s), i;
  }
}
function vl(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
class Yo extends ht {
  /**
   * Decoder constructor
   *
   * @param {function} reviver - custom reviver to pass down to JSON.stringify
   */
  constructor(t) {
    super(), this.reviver = t;
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(t) {
    let n;
    if (typeof t == "string") {
      if (this.reconstructor)
        throw new Error("got plaintext data when reconstructing a packet");
      n = this.decodeString(t);
      const s = n.type === Oe.BINARY_EVENT;
      s || n.type === Oe.BINARY_ACK ? (n.type = s ? Oe.EVENT : Oe.ACK, this.reconstructor = new Dg(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n);
    } else if (Go(t) || t.base64)
      if (this.reconstructor)
        n = this.reconstructor.takeBinaryData(t), n && (this.reconstructor = null, super.emitReserved("decoded", n));
      else
        throw new Error("got binary data when not reconstructing a packet");
    else
      throw new Error("Unknown type: " + t);
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(t) {
    let n = 0;
    const s = {
      type: Number(t.charAt(0))
    };
    if (Oe[s.type] === void 0)
      throw new Error("unknown packet type " + s.type);
    if (s.type === Oe.BINARY_EVENT || s.type === Oe.BINARY_ACK) {
      const r = n + 1;
      for (; t.charAt(++n) !== "-" && n != t.length; )
        ;
      const o = t.substring(r, n);
      if (o != Number(o) || t.charAt(n) !== "-")
        throw new Error("Illegal attachments");
      s.attachments = Number(o);
    }
    if (t.charAt(n + 1) === "/") {
      const r = n + 1;
      for (; ++n && !(t.charAt(n) === "," || n === t.length); )
        ;
      s.nsp = t.substring(r, n);
    } else
      s.nsp = "/";
    const i = t.charAt(n + 1);
    if (i !== "" && Number(i) == i) {
      const r = n + 1;
      for (; ++n; ) {
        const o = t.charAt(n);
        if (o == null || Number(o) != o) {
          --n;
          break;
        }
        if (n === t.length)
          break;
      }
      s.id = Number(t.substring(r, n + 1));
    }
    if (t.charAt(++n)) {
      const r = this.tryParse(t.substr(n));
      if (Yo.isPayloadValid(s.type, r))
        s.data = r;
      else
        throw new Error("invalid payload");
    }
    return s;
  }
  tryParse(t) {
    try {
      return JSON.parse(t, this.reviver);
    } catch {
      return !1;
    }
  }
  static isPayloadValid(t, n) {
    switch (t) {
      case Oe.CONNECT:
        return vl(n);
      case Oe.DISCONNECT:
        return n === void 0;
      case Oe.CONNECT_ERROR:
        return typeof n == "string" || vl(n);
      case Oe.EVENT:
      case Oe.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && Pg.indexOf(n[0]) === -1);
      case Oe.ACK:
      case Oe.BINARY_ACK:
        return Array.isArray(n);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    this.reconstructor && (this.reconstructor.finishedReconstruction(), this.reconstructor = null);
  }
}
class Dg {
  constructor(t) {
    this.packet = t, this.buffers = [], this.reconPack = t;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(t) {
    if (this.buffers.push(t), this.buffers.length === this.reconPack.attachments) {
      const n = Ng(this.reconPack, this.buffers);
      return this.finishedReconstruction(), n;
    }
    return null;
  }
  /**
   * Cleans up binary packet reconstruction variables.
   */
  finishedReconstruction() {
    this.reconPack = null, this.buffers = [];
  }
}
const Fg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Yo,
  Encoder: Mg,
  get PacketType() {
    return Oe;
  }
}, Symbol.toStringTag, { value: "Module" }));
function en(e, t, n) {
  return e.on(t, n), function() {
    e.off(t, n);
  };
}
const $g = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class ou extends ht {
  /**
   * `Socket` constructor.
   */
  constructor(t, n, s) {
    super(), this.connected = !1, this.recovered = !1, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = t, this.nsp = n, s && s.auth && (this.auth = s.auth), this._opts = Object.assign({}, s), this.io._autoConnect && this.open();
  }
  /**
   * Whether the socket is currently disconnected
   *
   * @example
   * const socket = io();
   *
   * socket.on("connect", () => {
   *   console.log(socket.disconnected); // false
   * });
   *
   * socket.on("disconnect", () => {
   *   console.log(socket.disconnected); // true
   * });
   */
  get disconnected() {
    return !this.connected;
  }
  /**
   * Subscribe to open, close and packet events
   *
   * @private
   */
  subEvents() {
    if (this.subs)
      return;
    const t = this.io;
    this.subs = [
      en(t, "open", this.onopen.bind(this)),
      en(t, "packet", this.onpacket.bind(this)),
      en(t, "error", this.onerror.bind(this)),
      en(t, "close", this.onclose.bind(this))
    ];
  }
  /**
   * Whether the Socket will try to reconnect when its Manager connects or reconnects.
   *
   * @example
   * const socket = io();
   *
   * console.log(socket.active); // true
   *
   * socket.on("disconnect", (reason) => {
   *   if (reason === "io server disconnect") {
   *     // the disconnection was initiated by the server, you need to manually reconnect
   *     console.log(socket.active); // false
   *   }
   *   // else the socket will automatically try to reconnect
   *   console.log(socket.active); // true
   * });
   */
  get active() {
    return !!this.subs;
  }
  /**
   * "Opens" the socket.
   *
   * @example
   * const socket = io({
   *   autoConnect: false
   * });
   *
   * socket.connect();
   */
  connect() {
    return this.connected ? this : (this.subEvents(), this.io._reconnecting || this.io.open(), this.io._readyState === "open" && this.onopen(), this);
  }
  /**
   * Alias for {@link connect()}.
   */
  open() {
    return this.connect();
  }
  /**
   * Sends a `message` event.
   *
   * This method mimics the WebSocket.send() method.
   *
   * @see https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/send
   *
   * @example
   * socket.send("hello");
   *
   * // this is equivalent to
   * socket.emit("message", "hello");
   *
   * @return self
   */
  send(...t) {
    return t.unshift("message"), this.emit.apply(this, t), this;
  }
  /**
   * Override `emit`.
   * If the event is in `events`, it's emitted normally.
   *
   * @example
   * socket.emit("hello", "world");
   *
   * // all serializable datastructures are supported (no need to call JSON.stringify)
   * socket.emit("hello", 1, "2", { 3: ["4"], 5: Uint8Array.from([6]) });
   *
   * // with an acknowledgement from the server
   * socket.emit("hello", "world", (val) => {
   *   // ...
   * });
   *
   * @return self
   */
  emit(t, ...n) {
    var s, i, r;
    if ($g.hasOwnProperty(t))
      throw new Error('"' + t.toString() + '" is a reserved event name');
    if (n.unshift(t), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(n), this;
    const o = {
      type: Oe.EVENT,
      data: n
    };
    if (o.options = {}, o.options.compress = this.flags.compress !== !1, typeof n[n.length - 1] == "function") {
      const f = this.ids++, w = n.pop();
      this._registerAckCallback(f, w), o.id = f;
    }
    const a = (i = (s = this.io.engine) === null || s === void 0 ? void 0 : s.transport) === null || i === void 0 ? void 0 : i.writable, l = this.connected && !(!((r = this.io.engine) === null || r === void 0) && r._hasPingExpired());
    return this.flags.volatile && !a || (l ? (this.notifyOutgoingListeners(o), this.packet(o)) : this.sendBuffer.push(o)), this.flags = {}, this;
  }
  /**
   * @private
   */
  _registerAckCallback(t, n) {
    var s;
    const i = (s = this.flags.timeout) !== null && s !== void 0 ? s : this._opts.ackTimeout;
    if (i === void 0) {
      this.acks[t] = n;
      return;
    }
    const r = this.io.setTimeoutFn(() => {
      delete this.acks[t];
      for (let a = 0; a < this.sendBuffer.length; a++)
        this.sendBuffer[a].id === t && this.sendBuffer.splice(a, 1);
      n.call(this, new Error("operation has timed out"));
    }, i), o = (...a) => {
      this.io.clearTimeoutFn(r), n.apply(this, a);
    };
    o.withError = !0, this.acks[t] = o;
  }
  /**
   * Emits an event and waits for an acknowledgement
   *
   * @example
   * // without timeout
   * const response = await socket.emitWithAck("hello", "world");
   *
   * // with a specific timeout
   * try {
   *   const response = await socket.timeout(1000).emitWithAck("hello", "world");
   * } catch (err) {
   *   // the server did not acknowledge the event in the given delay
   * }
   *
   * @return a Promise that will be fulfilled when the server acknowledges the event
   */
  emitWithAck(t, ...n) {
    return new Promise((s, i) => {
      const r = (o, a) => o ? i(o) : s(a);
      r.withError = !0, n.push(r), this.emit(t, ...n);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(t) {
    let n;
    typeof t[t.length - 1] == "function" && (n = t.pop());
    const s = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: !1,
      args: t,
      flags: Object.assign({ fromQueue: !0 }, this.flags)
    };
    t.push((i, ...r) => s !== this._queue[0] ? void 0 : (i !== null ? s.tryCount > this._opts.retries && (this._queue.shift(), n && n(i)) : (this._queue.shift(), n && n(null, ...r)), s.pending = !1, this._drainQueue())), this._queue.push(s), this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(t = !1) {
    if (!this.connected || this._queue.length === 0)
      return;
    const n = this._queue[0];
    n.pending && !t || (n.pending = !0, n.tryCount++, this.flags = n.flags, this.emit.apply(this, n.args));
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(t) {
    t.nsp = this.nsp, this.io._packet(t);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    typeof this.auth == "function" ? this.auth((t) => {
      this._sendConnectPacket(t);
    }) : this._sendConnectPacket(this.auth);
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(t) {
    this.packet({
      type: Oe.CONNECT,
      data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, t) : t
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(t) {
    this.connected || this.emitReserved("connect_error", t);
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(t, n) {
    this.connected = !1, delete this.id, this.emitReserved("disconnect", t, n), this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((t) => {
      if (!this.sendBuffer.some((s) => String(s.id) === t)) {
        const s = this.acks[t];
        delete this.acks[t], s.withError && s.call(this, new Error("socket has been disconnected"));
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(t) {
    if (t.nsp === this.nsp)
      switch (t.type) {
        case Oe.CONNECT:
          t.data && t.data.sid ? this.onconnect(t.data.sid, t.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case Oe.EVENT:
        case Oe.BINARY_EVENT:
          this.onevent(t);
          break;
        case Oe.ACK:
        case Oe.BINARY_ACK:
          this.onack(t);
          break;
        case Oe.DISCONNECT:
          this.ondisconnect();
          break;
        case Oe.CONNECT_ERROR:
          this.destroy();
          const s = new Error(t.data.message);
          s.data = t.data.data, this.emitReserved("connect_error", s);
          break;
      }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(t) {
    const n = t.data || [];
    t.id != null && n.push(this.ack(t.id)), this.connected ? this.emitEvent(n) : this.receiveBuffer.push(Object.freeze(n));
  }
  emitEvent(t) {
    if (this._anyListeners && this._anyListeners.length) {
      const n = this._anyListeners.slice();
      for (const s of n)
        s.apply(this, t);
    }
    super.emit.apply(this, t), this._pid && t.length && typeof t[t.length - 1] == "string" && (this._lastOffset = t[t.length - 1]);
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(t) {
    const n = this;
    let s = !1;
    return function(...i) {
      s || (s = !0, n.packet({
        type: Oe.ACK,
        id: t,
        data: i
      }));
    };
  }
  /**
   * Called upon a server acknowledgement.
   *
   * @param packet
   * @private
   */
  onack(t) {
    const n = this.acks[t.id];
    typeof n == "function" && (delete this.acks[t.id], n.withError && t.data.unshift(null), n.apply(this, t.data));
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(t, n) {
    this.id = t, this.recovered = n && this._pid === n, this._pid = n, this.connected = !0, this.emitBuffered(), this.emitReserved("connect"), this._drainQueue(!0);
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((t) => this.emitEvent(t)), this.receiveBuffer = [], this.sendBuffer.forEach((t) => {
      this.notifyOutgoingListeners(t), this.packet(t);
    }), this.sendBuffer = [];
  }
  /**
   * Called upon server disconnect.
   *
   * @private
   */
  ondisconnect() {
    this.destroy(), this.onclose("io server disconnect");
  }
  /**
   * Called upon forced client/server side disconnections,
   * this method ensures the manager stops tracking us and
   * that reconnections don't get triggered for this.
   *
   * @private
   */
  destroy() {
    this.subs && (this.subs.forEach((t) => t()), this.subs = void 0), this.io._destroy(this);
  }
  /**
   * Disconnects the socket manually. In that case, the socket will not try to reconnect.
   *
   * If this is the last active Socket instance of the {@link Manager}, the low-level connection will be closed.
   *
   * @example
   * const socket = io();
   *
   * socket.on("disconnect", (reason) => {
   *   // console.log(reason); prints "io client disconnect"
   * });
   *
   * socket.disconnect();
   *
   * @return self
   */
  disconnect() {
    return this.connected && this.packet({ type: Oe.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
  }
  /**
   * Alias for {@link disconnect()}.
   *
   * @return self
   */
  close() {
    return this.disconnect();
  }
  /**
   * Sets the compress flag.
   *
   * @example
   * socket.compress(false).emit("hello");
   *
   * @param compress - if `true`, compresses the sending data
   * @return self
   */
  compress(t) {
    return this.flags.compress = t, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the event message will be dropped when this socket is not
   * ready to send messages.
   *
   * @example
   * socket.volatile.emit("hello"); // the server may or may not receive it
   *
   * @returns self
   */
  get volatile() {
    return this.flags.volatile = !0, this;
  }
  /**
   * Sets a modifier for a subsequent event emission that the callback will be called with an error when the
   * given number of milliseconds have elapsed without an acknowledgement from the server:
   *
   * @example
   * socket.timeout(5000).emit("my-event", (err) => {
   *   if (err) {
   *     // the server did not acknowledge the event in the given delay
   *   }
   * });
   *
   * @returns self
   */
  timeout(t) {
    return this.flags.timeout = t, this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * @example
   * socket.onAny((event, ...args) => {
   *   console.log(`got ${event}`);
   * });
   *
   * @param listener
   */
  onAny(t) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.push(t), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * @example
   * socket.prependAny((event, ...args) => {
   *   console.log(`got event ${event}`);
   * });
   *
   * @param listener
   */
  prependAny(t) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.unshift(t), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`got event ${event}`);
   * }
   *
   * socket.onAny(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAny(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAny();
   *
   * @param listener
   */
  offAny(t) {
    if (!this._anyListeners)
      return this;
    if (t) {
      const n = this._anyListeners;
      for (let s = 0; s < n.length; s++)
        if (t === n[s])
          return n.splice(s, 1), this;
    } else
      this._anyListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAny() {
    return this._anyListeners || [];
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.onAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  onAnyOutgoing(t) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.push(t), this;
  }
  /**
   * Adds a listener that will be fired when any event is emitted. The event name is passed as the first argument to the
   * callback. The listener is added to the beginning of the listeners array.
   *
   * Note: acknowledgements sent to the server are not included.
   *
   * @example
   * socket.prependAnyOutgoing((event, ...args) => {
   *   console.log(`sent event ${event}`);
   * });
   *
   * @param listener
   */
  prependAnyOutgoing(t) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.unshift(t), this;
  }
  /**
   * Removes the listener that will be fired when any event is emitted.
   *
   * @example
   * const catchAllListener = (event, ...args) => {
   *   console.log(`sent event ${event}`);
   * }
   *
   * socket.onAnyOutgoing(catchAllListener);
   *
   * // remove a specific listener
   * socket.offAnyOutgoing(catchAllListener);
   *
   * // or remove all listeners
   * socket.offAnyOutgoing();
   *
   * @param [listener] - the catch-all listener (optional)
   */
  offAnyOutgoing(t) {
    if (!this._anyOutgoingListeners)
      return this;
    if (t) {
      const n = this._anyOutgoingListeners;
      for (let s = 0; s < n.length; s++)
        if (t === n[s])
          return n.splice(s, 1), this;
    } else
      this._anyOutgoingListeners = [];
    return this;
  }
  /**
   * Returns an array of listeners that are listening for any event that is specified. This array can be manipulated,
   * e.g. to remove listeners.
   */
  listenersAnyOutgoing() {
    return this._anyOutgoingListeners || [];
  }
  /**
   * Notify the listeners for each packet sent
   *
   * @param packet
   *
   * @private
   */
  notifyOutgoingListeners(t) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const n = this._anyOutgoingListeners.slice();
      for (const s of n)
        s.apply(this, t.data);
    }
  }
}
function bs(e) {
  e = e || {}, this.ms = e.min || 100, this.max = e.max || 1e4, this.factor = e.factor || 2, this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0, this.attempts = 0;
}
bs.prototype.duration = function() {
  var e = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var t = Math.random(), n = Math.floor(t * this.jitter * e);
    e = (Math.floor(t * 10) & 1) == 0 ? e - n : e + n;
  }
  return Math.min(e, this.max) | 0;
};
bs.prototype.reset = function() {
  this.attempts = 0;
};
bs.prototype.setMin = function(e) {
  this.ms = e;
};
bs.prototype.setMax = function(e) {
  this.max = e;
};
bs.prototype.setJitter = function(e) {
  this.jitter = e;
};
class yo extends ht {
  constructor(t, n) {
    var s;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, gr(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((s = n.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new bs({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || Fg;
    this.encoder = new i.Encoder(), this.decoder = new i.Decoder(), this._autoConnect = n.autoConnect !== !1, this._autoConnect && this.open();
  }
  reconnection(t) {
    return arguments.length ? (this._reconnection = !!t, t || (this.skipReconnect = !0), this) : this._reconnection;
  }
  reconnectionAttempts(t) {
    return t === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = t, this);
  }
  reconnectionDelay(t) {
    var n;
    return t === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = t, (n = this.backoff) === null || n === void 0 || n.setMin(t), this);
  }
  randomizationFactor(t) {
    var n;
    return t === void 0 ? this._randomizationFactor : (this._randomizationFactor = t, (n = this.backoff) === null || n === void 0 || n.setJitter(t), this);
  }
  reconnectionDelayMax(t) {
    var n;
    return t === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = t, (n = this.backoff) === null || n === void 0 || n.setMax(t), this);
  }
  timeout(t) {
    return arguments.length ? (this._timeout = t, this) : this._timeout;
  }
  /**
   * Starts trying to reconnect if reconnection is enabled and we have not
   * started reconnecting yet
   *
   * @private
   */
  maybeReconnectOnOpen() {
    !this._reconnecting && this._reconnection && this.backoff.attempts === 0 && this.reconnect();
  }
  /**
   * Sets the current transport `socket`.
   *
   * @param {Function} fn - optional, callback
   * @return self
   * @public
   */
  open(t) {
    if (~this._readyState.indexOf("open"))
      return this;
    this.engine = new Sg(this.uri, this.opts);
    const n = this.engine, s = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const i = en(n, "open", function() {
      s.onopen(), t && t();
    }), r = (a) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", a), t ? t(a) : this.maybeReconnectOnOpen();
    }, o = en(n, "error", r);
    if (this._timeout !== !1) {
      const a = this._timeout, l = this.setTimeoutFn(() => {
        i(), r(new Error("timeout")), n.close();
      }, a);
      this.opts.autoUnref && l.unref(), this.subs.push(() => {
        this.clearTimeoutFn(l);
      });
    }
    return this.subs.push(i), this.subs.push(o), this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(t) {
    return this.open(t);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup(), this._readyState = "open", this.emitReserved("open");
    const t = this.engine;
    this.subs.push(
      en(t, "ping", this.onping.bind(this)),
      en(t, "data", this.ondata.bind(this)),
      en(t, "error", this.onerror.bind(this)),
      en(t, "close", this.onclose.bind(this)),
      // @ts-ignore
      en(this.decoder, "decoded", this.ondecoded.bind(this))
    );
  }
  /**
   * Called upon a ping.
   *
   * @private
   */
  onping() {
    this.emitReserved("ping");
  }
  /**
   * Called with data.
   *
   * @private
   */
  ondata(t) {
    try {
      this.decoder.add(t);
    } catch (n) {
      this.onclose("parse error", n);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(t) {
    pr(() => {
      this.emitReserved("packet", t);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(t) {
    this.emitReserved("error", t);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(t, n) {
    let s = this.nsps[t];
    return s ? this._autoConnect && !s.active && s.connect() : (s = new ou(this, t, n), this.nsps[t] = s), s;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(t) {
    const n = Object.keys(this.nsps);
    for (const s of n)
      if (this.nsps[s].active)
        return;
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(t) {
    const n = this.encoder.encode(t);
    for (let s = 0; s < n.length; s++)
      this.engine.write(n[s], t.options);
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((t) => t()), this.subs.length = 0, this.decoder.destroy();
  }
  /**
   * Close the current socket.
   *
   * @private
   */
  _close() {
    this.skipReconnect = !0, this._reconnecting = !1, this.onclose("forced close");
  }
  /**
   * Alias for close()
   *
   * @private
   */
  disconnect() {
    return this._close();
  }
  /**
   * Called when:
   *
   * - the low-level engine is closed
   * - the parser encountered a badly formatted packet
   * - all sockets are disconnected
   *
   * @private
   */
  onclose(t, n) {
    var s;
    this.cleanup(), (s = this.engine) === null || s === void 0 || s.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", t, n), this._reconnection && !this.skipReconnect && this.reconnect();
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect)
      return this;
    const t = this;
    if (this.backoff.attempts >= this._reconnectionAttempts)
      this.backoff.reset(), this.emitReserved("reconnect_failed"), this._reconnecting = !1;
    else {
      const n = this.backoff.duration();
      this._reconnecting = !0;
      const s = this.setTimeoutFn(() => {
        t.skipReconnect || (this.emitReserved("reconnect_attempt", t.backoff.attempts), !t.skipReconnect && t.open((i) => {
          i ? (t._reconnecting = !1, t.reconnect(), this.emitReserved("reconnect_error", i)) : t.onreconnect();
        }));
      }, n);
      this.opts.autoUnref && s.unref(), this.subs.push(() => {
        this.clearTimeoutFn(s);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const t = this.backoff.attempts;
    this._reconnecting = !1, this.backoff.reset(), this.emitReserved("reconnect", t);
  }
}
const qs = {};
function zi(e, t) {
  typeof e == "object" && (t = e, e = void 0), t = t || {};
  const n = Eg(e, t.path || "/socket.io"), s = n.source, i = n.id, r = n.path, o = qs[i] && r in qs[i].nsps, a = t.forceNew || t["force new connection"] || t.multiplex === !1 || o;
  let l;
  return a ? l = new yo(s, t) : (qs[i] || (qs[i] = new yo(s, t)), l = qs[i]), n.query && !t.query && (t.query = n.queryKey), l.socket(n.path, t);
}
Object.assign(zi, {
  Manager: yo,
  Socket: ou,
  io: zi,
  connect: zi
});
function Bg() {
  const e = re([]), t = re(!1), n = re(""), s = re(!1), i = re(!1), r = re(!1), o = re("connecting"), a = re(0), l = 5, d = re({}), f = re(null), w = re("");
  let _ = null, M = null, D = null, j = null, Pe, fe;
  const ge = (z) => {
    Pe = z, z && localStorage.setItem("ctid", z);
  }, we = (z) => {
    fe = z;
  }, S = (z) => {
    var m;
    const Ee = Pe || localStorage.getItem("ctid"), ae = {};
    Ee && (ae.conversation_token = Ee), fe && (ae.widget_id = fe);
    try {
      ae.page_url = window.parent !== window && ((m = window.parent.location) != null && m.href) ? window.parent.location.href : document.referrer || window.location.href;
    } catch {
      ae.page_url = document.referrer || "";
    }
    return _ = zi(`${oi.WS_URL}/widget`, {
      transports: ["websocket"],
      reconnection: !0,
      reconnectionAttempts: l,
      reconnectionDelay: 1e3,
      auth: Object.keys(ae).length > 0 ? ae : void 0
    }), _.on("connect", () => {
      o.value = "connected", a.value = 0;
    }), _.on("disconnect", () => {
      o.value === "connected" && (console.log("Socket disconnected, setting connection status to connecting"), o.value = "connecting");
    }), _.on("connect_error", () => {
      a.value++, console.error("Socket connection failed, attempt:", a.value, "connection status:", o.value), a.value >= l && (o.value = "failed");
    }), _.on("chat_response", (p) => {
      if (t.value = !1, p.session_id ? (console.log("Captured session_id from chat_response:", p.session_id), w.value = p.session_id) : console.warn("No session_id in chat_response data:", p), p.type === "agent_message") {
        const x = {
          message: p.message,
          message_type: "agent",
          created_at: (/* @__PURE__ */ new Date()).toISOString(),
          session_id: "",
          agent_name: p.agent_name,
          stream: !0,
          // live reply → client-side typewriter reveal
          attributes: {
            end_chat: p.end_chat,
            end_chat_reason: p.end_chat_reason,
            end_chat_description: p.end_chat_description,
            request_rating: p.request_rating
          }
        };
        p.attachments && Array.isArray(p.attachments) && (x.id = p.message_id, x.attachments = p.attachments.map((N, L) => ({
          id: p.message_id * 1e3 + L,
          filename: N.filename,
          file_url: N.file_url,
          content_type: N.content_type,
          file_size: N.file_size
        }))), e.value.push(x);
      } else p.shopify_output && typeof p.shopify_output == "object" && p.shopify_output.products ? e.value.push({
        message: p.message,
        // Keep the accompanying text message
        message_type: "product",
        // Use 'product' type for rendering
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        session_id: "",
        agent_name: p.agent_name,
        // Assign the whole structured object
        shopify_output: p.shopify_output,
        // Remove the old flattened fields (product_id, product_title, etc.)
        attributes: {
          // Keep other attributes if needed
          end_chat: p.end_chat,
          request_rating: p.request_rating
        }
      }) : e.value.push({
        message: p.message,
        message_type: "bot",
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        session_id: "",
        agent_name: p.agent_name,
        stream: !0,
        // live reply → client-side typewriter reveal
        // Knowledge-base citations (display gated by show_citations in the widget)
        sources: Array.isArray(p.sources) && p.sources.length ? p.sources : void 0,
        attributes: {
          end_chat: p.end_chat,
          end_chat_reason: p.end_chat_reason,
          end_chat_description: p.end_chat_description,
          request_rating: p.request_rating
        }
      });
    }), _.on("handle_taken_over", (p) => {
      e.value.push({
        message: `${p.user_name} joined the conversation`,
        message_type: "system",
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        session_id: p.session_id
      }), d.value = {
        ...d.value,
        human_agent_name: p.user_name,
        human_agent_profile_pic: p.profile_picture
      }, M && M(p);
    }), _.on("session_initialized", (p) => {
      p.session_id && (console.log("Initialized session_id from session_initialized:", p.session_id), w.value = p.session_id);
    }), _.on("error", Ke), _.on("chat_history", Re), _.on("rating_submitted", _e), _.on("display_form", Ge), _.on("form_submitted", Je), _.on("workflow_state", lt), _.on("workflow_proceeded", ue), _;
  }, R = async () => {
    try {
      return o.value = "connecting", a.value = 0, _ && (_.removeAllListeners(), _.disconnect(), _ = null), _ = S(""), new Promise((z) => {
        _ == null || _.on("connect", () => {
          z(!0);
        }), _ == null || _.on("connect_error", () => {
          a.value >= l && z(!1);
        });
      });
    } catch (z) {
      return console.error("Socket initialization failed:", z), o.value = "failed", !1;
    }
  }, W = () => (_ && _.disconnect(), R()), V = (z) => {
    M = z;
  }, Ae = (z) => {
    D = z;
  }, Be = (z) => {
    j = z;
  }, Ke = (z) => {
    t.value = !1, n.value = fd(z), s.value = !0, setTimeout(() => {
      s.value = !1, n.value = "";
    }, 5e3);
  }, Re = (z) => {
    if (z.type === "chat_history" && Array.isArray(z.messages)) {
      const Ee = z.messages.map((ae) => {
        var p, x;
        const m = {
          message: ae.message,
          message_type: ae.message_type,
          created_at: ae.created_at,
          session_id: "",
          agent_name: ae.agent_name || "",
          user_name: ae.user_name || "",
          attributes: ae.attributes || {},
          attachments: ae.attachments || []
          // Include attachments
        };
        return Array.isArray((p = ae.attributes) == null ? void 0 : p.sources) && ae.attributes.sources.length && (m.sources = ae.attributes.sources), (x = ae.attributes) != null && x.shopify_output && typeof ae.attributes.shopify_output == "object" ? {
          ...m,
          message_type: "product",
          shopify_output: ae.attributes.shopify_output
        } : m;
      });
      e.value = [
        ...Ee.filter(
          (ae) => !e.value.some(
            (m) => m.message === ae.message && m.created_at === ae.created_at
          )
        ),
        ...e.value
      ];
    }
  }, _e = (z) => {
    z.success && e.value.push({
      message: "Thank you for your feedback!",
      message_type: "system",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    });
  }, Ge = (z) => {
    var Ee;
    console.log("Form display handler in composable:", z), t.value = !1, f.value = z.form_data, console.log("Set currentForm in handleDisplayForm:", f.value), ((Ee = z.form_data) == null ? void 0 : Ee.form_full_screen) === !0 ? (console.log("Full screen form detected, triggering workflow state callback"), D && D({
      type: "form",
      form_data: z.form_data,
      session_id: z.session_id
    })) : e.value.push({
      message: "",
      message_type: "form",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: z.session_id,
      attributes: {
        form_data: z.form_data
      }
    });
  }, Je = (z) => {
    console.log("Form submitted confirmation received, clearing currentForm"), f.value = null, z.success && console.log("Form submitted successfully");
  }, lt = (z) => {
    console.log("Workflow state received in composable:", z), (z.type === "form" || z.type === "display_form") && (console.log("Setting currentForm from workflow state:", z.form_data), f.value = z.form_data), D && D(z);
  }, ue = (z) => {
    console.log("Workflow proceeded in composable:", z), j && j(z);
  }, pe = async (z, Ee) => {
    !_ || !z || _.emit("submit_rating", {
      rating: z,
      feedback: Ee
    });
  }, oe = async (z) => {
    var m;
    if (console.log("Submitting form in socket:", z), console.log("Current form in socket:", f.value), console.log("Socket in socket:", _), !_) {
      console.error("No socket available for form submission");
      return;
    }
    if (!z || Object.keys(z).length === 0) {
      console.error("No form data to submit");
      return;
    }
    const ae = ((m = f.value) == null ? void 0 : m.form_type) === "contact" ? "submit_contact_info" : "submit_form";
    console.log(`Emitting ${ae} event with data:`, z), _.emit(ae, {
      form_data: z
    }), f.value = null;
  }, ct = async () => {
    _ && (console.log("Getting workflow state 12"), _.emit("get_workflow_state"));
  }, nt = async () => {
    _ && _.emit("proceed_workflow", {});
  }, ke = async (z, Ee, ae = []) => {
    if (!_ || !z.trim() && ae.length === 0) return;
    d.value.human_agent_name || (t.value = !0);
    const m = {
      message: z,
      message_type: "user",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    };
    ae.length > 0 && (m.attachments = ae.map((p, x) => {
      let N = "";
      if (p.content_type.startsWith("image/")) {
        const L = atob(p.content), O = new Array(L.length);
        for (let F = 0; F < L.length; F++)
          O[F] = L.charCodeAt(F);
        const q = new Uint8Array(O), $ = new Blob([q], { type: p.content_type });
        N = URL.createObjectURL($);
      }
      return {
        id: Date.now() * 1e3 + x,
        // Temporary ID
        filename: p.filename,
        file_url: N,
        // Temporary blob URL, will be replaced
        content_type: p.content_type,
        file_size: p.size,
        _isTemporary: !0
        // Flag to identify temporary attachments
      };
    })), e.value.push(m), _.emit("chat", {
      message: z,
      email: Ee,
      files: ae
      // Send files with base64 content
    }), r.value = !0;
  }, ye = () => {
    e.value = [], r.value = !1, w.value = "", t.value = !1, f.value = null;
  };
  return {
    messages: e,
    loading: t,
    errorMessage: n,
    showError: s,
    loadingHistory: i,
    hasStartedChat: r,
    connectionStatus: o,
    sendMessage: ke,
    endChat: (z = "CUSTOMER_REQUEST") => new Promise((Ee) => {
      if (!_ || !_.connected) {
        ye(), Ee();
        return;
      }
      let ae = !1;
      const m = () => {
        ae || (ae = !0, clearTimeout(p), _ == null || _.off("chat_ended", m), ye(), Ee());
      }, p = setTimeout(m, 3e3);
      _.on("chat_ended", m), _.emit("end_chat", { reason: z });
    }),
    loadChatHistory: async () => {
      if (_)
        try {
          i.value = !0, _.emit("get_chat_history");
        } catch (z) {
          console.error("Failed to load chat history:", z);
        } finally {
          i.value = !1;
        }
    },
    connect: R,
    reconnect: W,
    cleanup: () => {
      _ && (_.removeAllListeners(), _.disconnect(), _ = null), M = null, D = null, j = null;
    },
    humanAgent: d,
    onTakeover: V,
    submitRating: pe,
    currentForm: f,
    submitForm: oe,
    getWorkflowState: ct,
    proceedWorkflow: nt,
    onWorkflowState: Ae,
    onWorkflowProceeded: Be,
    currentSessionId: w,
    setToken: ge,
    setWidgetId: we,
    startVoice: (z) => {
      if (!(_ != null && _.connected)) throw new Error("Chat connection is not ready");
      Object.entries(z).forEach(([Ee, ae]) => _ == null ? void 0 : _.on(Ee, ae)), _.emit("voice_start");
    },
    sendVoiceAudio: (z) => {
      _ != null && _.connected && _.emit("voice_audio", z);
    },
    stopVoice: (z) => {
      _ != null && _.connected && _.emit("voice_end"), z && Object.entries(z).forEach(([Ee, ae]) => _ == null ? void 0 : _.off(Ee, ae));
    }
  };
}
function Ug(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Kr = { exports: {} }, bl;
function zg() {
  return bl || (bl = 1, function(e) {
    (function() {
      function t(h, y, C) {
        return h.call.apply(h.bind, arguments);
      }
      function n(h, y, C) {
        if (!h) throw Error();
        if (2 < arguments.length) {
          var T = Array.prototype.slice.call(arguments, 2);
          return function() {
            var B = Array.prototype.slice.call(arguments);
            return Array.prototype.unshift.apply(B, T), h.apply(y, B);
          };
        }
        return function() {
          return h.apply(y, arguments);
        };
      }
      function s(h, y, C) {
        return s = Function.prototype.bind && Function.prototype.bind.toString().indexOf("native code") != -1 ? t : n, s.apply(null, arguments);
      }
      var i = Date.now || function() {
        return +/* @__PURE__ */ new Date();
      };
      function r(h, y) {
        this.a = h, this.o = y || h, this.c = this.o.document;
      }
      var o = !!window.FontFace;
      function a(h, y, C, T) {
        if (y = h.c.createElement(y), C) for (var B in C) C.hasOwnProperty(B) && (B == "style" ? y.style.cssText = C[B] : y.setAttribute(B, C[B]));
        return T && y.appendChild(h.c.createTextNode(T)), y;
      }
      function l(h, y, C) {
        h = h.c.getElementsByTagName(y)[0], h || (h = document.documentElement), h.insertBefore(C, h.lastChild);
      }
      function d(h) {
        h.parentNode && h.parentNode.removeChild(h);
      }
      function f(h, y, C) {
        y = y || [], C = C || [];
        for (var T = h.className.split(/\s+/), B = 0; B < y.length; B += 1) {
          for (var G = !1, te = 0; te < T.length; te += 1) if (y[B] === T[te]) {
            G = !0;
            break;
          }
          G || T.push(y[B]);
        }
        for (y = [], B = 0; B < T.length; B += 1) {
          for (G = !1, te = 0; te < C.length; te += 1) if (T[B] === C[te]) {
            G = !0;
            break;
          }
          G || y.push(T[B]);
        }
        h.className = y.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
      }
      function w(h, y) {
        for (var C = h.className.split(/\s+/), T = 0, B = C.length; T < B; T++) if (C[T] == y) return !0;
        return !1;
      }
      function _(h) {
        return h.o.location.hostname || h.a.location.hostname;
      }
      function M(h, y, C) {
        function T() {
          Te && B && G && (Te(te), Te = null);
        }
        y = a(h, "link", { rel: "stylesheet", href: y, media: "all" });
        var B = !1, G = !0, te = null, Te = C || null;
        o ? (y.onload = function() {
          B = !0, T();
        }, y.onerror = function() {
          B = !0, te = Error("Stylesheet failed to load"), T();
        }) : setTimeout(function() {
          B = !0, T();
        }, 0), l(h, "head", y);
      }
      function D(h, y, C, T) {
        var B = h.c.getElementsByTagName("head")[0];
        if (B) {
          var G = a(h, "script", { src: y }), te = !1;
          return G.onload = G.onreadystatechange = function() {
            te || this.readyState && this.readyState != "loaded" && this.readyState != "complete" || (te = !0, C && C(null), G.onload = G.onreadystatechange = null, G.parentNode.tagName == "HEAD" && B.removeChild(G));
          }, B.appendChild(G), setTimeout(function() {
            te || (te = !0, C && C(Error("Script load timeout")));
          }, T || 5e3), G;
        }
        return null;
      }
      function j() {
        this.a = 0, this.c = null;
      }
      function Pe(h) {
        return h.a++, function() {
          h.a--, ge(h);
        };
      }
      function fe(h, y) {
        h.c = y, ge(h);
      }
      function ge(h) {
        h.a == 0 && h.c && (h.c(), h.c = null);
      }
      function we(h) {
        this.a = h || "-";
      }
      we.prototype.c = function(h) {
        for (var y = [], C = 0; C < arguments.length; C++) y.push(arguments[C].replace(/[\W_]+/g, "").toLowerCase());
        return y.join(this.a);
      };
      function S(h, y) {
        this.c = h, this.f = 4, this.a = "n";
        var C = (y || "n4").match(/^([nio])([1-9])$/i);
        C && (this.a = C[1], this.f = parseInt(C[2], 10));
      }
      function R(h) {
        return Ae(h) + " " + (h.f + "00") + " 300px " + W(h.c);
      }
      function W(h) {
        var y = [];
        h = h.split(/,\s*/);
        for (var C = 0; C < h.length; C++) {
          var T = h[C].replace(/['"]/g, "");
          T.indexOf(" ") != -1 || /^\d/.test(T) ? y.push("'" + T + "'") : y.push(T);
        }
        return y.join(",");
      }
      function V(h) {
        return h.a + h.f;
      }
      function Ae(h) {
        var y = "normal";
        return h.a === "o" ? y = "oblique" : h.a === "i" && (y = "italic"), y;
      }
      function Be(h) {
        var y = 4, C = "n", T = null;
        return h && ((T = h.match(/(normal|oblique|italic)/i)) && T[1] && (C = T[1].substr(0, 1).toLowerCase()), (T = h.match(/([1-9]00|normal|bold)/i)) && T[1] && (/bold/i.test(T[1]) ? y = 7 : /[1-9]00/.test(T[1]) && (y = parseInt(T[1].substr(0, 1), 10)))), C + y;
      }
      function Ke(h, y) {
        this.c = h, this.f = h.o.document.documentElement, this.h = y, this.a = new we("-"), this.j = y.events !== !1, this.g = y.classes !== !1;
      }
      function Re(h) {
        h.g && f(h.f, [h.a.c("wf", "loading")]), Ge(h, "loading");
      }
      function _e(h) {
        if (h.g) {
          var y = w(h.f, h.a.c("wf", "active")), C = [], T = [h.a.c("wf", "loading")];
          y || C.push(h.a.c("wf", "inactive")), f(h.f, C, T);
        }
        Ge(h, "inactive");
      }
      function Ge(h, y, C) {
        h.j && h.h[y] && (C ? h.h[y](C.c, V(C)) : h.h[y]());
      }
      function Je() {
        this.c = {};
      }
      function lt(h, y, C) {
        var T = [], B;
        for (B in y) if (y.hasOwnProperty(B)) {
          var G = h.c[B];
          G && T.push(G(y[B], C));
        }
        return T;
      }
      function ue(h, y) {
        this.c = h, this.f = y, this.a = a(this.c, "span", { "aria-hidden": "true" }, this.f);
      }
      function pe(h) {
        l(h.c, "body", h.a);
      }
      function oe(h) {
        return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + W(h.c) + ";" + ("font-style:" + Ae(h) + ";font-weight:" + (h.f + "00") + ";");
      }
      function ct(h, y, C, T, B, G) {
        this.g = h, this.j = y, this.a = T, this.c = C, this.f = B || 3e3, this.h = G || void 0;
      }
      ct.prototype.start = function() {
        var h = this.c.o.document, y = this, C = i(), T = new Promise(function(te, Te) {
          function Se() {
            i() - C >= y.f ? Te() : h.fonts.load(R(y.a), y.h).then(function(Me) {
              1 <= Me.length ? te() : setTimeout(Se, 25);
            }, function() {
              Te();
            });
          }
          Se();
        }), B = null, G = new Promise(function(te, Te) {
          B = setTimeout(Te, y.f);
        });
        Promise.race([G, T]).then(function() {
          B && (clearTimeout(B), B = null), y.g(y.a);
        }, function() {
          y.j(y.a);
        });
      };
      function nt(h, y, C, T, B, G, te) {
        this.v = h, this.B = y, this.c = C, this.a = T, this.s = te || "BESbswy", this.f = {}, this.w = B || 3e3, this.u = G || null, this.m = this.j = this.h = this.g = null, this.g = new ue(this.c, this.s), this.h = new ue(this.c, this.s), this.j = new ue(this.c, this.s), this.m = new ue(this.c, this.s), h = new S(this.a.c + ",serif", V(this.a)), h = oe(h), this.g.a.style.cssText = h, h = new S(this.a.c + ",sans-serif", V(this.a)), h = oe(h), this.h.a.style.cssText = h, h = new S("serif", V(this.a)), h = oe(h), this.j.a.style.cssText = h, h = new S("sans-serif", V(this.a)), h = oe(h), this.m.a.style.cssText = h, pe(this.g), pe(this.h), pe(this.j), pe(this.m);
      }
      var ke = { D: "serif", C: "sans-serif" }, ye = null;
      function Ue() {
        if (ye === null) {
          var h = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
          ye = !!h && (536 > parseInt(h[1], 10) || parseInt(h[1], 10) === 536 && 11 >= parseInt(h[2], 10));
        }
        return ye;
      }
      nt.prototype.start = function() {
        this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, this.A = i(), Ie(this);
      };
      function rt(h, y, C) {
        for (var T in ke) if (ke.hasOwnProperty(T) && y === h.f[ke[T]] && C === h.f[ke[T]]) return !0;
        return !1;
      }
      function Ie(h) {
        var y = h.g.a.offsetWidth, C = h.h.a.offsetWidth, T;
        (T = y === h.f.serif && C === h.f["sans-serif"]) || (T = Ue() && rt(h, y, C)), T ? i() - h.A >= h.w ? Ue() && rt(h, y, C) && (h.u === null || h.u.hasOwnProperty(h.a.c)) ? ut(h, h.v) : ut(h, h.B) : pt(h) : ut(h, h.v);
      }
      function pt(h) {
        setTimeout(s(function() {
          Ie(this);
        }, h), 50);
      }
      function ut(h, y) {
        setTimeout(s(function() {
          d(this.g.a), d(this.h.a), d(this.j.a), d(this.m.a), y(this.a);
        }, h), 0);
      }
      function gt(h, y, C) {
        this.c = h, this.a = y, this.f = 0, this.m = this.j = !1, this.s = C;
      }
      var z = null;
      gt.prototype.g = function(h) {
        var y = this.a;
        y.g && f(y.f, [y.a.c("wf", h.c, V(h).toString(), "active")], [y.a.c("wf", h.c, V(h).toString(), "loading"), y.a.c("wf", h.c, V(h).toString(), "inactive")]), Ge(y, "fontactive", h), this.m = !0, Ee(this);
      }, gt.prototype.h = function(h) {
        var y = this.a;
        if (y.g) {
          var C = w(y.f, y.a.c("wf", h.c, V(h).toString(), "active")), T = [], B = [y.a.c("wf", h.c, V(h).toString(), "loading")];
          C || T.push(y.a.c("wf", h.c, V(h).toString(), "inactive")), f(y.f, T, B);
        }
        Ge(y, "fontinactive", h), Ee(this);
      };
      function Ee(h) {
        --h.f == 0 && h.j && (h.m ? (h = h.a, h.g && f(h.f, [h.a.c("wf", "active")], [h.a.c("wf", "loading"), h.a.c("wf", "inactive")]), Ge(h, "active")) : _e(h.a));
      }
      function ae(h) {
        this.j = h, this.a = new Je(), this.h = 0, this.f = this.g = !0;
      }
      ae.prototype.load = function(h) {
        this.c = new r(this.j, h.context || this.j), this.g = h.events !== !1, this.f = h.classes !== !1, p(this, new Ke(this.c, h), h);
      };
      function m(h, y, C, T, B) {
        var G = --h.h == 0;
        (h.f || h.g) && setTimeout(function() {
          var te = B || null, Te = T || null || {};
          if (C.length === 0 && G) _e(y.a);
          else {
            y.f += C.length, G && (y.j = G);
            var Se, Me = [];
            for (Se = 0; Se < C.length; Se++) {
              var ve = C[Se], ft = Te[ve.c], st = y.a, Ye = ve;
              if (st.g && f(st.f, [st.a.c("wf", Ye.c, V(Ye).toString(), "loading")]), Ge(st, "fontloading", Ye), st = null, z === null) if (window.FontFace) {
                var Ye = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), Yt = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                z = Ye ? 42 < parseInt(Ye[1], 10) : !Yt;
              } else z = !1;
              z ? st = new ct(s(y.g, y), s(y.h, y), y.c, ve, y.s, ft) : st = new nt(s(y.g, y), s(y.h, y), y.c, ve, y.s, te, ft), Me.push(st);
            }
            for (Se = 0; Se < Me.length; Se++) Me[Se].start();
          }
        }, 0);
      }
      function p(h, y, C) {
        var B = [], T = C.timeout;
        Re(y);
        var B = lt(h.a, C, h.c), G = new gt(h.c, y, T);
        for (h.h = B.length, y = 0, C = B.length; y < C; y++) B[y].load(function(te, Te, Se) {
          m(h, G, te, Te, Se);
        });
      }
      function x(h, y) {
        this.c = h, this.a = y;
      }
      x.prototype.load = function(h) {
        function y() {
          if (G["__mti_fntLst" + T]) {
            var te = G["__mti_fntLst" + T](), Te = [], Se;
            if (te) for (var Me = 0; Me < te.length; Me++) {
              var ve = te[Me].fontfamily;
              te[Me].fontStyle != null && te[Me].fontWeight != null ? (Se = te[Me].fontStyle + te[Me].fontWeight, Te.push(new S(ve, Se))) : Te.push(new S(ve));
            }
            h(Te);
          } else setTimeout(function() {
            y();
          }, 50);
        }
        var C = this, T = C.a.projectId, B = C.a.version;
        if (T) {
          var G = C.c.o;
          D(this.c, (C.a.api || "https://fast.fonts.net/jsapi") + "/" + T + ".js" + (B ? "?v=" + B : ""), function(te) {
            te ? h([]) : (G["__MonotypeConfiguration__" + T] = function() {
              return C.a;
            }, y());
          }).id = "__MonotypeAPIScript__" + T;
        } else h([]);
      };
      function N(h, y) {
        this.c = h, this.a = y;
      }
      N.prototype.load = function(h) {
        var y, C, T = this.a.urls || [], B = this.a.families || [], G = this.a.testStrings || {}, te = new j();
        for (y = 0, C = T.length; y < C; y++) M(this.c, T[y], Pe(te));
        var Te = [];
        for (y = 0, C = B.length; y < C; y++) if (T = B[y].split(":"), T[1]) for (var Se = T[1].split(","), Me = 0; Me < Se.length; Me += 1) Te.push(new S(T[0], Se[Me]));
        else Te.push(new S(T[0]));
        fe(te, function() {
          h(Te, G);
        });
      };
      function L(h, y) {
        h ? this.c = h : this.c = O, this.a = [], this.f = [], this.g = y || "";
      }
      var O = "https://fonts.googleapis.com/css";
      function q(h, y) {
        for (var C = y.length, T = 0; T < C; T++) {
          var B = y[T].split(":");
          B.length == 3 && h.f.push(B.pop());
          var G = "";
          B.length == 2 && B[1] != "" && (G = ":"), h.a.push(B.join(G));
        }
      }
      function $(h) {
        if (h.a.length == 0) throw Error("No fonts to load!");
        if (h.c.indexOf("kit=") != -1) return h.c;
        for (var y = h.a.length, C = [], T = 0; T < y; T++) C.push(h.a[T].replace(/ /g, "+"));
        return y = h.c + "?family=" + C.join("%7C"), 0 < h.f.length && (y += "&subset=" + h.f.join(",")), 0 < h.g.length && (y += "&text=" + encodeURIComponent(h.g)), y;
      }
      function F(h) {
        this.f = h, this.a = [], this.c = {};
      }
      var P = { latin: "BESbswy", "latin-ext": "çöüğş", cyrillic: "йяЖ", greek: "αβΣ", khmer: "កខគ", Hanuman: "កខគ" }, ne = { thin: "1", extralight: "2", "extra-light": "2", ultralight: "2", "ultra-light": "2", light: "3", regular: "4", book: "4", medium: "5", "semi-bold": "6", semibold: "6", "demi-bold": "6", demibold: "6", bold: "7", "extra-bold": "8", extrabold: "8", "ultra-bold": "8", ultrabold: "8", black: "9", heavy: "9", l: "3", r: "4", b: "7" }, H = { i: "i", italic: "i", n: "n", normal: "n" }, K = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
      function Y(h) {
        for (var y = h.f.length, C = 0; C < y; C++) {
          var T = h.f[C].split(":"), B = T[0].replace(/\+/g, " "), G = ["n4"];
          if (2 <= T.length) {
            var te, Te = T[1];
            if (te = [], Te) for (var Te = Te.split(","), Se = Te.length, Me = 0; Me < Se; Me++) {
              var ve;
              if (ve = Te[Me], ve.match(/^[\w-]+$/)) {
                var ft = K.exec(ve.toLowerCase());
                if (ft == null) ve = "";
                else {
                  if (ve = ft[2], ve = ve == null || ve == "" ? "n" : H[ve], ft = ft[1], ft == null || ft == "") ft = "4";
                  else var st = ne[ft], ft = st || (isNaN(ft) ? "4" : ft.substr(0, 1));
                  ve = [ve, ft].join("");
                }
              } else ve = "";
              ve && te.push(ve);
            }
            0 < te.length && (G = te), T.length == 3 && (T = T[2], te = [], T = T ? T.split(",") : te, 0 < T.length && (T = P[T[0]]) && (h.c[B] = T));
          }
          for (h.c[B] || (T = P[B]) && (h.c[B] = T), T = 0; T < G.length; T += 1) h.a.push(new S(B, G[T]));
        }
      }
      function le(h, y) {
        this.c = h, this.a = y;
      }
      var xe = { Arimo: !0, Cousine: !0, Tinos: !0 };
      le.prototype.load = function(h) {
        var y = new j(), C = this.c, T = new L(this.a.api, this.a.text), B = this.a.families;
        q(T, B);
        var G = new F(B);
        Y(G), M(C, $(T), Pe(y)), fe(y, function() {
          h(G.a, G.c, xe);
        });
      };
      function Q(h, y) {
        this.c = h, this.a = y;
      }
      Q.prototype.load = function(h) {
        var y = this.a.id, C = this.c.o;
        y ? D(this.c, (this.a.api || "https://use.typekit.net") + "/" + y + ".js", function(T) {
          if (T) h([]);
          else if (C.Typekit && C.Typekit.config && C.Typekit.config.fn) {
            T = C.Typekit.config.fn;
            for (var B = [], G = 0; G < T.length; G += 2) for (var te = T[G], Te = T[G + 1], Se = 0; Se < Te.length; Se++) B.push(new S(te, Te[Se]));
            try {
              C.Typekit.load({ events: !1, classes: !1, async: !0 });
            } catch {
            }
            h(B);
          }
        }, 2e3) : h([]);
      };
      function je(h, y) {
        this.c = h, this.f = y, this.a = [];
      }
      je.prototype.load = function(h) {
        var y = this.f.id, C = this.c.o, T = this;
        y ? (C.__webfontfontdeckmodule__ || (C.__webfontfontdeckmodule__ = {}), C.__webfontfontdeckmodule__[y] = function(B, G) {
          for (var te = 0, Te = G.fonts.length; te < Te; ++te) {
            var Se = G.fonts[te];
            T.a.push(new S(Se.name, Be("font-weight:" + Se.weight + ";font-style:" + Se.style)));
          }
          h(T.a);
        }, D(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + _(this.c) + "/" + y + ".js", function(B) {
          B && h([]);
        })) : h([]);
      };
      var Ne = new ae(window);
      Ne.a.c.custom = function(h, y) {
        return new N(y, h);
      }, Ne.a.c.fontdeck = function(h, y) {
        return new je(y, h);
      }, Ne.a.c.monotype = function(h, y) {
        return new x(y, h);
      }, Ne.a.c.typekit = function(h, y) {
        return new Q(y, h);
      }, Ne.a.c.google = function(h, y) {
        return new le(y, h);
      };
      var it = { load: s(Ne.load, Ne) };
      e.exports ? e.exports = it : (window.WebFont = it, window.WebFontConfig && Ne.load(window.WebFontConfig));
    })();
  }(Kr)), Kr.exports;
}
var qg = zg();
const Hg = /* @__PURE__ */ Ug(qg), wl = [
  "Space Grotesk:400,500,600,700",
  "Instrument Sans:400,500,600",
  "JetBrains Mono:400,500,600"
], Wg = (e) => {
  const t = [...wl], n = (e == null ? void 0 : e.split(",")[0].trim().replace(/['"]/g, "")) || "", s = wl.some(
    (i) => i.toLowerCase().startsWith(n.toLowerCase())
  );
  n && !s && t.push(n), Hg.load({
    google: { families: t },
    active: () => {
      if (!e) return;
      const i = document.querySelector(".chat-container");
      i && (i.style.fontFamily = e.includes(",") ? e : `"${e}", system-ui, sans-serif`);
    }
  });
};
function jg() {
  const e = re({}), t = re(""), n = (i) => {
    var r;
    e.value = i, i.photo_url && (e.value.photo_url = i.photo_url), Wg(i.font_family), window.parent.postMessage({
      type: "CUSTOMIZATION_UPDATE",
      data: {
        chat_bubble_color: i.chat_bubble_color || "#C9F24E",
        chat_style: i.chat_style,
        chat_initiation_messages: i.chat_initiation_messages || [],
        // Dashboard "Widget placement" defaults — the embed loader merges these
        // under any options the installing developer set.
        widget_display: (r = i.customization_metadata) == null ? void 0 : r.widget_display
      }
    }, "*");
  };
  return {
    customization: e,
    agentName: t,
    applyCustomization: n,
    initializeFromData: () => {
      const i = window.__INITIAL_DATA__;
      i && (n(i.customization || {}), t.value = i.agentName || "");
    }
  };
}
const Vg = 13, Kg = 24;
function Gg(e, t) {
  const n = rr({}), s = [];
  let i = null;
  const r = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, o = (f) => {
    i || s.length === 0 || (i = setTimeout(a, f));
  }, a = () => {
    i = null;
    const f = s[0];
    if (f === void 0) return;
    const w = e.value[f], _ = n[f], M = (w == null ? void 0 : w.message) ?? "";
    if (!_ || !w) {
      s.shift(), o(0);
      return;
    }
    if (_.shown >= M.length) {
      _.done = !0, s.shift(), o(0);
      return;
    }
    _.shown += 1;
    const D = M[_.shown - 1];
    t == null || t(), o(D === " " ? Kg : Vg);
  };
  jt(() => e.value.length, (f, w) => {
    w !== void 0 && f < w && (Object.keys(n).forEach((_) => {
      delete n[Number(_)];
    }), s.length = 0);
    for (let _ = w ?? 0; _ < f; _++) {
      const M = e.value[_];
      if (!M || !M.stream || _ in n) continue;
      const D = M.message ?? "";
      r || !D ? n[_] = { shown: D.length, done: !0 } : (n[_] = { shown: 0, done: !1 }, s.push(_));
    }
    o(0);
  });
  const l = (f, w) => {
    const _ = n[f];
    return _ ? w.slice(0, _.shown) : w;
  }, d = (f) => {
    const w = n[f];
    return !!w && !w.done;
  };
  return li(() => {
    i && clearTimeout(i);
  }), { displayText: l, isStreaming: d };
}
function Yg(e) {
  const t = re(!0);
  let n = 0;
  const s = () => {
    window.parent.postMessage({ type: "UNREAD_COUNT", count: n }, "*");
  }, i = (r) => {
    var o;
    ((o = r == null ? void 0 : r.data) == null ? void 0 : o.type) === "WIDGET_VISIBILITY" && (t.value = !!r.data.open, t.value && n !== 0 && (n = 0, s()));
  };
  jt(() => e.value.length, (r, o) => {
    if (r <= (o ?? 0) || t.value) return;
    const a = e.value[r - 1];
    a && (a.message_type === "bot" || a.message_type === "agent") && (n += 1, s());
  }), lr(() => window.addEventListener("message", i)), li(() => window.removeEventListener("message", i));
}
const Xg = {
  light: !1,
  mono: !1,
  radius: 22,
  bubble: 16,
  glow: "rgba(157,140,255,.26)",
  border: "rgba(157,140,255,.32)",
  card: "linear-gradient(180deg,rgba(28,26,40,.94),rgba(15,14,22,.97))",
  text: "#ECEAFA",
  muted: "#9C97BE",
  agentBg: "rgba(255,255,255,.06)",
  accent: "#9D8CFF"
}, Zg = {
  light: !1,
  mono: !1,
  radius: 26,
  bubble: 18,
  glow: "rgba(157,140,255,.32)",
  border: "rgba(157,140,255,.40)",
  card: "linear-gradient(180deg,#16131F,#0A0910)",
  text: "#F2F3F8",
  muted: "#A7A0CC",
  agentBg: "rgba(255,255,255,.05)",
  accent: "#9D8CFF"
}, Jg = {
  light: !1,
  mono: !0,
  radius: 8,
  bubble: 4,
  glow: "rgba(201,242,78,.20)",
  border: "rgba(201,242,78,.30)",
  card: "#070907",
  text: "#D7F7C8",
  muted: "#7F9B57",
  agentBg: "rgba(201,242,78,.045)",
  accent: "#C9F24E"
}, Qg = {
  light: !1,
  mono: !1,
  radius: 18,
  bubble: 14,
  glow: "rgba(95,227,214,.22)",
  border: "rgba(95,227,214,.30)",
  card: "linear-gradient(180deg,#0E1A1A,#0A1414)",
  text: "#DDF7F3",
  muted: "#6FAFA8",
  agentBg: "rgba(255,255,255,.05)",
  accent: "#5FE3D6"
}, em = {
  light: !0,
  mono: !1,
  radius: 28,
  bubble: 20,
  glow: "rgba(255,138,115,.30)",
  border: "rgba(0,0,0,.07)",
  card: "#FFFFFF",
  text: "#2A2730",
  muted: "#9A93A3",
  agentBg: "#F4F1F6",
  accent: "#FF8A73"
}, qi = {
  light: !0,
  mono: !1,
  radius: 24,
  bubble: 16,
  glow: "rgba(255,138,115,.22)",
  border: "rgba(0,0,0,.08)",
  card: "#FFFFFF",
  text: "#2A2A33",
  muted: "#8A8A99",
  agentBg: "#F3F3F6",
  accent: "#FF8A73"
}, tm = {
  GLASS: Xg,
  AURORA: Zg,
  TERMINAL: Jg,
  CALM_MINT: Qg,
  PLAYFUL: em,
  SUNRISE: qi,
  CHATBOT: qi,
  ASK_ANYTHING: qi
}, nm = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", kl = "'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
function sm(e) {
  return Math.max(4, Math.round(e * 0.3));
}
function xl(e) {
  const t = (e || "").replace("#", "");
  if (t.length < 6) return "#0B0C10";
  const n = parseInt(t.slice(0, 2), 16), s = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
  return (0.299 * n + 0.587 * s + 0.114 * i) / 255 > 0.62 ? "#0B0C10" : "#FFFFFF";
}
function im(e) {
  return tm[e || ""] || qi;
}
const rm = "#212529";
function om(e, t) {
  const n = im(e), s = (t == null ? void 0 : t.chat_background_color) || "", i = /^#[0-9a-fA-F]{6}$/.test(s), r = s || n.card, o = (t == null ? void 0 : t.chat_text_color) || "", l = /^#[0-9a-fA-F]{6}$/.test(o) && o.toLowerCase() !== rm ? o : i ? ys(s) ? "#FFFFFF" : "#111111" : n.text, d = i ? ys(s) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" : n.muted, f = i ? ud(s, 20) : n.agentBg, w = (t == null ? void 0 : t.accent_color) || n.accent, _ = i ? !ys(s) : n.light, M = xl(w) === "#0B0C10", D = _ === M ? d : w, j = n.mono ? nm : t != null && t.font_family ? `${t.font_family}, ${kl}` : kl;
  return {
    "--cm-card": r,
    "--cm-text": l,
    "--cm-muted": d,
    "--cm-agent-bg": f,
    "--cm-accent": w,
    "--cm-on-accent": xl(w),
    "--cm-presence": D,
    "--cm-border": n.border,
    "--cm-glow": n.glow,
    "--cm-radius": `${n.radius}px`,
    "--cm-bubble": `${n.bubble}px`,
    "--cm-bubble-tail": `${sm(n.bubble)}px`,
    "--cm-field-radius": n.mono ? "7px" : "12px",
    "--cm-avatar-radius": n.mono ? "28%" : "50%",
    "--cm-hairline": n.light ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.08)",
    "--cm-body-font": j
  };
}
function am() {
  const e = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    JPY: "¥",
    INR: "₹",
    CAD: "CA$",
    AUD: "A$",
    CNY: "¥",
    CHF: "CHF",
    SEK: "kr",
    NOK: "kr",
    DKK: "kr",
    NZD: "NZ$",
    SGD: "S$",
    HKD: "HK$",
    KRW: "₩",
    MXN: "MX$",
    BRL: "R$",
    ZAR: "R",
    RUB: "₽",
    TRY: "₺",
    THB: "฿",
    PLN: "zł",
    AED: "د.إ",
    SAR: "﷼",
    ILS: "₪",
    MYR: "RM"
  };
  return {
    formatCurrency: (s, i) => {
      if (!s && s !== 0) return "";
      const r = i ? e[i] || i : "", o = typeof s == "string" ? s : s.toString();
      return r ? `${r}${o}` : o;
    },
    getCurrencySymbol: (s) => e[s] || s,
    currencySymbols: e
  };
}
const lm = {
  key: 0,
  class: "widget-unavailable-overlay"
}, cm = {
  key: 1,
  class: "auth-error-overlay"
}, um = { class: "auth-error-card" }, fm = { class: "auth-error-message" }, hm = {
  key: 0,
  class: "initializing-overlay"
}, dm = {
  key: 0,
  class: "connecting-message"
}, pm = {
  key: 1,
  class: "failed-message"
}, gm = { class: "welcome-content" }, mm = { class: "welcome-header" }, _m = ["src", "alt"], ym = { class: "welcome-title" }, vm = { class: "welcome-subtitle" }, bm = { class: "welcome-input-container" }, wm = {
  key: 0,
  class: "email-input"
}, km = ["disabled"], xm = { class: "welcome-message-input" }, Am = ["placeholder", "disabled"], Tm = ["disabled"], Sm = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Em = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Cm = { class: "landing-page-content" }, Rm = { class: "landing-page-header" }, Im = { class: "landing-page-heading" }, Lm = { class: "landing-page-text" }, Om = { class: "landing-page-actions" }, Nm = { class: "form-fullscreen-content" }, Pm = {
  key: 0,
  class: "form-header"
}, Mm = {
  key: 0,
  class: "form-title"
}, Dm = {
  key: 1,
  class: "form-description"
}, Fm = { class: "form-fields" }, $m = ["for"], Bm = {
  key: 0,
  class: "required-indicator"
}, Um = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "autocomplete", "inputmode"], zm = ["id", "placeholder", "required", "min", "max", "value", "onInput"], qm = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput"], Hm = ["id", "required", "value", "onChange"], Wm = { value: "" }, jm = ["value"], Vm = {
  key: 4,
  class: "checkbox-field"
}, Km = ["id", "required", "checked", "onChange"], Gm = { class: "checkbox-label" }, Ym = {
  key: 5,
  class: "radio-group"
}, Xm = ["name", "value", "required", "checked", "onChange"], Zm = { class: "radio-label" }, Jm = {
  key: 6,
  class: "field-error"
}, Qm = { class: "form-actions" }, e_ = ["disabled"], t_ = {
  key: 0,
  class: "loading-spinner-inline"
}, n_ = { key: 1 }, s_ = { class: "header-content" }, i_ = ["src", "alt"], r_ = { class: "header-info" }, o_ = { class: "header-actions" }, a_ = ["title", "aria-label"], l_ = ["disabled", "title", "aria-label"], c_ = {
  key: 0,
  class: "new-chat-hint"
}, u_ = { key: 0 }, f_ = { class: "ask-anything-header" }, h_ = ["src", "alt"], d_ = { class: "header-info" }, p_ = {
  key: 3,
  class: "loading-history"
}, g_ = { class: "cm-email-gate-title" }, m_ = ["disabled"], __ = {
  key: 0,
  class: "cm-email-gate-error"
}, y_ = ["disabled"], v_ = {
  key: 0,
  class: "cm-welcome-block"
}, b_ = { class: "message agent-message cm-welcome-row" }, w_ = ["src", "alt"], k_ = {
  key: 0,
  class: "cm-msg-avatar",
  "aria-hidden": "true"
}, x_ = ["src"], A_ = ["src"], T_ = { class: "message-col" }, S_ = {
  key: 0,
  class: "rating-content"
}, E_ = { class: "rating-prompt" }, C_ = ["onMouseover", "onMouseleave", "onClick", "disabled"], R_ = {
  key: 0,
  class: "feedback-wrapper"
}, I_ = { class: "feedback-section" }, L_ = ["onUpdate:modelValue", "disabled"], O_ = { class: "feedback-counter" }, N_ = ["onClick", "disabled"], P_ = {
  key: 1,
  class: "submitted-feedback-wrapper"
}, M_ = { class: "submitted-feedback" }, D_ = { class: "submitted-feedback-text" }, F_ = {
  key: 2,
  class: "submitted-message"
}, $_ = {
  key: 1,
  class: "form-content"
}, B_ = {
  key: 0,
  class: "form-header"
}, U_ = {
  key: 0,
  class: "form-title"
}, z_ = {
  key: 1,
  class: "form-description"
}, q_ = { class: "form-fields" }, H_ = ["for"], W_ = {
  key: 0,
  class: "required-indicator"
}, j_ = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "disabled", "autocomplete", "inputmode"], V_ = ["id", "placeholder", "required", "min", "max", "value", "onInput", "disabled"], K_ = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "disabled"], G_ = ["id", "required", "value", "onChange", "disabled"], Y_ = { value: "" }, X_ = ["value"], Z_ = {
  key: 4,
  class: "checkbox-field"
}, J_ = ["id", "checked", "onChange", "disabled"], Q_ = ["for"], ey = {
  key: 5,
  class: "radio-field"
}, ty = ["id", "name", "value", "checked", "onChange", "disabled"], ny = ["for"], sy = {
  key: 6,
  class: "field-error"
}, iy = { class: "form-actions" }, ry = ["onClick", "disabled"], oy = {
  key: 2,
  class: "user-input-content"
}, ay = {
  key: 0,
  class: "user-input-prompt"
}, ly = {
  key: 1,
  class: "user-input-form"
}, cy = ["onUpdate:modelValue", "onKeydown"], uy = ["onClick", "disabled"], fy = {
  key: 2,
  class: "user-input-submitted"
}, hy = {
  key: 0,
  class: "user-input-confirmation"
}, dy = {
  key: 3,
  class: "product-message-container"
}, py = ["innerHTML"], gy = {
  key: 1,
  class: "products-carousel"
}, my = { class: "carousel-items" }, _y = {
  key: 0,
  class: "product-image-compact"
}, yy = ["src", "alt"], vy = { class: "product-info-compact" }, by = { class: "product-text-area" }, wy = { class: "product-title-compact" }, ky = {
  key: 0,
  class: "product-variant-compact"
}, xy = { class: "product-price-compact" }, Ay = { class: "product-actions-compact" }, Ty = ["onClick"], Sy = {
  key: 2,
  class: "no-products-message"
}, Ey = {
  key: 3,
  class: "no-products-message"
}, Cy = ["innerHTML"], Ry = ["innerHTML"], Iy = {
  key: 2,
  class: "message-attachments"
}, Ly = {
  key: 0,
  class: "attachment-image-container"
}, Oy = ["src", "alt", "onClick"], Ny = { class: "attachment-image-info" }, Py = ["href"], My = { class: "attachment-size" }, Dy = ["href"], Fy = { class: "attachment-size" }, $y = {
  key: 0,
  class: "citation-chips"
}, By = ["title"], Uy = { class: "message-info" }, zy = {
  key: 0,
  class: "agent-name"
}, qy = {
  key: 5,
  class: "cm-quick-actions-bar"
}, Hy = ["disabled", "onClick"], Wy = {
  key: 0,
  class: "file-previews-widget"
}, jy = {
  class: "file-preview-content-widget",
  style: { cursor: "pointer" }
}, Vy = ["src", "alt", "onClick"], Ky = ["onClick"], Gy = { class: "file-preview-info-widget" }, Yy = { class: "file-preview-name-widget" }, Xy = { class: "file-preview-size-widget" }, Zy = ["onClick"], Jy = {
  key: 1,
  class: "upload-progress-widget"
}, Qy = { class: "message-input" }, ev = ["placeholder", "disabled"], tv = ["disabled", "title"], nv = ["disabled"], sv = {
  key: 7,
  class: "new-conversation-section"
}, iv = { class: "conversation-ended-message" }, rv = {
  key: 8,
  class: "rating-dialog"
}, ov = { class: "rating-content" }, av = { class: "star-rating" }, lv = ["onClick"], cv = { class: "rating-actions" }, uv = ["disabled"], fv = {
  key: 0,
  class: "preview-modal-image-container"
}, hv = ["src", "alt"], dv = { class: "preview-modal-filename" }, pv = {
  key: 3,
  class: "widget-loading"
}, Hs = "ctid", Al = 3, gv = "image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls", mv = /* @__PURE__ */ ec({
  __name: "WidgetBuilder",
  props: {
    widgetId: {},
    token: {},
    initialAuthError: {}
  },
  setup(e) {
    var ha;
    const t = e, n = ce(() => {
      var c;
      return t.widgetId || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.widgetId);
    }), {
      customization: s,
      agentName: i,
      applyCustomization: r,
      initializeFromData: o
    } = jg(), { formatCurrency: a } = am(), {
      messages: l,
      loading: d,
      errorMessage: f,
      showError: w,
      loadingHistory: _,
      hasStartedChat: M,
      connectionStatus: D,
      sendMessage: j,
      endChat: Pe,
      loadChatHistory: fe,
      connect: ge,
      reconnect: we,
      cleanup: S,
      humanAgent: R,
      onTakeover: W,
      submitRating: V,
      submitForm: Ae,
      currentForm: Be,
      getWorkflowState: Ke,
      proceedWorkflow: Re,
      onWorkflowState: _e,
      onWorkflowProceeded: Ge,
      currentSessionId: Je,
      setToken: lt,
      setWidgetId: ue,
      startVoice: pe,
      sendVoiceAudio: oe,
      stopVoice: ct
    } = Bg(), { displayText: nt, isStreaming: ke } = Gg(l, () => ms(() => pi()));
    Yg(l);
    const ye = re(""), Ue = re(!0), rt = re(""), Ie = re(!1), pt = (c) => {
      const g = c.target;
      ye.value = g.value;
    };
    let ut = null;
    const gt = () => {
      ut && ut.disconnect(), ut = new MutationObserver((g) => {
        let u = !1, X = !1;
        g.forEach((he) => {
          if (he.type === "childList") {
            const ie = Array.from(he.addedNodes).some(
              (Ve) => {
                var Le;
                return Ve.nodeType === Node.ELEMENT_NODE && (Ve.matches("input, textarea") || ((Le = Ve.querySelector) == null ? void 0 : Le.call(Ve, "input, textarea")));
              }
            ), et = Array.from(he.removedNodes).some(
              (Ve) => {
                var Le;
                return Ve.nodeType === Node.ELEMENT_NODE && (Ve.matches("input, textarea") || ((Le = Ve.querySelector) == null ? void 0 : Le.call(Ve, "input, textarea")));
              }
            );
            ie && (X = !0, u = !0), et && (u = !0);
          }
        }), u && (clearTimeout(gt.timeoutId), gt.timeoutId = setTimeout(() => {
          Ee();
        }, X ? 50 : 100));
      });
      const c = document.querySelector(".widget-container") || document.body;
      ut.observe(c, {
        childList: !0,
        subtree: !0
      });
    };
    gt.timeoutId = null;
    let z = [];
    const Ee = () => {
      ae();
      const c = [
        '.widget-container input[type="text"]',
        '.chat-container input[type="text"]',
        ".message-input input",
        ".welcome-message-field",
        ".ask-anything-field",
        'input[placeholder*="message"]',
        'input[placeholder*="Type"]',
        'input[placeholder*="Ask"]',
        "input.message-input",
        "textarea",
        // More specific selectors for the widget context
        ".widget-container input",
        ".chat-input input",
        "input"
      ];
      let g = [];
      for (const u of c) {
        const X = document.querySelectorAll(u);
        if (X.length > 0) {
          g = Array.from(X);
          break;
        }
      }
      g.length !== 0 && (z = g, g.forEach((u) => {
        u.addEventListener("input", p, !0), u.addEventListener("keyup", p, !0), u.addEventListener("change", p, !0), u.addEventListener("keypress", x, !0), u.addEventListener("keydown", N, !0);
      }));
    }, ae = () => {
      z.forEach((c) => {
        c.removeEventListener("input", p), c.removeEventListener("keyup", p), c.removeEventListener("change", p), c.removeEventListener("keypress", x), c.removeEventListener("keydown", N);
      }), z = [];
    }, m = (c) => !!(c && c.closest && c.closest(".form-message, .form-fullscreen, .cm-email-gate")), p = (c) => {
      if (m(c.target)) return;
      const g = c.target;
      ye.value = g.value;
    }, x = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), b());
    }, N = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), b());
    }, L = (c) => {
      const g = c.target, u = document.querySelector(".header-menu-container");
      document.querySelector(".header-menu-btn");
      const X = document.querySelector(".header-dropdown-menu");
      X && !(u != null && u.contains(g)) && (X.style.display = "none");
    }, O = re(!0), q = (c) => !c || c === "undefined" || c === "null" || typeof c == "string" && c.trim() === "" ? null : c, $ = re(q(((ha = window.__INITIAL_DATA__) == null ? void 0 : ha.initialToken) || localStorage.getItem(Hs)));
    ce(() => !!$.value);
    const F = re(null), P = re(!1), ne = re(!1), H = re(!1), K = re(!1), Y = re("Ready to talk"), le = re("");
    let xe = null, Q = null, je = null, Ne = null, it = 0, h = !1, y = null, C = null;
    t.initialAuthError && (F.value = t.initialAuthError, P.value = !0, O.value = !1), o();
    const T = window.__INITIAL_DATA__;
    if (T != null && T.initialToken) {
      const c = q(T.initialToken);
      c && ($.value = c, window.parent.postMessage({
        type: "TOKEN_UPDATE",
        token: c
      }, "*"), Ie.value = !0);
    }
    const B = re(!1);
    (T == null ? void 0 : T.allowAttachments) !== void 0 && (B.value = T.allowAttachments);
    const G = re(null), {
      chatStyles: te,
      chatIconStyles: Te,
      agentBubbleStyles: Se,
      userBubbleStyles: Me,
      messageNameStyles: ve,
      headerBorderStyles: ft,
      photoUrl: st,
      shadowStyle: Ye
    } = Hp(s), Yt = re(null), {
      uploadedAttachments: qt,
      previewModal: fi,
      previewFile: pn,
      formatFileSize: ns,
      isImageAttachment: hi,
      getDownloadUrl: ss,
      getPreviewUrl: $t,
      handleFileSelect: gn,
      handleDrop: ws,
      handleDragOver: ks,
      handleDragLeave: is,
      handlePaste: xs,
      removeAttachment: Xt,
      openPreview: rs,
      closePreview: qn,
      openFilePicker: As,
      isImage: Ts
    } = Vp($, Yt);
    ce(() => l.value.some(
      (c) => c.message_type === "form" && (!c.isSubmitted || c.isSubmitted === !1)
    ));
    const Zt = ce(() => {
      var c;
      return M.value && Ie.value || !xr.value ? D.value === "connected" && !d.value : Ps(rt.value.trim()) && D.value === "connected" && !d.value || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.workflow);
    }), se = ce(() => D.value === "connected" ? Bt.value ? "Ask me anything..." : "Type a message..." : "Connecting..."), b = async () => {
      if (!ye.value.trim() && qt.value.length === 0) return;
      !M.value && rt.value && await Rn();
      const c = qt.value.map((u) => ({
        content: u.content,
        // base64 content
        filename: u.filename,
        content_type: u.type,
        size: u.size
      }));
      await j(ye.value, rt.value, c), qt.value.forEach((u) => {
        u.url && u.url.startsWith("blob:") && URL.revokeObjectURL(u.url), u.file_url && u.file_url.startsWith("blob:") && URL.revokeObjectURL(u.file_url);
      }), ye.value = "", qt.value = [];
      const g = document.querySelector('input[placeholder*="Type a message"]');
      g && (g.value = ""), setTimeout(() => {
        Ee();
      }, 500);
    }, U = (c) => {
      Zt.value && (ye.value = c, b());
    }, Z = () => {
      window.parent.postMessage({ type: "WIDGET_MINIMIZE" }, "*");
    }, Qe = (c, g, u = 16e3) => {
      const X = g / u, he = new Int16Array(Math.max(1, Math.floor(c.length / X)));
      for (let ie = 0; ie < he.length; ie++) {
        const et = Math.floor(ie * X), Ve = Math.min(c.length, Math.floor((ie + 1) * X));
        let Le = 0;
        for (let mn = et; mn < Ve; mn++) Le += c[mn];
        const Kn = Math.max(-1, Math.min(1, Le / Math.max(1, Ve - et)));
        he[ie] = Kn < 0 ? Kn * 32768 : Kn * 32767;
      }
      return he.buffer;
    }, vt = async (c) => {
      if (!Q) return;
      const g = new Int16Array(c), u = Q.createBuffer(1, g.length, 24e3), X = u.getChannelData(0);
      for (let ie = 0; ie < g.length; ie++) X[ie] = g[ie] / 32768;
      const he = Q.createBufferSource();
      he.buffer = u, he.connect(Q.destination), it = Math.max(it, Q.currentTime), he.start(it), it += u.duration;
    }, ot = () => {
      try {
        y == null || y.stop();
      } catch {
      }
      y == null || y.disconnect(), C == null || C.disconnect(), y = null, C = null;
    }, xt = () => {
      if (!Q) return;
      ot(), y = Q.createOscillator(), C = Q.createGain(), y.frequency.value = 425;
      const c = Q.currentTime;
      C.gain.setValueAtTime(1e-4, c);
      for (let g = 0.05; g < 12; g += 1.1)
        C.gain.setValueAtTime(0.07, c + g), C.gain.setValueAtTime(1e-4, c + g + 0.48);
      y.connect(C), C.connect(Q.destination), y.start();
    }, Et = () => {
      ct(Cn), ot(), je == null || je.disconnect(), Ne == null || Ne.disconnect(), xe == null || xe.getTracks().forEach((c) => c.stop()), Q == null || Q.close(), je = null, Ne = null, xe = null, Q = null, it = 0, h = !1, K.value = !1, Y.value = "Ready to talk";
    }, Cn = {
      voice_ready: () => {
        ot(), Y.value = "Connected…";
      },
      voice_listening: () => {
        h = !0, Y.value = "Listening…";
      },
      voice_transcript: (c) => {
        le.value = (c == null ? void 0 : c.text) || "", (c == null ? void 0 : c.role) === "assistant" ? (Y.value = c != null && c.finished ? "Listening…" : "Speaking…", c != null && c.finished && (h = !0)) : Y.value = "Thinking…";
      },
      voice_interrupted: () => {
        it = (Q == null ? void 0 : Q.currentTime) || 0, Y.value = "Listening…";
      },
      voice_audio: async (c) => {
        const g = c instanceof ArrayBuffer ? c : c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength);
        await vt(g);
      },
      voice_error: (c) => {
        Y.value = (c == null ? void 0 : c.message) || "Voice call ended unexpectedly";
      },
      voice_ended: () => {
        (xe || Q) && Et();
      }
    }, Ss = async () => {
      if (K.value) {
        Et();
        return;
      }
      if (!n.value || !$.value) {
        Y.value = "Open the chat first, then try again.";
        return;
      }
      try {
        Y.value = "Requesting microphone…", xe = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0 } }), Q = new AudioContext(), await Q.resume(), it = Q.currentTime, h = !1, K.value = !0, Y.value = "Ringing…", xt(), pe(Cn), Ne = Q.createMediaStreamSource(xe), je = Q.createScriptProcessor(4096, 1, 1), je.onaudioprocess = (c) => {
          !Q || !h || oe(Qe(c.inputBuffer.getChannelData(0), Q.sampleRate));
        }, Ne.connect(je), je.connect(Q.destination);
      } catch (c) {
        console.error("Unable to start voice call", c), Et(), Y.value = "Microphone or voice connection unavailable.";
      }
    }, mt = (c) => {
      c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), b());
    }, Rn = async () => {
      var c, g, u, X, he;
      try {
        if (!n.value)
          return console.error("Widget ID is not available"), F.value = "Widget ID is not available. Please refresh and try again.", P.value = !0, !1;
        const ie = new URL(`${oi.API_URL}/widgets/${n.value}`);
        rt.value.trim() && Ps(rt.value.trim()) && ie.searchParams.append("email", rt.value.trim());
        const et = {
          Accept: "application/json",
          "Content-Type": "application/json"
        };
        $.value && (et.Authorization = `Bearer ${$.value}`);
        const Ve = await fetch(ie, {
          headers: et
        });
        if (Ve.status === 401) {
          Ie.value = !1;
          try {
            const ls = (await Ve.json()).detail || "";
            (ls.includes("generate-token") || ls.includes("API key") || ls.includes("Token required")) && (ne.value = !0, F.value = "Widget authentication not configured. Please contact the website administrator.", P.value = !0, localStorage.removeItem(Hs), $.value = null);
          } catch {
            F.value = "Authentication required. Your token has expired or is invalid. Please refresh the page.", P.value = !0, localStorage.removeItem(Hs), $.value = null;
          }
          return !1;
        }
        if (!Ve.ok) {
          try {
            const mn = await Ve.json();
            F.value = mn.detail || `Error: ${Ve.statusText}`;
          } catch {
            F.value = `Error: ${Ve.statusText}. Please try again.`;
          }
          return P.value = !0, !1;
        }
        const Le = await Ve.json();
        return Le.token && ($.value = Le.token, localStorage.setItem(Hs, Le.token), window.parent.postMessage({ type: "TOKEN_UPDATE", token: Le.token }, "*")), Ie.value = !0, F.value = null, P.value = !1, lt($.value || void 0), await ge() ? (await di(), (c = Le.agent) != null && c.customization && r(Le.agent.customization), Le.agent && !(Le != null && Le.human_agent) && (i.value = Le.agent.name), Le != null && Le.human_agent && (R.value = Le.human_agent), ((g = Le.agent) == null ? void 0 : g.allow_attachments) !== void 0 && (B.value = Le.agent.allow_attachments), H.value = !!((u = Le.agent) != null && u.voice_enabled), ((X = Le.agent) == null ? void 0 : X.workflow) !== void 0 && (window.__INITIAL_DATA__ = window.__INITIAL_DATA__ || {}, window.__INITIAL_DATA__.workflow = Le.agent.workflow), (he = Le.agent) != null && he.workflow && await Ke(), !0) : (console.error("Failed to connect to chat service"), F.value = "Failed to connect to chat service. Please try again.", P.value = !0, !1);
      } catch (ie) {
        return console.error("Error checking authorization:", ie), F.value = "An unexpected error occurred. Please try again.", P.value = !0, Ie.value = !1, !1;
      } finally {
        O.value = !1;
      }
    }, di = async () => {
      !M.value && Ie.value && (M.value = !0, await fe());
    }, pi = () => {
      G.value && (G.value.scrollTop = G.value.scrollHeight);
    };
    jt(() => l.value, (c) => {
      ms(() => {
        pi();
      });
    }, { deep: !0 }), jt(D, (c, g) => {
      c === "connected" && g !== "connected" && setTimeout(Ee, 100);
    }), jt(() => l.value.length, (c, g) => {
      c > 0 && g === 0 && setTimeout(Ee, 100);
    });
    let Xo = null;
    jt(() => l.value, (c) => {
      const g = c[c.length - 1];
      !hl(g) || g === Xo || (Xo = g, fu(g));
    }, { deep: !0 });
    const uu = async () => {
      await we() && await Rn();
    }, Zo = re(!1), gi = re(0), mr = re(""), nn = re(0), sn = re(!1), _t = re({}), bt = re(!1), yt = re({}), Hn = re(!1), Es = re(null), Jo = re("Start Chat"), Wn = re(!1), Ct = re(null);
    ce(() => {
      var g;
      const c = l.value[l.value.length - 1];
      return ((g = c == null ? void 0 : c.attributes) == null ? void 0 : g.request_rating) || !1;
    });
    const Cs = ce(() => {
      var g;
      if (!((g = window.__INITIAL_DATA__) != null && g.workflow))
        return !1;
      const c = l.value.find((u) => u.message_type === "rating");
      return (c == null ? void 0 : c.isSubmitted) === !0;
    }), jn = ce(
      () => Qi(R.value.human_agent_profile_pic)
    ), fu = async (c) => {
      var g, u, X, he, ie;
      if (hl(c)) {
        try {
          if (c.session_id && $.value && n.value) {
            const et = new URL(`${oi.API_URL}/widgets/${n.value}/end-chat`);
            et.searchParams.append("session_id", c.session_id), (g = c.attributes) != null && g.end_chat_reason && et.searchParams.append("reason", c.attributes.end_chat_reason), (u = c.attributes) != null && u.end_chat_description && et.searchParams.append("description", c.attributes.end_chat_description);
            const Ve = await fetch(et, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${$.value}`,
                "Content-Type": "application/json"
              }
            });
            if (Ve.ok) {
              const Le = await Ve.json();
              console.info(`✓ Chat session closed on backend: ${Le.session_id}`);
            } else
              console.warn(`Failed to close session on backend: ${Ve.status}`);
          }
        } catch (et) {
          console.error("Error calling end-chat API:", et);
        }
        if ((X = c.attributes) != null && X.end_chat && ((he = c.attributes) != null && he.request_rating)) {
          const et = c.agent_name || ((ie = R.value) == null ? void 0 : ie.human_agent_name) || i.value || "our agent";
          l.value.push({
            message: `Rate the chat session that you had with ${et}`,
            message_type: "rating",
            created_at: (/* @__PURE__ */ new Date()).toISOString(),
            session_id: c.session_id,
            agent_name: et,
            showFeedback: !1
          }), Je.value = c.session_id;
        }
      }
    }, hu = (c) => {
      sn.value || (nn.value = c);
    }, du = () => {
      if (!sn.value) {
        const c = l.value[l.value.length - 1];
        nn.value = (c == null ? void 0 : c.selectedRating) || 0;
      }
    }, pu = async (c) => {
      if (!sn.value) {
        nn.value = c;
        const g = l.value[l.value.length - 1];
        g && g.message_type === "rating" && (g.showFeedback = !0, g.selectedRating = c);
      }
    }, gu = async (c, g, u = null) => {
      try {
        sn.value = !0, await V(g, u);
        const X = l.value.find((he) => he.message_type === "rating");
        X && (X.isSubmitted = !0, X.finalRating = g, X.finalFeedback = u);
      } catch (X) {
        console.error("Failed to submit rating:", X);
      } finally {
        sn.value = !1;
      }
    }, mu = (c) => {
      const g = {};
      for (const u of c.fields) {
        const X = _t.value[u.name], he = _r(u, X);
        he && (g[u.name] = he);
      }
      return yt.value = g, Object.keys(g).length === 0;
    }, _u = async (c) => {
      if (!(bt.value || !mu(c)))
        try {
          bt.value = !0, await Ae(_t.value);
          const u = l.value.findIndex(
            (X) => X.message_type === "form" && (!X.isSubmitted || X.isSubmitted === !1)
          );
          u !== -1 && l.value.splice(u, 1), _t.value = {}, yt.value = {};
        } catch (u) {
          console.error("Failed to submit form:", u);
        } finally {
          bt.value = !1;
        }
    }, Dt = (c, g) => {
      var u, X;
      if (_t.value[c] = g, g && g.toString().trim() !== "") {
        let he = null;
        if ((u = Ct.value) != null && u.fields && (he = Ct.value.fields.find((ie) => ie.name === c)), !he && ((X = Be.value) != null && X.fields) && (he = Be.value.fields.find((ie) => ie.name === c)), he) {
          const ie = _r(he, g);
          ie ? (yt.value[c] = ie, console.log(`Validation error for ${c}:`, ie)) : delete yt.value[c];
        }
      } else
        delete yt.value[c], console.log(`Cleared error for ${c}`);
    }, yu = (c) => {
      const g = c.replace(/\D/g, "");
      return g.length >= 7 && g.length <= 15;
    }, _r = (c, g) => {
      if (c.required && (!g || g.toString().trim() === ""))
        return `${c.label} is required`;
      if (!g || g.toString().trim() === "")
        return null;
      if (c.type === "email" && !Ps(g))
        return "Please enter a valid email address";
      if (c.type === "tel" && !yu(g))
        return "Please enter a valid phone number";
      if ((c.type === "text" || c.type === "textarea") && c.minLength && g.length < c.minLength)
        return `${c.label} must be at least ${c.minLength} characters`;
      if ((c.type === "text" || c.type === "textarea") && c.maxLength && g.length > c.maxLength)
        return `${c.label} must not exceed ${c.maxLength} characters`;
      if (c.type === "number") {
        const u = parseFloat(g);
        if (isNaN(u))
          return `${c.label} must be a valid number`;
        if (c.minLength && u < c.minLength)
          return `${c.label} must be at least ${c.minLength}`;
        if (c.maxLength && u > c.maxLength)
          return `${c.label} must not exceed ${c.maxLength}`;
      }
      return null;
    }, vu = async () => {
      if (!(bt.value || !Ct.value))
        try {
          bt.value = !0, yt.value = {};
          let c = !1;
          for (const g of Ct.value.fields || []) {
            const u = _t.value[g.name], X = _r(g, u);
            X && (yt.value[g.name] = X, c = !0, console.log(`Validation error for field ${g.name}:`, X));
          }
          if (c) {
            bt.value = !1, console.log("Validation failed, not submitting");
            return;
          }
          await Ae(_t.value), Wn.value = !1, Ct.value = null, _t.value = {};
        } catch (c) {
          console.error("Failed to submit full screen form:", c);
        } finally {
          bt.value = !1, console.log("Full screen form submission completed");
        }
    }, bu = (c, g) => {
      if (console.log("handleViewDetails called with:", { product: c, shopDomain: g }), !c) {
        console.error("No product provided to handleViewDetails");
        return;
      }
      let u = null;
      if (c.handle && g)
        u = `https://${g}/products/${c.handle}`;
      else if (c.id && g)
        u = `https://${g}/products/${c.id}`;
      else if (g) {
        if (!c.handle && !c.id) {
          console.error("Product handle and ID are both missing! Product:", c), alert("Unable to open product: Product information incomplete.");
          return;
        }
      } else {
        console.error("Shop domain is missing! Product:", c), alert("Unable to open product: Shop domain not available. Please contact support.");
        return;
      }
      u && (console.log("Opening product URL:", u), window.open(u, "_blank"));
    }, wu = (c) => {
      if (!c) return "";
      let g = c.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "");
      const u = [];
      return g = g.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (X, he, ie) => {
        const et = `__MARKDOWN_LINK_${u.length}__`;
        return console.log("Found markdown link:", X, "-> placeholder:", et), u.push(X), et;
      }), console.log("After replacing markdown links with placeholders:", g), console.log("Markdown links array:", u), g = g.replace(/https?:\/\/[^\s\)]+/g, "[link removed]"), console.log("After removing standalone URLs:", g), u.forEach((X, he) => {
        g = g.replace(`__MARKDOWN_LINK_${he}__`, X), console.log(`Restored markdown link ${he}:`, X);
      }), g = g.replace(/\n\s*\n\s*\n/g, `

`).trim(), g;
    }, Qo = re(!1);
    re(!1);
    const ea = ce(() => {
      var c;
      return !!((c = R.value) != null && c.human_agent_name);
    }), ku = ce(() => B.value && ea.value && qt.value.length < Al), xu = async () => {
      try {
        Hn.value = !1, Es.value = null, await Re();
      } catch (c) {
        console.error("Failed to proceed workflow:", c);
      }
    }, yr = async (c) => {
      try {
        if (!c.userInputValue || !c.userInputValue.trim())
          return;
        const g = c.userInputValue.trim();
        c.isSubmitted = !0, c.submittedValue = g, await j(g, rt.value);
      } catch (g) {
        console.error("Failed to submit user input:", g), c.isSubmitted = !1, c.submittedValue = null;
      }
    }, vr = async () => {
      var c, g, u;
      try {
        let X = 0;
        const he = 50;
        for (; !((c = window.__INITIAL_DATA__) != null && c.widgetId) && X < he; )
          await new Promise((et) => setTimeout(et, 100)), X++;
        return (g = window.__INITIAL_DATA__) != null && g.widgetId ? (ue(window.__INITIAL_DATA__.widgetId), await Rn() ? ((u = window.__INITIAL_DATA__) != null && u.workflow && Ie.value && await Ke(), !0) : (D.value = "connected", !1)) : (console.error("Widget data not available after waiting"), !1);
      } catch (X) {
        return console.error("Failed to initialize widget:", X), !1;
      }
    };
    window.addEventListener("message", (c) => {
      c.source === window.parent && (!c.data || typeof c.data.type != "string" || (c.data.type === "SCROLL_TO_BOTTOM" && pi(), c.data.type === "TOKEN_RECEIVED" && localStorage.setItem(Hs, c.data.token), c.data.type === "WIDGET_VISIBILITY" && (ua.value = !!c.data.open), c.data.type === "WIDGET_DISPLAY" && (Ar.value = {
        mode: c.data.mode,
        width: c.data.width,
        height: c.data.height,
        hotkey: c.data.hotkey
      }), c.data.type === "PREFILL_MESSAGE" && typeof c.data.text == "string" && (ye.value = c.data.text.slice(0, 2e3), ms(() => {
        const g = document.querySelector(
          ".message-input input, .welcome-message-field"
        );
        g == null || g.focus();
      }))));
    });
    const Au = () => {
      W(async () => {
        await Rn();
      }), _e((c) => {
        var g;
        if (Jo.value = c.button_text || "Start Chat", c.type === "landing_page")
          Es.value = c.landing_page_data, Hn.value = !0, Wn.value = !1;
        else if (c.type === "form" || c.type === "display_form")
          if (((g = c.form_data) == null ? void 0 : g.form_full_screen) === !0)
            Ct.value = c.form_data, Wn.value = !0, Hn.value = !1;
          else {
            const u = {
              message: "",
              message_type: "form",
              attributes: {
                form_data: c.form_data
              },
              created_at: (/* @__PURE__ */ new Date()).toISOString(),
              isSubmitted: !1
            };
            l.value.findIndex(
              (he) => he.message_type === "form" && !he.isSubmitted
            ) === -1 && l.value.push(u), Hn.value = !1, Wn.value = !1;
          }
        else
          Hn.value = !1, Wn.value = !1;
      }), Ge((c) => {
        console.log("Workflow proceeded:", c);
      });
    }, Tu = async () => {
      try {
        await vr(), await Ke();
      } catch (c) {
        throw console.error("Failed to start new conversation:", c), c;
      }
    }, ta = ce(
      () => {
        var c;
        return s.value.allow_new_chat === !0 && l.value.length > 0 && !((c = R.value) != null && c.human_agent_name) && !Vn.value;
      }
    ), os = re(!1), In = re(!1);
    let mi = null;
    const _i = () => {
      In.value = !1, mi && (clearTimeout(mi), mi = null);
    }, na = () => {
      if (!os.value) {
        if (!In.value) {
          In.value = !0, mi = setTimeout(_i, 8e3);
          return;
        }
        _i(), Su();
      }
    }, Su = async () => {
      if (!os.value) {
        os.value = !0;
        try {
          await Pe(), R.value = {}, ye.value = "", qt.value = [], await vr();
        } catch (c) {
          console.error("Failed to start a new chat:", c);
        } finally {
          os.value = !1;
        }
      }
    }, Eu = async () => {
      Cs.value = !1, l.value = [], R.value = {}, await Tu();
    };
    lr(async () => {
      await vr(), Au(), gt(), document.addEventListener("click", L), (() => {
        const g = l.value.length > 0, u = D.value === "connected", X = document.querySelector('input[type="text"], textarea') !== null;
        return g || u || X;
      })() && setTimeout(Ee, 100);
    }), li(() => {
      Et(), window.removeEventListener("message", (c) => {
        c.data.type === "SCROLL_TO_BOTTOM" && pi();
      }), document.removeEventListener("click", L), ut && (ut.disconnect(), ut = null), gt.timeoutId && (clearTimeout(gt.timeoutId), gt.timeoutId = null), ae(), S();
    });
    const as = ce(() => s.value.chat_style === "AURORA"), Bt = ce(() => s.value.chat_style === "ASK_ANYTHING" || as.value), sa = ce(() => s.value.customization_metadata), yi = ce(() => {
      var g;
      const c = (g = sa.value) == null ? void 0 : g.avatar_style;
      return c === "orb" ? !0 : c === "photo" ? !1 : as.value && !s.value.photo_url;
    }), Rs = ce(() => {
      var c;
      return Up(i.value || "", (c = sa.value) == null ? void 0 : c.orb_variant);
    }), Cu = {
      GLASS: "theme-glass",
      TERMINAL: "theme-terminal",
      PLAYFUL: "theme-playful",
      CALM_MINT: "theme-calm",
      SUNRISE: "theme-sunrise"
    }, Ru = ce(() => Cu[s.value.chat_style] || ""), Iu = ce(() => om(s.value.chat_style, {
      chat_background_color: s.value.chat_background_color,
      chat_text_color: s.value.chat_text_color,
      accent_color: s.value.accent_color,
      font_family: s.value.font_family
    })), br = ce(
      () => Array.isArray(s.value.quick_actions) ? s.value.quick_actions.filter((c) => !!c && c.trim().length > 0) : []
    ), ia = ce(() => (s.value.welcome_message || "").trim()), ra = ce(
      () => !Bt.value && l.value.length === 0 && !_.value && !Vn.value
    ), Lu = ce(
      () => ra.value && ia.value.length > 0
    ), Ou = ce(
      () => ra.value && !Cs.value && br.value.length > 0
    ), vi = ce(() => s.value.show_citations === !0), oa = ce(() => zp(s.value.show_ai_disclaimer, ea.value)), Nu = (c) => /^[0-9a-f]{16,}$/i.test(c) || /^[0-9a-f-]{32,}$/i.test(c), wr = (c) => {
      const g = (c || "").trim().toLowerCase();
      return !g || g === "unknown" ? "Knowledge base" : g.charAt(0).toUpperCase() + g.slice(1);
    }, kr = (c) => {
      let g = ((c == null ? void 0 : c.name) || "").trim();
      return !g || (g = g.replace(/^[0-9a-f]{16,}[_-]/i, "").replace(/\.(pdf|txt|md|html?|docx?|csv|json)$/i, ""), !g || Nu(g)) ? wr(c == null ? void 0 : c.type) : g;
    }, aa = (c) => {
      const g = kr(c), u = wr(c == null ? void 0 : c.type);
      return g === u ? u : `${g} · ${u}`;
    }, xr = ce(() => s.value.collect_email === !0 && !Bt.value), la = re(!1), Ln = re(""), Is = re(!1), Vn = ce(() => !M.value && xr.value && !la.value), ca = async () => {
      const c = rt.value.trim();
      if (!c) {
        Ln.value = "Please enter your email address.";
        return;
      }
      if (!Ps(c)) {
        Ln.value = "Please enter a valid email address.";
        return;
      }
      Ln.value = "", Is.value = !0;
      try {
        await Rn(), la.value = !0;
      } catch {
        Ln.value = "Something went wrong. Please try again.";
      } finally {
        Is.value = !1;
      }
    }, Ar = re(null), ua = re(!0), Tr = { mode: "floating", width: 400, height: 560 }, bi = ce(
      () => {
        var c;
        return Ar.value || ((c = s.value.customization_metadata) == null ? void 0 : c.widget_display) || null;
      }
    ), Pu = ce(() => {
      const c = bi.value;
      return c ? typeof c.mode == "string" && c.mode !== Tr.mode || typeof c.width == "number" && c.width !== Tr.width || typeof c.height == "number" && c.height !== Tr.height : !1;
    }), Mu = ce(() => {
      var g;
      const c = {
        width: "100%",
        height: "100%",
        borderRadius: "var(--radius-lg)"
      };
      if (Pu.value) {
        const u = (g = bi.value) == null ? void 0 : g.mode;
        return u === "sidebar-left" || u === "sidebar-right" ? { ...c, borderRadius: "0" } : c;
      }
      return Bt.value ? window.innerWidth <= 768 ? {
        ...c,
        width: "100vw",
        height: "100vh",
        maxWidth: "100vw",
        maxHeight: "100vh",
        minWidth: "unset",
        borderRadius: "0"
      } : window.innerWidth <= 1024 ? {
        ...c,
        width: "95%",
        maxWidth: "700px",
        minWidth: "500px",
        height: "650px"
      } : {
        ...c,
        width: "100%",
        maxWidth: "400px",
        minWidth: "400px",
        height: "580px"
      } : c;
    }), fa = ce(() => Bt.value && l.value.length === 0), Du = ["form", "user_input", "rating", "product", "shopify_output"], Fu = ce(
      () => l.value.some(
        (c) => Du.includes(c.message_type) || Array.isArray(c.attachments) && c.attachments.length > 0
      )
    ), $u = ce(() => {
      var g, u;
      return Bt.value ? !0 : (((g = bi.value) == null ? void 0 : g.mode) === "ask-ai" || ((u = bi.value) == null ? void 0 : u.mode) === "search-bar") && !B.value;
    }), Sr = ce(
      () => $u.value && Ue.value && !Hn.value && !Wn.value && !Vn.value && !Cs.value && !Fu.value
    );
    jt(Sr, (c) => {
      window.parent.postMessage({ type: "WIDGET_SURFACE", palette: c }, "*");
    }, { immediate: !0 });
    const Bu = ce(
      () => s.value.welcome_subtitle || `Ask a question — ${i.value || "the assistant"} answers from what it knows.`
    ), Uu = ce(() => {
      var c;
      return ((c = Ar.value) == null ? void 0 : c.hotkey) !== !1;
    });
    return (c, g) => P.value && ne.value ? (k(), A("div", lm, [
      v("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: Z
      }, "×"),
      g[20] || (g[20] = Mr('<div class="widget-unavailable-card" data-v-66f5b1d6><div class="widget-unavailable-icon-wrapper" data-v-66f5b1d6><svg class="widget-unavailable-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-66f5b1d6><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-66f5b1d6></path><path d="M9 12l2 2 4-4" data-v-66f5b1d6></path></svg></div><h2 class="widget-unavailable-title" data-v-66f5b1d6>Chat Unavailable</h2><p class="widget-unavailable-message" data-v-66f5b1d6> This chat widget is not currently configured. Please contact the website administrator to enable chat support. </p><div class="widget-unavailable-footer" data-v-66f5b1d6><a class="cm-powered-link" href="https://chat.growmiq.io/" target="_blank" rel="noopener" data-v-66f5b1d6><span class="cm-powered-prefix" data-v-66f5b1d6>Powered by </span><strong class="cm-brand" data-v-66f5b1d6>Growmiq mini</strong></a></div></div>', 1))
    ])) : P.value ? (k(), A("div", cm, [
      v("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: Z
      }, "×"),
      v("div", um, [
        g[21] || (g[21] = Mr('<div class="auth-error-header" data-v-66f5b1d6><svg class="auth-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-66f5b1d6><circle cx="12" cy="12" r="10" data-v-66f5b1d6></circle><line x1="12" y1="8" x2="12" y2="12" data-v-66f5b1d6></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-66f5b1d6></line></svg><h2 data-v-66f5b1d6>Authentication Error</h2></div>', 1)),
        v("p", fm, J(F.value), 1),
        v("button", {
          class: "auth-error-refresh-btn",
          onClick: g[0] || (g[0] = () => c.window.location.reload())
        }, " Refresh Page ")
      ])
    ])) : n.value && !P.value ? (k(), A("div", {
      key: 2,
      class: De(["chat-container cm-surface", [{ collapsed: !Ue.value, "ask-anything-style": Bt.value, aurora: as.value }, Ru.value]]),
      style: be({ ...E(Ye), ...Mu.value, ...Iu.value })
    }, [
      O.value ? (k(), A("div", hm, g[22] || (g[22] = [
        Mr('<div class="loading-spinner" data-v-66f5b1d6><div class="dot" data-v-66f5b1d6></div><div class="dot" data-v-66f5b1d6></div><div class="dot" data-v-66f5b1d6></div></div><div class="loading-text" data-v-66f5b1d6>Initializing chat...</div>', 2)
      ]))) : ee("", !0),
      !O.value && E(D) !== "connected" ? (k(), A("div", {
        key: 1,
        class: De(["connection-status", E(D)])
      }, [
        E(D) === "connecting" ? (k(), A("div", dm, g[23] || (g[23] = [
          yn(" Connecting to chat service... ", -1),
          v("div", { class: "loading-dots" }, [
            v("div", { class: "dot" }),
            v("div", { class: "dot" }),
            v("div", { class: "dot" })
          ], -1)
        ]))) : E(D) === "failed" ? (k(), A("div", pm, [
          g[24] || (g[24] = yn(" Connection failed. ", -1)),
          v("button", {
            onClick: uu,
            class: "reconnect-button"
          }, " Click here to reconnect ")
        ])) : ee("", !0)
      ], 2)) : ee("", !0),
      E(w) ? (k(), A("div", {
        key: 2,
        class: "error-alert",
        style: be(E(Te))
      }, J(E(f)), 5)) : ee("", !0),
      Sr.value ? (k(), xc(Fp, {
        key: 3,
        messages: E(l),
        draft: ye.value,
        "agent-name": E(i),
        suggestions: br.value,
        "welcome-title": E(s).welcome_title,
        "welcome-subtitle": Bu.value,
        placeholder: se.value,
        "input-enabled": Zt.value,
        loading: E(d),
        "show-citations": vi.value,
        disclaimer: oa.value ? E(dl) : "",
        active: ua.value,
        hotkey: Uu.value,
        "can-start-new-chat": ta.value,
        "starting-new-chat": os.value,
        "new-chat-armed": In.value,
        onNewChat: na,
        onCancelNewChat: _i,
        "citation-label": kr,
        "citation-tooltip": aa,
        "display-text": E(nt),
        "is-streaming": E(ke),
        "onUpdate:draft": g[1] || (g[1] = (u) => ye.value = u),
        onSend: b,
        onAsk: U,
        onClose: Z
      }, null, 8, ["messages", "draft", "agent-name", "suggestions", "welcome-title", "welcome-subtitle", "placeholder", "input-enabled", "loading", "show-citations", "disclaimer", "active", "hotkey", "can-start-new-chat", "starting-new-chat", "new-chat-armed", "display-text", "is-streaming"])) : fa.value ? (k(), A("div", {
        key: 4,
        class: De(["welcome-message-section", { aurora: as.value }]),
        style: be(E(te))
      }, [
        v("div", gm, [
          v("div", mm, [
            yi.value ? (k(), A("div", {
              key: 0,
              class: "welcome-orb",
              style: be(Rs.value)
            }, null, 4)) : E(st) ? (k(), A("img", {
              key: 1,
              src: E(st),
              alt: E(i),
              class: "welcome-avatar"
            }, null, 8, _m)) : ee("", !0),
            v("h1", ym, J(E(s).welcome_title || `Welcome to ${E(i)}`), 1),
            v("p", vm, J(E(s).welcome_subtitle || "I'm here to help you with anything you need. What can I assist you with today?"), 1)
          ])
        ]),
        v("div", bm, [
          !E(M) && !Ie.value && xr.value ? (k(), A("div", wm, [
            On(v("input", {
              "onUpdate:modelValue": g[2] || (g[2] = (u) => rt.value = u),
              type: "email",
              placeholder: "Enter your email address",
              disabled: E(d) || E(D) !== "connected",
              class: De([{
                invalid: rt.value.trim() && !E(Ps)(rt.value.trim()),
                disabled: E(D) !== "connected"
              }, "welcome-email-input"])
            }, null, 10, km), [
              [Xn, rt.value]
            ])
          ])) : ee("", !0),
          v("div", xm, [
            On(v("input", {
              "onUpdate:modelValue": g[3] || (g[3] = (u) => ye.value = u),
              type: "text",
              placeholder: se.value,
              onKeypress: mt,
              onInput: pt,
              onChange: pt,
              disabled: !Zt.value,
              class: De([{ disabled: !Zt.value }, "welcome-message-field"])
            }, null, 42, Am), [
              [Xn, ye.value]
            ]),
            v("button", {
              class: De(["welcome-send-button", { "aurora-send": as.value }]),
              style: be(E(Me)),
              onClick: b,
              disabled: !ye.value.trim() || !Zt.value
            }, [
              as.value ? (k(), A("svg", Sm, g[25] || (g[25] = [
                v("path", {
                  d: "M12 19V5M12 5L5 12M12 5L19 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ]))) : (k(), A("svg", Em, g[26] || (g[26] = [
                v("path", {
                  d: "M5 12L3 21L21 12L3 3L5 12ZM5 12L13 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ])))
            ], 14, Tm)
          ])
        ]),
        v("div", {
          class: "powered-by-welcome",
          style: be(E(ve))
        }, g[27] || (g[27] = [
          v("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            v("span", { class: "cm-powered-prefix" }, "Powered by "),
            v("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 6)) : ee("", !0),
      Hn.value && Es.value ? (k(), A("div", {
        key: 5,
        class: "landing-page-fullscreen",
        style: be(E(te))
      }, [
        v("div", Cm, [
          v("div", Rm, [
            v("h2", Im, J(Es.value.heading), 1),
            v("div", Lm, J(Es.value.content), 1)
          ]),
          v("div", Om, [
            v("button", {
              class: "landing-page-button",
              onClick: xu
            }, J(Jo.value), 1)
          ])
        ]),
        v("div", {
          class: "powered-by-landing",
          style: be(E(ve))
        }, g[28] || (g[28] = [
          v("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            v("span", { class: "cm-powered-prefix" }, "Powered by "),
            v("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 4)) : Wn.value && Ct.value ? (k(), A("div", {
        key: 6,
        class: "form-fullscreen",
        style: be(E(te))
      }, [
        v("div", Nm, [
          Ct.value.title || Ct.value.description ? (k(), A("div", Pm, [
            Ct.value.title ? (k(), A("h2", Mm, J(Ct.value.title), 1)) : ee("", !0),
            Ct.value.description ? (k(), A("p", Dm, J(Ct.value.description), 1)) : ee("", !0)
          ])) : ee("", !0),
          v("div", Fm, [
            (k(!0), A(Fe, null, wt(Ct.value.fields, (u) => {
              var X, he;
              return k(), A("div", {
                key: u.name,
                class: "form-field"
              }, [
                v("label", {
                  for: `fullscreen-form-${u.name}`,
                  class: "field-label"
                }, [
                  yn(J(u.label) + " ", 1),
                  u.required ? (k(), A("span", Bm, "*")) : ee("", !0)
                ], 8, $m),
                u.type === "text" || u.type === "email" || u.type === "tel" ? (k(), A("input", {
                  key: 0,
                  id: `fullscreen-form-${u.name}`,
                  type: u.type,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: _t.value[u.name] || "",
                  onInput: (ie) => Dt(u.name, ie.target.value),
                  onBlur: (ie) => Dt(u.name, ie.target.value),
                  class: De(["form-input", { error: yt.value[u.name] }]),
                  autocomplete: u.type === "email" ? "email" : u.type === "tel" ? "tel" : "off",
                  inputmode: u.type === "tel" ? "tel" : u.type === "email" ? "email" : "text"
                }, null, 42, Um)) : u.type === "number" ? (k(), A("input", {
                  key: 1,
                  id: `fullscreen-form-${u.name}`,
                  type: "number",
                  placeholder: u.placeholder || "",
                  required: u.required,
                  min: u.minLength,
                  max: u.maxLength,
                  value: _t.value[u.name] || "",
                  onInput: (ie) => Dt(u.name, ie.target.value),
                  class: De(["form-input", { error: yt.value[u.name] }])
                }, null, 42, zm)) : u.type === "textarea" ? (k(), A("textarea", {
                  key: 2,
                  id: `fullscreen-form-${u.name}`,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: _t.value[u.name] || "",
                  onInput: (ie) => Dt(u.name, ie.target.value),
                  class: De(["form-textarea", { error: yt.value[u.name] }]),
                  rows: "4"
                }, null, 42, qm)) : u.type === "select" ? (k(), A("select", {
                  key: 3,
                  id: `fullscreen-form-${u.name}`,
                  required: u.required,
                  value: _t.value[u.name] || "",
                  onChange: (ie) => Dt(u.name, ie.target.value),
                  class: De(["form-select", { error: yt.value[u.name] }])
                }, [
                  v("option", Wm, J(u.placeholder || "Please select..."), 1),
                  (k(!0), A(Fe, null, wt((Array.isArray(u.options) ? u.options : ((X = u.options) == null ? void 0 : X.split(`
`)) || []).filter((ie) => ie.trim()), (ie) => (k(), A("option", {
                    key: ie,
                    value: ie.trim()
                  }, J(ie.trim()), 9, jm))), 128))
                ], 42, Hm)) : u.type === "checkbox" ? (k(), A("label", Vm, [
                  v("input", {
                    id: `fullscreen-form-${u.name}`,
                    type: "checkbox",
                    required: u.required,
                    checked: _t.value[u.name] || !1,
                    onChange: (ie) => Dt(u.name, ie.target.checked),
                    class: "form-checkbox"
                  }, null, 40, Km),
                  v("span", Gm, J(u.label), 1)
                ])) : u.type === "radio" ? (k(), A("div", Ym, [
                  (k(!0), A(Fe, null, wt((Array.isArray(u.options) ? u.options : ((he = u.options) == null ? void 0 : he.split(`
`)) || []).filter((ie) => ie.trim()), (ie) => (k(), A("label", {
                    key: ie,
                    class: "radio-field"
                  }, [
                    v("input", {
                      type: "radio",
                      name: `fullscreen-form-${u.name}`,
                      value: ie.trim(),
                      required: u.required,
                      checked: _t.value[u.name] === ie.trim(),
                      onChange: (et) => Dt(u.name, ie.trim()),
                      class: "form-radio"
                    }, null, 40, Xm),
                    v("span", Zm, J(ie.trim()), 1)
                  ]))), 128))
                ])) : ee("", !0),
                yt.value[u.name] ? (k(), A("div", Jm, J(yt.value[u.name]), 1)) : ee("", !0)
              ]);
            }), 128))
          ]),
          v("div", Qm, [
            v("button", {
              onClick: g[4] || (g[4] = () => {
                console.log("Submit button clicked!"), vu();
              }),
              disabled: bt.value,
              class: "submit-form-button",
              style: be(E(Me))
            }, [
              bt.value ? (k(), A("span", t_, g[29] || (g[29] = [
                v("div", { class: "dot" }, null, -1),
                v("div", { class: "dot" }, null, -1),
                v("div", { class: "dot" }, null, -1)
              ]))) : (k(), A("span", n_, J(Ct.value.submit_button_text || "Submit"), 1))
            ], 12, e_)
          ])
        ]),
        v("div", {
          class: "powered-by-landing",
          style: be(E(ve))
        }, g[30] || (g[30] = [
          v("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            v("span", { class: "cm-powered-prefix" }, "Powered by "),
            v("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 4)) : !fa.value && Ue.value && !Sr.value ? (k(), A("div", {
        key: 7,
        class: De(["chat-panel", { "ask-anything-chat": Bt.value }]),
        style: be(E(te))
      }, [
        Bt.value ? ee("", !0) : (k(), A("div", {
          key: 0,
          class: "chat-header",
          style: be(E(ft))
        }, [
          v("div", {
            class: "cm-header-sheen",
            style: be({ background: "linear-gradient(90deg, transparent, " + (E(s).accent_color || "#C9F24E") + ", transparent)" })
          }, null, 4),
          v("div", s_, [
            !jn.value && (yi.value || !E(st)) ? (k(), A("div", {
              key: 0,
              class: "header-orb",
              style: be(Rs.value)
            }, null, 4)) : jn.value || E(st) ? (k(), A("img", {
              key: 1,
              src: jn.value || E(st),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, i_)) : ee("", !0),
            v("div", r_, [
              v("h3", {
                style: be(E(ve))
              }, J(E(R).human_agent_name || E(i)), 5),
              g[31] || (g[31] = v("div", { class: "status" }, [
                v("span", { class: "status-indicator online" }),
                v("span", { class: "status-text cm-presence" }, "Online · replies instantly")
              ], -1))
            ])
          ]),
          v("div", o_, [
            H.value ? (k(), A("button", {
              key: 0,
              type: "button",
              class: De(["header-call", { active: K.value }]),
              style: be(E(ve)),
              title: K.value ? "End voice call" : "Start voice call",
              "aria-label": K.value ? "End voice call" : "Start voice call",
              onClick: Ss
            }, g[32] || (g[32] = [
              v("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              }, [
                v("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" })
              ], -1)
            ]), 14, a_)) : ee("", !0),
            ta.value ? (k(), A("button", {
              key: 1,
              type: "button",
              class: De(["header-new-chat", { armed: In.value }]),
              style: be(E(ve)),
              disabled: os.value,
              title: In.value ? "This ends the current chat — click again to confirm" : "Start a new chat",
              "aria-label": In.value ? "Confirm starting a new chat" : "Start a new chat",
              onClick: na,
              onBlur: _i
            }, [
              g[33] || (g[33] = v("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              }, [
                v("path", { d: "M12 20h9" }),
                v("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" })
              ], -1)),
              In.value ? (k(), A("span", c_, "Click again to start a new chat")) : ee("", !0)
            ], 46, l_)) : ee("", !0),
            v("button", {
              type: "button",
              class: "header-minimize",
              style: be(E(ve)),
              title: "Minimize",
              "aria-label": "Minimize chat",
              onClick: Z
            }, g[34] || (g[34] = [
              v("svg", {
                width: "16",
                height: "16",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2.5",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              }, [
                v("path", { d: "M6 9l6 6 6-6" })
              ], -1)
            ]), 4)
          ])
        ], 4)),
        K.value ? (k(), A("div", {
          key: 1,
          class: "voice-call-strip",
          style: be(E(ve))
        }, [
          g[35] || (g[35] = v("span", { class: "voice-pulse" }, null, -1)),
          v("div", null, [
            v("strong", null, J(Y.value), 1),
            le.value ? (k(), A("small", u_, J(le.value), 1)) : ee("", !0)
          ]),
          v("button", {
            type: "button",
            onClick: Et,
            "aria-label": "End voice call"
          }, "End")
        ], 4)) : ee("", !0),
        Bt.value ? (k(), A("div", {
          key: 2,
          class: "ask-anything-top",
          style: be(E(ft))
        }, [
          v("div", f_, [
            jn.value || E(st) ? (k(), A("img", {
              key: 0,
              src: jn.value || E(st),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, h_)) : ee("", !0),
            v("div", d_, [
              v("h3", {
                style: be(E(ve))
              }, J(E(i)), 5),
              v("p", {
                class: "ask-anything-subtitle",
                style: be(E(ve))
              }, J(E(s).welcome_subtitle || "Ask me anything. I'm here to help."), 5)
            ])
          ])
        ], 4)) : ee("", !0),
        E(_) ? (k(), A("div", p_, g[36] || (g[36] = [
          v("div", { class: "loading-spinner" }, [
            v("div", { class: "dot" }),
            v("div", { class: "dot" }),
            v("div", { class: "dot" })
          ], -1)
        ]))) : ee("", !0),
        Vn.value ? (k(), A("div", {
          key: 4,
          class: "cm-email-gate",
          style: be(E(te))
        }, [
          v("div", {
            class: "cm-email-gate-orb",
            style: be(Rs.value)
          }, null, 4),
          v("h3", g_, J(E(s).welcome_title || "Before we start"), 1),
          g[37] || (g[37] = v("p", { class: "cm-email-gate-text" }, "Enter your email and we'll continue the chat.", -1)),
          On(v("input", {
            "onUpdate:modelValue": g[5] || (g[5] = (u) => rt.value = u),
            type: "email",
            inputmode: "email",
            autocomplete: "email",
            placeholder: "you@example.com",
            class: De(["cm-email-gate-input", { invalid: !!Ln.value }]),
            disabled: Is.value,
            onKeyup: Pi(ca, ["enter"]),
            onInput: g[6] || (g[6] = (u) => Ln.value = "")
          }, null, 42, m_), [
            [Xn, rt.value]
          ]),
          Ln.value ? (k(), A("p", __, J(Ln.value), 1)) : ee("", !0),
          v("button", {
            type: "button",
            class: "cm-email-gate-btn",
            style: be(E(Me)),
            disabled: Is.value,
            onClick: ca
          }, J(Is.value ? "Please wait…" : "Continue to chat"), 13, y_)
        ], 4)) : ee("", !0),
        On(v("div", {
          class: "chat-messages",
          ref_key: "messagesContainer",
          ref: G
        }, [
          Lu.value ? (k(), A("div", v_, [
            v("div", b_, [
              yi.value || !E(st) ? (k(), A("div", {
                key: 0,
                class: "cm-welcome-orb",
                style: be(Rs.value)
              }, null, 4)) : (k(), A("img", {
                key: 1,
                src: E(st),
                alt: E(i),
                class: "cm-welcome-avatar"
              }, null, 8, w_)),
              v("div", {
                class: "message-bubble cm-welcome-bubble",
                style: be(E(Se))
              }, J(ia.value), 5)
            ])
          ])) : ee("", !0),
          (k(!0), A(Fe, null, wt(E(l), (u, X) => {
            var he, ie, et, Ve, Le, Kn, mn, ls, da, pa, ga, ma, _a, ya, va, ba, wa, ka, xa;
            return k(), A("div", {
              key: X,
              class: De([
                "message",
                u.message_type === "bot" || u.message_type === "agent" ? "agent-message" : u.message_type === "system" ? "system-message" : u.message_type === "rating" ? "rating-message" : u.message_type === "form" ? "form-message" : u.message_type === "product" || u.shopify_output ? "product-message" : "user-message"
              ])
            }, [
              u.message_type === "bot" || u.message_type === "agent" ? (k(), A("div", k_, [
                jn.value ? (k(), A("img", {
                  key: 0,
                  src: jn.value,
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, x_)) : !yi.value && E(st) ? (k(), A("img", {
                  key: 1,
                  src: E(st),
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, A_)) : (k(), A("div", {
                  key: 2,
                  class: "cm-msg-avatar-orb",
                  style: be(Rs.value)
                }, null, 4))
              ])) : ee("", !0),
              v("div", T_, [
                v("div", {
                  class: "message-bubble",
                  style: be(u.message_type === "system" || u.message_type === "rating" || u.message_type === "form" || u.message_type === "product" || u.shopify_output ? {} : u.message_type === "user" ? E(Me) : E(Se))
                }, [
                  u.message_type === "rating" ? (k(), A("div", S_, [
                    v("p", E_, "Rate the chat session that you had with " + J(u.agent_name || E(R).human_agent_name || E(i) || "our agent"), 1),
                    v("div", {
                      class: De(["star-rating", { submitted: sn.value || u.isSubmitted }])
                    }, [
                      (k(), A(Fe, null, wt(5, (I) => v("button", {
                        key: I,
                        class: De(["star-button", {
                          warning: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) <= 3,
                          success: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) > 3,
                          selected: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating)
                        }]),
                        onMouseover: (Jt) => !u.isSubmitted && hu(I),
                        onMouseleave: (Jt) => !u.isSubmitted && du,
                        onClick: (Jt) => !u.isSubmitted && pu(I),
                        disabled: sn.value || u.isSubmitted
                      }, " ★ ", 42, C_)), 64))
                    ], 2),
                    u.showFeedback && !u.isSubmitted ? (k(), A("div", R_, [
                      v("div", I_, [
                        On(v("input", {
                          "onUpdate:modelValue": (I) => u.feedback = I,
                          placeholder: "Please share your feedback (optional)",
                          disabled: sn.value,
                          maxlength: "500",
                          class: "feedback-input"
                        }, null, 8, L_), [
                          [Xn, u.feedback]
                        ]),
                        v("div", O_, J(((he = u.feedback) == null ? void 0 : he.length) || 0) + "/500", 1)
                      ]),
                      v("button", {
                        onClick: (I) => gu(u.session_id, nn.value, u.feedback),
                        disabled: sn.value || !nn.value,
                        class: "submit-rating-button",
                        style: be({ backgroundColor: E(s).accent_color || "var(--accent-solid)" })
                      }, J(sn.value ? "Submitting..." : "Submit Rating"), 13, N_)
                    ])) : ee("", !0),
                    u.isSubmitted && u.finalFeedback ? (k(), A("div", P_, [
                      v("div", M_, [
                        v("p", D_, J(u.finalFeedback), 1)
                      ])
                    ])) : u.isSubmitted ? (k(), A("div", F_, " Thank you for your rating! ")) : ee("", !0)
                  ])) : u.message_type === "form" ? (k(), A("div", $_, [
                    (et = (ie = u.attributes) == null ? void 0 : ie.form_data) != null && et.title || (Le = (Ve = u.attributes) == null ? void 0 : Ve.form_data) != null && Le.description ? (k(), A("div", B_, [
                      (mn = (Kn = u.attributes) == null ? void 0 : Kn.form_data) != null && mn.title ? (k(), A("h3", U_, J(u.attributes.form_data.title), 1)) : ee("", !0),
                      (da = (ls = u.attributes) == null ? void 0 : ls.form_data) != null && da.description ? (k(), A("p", z_, J(u.attributes.form_data.description), 1)) : ee("", !0)
                    ])) : ee("", !0),
                    v("div", q_, [
                      (k(!0), A(Fe, null, wt((ga = (pa = u.attributes) == null ? void 0 : pa.form_data) == null ? void 0 : ga.fields, (I) => {
                        var Jt, Er;
                        return k(), A("div", {
                          key: I.name,
                          class: "form-field"
                        }, [
                          v("label", {
                            for: `form-${I.name}`,
                            class: "field-label"
                          }, [
                            yn(J(I.label) + " ", 1),
                            I.required ? (k(), A("span", W_, "*")) : ee("", !0)
                          ], 8, H_),
                          I.type === "text" || I.type === "email" || I.type === "tel" ? (k(), A("input", {
                            key: 0,
                            id: `form-${I.name}`,
                            type: I.type,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: _t.value[I.name] || "",
                            onInput: (ze) => Dt(I.name, ze.target.value),
                            onBlur: (ze) => Dt(I.name, ze.target.value),
                            class: De(["form-input", { error: yt.value[I.name] }]),
                            disabled: bt.value,
                            autocomplete: I.type === "email" ? "email" : I.type === "tel" ? "tel" : "off",
                            inputmode: I.type === "tel" ? "tel" : I.type === "email" ? "email" : "text"
                          }, null, 42, j_)) : I.type === "number" ? (k(), A("input", {
                            key: 1,
                            id: `form-${I.name}`,
                            type: "number",
                            placeholder: I.placeholder || "",
                            required: I.required,
                            min: I.min,
                            max: I.max,
                            value: _t.value[I.name] || "",
                            onInput: (ze) => Dt(I.name, ze.target.value),
                            class: De(["form-input", { error: yt.value[I.name] }]),
                            disabled: bt.value
                          }, null, 42, V_)) : I.type === "textarea" ? (k(), A("textarea", {
                            key: 2,
                            id: `form-${I.name}`,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: _t.value[I.name] || "",
                            onInput: (ze) => Dt(I.name, ze.target.value),
                            class: De(["form-textarea", { error: yt.value[I.name] }]),
                            disabled: bt.value,
                            rows: "3"
                          }, null, 42, K_)) : I.type === "select" ? (k(), A("select", {
                            key: 3,
                            id: `form-${I.name}`,
                            required: I.required,
                            value: _t.value[I.name] || "",
                            onChange: (ze) => Dt(I.name, ze.target.value),
                            class: De(["form-select", { error: yt.value[I.name] }]),
                            disabled: bt.value
                          }, [
                            v("option", Y_, J(I.placeholder || "Select an option"), 1),
                            (k(!0), A(Fe, null, wt((Array.isArray(I.options) ? I.options : ((Jt = I.options) == null ? void 0 : Jt.split(`
`)) || []).filter((ze) => ze.trim()), (ze) => (k(), A("option", {
                              key: ze.trim(),
                              value: ze.trim()
                            }, J(ze.trim()), 9, X_))), 128))
                          ], 42, G_)) : I.type === "checkbox" ? (k(), A("div", Z_, [
                            v("input", {
                              id: `form-${I.name}`,
                              type: "checkbox",
                              checked: _t.value[I.name] || !1,
                              onChange: (ze) => Dt(I.name, ze.target.checked),
                              class: "form-checkbox",
                              disabled: bt.value
                            }, null, 40, J_),
                            v("label", {
                              for: `form-${I.name}`,
                              class: "checkbox-label"
                            }, J(I.placeholder || I.label), 9, Q_)
                          ])) : I.type === "radio" ? (k(), A("div", ey, [
                            (k(!0), A(Fe, null, wt((Array.isArray(I.options) ? I.options : ((Er = I.options) == null ? void 0 : Er.split(`
`)) || []).filter((ze) => ze.trim()), (ze) => (k(), A("div", {
                              key: ze.trim(),
                              class: "radio-option"
                            }, [
                              v("input", {
                                id: `form-${I.name}-${ze.trim()}`,
                                name: `form-${I.name}`,
                                type: "radio",
                                value: ze.trim(),
                                checked: _t.value[I.name] === ze.trim(),
                                onChange: (wv) => Dt(I.name, ze.trim()),
                                class: "form-radio",
                                disabled: bt.value
                              }, null, 40, ty),
                              v("label", {
                                for: `form-${I.name}-${ze.trim()}`,
                                class: "radio-label"
                              }, J(ze.trim()), 9, ny)
                            ]))), 128))
                          ])) : ee("", !0),
                          yt.value[I.name] ? (k(), A("div", sy, J(yt.value[I.name]), 1)) : ee("", !0)
                        ]);
                      }), 128))
                    ]),
                    v("div", iy, [
                      v("button", {
                        onClick: () => {
                          var I;
                          console.log("Regular form submit button clicked!"), _u((I = u.attributes) == null ? void 0 : I.form_data);
                        },
                        disabled: bt.value,
                        class: "form-submit-button",
                        style: be(E(Me))
                      }, J(bt.value ? "Submitting..." : ((_a = (ma = u.attributes) == null ? void 0 : ma.form_data) == null ? void 0 : _a.submit_button_text) || "Submit"), 13, ry)
                    ])
                  ])) : u.message_type === "user_input" ? (k(), A("div", oy, [
                    (ya = u.attributes) != null && ya.prompt_message && u.attributes.prompt_message.trim() ? (k(), A("div", ay, J(u.attributes.prompt_message), 1)) : ee("", !0),
                    u.isSubmitted ? (k(), A("div", fy, [
                      g[38] || (g[38] = v("strong", null, "Your input:", -1)),
                      yn(" " + J(u.submittedValue) + " ", 1),
                      (va = u.attributes) != null && va.confirmation_message && u.attributes.confirmation_message.trim() ? (k(), A("div", hy, J(u.attributes.confirmation_message), 1)) : ee("", !0)
                    ])) : (k(), A("div", ly, [
                      On(v("textarea", {
                        "onUpdate:modelValue": (I) => u.userInputValue = I,
                        class: "user-input-textarea",
                        placeholder: "Type your message here...",
                        rows: "3",
                        onKeydown: [
                          Pi(Jn((I) => yr(u), ["ctrl"]), ["enter"]),
                          Pi(Jn((I) => yr(u), ["meta"]), ["enter"])
                        ]
                      }, null, 40, cy), [
                        [Xn, u.userInputValue]
                      ]),
                      v("button", {
                        class: "user-input-submit-button",
                        onClick: (I) => yr(u),
                        disabled: !u.userInputValue || !u.userInputValue.trim()
                      }, " Submit ", 8, uy)
                    ]))
                  ])) : u.shopify_output || u.message_type === "product" ? (k(), A("div", dy, [
                    u.message ? (k(), A("div", {
                      key: 0,
                      innerHTML: E(Fi)(((wa = (ba = u.shopify_output) == null ? void 0 : ba.products) == null ? void 0 : wa.length) > 0 ? wu(u.message) : u.message),
                      class: "product-message-text"
                    }, null, 8, py)) : ee("", !0),
                    (ka = u.shopify_output) != null && ka.products && u.shopify_output.products.length > 0 ? (k(), A("div", gy, [
                      g[40] || (g[40] = v("h3", { class: "carousel-title" }, "Products", -1)),
                      v("div", my, [
                        (k(!0), A(Fe, null, wt(u.shopify_output.products, (I) => {
                          var Jt;
                          return k(), A("div", {
                            key: I.id,
                            class: "product-card-compact carousel-item"
                          }, [
                            (Jt = I.image) != null && Jt.src ? (k(), A("div", _y, [
                              v("img", {
                                src: I.image.src,
                                alt: I.title,
                                class: "product-thumbnail"
                              }, null, 8, yy)
                            ])) : ee("", !0),
                            v("div", vy, [
                              v("div", by, [
                                v("div", wy, J(I.title), 1),
                                I.variant_title && I.variant_title !== "Default Title" ? (k(), A("div", ky, J(I.variant_title), 1)) : ee("", !0),
                                v("div", xy, J(I.price_formatted || E(a)(I.price, I.currency)), 1)
                              ]),
                              v("div", Ay, [
                                v("button", {
                                  class: "view-details-button-compact",
                                  onClick: (Er) => {
                                    var ze;
                                    return bu(I, (ze = u.shopify_output) == null ? void 0 : ze.shop_domain);
                                  }
                                }, g[39] || (g[39] = [
                                  yn(" View product ", -1),
                                  v("span", { class: "external-link-icon" }, "↗", -1)
                                ]), 8, Ty)
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])) : !u.message && ((xa = u.shopify_output) != null && xa.products) && u.shopify_output.products.length === 0 ? (k(), A("div", Sy, g[41] || (g[41] = [
                      v("p", null, "No products found.", -1)
                    ]))) : !u.message && u.shopify_output && !u.shopify_output.products ? (k(), A("div", Ey, g[42] || (g[42] = [
                      v("p", null, "No products to display.", -1)
                    ]))) : ee("", !0)
                  ])) : (k(), A(Fe, { key: 4 }, [
                    E(ke)(X) ? (k(), A("div", {
                      key: 0,
                      class: "message-streaming",
                      innerHTML: E(Fi)(E(nt)(X, u.message))
                    }, null, 8, Cy)) : (k(), A("div", {
                      key: 1,
                      innerHTML: E(Fi)(u.message)
                    }, null, 8, Ry)),
                    u.attachments && u.attachments.length > 0 ? (k(), A("div", Iy, [
                      (k(!0), A(Fe, null, wt(u.attachments, (I) => (k(), A("div", {
                        key: I.id,
                        class: "attachment-item"
                      }, [
                        E(hi)(I.content_type) ? (k(), A("div", Ly, [
                          v("img", {
                            src: E(ss)(I.file_url),
                            alt: I.filename,
                            class: "attachment-image",
                            onClick: Jn((Jt) => E(rs)({ url: I.file_url, filename: I.filename, type: I.content_type, file_url: E(ss)(I.file_url), size: void 0 }), ["stop"]),
                            style: { cursor: "pointer" }
                          }, null, 8, Oy),
                          v("div", Ny, [
                            v("a", {
                              href: E(ss)(I.file_url),
                              target: "_blank",
                              class: "attachment-link"
                            }, [
                              g[43] || (g[43] = v("svg", {
                                width: "14",
                                height: "14",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                "stroke-width": "2",
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round"
                              }, [
                                v("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                                v("polyline", { points: "7 10 12 15 17 10" }),
                                v("line", {
                                  x1: "12",
                                  y1: "15",
                                  x2: "12",
                                  y2: "3"
                                })
                              ], -1)),
                              yn(" " + J(I.filename) + " ", 1),
                              v("span", My, "(" + J(E(ns)(I.file_size)) + ")", 1)
                            ], 8, Py)
                          ])
                        ])) : (k(), A("a", {
                          key: 1,
                          href: E(ss)(I.file_url),
                          target: "_blank",
                          class: "attachment-link"
                        }, [
                          g[44] || (g[44] = v("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2",
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round"
                          }, [
                            v("path", { d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" })
                          ], -1)),
                          yn(" " + J(I.filename) + " ", 1),
                          v("span", Fy, "(" + J(E(ns)(I.file_size)) + ")", 1)
                        ], 8, Dy))
                      ]))), 128))
                    ])) : ee("", !0)
                  ], 64))
                ], 4),
                vi.value && (u.message_type === "bot" || u.message_type === "agent") && u.sources && u.sources.length ? (k(), A("div", $y, [
                  g[45] || (g[45] = v("span", { class: "citation-label" }, "Sources", -1)),
                  (k(!0), A(Fe, null, wt(u.sources, (I, Jt) => (k(), A("span", {
                    key: Jt,
                    class: "citation-chip",
                    title: aa(I)
                  }, J(kr(I)), 9, By))), 128))
                ])) : ee("", !0),
                v("div", Uy, [
                  u.message_type === "user" ? (k(), A("span", zy, " You ")) : ee("", !0)
                ])
              ])
            ], 2);
          }), 128)),
          E(d) ? (k(), A("div", {
            key: 1,
            class: De(["typing-indicator", { "reading-indicator": vi.value }])
          }, [
            vi.value ? (k(), A(Fe, { key: 0 }, [
              g[46] || (g[46] = v("div", {
                class: "reading-bars",
                "aria-hidden": "true"
              }, [
                v("span"),
                v("span"),
                v("span")
              ], -1)),
              g[47] || (g[47] = v("span", { class: "reading-label" }, "reading knowledge base", -1))
            ], 64)) : (k(), A("div", {
              key: 1,
              class: "cm-typing-bubble",
              style: be(E(Se))
            }, g[48] || (g[48] = [
              v("span", { class: "cm-typing-dot" }, null, -1),
              v("span", { class: "cm-typing-dot" }, null, -1),
              v("span", { class: "cm-typing-dot" }, null, -1)
            ]), 4))
          ], 2)) : ee("", !0)
        ], 512), [
          [zh, !Vn.value]
        ]),
        Ou.value ? (k(), A("div", qy, [
          (k(!0), A(Fe, null, wt(br.value, (u) => (k(), A("button", {
            key: u,
            type: "button",
            class: "cm-quick-action",
            disabled: !Zt.value,
            onClick: (X) => U(u)
          }, J(u), 9, Hy))), 128))
        ])) : ee("", !0),
        !Cs.value && !Vn.value ? (k(), A("div", {
          key: 6,
          class: De(["chat-input", { "ask-anything-input": Bt.value }])
        }, [
          v("input", {
            ref_key: "fileInputRef",
            ref: Yt,
            type: "file",
            accept: gv,
            multiple: "",
            style: { display: "none" },
            onChange: g[7] || (g[7] = //@ts-ignore
            (...u) => E(gn) && E(gn)(...u))
          }, null, 544),
          E(qt).length > 0 ? (k(), A("div", Wy, [
            (k(!0), A(Fe, null, wt(E(qt), (u, X) => (k(), A("div", {
              key: X,
              class: "file-preview-widget"
            }, [
              v("div", jy, [
                E(Ts)(u.type) ? (k(), A("img", {
                  key: 0,
                  src: E($t)(u),
                  alt: u.filename,
                  class: "file-preview-image-widget",
                  onClick: Jn((he) => E(rs)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, null, 8, Vy)) : (k(), A("div", {
                  key: 1,
                  class: "file-preview-icon-widget",
                  onClick: Jn((he) => E(rs)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, g[49] || (g[49] = [
                  v("svg", {
                    width: "20",
                    height: "20",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    v("path", { d: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" }),
                    v("polyline", { points: "13 2 13 9 20 9" })
                  ], -1)
                ]), 8, Ky))
              ]),
              v("div", Gy, [
                v("div", Yy, J(u.filename), 1),
                v("div", Xy, J(E(ns)(u.size)), 1)
              ]),
              v("button", {
                type: "button",
                class: "file-preview-remove-widget",
                onClick: (he) => E(Xt)(X),
                title: "Remove file"
              }, " × ", 8, Zy)
            ]))), 128))
          ])) : ee("", !0),
          Qo.value ? (k(), A("div", Jy, g[50] || (g[50] = [
            v("div", { class: "upload-spinner-widget" }, null, -1),
            v("span", { class: "upload-text-widget" }, "Uploading files...", -1)
          ]))) : ee("", !0),
          v("div", Qy, [
            On(v("input", {
              "onUpdate:modelValue": g[8] || (g[8] = (u) => ye.value = u),
              type: "text",
              placeholder: se.value,
              onKeypress: mt,
              onInput: pt,
              onChange: pt,
              onPaste: g[9] || (g[9] = //@ts-ignore
              (...u) => E(xs) && E(xs)(...u)),
              onDrop: g[10] || (g[10] = //@ts-ignore
              (...u) => E(ws) && E(ws)(...u)),
              onDragover: g[11] || (g[11] = //@ts-ignore
              (...u) => E(ks) && E(ks)(...u)),
              onDragleave: g[12] || (g[12] = //@ts-ignore
              (...u) => E(is) && E(is)(...u)),
              disabled: !Zt.value,
              class: De({ disabled: !Zt.value, "ask-anything-field": Bt.value })
            }, null, 42, ev), [
              [Xn, ye.value]
            ]),
            ku.value ? (k(), A("button", {
              key: 0,
              type: "button",
              class: "attach-button",
              disabled: Qo.value,
              onClick: g[13] || (g[13] = //@ts-ignore
              (...u) => E(As) && E(As)(...u)),
              title: `Attach files (${E(qt).length}/${Al} used) or paste screenshots`
            }, g[51] || (g[51] = [
              v("svg", {
                width: "22",
                height: "22",
                viewBox: "0 0 24 24",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                v("path", {
                  d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48",
                  stroke: "currentColor",
                  "stroke-width": "2.2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ], -1),
              v("span", { class: "attach-button-glow" }, null, -1)
            ]), 8, tv)) : ee("", !0),
            v("button", {
              class: De(["send-button", { "ask-anything-send": Bt.value }]),
              style: be(E(Me)),
              onClick: b,
              disabled: !ye.value.trim() && E(qt).length === 0 || !Zt.value
            }, g[52] || (g[52] = [
              v("svg", {
                width: "20",
                height: "20",
                viewBox: "0 0 24 24",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                v("path", {
                  d: "M12 19V5M5 12l7-7 7 7",
                  stroke: "currentColor",
                  "stroke-width": "2.2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ], -1)
            ]), 14, nv)
          ])
        ], 2)) : Cs.value && !Vn.value ? (k(), A("div", sv, [
          v("div", iv, [
            g[53] || (g[53] = v("p", { class: "ended-text" }, "This chat has ended.", -1)),
            v("button", {
              class: "start-new-conversation-button",
              style: be(E(Me)),
              onClick: Eu
            }, " Click here to start a new conversation ", 4)
          ])
        ])) : ee("", !0),
        oa.value ? (k(), A("div", {
          key: 8,
          class: "ai-disclaimer",
          style: be(E(ve))
        }, J(E(dl)), 5)) : ee("", !0),
        v("div", {
          class: "powered-by",
          style: be(E(ve))
        }, g[54] || (g[54] = [
          v("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            v("span", { class: "cm-powered-prefix" }, "Powered by "),
            v("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 6)) : ee("", !0),
      Zo.value ? (k(), A("div", rv, [
        v("div", ov, [
          g[55] || (g[55] = v("h3", null, "Rate your conversation", -1)),
          v("div", av, [
            (k(), A(Fe, null, wt(5, (u) => v("button", {
              key: u,
              onClick: (X) => gi.value = u,
              class: De([{ active: u <= gi.value }, "star-button"])
            }, " ★ ", 10, lv)), 64))
          ]),
          On(v("textarea", {
            "onUpdate:modelValue": g[14] || (g[14] = (u) => mr.value = u),
            placeholder: "Additional feedback (optional)",
            class: "rating-feedback"
          }, null, 512), [
            [Xn, mr.value]
          ]),
          v("div", cv, [
            v("button", {
              onClick: g[15] || (g[15] = (u) => c.submitRating(gi.value, mr.value)),
              disabled: !gi.value,
              class: "submit-button",
              style: be(E(Me))
            }, " Submit ", 12, uv),
            v("button", {
              onClick: g[16] || (g[16] = (u) => Zo.value = !1),
              class: "skip-rating"
            }, " Skip ")
          ])
        ])
      ])) : ee("", !0),
      E(fi) ? (k(), A("div", {
        key: 9,
        class: "preview-modal-overlay",
        onClick: g[19] || (g[19] = //@ts-ignore
        (...u) => E(qn) && E(qn)(...u))
      }, [
        v("div", {
          class: "preview-modal-content",
          onClick: g[18] || (g[18] = Jn(() => {
          }, ["stop"]))
        }, [
          v("button", {
            class: "preview-modal-close",
            onClick: g[17] || (g[17] = //@ts-ignore
            (...u) => E(qn) && E(qn)(...u))
          }, "×"),
          E(pn) && E(Ts)(E(pn).type) ? (k(), A("div", fv, [
            v("img", {
              src: E($t)(E(pn)),
              alt: E(pn).filename,
              class: "preview-modal-image"
            }, null, 8, hv),
            v("div", dv, J(E(pn).filename), 1)
          ])) : ee("", !0)
        ])
      ])) : ee("", !0)
    ], 6)) : (k(), A("div", pv));
  }
}), _v = /* @__PURE__ */ Vc(mv, [["__scopeId", "data-v-66f5b1d6"]]);
window.process || (window.process = { env: { NODE_ENV: "production" } });
const Wt = window.__INITIAL_DATA__, au = new URL(window.location.href), lu = au.searchParams.get("preview") === "true", cu = (e) => {
  const t = au.searchParams.get(e);
  if (!(!t || t === "undefined" || t.trim() === ""))
    return t;
}, yv = lu ? cu("widget_id") || (Wt == null ? void 0 : Wt.widgetId) || void 0 : (Wt == null ? void 0 : Wt.widgetId) || void 0, vv = lu ? (Wt == null ? void 0 : Wt.initialToken) || cu("token") || void 0 : (Wt == null ? void 0 : Wt.initialToken) || void 0, bv = ad(_v, {
  widgetId: yv,
  token: vv || void 0,
  initialAuthError: null
  // Let backend determine if auth is required
});
bv.mount("#app");
