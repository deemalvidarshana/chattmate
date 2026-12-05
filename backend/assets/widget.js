var qu = Object.defineProperty;
var Hu = (e, t, n) => t in e ? qu(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ze = (e, t, n) => Hu(e, typeof t != "symbol" ? t + "" : t, n);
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
const Je = {}, ds = [], un = () => {
}, Wu = () => !1, er = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), bo = (e) => e.startsWith("onUpdate:"), St = Object.assign, wo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, ju = Object.prototype.hasOwnProperty, We = (e, t) => ju.call(e, t), de = Array.isArray, ps = (e) => tr(e) === "[object Map]", Tl = (e) => tr(e) === "[object Set]", me = (e) => typeof e == "function", dt = (e) => typeof e == "string", Un = (e) => typeof e == "symbol", at = (e) => e !== null && typeof e == "object", Sl = (e) => (at(e) || me(e)) && me(e.then) && me(e.catch), El = Object.prototype.toString, tr = (e) => El.call(e), Vu = (e) => tr(e).slice(8, -1), Cl = (e) => tr(e) === "[object Object]", ko = (e) => dt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Gs = /* @__PURE__ */ vo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), nr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Ku = /-(\w)/g, Fn = nr(
  (e) => e.replace(Ku, (t, n) => n ? n.toUpperCase() : "")
), Gu = /\B([A-Z])/g, zn = nr(
  (e) => e.replace(Gu, "-$1").toLowerCase()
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
      const s = e[n], i = dt(s) ? Ju(s) : be(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (dt(e) || at(e))
    return e;
}
const Yu = /;(?![^(]*\))/g, Xu = /:([^]+)/, Zu = /\/\*[^]*?\*\//g;
function Ju(e) {
  const t = {};
  return e.replace(Zu, "").split(Yu).forEach((n) => {
    if (n) {
      const s = n.split(Xu);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Fe(e) {
  let t = "";
  if (dt(e))
    t = e;
  else if (de(e))
    for (let n = 0; n < e.length; n++) {
      const s = Fe(e[n]);
      s && (t += s + " ");
    }
  else if (at(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const Qu = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ef = /* @__PURE__ */ vo(Qu);
function Il(e) {
  return !!e || e === "";
}
const Ll = (e) => !!(e && e.__v_isRef === !0), ee = (e) => dt(e) ? e : e == null ? "" : de(e) || at(e) && (e.toString === El || !me(e.toString)) ? Ll(e) ? ee(e.value) : JSON.stringify(e, Ol, 2) : String(e), Ol = (e, t) => Ll(t) ? Ol(e, t.value) : ps(t) ? {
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
let Dt;
class tf {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Dt, !t && Dt && (this.index = (Dt.scopes || (Dt.scopes = [])).push(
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
      const n = Dt;
      try {
        return Dt = this, t();
      } finally {
        Dt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Dt, Dt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Dt = this.prevScope, this.prevScope = void 0);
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
function nf() {
  return Dt;
}
let nt;
const Ir = /* @__PURE__ */ new WeakSet();
class Nl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Dt && Dt.active && Dt.effects.push(this);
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
    const t = nt, n = nn;
    nt = this, nn = !0;
    try {
      return this.fn();
    } finally {
      Fl(this), nt = t, nn = n, this.flags &= -3;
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
let Pl = 0, Ys, Xs;
function Ml(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Xs, Xs = e;
    return;
  }
  e.next = Ys, Ys = e;
}
function xo() {
  Pl++;
}
function Ao() {
  if (--Pl > 0)
    return;
  if (Xs) {
    let t = Xs;
    for (Xs = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Ys; ) {
    let t = Ys;
    for (Ys = void 0; t; ) {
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
    s.version === -1 ? (s === n && (n = i), To(s), sf(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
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
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ni) || (e.globalVersion = ni, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Zr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = nt, s = nn;
  nt = e, nn = !0;
  try {
    Dl(e);
    const i = e.fn(e._value);
    (t.version === 0 || Mn(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    nt = n, nn = s, Fl(e), e.flags &= -3;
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
function sf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let nn = !0;
const Bl = [];
function Sn() {
  Bl.push(nn), nn = !1;
}
function En() {
  const e = Bl.pop();
  nn = e === void 0 ? !0 : e;
}
function Ta(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = nt;
    nt = void 0;
    try {
      t();
    } finally {
      nt = n;
    }
  }
}
let ni = 0;
class rf {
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
    if (!nt || !nn || nt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== nt)
      n = this.activeLink = new rf(nt, this), nt.deps ? (n.prevDep = nt.depsTail, nt.depsTail.nextDep = n, nt.depsTail = n) : nt.deps = nt.depsTail = n, Ul(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = nt.depsTail, n.nextDep = void 0, nt.depsTail.nextDep = n, nt.depsTail = n, nt.deps === n && (nt.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, ni++, this.notify(t);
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
), si = Symbol(
  ""
);
function At(e, t, n) {
  if (nn && nt) {
    let s = Jr.get(e);
    s || Jr.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new So()), i.map = s, i.key = n), i.track();
  }
}
function kn(e, t, n, s, i, r) {
  const o = Jr.get(e);
  if (!o) {
    ni++;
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
        (_ === "length" || _ === si || !Un(_) && _ >= f) && a(w);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), d && a(o.get(si)), t) {
        case "add":
          l ? d && a(o.get("length")) : (a(o.get(Qn)), ps(e) && a(o.get(Qr)));
          break;
        case "delete":
          l || (a(o.get(Qn)), ps(e) && a(o.get(Qr)));
          break;
        case "set":
          ps(e) && a(o.get(Qn));
          break;
      }
  }
  Ao();
}
function us(e) {
  const t = He(e);
  return t === e ? t : (At(t, "iterate", si), Vt(e) ? t : t.map(kt));
}
function ir(e) {
  return At(e = He(e), "iterate", si), e;
}
const of = {
  __proto__: null,
  [Symbol.iterator]() {
    return Lr(this, Symbol.iterator, kt);
  },
  concat(...e) {
    return us(this).concat(
      ...e.map((t) => de(t) ? us(t) : t)
    );
  },
  entries() {
    return Lr(this, "entries", (e) => (e[1] = kt(e[1]), e));
  },
  every(e, t) {
    return yn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return yn(this, "filter", e, t, (n) => n.map(kt), arguments);
  },
  find(e, t) {
    return yn(this, "find", e, t, kt, arguments);
  },
  findIndex(e, t) {
    return yn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return yn(this, "findLast", e, t, kt, arguments);
  },
  findLastIndex(e, t) {
    return yn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return yn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Or(this, "includes", e);
  },
  indexOf(...e) {
    return Or(this, "indexOf", e);
  },
  join(e) {
    return us(this).join(e);
  },
  // keys() iterator only reads `length`, no optimisation required
  lastIndexOf(...e) {
    return Or(this, "lastIndexOf", e);
  },
  map(e, t) {
    return yn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Os(this, "pop");
  },
  push(...e) {
    return Os(this, "push", e);
  },
  reduce(e, ...t) {
    return Sa(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Sa(this, "reduceRight", e, t);
  },
  shift() {
    return Os(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return yn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Os(this, "splice", e);
  },
  toReversed() {
    return us(this).toReversed();
  },
  toSorted(e) {
    return us(this).toSorted(e);
  },
  toSpliced(...e) {
    return us(this).toSpliced(...e);
  },
  unshift(...e) {
    return Os(this, "unshift", e);
  },
  values() {
    return Lr(this, "values", kt);
  }
};
function Lr(e, t, n) {
  const s = ir(e), i = s[t]();
  return s !== e && !Vt(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.value && (r.value = n(r.value)), r;
  }), i;
}
const af = Array.prototype;
function yn(e, t, n, s, i, r) {
  const o = ir(e), a = o !== e && !Vt(e), l = o[t];
  if (l !== af[t]) {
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
  return i !== e && (Vt(e) ? n.length > 3 && (r = function(o, a, l) {
    return n.call(this, o, a, l, e);
  }) : r = function(o, a, l) {
    return n.call(this, o, kt(a), l, e);
  }), i[t](r, ...s);
}
function Or(e, t, n) {
  const s = He(e);
  At(s, "iterate", si);
  const i = s[t](...n);
  return (i === -1 || i === !1) && Ro(n[0]) ? (n[0] = He(n[0]), s[t](...n)) : i;
}
function Os(e, t, n = []) {
  Sn(), xo();
  const s = He(e)[t].apply(e, n);
  return Ao(), En(), s;
}
const lf = /* @__PURE__ */ vo("__proto__,__v_isRef,__isVue"), zl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Un)
);
function cf(e) {
  Un(e) || (e = String(e));
  const t = He(this);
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
      return s === (i ? r ? vf : Vl : r ? jl : Wl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = de(t);
    if (!i) {
      let l;
      if (o && (l = of[n]))
        return l;
      if (n === "hasOwnProperty")
        return cf;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Tt(t) ? t : s
    );
    return (Un(n) ? zl.has(n) : lf(n)) || (i || At(t, "get", n), r) ? a : Tt(a) ? o && ko(n) ? a : a.value : at(a) ? i ? Kl(a) : rr(a) : a;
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
      if (!Vt(s) && !$n(s) && (r = He(r), s = He(s)), !de(t) && Tt(r) && !Tt(s))
        return l ? !1 : (r.value = s, !0);
    }
    const o = de(t) && ko(n) ? Number(n) < t.length : We(t, n), a = Reflect.set(
      t,
      n,
      s,
      Tt(t) ? t : i
    );
    return t === He(i) && (o ? Mn(s, r) && kn(t, "set", n, s) : kn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = We(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && kn(t, "delete", n, void 0), i;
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
class uf extends ql {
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
const ff = /* @__PURE__ */ new Hl(), hf = /* @__PURE__ */ new uf(), df = /* @__PURE__ */ new Hl(!0);
const eo = (e) => e, wi = (e) => Reflect.getPrototypeOf(e);
function pf(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = He(i), o = ps(r), a = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = i[e](...s), f = n ? eo : t ? Hi : kt;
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
function gf(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = He(r), a = He(i);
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
      return !e && At(He(i), "iterate", Qn), Reflect.get(i, "size", i);
    },
    has(i) {
      const r = this.__v_raw, o = He(r), a = He(i);
      return e || (Mn(i, a) && At(o, "has", i), At(o, "has", a)), i === a ? r.has(i) : r.has(i) || r.has(a);
    },
    forEach(i, r) {
      const o = this, a = o.__v_raw, l = He(a), d = t ? eo : e ? Hi : kt;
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
        !t && !Vt(i) && !$n(i) && (i = He(i));
        const r = He(this);
        return wi(r).has.call(r, i) || (r.add(i), kn(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Vt(r) && !$n(r) && (r = He(r));
        const o = He(this), { has: a, get: l } = wi(o);
        let d = a.call(o, i);
        d || (i = He(i), d = a.call(o, i));
        const f = l.call(o, i);
        return o.set(i, r), d ? Mn(r, f) && kn(o, "set", i, r) : kn(o, "add", i, r), this;
      },
      delete(i) {
        const r = He(this), { has: o, get: a } = wi(r);
        let l = o.call(r, i);
        l || (i = He(i), l = o.call(r, i)), a && a.call(r, i);
        const d = r.delete(i);
        return l && kn(r, "delete", i, void 0), d;
      },
      clear() {
        const i = He(this), r = i.size !== 0, o = i.clear();
        return r && kn(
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
    n[i] = pf(i, e, t);
  }), n;
}
function Eo(e, t) {
  const n = gf(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    We(n, i) && i in s ? n : s,
    i,
    r
  );
}
const mf = {
  get: /* @__PURE__ */ Eo(!1, !1)
}, _f = {
  get: /* @__PURE__ */ Eo(!1, !0)
}, yf = {
  get: /* @__PURE__ */ Eo(!0, !1)
};
const Wl = /* @__PURE__ */ new WeakMap(), jl = /* @__PURE__ */ new WeakMap(), Vl = /* @__PURE__ */ new WeakMap(), vf = /* @__PURE__ */ new WeakMap();
function bf(e) {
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
function wf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : bf(Vu(e));
}
function rr(e) {
  return $n(e) ? e : Co(
    e,
    !1,
    ff,
    mf,
    Wl
  );
}
function kf(e) {
  return Co(
    e,
    !1,
    df,
    _f,
    jl
  );
}
function Kl(e) {
  return Co(
    e,
    !0,
    hf,
    yf,
    Vl
  );
}
function Co(e, t, n, s, i) {
  if (!at(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = wf(e);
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
function gs(e) {
  return $n(e) ? gs(e.__v_raw) : !!(e && e.__v_isReactive);
}
function $n(e) {
  return !!(e && e.__v_isReadonly);
}
function Vt(e) {
  return !!(e && e.__v_isShallow);
}
function Ro(e) {
  return e ? !!e.__v_raw : !1;
}
function He(e) {
  const t = e && e.__v_raw;
  return t ? He(t) : e;
}
function xf(e) {
  return !We(e, "__v_skip") && Object.isExtensible(e) && Yr(e, "__v_skip", !0), e;
}
const kt = (e) => at(e) ? rr(e) : e, Hi = (e) => at(e) ? Kl(e) : e;
function Tt(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function re(e) {
  return Af(e, !1);
}
function Af(e, t) {
  return Tt(e) ? e : new Tf(e, t);
}
class Tf {
  constructor(t, n) {
    this.dep = new So(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : He(t), this._value = n ? t : kt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Vt(t) || $n(t);
    t = s ? t : He(t), Mn(t, n) && (this._rawValue = t, this._value = s ? t : kt(t), this.dep.trigger());
  }
}
function C(e) {
  return Tt(e) ? e.value : e;
}
const Sf = {
  get: (e, t, n) => t === "__v_raw" ? e : C(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return Tt(i) && !Tt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Gl(e) {
  return gs(e) ? e : new Proxy(e, Sf);
}
class Ef {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new So(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ni - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    nt !== this)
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
function Cf(e, t, n = !1) {
  let s, i;
  return me(e) ? s = e : (s = e.get, i = e.set), new Ef(s, i, n);
}
const xi = {}, Wi = /* @__PURE__ */ new WeakMap();
let Zn;
function Rf(e, t = !1, n = Zn) {
  if (n) {
    let s = Wi.get(n);
    s || Wi.set(n, s = []), s.push(e);
  }
}
function If(e, t, n = Je) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: a, call: l } = n, d = (S) => i ? S : Vt(S) || i === !1 || i === 0 ? xn(S, 1) : xn(S);
  let f, w, _, M, D = !1, V = !1;
  if (Tt(e) ? (w = () => e.value, D = Vt(e)) : gs(e) ? (w = () => d(e), D = !0) : de(e) ? (V = !0, D = e.some((S) => gs(S) || Vt(S)), w = () => e.map((S) => {
    if (Tt(S))
      return S.value;
    if (gs(S))
      return d(S);
    if (me(S))
      return l ? l(S, 2) : S();
  })) : me(e) ? t ? w = l ? () => l(e, 2) : e : w = () => {
    if (_) {
      Sn();
      try {
        _();
      } finally {
        En();
      }
    }
    const S = Zn;
    Zn = f;
    try {
      return l ? l(e, 3, [M]) : e(M);
    } finally {
      Zn = S;
    }
  } : w = un, t && i) {
    const S = w, R = i === !0 ? 1 / 0 : i;
    w = () => xn(S(), R);
  }
  const Me = nf(), he = () => {
    f.stop(), Me && Me.active && wo(Me.effects, f);
  };
  if (r && t) {
    const S = t;
    t = (...R) => {
      S(...R), he();
    };
  }
  let ge = V ? new Array(e.length).fill(xi) : xi;
  const we = (S) => {
    if (!(!(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const R = f.run();
        if (i || D || (V ? R.some((W, K) => Mn(W, ge[K])) : Mn(R, ge))) {
          _ && _();
          const W = Zn;
          Zn = f;
          try {
            const K = [
              R,
              // pass undefined as the old value when it's changed for the first time
              ge === xi ? void 0 : V && ge[0] === xi ? [] : ge,
              M
            ];
            ge = R, l ? l(t, 3, K) : (
              // @ts-expect-error
              t(...K)
            );
          } finally {
            Zn = W;
          }
        }
      } else
        f.run();
  };
  return a && a(we), f = new Nl(w), f.scheduler = o ? () => o(we, !1) : we, M = (S) => Rf(S, !1, f), _ = f.onStop = () => {
    const S = Wi.get(f);
    if (S) {
      if (l)
        l(S, 4);
      else
        for (const R of S) R();
      Wi.delete(f);
    }
  }, t ? s ? we(!0) : ge = f.run() : o ? o(we.bind(null, !0), !0) : f.run(), he.pause = f.pause.bind(f), he.resume = f.resume.bind(f), he.stop = he, he;
}
function xn(e, t = 1 / 0, n) {
  if (t <= 0 || !at(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Set(), n.has(e)))
    return e;
  if (n.add(e), t--, Tt(e))
    xn(e.value, t, n);
  else if (de(e))
    for (let s = 0; s < e.length; s++)
      xn(e[s], t, n);
  else if (Tl(e) || ps(e))
    e.forEach((s) => {
      xn(s, t, n);
    });
  else if (Cl(e)) {
    for (const s in e)
      xn(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && xn(e[s], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function li(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    or(i, t, n);
  }
}
function dn(e, t, n, s) {
  if (me(e)) {
    const i = li(e, t, n, s);
    return i && Sl(i) && i.catch((r) => {
      or(r, t, n);
    }), i;
  }
  if (de(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(dn(e[r], t, n, s));
    return i;
  }
}
function or(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = t && t.appContext.config || Je;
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
      Sn(), li(r, null, 10, [
        e,
        l,
        d
      ]), En();
      return;
    }
  }
  Lf(e, n, i, s, o);
}
function Lf(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const It = [];
let ln = -1;
const ms = [];
let Nn = null, fs = 0;
const Yl = /* @__PURE__ */ Promise.resolve();
let ji = null;
function _s(e) {
  const t = ji || Yl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Of(e) {
  let t = ln + 1, n = It.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = It[s], r = ii(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Io(e) {
  if (!(e.flags & 1)) {
    const t = ii(e), n = It[It.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ii(n) ? It.push(e) : It.splice(Of(t), 0, e), e.flags |= 1, Xl();
  }
}
function Xl() {
  ji || (ji = Yl.then(Jl));
}
function Nf(e) {
  de(e) ? ms.push(...e) : Nn && e.id === -1 ? Nn.splice(fs + 1, 0, e) : e.flags & 1 || (ms.push(e), e.flags |= 1), Xl();
}
function Ea(e, t, n = ln + 1) {
  for (; n < It.length; n++) {
    const s = It[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      It.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Zl(e) {
  if (ms.length) {
    const t = [...new Set(ms)].sort(
      (n, s) => ii(n) - ii(s)
    );
    if (ms.length = 0, Nn) {
      Nn.push(...t);
      return;
    }
    for (Nn = t, fs = 0; fs < Nn.length; fs++) {
      const n = Nn[fs];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Nn = null, fs = 0;
  }
}
const ii = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Jl(e) {
  try {
    for (ln = 0; ln < It.length; ln++) {
      const t = It[ln];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), li(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ln < It.length; ln++) {
      const t = It[ln];
      t && (t.flags &= -2);
    }
    ln = -1, It.length = 0, Zl(), ji = null, (It.length || ms.length) && Jl();
  }
}
let jt = null, Ql = null;
function Vi(e) {
  const t = jt;
  return jt = e, Ql = e && e.type.__scopeId || null, t;
}
function Pf(e, t = jt, n) {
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
  if (jt === null)
    return e;
  const n = fr(jt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, a, l = Je] = t[i];
    r && (me(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && xn(o), s.push({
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
    l && (Sn(), dn(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), En());
  }
}
const Mf = Symbol("_vte"), Df = (e) => e.__isTeleport;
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
function Zs(e, t, n, s, i = !1) {
  if (de(e)) {
    e.forEach(
      (D, V) => Zs(
        D,
        t && (de(t) ? t[V] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Js(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Zs(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? fr(s.component) : s.el, o = i ? null : r, { i: a, r: l } = e, d = t && t.r, f = a.refs === Je ? a.refs = {} : a.refs, w = a.setupState, _ = He(w), M = w === Je ? () => !1 : (D) => We(_, D);
  if (d != null && d !== l && (dt(d) ? (f[d] = null, M(d) && (w[d] = null)) : Tt(d) && (d.value = null)), me(l))
    li(l, a, 12, [o, f]);
  else {
    const D = dt(l), V = Tt(l);
    if (D || V) {
      const Me = () => {
        if (e.f) {
          const he = D ? M(l) ? w[l] : f[l] : l.value;
          i ? de(he) && wo(he, r) : de(he) ? he.includes(r) || he.push(r) : D ? (f[l] = [r], M(l) && (w[l] = f[l])) : (l.value = [r], e.k && (f[e.k] = l.value));
        } else D ? (f[l] = o, M(l) && (w[l] = o)) : V && (l.value = o, e.k && (f[e.k] = o));
      };
      o ? (Me.id = -1, Bt(Me, n)) : Me();
    }
  }
}
sr().requestIdleCallback;
sr().cancelIdleCallback;
const Js = (e) => !!e.type.__asyncLoader, nc = (e) => e.type.__isKeepAlive;
function Ff(e, t) {
  sc(e, "a", t);
}
function $f(e, t) {
  sc(e, "da", t);
}
function sc(e, t, n = Lt) {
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
      nc(i.parent.vnode) && Bf(s, t, n, i), i = i.parent;
  }
}
function Bf(e, t, n, s) {
  const i = ar(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  ci(() => {
    wo(s[t], i);
  }, n);
}
function ar(e, t, n = Lt, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      Sn();
      const a = ui(n), l = dn(t, n, e, o);
      return a(), En(), l;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const Cn = (e) => (t, n = Lt) => {
  (!oi || e === "sp") && ar(e, (...s) => t(...s), n);
}, Uf = Cn("bm"), lr = Cn("m"), zf = Cn(
  "bu"
), qf = Cn("u"), ic = Cn(
  "bum"
), ci = Cn("um"), Hf = Cn(
  "sp"
), Wf = Cn("rtg"), jf = Cn("rtc");
function Vf(e, t = Lt) {
  ar("ec", e, t);
}
const Kf = Symbol.for("v-ndc");
function wt(e, t, n, s) {
  let i;
  const r = n, o = de(e);
  if (o || dt(e)) {
    const a = o && gs(e);
    let l = !1, d = !1;
    a && (l = !Vt(e), d = $n(e), e = ir(e)), i = new Array(e.length);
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
const to = (e) => e ? Sc(e) ? fr(e) : to(e.parent) : null, Qs = (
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
    $nextTick: (e) => e.n || (e.n = _s.bind(e.proxy)),
    $watch: (e) => gh.bind(e)
  })
), Nr = (e, t) => e !== Je && !e.__isScriptSetup && We(e, t), Gf = {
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
        if (i !== Je && We(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && We(d, t)
        )
          return o[t] = 3, r[t];
        if (n !== Je && We(n, t))
          return o[t] = 4, n[t];
        no && (o[t] = 0);
      }
    }
    const f = Qs[t];
    let w, _;
    if (f)
      return t === "$attrs" && At(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (w = a.__cssModules) && (w = w[t])
    )
      return w;
    if (n !== Je && We(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      _ = l.config.globalProperties, We(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Nr(i, t) ? (i[t] = n, !0) : s !== Je && We(s, t) ? (s[t] = n, !0) : We(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r }
  }, o) {
    let a;
    return !!n[o] || e !== Je && We(e, o) || Nr(t, o) || (a = r[0]) && We(a, o) || We(s, o) || We(Qs, o) || We(i.config.globalProperties, o);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : We(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ca(e) {
  return de(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let no = !0;
function Yf(e) {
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
    activated: V,
    deactivated: Me,
    beforeDestroy: he,
    beforeUnmount: ge,
    destroyed: we,
    unmounted: S,
    render: R,
    renderTracked: W,
    renderTriggered: K,
    errorCaptured: Ae,
    serverPrefetch: Ue,
    // public API
    expose: Ge,
    inheritAttrs: Re,
    // assets
    components: _e,
    directives: Ye,
    filters: Qe
  } = t;
  if (d && Xf(d, s, null), o)
    for (const pe in o) {
      const ae = o[pe];
      me(ae) && (s[pe] = ae.bind(n));
    }
  if (i) {
    const pe = i.call(n, n);
    at(pe) && (e.data = rr(pe));
  }
  if (no = !0, r)
    for (const pe in r) {
      const ae = r[pe], ct = me(ae) ? ae.bind(n, n) : me(ae.get) ? ae.get.bind(n, n) : un, st = !me(ae) && me(ae.set) ? ae.set.bind(n) : un, ke = ue({
        get: ct,
        set: st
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
    Reflect.ownKeys(pe).forEach((ae) => {
      nh(ae, pe[ae]);
    });
  }
  f && Ra(f, e, "c");
  function fe(pe, ae) {
    de(ae) ? ae.forEach((ct) => pe(ct.bind(n))) : ae && pe(ae.bind(n));
  }
  if (fe(Uf, w), fe(lr, _), fe(zf, M), fe(qf, D), fe(Ff, V), fe($f, Me), fe(Vf, Ae), fe(jf, W), fe(Wf, K), fe(ic, ge), fe(ci, S), fe(Hf, Ue), de(Ge))
    if (Ge.length) {
      const pe = e.exposed || (e.exposed = {});
      Ge.forEach((ae) => {
        Object.defineProperty(pe, ae, {
          get: () => n[ae],
          set: (ct) => n[ae] = ct,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === un && (e.render = R), Re != null && (e.inheritAttrs = Re), _e && (e.components = _e), Ye && (e.directives = Ye), Ue && tc(e);
}
function Xf(e, t, n = un) {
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
  dn(
    de(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function rc(e, t, n, s) {
  let i = s.includes(".") ? vc(n, s) : () => n[s];
  if (dt(e)) {
    const r = t[e];
    me(r) && Wt(i, r);
  } else if (me(e))
    Wt(i, e.bind(n));
  else if (at(e))
    if (de(e))
      e.forEach((r) => rc(r, t, n, s));
    else {
      const r = me(e.handler) ? e.handler.bind(n) : t[e.handler];
      me(r) && Wt(i, r, e);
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
      const a = Zf[o] || n && n[o];
      e[o] = a ? a(e[o], t[o]) : t[o];
    }
  return e;
}
const Zf = {
  data: Ia,
  props: La,
  emits: La,
  // objects
  methods: js,
  computed: js,
  // lifecycle
  beforeCreate: Rt,
  created: Rt,
  beforeMount: Rt,
  mounted: Rt,
  beforeUpdate: Rt,
  updated: Rt,
  beforeDestroy: Rt,
  beforeUnmount: Rt,
  destroyed: Rt,
  unmounted: Rt,
  activated: Rt,
  deactivated: Rt,
  errorCaptured: Rt,
  serverPrefetch: Rt,
  // assets
  components: js,
  directives: js,
  // watch
  watch: Qf,
  // provide / inject
  provide: Ia,
  inject: Jf
};
function Ia(e, t) {
  return t ? e ? function() {
    return St(
      me(e) ? e.call(this, this) : e,
      me(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Jf(e, t) {
  return js(so(e), so(t));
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
function Rt(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function js(e, t) {
  return e ? St(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function La(e, t) {
  return e ? de(e) && de(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : St(
    /* @__PURE__ */ Object.create(null),
    Ca(e),
    Ca(t ?? {})
  ) : t;
}
function Qf(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = St(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Rt(e[s], t[s]);
  return n;
}
function ac() {
  return {
    app: null,
    config: {
      isNativeTag: Wu,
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
let eh = 0;
function th(e, t) {
  return function(s, i = null) {
    me(s) || (s = St({}, s)), i != null && !at(i) && (i = null);
    const r = ac(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const d = r.app = {
      _uid: eh++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Dh,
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
          const M = d._ceVNode || fn(s, i);
          return M.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(M, f, _), l = !0, d._container = f, f.__vue_app__ = d, fr(M.component);
        }
      },
      onUnmount(f) {
        a.push(f);
      },
      unmount() {
        l && (dn(
          a,
          d._instance,
          16
        ), e(null, d._container), delete d._container.__vue_app__);
      },
      provide(f, w) {
        return r.provides[f] = w, d;
      },
      runWithContext(f) {
        const w = ys;
        ys = d;
        try {
          return f();
        } finally {
          ys = w;
        }
      }
    };
    return d;
  };
}
let ys = null;
function nh(e, t) {
  if (Lt) {
    let n = Lt.provides;
    const s = Lt.parent && Lt.parent.provides;
    s === n && (n = Lt.provides = Object.create(s)), n[e] = t;
  }
}
function Ii(e, t, n = !1) {
  const s = Ih();
  if (s || ys) {
    let i = ys ? ys._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && me(t) ? t.call(s && s.proxy) : t;
  }
}
const lc = {}, cc = () => Object.create(lc), uc = (e) => Object.getPrototypeOf(e) === lc;
function sh(e, t, n, s = !1) {
  const i = {}, r = cc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), fc(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : kf(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function ih(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, a = He(i), [l] = e.propsOptions;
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
          if (We(r, _))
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
      !We(t, w) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = zn(w)) === w || !We(t, f))) && (l ? n && // for camelCase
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
        (!t || !We(t, w)) && (delete r[w], d = !0);
  }
  d && kn(e.attrs, "set", "");
}
function fc(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, a;
  if (t)
    for (let l in t) {
      if (Gs(l))
        continue;
      const d = t[l];
      let f;
      i && We(i, f = Fn(l)) ? !r || !r.includes(f) ? n[f] = d : (a || (a = {}))[f] = d : cr(e.emitsOptions, l) || (!(l in s) || d !== s[l]) && (s[l] = d, o = !0);
    }
  if (r) {
    const l = He(n), d = a || Je;
    for (let f = 0; f < r.length; f++) {
      const w = r[f];
      n[w] = io(
        i,
        l,
        w,
        d[w],
        e,
        !We(d, w)
      );
    }
  }
  return o;
}
function io(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const a = We(o, "default");
    if (a && s === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && me(l)) {
        const { propsDefaults: d } = i;
        if (n in d)
          s = d[n];
        else {
          const f = ui(i);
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
const rh = /* @__PURE__ */ new WeakMap();
function hc(e, t, n = !1) {
  const s = n ? rh : t.propsCache, i = s.get(e);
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
    return at(e) && s.set(e, ds), ds;
  if (de(r))
    for (let f = 0; f < r.length; f++) {
      const w = Fn(r[f]);
      Oa(w) && (o[w] = Je);
    }
  else if (r)
    for (const f in r) {
      const w = Fn(f);
      if (Oa(w)) {
        const _ = r[f], M = o[w] = de(_) || me(_) ? { type: _ } : St({}, _), D = M.type;
        let V = !1, Me = !0;
        if (de(D))
          for (let he = 0; he < D.length; ++he) {
            const ge = D[he], we = me(ge) && ge.name;
            if (we === "Boolean") {
              V = !0;
              break;
            } else we === "String" && (Me = !1);
          }
        else
          V = me(D) && D.name === "Boolean";
        M[
          0
          /* shouldCast */
        ] = V, M[
          1
          /* shouldCastTrue */
        ] = Me, (V || We(M, "default")) && a.push(w);
      }
    }
  const d = [o, a];
  return at(e) && s.set(e, d), d;
}
function Oa(e) {
  return e[0] !== "$" && !Gs(e);
}
const Oo = (e) => e === "_" || e === "__" || e === "_ctx" || e === "$stable", No = (e) => de(e) ? e.map(cn) : [cn(e)], oh = (e, t, n) => {
  if (t._n)
    return t;
  const s = Pf((...i) => No(t(...i)), n);
  return s._c = !1, s;
}, dc = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Oo(i)) continue;
    const r = e[i];
    if (me(r))
      t[i] = oh(i, r, s);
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
}, ah = (e, t, n) => {
  const s = e.slots = cc();
  if (e.vnode.shapeFlag & 32) {
    const i = t.__;
    i && Yr(s, "__", i, !0);
    const r = t._;
    r ? (gc(s, t, n), n && Yr(s, "_", r, !0)) : dc(t, s);
  } else t && pc(e, t);
}, lh = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = Je;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : gc(i, t, n) : (r = !t.$stable, dc(t, i)), o = t;
  } else t && (pc(e, t), o = { default: 1 });
  if (r)
    for (const a in i)
      !Oo(a) && o[a] == null && delete i[a];
}, Bt = kh;
function ch(e) {
  return uh(e);
}
function uh(e, t) {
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
    setScopeId: M = un,
    insertStaticContent: D
  } = e, V = (m, g, x, N = null, L = null, O = null, q = void 0, $ = null, F = !!g.dynamicChildren) => {
    if (m === g)
      return;
    m && !Ns(m, g) && (N = ut(m), ye(m, L, O, !0), m = null), g.patchFlag === -2 && (F = !1, g.dynamicChildren = null);
    const { type: P, ref: se, shapeFlag: H } = g;
    switch (P) {
      case ur:
        Me(m, g, x, N);
        break;
      case Bn:
        he(m, g, x, N);
        break;
      case Li:
        m == null && ge(g, x, N, q);
        break;
      case $e:
        _e(
          m,
          g,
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
          g,
          x,
          N,
          L,
          O,
          q,
          $,
          F
        ) : H & 6 ? Ye(
          m,
          g,
          x,
          N,
          L,
          O,
          q,
          $,
          F
        ) : (H & 64 || H & 128) && P.process(
          m,
          g,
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
    se != null && L ? Zs(se, m && m.ref, O, g || m, !g) : se == null && m && m.ref != null && Zs(m.ref, null, O, m, !0);
  }, Me = (m, g, x, N) => {
    if (m == null)
      s(
        g.el = a(g.children),
        x,
        N
      );
    else {
      const L = g.el = m.el;
      g.children !== m.children && d(L, g.children);
    }
  }, he = (m, g, x, N) => {
    m == null ? s(
      g.el = l(g.children || ""),
      x,
      N
    ) : g.el = m.el;
  }, ge = (m, g, x, N) => {
    [m.el, m.anchor] = D(
      m.children,
      g,
      x,
      N,
      m.el,
      m.anchor
    );
  }, we = ({ el: m, anchor: g }, x, N) => {
    let L;
    for (; m && m !== g; )
      L = _(m), s(m, x, N), m = L;
    s(g, x, N);
  }, S = ({ el: m, anchor: g }) => {
    let x;
    for (; m && m !== g; )
      x = _(m), i(m), m = x;
    i(g);
  }, R = (m, g, x, N, L, O, q, $, F) => {
    g.type === "svg" ? q = "svg" : g.type === "math" && (q = "mathml"), m == null ? W(
      g,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ) : Ue(
      m,
      g,
      L,
      O,
      q,
      $,
      F
    );
  }, W = (m, g, x, N, L, O, q, $) => {
    let F, P;
    const { props: se, shapeFlag: H, transition: G, dirs: X } = m;
    if (F = m.el = o(
      m.type,
      O,
      se && se.is,
      se
    ), H & 8 ? f(F, m.children) : H & 16 && Ae(
      m.children,
      F,
      null,
      N,
      L,
      Pr(m, O),
      q,
      $
    ), X && Gn(m, null, N, "created"), K(F, m, m.scopeId, q, N), se) {
      for (const xe in se)
        xe !== "value" && !Gs(xe) && r(F, xe, null, se[xe], O, N);
      "value" in se && r(F, "value", null, se.value, O), (P = se.onVnodeBeforeMount) && on(P, N, m);
    }
    X && Gn(m, null, N, "beforeMount");
    const ce = fh(L, G);
    ce && G.beforeEnter(F), s(F, g, x), ((P = se && se.onVnodeMounted) || ce || X) && Bt(() => {
      P && on(P, N, m), ce && G.enter(F), X && Gn(m, null, N, "mounted");
    }, L);
  }, K = (m, g, x, N, L) => {
    if (x && M(m, x), N)
      for (let O = 0; O < N.length; O++)
        M(m, N[O]);
    if (L) {
      let O = L.subTree;
      if (g === O || wc(O.type) && (O.ssContent === g || O.ssFallback === g)) {
        const q = L.vnode;
        K(
          m,
          q,
          q.scopeId,
          q.slotScopeIds,
          L.parent
        );
      }
    }
  }, Ae = (m, g, x, N, L, O, q, $, F = 0) => {
    for (let P = F; P < m.length; P++) {
      const se = m[P] = $ ? Pn(m[P]) : cn(m[P]);
      V(
        null,
        se,
        g,
        x,
        N,
        L,
        O,
        q,
        $
      );
    }
  }, Ue = (m, g, x, N, L, O, q) => {
    const $ = g.el = m.el;
    let { patchFlag: F, dynamicChildren: P, dirs: se } = g;
    F |= m.patchFlag & 16;
    const H = m.props || Je, G = g.props || Je;
    let X;
    if (x && Yn(x, !1), (X = G.onVnodeBeforeUpdate) && on(X, x, g, m), se && Gn(g, m, x, "beforeUpdate"), x && Yn(x, !0), (H.innerHTML && G.innerHTML == null || H.textContent && G.textContent == null) && f($, ""), P ? Ge(
      m.dynamicChildren,
      P,
      $,
      x,
      N,
      Pr(g, L),
      O
    ) : q || ae(
      m,
      g,
      $,
      null,
      x,
      N,
      Pr(g, L),
      O,
      !1
    ), F > 0) {
      if (F & 16)
        Re($, H, G, x, L);
      else if (F & 2 && H.class !== G.class && r($, "class", null, G.class, L), F & 4 && r($, "style", H.style, G.style, L), F & 8) {
        const ce = g.dynamicProps;
        for (let xe = 0; xe < ce.length; xe++) {
          const Z = ce[xe], Ve = H[Z], Ne = G[Z];
          (Ne !== Ve || Z === "value") && r($, Z, Ve, Ne, L, x);
        }
      }
      F & 1 && m.children !== g.children && f($, g.children);
    } else !q && P == null && Re($, H, G, x, L);
    ((X = G.onVnodeUpdated) || se) && Bt(() => {
      X && on(X, x, g, m), se && Gn(g, m, x, "updated");
    }, N);
  }, Ge = (m, g, x, N, L, O, q) => {
    for (let $ = 0; $ < g.length; $++) {
      const F = m[$], P = g[$], se = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        F.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (F.type === $e || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ns(F, P) || // - In the case of a component, it could contain anything.
        F.shapeFlag & 198) ? w(F.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          x
        )
      );
      V(
        F,
        P,
        se,
        null,
        N,
        L,
        O,
        q,
        !0
      );
    }
  }, Re = (m, g, x, N, L) => {
    if (g !== x) {
      if (g !== Je)
        for (const O in g)
          !Gs(O) && !(O in x) && r(
            m,
            O,
            g[O],
            null,
            L,
            N
          );
      for (const O in x) {
        if (Gs(O)) continue;
        const q = x[O], $ = g[O];
        q !== $ && O !== "value" && r(m, O, $, q, L, N);
      }
      "value" in x && r(m, "value", g.value, x.value, L);
    }
  }, _e = (m, g, x, N, L, O, q, $, F) => {
    const P = g.el = m ? m.el : a(""), se = g.anchor = m ? m.anchor : a("");
    let { patchFlag: H, dynamicChildren: G, slotScopeIds: X } = g;
    X && ($ = $ ? $.concat(X) : X), m == null ? (s(P, x, N), s(se, x, N), Ae(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      g.children || [],
      x,
      se,
      L,
      O,
      q,
      $,
      F
    )) : H > 0 && H & 64 && G && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren ? (Ge(
      m.dynamicChildren,
      G,
      x,
      L,
      O,
      q,
      $
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || L && g === L.subTree) && mc(
      m,
      g,
      !0
      /* shallow */
    )) : ae(
      m,
      g,
      x,
      se,
      L,
      O,
      q,
      $,
      F
    );
  }, Ye = (m, g, x, N, L, O, q, $, F) => {
    g.slotScopeIds = $, m == null ? g.shapeFlag & 512 ? L.ctx.activate(
      g,
      x,
      N,
      q,
      F
    ) : Qe(
      g,
      x,
      N,
      L,
      O,
      q,
      F
    ) : lt(m, g, F);
  }, Qe = (m, g, x, N, L, O, q) => {
    const $ = m.component = Rh(
      m,
      N,
      L
    );
    if (nc(m) && ($.ctx.renderer = Ee), Lh($, !1, q), $.asyncDep) {
      if (L && L.registerDep($, fe, q), !m.el) {
        const F = $.subTree = fn(Bn);
        he(null, F, g, x), m.placeholder = F.el;
      }
    } else
      fe(
        $,
        m,
        g,
        x,
        L,
        O,
        q
      );
  }, lt = (m, g, x) => {
    const N = g.component = m.component;
    if (bh(m, g, x))
      if (N.asyncDep && !N.asyncResolved) {
        pe(N, g, x);
        return;
      } else
        N.next = g, N.update();
    else
      g.el = m.el, N.vnode = g;
  }, fe = (m, g, x, N, L, O, q) => {
    const $ = () => {
      if (m.isMounted) {
        let { next: H, bu: G, u: X, parent: ce, vnode: xe } = m;
        {
          const h = _c(m);
          if (h) {
            H && (H.el = xe.el, pe(m, H, q)), h.asyncDep.then(() => {
              m.isUnmounted || $();
            });
            return;
          }
        }
        let Z = H, Ve;
        Yn(m, !1), H ? (H.el = xe.el, pe(m, H, q)) : H = xe, G && Ri(G), (Ve = H.props && H.props.onVnodeBeforeUpdate) && on(Ve, ce, H, xe), Yn(m, !0);
        const Ne = Pa(m), et = m.subTree;
        m.subTree = Ne, V(
          et,
          Ne,
          // parent may have changed if it's in a teleport
          w(et.el),
          // anchor may have changed if it's in a fragment
          ut(et),
          m,
          L,
          O
        ), H.el = Ne.el, Z === null && wh(m, Ne.el), X && Bt(X, L), (Ve = H.props && H.props.onVnodeUpdated) && Bt(
          () => on(Ve, ce, H, xe),
          L
        );
      } else {
        let H;
        const { el: G, props: X } = g, { bm: ce, m: xe, parent: Z, root: Ve, type: Ne } = m, et = Js(g);
        Yn(m, !1), ce && Ri(ce), !et && (H = X && X.onVnodeBeforeMount) && on(H, Z, g), Yn(m, !0);
        {
          Ve.ce && // @ts-expect-error _def is private
          Ve.ce._def.shadowRoot !== !1 && Ve.ce._injectChildStyle(Ne);
          const h = m.subTree = Pa(m);
          V(
            null,
            h,
            x,
            N,
            m,
            L,
            O
          ), g.el = h.el;
        }
        if (xe && Bt(xe, L), !et && (H = X && X.onVnodeMounted)) {
          const h = g;
          Bt(
            () => on(H, Z, h),
            L
          );
        }
        (g.shapeFlag & 256 || Z && Js(Z.vnode) && Z.vnode.shapeFlag & 256) && m.a && Bt(m.a, L), m.isMounted = !0, g = x = N = null;
      }
    };
    m.scope.on();
    const F = m.effect = new Nl($);
    m.scope.off();
    const P = m.update = F.run.bind(F), se = m.job = F.runIfDirty.bind(F);
    se.i = m, se.id = m.uid, F.scheduler = () => Io(se), Yn(m, !0), P();
  }, pe = (m, g, x) => {
    g.component = m;
    const N = m.vnode.props;
    m.vnode = g, m.next = null, ih(m, g.props, N, x), lh(m, g.children, x), Sn(), Ea(m), En();
  }, ae = (m, g, x, N, L, O, q, $, F = !1) => {
    const P = m && m.children, se = m ? m.shapeFlag : 0, H = g.children, { patchFlag: G, shapeFlag: X } = g;
    if (G > 0) {
      if (G & 128) {
        st(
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
      } else if (G & 256) {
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
    X & 8 ? (se & 16 && pt(P, L, O), H !== P && f(x, H)) : se & 16 ? X & 16 ? st(
      P,
      H,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ) : pt(P, L, O, !0) : (se & 8 && f(x, ""), X & 16 && Ae(
      H,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ));
  }, ct = (m, g, x, N, L, O, q, $, F) => {
    m = m || ds, g = g || ds;
    const P = m.length, se = g.length, H = Math.min(P, se);
    let G;
    for (G = 0; G < H; G++) {
      const X = g[G] = F ? Pn(g[G]) : cn(g[G]);
      V(
        m[G],
        X,
        x,
        null,
        L,
        O,
        q,
        $,
        F
      );
    }
    P > se ? pt(
      m,
      L,
      O,
      !0,
      !1,
      H
    ) : Ae(
      g,
      x,
      N,
      L,
      O,
      q,
      $,
      F,
      H
    );
  }, st = (m, g, x, N, L, O, q, $, F) => {
    let P = 0;
    const se = g.length;
    let H = m.length - 1, G = se - 1;
    for (; P <= H && P <= G; ) {
      const X = m[P], ce = g[P] = F ? Pn(g[P]) : cn(g[P]);
      if (Ns(X, ce))
        V(
          X,
          ce,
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
    for (; P <= H && P <= G; ) {
      const X = m[H], ce = g[G] = F ? Pn(g[G]) : cn(g[G]);
      if (Ns(X, ce))
        V(
          X,
          ce,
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
      H--, G--;
    }
    if (P > H) {
      if (P <= G) {
        const X = G + 1, ce = X < se ? g[X].el : N;
        for (; P <= G; )
          V(
            null,
            g[P] = F ? Pn(g[P]) : cn(g[P]),
            x,
            ce,
            L,
            O,
            q,
            $,
            F
          ), P++;
      }
    } else if (P > G)
      for (; P <= H; )
        ye(m[P], L, O, !0), P++;
    else {
      const X = P, ce = P, xe = /* @__PURE__ */ new Map();
      for (P = ce; P <= G; P++) {
        const T = g[P] = F ? Pn(g[P]) : cn(g[P]);
        T.key != null && xe.set(T.key, P);
      }
      let Z, Ve = 0;
      const Ne = G - ce + 1;
      let et = !1, h = 0;
      const v = new Array(Ne);
      for (P = 0; P < Ne; P++) v[P] = 0;
      for (P = X; P <= H; P++) {
        const T = m[P];
        if (Ve >= Ne) {
          ye(T, L, O, !0);
          continue;
        }
        let B;
        if (T.key != null)
          B = xe.get(T.key);
        else
          for (Z = ce; Z <= G; Z++)
            if (v[Z - ce] === 0 && Ns(T, g[Z])) {
              B = Z;
              break;
            }
        B === void 0 ? ye(T, L, O, !0) : (v[B - ce] = P + 1, B >= h ? h = B : et = !0, V(
          T,
          g[B],
          x,
          null,
          L,
          O,
          q,
          $,
          F
        ), Ve++);
      }
      const E = et ? hh(v) : ds;
      for (Z = E.length - 1, P = Ne - 1; P >= 0; P--) {
        const T = ce + P, B = g[T], Y = g[T + 1], ne = T + 1 < se ? (
          // #13559, fallback to el placeholder for unresolved async component
          Y.el || Y.placeholder
        ) : N;
        v[P] === 0 ? V(
          null,
          B,
          x,
          ne,
          L,
          O,
          q,
          $,
          F
        ) : et && (Z < 0 || P !== E[Z] ? ke(B, x, ne, 2) : Z--);
      }
    }
  }, ke = (m, g, x, N, L = null) => {
    const { el: O, type: q, transition: $, children: F, shapeFlag: P } = m;
    if (P & 6) {
      ke(m.component.subTree, g, x, N);
      return;
    }
    if (P & 128) {
      m.suspense.move(g, x, N);
      return;
    }
    if (P & 64) {
      q.move(m, g, x, Ee);
      return;
    }
    if (q === $e) {
      s(O, g, x);
      for (let H = 0; H < F.length; H++)
        ke(F[H], g, x, N);
      s(m.anchor, g, x);
      return;
    }
    if (q === Li) {
      we(m, g, x);
      return;
    }
    if (N !== 2 && P & 1 && $)
      if (N === 0)
        $.beforeEnter(O), s(O, g, x), Bt(() => $.enter(O), L);
      else {
        const { leave: H, delayLeave: G, afterLeave: X } = $, ce = () => {
          m.ctx.isUnmounted ? i(O) : s(O, g, x);
        }, xe = () => {
          H(O, () => {
            ce(), X && X();
          });
        };
        G ? G(O, ce, xe) : xe();
      }
    else
      s(O, g, x);
  }, ye = (m, g, x, N = !1, L = !1) => {
    const {
      type: O,
      props: q,
      ref: $,
      children: F,
      dynamicChildren: P,
      shapeFlag: se,
      patchFlag: H,
      dirs: G,
      cacheIndex: X
    } = m;
    if (H === -2 && (L = !1), $ != null && (Sn(), Zs($, null, x, m, !0), En()), X != null && (g.renderCache[X] = void 0), se & 256) {
      g.ctx.deactivate(m);
      return;
    }
    const ce = se & 1 && G, xe = !Js(m);
    let Z;
    if (xe && (Z = q && q.onVnodeBeforeUnmount) && on(Z, g, m), se & 6)
      Ie(m.component, x, N);
    else {
      if (se & 128) {
        m.suspense.unmount(x, N);
        return;
      }
      ce && Gn(m, null, g, "beforeUnmount"), se & 64 ? m.type.remove(
        m,
        g,
        x,
        Ee,
        N
      ) : P && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !P.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (O !== $e || H > 0 && H & 64) ? pt(
        P,
        g,
        x,
        !1,
        !0
      ) : (O === $e && H & 384 || !L && se & 16) && pt(F, g, x), N && ze(m);
    }
    (xe && (Z = q && q.onVnodeUnmounted) || ce) && Bt(() => {
      Z && on(Z, g, m), ce && Gn(m, null, g, "unmounted");
    }, x);
  }, ze = (m) => {
    const { type: g, el: x, anchor: N, transition: L } = m;
    if (g === $e) {
      rt(x, N);
      return;
    }
    if (g === Li) {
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
  }, rt = (m, g) => {
    let x;
    for (; m !== g; )
      x = _(m), i(m), m = x;
    i(g);
  }, Ie = (m, g, x) => {
    const {
      bum: N,
      scope: L,
      job: O,
      subTree: q,
      um: $,
      m: F,
      a: P,
      parent: se,
      slots: { __: H }
    } = m;
    Na(F), Na(P), N && Ri(N), se && de(H) && H.forEach((G) => {
      se.renderCache[G] = void 0;
    }), L.stop(), O && (O.flags |= 8, ye(q, m, g, x)), $ && Bt($, g), Bt(() => {
      m.isUnmounted = !0;
    }, g), g && g.pendingBranch && !g.isUnmounted && m.asyncDep && !m.asyncResolved && m.suspenseId === g.pendingId && (g.deps--, g.deps === 0 && g.resolve());
  }, pt = (m, g, x, N = !1, L = !1, O = 0) => {
    for (let q = O; q < m.length; q++)
      ye(m[q], g, x, N, L);
  }, ut = (m) => {
    if (m.shapeFlag & 6)
      return ut(m.component.subTree);
    if (m.shapeFlag & 128)
      return m.suspense.next();
    const g = _(m.anchor || m.el), x = g && g[Mf];
    return x ? _(x) : g;
  };
  let gt = !1;
  const z = (m, g, x) => {
    m == null ? g._vnode && ye(g._vnode, null, null, !0) : V(
      g._vnode || null,
      m,
      g,
      null,
      null,
      null,
      x
    ), g._vnode = m, gt || (gt = !0, Ea(), Zl(), gt = !1);
  }, Ee = {
    p: V,
    um: ye,
    m: ke,
    r: ze,
    mt: Qe,
    mc: Ae,
    pc: ae,
    pbc: Ge,
    n: ut,
    o: e
  };
  return {
    render: z,
    hydrate: void 0,
    createApp: th(z)
  };
}
function Pr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Yn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function fh(e, t) {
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
function hh(e) {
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
const dh = Symbol.for("v-scx"), ph = () => Ii(dh);
function Wt(e, t, n) {
  return yc(e, t, n);
}
function yc(e, t, n = Je) {
  const { immediate: s, deep: i, flush: r, once: o } = n, a = St({}, n), l = t && s || !t && r !== "post";
  let d;
  if (oi) {
    if (r === "sync") {
      const M = ph();
      d = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!l) {
      const M = () => {
      };
      return M.stop = un, M.resume = un, M.pause = un, M;
    }
  }
  const f = Lt;
  a.call = (M, D, V) => dn(M, f, D, V);
  let w = !1;
  r === "post" ? a.scheduler = (M) => {
    Bt(M, f && f.suspense);
  } : r !== "sync" && (w = !0, a.scheduler = (M, D) => {
    D ? M() : Io(M);
  }), a.augmentJob = (M) => {
    t && (M.flags |= 4), w && (M.flags |= 2, f && (M.id = f.uid, M.i = f));
  };
  const _ = If(e, t, a);
  return oi && (d ? d.push(_) : l && _()), _;
}
function gh(e, t, n) {
  const s = this.proxy, i = dt(e) ? e.includes(".") ? vc(s, e) : () => s[e] : e.bind(s, s);
  let r;
  me(t) ? r = t : (r = t.handler, n = t);
  const o = ui(this), a = yc(i, r.bind(s), n);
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
const mh = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Fn(t)}Modifiers`] || e[`${zn(t)}Modifiers`];
function _h(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Je;
  let i = n;
  const r = t.startsWith("update:"), o = r && mh(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => dt(f) ? f.trim() : f)), o.number && (i = n.map(Xr)));
  let a, l = s[a = Cr(t)] || // also try camelCase event handler (#2249)
  s[a = Cr(Fn(t))];
  !l && r && (l = s[a = Cr(zn(t))]), l && dn(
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
    e.emitted[a] = !0, dn(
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
  return !e || !er(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), We(e, t[0].toLowerCase() + t.slice(1)) || We(e, zn(t)) || We(e, t));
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
    inheritAttrs: V
  } = e, Me = Vi(e);
  let he, ge;
  try {
    if (n.shapeFlag & 4) {
      const S = i || s, R = S;
      he = cn(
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
      he = cn(
        S.length > 1 ? S(
          w,
          { attrs: a, slots: o, emit: l }
        ) : S(
          w,
          null
        )
      ), ge = t.props ? a : yh(a);
    }
  } catch (S) {
    ei.length = 0, or(S, e, 1), he = fn(Bn);
  }
  let we = he;
  if (ge && V !== !1) {
    const S = Object.keys(ge), { shapeFlag: R } = we;
    S.length && R & 7 && (r && S.some(bo) && (ge = vh(
      ge,
      r
    )), we = bs(we, ge, !1, !0));
  }
  return n.dirs && (we = bs(we, null, !1, !0), we.dirs = we.dirs ? we.dirs.concat(n.dirs) : n.dirs), n.transition && Lo(we, n.transition), he = we, Vi(Me), he;
}
const yh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || er(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, vh = (e, t) => {
  const n = {};
  for (const s in e)
    (!bo(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function bh(e, t, n) {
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
function wh({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const wc = (e) => e.__isSuspense;
function kh(e, t) {
  t && t.pendingBranch ? de(e) ? t.effects.push(...e) : t.effects.push(e) : Nf(e);
}
const $e = Symbol.for("v-fgt"), ur = Symbol.for("v-txt"), Bn = Symbol.for("v-cmt"), Li = Symbol.for("v-stc"), ei = [];
let Ut = null;
function k(e = !1) {
  ei.push(Ut = e ? null : []);
}
function xh() {
  ei.pop(), Ut = ei[ei.length - 1] || null;
}
let ri = 1;
function Da(e, t = !1) {
  ri += e, e < 0 && Ut && t && (Ut.hasOnce = !0);
}
function kc(e) {
  return e.dynamicChildren = ri > 0 ? Ut || ds : null, xh(), ri > 0 && Ut && Ut.push(e), e;
}
function A(e, t, n, s, i, r) {
  return kc(
    y(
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
    fn(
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
function Ns(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Tc = ({ key: e }) => e ?? null, Oi = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? dt(e) || Tt(e) || me(e) ? { i: jt, r: e, k: t, f: !!n } : e : null);
function y(e, t = null, n = null, s = 0, i = null, r = e === $e ? 0 : 1, o = !1, a = !1) {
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
    ctx: jt
  };
  return a ? (Po(l, n), r & 128 && e.normalize(l)) : n && (l.shapeFlag |= dt(n) ? 8 : 16), ri > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ut && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ut.push(l), l;
}
const fn = Ah;
function Ah(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Kf) && (e = Bn), Ac(e)) {
    const a = bs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Po(a, n), ri > 0 && !r && Ut && (a.shapeFlag & 6 ? Ut[Ut.indexOf(e)] = a : Ut.push(a)), a.patchFlag = -2, a;
  }
  if (Mh(e) && (e = e.__vccOpts), t) {
    t = Th(t);
    let { class: a, style: l } = t;
    a && !dt(a) && (t.class = Fe(a)), at(l) && (Ro(l) && !de(l) && (l = St({}, l)), t.style = be(l));
  }
  const o = dt(e) ? 1 : wc(e) ? 128 : Df(e) ? 64 : at(e) ? 4 : me(e) ? 2 : 0;
  return y(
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
function Th(e) {
  return e ? Ro(e) || uc(e) ? St({}, e) : e : null;
}
function bs(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: a, transition: l } = e, d = t ? Sh(i || {}, t) : i, f = {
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
    patchFlag: t && e.type !== $e ? o === -1 ? 16 : o | 16 : o,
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
    ssContent: e.ssContent && bs(e.ssContent),
    ssFallback: e.ssFallback && bs(e.ssFallback),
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
function vn(e = " ", t = 0) {
  return fn(ur, null, e, t);
}
function Mr(e, t) {
  const n = fn(Li, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (k(), xc(Bn, null, e)) : fn(Bn, null, e);
}
function cn(e) {
  return e == null || typeof e == "boolean" ? fn(Bn) : de(e) ? fn(
    $e,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ac(e) ? Pn(e) : fn(ur, null, String(e));
}
function Pn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : bs(e);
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
      !i && !uc(t) ? t._ctx = jt : i === 3 && jt && (jt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else me(t) ? (t = { default: t, _ctx: jt }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [vn(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Sh(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Fe([t.class, s.class]));
      else if (i === "style")
        t.style = be([t.style, s.style]);
      else if (er(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(de(r) && r.includes(o)) && (t[i] = r ? [].concat(r, o) : o);
      } else i !== "" && (t[i] = s[i]);
  }
  return t;
}
function on(e, t, n, s = null) {
  dn(e, t, 7, [
    n,
    s
  ]);
}
const Eh = ac();
let Ch = 0;
function Rh(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Eh, r = {
    uid: Ch++,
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
    scope: new tf(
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
    propsDefaults: Je,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: Je,
    data: Je,
    props: Je,
    attrs: Je,
    slots: Je,
    refs: Je,
    setupState: Je,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = _h.bind(null, r), e.ce && e.ce(r), r;
}
let Lt = null;
const Ih = () => Lt || jt;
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
    (n) => Lt = n
  ), ro = t(
    "__VUE_SSR_SETTERS__",
    (n) => oi = n
  );
}
const ui = (e) => {
  const t = Lt;
  return Gi(e), e.scope.on(), () => {
    e.scope.off(), Gi(t);
  };
}, Fa = () => {
  Lt && Lt.scope.off(), Gi(null);
};
function Sc(e) {
  return e.vnode.shapeFlag & 4;
}
let oi = !1;
function Lh(e, t = !1, n = !1) {
  t && ro(t);
  const { props: s, children: i } = e.vnode, r = Sc(e);
  sh(e, s, r, t), ah(e, i, n || t);
  const o = r ? Oh(e, t) : void 0;
  return t && ro(!1), o;
}
function Oh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Gf);
  const { setup: s } = n;
  if (s) {
    Sn();
    const i = e.setupContext = s.length > 1 ? Ph(e) : null, r = ui(e), o = li(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = Sl(o);
    if (En(), r(), (a || e.sp) && !Js(e) && tc(e), a) {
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
  e.render || (e.render = s.render || un);
  {
    const i = ui(e);
    Sn();
    try {
      Yf(e);
    } finally {
      En(), i();
    }
  }
}
const Nh = {
  get(e, t) {
    return At(e, "get", ""), e[t];
  }
};
function Ph(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Nh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function fr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Gl(xf(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Qs)
        return Qs[n](e);
    },
    has(t, n) {
      return n in t || n in Qs;
    }
  })) : e.proxy;
}
function Mh(e) {
  return me(e) && "__vccOpts" in e;
}
const ue = (e, t) => Cf(e, t, oi), Dh = "3.5.18";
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
const Cc = oo ? (e) => oo.createHTML(e) : (e) => e, Fh = "http://www.w3.org/2000/svg", $h = "http://www.w3.org/1998/Math/MathML", wn = typeof document < "u" ? document : null, Ua = wn && /* @__PURE__ */ wn.createElement("template"), Bh = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? wn.createElementNS(Fh, e) : t === "mathml" ? wn.createElementNS($h, e) : n ? wn.createElement(e, { is: n }) : wn.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => wn.createTextNode(e),
  createComment: (e) => wn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => wn.querySelector(e),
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
}, Uh = Symbol("_vtc");
function zh(e, t, n) {
  const s = e[Uh];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Yi = Symbol("_vod"), Rc = Symbol("_vsh"), qh = {
  beforeMount(e, { value: t }, { transition: n }) {
    e[Yi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ps(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), Ps(e, !0), s.enter(e)) : s.leave(e, () => {
      Ps(e, !1);
    }) : Ps(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ps(e, t);
  }
};
function Ps(e, t) {
  e.style.display = t ? e[Yi] : "none", e[Rc] = !t;
}
const Hh = Symbol(""), Wh = /(^|;)\s*display\s*:/;
function jh(e, t, n) {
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
      const o = s[Hh];
      o && (n += ";" + o), s.cssText = n, r = Wh.test(n);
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
    const s = Vh(e, t);
    za.test(n) ? e.setProperty(
      zn(s),
      n.replace(za, ""),
      "important"
    ) : e[s] = n;
  }
}
const qa = ["Webkit", "Moz", "ms"], Dr = {};
function Vh(e, t) {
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
function Wa(e, t, n, s, i, r = ef(t)) {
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
function hs(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Kh(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Va = Symbol("_vei");
function Gh(e, t, n, s, i = null) {
  const r = e[Va] || (e[Va] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [a, l] = Yh(t);
    if (s) {
      const d = r[t] = Jh(
        s,
        i
      );
      hs(e, a, d, l);
    } else o && (Kh(e, a, o, l), r[t] = void 0);
  }
}
const Ka = /(?:Once|Passive|Capture)$/;
function Yh(e) {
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
const Xh = /* @__PURE__ */ Promise.resolve(), Zh = () => Fr || (Xh.then(() => Fr = 0), Fr = Date.now());
function Jh(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    dn(
      Qh(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = Zh(), n;
}
function Qh(e, t) {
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
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, ed = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? zh(e, s, o) : t === "style" ? jh(e, n, s) : er(t) ? bo(t) || Gh(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : td(e, t, s, o)) ? (ja(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Wa(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !dt(s)) ? ja(e, Fn(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Wa(e, t, s, o));
};
function td(e, t, n, s) {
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
function nd(e) {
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
    hs(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = Xr(a)), e[$r](a);
    }), n && hs(e, "change", () => {
      e.value = e.value.trim();
    }), t || (hs(e, "compositionstart", nd), hs(e, "compositionend", Xa), hs(e, "change", Xa));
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
}, sd = ["ctrl", "shift", "alt", "meta"], id = {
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
  exact: (e, t) => sd.some((n) => e[`${n}Key`] && !t.includes(n))
}, Jn = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const a = id[t[o]];
      if (a && a(i, t)) return;
    }
    return e(i, ...r);
  });
}, rd = {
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
      (o) => o === r || rd[o] === r
    ))
      return e(i);
  });
}, od = /* @__PURE__ */ St({ patchProp: ed }, Bh);
let Za;
function ad() {
  return Za || (Za = ch(od));
}
const ld = (...e) => {
  const t = ad().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = ud(s);
    if (!i) return;
    const r = t._component;
    !me(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, cd(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
};
function cd(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function ud(e) {
  return dt(e) ? document.querySelector(e) : e;
}
const vs = (e) => {
  const t = e.replace("#", ""), n = parseInt(t.substr(0, 2), 16), s = parseInt(t.substr(2, 2), 16), i = parseInt(t.substr(4, 2), 16);
  return (n * 299 + s * 587 + i * 114) / 1e3 < 128;
}, fd = (e, t) => {
  const n = e.replace("#", ""), s = parseInt(n.substr(0, 2), 16), i = parseInt(n.substr(2, 2), 16), r = parseInt(n.substr(4, 2), 16), o = vs(e), a = o ? Math.min(255, s + t) : Math.max(0, s - t), l = o ? Math.min(255, i + t) : Math.max(0, i - t), d = o ? Math.min(255, r + t) : Math.max(0, r - t);
  return `#${a.toString(16).padStart(2, "0")}${l.toString(16).padStart(2, "0")}${d.toString(16).padStart(2, "0")}`;
}, Ms = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e), hd = (e) => {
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
var ti = { exec: () => null };
function je(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const s = {
    replace: (i, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(Ot.caret, "$1"), n = n.replace(i, o), s;
    },
    getRegex: () => new RegExp(n, t)
  };
  return s;
}
var Ot = {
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
}, dd = /^(?:[ \t]*(?:\n|$))+/, pd = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, gd = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, fi = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, md = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Do = /(?:[*+-]|\d{1,9}[.)])/, Lc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Oc = je(Lc).replace(/bull/g, Do).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), _d = je(Lc).replace(/bull/g, Do).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Fo = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, yd = /^[^\n]+/, $o = /(?!\s*\])(?:\\.|[^\[\]\\])+/, vd = je(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", $o).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), bd = je(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Do).getRegex(), hr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Bo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, wd = je(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Bo).replace("tag", hr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Nc = je(Fo).replace("hr", fi).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex(), kd = je(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Nc).getRegex(), Uo = {
  blockquote: kd,
  code: pd,
  def: vd,
  fences: gd,
  heading: md,
  hr: fi,
  html: wd,
  lheading: Oc,
  list: bd,
  newline: dd,
  paragraph: Nc,
  table: ti,
  text: yd
}, Ja = je(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", fi).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex(), xd = {
  ...Uo,
  lheading: _d,
  table: Ja,
  paragraph: je(Fo).replace("hr", fi).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", Ja).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex()
}, Ad = {
  ...Uo,
  html: je(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Bo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: ti,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: je(Fo).replace("hr", fi).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Oc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Td = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Sd = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Pc = /^( {2,}|\\)\n(?!\s*$)/, Ed = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, dr = /[\p{P}\p{S}]/u, zo = /[\s\p{P}\p{S}]/u, Mc = /[^\s\p{P}\p{S}]/u, Cd = je(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, zo).getRegex(), Dc = /(?!~)[\p{P}\p{S}]/u, Rd = /(?!~)[\s\p{P}\p{S}]/u, Id = /(?:[^\s\p{P}\p{S}]|~)/u, Ld = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Fc = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Od = je(Fc, "u").replace(/punct/g, dr).getRegex(), Nd = je(Fc, "u").replace(/punct/g, Dc).getRegex(), $c = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Pd = je($c, "gu").replace(/notPunctSpace/g, Mc).replace(/punctSpace/g, zo).replace(/punct/g, dr).getRegex(), Md = je($c, "gu").replace(/notPunctSpace/g, Id).replace(/punctSpace/g, Rd).replace(/punct/g, Dc).getRegex(), Dd = je(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Mc).replace(/punctSpace/g, zo).replace(/punct/g, dr).getRegex(), Fd = je(/\\(punct)/, "gu").replace(/punct/g, dr).getRegex(), $d = je(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Bd = je(Bo).replace("(?:-->|$)", "-->").getRegex(), Ud = je(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Bd).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Xi = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, zd = je(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Xi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Bc = je(/^!?\[(label)\]\[(ref)\]/).replace("label", Xi).replace("ref", $o).getRegex(), Uc = je(/^!?\[(ref)\](?:\[\])?/).replace("ref", $o).getRegex(), qd = je("reflink|nolink(?!\\()", "g").replace("reflink", Bc).replace("nolink", Uc).getRegex(), qo = {
  _backpedal: ti,
  // only used for GFM url
  anyPunctuation: Fd,
  autolink: $d,
  blockSkip: Ld,
  br: Pc,
  code: Sd,
  del: ti,
  emStrongLDelim: Od,
  emStrongRDelimAst: Pd,
  emStrongRDelimUnd: Dd,
  escape: Td,
  link: zd,
  nolink: Uc,
  punctuation: Cd,
  reflink: Bc,
  reflinkSearch: qd,
  tag: Ud,
  text: Ed,
  url: ti
}, Hd = {
  ...qo,
  link: je(/^!?\[(label)\]\((.*?)\)/).replace("label", Xi).getRegex(),
  reflink: je(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Xi).getRegex()
}, ao = {
  ...qo,
  emStrongRDelimAst: Md,
  emStrongLDelim: Nd,
  url: je(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Wd = {
  ...ao,
  br: je(Pc).replace("{2,}", "*").getRegex(),
  text: je(ao.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Ai = {
  normal: Uo,
  gfm: xd,
  pedantic: Ad
}, Ds = {
  normal: qo,
  gfm: ao,
  breaks: Wd,
  pedantic: Hd
}, jd = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Qa = (e) => jd[e];
function an(e, t) {
  if (t) {
    if (Ot.escapeTest.test(e))
      return e.replace(Ot.escapeReplace, Qa);
  } else if (Ot.escapeTestNoEncode.test(e))
    return e.replace(Ot.escapeReplaceNoEncode, Qa);
  return e;
}
function el(e) {
  try {
    e = encodeURI(e).replace(Ot.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function tl(e, t) {
  var r;
  const n = e.replace(Ot.findPipe, (o, a, l) => {
    let d = !1, f = a;
    for (; --f >= 0 && l[f] === "\\"; ) d = !d;
    return d ? "|" : " |";
  }), s = n.split(Ot.splitPipe);
  let i = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !((r = s.at(-1)) != null && r.trim()) && s.pop(), t)
    if (s.length > t)
      s.splice(t);
    else
      for (; s.length < t; ) s.push("");
  for (; i < s.length; i++)
    s[i] = s[i].trim().replace(Ot.slashPipe, "|");
  return s;
}
function Fs(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let i = 0;
  for (; i < s && e.charAt(s - i - 1) === t; )
    i++;
  return e.slice(0, s - i);
}
function Vd(e, t) {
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
function Kd(e, t, n) {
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
    Ze(this, "options");
    Ze(this, "rules");
    // set by the lexer
    Ze(this, "lexer");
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
        text: this.options.pedantic ? n : Fs(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = Kd(n, t[3] || "", this.rules);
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
        const s = Fs(n, "#");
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
        raw: Fs(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = Fs(t[0], `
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
`), V = this.blockquote(D);
          r[r.length - 1] = V, s = s.substring(0, s.length - M.raw.length) + V.raw, i = i.substring(0, i.length - M.text.length) + V.text;
          break;
        } else if ((_ == null ? void 0 : _.type) === "list") {
          const M = _, D = M.raw + `
` + n.join(`
`), V = this.list(D);
          r[r.length - 1] = V, s = s.substring(0, s.length - _.raw.length) + V.raw, i = i.substring(0, i.length - M.raw.length) + V.raw, n = D.substring(r.at(-1).raw.length).split(`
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
`, 1)[0].replace(this.rules.other.listReplaceTabs, (he) => " ".repeat(3 * he.length)), _ = e.split(`
`, 1)[0], M = !w.trim(), D = 0;
        if (this.options.pedantic ? (D = 2, f = w.trimStart()) : M ? D = t[1].length + 1 : (D = t[2].search(this.rules.other.nonSpaceChar), D = D > 4 ? 1 : D, f = w.slice(D), D += t[1].length), M && this.rules.other.blankLine.test(_) && (d += _ + `
`, e = e.substring(_.length + 1), l = !0), !l) {
          const he = this.rules.other.nextBulletRegex(D), ge = this.rules.other.hrRegex(D), we = this.rules.other.fencesBeginRegex(D), S = this.rules.other.headingBeginRegex(D), R = this.rules.other.htmlBeginRegex(D);
          for (; e; ) {
            const W = e.split(`
`, 1)[0];
            let K;
            if (_ = W, this.options.pedantic ? (_ = _.replace(this.rules.other.listReplaceNesting, "  "), K = _) : K = _.replace(this.rules.other.tabCharGlobal, "    "), we.test(_) || S.test(_) || R.test(_) || he.test(_) || ge.test(_))
              break;
            if (K.search(this.rules.other.nonSpaceChar) >= D || !_.trim())
              f += `
` + K.slice(D);
            else {
              if (M || w.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || we.test(w) || S.test(w) || ge.test(w))
                break;
              f += `
` + _;
            }
            !M && !_.trim() && (M = !0), d += W + `
`, e = e.substring(W.length + 1), w = K.slice(D);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(d) && (o = !0));
        let V = null, Me;
        this.options.gfm && (V = this.rules.other.listIsTask.exec(f), V && (Me = V[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: d,
          task: !!V,
          checked: Me,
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
        const r = Fs(n.slice(0, -1), "\\");
        if ((n.length - r.length) % 2 === 0)
          return;
      } else {
        const r = Vd(t[2], "()");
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
}, An = class lo {
  constructor(t) {
    Ze(this, "tokens");
    Ze(this, "options");
    Ze(this, "state");
    Ze(this, "tokenizer");
    Ze(this, "inlineQueue");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || ts, this.options.tokenizer = this.options.tokenizer || new Zi(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Ot,
      block: Ai.normal,
      inline: Ds.normal
    };
    this.options.pedantic ? (n.block = Ai.pedantic, n.inline = Ds.pedantic) : this.options.gfm && (n.block = Ai.gfm, this.options.breaks ? n.inline = Ds.breaks : n.inline = Ds.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Ai,
      inline: Ds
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
    t = t.replace(Ot.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const s = this.inlineQueue[n];
      this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], s = !1) {
    var i, r, o;
    for (this.options.pedantic && (t = t.replace(Ot.tabCharGlobal, "    ").replace(Ot.spaceLine, "")); t; ) {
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
        this.options.extensions.startInline.forEach((V) => {
          D = V.call({ lexer: this }, M), typeof D == "number" && D >= 0 && (_ = Math.min(_, D));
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
    Ze(this, "options");
    Ze(this, "parser");
    this.options = e || ts;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    var r;
    const s = (r = (t || "").match(Ot.notSpaceStart)) == null ? void 0 : r[0], i = e.replace(Ot.endingNewline, "") + `
`;
    return s ? '<pre><code class="language-' + an(s) + '">' + (n ? i : an(i, !0)) + `</code></pre>
` : "<pre><code>" + (n ? i : an(i, !0)) + `</code></pre>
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
      e.loose ? ((n = e.tokens[0]) == null ? void 0 : n.type) === "paragraph" ? (e.tokens[0].text = s + " " + e.tokens[0].text, e.tokens[0].tokens && e.tokens[0].tokens.length > 0 && e.tokens[0].tokens[0].type === "text" && (e.tokens[0].tokens[0].text = s + " " + an(e.tokens[0].tokens[0].text), e.tokens[0].tokens[0].escaped = !0)) : e.tokens.unshift({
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
    return `<code>${an(e, !0)}</code>`;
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
    return t && (r += ' title="' + an(t) + '"'), r += ">" + s + "</a>", r;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const i = el(e);
    if (i === null)
      return an(n);
    e = i;
    let r = `<img src="${e}" alt="${n}"`;
    return t && (r += ` title="${an(t)}"`), r += ">", r;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : an(e.text);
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
}, Tn = class co {
  constructor(t) {
    Ze(this, "options");
    Ze(this, "renderer");
    Ze(this, "textRenderer");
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
    Ze(this, "options");
    Ze(this, "block");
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
    return this.block ? An.lex : An.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? Tn.parse : Tn.parseInline;
  }
}, Ze(Gr, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), Gr), Gd = class {
  constructor(...e) {
    Ze(this, "defaults", Mo());
    Ze(this, "options", this.setOptions);
    Ze(this, "parse", this.parseMarkdown(!0));
    Ze(this, "parseInline", this.parseMarkdown(!1));
    Ze(this, "Parser", Tn);
    Ze(this, "Renderer", Ji);
    Ze(this, "TextRenderer", Ho);
    Ze(this, "Lexer", An);
    Ze(this, "Tokenizer", Zi);
    Ze(this, "Hooks", Mi);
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
    return An.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return Tn.parse(e, t ?? this.defaults);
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
      const a = r.hooks ? r.hooks.provideLexer() : e ? An.lex : An.lexInline, l = r.hooks ? r.hooks.provideParser() : e ? Tn.parse : Tn.parseInline;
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
        const s = "<p>An error occurred:</p><pre>" + an(n.message + "", !0) + "</pre>";
        return t ? Promise.resolve(s) : s;
      }
      if (t)
        return Promise.reject(n);
      throw n;
    };
  }
}, es = new Gd();
function Be(e, t) {
  return es.parse(e, t);
}
Be.options = Be.setOptions = function(e) {
  return es.setOptions(e), Be.defaults = es.defaults, Ic(Be.defaults), Be;
};
Be.getDefaults = Mo;
Be.defaults = ts;
Be.use = function(...e) {
  return es.use(...e), Be.defaults = es.defaults, Ic(Be.defaults), Be;
};
Be.walkTokens = function(e, t) {
  return es.walkTokens(e, t);
};
Be.parseInline = es.parseInline;
Be.Parser = Tn;
Be.parser = Tn.parse;
Be.Renderer = Ji;
Be.TextRenderer = Ho;
Be.Lexer = An;
Be.lexer = An.lex;
Be.Tokenizer = Zi;
Be.Hooks = Mi;
Be.parse = Be;
Be.options;
Be.setOptions;
Be.use;
Be.walkTokens;
Be.parseInline;
Tn.parse;
An.lex;
/*! @license DOMPurify 3.2.6 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.2.6/LICENSE */
const {
  entries: zc,
  setPrototypeOf: sl,
  isFrozen: Yd,
  getPrototypeOf: Xd,
  getOwnPropertyDescriptor: Zd
} = Object;
let {
  freeze: Nt,
  seal: Kt,
  create: qc
} = Object, {
  apply: uo,
  construct: fo
} = typeof Reflect < "u" && Reflect;
Nt || (Nt = function(t) {
  return t;
});
Kt || (Kt = function(t) {
  return t;
});
uo || (uo = function(t, n, s) {
  return t.apply(n, s);
});
fo || (fo = function(t, n) {
  return new t(...n);
});
const Ti = Pt(Array.prototype.forEach), Jd = Pt(Array.prototype.lastIndexOf), il = Pt(Array.prototype.pop), $s = Pt(Array.prototype.push), Qd = Pt(Array.prototype.splice), Di = Pt(String.prototype.toLowerCase), Br = Pt(String.prototype.toString), rl = Pt(String.prototype.match), Bs = Pt(String.prototype.replace), ep = Pt(String.prototype.indexOf), tp = Pt(String.prototype.trim), en = Pt(Object.prototype.hasOwnProperty), Ct = Pt(RegExp.prototype.test), Us = np(TypeError);
function Pt(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++)
      s[i - 1] = arguments[i];
    return uo(e, t, s);
  };
}
function np(e) {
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
      r !== i && (Yd(t) || (t[s] = r), i = r);
    }
    e[i] = !0;
  }
  return e;
}
function sp(e) {
  for (let t = 0; t < e.length; t++)
    en(e, t) || (e[t] = null);
  return e;
}
function bn(e) {
  const t = qc(null);
  for (const [n, s] of zc(e))
    en(e, n) && (Array.isArray(s) ? t[n] = sp(s) : s && typeof s == "object" && s.constructor === Object ? t[n] = bn(s) : t[n] = s);
  return t;
}
function zs(e, t) {
  for (; e !== null; ) {
    const s = Zd(e, t);
    if (s) {
      if (s.get)
        return Pt(s.get);
      if (typeof s.value == "function")
        return Pt(s.value);
    }
    e = Xd(e);
  }
  function n() {
    return null;
  }
  return n;
}
const ol = Nt(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), Ur = Nt(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), zr = Nt(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), ip = Nt(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), qr = Nt(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), rp = Nt(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), al = Nt(["#text"]), ll = Nt(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), Hr = Nt(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), cl = Nt(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Si = Nt(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), op = Kt(/\{\{[\w\W]*|[\w\W]*\}\}/gm), ap = Kt(/<%[\w\W]*|[\w\W]*%>/gm), lp = Kt(/\$\{[\w\W]*/gm), cp = Kt(/^data-[\-\w.\u00B7-\uFFFF]+$/), up = Kt(/^aria-[\-\w]+$/), Hc = Kt(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), fp = Kt(/^(?:\w+script|data):/i), hp = Kt(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Wc = Kt(/^html$/i), dp = Kt(/^[a-z][.\w]*(-[.\w]+)+$/i);
var ul = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ARIA_ATTR: up,
  ATTR_WHITESPACE: hp,
  CUSTOM_ELEMENT: dp,
  DATA_ATTR: cp,
  DOCTYPE_NAME: Wc,
  ERB_EXPR: ap,
  IS_ALLOWED_URI: Hc,
  IS_SCRIPT_OR_DATA: fp,
  MUSTACHE_EXPR: op,
  TMPLIT_EXPR: lp
});
const qs = {
  element: 1,
  text: 3,
  // Deprecated
  progressingInstruction: 7,
  comment: 8,
  document: 9
}, pp = function() {
  return typeof window > "u" ? null : window;
}, gp = function(t, n) {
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
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : pp();
  const t = (ie) => jc(ie);
  if (t.version = "3.2.6", t.removed = [], !e || !e.document || e.document.nodeType !== qs.document || !e.Element)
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
  } = e, D = l.prototype, V = zs(D, "cloneNode"), Me = zs(D, "remove"), he = zs(D, "nextSibling"), ge = zs(D, "childNodes"), we = zs(D, "parentNode");
  if (typeof o == "function") {
    const ie = n.createElement("template");
    ie.content && ie.content.ownerDocument && (n = ie.content.ownerDocument);
  }
  let S, R = "";
  const {
    implementation: W,
    createNodeIterator: K,
    createDocumentFragment: Ae,
    getElementsByTagName: Ue
  } = n, {
    importNode: Ge
  } = s;
  let Re = fl();
  t.isSupported = typeof zc == "function" && typeof we == "function" && W && W.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: _e,
    ERB_EXPR: Ye,
    TMPLIT_EXPR: Qe,
    DATA_ATTR: lt,
    ARIA_ATTR: fe,
    IS_SCRIPT_OR_DATA: pe,
    ATTR_WHITESPACE: ae,
    CUSTOM_ELEMENT: ct
  } = ul;
  let {
    IS_ALLOWED_URI: st
  } = ul, ke = null;
  const ye = Ce({}, [...ol, ...Ur, ...zr, ...qr, ...al]);
  let ze = null;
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
  })), pt = null, ut = null, gt = !0, z = !0, Ee = !1, le = !0, m = !1, g = !0, x = !1, N = !1, L = !1, O = !1, q = !1, $ = !1, F = !0, P = !1;
  const se = "user-content-";
  let H = !0, G = !1, X = {}, ce = null;
  const xe = Ce({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let Z = null;
  const Ve = Ce({}, ["audio", "video", "img", "source", "image", "track"]);
  let Ne = null;
  const et = Ce({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), h = "http://www.w3.org/1998/Math/MathML", v = "http://www.w3.org/2000/svg", E = "http://www.w3.org/1999/xhtml";
  let T = E, B = !1, Y = null;
  const ne = Ce({}, [h, v, E], Br);
  let Te = Ce({}, ["mi", "mo", "mn", "ms", "mtext"]), Se = Ce({}, ["annotation-xml"]);
  const De = Ce({}, ["title", "style", "font", "a", "script"]);
  let ve = null;
  const ft = ["application/xhtml+xml", "text/html"], it = "text/html";
  let Xe = null, Gt = null;
  const zt = n.createElement("form"), hi = function(b) {
    return b instanceof RegExp || b instanceof Function;
  }, gn = function() {
    let b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(Gt && Gt === b)) {
      if ((!b || typeof b != "object") && (b = {}), b = bn(b), ve = // eslint-disable-next-line unicorn/prefer-includes
      ft.indexOf(b.PARSER_MEDIA_TYPE) === -1 ? it : b.PARSER_MEDIA_TYPE, Xe = ve === "application/xhtml+xml" ? Br : Di, ke = en(b, "ALLOWED_TAGS") ? Ce({}, b.ALLOWED_TAGS, Xe) : ye, ze = en(b, "ALLOWED_ATTR") ? Ce({}, b.ALLOWED_ATTR, Xe) : rt, Y = en(b, "ALLOWED_NAMESPACES") ? Ce({}, b.ALLOWED_NAMESPACES, Br) : ne, Ne = en(b, "ADD_URI_SAFE_ATTR") ? Ce(bn(et), b.ADD_URI_SAFE_ATTR, Xe) : et, Z = en(b, "ADD_DATA_URI_TAGS") ? Ce(bn(Ve), b.ADD_DATA_URI_TAGS, Xe) : Ve, ce = en(b, "FORBID_CONTENTS") ? Ce({}, b.FORBID_CONTENTS, Xe) : xe, pt = en(b, "FORBID_TAGS") ? Ce({}, b.FORBID_TAGS, Xe) : bn({}), ut = en(b, "FORBID_ATTR") ? Ce({}, b.FORBID_ATTR, Xe) : bn({}), X = en(b, "USE_PROFILES") ? b.USE_PROFILES : !1, gt = b.ALLOW_ARIA_ATTR !== !1, z = b.ALLOW_DATA_ATTR !== !1, Ee = b.ALLOW_UNKNOWN_PROTOCOLS || !1, le = b.ALLOW_SELF_CLOSE_IN_ATTR !== !1, m = b.SAFE_FOR_TEMPLATES || !1, g = b.SAFE_FOR_XML !== !1, x = b.WHOLE_DOCUMENT || !1, O = b.RETURN_DOM || !1, q = b.RETURN_DOM_FRAGMENT || !1, $ = b.RETURN_TRUSTED_TYPE || !1, L = b.FORCE_BODY || !1, F = b.SANITIZE_DOM !== !1, P = b.SANITIZE_NAMED_PROPS || !1, H = b.KEEP_CONTENT !== !1, G = b.IN_PLACE || !1, st = b.ALLOWED_URI_REGEXP || Hc, T = b.NAMESPACE || E, Te = b.MATHML_TEXT_INTEGRATION_POINTS || Te, Se = b.HTML_INTEGRATION_POINTS || Se, Ie = b.CUSTOM_ELEMENT_HANDLING || {}, b.CUSTOM_ELEMENT_HANDLING && hi(b.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (Ie.tagNameCheck = b.CUSTOM_ELEMENT_HANDLING.tagNameCheck), b.CUSTOM_ELEMENT_HANDLING && hi(b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (Ie.attributeNameCheck = b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), b.CUSTOM_ELEMENT_HANDLING && typeof b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (Ie.allowCustomizedBuiltInElements = b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), m && (z = !1), q && (O = !0), X && (ke = Ce({}, al), ze = [], X.html === !0 && (Ce(ke, ol), Ce(ze, ll)), X.svg === !0 && (Ce(ke, Ur), Ce(ze, Hr), Ce(ze, Si)), X.svgFilters === !0 && (Ce(ke, zr), Ce(ze, Hr), Ce(ze, Si)), X.mathMl === !0 && (Ce(ke, qr), Ce(ze, cl), Ce(ze, Si))), b.ADD_TAGS && (ke === ye && (ke = bn(ke)), Ce(ke, b.ADD_TAGS, Xe)), b.ADD_ATTR && (ze === rt && (ze = bn(ze)), Ce(ze, b.ADD_ATTR, Xe)), b.ADD_URI_SAFE_ATTR && Ce(Ne, b.ADD_URI_SAFE_ATTR, Xe), b.FORBID_CONTENTS && (ce === xe && (ce = bn(ce)), Ce(ce, b.FORBID_CONTENTS, Xe)), H && (ke["#text"] = !0), x && Ce(ke, ["html", "head", "body"]), ke.table && (Ce(ke, ["tbody"]), delete pt.tbody), b.TRUSTED_TYPES_POLICY) {
        if (typeof b.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw Us('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof b.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw Us('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        S = b.TRUSTED_TYPES_POLICY, R = S.createHTML("");
      } else
        S === void 0 && (S = gp(M, i)), S !== null && typeof R == "string" && (R = S.createHTML(""));
      Nt && Nt(b), Gt = b;
    }
  }, ns = Ce({}, [...Ur, ...zr, ...ip]), di = Ce({}, [...qr, ...rp]), ss = function(b) {
    let U = we(b);
    (!U || !U.tagName) && (U = {
      namespaceURI: T,
      tagName: "template"
    });
    const Q = Di(b.tagName), tt = Di(U.tagName);
    return Y[b.namespaceURI] ? b.namespaceURI === v ? U.namespaceURI === E ? Q === "svg" : U.namespaceURI === h ? Q === "svg" && (tt === "annotation-xml" || Te[tt]) : !!ns[Q] : b.namespaceURI === h ? U.namespaceURI === E ? Q === "math" : U.namespaceURI === v ? Q === "math" && Se[tt] : !!di[Q] : b.namespaceURI === E ? U.namespaceURI === v && !Se[tt] || U.namespaceURI === h && !Te[tt] ? !1 : !di[Q] && (De[Q] || !ns[Q]) : !!(ve === "application/xhtml+xml" && Y[b.namespaceURI]) : !1;
  }, Ft = function(b) {
    $s(t.removed, {
      element: b
    });
    try {
      we(b).removeChild(b);
    } catch {
      Me(b);
    }
  }, mn = function(b, U) {
    try {
      $s(t.removed, {
        attribute: U.getAttributeNode(b),
        from: U
      });
    } catch {
      $s(t.removed, {
        attribute: null,
        from: U
      });
    }
    if (U.removeAttribute(b), b === "is")
      if (O || q)
        try {
          Ft(U);
        } catch {
        }
      else
        try {
          U.setAttribute(b, "");
        } catch {
        }
  }, ks = function(b) {
    let U = null, Q = null;
    if (L)
      b = "<remove></remove>" + b;
    else {
      const ot = rl(b, /^[\r\n\t ]+/);
      Q = ot && ot[0];
    }
    ve === "application/xhtml+xml" && T === E && (b = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + b + "</body></html>");
    const tt = S ? S.createHTML(b) : b;
    if (T === E)
      try {
        U = new _().parseFromString(tt, ve);
      } catch {
      }
    if (!U || !U.documentElement) {
      U = W.createDocument(T, "template", null);
      try {
        U.documentElement.innerHTML = B ? R : tt;
      } catch {
      }
    }
    const yt = U.body || U.documentElement;
    return b && Q && yt.insertBefore(n.createTextNode(Q), yt.childNodes[0] || null), T === E ? Ue.call(U, x ? "html" : "body")[0] : x ? U.documentElement : yt;
  }, xs = function(b) {
    return K.call(
      b.ownerDocument || b,
      b,
      // eslint-disable-next-line no-bitwise
      d.SHOW_ELEMENT | d.SHOW_COMMENT | d.SHOW_TEXT | d.SHOW_PROCESSING_INSTRUCTION | d.SHOW_CDATA_SECTION,
      null
    );
  }, is = function(b) {
    return b instanceof w && (typeof b.nodeName != "string" || typeof b.textContent != "string" || typeof b.removeChild != "function" || !(b.attributes instanceof f) || typeof b.removeAttribute != "function" || typeof b.setAttribute != "function" || typeof b.namespaceURI != "string" || typeof b.insertBefore != "function" || typeof b.hasChildNodes != "function");
  }, As = function(b) {
    return typeof a == "function" && b instanceof a;
  };
  function Yt(ie, b, U) {
    Ti(ie, (Q) => {
      Q.call(t, b, U, Gt);
    });
  }
  const rs = function(b) {
    let U = null;
    if (Yt(Re.beforeSanitizeElements, b, null), is(b))
      return Ft(b), !0;
    const Q = Xe(b.nodeName);
    if (Yt(Re.uponSanitizeElement, b, {
      tagName: Q,
      allowedTags: ke
    }), g && b.hasChildNodes() && !As(b.firstElementChild) && Ct(/<[/\w!]/g, b.innerHTML) && Ct(/<[/\w!]/g, b.textContent) || b.nodeType === qs.progressingInstruction || g && b.nodeType === qs.comment && Ct(/<[/\w]/g, b.data))
      return Ft(b), !0;
    if (!ke[Q] || pt[Q]) {
      if (!pt[Q] && Ts(Q) && (Ie.tagNameCheck instanceof RegExp && Ct(Ie.tagNameCheck, Q) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(Q)))
        return !1;
      if (H && !ce[Q]) {
        const tt = we(b) || b.parentNode, yt = ge(b) || b.childNodes;
        if (yt && tt) {
          const ot = yt.length;
          for (let xt = ot - 1; xt >= 0; --xt) {
            const Zt = V(yt[xt], !0);
            Zt.__removalCount = (b.__removalCount || 0) + 1, tt.insertBefore(Zt, he(b));
          }
        }
      }
      return Ft(b), !0;
    }
    return b instanceof l && !ss(b) || (Q === "noscript" || Q === "noembed" || Q === "noframes") && Ct(/<\/no(script|embed|frames)/i, b.innerHTML) ? (Ft(b), !0) : (m && b.nodeType === qs.text && (U = b.textContent, Ti([_e, Ye, Qe], (tt) => {
      U = Bs(U, tt, " ");
    }), b.textContent !== U && ($s(t.removed, {
      element: b.cloneNode()
    }), b.textContent = U)), Yt(Re.afterSanitizeElements, b, null), !1);
  }, qn = function(b, U, Q) {
    if (F && (U === "id" || U === "name") && (Q in n || Q in zt))
      return !1;
    if (!(z && !ut[U] && Ct(lt, U))) {
      if (!(gt && Ct(fe, U))) {
        if (!ze[U] || ut[U]) {
          if (
            // First condition does a very basic check if a) it's basically a valid custom element tagname AND
            // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
            !(Ts(b) && (Ie.tagNameCheck instanceof RegExp && Ct(Ie.tagNameCheck, b) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(b)) && (Ie.attributeNameCheck instanceof RegExp && Ct(Ie.attributeNameCheck, U) || Ie.attributeNameCheck instanceof Function && Ie.attributeNameCheck(U)) || // Alternative, second condition checks if it's an `is`-attribute, AND
            // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            U === "is" && Ie.allowCustomizedBuiltInElements && (Ie.tagNameCheck instanceof RegExp && Ct(Ie.tagNameCheck, Q) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(Q)))
          ) return !1;
        } else if (!Ne[U]) {
          if (!Ct(st, Bs(Q, ae, ""))) {
            if (!((U === "src" || U === "xlink:href" || U === "href") && b !== "script" && ep(Q, "data:") === 0 && Z[b])) {
              if (!(Ee && !Ct(pe, Bs(Q, ae, "")))) {
                if (Q)
                  return !1;
              }
            }
          }
        }
      }
    }
    return !0;
  }, Ts = function(b) {
    return b !== "annotation-xml" && rl(b, ct);
  }, Ss = function(b) {
    Yt(Re.beforeSanitizeAttributes, b, null);
    const {
      attributes: U
    } = b;
    if (!U || is(b))
      return;
    const Q = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: ze,
      forceKeepAttr: void 0
    };
    let tt = U.length;
    for (; tt--; ) {
      const yt = U[tt], {
        name: ot,
        namespaceURI: xt,
        value: Zt
      } = yt, Jt = Xe(ot), os = Zt;
      let vt = ot === "value" ? os : tp(os);
      if (Q.attrName = Jt, Q.attrValue = vt, Q.keepAttr = !0, Q.forceKeepAttr = void 0, Yt(Re.uponSanitizeAttribute, b, Q), vt = Q.attrValue, P && (Jt === "id" || Jt === "name") && (mn(ot, b), vt = se + vt), g && Ct(/((--!?|])>)|<\/(style|title)/i, vt)) {
        mn(ot, b);
        continue;
      }
      if (Q.forceKeepAttr)
        continue;
      if (!Q.keepAttr) {
        mn(ot, b);
        continue;
      }
      if (!le && Ct(/\/>/i, vt)) {
        mn(ot, b);
        continue;
      }
      m && Ti([_e, Ye, Qe], (Rn) => {
        vt = Bs(vt, Rn, " ");
      });
      const Es = Xe(b.nodeName);
      if (!qn(Es, Jt, vt)) {
        mn(ot, b);
        continue;
      }
      if (S && typeof M == "object" && typeof M.getAttributeType == "function" && !xt)
        switch (M.getAttributeType(Es, Jt)) {
          case "TrustedHTML": {
            vt = S.createHTML(vt);
            break;
          }
          case "TrustedScriptURL": {
            vt = S.createScriptURL(vt);
            break;
          }
        }
      if (vt !== os)
        try {
          xt ? b.setAttributeNS(xt, ot, vt) : b.setAttribute(ot, vt), is(b) ? Ft(b) : il(t.removed);
        } catch {
          mn(ot, b);
        }
    }
    Yt(Re.afterSanitizeAttributes, b, null);
  }, Xt = function ie(b) {
    let U = null;
    const Q = xs(b);
    for (Yt(Re.beforeSanitizeShadowDOM, b, null); U = Q.nextNode(); )
      Yt(Re.uponSanitizeShadowNode, U, null), rs(U), Ss(U), U.content instanceof r && ie(U.content);
    Yt(Re.afterSanitizeShadowDOM, b, null);
  };
  return t.sanitize = function(ie) {
    let b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, U = null, Q = null, tt = null, yt = null;
    if (B = !ie, B && (ie = "<!-->"), typeof ie != "string" && !As(ie))
      if (typeof ie.toString == "function") {
        if (ie = ie.toString(), typeof ie != "string")
          throw Us("dirty is not a string, aborting");
      } else
        throw Us("toString is not a function");
    if (!t.isSupported)
      return ie;
    if (N || gn(b), t.removed = [], typeof ie == "string" && (G = !1), G) {
      if (ie.nodeName) {
        const Zt = Xe(ie.nodeName);
        if (!ke[Zt] || pt[Zt])
          throw Us("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (ie instanceof a)
      U = ks("<!---->"), Q = U.ownerDocument.importNode(ie, !0), Q.nodeType === qs.element && Q.nodeName === "BODY" || Q.nodeName === "HTML" ? U = Q : U.appendChild(Q);
    else {
      if (!O && !m && !x && // eslint-disable-next-line unicorn/prefer-includes
      ie.indexOf("<") === -1)
        return S && $ ? S.createHTML(ie) : ie;
      if (U = ks(ie), !U)
        return O ? null : $ ? R : "";
    }
    U && L && Ft(U.firstChild);
    const ot = xs(G ? ie : U);
    for (; tt = ot.nextNode(); )
      rs(tt), Ss(tt), tt.content instanceof r && Xt(tt.content);
    if (G)
      return ie;
    if (O) {
      if (q)
        for (yt = Ae.call(U.ownerDocument); U.firstChild; )
          yt.appendChild(U.firstChild);
      else
        yt = U;
      return (ze.shadowroot || ze.shadowrootmode) && (yt = Ge.call(s, yt, !0)), yt;
    }
    let xt = x ? U.outerHTML : U.innerHTML;
    return x && ke["!doctype"] && U.ownerDocument && U.ownerDocument.doctype && U.ownerDocument.doctype.name && Ct(Wc, U.ownerDocument.doctype.name) && (xt = "<!DOCTYPE " + U.ownerDocument.doctype.name + `>
` + xt), m && Ti([_e, Ye, Qe], (Zt) => {
      xt = Bs(xt, Zt, " ");
    }), S && $ ? S.createHTML(xt) : xt;
  }, t.setConfig = function() {
    let ie = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    gn(ie), N = !0;
  }, t.clearConfig = function() {
    Gt = null, N = !1;
  }, t.isValidAttribute = function(ie, b, U) {
    Gt || gn({});
    const Q = Xe(ie), tt = Xe(b);
    return qn(Q, tt, U);
  }, t.addHook = function(ie, b) {
    typeof b == "function" && $s(Re[ie], b);
  }, t.removeHook = function(ie, b) {
    if (b !== void 0) {
      const U = Jd(Re[ie], b);
      return U === -1 ? void 0 : Qd(Re[ie], U, 1)[0];
    }
    return il(Re[ie]);
  }, t.removeHooks = function(ie) {
    Re[ie] = [];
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
function mp(e) {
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
Be.setOptions({
  renderer: new Be.Renderer(),
  gfm: !0,
  breaks: !0
});
const Fi = (e) => mp(Be(e || "")), _p = { class: "askai" }, yp = { class: "askai__bar" }, vp = ["value", "placeholder", "disabled", "aria-label", "onKeydown"], bp = ["disabled", "title", "aria-label"], wp = {
  key: 0,
  class: "askai__new-hint"
}, kp = { class: "askai__intro" }, xp = { class: "askai__title" }, Ap = {
  key: 0,
  class: "askai__subtitle"
}, Tp = {
  key: 0,
  class: "askai__suggestions"
}, Sp = ["disabled", "onClick"], Ep = ["aria-live"], Cp = {
  key: 0,
  class: "askai__question"
}, Rp = {
  key: 1,
  class: "askai__system"
}, Ip = ["innerHTML"], Lp = {
  key: 0,
  class: "askai__sources"
}, Op = ["title"], Np = {
  key: 0,
  class: "askai__thinking",
  role: "status",
  "aria-live": "polite"
}, Pp = { class: "askai__thinking-text" }, Mp = { class: "askai__foot" }, Dp = { key: 0 }, Fp = /* @__PURE__ */ ec({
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
    const n = e, s = t, i = re(null), r = re(null), o = re(null), a = ["user", "bot", "agent", "system"], l = ue(
      () => n.messages.map((S, R) => ({ message: S, index: R })).filter(({ message: S }) => a.includes(S.message_type))
    ), d = ue(() => l.value.length > 0), f = (S) => {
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
    }, V = () => {
      _s(() => {
        var S;
        return (S = i.value) == null ? void 0 : S.focus();
      });
    };
    let Me = 0;
    const he = () => {
      if (!o.value) return;
      const S = o.value.closest(".askai"), R = r.value;
      if (!S || !R) return;
      const W = S.offsetHeight - R.offsetHeight, K = getComputedStyle(R), Ae = parseFloat(K.paddingTop) + parseFloat(K.paddingBottom), Ue = Math.ceil(W + Ae + o.value.getBoundingClientRect().height);
      Math.abs(Ue - Me) < 3 || (Me = Ue, window.parent.postMessage({ type: "WIDGET_RESIZE", height: Ue }, "*"));
    };
    let ge = null;
    const we = ue(
      () => l.value.reduce((S, { message: R, index: W }) => S + n.displayText(W, R.message || "").length, 0)
    );
    return Wt(
      () => [l.value.length, we.value, n.loading],
      () => _s(() => {
        r.value && (r.value.scrollTop = r.value.scrollHeight);
      })
    ), Wt(() => n.active, (S) => {
      S && V();
    }), lr(() => {
      n.active && V(), window.addEventListener("keydown", D), o.value && typeof ResizeObserver < "u" && (ge = new ResizeObserver(() => he()), ge.observe(o.value)), he();
    }), ic(() => {
      window.removeEventListener("keydown", D), ge == null || ge.disconnect(), ge = null;
    }), (S, R) => (k(), A("div", _p, [
      y("div", yp, [
        R[5] || (R[5] = y("svg", {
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
          y("path", { d: "M12 3l1.9 4.9L19 9.8l-4.9 1.9L12 17l-1.9-5.3L5 9.8l5.1-1.9L12 3z" })
        ], -1)),
        y("input", {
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
        }, null, 40, vp),
        S.canStartNewChat ? (k(), A("button", {
          key: 0,
          type: "button",
          class: Fe(["askai__new", { "askai__new--armed": S.newChatArmed }]),
          disabled: S.startingNewChat,
          title: S.newChatArmed ? "This ends the current chat — click again to confirm" : "Start a new chat",
          "aria-label": S.newChatArmed ? "Confirm starting a new chat" : "Start a new chat",
          onClick: R[0] || (R[0] = (W) => s("newChat")),
          onBlur: R[1] || (R[1] = (W) => s("cancelNewChat"))
        }, [
          R[3] || (R[3] = y("svg", {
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
            y("path", { d: "M12 20h9" }),
            y("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" })
          ], -1)),
          S.newChatArmed ? (k(), A("span", wp, "Click again to confirm")) : te("", !0)
        ], 42, bp)) : te("", !0),
        y("button", {
          type: "button",
          class: "askai__close",
          "aria-label": "Close",
          title: "Close (Esc)",
          onClick: R[2] || (R[2] = (W) => s("close"))
        }, R[4] || (R[4] = [
          y("span", { class: "askai__kbd" }, "Esc", -1)
        ]))
      ]),
      y("div", {
        ref_key: "bodyEl",
        ref: r,
        class: "askai__body"
      }, [
        y("div", {
          ref_key: "contentEl",
          ref: o,
          class: "askai__content"
        }, [
          d.value ? (k(), A($e, { key: 1 }, [
            (k(!0), A($e, null, wt(l.value, ({ message: W, index: K }) => (k(), A("div", {
              key: K,
              class: "askai__turn",
              "aria-live": S.isStreaming(K) ? "off" : "polite"
            }, [
              W.message_type === "user" ? (k(), A("p", Cp, ee(W.message), 1)) : W.message_type === "system" ? (k(), A("p", Rp, ee(W.message), 1)) : (k(), A($e, { key: 2 }, [
                y("div", {
                  class: Fe(["askai__answer", { "askai__answer--streaming": S.isStreaming(K) }]),
                  innerHTML: C(Fi)(S.isStreaming(K) ? S.displayText(K, W.message || "") : W.message || "")
                }, null, 10, Ip),
                S.showCitations && !S.isStreaming(K) && W.sources && W.sources.length ? (k(), A("div", Lp, [
                  R[8] || (R[8] = y("span", { class: "askai__label" }, "Sources", -1)),
                  (k(!0), A($e, null, wt(W.sources, (Ae, Ue) => (k(), A("span", {
                    key: Ue,
                    class: "askai__source",
                    title: S.citationTooltip(Ae)
                  }, ee(S.citationLabel(Ae)), 9, Op))), 128))
                ])) : te("", !0)
              ], 64))
            ], 8, Ep))), 128)),
            S.loading ? (k(), A("div", Np, [
              R[9] || (R[9] = y("span", { class: "askai__dot" }, null, -1)),
              R[10] || (R[10] = y("span", { class: "askai__dot" }, null, -1)),
              R[11] || (R[11] = y("span", { class: "askai__dot" }, null, -1)),
              y("span", Pp, ee(S.showCitations ? "Searching the knowledge base" : "Thinking"), 1)
            ])) : te("", !0)
          ], 64)) : (k(), A($e, { key: 0 }, [
            y("div", kp, [
              y("h2", xp, ee(S.welcomeTitle || `Ask ${S.agentName}`), 1),
              S.welcomeSubtitle ? (k(), A("p", Ap, ee(S.welcomeSubtitle), 1)) : te("", !0)
            ]),
            S.suggestions.length && !S.draft.trim() ? (k(), A("div", Tp, [
              R[7] || (R[7] = y("p", { class: "askai__label" }, "Suggested", -1)),
              (k(!0), A($e, null, wt(S.suggestions, (W) => (k(), A("button", {
                key: W,
                type: "button",
                class: "askai__suggestion",
                disabled: !S.inputEnabled,
                onClick: (K) => _(W)
              }, [
                y("span", null, ee(W), 1),
                R[6] || (R[6] = y("svg", {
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
                  y("path", { d: "M5 12h14M13 6l6 6-6 6" })
                ], -1))
              ], 8, Sp))), 128))
            ])) : te("", !0)
          ], 64))
        ], 512)
      ], 512),
      y("div", Mp, [
        S.disclaimer ? (k(), A("span", Dp, ee(S.disclaimer), 1)) : te("", !0),
        R[12] || (R[12] = y("a", {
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
}, $p = /* @__PURE__ */ Vc(Fp, [["__scopeId", "data-v-213b5b9d"]]), Vs = [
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
], Bp = (e) => (e || "").split("").reduce((t, n) => t + n.charCodeAt(0), 0) % Vs.length, Up = (e) => {
  const t = Vs[(e % Vs.length + Vs.length) % Vs.length];
  return {
    background: `
            radial-gradient(circle at 32% 28%, rgba(255,255,255,0.22) 0%, transparent 42%),
            radial-gradient(circle at 68% 72%, rgba(0,0,0,0.25) 0%, transparent 38%),
            radial-gradient(ellipse at 50% 50%, ${t.stops})
        `.trim(),
    boxShadow: `0 4px 28px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
    borderRadius: "50%"
  };
}, zp = (e, t) => {
  const n = typeof t == "number" && Number.isFinite(t) ? t : Bp(e);
  return Up(n);
}, hl = (e) => {
  var t;
  return !!((t = e == null ? void 0 : e.attributes) != null && t.end_chat);
}, dl = "AI can make mistakes. Check important info.";
function qp(e, t = !1) {
  return e !== !1 && !t;
}
const Kc = (e) => !!e && (/^https?:\/\//i.test(e) || e.startsWith("data:")), Hp = (e, t) => e ? Kc(e) || e.startsWith("blob:") ? e : `${t.replace(/\/api\/v1\/?$/, "")}${e.startsWith("/") ? "" : "/"}${e}` : "";
function pl() {
  return typeof window < "u" && window.APP_CONFIG ? window.APP_CONFIG : {};
}
const ai = {
  get API_URL() {
    return pl().API_URL || "http://localhost:8000/api/v1";
  },
  get WS_URL() {
    return pl().WS_URL || "ws://localhost:8000";
  }
};
function Qi(e) {
  return Hp(e, ai.API_URL);
}
function Wp(e) {
  const t = ue(() => ({
    backgroundColor: "var(--cm-card)",
    color: "var(--cm-text)"
  })), n = ue(() => ({
    backgroundColor: e.value.chat_bubble_color || "#C9F24E",
    color: vs(e.value.chat_bubble_color || "#C9F24E") ? "#FFFFFF" : "#000000"
  })), s = ue(() => ({
    backgroundColor: "var(--cm-agent-bg)",
    color: "var(--cm-text)"
  })), i = ue(() => ({
    backgroundColor: "var(--cm-accent)",
    color: "var(--cm-on-accent)"
  })), r = ue(() => ({
    color: "var(--cm-text)"
  })), o = ue(() => ({
    borderBottom: "1px solid var(--cm-hairline)"
  })), a = ue(() => Qi(e.value.photo_url)), l = ue(() => {
    const d = e.value.chat_background_color || "#ffffff";
    return {
      boxShadow: `0 8px 5px ${vs(d) ? "rgba(0, 0, 0, 0.24)" : "rgba(0, 0, 0, 0.12)"}`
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
const jp = /* @__PURE__ */ new Set(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]), Vp = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);
[...jp, ...Vp];
function Kp(e, t) {
  const n = re([]), s = re(!1), i = re(null), r = (R) => {
    if (R === 0) return "0 Bytes";
    const W = 1024, K = ["Bytes", "KB", "MB", "GB"], Ae = Math.floor(Math.log(R) / Math.log(W));
    return parseFloat((R / Math.pow(W, Ae)).toFixed(2)) + " " + K[Ae];
  }, o = (R) => R.startsWith("image/"), a = (R) => R ? Qi(R) : "", l = (R) => {
    const W = R.file_url || R.url;
    return W ? Qi(W) : "";
  }, d = async (R) => {
    const W = R.target;
    W.files && W.files.length > 0 && (await V(Array.from(W.files)), W.value = "");
  }, f = async (R) => {
    var K;
    R.preventDefault();
    const W = (K = R.dataTransfer) == null ? void 0 : K.files;
    W && W.length > 0 && await V(Array.from(W));
  }, w = (R) => {
    R.preventDefault();
  }, _ = (R) => {
    R.preventDefault();
  }, M = async (R) => {
    var Ae;
    const W = (Ae = R.clipboardData) == null ? void 0 : Ae.items;
    if (!W) return;
    const K = [];
    for (const Ue of Array.from(W))
      if (Ue.kind === "file") {
        const Ge = Ue.getAsFile();
        Ge && K.push(Ge);
      }
    K.length > 0 && await V(K);
  }, D = async (R, W = 500) => new Promise((K, Ae) => {
    const Ue = new FileReader();
    Ue.onload = (Ge) => {
      var _e;
      const Re = new Image();
      Re.onload = () => {
        const Ye = document.createElement("canvas");
        let Qe = Re.width, lt = Re.height;
        const fe = 1920;
        (Qe > fe || lt > fe) && (Qe > lt ? (lt = lt / Qe * fe, Qe = fe) : (Qe = Qe / lt * fe, lt = fe)), Ye.width = Qe, Ye.height = lt;
        const pe = Ye.getContext("2d");
        if (!pe) {
          Ae(new Error("Failed to get canvas context"));
          return;
        }
        pe.drawImage(Re, 0, 0, Qe, lt);
        let ae = 0.9;
        const ct = () => {
          Ye.toBlob((st) => {
            if (!st) {
              Ae(new Error("Failed to compress image"));
              return;
            }
            if (st.size / 1024 > W && ae > 0.3)
              ae -= 0.1, ct();
            else {
              const ye = new FileReader();
              ye.onload = () => {
                const ze = ye.result.split(",")[1];
                K({ blob: st, base64: ze });
              }, ye.readAsDataURL(st);
            }
          }, R.type === "image/png" ? "image/png" : "image/jpeg", ae);
        };
        ct();
      }, Re.onerror = () => Ae(new Error("Failed to load image")), Re.src = (_e = Ge.target) == null ? void 0 : _e.result;
    }, Ue.onerror = () => Ae(new Error("Failed to read file")), Ue.readAsDataURL(R);
  }), V = async (R) => {
    if (n.value.length >= 3) {
      alert("Maximum 3 files allowed per message");
      return;
    }
    const Ge = 3 - n.value.length, Re = R.slice(0, Ge);
    R.length > Ge && alert(`Only ${Ge} more file(s) can be uploaded. Maximum 3 files per message.`);
    for (const _e of Re)
      try {
        if (n.value.some((fe) => fe.filename === _e.name)) {
          console.warn(`File ${_e.name} is already selected`), alert(`File "${_e.name}" is already selected`);
          continue;
        }
        const Qe = _e.type.startsWith("image/"), lt = Qe ? 5242880 : 10485760;
        if (_e.size > lt) {
          const fe = lt / 1048576;
          console.error(`File ${_e.name} is too large. Maximum size is ${fe}MB`), alert(`File "${_e.name}" is too large. Maximum size for ${Qe ? "images" : "documents"} is ${fe}MB`);
          continue;
        }
        if (Qe)
          try {
            const { blob: fe, base64: pe } = await D(_e, 500), ae = fe.size;
            console.log(`Compressed ${_e.name}: ${(_e.size / 1024).toFixed(2)}KB → ${(ae / 1024).toFixed(2)}KB`), n.value.push({
              content: pe,
              filename: _e.name,
              type: _e.type,
              size: ae,
              url: URL.createObjectURL(fe),
              file_url: URL.createObjectURL(fe)
            });
          } catch (fe) {
            console.error("Image compression failed, uploading original:", fe);
            const pe = new FileReader();
            pe.onload = (ae) => {
              var ke;
              const st = ((ke = ae.target) == null ? void 0 : ke.result).split(",")[1];
              n.value.push({
                content: st,
                filename: _e.name,
                type: _e.type,
                size: _e.size,
                url: URL.createObjectURL(_e),
                file_url: URL.createObjectURL(_e)
              });
            }, pe.readAsDataURL(_e);
          }
        else {
          const fe = new FileReader();
          fe.onload = (pe) => {
            var st;
            const ct = ((st = pe.target) == null ? void 0 : st.result).split(",")[1];
            n.value.push({
              content: ct,
              filename: _e.name,
              type: _e.type || "application/octet-stream",
              size: _e.size,
              url: "",
              file_url: ""
            });
          }, fe.readAsDataURL(_e);
        }
      } catch (Ye) {
        console.error("File upload error:", Ye);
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
    uploadFiles: V,
    removeAttachment: async (R) => {
      const W = n.value[R];
      if (W) {
        try {
          let K = W.url;
          if (K.startsWith("/uploads/") ? K = K.substring(9) : K.startsWith("/") && (K = K.substring(1)), Kc(K))
            try {
              K = new URL(K).pathname.replace(/^\/+/, "");
            } catch {
            }
          const Ae = {};
          e.value && (Ae.Authorization = `Bearer ${e.value}`);
          const Ue = await fetch(`${ai.API_URL}/files/upload/${K}`, {
            method: "DELETE",
            headers: Ae
          });
          if (Ue.ok)
            console.log("File deleted successfully from backend.");
          else {
            const Ge = await Ue.json();
            console.error("Failed to delete file:", Ge.detail);
          }
        } catch (K) {
          console.error("Error calling delete API:", K);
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
const pn = /* @__PURE__ */ Object.create(null);
pn.open = "0";
pn.close = "1";
pn.ping = "2";
pn.pong = "3";
pn.message = "4";
pn.upgrade = "5";
pn.noop = "6";
const $i = /* @__PURE__ */ Object.create(null);
Object.keys(pn).forEach((e) => {
  $i[pn[e]] = e;
});
const ho = { type: "error", data: "parser error" }, Gc = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", Yc = typeof ArrayBuffer == "function", Xc = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer, jo = ({ type: e, data: t }, n, s) => Gc && t instanceof Blob ? n ? s(t) : gl(t, s) : Yc && (t instanceof ArrayBuffer || Xc(t)) ? n ? s(t) : gl(new Blob([t]), s) : s(pn[e] + (t || "")), gl = (e, t) => {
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
function Gp(e, t) {
  if (Gc && e.data instanceof Blob)
    return e.data.arrayBuffer().then(ml).then(t);
  if (Yc && (e.data instanceof ArrayBuffer || Xc(e.data)))
    return t(ml(e.data));
  jo(e, !1, (n) => {
    Wr || (Wr = new TextEncoder()), t(Wr.encode(n));
  });
}
const _l = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ks = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let e = 0; e < _l.length; e++)
  Ks[_l.charCodeAt(e)] = e;
const Yp = (e) => {
  let t = e.length * 0.75, n = e.length, s, i = 0, r, o, a, l;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  const d = new ArrayBuffer(t), f = new Uint8Array(d);
  for (s = 0; s < n; s += 4)
    r = Ks[e.charCodeAt(s)], o = Ks[e.charCodeAt(s + 1)], a = Ks[e.charCodeAt(s + 2)], l = Ks[e.charCodeAt(s + 3)], f[i++] = r << 2 | o >> 4, f[i++] = (o & 15) << 4 | a >> 2, f[i++] = (a & 3) << 6 | l & 63;
  return d;
}, Xp = typeof ArrayBuffer == "function", Vo = (e, t) => {
  if (typeof e != "string")
    return {
      type: "message",
      data: Zc(e, t)
    };
  const n = e.charAt(0);
  return n === "b" ? {
    type: "message",
    data: Zp(e.substring(1), t)
  } : $i[n] ? e.length > 1 ? {
    type: $i[n],
    data: e.substring(1)
  } : {
    type: $i[n]
  } : ho;
}, Zp = (e, t) => {
  if (Xp) {
    const n = Yp(e);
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
}, Jc = "", Jp = (e, t) => {
  const n = e.length, s = new Array(n);
  let i = 0;
  e.forEach((r, o) => {
    jo(r, !1, (a) => {
      s[o] = a, ++i === n && t(s.join(Jc));
    });
  });
}, Qp = (e, t) => {
  const n = e.split(Jc), s = [];
  for (let i = 0; i < n.length; i++) {
    const r = Vo(n[i], t);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function eg() {
  return new TransformStream({
    transform(e, t) {
      Gp(e, (n) => {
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
function tg(e, t) {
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
  if (e) return ng(e);
}
function ng(e) {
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
const pr = typeof Promise == "function" && typeof Promise.resolve == "function" ? (t) => Promise.resolve().then(t) : (t, n) => n(t, 0), qt = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), sg = "arraybuffer";
function eu(e, ...t) {
  return t.reduce((n, s) => (e.hasOwnProperty(s) && (n[s] = e[s]), n), {});
}
const ig = qt.setTimeout, rg = qt.clearTimeout;
function gr(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = ig.bind(qt), e.clearTimeoutFn = rg.bind(qt)) : (e.setTimeoutFn = qt.setTimeout.bind(qt), e.clearTimeoutFn = qt.clearTimeout.bind(qt));
}
const og = 1.33;
function ag(e) {
  return typeof e == "string" ? lg(e) : Math.ceil((e.byteLength || e.size) * og);
}
function lg(e) {
  let t = 0, n = 0;
  for (let s = 0, i = e.length; s < i; s++)
    t = e.charCodeAt(s), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (s++, n += 4);
  return n;
}
function tu() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function cg(e) {
  let t = "";
  for (let n in e)
    e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t;
}
function ug(e) {
  let t = {}, n = e.split("&");
  for (let s = 0, i = n.length; s < i; s++) {
    let r = n[s].split("=");
    t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
  }
  return t;
}
class fg extends Error {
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
    return super.emitReserved("error", new fg(t, n, s)), this;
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
    const n = cg(t);
    return n.length ? "?" + n : "";
  }
}
class hg extends Ko {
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
    Qp(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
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
    this.writable = !1, Jp(t, (n) => {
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
const dg = nu;
function pg() {
}
class gg extends hg {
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
class hn extends ht {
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
    typeof document < "u" && (this._index = hn.requestsCount++, hn.requests[this._index] = this);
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
      if (this._xhr.onreadystatechange = pg, t)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete hn.requests[this._index], this._xhr = null;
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
hn.requestsCount = 0;
hn.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", yl);
  else if (typeof addEventListener == "function") {
    const e = "onpagehide" in qt ? "pagehide" : "unload";
    addEventListener(e, yl, !1);
  }
}
function yl() {
  for (let e in hn.requests)
    hn.requests.hasOwnProperty(e) && hn.requests[e].abort();
}
const mg = function() {
  const e = su({
    xdomain: !1
  });
  return e && e.responseType !== null;
}();
class _g extends gg {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = mg && !n;
  }
  request(t = {}) {
    return Object.assign(t, { xd: this.xd }, this.opts), new hn(su, this.uri(), t);
  }
}
function su(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || dg))
      return new XMLHttpRequest();
  } catch {
  }
  if (!t)
    try {
      return new qt[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const iu = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class yg extends Ko {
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
const Vr = qt.WebSocket || qt.MozWebSocket;
class vg extends yg {
  createSocket(t, n, s) {
    return iu ? new Vr(t, n, s) : n ? new Vr(t, n) : new Vr(t);
  }
  doWrite(t, n) {
    this.ws.send(n);
  }
}
class bg extends Ko {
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
        const n = tg(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = t.readable.pipeThrough(n).getReader(), i = eg();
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
const wg = {
  websocket: vg,
  webtransport: bg,
  polling: _g
}, kg = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, xg = [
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
  let i = kg.exec(e || ""), r = {}, o = 14;
  for (; o--; )
    r[xg[o]] = i[o] || "";
  return n != -1 && s != -1 && (r.source = t, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = Ag(r, r.path), r.queryKey = Tg(r, r.query), r;
}
function Ag(e, t) {
  const n = /\/{2,9}/g, s = t.replace(n, "/").split("/");
  return (t.slice(0, 1) == "/" || t.length === 0) && s.splice(0, 1), t.slice(-1) == "/" && s.splice(s.length - 1, 1), s;
}
function Tg(e, t) {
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
    if (super(), this.binaryType = sg, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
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
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = ug(this.opts.query)), go && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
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
      if (i && (n += ag(i)), s > 0 && n > this._maxPayload)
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
class Sg extends Dn {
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
let Eg = class extends Sg {
  constructor(t, n = {}) {
    const s = typeof t == "object" ? t : n;
    (!s.transports || s.transports && typeof s.transports[0] == "string") && (s.transports = (s.transports || ["polling", "websocket", "webtransport"]).map((i) => wg[i]).filter((i) => !!i)), super(t, s);
  }
};
function Cg(e, t = "", n) {
  let s = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), s = po(e)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + t, s.href = s.protocol + "://" + r + (n && n.port === s.port ? "" : ":" + s.port), s;
}
const Rg = typeof ArrayBuffer == "function", Ig = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer, ru = Object.prototype.toString, Lg = typeof Blob == "function" || typeof Blob < "u" && ru.call(Blob) === "[object BlobConstructor]", Og = typeof File == "function" || typeof File < "u" && ru.call(File) === "[object FileConstructor]";
function Go(e) {
  return Rg && (e instanceof ArrayBuffer || Ig(e)) || Lg && e instanceof Blob || Og && e instanceof File;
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
function Ng(e) {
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
function Pg(e, t) {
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
const Mg = [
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
class Dg {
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
    const n = Ng(t), s = this.encodeAsString(n.packet), i = n.buffers;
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
      s || n.type === Oe.BINARY_ACK ? (n.type = s ? Oe.EVENT : Oe.ACK, this.reconstructor = new Fg(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n);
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
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && Mg.indexOf(n[0]) === -1);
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
class Fg {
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
      const n = Pg(this.reconPack, this.buffers);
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
const $g = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Yo,
  Encoder: Dg,
  get PacketType() {
    return Oe;
  }
}, Symbol.toStringTag, { value: "Module" }));
function tn(e, t, n) {
  return e.on(t, n), function() {
    e.off(t, n);
  };
}
const Bg = Object.freeze({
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
      tn(t, "open", this.onopen.bind(this)),
      tn(t, "packet", this.onpacket.bind(this)),
      tn(t, "error", this.onerror.bind(this)),
      tn(t, "close", this.onclose.bind(this))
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
    if (Bg.hasOwnProperty(t))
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
function ws(e) {
  e = e || {}, this.ms = e.min || 100, this.max = e.max || 1e4, this.factor = e.factor || 2, this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0, this.attempts = 0;
}
ws.prototype.duration = function() {
  var e = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var t = Math.random(), n = Math.floor(t * this.jitter * e);
    e = (Math.floor(t * 10) & 1) == 0 ? e - n : e + n;
  }
  return Math.min(e, this.max) | 0;
};
ws.prototype.reset = function() {
  this.attempts = 0;
};
ws.prototype.setMin = function(e) {
  this.ms = e;
};
ws.prototype.setMax = function(e) {
  this.max = e;
};
ws.prototype.setJitter = function(e) {
  this.jitter = e;
};
class yo extends ht {
  constructor(t, n) {
    var s;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, gr(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((s = n.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new ws({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || $g;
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
    this.engine = new Eg(this.uri, this.opts);
    const n = this.engine, s = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const i = tn(n, "open", function() {
      s.onopen(), t && t();
    }), r = (a) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", a), t ? t(a) : this.maybeReconnectOnOpen();
    }, o = tn(n, "error", r);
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
      tn(t, "ping", this.onping.bind(this)),
      tn(t, "data", this.ondata.bind(this)),
      tn(t, "error", this.onerror.bind(this)),
      tn(t, "close", this.onclose.bind(this)),
      // @ts-ignore
      tn(this.decoder, "decoded", this.ondecoded.bind(this))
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
const Hs = {};
function zi(e, t) {
  typeof e == "object" && (t = e, e = void 0), t = t || {};
  const n = Cg(e, t.path || "/socket.io"), s = n.source, i = n.id, r = n.path, o = Hs[i] && r in Hs[i].nsps, a = t.forceNew || t["force new connection"] || t.multiplex === !1 || o;
  let l;
  return a ? l = new yo(s, t) : (Hs[i] || (Hs[i] = new yo(s, t)), l = Hs[i]), n.query && !t.query && (t.query = n.queryKey), l.socket(n.path, t);
}
Object.assign(zi, {
  Manager: yo,
  Socket: ou,
  io: zi,
  connect: zi
});
function Ug() {
  const e = re([]), t = re(!1), n = re(""), s = re(!1), i = re(!1), r = re(!1), o = re("connecting"), a = re(0), l = 5, d = re({}), f = re(null), w = re("");
  let _ = null, M = null, D = null, V = null, Me, he;
  const ge = (z) => {
    Me = z, z && localStorage.setItem("ctid", z);
  }, we = (z) => {
    he = z;
  }, S = (z) => {
    var m;
    const Ee = Me || localStorage.getItem("ctid"), le = {};
    Ee && (le.conversation_token = Ee), he && (le.widget_id = he);
    try {
      le.page_url = window.parent !== window && ((m = window.parent.location) != null && m.href) ? window.parent.location.href : document.referrer || window.location.href;
    } catch {
      le.page_url = document.referrer || "";
    }
    return _ = zi(`${ai.WS_URL}/widget`, {
      transports: ["websocket"],
      reconnection: !0,
      reconnectionAttempts: l,
      reconnectionDelay: 1e3,
      auth: Object.keys(le).length > 0 ? le : void 0
    }), _.on("connect", () => {
      o.value = "connected", a.value = 0;
    }), _.on("disconnect", () => {
      o.value === "connected" && (console.log("Socket disconnected, setting connection status to connecting"), o.value = "connecting");
    }), _.on("connect_error", () => {
      a.value++, console.error("Socket connection failed, attempt:", a.value, "connection status:", o.value), a.value >= l && (o.value = "failed");
    }), _.on("chat_response", (g) => {
      if (t.value = !1, g.session_id ? (console.log("Captured session_id from chat_response:", g.session_id), w.value = g.session_id) : console.warn("No session_id in chat_response data:", g), g.type === "agent_message") {
        const x = {
          message: g.message,
          message_type: "agent",
          created_at: (/* @__PURE__ */ new Date()).toISOString(),
          session_id: "",
          agent_name: g.agent_name,
          stream: !0,
          // live reply → client-side typewriter reveal
          attributes: {
            end_chat: g.end_chat,
            end_chat_reason: g.end_chat_reason,
            end_chat_description: g.end_chat_description,
            request_rating: g.request_rating
          }
        };
        g.attachments && Array.isArray(g.attachments) && (x.id = g.message_id, x.attachments = g.attachments.map((N, L) => ({
          id: g.message_id * 1e3 + L,
          filename: N.filename,
          file_url: N.file_url,
          content_type: N.content_type,
          file_size: N.file_size
        }))), e.value.push(x);
      } else g.shopify_output && typeof g.shopify_output == "object" && g.shopify_output.products ? e.value.push({
        message: g.message,
        // Keep the accompanying text message
        message_type: "product",
        // Use 'product' type for rendering
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        session_id: "",
        agent_name: g.agent_name,
        // Assign the whole structured object
        shopify_output: g.shopify_output,
        // Remove the old flattened fields (product_id, product_title, etc.)
        attributes: {
          // Keep other attributes if needed
          end_chat: g.end_chat,
          request_rating: g.request_rating
        }
      }) : e.value.push({
        message: g.message,
        message_type: "bot",
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        session_id: "",
        agent_name: g.agent_name,
        stream: !0,
        // live reply → client-side typewriter reveal
        // Knowledge-base citations (display gated by show_citations in the widget)
        sources: Array.isArray(g.sources) && g.sources.length ? g.sources : void 0,
        attributes: {
          end_chat: g.end_chat,
          end_chat_reason: g.end_chat_reason,
          end_chat_description: g.end_chat_description,
          request_rating: g.request_rating
        }
      });
    }), _.on("handle_taken_over", (g) => {
      e.value.push({
        message: `${g.user_name} joined the conversation`,
        message_type: "system",
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        session_id: g.session_id
      }), d.value = {
        ...d.value,
        human_agent_name: g.user_name,
        human_agent_profile_pic: g.profile_picture
      }, M && M(g);
    }), _.on("session_initialized", (g) => {
      g.session_id && (console.log("Initialized session_id from session_initialized:", g.session_id), w.value = g.session_id);
    }), _.on("error", Ge), _.on("chat_history", Re), _.on("rating_submitted", _e), _.on("display_form", Ye), _.on("form_submitted", Qe), _.on("workflow_state", lt), _.on("workflow_proceeded", fe), _;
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
  }, W = () => (_ && _.disconnect(), R()), K = (z) => {
    M = z;
  }, Ae = (z) => {
    D = z;
  }, Ue = (z) => {
    V = z;
  }, Ge = (z) => {
    t.value = !1, n.value = hd(z), s.value = !0, setTimeout(() => {
      s.value = !1, n.value = "";
    }, 5e3);
  }, Re = (z) => {
    if (z.type === "chat_history" && Array.isArray(z.messages)) {
      const Ee = z.messages.map((le) => {
        var g, x;
        const m = {
          message: le.message,
          message_type: le.message_type,
          created_at: le.created_at,
          session_id: "",
          agent_name: le.agent_name || "",
          user_name: le.user_name || "",
          attributes: le.attributes || {},
          attachments: le.attachments || []
          // Include attachments
        };
        return Array.isArray((g = le.attributes) == null ? void 0 : g.sources) && le.attributes.sources.length && (m.sources = le.attributes.sources), (x = le.attributes) != null && x.shopify_output && typeof le.attributes.shopify_output == "object" ? {
          ...m,
          message_type: "product",
          shopify_output: le.attributes.shopify_output
        } : m;
      });
      e.value = [
        ...Ee.filter(
          (le) => !e.value.some(
            (m) => m.message === le.message && m.created_at === le.created_at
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
  }, Ye = (z) => {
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
  }, Qe = (z) => {
    console.log("Form submitted confirmation received, clearing currentForm"), f.value = null, z.success && console.log("Form submitted successfully");
  }, lt = (z) => {
    console.log("Workflow state received in composable:", z), (z.type === "form" || z.type === "display_form") && (console.log("Setting currentForm from workflow state:", z.form_data), f.value = z.form_data), D && D(z);
  }, fe = (z) => {
    console.log("Workflow proceeded in composable:", z), V && V(z);
  }, pe = async (z, Ee) => {
    !_ || !z || _.emit("submit_rating", {
      rating: z,
      feedback: Ee
    });
  }, ae = async (z) => {
    var m;
    if (console.log("Submitting form in socket:", z), console.log("Current form in socket:", f.value), console.log("Socket in socket:", _), !_) {
      console.error("No socket available for form submission");
      return;
    }
    if (!z || Object.keys(z).length === 0) {
      console.error("No form data to submit");
      return;
    }
    const le = ((m = f.value) == null ? void 0 : m.form_type) === "contact" ? "submit_contact_info" : "submit_form";
    console.log(`Emitting ${le} event with data:`, z), _.emit(le, {
      form_data: z
    }), f.value = null;
  }, ct = async () => {
    _ && (console.log("Getting workflow state 12"), _.emit("get_workflow_state"));
  }, st = async () => {
    _ && _.emit("proceed_workflow", {});
  }, ke = async (z, Ee, le = []) => {
    if (!_ || !z.trim() && le.length === 0) return;
    d.value.human_agent_name || (t.value = !0);
    const m = {
      message: z,
      message_type: "user",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    };
    le.length > 0 && (m.attachments = le.map((g, x) => {
      let N = "";
      if (g.content_type.startsWith("image/")) {
        const L = atob(g.content), O = new Array(L.length);
        for (let F = 0; F < L.length; F++)
          O[F] = L.charCodeAt(F);
        const q = new Uint8Array(O), $ = new Blob([q], { type: g.content_type });
        N = URL.createObjectURL($);
      }
      return {
        id: Date.now() * 1e3 + x,
        // Temporary ID
        filename: g.filename,
        file_url: N,
        // Temporary blob URL, will be replaced
        content_type: g.content_type,
        file_size: g.size,
        _isTemporary: !0
        // Flag to identify temporary attachments
      };
    })), e.value.push(m), _.emit("chat", {
      message: z,
      email: Ee,
      files: le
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
      let le = !1;
      const m = () => {
        le || (le = !0, clearTimeout(g), _ == null || _.off("chat_ended", m), ye(), Ee());
      }, g = setTimeout(m, 3e3);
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
      _ && (_.removeAllListeners(), _.disconnect(), _ = null), M = null, D = null, V = null;
    },
    humanAgent: d,
    onTakeover: K,
    submitRating: pe,
    currentForm: f,
    submitForm: ae,
    getWorkflowState: ct,
    proceedWorkflow: st,
    onWorkflowState: Ae,
    onWorkflowProceeded: Ue,
    currentSessionId: w,
    setToken: ge,
    setWidgetId: we,
    startVoice: (z) => {
      if (!(_ != null && _.connected)) throw new Error("Chat connection is not ready");
      Object.entries(z).forEach(([Ee, le]) => _ == null ? void 0 : _.on(Ee, le)), _.emit("voice_start");
    },
    sendVoiceAudio: (z) => {
      _ != null && _.connected && _.emit("voice_audio", z);
    },
    stopVoice: (z) => {
      _ != null && _.connected && _.emit("voice_end"), z && Object.entries(z).forEach(([Ee, le]) => _ == null ? void 0 : _.off(Ee, le));
    }
  };
}
function zg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Kr = { exports: {} }, bl;
function qg() {
  return bl || (bl = 1, function(e) {
    (function() {
      function t(h, v, E) {
        return h.call.apply(h.bind, arguments);
      }
      function n(h, v, E) {
        if (!h) throw Error();
        if (2 < arguments.length) {
          var T = Array.prototype.slice.call(arguments, 2);
          return function() {
            var B = Array.prototype.slice.call(arguments);
            return Array.prototype.unshift.apply(B, T), h.apply(v, B);
          };
        }
        return function() {
          return h.apply(v, arguments);
        };
      }
      function s(h, v, E) {
        return s = Function.prototype.bind && Function.prototype.bind.toString().indexOf("native code") != -1 ? t : n, s.apply(null, arguments);
      }
      var i = Date.now || function() {
        return +/* @__PURE__ */ new Date();
      };
      function r(h, v) {
        this.a = h, this.o = v || h, this.c = this.o.document;
      }
      var o = !!window.FontFace;
      function a(h, v, E, T) {
        if (v = h.c.createElement(v), E) for (var B in E) E.hasOwnProperty(B) && (B == "style" ? v.style.cssText = E[B] : v.setAttribute(B, E[B]));
        return T && v.appendChild(h.c.createTextNode(T)), v;
      }
      function l(h, v, E) {
        h = h.c.getElementsByTagName(v)[0], h || (h = document.documentElement), h.insertBefore(E, h.lastChild);
      }
      function d(h) {
        h.parentNode && h.parentNode.removeChild(h);
      }
      function f(h, v, E) {
        v = v || [], E = E || [];
        for (var T = h.className.split(/\s+/), B = 0; B < v.length; B += 1) {
          for (var Y = !1, ne = 0; ne < T.length; ne += 1) if (v[B] === T[ne]) {
            Y = !0;
            break;
          }
          Y || T.push(v[B]);
        }
        for (v = [], B = 0; B < T.length; B += 1) {
          for (Y = !1, ne = 0; ne < E.length; ne += 1) if (T[B] === E[ne]) {
            Y = !0;
            break;
          }
          Y || v.push(T[B]);
        }
        h.className = v.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
      }
      function w(h, v) {
        for (var E = h.className.split(/\s+/), T = 0, B = E.length; T < B; T++) if (E[T] == v) return !0;
        return !1;
      }
      function _(h) {
        return h.o.location.hostname || h.a.location.hostname;
      }
      function M(h, v, E) {
        function T() {
          Te && B && Y && (Te(ne), Te = null);
        }
        v = a(h, "link", { rel: "stylesheet", href: v, media: "all" });
        var B = !1, Y = !0, ne = null, Te = E || null;
        o ? (v.onload = function() {
          B = !0, T();
        }, v.onerror = function() {
          B = !0, ne = Error("Stylesheet failed to load"), T();
        }) : setTimeout(function() {
          B = !0, T();
        }, 0), l(h, "head", v);
      }
      function D(h, v, E, T) {
        var B = h.c.getElementsByTagName("head")[0];
        if (B) {
          var Y = a(h, "script", { src: v }), ne = !1;
          return Y.onload = Y.onreadystatechange = function() {
            ne || this.readyState && this.readyState != "loaded" && this.readyState != "complete" || (ne = !0, E && E(null), Y.onload = Y.onreadystatechange = null, Y.parentNode.tagName == "HEAD" && B.removeChild(Y));
          }, B.appendChild(Y), setTimeout(function() {
            ne || (ne = !0, E && E(Error("Script load timeout")));
          }, T || 5e3), Y;
        }
        return null;
      }
      function V() {
        this.a = 0, this.c = null;
      }
      function Me(h) {
        return h.a++, function() {
          h.a--, ge(h);
        };
      }
      function he(h, v) {
        h.c = v, ge(h);
      }
      function ge(h) {
        h.a == 0 && h.c && (h.c(), h.c = null);
      }
      function we(h) {
        this.a = h || "-";
      }
      we.prototype.c = function(h) {
        for (var v = [], E = 0; E < arguments.length; E++) v.push(arguments[E].replace(/[\W_]+/g, "").toLowerCase());
        return v.join(this.a);
      };
      function S(h, v) {
        this.c = h, this.f = 4, this.a = "n";
        var E = (v || "n4").match(/^([nio])([1-9])$/i);
        E && (this.a = E[1], this.f = parseInt(E[2], 10));
      }
      function R(h) {
        return Ae(h) + " " + (h.f + "00") + " 300px " + W(h.c);
      }
      function W(h) {
        var v = [];
        h = h.split(/,\s*/);
        for (var E = 0; E < h.length; E++) {
          var T = h[E].replace(/['"]/g, "");
          T.indexOf(" ") != -1 || /^\d/.test(T) ? v.push("'" + T + "'") : v.push(T);
        }
        return v.join(",");
      }
      function K(h) {
        return h.a + h.f;
      }
      function Ae(h) {
        var v = "normal";
        return h.a === "o" ? v = "oblique" : h.a === "i" && (v = "italic"), v;
      }
      function Ue(h) {
        var v = 4, E = "n", T = null;
        return h && ((T = h.match(/(normal|oblique|italic)/i)) && T[1] && (E = T[1].substr(0, 1).toLowerCase()), (T = h.match(/([1-9]00|normal|bold)/i)) && T[1] && (/bold/i.test(T[1]) ? v = 7 : /[1-9]00/.test(T[1]) && (v = parseInt(T[1].substr(0, 1), 10)))), E + v;
      }
      function Ge(h, v) {
        this.c = h, this.f = h.o.document.documentElement, this.h = v, this.a = new we("-"), this.j = v.events !== !1, this.g = v.classes !== !1;
      }
      function Re(h) {
        h.g && f(h.f, [h.a.c("wf", "loading")]), Ye(h, "loading");
      }
      function _e(h) {
        if (h.g) {
          var v = w(h.f, h.a.c("wf", "active")), E = [], T = [h.a.c("wf", "loading")];
          v || E.push(h.a.c("wf", "inactive")), f(h.f, E, T);
        }
        Ye(h, "inactive");
      }
      function Ye(h, v, E) {
        h.j && h.h[v] && (E ? h.h[v](E.c, K(E)) : h.h[v]());
      }
      function Qe() {
        this.c = {};
      }
      function lt(h, v, E) {
        var T = [], B;
        for (B in v) if (v.hasOwnProperty(B)) {
          var Y = h.c[B];
          Y && T.push(Y(v[B], E));
        }
        return T;
      }
      function fe(h, v) {
        this.c = h, this.f = v, this.a = a(this.c, "span", { "aria-hidden": "true" }, this.f);
      }
      function pe(h) {
        l(h.c, "body", h.a);
      }
      function ae(h) {
        return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + W(h.c) + ";" + ("font-style:" + Ae(h) + ";font-weight:" + (h.f + "00") + ";");
      }
      function ct(h, v, E, T, B, Y) {
        this.g = h, this.j = v, this.a = T, this.c = E, this.f = B || 3e3, this.h = Y || void 0;
      }
      ct.prototype.start = function() {
        var h = this.c.o.document, v = this, E = i(), T = new Promise(function(ne, Te) {
          function Se() {
            i() - E >= v.f ? Te() : h.fonts.load(R(v.a), v.h).then(function(De) {
              1 <= De.length ? ne() : setTimeout(Se, 25);
            }, function() {
              Te();
            });
          }
          Se();
        }), B = null, Y = new Promise(function(ne, Te) {
          B = setTimeout(Te, v.f);
        });
        Promise.race([Y, T]).then(function() {
          B && (clearTimeout(B), B = null), v.g(v.a);
        }, function() {
          v.j(v.a);
        });
      };
      function st(h, v, E, T, B, Y, ne) {
        this.v = h, this.B = v, this.c = E, this.a = T, this.s = ne || "BESbswy", this.f = {}, this.w = B || 3e3, this.u = Y || null, this.m = this.j = this.h = this.g = null, this.g = new fe(this.c, this.s), this.h = new fe(this.c, this.s), this.j = new fe(this.c, this.s), this.m = new fe(this.c, this.s), h = new S(this.a.c + ",serif", K(this.a)), h = ae(h), this.g.a.style.cssText = h, h = new S(this.a.c + ",sans-serif", K(this.a)), h = ae(h), this.h.a.style.cssText = h, h = new S("serif", K(this.a)), h = ae(h), this.j.a.style.cssText = h, h = new S("sans-serif", K(this.a)), h = ae(h), this.m.a.style.cssText = h, pe(this.g), pe(this.h), pe(this.j), pe(this.m);
      }
      var ke = { D: "serif", C: "sans-serif" }, ye = null;
      function ze() {
        if (ye === null) {
          var h = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
          ye = !!h && (536 > parseInt(h[1], 10) || parseInt(h[1], 10) === 536 && 11 >= parseInt(h[2], 10));
        }
        return ye;
      }
      st.prototype.start = function() {
        this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, this.A = i(), Ie(this);
      };
      function rt(h, v, E) {
        for (var T in ke) if (ke.hasOwnProperty(T) && v === h.f[ke[T]] && E === h.f[ke[T]]) return !0;
        return !1;
      }
      function Ie(h) {
        var v = h.g.a.offsetWidth, E = h.h.a.offsetWidth, T;
        (T = v === h.f.serif && E === h.f["sans-serif"]) || (T = ze() && rt(h, v, E)), T ? i() - h.A >= h.w ? ze() && rt(h, v, E) && (h.u === null || h.u.hasOwnProperty(h.a.c)) ? ut(h, h.v) : ut(h, h.B) : pt(h) : ut(h, h.v);
      }
      function pt(h) {
        setTimeout(s(function() {
          Ie(this);
        }, h), 50);
      }
      function ut(h, v) {
        setTimeout(s(function() {
          d(this.g.a), d(this.h.a), d(this.j.a), d(this.m.a), v(this.a);
        }, h), 0);
      }
      function gt(h, v, E) {
        this.c = h, this.a = v, this.f = 0, this.m = this.j = !1, this.s = E;
      }
      var z = null;
      gt.prototype.g = function(h) {
        var v = this.a;
        v.g && f(v.f, [v.a.c("wf", h.c, K(h).toString(), "active")], [v.a.c("wf", h.c, K(h).toString(), "loading"), v.a.c("wf", h.c, K(h).toString(), "inactive")]), Ye(v, "fontactive", h), this.m = !0, Ee(this);
      }, gt.prototype.h = function(h) {
        var v = this.a;
        if (v.g) {
          var E = w(v.f, v.a.c("wf", h.c, K(h).toString(), "active")), T = [], B = [v.a.c("wf", h.c, K(h).toString(), "loading")];
          E || T.push(v.a.c("wf", h.c, K(h).toString(), "inactive")), f(v.f, T, B);
        }
        Ye(v, "fontinactive", h), Ee(this);
      };
      function Ee(h) {
        --h.f == 0 && h.j && (h.m ? (h = h.a, h.g && f(h.f, [h.a.c("wf", "active")], [h.a.c("wf", "loading"), h.a.c("wf", "inactive")]), Ye(h, "active")) : _e(h.a));
      }
      function le(h) {
        this.j = h, this.a = new Qe(), this.h = 0, this.f = this.g = !0;
      }
      le.prototype.load = function(h) {
        this.c = new r(this.j, h.context || this.j), this.g = h.events !== !1, this.f = h.classes !== !1, g(this, new Ge(this.c, h), h);
      };
      function m(h, v, E, T, B) {
        var Y = --h.h == 0;
        (h.f || h.g) && setTimeout(function() {
          var ne = B || null, Te = T || null || {};
          if (E.length === 0 && Y) _e(v.a);
          else {
            v.f += E.length, Y && (v.j = Y);
            var Se, De = [];
            for (Se = 0; Se < E.length; Se++) {
              var ve = E[Se], ft = Te[ve.c], it = v.a, Xe = ve;
              if (it.g && f(it.f, [it.a.c("wf", Xe.c, K(Xe).toString(), "loading")]), Ye(it, "fontloading", Xe), it = null, z === null) if (window.FontFace) {
                var Xe = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), Gt = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                z = Xe ? 42 < parseInt(Xe[1], 10) : !Gt;
              } else z = !1;
              z ? it = new ct(s(v.g, v), s(v.h, v), v.c, ve, v.s, ft) : it = new st(s(v.g, v), s(v.h, v), v.c, ve, v.s, ne, ft), De.push(it);
            }
            for (Se = 0; Se < De.length; Se++) De[Se].start();
          }
        }, 0);
      }
      function g(h, v, E) {
        var B = [], T = E.timeout;
        Re(v);
        var B = lt(h.a, E, h.c), Y = new gt(h.c, v, T);
        for (h.h = B.length, v = 0, E = B.length; v < E; v++) B[v].load(function(ne, Te, Se) {
          m(h, Y, ne, Te, Se);
        });
      }
      function x(h, v) {
        this.c = h, this.a = v;
      }
      x.prototype.load = function(h) {
        function v() {
          if (Y["__mti_fntLst" + T]) {
            var ne = Y["__mti_fntLst" + T](), Te = [], Se;
            if (ne) for (var De = 0; De < ne.length; De++) {
              var ve = ne[De].fontfamily;
              ne[De].fontStyle != null && ne[De].fontWeight != null ? (Se = ne[De].fontStyle + ne[De].fontWeight, Te.push(new S(ve, Se))) : Te.push(new S(ve));
            }
            h(Te);
          } else setTimeout(function() {
            v();
          }, 50);
        }
        var E = this, T = E.a.projectId, B = E.a.version;
        if (T) {
          var Y = E.c.o;
          D(this.c, (E.a.api || "https://fast.fonts.net/jsapi") + "/" + T + ".js" + (B ? "?v=" + B : ""), function(ne) {
            ne ? h([]) : (Y["__MonotypeConfiguration__" + T] = function() {
              return E.a;
            }, v());
          }).id = "__MonotypeAPIScript__" + T;
        } else h([]);
      };
      function N(h, v) {
        this.c = h, this.a = v;
      }
      N.prototype.load = function(h) {
        var v, E, T = this.a.urls || [], B = this.a.families || [], Y = this.a.testStrings || {}, ne = new V();
        for (v = 0, E = T.length; v < E; v++) M(this.c, T[v], Me(ne));
        var Te = [];
        for (v = 0, E = B.length; v < E; v++) if (T = B[v].split(":"), T[1]) for (var Se = T[1].split(","), De = 0; De < Se.length; De += 1) Te.push(new S(T[0], Se[De]));
        else Te.push(new S(T[0]));
        he(ne, function() {
          h(Te, Y);
        });
      };
      function L(h, v) {
        h ? this.c = h : this.c = O, this.a = [], this.f = [], this.g = v || "";
      }
      var O = "https://fonts.googleapis.com/css";
      function q(h, v) {
        for (var E = v.length, T = 0; T < E; T++) {
          var B = v[T].split(":");
          B.length == 3 && h.f.push(B.pop());
          var Y = "";
          B.length == 2 && B[1] != "" && (Y = ":"), h.a.push(B.join(Y));
        }
      }
      function $(h) {
        if (h.a.length == 0) throw Error("No fonts to load!");
        if (h.c.indexOf("kit=") != -1) return h.c;
        for (var v = h.a.length, E = [], T = 0; T < v; T++) E.push(h.a[T].replace(/ /g, "+"));
        return v = h.c + "?family=" + E.join("%7C"), 0 < h.f.length && (v += "&subset=" + h.f.join(",")), 0 < h.g.length && (v += "&text=" + encodeURIComponent(h.g)), v;
      }
      function F(h) {
        this.f = h, this.a = [], this.c = {};
      }
      var P = { latin: "BESbswy", "latin-ext": "çöüğş", cyrillic: "йяЖ", greek: "αβΣ", khmer: "កខគ", Hanuman: "កខគ" }, se = { thin: "1", extralight: "2", "extra-light": "2", ultralight: "2", "ultra-light": "2", light: "3", regular: "4", book: "4", medium: "5", "semi-bold": "6", semibold: "6", "demi-bold": "6", demibold: "6", bold: "7", "extra-bold": "8", extrabold: "8", "ultra-bold": "8", ultrabold: "8", black: "9", heavy: "9", l: "3", r: "4", b: "7" }, H = { i: "i", italic: "i", n: "n", normal: "n" }, G = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
      function X(h) {
        for (var v = h.f.length, E = 0; E < v; E++) {
          var T = h.f[E].split(":"), B = T[0].replace(/\+/g, " "), Y = ["n4"];
          if (2 <= T.length) {
            var ne, Te = T[1];
            if (ne = [], Te) for (var Te = Te.split(","), Se = Te.length, De = 0; De < Se; De++) {
              var ve;
              if (ve = Te[De], ve.match(/^[\w-]+$/)) {
                var ft = G.exec(ve.toLowerCase());
                if (ft == null) ve = "";
                else {
                  if (ve = ft[2], ve = ve == null || ve == "" ? "n" : H[ve], ft = ft[1], ft == null || ft == "") ft = "4";
                  else var it = se[ft], ft = it || (isNaN(ft) ? "4" : ft.substr(0, 1));
                  ve = [ve, ft].join("");
                }
              } else ve = "";
              ve && ne.push(ve);
            }
            0 < ne.length && (Y = ne), T.length == 3 && (T = T[2], ne = [], T = T ? T.split(",") : ne, 0 < T.length && (T = P[T[0]]) && (h.c[B] = T));
          }
          for (h.c[B] || (T = P[B]) && (h.c[B] = T), T = 0; T < Y.length; T += 1) h.a.push(new S(B, Y[T]));
        }
      }
      function ce(h, v) {
        this.c = h, this.a = v;
      }
      var xe = { Arimo: !0, Cousine: !0, Tinos: !0 };
      ce.prototype.load = function(h) {
        var v = new V(), E = this.c, T = new L(this.a.api, this.a.text), B = this.a.families;
        q(T, B);
        var Y = new F(B);
        X(Y), M(E, $(T), Me(v)), he(v, function() {
          h(Y.a, Y.c, xe);
        });
      };
      function Z(h, v) {
        this.c = h, this.a = v;
      }
      Z.prototype.load = function(h) {
        var v = this.a.id, E = this.c.o;
        v ? D(this.c, (this.a.api || "https://use.typekit.net") + "/" + v + ".js", function(T) {
          if (T) h([]);
          else if (E.Typekit && E.Typekit.config && E.Typekit.config.fn) {
            T = E.Typekit.config.fn;
            for (var B = [], Y = 0; Y < T.length; Y += 2) for (var ne = T[Y], Te = T[Y + 1], Se = 0; Se < Te.length; Se++) B.push(new S(ne, Te[Se]));
            try {
              E.Typekit.load({ events: !1, classes: !1, async: !0 });
            } catch {
            }
            h(B);
          }
        }, 2e3) : h([]);
      };
      function Ve(h, v) {
        this.c = h, this.f = v, this.a = [];
      }
      Ve.prototype.load = function(h) {
        var v = this.f.id, E = this.c.o, T = this;
        v ? (E.__webfontfontdeckmodule__ || (E.__webfontfontdeckmodule__ = {}), E.__webfontfontdeckmodule__[v] = function(B, Y) {
          for (var ne = 0, Te = Y.fonts.length; ne < Te; ++ne) {
            var Se = Y.fonts[ne];
            T.a.push(new S(Se.name, Ue("font-weight:" + Se.weight + ";font-style:" + Se.style)));
          }
          h(T.a);
        }, D(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + _(this.c) + "/" + v + ".js", function(B) {
          B && h([]);
        })) : h([]);
      };
      var Ne = new le(window);
      Ne.a.c.custom = function(h, v) {
        return new N(v, h);
      }, Ne.a.c.fontdeck = function(h, v) {
        return new Ve(v, h);
      }, Ne.a.c.monotype = function(h, v) {
        return new x(v, h);
      }, Ne.a.c.typekit = function(h, v) {
        return new Z(v, h);
      }, Ne.a.c.google = function(h, v) {
        return new ce(v, h);
      };
      var et = { load: s(Ne.load, Ne) };
      e.exports ? e.exports = et : (window.WebFont = et, window.WebFontConfig && Ne.load(window.WebFontConfig));
    })();
  }(Kr)), Kr.exports;
}
var Hg = qg();
const Wg = /* @__PURE__ */ zg(Hg), wl = [
  "Space Grotesk:400,500,600,700",
  "Instrument Sans:400,500,600",
  "JetBrains Mono:400,500,600"
], jg = (e) => {
  const t = [...wl], n = (e == null ? void 0 : e.split(",")[0].trim().replace(/['"]/g, "")) || "", s = wl.some(
    (i) => i.toLowerCase().startsWith(n.toLowerCase())
  );
  n && !s && t.push(n), Wg.load({
    google: { families: t },
    active: () => {
      if (!e) return;
      const i = document.querySelector(".chat-container");
      i && (i.style.fontFamily = e.includes(",") ? e : `"${e}", system-ui, sans-serif`);
    }
  });
};
function Vg() {
  const e = re({}), t = re(""), n = (i) => {
    var r;
    e.value = i, i.photo_url && (e.value.photo_url = i.photo_url), jg(i.font_family), window.parent.postMessage({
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
const Kg = 13, Gg = 24;
function Yg(e, t) {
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
    t == null || t(), o(D === " " ? Gg : Kg);
  };
  Wt(() => e.value.length, (f, w) => {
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
  return ci(() => {
    i && clearTimeout(i);
  }), { displayText: l, isStreaming: d };
}
function Xg(e) {
  const t = re(!0);
  let n = 0;
  const s = () => {
    window.parent.postMessage({ type: "UNREAD_COUNT", count: n }, "*");
  }, i = (r) => {
    var o;
    ((o = r == null ? void 0 : r.data) == null ? void 0 : o.type) === "WIDGET_VISIBILITY" && (t.value = !!r.data.open, t.value && n !== 0 && (n = 0, s()));
  };
  Wt(() => e.value.length, (r, o) => {
    if (r <= (o ?? 0) || t.value) return;
    const a = e.value[r - 1];
    a && (a.message_type === "bot" || a.message_type === "agent") && (n += 1, s());
  }), lr(() => window.addEventListener("message", i)), ci(() => window.removeEventListener("message", i));
}
const Zg = {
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
}, Jg = {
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
}, Qg = {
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
}, em = {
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
}, tm = {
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
}, nm = {
  GLASS: Zg,
  AURORA: Jg,
  TERMINAL: Qg,
  CALM_MINT: em,
  PLAYFUL: tm,
  SUNRISE: qi,
  CHATBOT: qi,
  ASK_ANYTHING: qi
}, sm = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", kl = "'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
function im(e) {
  return Math.max(4, Math.round(e * 0.3));
}
function xl(e) {
  const t = (e || "").replace("#", "");
  if (t.length < 6) return "#0B0C10";
  const n = parseInt(t.slice(0, 2), 16), s = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
  return (0.299 * n + 0.587 * s + 0.114 * i) / 255 > 0.62 ? "#0B0C10" : "#FFFFFF";
}
function rm(e) {
  return nm[e || ""] || qi;
}
const om = "#212529";
function am(e, t) {
  const n = rm(e), s = (t == null ? void 0 : t.chat_background_color) || "", i = /^#[0-9a-fA-F]{6}$/.test(s), r = s || n.card, o = (t == null ? void 0 : t.chat_text_color) || "", l = /^#[0-9a-fA-F]{6}$/.test(o) && o.toLowerCase() !== om ? o : i ? vs(s) ? "#FFFFFF" : "#111111" : n.text, d = i ? vs(s) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" : n.muted, f = i ? fd(s, 20) : n.agentBg, w = (t == null ? void 0 : t.accent_color) || n.accent, _ = i ? !vs(s) : n.light, M = xl(w) === "#0B0C10", D = _ === M ? d : w, V = n.mono ? sm : t != null && t.font_family ? `${t.font_family}, ${kl}` : kl;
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
    "--cm-bubble-tail": `${im(n.bubble)}px`,
    "--cm-field-radius": n.mono ? "7px" : "12px",
    "--cm-avatar-radius": n.mono ? "28%" : "50%",
    "--cm-hairline": n.light ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.08)",
    "--cm-body-font": V
  };
}
function lm() {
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
const cm = {
  key: 0,
  class: "widget-unavailable-overlay"
}, um = {
  key: 1,
  class: "auth-error-overlay"
}, fm = { class: "auth-error-card" }, hm = { class: "auth-error-message" }, dm = {
  key: 0,
  class: "initializing-overlay"
}, pm = {
  key: 0,
  class: "connecting-message"
}, gm = {
  key: 1,
  class: "failed-message"
}, mm = { class: "welcome-content" }, _m = { class: "welcome-header" }, ym = ["src", "alt"], vm = { class: "welcome-title" }, bm = { class: "welcome-subtitle" }, wm = { class: "welcome-input-container" }, km = {
  key: 0,
  class: "email-input"
}, xm = ["disabled"], Am = { class: "welcome-message-input" }, Tm = ["placeholder", "disabled"], Sm = ["disabled"], Em = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Cm = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Rm = { class: "landing-page-content" }, Im = { class: "landing-page-header" }, Lm = { class: "landing-page-heading" }, Om = { class: "landing-page-text" }, Nm = { class: "landing-page-actions" }, Pm = { class: "form-fullscreen-content" }, Mm = {
  key: 0,
  class: "form-header"
}, Dm = {
  key: 0,
  class: "form-title"
}, Fm = {
  key: 1,
  class: "form-description"
}, $m = { class: "form-fields" }, Bm = ["for"], Um = {
  key: 0,
  class: "required-indicator"
}, zm = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "autocomplete", "inputmode"], qm = ["id", "placeholder", "required", "min", "max", "value", "onInput"], Hm = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput"], Wm = ["id", "required", "value", "onChange"], jm = { value: "" }, Vm = ["value"], Km = {
  key: 4,
  class: "checkbox-field"
}, Gm = ["id", "required", "checked", "onChange"], Ym = { class: "checkbox-label" }, Xm = {
  key: 5,
  class: "radio-group"
}, Zm = ["name", "value", "required", "checked", "onChange"], Jm = { class: "radio-label" }, Qm = {
  key: 6,
  class: "field-error"
}, e_ = { class: "form-actions" }, t_ = ["disabled"], n_ = {
  key: 0,
  class: "loading-spinner-inline"
}, s_ = { key: 1 }, i_ = { class: "header-content" }, r_ = ["src", "alt"], o_ = { class: "header-info" }, a_ = { class: "header-actions" }, l_ = ["title", "aria-label"], c_ = ["disabled", "title", "aria-label"], u_ = {
  key: 0,
  class: "new-chat-hint"
}, f_ = { key: 0 }, h_ = { class: "ask-anything-header" }, d_ = ["src", "alt"], p_ = { class: "header-info" }, g_ = {
  key: 3,
  class: "loading-history"
}, m_ = { class: "cm-email-gate-title" }, __ = ["disabled"], y_ = {
  key: 0,
  class: "cm-email-gate-error"
}, v_ = ["disabled"], b_ = {
  key: 0,
  class: "cm-welcome-block"
}, w_ = { class: "message agent-message cm-welcome-row" }, k_ = ["src", "alt"], x_ = {
  key: 0,
  class: "cm-msg-avatar",
  "aria-hidden": "true"
}, A_ = ["src"], T_ = ["src"], S_ = { class: "message-col" }, E_ = {
  key: 0,
  class: "rating-content"
}, C_ = { class: "rating-prompt" }, R_ = ["onMouseover", "onMouseleave", "onClick", "disabled"], I_ = {
  key: 0,
  class: "feedback-wrapper"
}, L_ = { class: "feedback-section" }, O_ = ["onUpdate:modelValue", "disabled"], N_ = { class: "feedback-counter" }, P_ = ["onClick", "disabled"], M_ = {
  key: 1,
  class: "submitted-feedback-wrapper"
}, D_ = { class: "submitted-feedback" }, F_ = { class: "submitted-feedback-text" }, $_ = {
  key: 2,
  class: "submitted-message"
}, B_ = {
  key: 1,
  class: "form-content"
}, U_ = {
  key: 0,
  class: "form-header"
}, z_ = {
  key: 0,
  class: "form-title"
}, q_ = {
  key: 1,
  class: "form-description"
}, H_ = { class: "form-fields" }, W_ = ["for"], j_ = {
  key: 0,
  class: "required-indicator"
}, V_ = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "disabled", "autocomplete", "inputmode"], K_ = ["id", "placeholder", "required", "min", "max", "value", "onInput", "disabled"], G_ = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "disabled"], Y_ = ["id", "required", "value", "onChange", "disabled"], X_ = { value: "" }, Z_ = ["value"], J_ = {
  key: 4,
  class: "checkbox-field"
}, Q_ = ["id", "checked", "onChange", "disabled"], ey = ["for"], ty = {
  key: 5,
  class: "radio-field"
}, ny = ["id", "name", "value", "checked", "onChange", "disabled"], sy = ["for"], iy = {
  key: 6,
  class: "field-error"
}, ry = { class: "form-actions" }, oy = ["onClick", "disabled"], ay = {
  key: 2,
  class: "user-input-content"
}, ly = {
  key: 0,
  class: "user-input-prompt"
}, cy = {
  key: 1,
  class: "user-input-form"
}, uy = ["onUpdate:modelValue", "onKeydown"], fy = ["onClick", "disabled"], hy = {
  key: 2,
  class: "user-input-submitted"
}, dy = {
  key: 0,
  class: "user-input-confirmation"
}, py = {
  key: 3,
  class: "product-message-container"
}, gy = ["innerHTML"], my = {
  key: 1,
  class: "products-carousel"
}, _y = { class: "carousel-items" }, yy = {
  key: 0,
  class: "product-image-compact"
}, vy = ["src", "alt"], by = { class: "product-info-compact" }, wy = { class: "product-text-area" }, ky = { class: "product-title-compact" }, xy = {
  key: 0,
  class: "product-variant-compact"
}, Ay = { class: "product-price-compact" }, Ty = { class: "product-actions-compact" }, Sy = ["onClick"], Ey = {
  key: 2,
  class: "no-products-message"
}, Cy = {
  key: 3,
  class: "no-products-message"
}, Ry = ["innerHTML"], Iy = ["innerHTML"], Ly = {
  key: 2,
  class: "message-attachments"
}, Oy = {
  key: 0,
  class: "attachment-image-container"
}, Ny = ["src", "alt", "onClick"], Py = { class: "attachment-image-info" }, My = ["href"], Dy = { class: "attachment-size" }, Fy = ["href"], $y = { class: "attachment-size" }, By = {
  key: 0,
  class: "citation-chips"
}, Uy = ["title"], zy = { class: "message-info" }, qy = {
  key: 0,
  class: "agent-name"
}, Hy = {
  key: 5,
  class: "cm-quick-actions-bar"
}, Wy = ["disabled", "onClick"], jy = {
  key: 0,
  class: "file-previews-widget"
}, Vy = {
  class: "file-preview-content-widget",
  style: { cursor: "pointer" }
}, Ky = ["src", "alt", "onClick"], Gy = ["onClick"], Yy = { class: "file-preview-info-widget" }, Xy = { class: "file-preview-name-widget" }, Zy = { class: "file-preview-size-widget" }, Jy = ["onClick"], Qy = {
  key: 1,
  class: "upload-progress-widget"
}, ev = { class: "message-input" }, tv = ["placeholder", "disabled"], nv = ["disabled", "title"], sv = ["disabled"], iv = {
  key: 7,
  class: "new-conversation-section"
}, rv = { class: "conversation-ended-message" }, ov = {
  key: 8,
  class: "rating-dialog"
}, av = { class: "rating-content" }, lv = { class: "star-rating" }, cv = ["onClick"], uv = { class: "rating-actions" }, fv = ["disabled"], hv = {
  key: 0,
  class: "preview-modal-image-container"
}, dv = ["src", "alt"], pv = { class: "preview-modal-filename" }, gv = {
  key: 3,
  class: "widget-loading"
}, Ws = "ctid", Al = 3, mv = "image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls", _v = /* @__PURE__ */ ec({
  __name: "WidgetBuilder",
  props: {
    widgetId: {},
    token: {},
    initialAuthError: {}
  },
  setup(e) {
    var ha;
    const t = e, n = ue(() => {
      var c;
      return t.widgetId || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.widgetId);
    }), {
      customization: s,
      agentName: i,
      applyCustomization: r,
      initializeFromData: o
    } = Vg(), { formatCurrency: a } = lm(), {
      messages: l,
      loading: d,
      errorMessage: f,
      showError: w,
      loadingHistory: _,
      hasStartedChat: M,
      connectionStatus: D,
      sendMessage: V,
      endChat: Me,
      loadChatHistory: he,
      connect: ge,
      reconnect: we,
      cleanup: S,
      humanAgent: R,
      onTakeover: W,
      submitRating: K,
      submitForm: Ae,
      currentForm: Ue,
      getWorkflowState: Ge,
      proceedWorkflow: Re,
      onWorkflowState: _e,
      onWorkflowProceeded: Ye,
      currentSessionId: Qe,
      setToken: lt,
      setWidgetId: fe,
      startVoice: pe,
      sendVoiceAudio: ae,
      stopVoice: ct
    } = Ug(), { displayText: st, isStreaming: ke } = Yg(l, () => _s(() => pi()));
    Xg(l);
    const ye = re(""), ze = re(!0), rt = re(""), Ie = re(!1), pt = (c) => {
      const p = c.target;
      ye.value = p.value;
    };
    let ut = null;
    const gt = () => {
      ut && ut.disconnect(), ut = new MutationObserver((p) => {
        let u = !1, j = !1;
        p.forEach((oe) => {
          if (oe.type === "childList") {
            const J = Array.from(oe.addedNodes).some(
              (Ke) => {
                var Le;
                return Ke.nodeType === Node.ELEMENT_NODE && (Ke.matches("input, textarea") || ((Le = Ke.querySelector) == null ? void 0 : Le.call(Ke, "input, textarea")));
              }
            ), Pe = Array.from(oe.removedNodes).some(
              (Ke) => {
                var Le;
                return Ke.nodeType === Node.ELEMENT_NODE && (Ke.matches("input, textarea") || ((Le = Ke.querySelector) == null ? void 0 : Le.call(Ke, "input, textarea")));
              }
            );
            J && (j = !0, u = !0), Pe && (u = !0);
          }
        }), u && (clearTimeout(gt.timeoutId), gt.timeoutId = setTimeout(() => {
          Ee();
        }, j ? 50 : 100));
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
      le();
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
      let p = [];
      for (const u of c) {
        const j = document.querySelectorAll(u);
        if (j.length > 0) {
          p = Array.from(j);
          break;
        }
      }
      p.length !== 0 && (z = p, p.forEach((u) => {
        u.addEventListener("input", g, !0), u.addEventListener("keyup", g, !0), u.addEventListener("change", g, !0), u.addEventListener("keypress", x, !0), u.addEventListener("keydown", N, !0);
      }));
    }, le = () => {
      z.forEach((c) => {
        c.removeEventListener("input", g), c.removeEventListener("keyup", g), c.removeEventListener("change", g), c.removeEventListener("keypress", x), c.removeEventListener("keydown", N);
      }), z = [];
    }, m = (c) => !!(c && c.closest && c.closest(".form-message, .form-fullscreen, .cm-email-gate")), g = (c) => {
      if (m(c.target)) return;
      const p = c.target;
      ye.value = p.value;
    }, x = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), b());
    }, N = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), b());
    }, L = (c) => {
      const p = c.target, u = document.querySelector(".header-menu-container");
      document.querySelector(".header-menu-btn");
      const j = document.querySelector(".header-dropdown-menu");
      j && !(u != null && u.contains(p)) && (j.style.display = "none");
    }, O = re(!0), q = (c) => !c || c === "undefined" || c === "null" || typeof c == "string" && c.trim() === "" ? null : c, $ = re(q(((ha = window.__INITIAL_DATA__) == null ? void 0 : ha.initialToken) || localStorage.getItem(Ws)));
    ue(() => !!$.value);
    const F = re(null), P = re(!1), se = re(!1), H = re(!1), G = re(!1), X = re("Ready to talk"), ce = re("");
    let xe = null, Z = null, Ve = null, Ne = null, et = 0, h = !1, v = [], E = null;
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
    const Y = re(null), {
      chatStyles: ne,
      chatIconStyles: Te,
      agentBubbleStyles: Se,
      userBubbleStyles: De,
      messageNameStyles: ve,
      headerBorderStyles: ft,
      photoUrl: it,
      shadowStyle: Xe
    } = Wp(s), Gt = re(null), {
      uploadedAttachments: zt,
      previewModal: hi,
      previewFile: gn,
      formatFileSize: ns,
      isImageAttachment: di,
      getDownloadUrl: ss,
      getPreviewUrl: Ft,
      handleFileSelect: mn,
      handleDrop: ks,
      handleDragOver: xs,
      handleDragLeave: is,
      handlePaste: As,
      removeAttachment: Yt,
      openPreview: rs,
      closePreview: qn,
      openFilePicker: Ts,
      isImage: Ss
    } = Kp($, Gt);
    ue(() => l.value.some(
      (c) => c.message_type === "form" && (!c.isSubmitted || c.isSubmitted === !1)
    ));
    const Xt = ue(() => {
      var c;
      return M.value && Ie.value || !xr.value ? D.value === "connected" && !d.value : Ms(rt.value.trim()) && D.value === "connected" && !d.value || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.workflow);
    }), ie = ue(() => D.value === "connected" ? $t.value ? "Ask me anything..." : "Type a message..." : "Connecting..."), b = async () => {
      if (!ye.value.trim() && zt.value.length === 0) return;
      !M.value && rt.value && await Rn();
      const c = zt.value.map((u) => ({
        content: u.content,
        // base64 content
        filename: u.filename,
        content_type: u.type,
        size: u.size
      }));
      await V(ye.value, rt.value, c), zt.value.forEach((u) => {
        u.url && u.url.startsWith("blob:") && URL.revokeObjectURL(u.url), u.file_url && u.file_url.startsWith("blob:") && URL.revokeObjectURL(u.file_url);
      }), ye.value = "", zt.value = [];
      const p = document.querySelector('input[placeholder*="Type a message"]');
      p && (p.value = ""), setTimeout(() => {
        Ee();
      }, 500);
    }, U = (c) => {
      Xt.value && (ye.value = c, b());
    }, Q = () => {
      window.parent.postMessage({ type: "WIDGET_MINIMIZE" }, "*");
    }, tt = (c, p, u = 16e3) => {
      const j = p / u, oe = new Int16Array(Math.max(1, Math.floor(c.length / j)));
      for (let J = 0; J < oe.length; J++) {
        const Pe = Math.floor(J * j), Ke = Math.min(c.length, Math.floor((J + 1) * j));
        let Le = 0;
        for (let _n = Pe; _n < Ke; _n++) Le += c[_n];
        const Kn = Math.max(-1, Math.min(1, Le / Math.max(1, Ke - Pe)));
        oe[J] = Kn < 0 ? Kn * 32768 : Kn * 32767;
      }
      return oe.buffer;
    }, yt = async (c) => {
      if (!Z) return;
      const p = new Int16Array(c), u = Z.createBuffer(1, p.length, 24e3), j = u.getChannelData(0);
      for (let J = 0; J < p.length; J++) j[J] = p[J] / 32768;
      const oe = Z.createBufferSource();
      oe.buffer = u, oe.connect(Z.destination), et = Math.max(et, Z.currentTime), oe.start(et), et += u.duration;
    }, ot = () => {
      v.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), E == null || E.disconnect(), v = [], E = null;
    }, xt = () => {
      if (!Z) return;
      ot(), E = Z.createGain();
      const c = Z.currentTime;
      E.gain.setValueAtTime(1e-4, c);
      for (let p = 0.05; p < 15; p += 3)
        for (const u of [p, p + 0.66])
          E.gain.setValueAtTime(1e-4, c + u), E.gain.linearRampToValueAtTime(0.16, c + u + 0.012), E.gain.setValueAtTime(0.16, c + u + 0.4), E.gain.linearRampToValueAtTime(1e-4, c + u + 0.42);
      v = [440, 480].map((p) => {
        const u = Z.createOscillator();
        return u.frequency.value = p, u.connect(E), u.start(), u;
      }), E.connect(Z.destination);
    }, Zt = () => {
      if (!Z) return;
      const c = Z.currentTime, p = (u, j, oe) => {
        const J = Z.createOscillator(), Pe = Z.createGain();
        J.frequency.value = u, Pe.gain.setValueAtTime(1e-4, c + j), Pe.gain.linearRampToValueAtTime(0.18, c + j + 0.01), Pe.gain.setValueAtTime(0.18, c + j + oe - 0.02), Pe.gain.linearRampToValueAtTime(1e-4, c + j + oe), J.connect(Pe), Pe.connect(Z.destination), J.start(c + j), J.stop(c + j + oe + 0.01), J.addEventListener("ended", () => {
          J.disconnect(), Pe.disconnect();
        }, { once: !0 });
      };
      p(880, 0, 0.15), p(660, 0.16, 0.26), et = Math.max(et, c + 0.44);
    }, Jt = () => {
      ct(os), ot(), Ve == null || Ve.disconnect(), Ne == null || Ne.disconnect(), xe == null || xe.getTracks().forEach((c) => c.stop()), Z == null || Z.close(), Ve = null, Ne = null, xe = null, Z = null, et = 0, h = !1, G.value = !1, X.value = "Ready to talk";
    }, os = {
      voice_ready: () => {
        ot(), Zt(), X.value = "Connected…";
      },
      voice_listening: () => {
        h = !0, X.value = "Listening…";
      },
      voice_transcript: (c) => {
        ce.value = (c == null ? void 0 : c.text) || "", (c == null ? void 0 : c.role) === "assistant" ? (X.value = c != null && c.finished ? "Listening…" : "Speaking…", c != null && c.finished && (h = !0)) : X.value = "Thinking…";
      },
      voice_interrupted: () => {
        et = (Z == null ? void 0 : Z.currentTime) || 0, X.value = "Listening…";
      },
      voice_audio: async (c) => {
        const p = c instanceof ArrayBuffer ? c : c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength);
        await yt(p);
      },
      voice_error: (c) => {
        X.value = (c == null ? void 0 : c.message) || "Voice call ended unexpectedly";
      },
      voice_ended: () => {
        (xe || Z) && Jt();
      }
    }, vt = async () => {
      if (G.value) {
        Jt();
        return;
      }
      if (!n.value || !$.value) {
        X.value = "Open the chat first, then try again.";
        return;
      }
      try {
        X.value = "Requesting microphone…", xe = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0 } }), Z = new AudioContext(), await Z.resume(), et = Z.currentTime, h = !1, G.value = !0, X.value = "Ringing…", xt(), pe(os), Ne = Z.createMediaStreamSource(xe), Ve = Z.createScriptProcessor(4096, 1, 1), Ve.onaudioprocess = (c) => {
          !Z || !h || ae(tt(c.inputBuffer.getChannelData(0), Z.sampleRate));
        }, Ne.connect(Ve), Ve.connect(Z.destination);
      } catch (c) {
        console.error("Unable to start voice call", c), Jt(), X.value = "Microphone or voice connection unavailable.";
      }
    }, Es = (c) => {
      c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), b());
    }, Rn = async () => {
      var c, p, u, j, oe;
      try {
        if (!n.value)
          return console.error("Widget ID is not available"), F.value = "Widget ID is not available. Please refresh and try again.", P.value = !0, !1;
        const J = new URL(`${ai.API_URL}/widgets/${n.value}`);
        rt.value.trim() && Ms(rt.value.trim()) && J.searchParams.append("email", rt.value.trim());
        const Pe = {
          Accept: "application/json",
          "Content-Type": "application/json"
        };
        $.value && (Pe.Authorization = `Bearer ${$.value}`);
        const Ke = await fetch(J, {
          headers: Pe
        });
        if (Ke.status === 401) {
          Ie.value = !1;
          try {
            const cs = (await Ke.json()).detail || "";
            (cs.includes("generate-token") || cs.includes("API key") || cs.includes("Token required")) && (se.value = !0, F.value = "Widget authentication not configured. Please contact the website administrator.", P.value = !0, localStorage.removeItem(Ws), $.value = null);
          } catch {
            F.value = "Authentication required. Your token has expired or is invalid. Please refresh the page.", P.value = !0, localStorage.removeItem(Ws), $.value = null;
          }
          return !1;
        }
        if (!Ke.ok) {
          try {
            const _n = await Ke.json();
            F.value = _n.detail || `Error: ${Ke.statusText}`;
          } catch {
            F.value = `Error: ${Ke.statusText}. Please try again.`;
          }
          return P.value = !0, !1;
        }
        const Le = await Ke.json();
        return Le.token && ($.value = Le.token, localStorage.setItem(Ws, Le.token), window.parent.postMessage({ type: "TOKEN_UPDATE", token: Le.token }, "*")), Ie.value = !0, F.value = null, P.value = !1, lt($.value || void 0), await ge() ? (await uu(), (c = Le.agent) != null && c.customization && r(Le.agent.customization), Le.agent && !(Le != null && Le.human_agent) && (i.value = Le.agent.name), Le != null && Le.human_agent && (R.value = Le.human_agent), ((p = Le.agent) == null ? void 0 : p.allow_attachments) !== void 0 && (B.value = Le.agent.allow_attachments), H.value = !!((u = Le.agent) != null && u.voice_enabled), ((j = Le.agent) == null ? void 0 : j.workflow) !== void 0 && (window.__INITIAL_DATA__ = window.__INITIAL_DATA__ || {}, window.__INITIAL_DATA__.workflow = Le.agent.workflow), (oe = Le.agent) != null && oe.workflow && await Ge(), !0) : (console.error("Failed to connect to chat service"), F.value = "Failed to connect to chat service. Please try again.", P.value = !0, !1);
      } catch (J) {
        return console.error("Error checking authorization:", J), F.value = "An unexpected error occurred. Please try again.", P.value = !0, Ie.value = !1, !1;
      } finally {
        O.value = !1;
      }
    }, uu = async () => {
      !M.value && Ie.value && (M.value = !0, await he());
    }, pi = () => {
      Y.value && (Y.value.scrollTop = Y.value.scrollHeight);
    };
    Wt(() => l.value, (c) => {
      _s(() => {
        pi();
      });
    }, { deep: !0 }), Wt(D, (c, p) => {
      c === "connected" && p !== "connected" && setTimeout(Ee, 100);
    }), Wt(() => l.value.length, (c, p) => {
      c > 0 && p === 0 && setTimeout(Ee, 100);
    });
    let Xo = null;
    Wt(() => l.value, (c) => {
      const p = c[c.length - 1];
      !hl(p) || p === Xo || (Xo = p, hu(p));
    }, { deep: !0 });
    const fu = async () => {
      await we() && await Rn();
    }, Zo = re(!1), gi = re(0), mr = re(""), sn = re(0), rn = re(!1), mt = re({}), bt = re(!1), _t = re({}), Hn = re(!1), Cs = re(null), Jo = re("Start Chat"), Wn = re(!1), Et = re(null);
    ue(() => {
      var p;
      const c = l.value[l.value.length - 1];
      return ((p = c == null ? void 0 : c.attributes) == null ? void 0 : p.request_rating) || !1;
    });
    const Rs = ue(() => {
      var p;
      if (!((p = window.__INITIAL_DATA__) != null && p.workflow))
        return !1;
      const c = l.value.find((u) => u.message_type === "rating");
      return (c == null ? void 0 : c.isSubmitted) === !0;
    }), jn = ue(
      () => Qi(R.value.human_agent_profile_pic)
    ), hu = async (c) => {
      var p, u, j, oe, J;
      if (hl(c)) {
        try {
          if (c.session_id && $.value && n.value) {
            const Pe = new URL(`${ai.API_URL}/widgets/${n.value}/end-chat`);
            Pe.searchParams.append("session_id", c.session_id), (p = c.attributes) != null && p.end_chat_reason && Pe.searchParams.append("reason", c.attributes.end_chat_reason), (u = c.attributes) != null && u.end_chat_description && Pe.searchParams.append("description", c.attributes.end_chat_description);
            const Ke = await fetch(Pe, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${$.value}`,
                "Content-Type": "application/json"
              }
            });
            if (Ke.ok) {
              const Le = await Ke.json();
              console.info(`✓ Chat session closed on backend: ${Le.session_id}`);
            } else
              console.warn(`Failed to close session on backend: ${Ke.status}`);
          }
        } catch (Pe) {
          console.error("Error calling end-chat API:", Pe);
        }
        if ((j = c.attributes) != null && j.end_chat && ((oe = c.attributes) != null && oe.request_rating)) {
          const Pe = c.agent_name || ((J = R.value) == null ? void 0 : J.human_agent_name) || i.value || "our agent";
          l.value.push({
            message: `Rate the chat session that you had with ${Pe}`,
            message_type: "rating",
            created_at: (/* @__PURE__ */ new Date()).toISOString(),
            session_id: c.session_id,
            agent_name: Pe,
            showFeedback: !1
          }), Qe.value = c.session_id;
        }
      }
    }, du = (c) => {
      rn.value || (sn.value = c);
    }, pu = () => {
      if (!rn.value) {
        const c = l.value[l.value.length - 1];
        sn.value = (c == null ? void 0 : c.selectedRating) || 0;
      }
    }, gu = async (c) => {
      if (!rn.value) {
        sn.value = c;
        const p = l.value[l.value.length - 1];
        p && p.message_type === "rating" && (p.showFeedback = !0, p.selectedRating = c);
      }
    }, mu = async (c, p, u = null) => {
      try {
        rn.value = !0, await K(p, u);
        const j = l.value.find((oe) => oe.message_type === "rating");
        j && (j.isSubmitted = !0, j.finalRating = p, j.finalFeedback = u);
      } catch (j) {
        console.error("Failed to submit rating:", j);
      } finally {
        rn.value = !1;
      }
    }, _u = (c) => {
      const p = {};
      for (const u of c.fields) {
        const j = mt.value[u.name], oe = _r(u, j);
        oe && (p[u.name] = oe);
      }
      return _t.value = p, Object.keys(p).length === 0;
    }, yu = async (c) => {
      if (!(bt.value || !_u(c)))
        try {
          bt.value = !0, await Ae(mt.value);
          const u = l.value.findIndex(
            (j) => j.message_type === "form" && (!j.isSubmitted || j.isSubmitted === !1)
          );
          u !== -1 && l.value.splice(u, 1), mt.value = {}, _t.value = {};
        } catch (u) {
          console.error("Failed to submit form:", u);
        } finally {
          bt.value = !1;
        }
    }, Mt = (c, p) => {
      var u, j;
      if (mt.value[c] = p, p && p.toString().trim() !== "") {
        let oe = null;
        if ((u = Et.value) != null && u.fields && (oe = Et.value.fields.find((J) => J.name === c)), !oe && ((j = Ue.value) != null && j.fields) && (oe = Ue.value.fields.find((J) => J.name === c)), oe) {
          const J = _r(oe, p);
          J ? (_t.value[c] = J, console.log(`Validation error for ${c}:`, J)) : delete _t.value[c];
        }
      } else
        delete _t.value[c], console.log(`Cleared error for ${c}`);
    }, vu = (c) => {
      const p = c.replace(/\D/g, "");
      return p.length >= 7 && p.length <= 15;
    }, _r = (c, p) => {
      if (c.required && (!p || p.toString().trim() === ""))
        return `${c.label} is required`;
      if (!p || p.toString().trim() === "")
        return null;
      if (c.type === "email" && !Ms(p))
        return "Please enter a valid email address";
      if (c.type === "tel" && !vu(p))
        return "Please enter a valid phone number";
      if ((c.type === "text" || c.type === "textarea") && c.minLength && p.length < c.minLength)
        return `${c.label} must be at least ${c.minLength} characters`;
      if ((c.type === "text" || c.type === "textarea") && c.maxLength && p.length > c.maxLength)
        return `${c.label} must not exceed ${c.maxLength} characters`;
      if (c.type === "number") {
        const u = parseFloat(p);
        if (isNaN(u))
          return `${c.label} must be a valid number`;
        if (c.minLength && u < c.minLength)
          return `${c.label} must be at least ${c.minLength}`;
        if (c.maxLength && u > c.maxLength)
          return `${c.label} must not exceed ${c.maxLength}`;
      }
      return null;
    }, bu = async () => {
      if (!(bt.value || !Et.value))
        try {
          bt.value = !0, _t.value = {};
          let c = !1;
          for (const p of Et.value.fields || []) {
            const u = mt.value[p.name], j = _r(p, u);
            j && (_t.value[p.name] = j, c = !0, console.log(`Validation error for field ${p.name}:`, j));
          }
          if (c) {
            bt.value = !1, console.log("Validation failed, not submitting");
            return;
          }
          await Ae(mt.value), Wn.value = !1, Et.value = null, mt.value = {};
        } catch (c) {
          console.error("Failed to submit full screen form:", c);
        } finally {
          bt.value = !1, console.log("Full screen form submission completed");
        }
    }, wu = (c, p) => {
      if (console.log("handleViewDetails called with:", { product: c, shopDomain: p }), !c) {
        console.error("No product provided to handleViewDetails");
        return;
      }
      let u = null;
      if (c.handle && p)
        u = `https://${p}/products/${c.handle}`;
      else if (c.id && p)
        u = `https://${p}/products/${c.id}`;
      else if (p) {
        if (!c.handle && !c.id) {
          console.error("Product handle and ID are both missing! Product:", c), alert("Unable to open product: Product information incomplete.");
          return;
        }
      } else {
        console.error("Shop domain is missing! Product:", c), alert("Unable to open product: Shop domain not available. Please contact support.");
        return;
      }
      u && (console.log("Opening product URL:", u), window.open(u, "_blank"));
    }, ku = (c) => {
      if (!c) return "";
      let p = c.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "");
      const u = [];
      return p = p.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (j, oe, J) => {
        const Pe = `__MARKDOWN_LINK_${u.length}__`;
        return console.log("Found markdown link:", j, "-> placeholder:", Pe), u.push(j), Pe;
      }), console.log("After replacing markdown links with placeholders:", p), console.log("Markdown links array:", u), p = p.replace(/https?:\/\/[^\s\)]+/g, "[link removed]"), console.log("After removing standalone URLs:", p), u.forEach((j, oe) => {
        p = p.replace(`__MARKDOWN_LINK_${oe}__`, j), console.log(`Restored markdown link ${oe}:`, j);
      }), p = p.replace(/\n\s*\n\s*\n/g, `

`).trim(), p;
    }, Qo = re(!1);
    re(!1);
    const ea = ue(() => {
      var c;
      return !!((c = R.value) != null && c.human_agent_name);
    }), xu = ue(() => B.value && ea.value && zt.value.length < Al), Au = async () => {
      try {
        Hn.value = !1, Cs.value = null, await Re();
      } catch (c) {
        console.error("Failed to proceed workflow:", c);
      }
    }, yr = async (c) => {
      try {
        if (!c.userInputValue || !c.userInputValue.trim())
          return;
        const p = c.userInputValue.trim();
        c.isSubmitted = !0, c.submittedValue = p, await V(p, rt.value);
      } catch (p) {
        console.error("Failed to submit user input:", p), c.isSubmitted = !1, c.submittedValue = null;
      }
    }, vr = async () => {
      var c, p, u;
      try {
        let j = 0;
        const oe = 50;
        for (; !((c = window.__INITIAL_DATA__) != null && c.widgetId) && j < oe; )
          await new Promise((Pe) => setTimeout(Pe, 100)), j++;
        return (p = window.__INITIAL_DATA__) != null && p.widgetId ? (fe(window.__INITIAL_DATA__.widgetId), await Rn() ? ((u = window.__INITIAL_DATA__) != null && u.workflow && Ie.value && await Ge(), !0) : (D.value = "connected", !1)) : (console.error("Widget data not available after waiting"), !1);
      } catch (j) {
        return console.error("Failed to initialize widget:", j), !1;
      }
    };
    window.addEventListener("message", (c) => {
      c.source === window.parent && (!c.data || typeof c.data.type != "string" || (c.data.type === "SCROLL_TO_BOTTOM" && pi(), c.data.type === "TOKEN_RECEIVED" && localStorage.setItem(Ws, c.data.token), c.data.type === "WIDGET_VISIBILITY" && (ua.value = !!c.data.open), c.data.type === "WIDGET_DISPLAY" && (Ar.value = {
        mode: c.data.mode,
        width: c.data.width,
        height: c.data.height,
        hotkey: c.data.hotkey
      }), c.data.type === "PREFILL_MESSAGE" && typeof c.data.text == "string" && (ye.value = c.data.text.slice(0, 2e3), _s(() => {
        const p = document.querySelector(
          ".message-input input, .welcome-message-field"
        );
        p == null || p.focus();
      }))));
    });
    const Tu = () => {
      W(async () => {
        await Rn();
      }), _e((c) => {
        var p;
        if (Jo.value = c.button_text || "Start Chat", c.type === "landing_page")
          Cs.value = c.landing_page_data, Hn.value = !0, Wn.value = !1;
        else if (c.type === "form" || c.type === "display_form")
          if (((p = c.form_data) == null ? void 0 : p.form_full_screen) === !0)
            Et.value = c.form_data, Wn.value = !0, Hn.value = !1;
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
              (oe) => oe.message_type === "form" && !oe.isSubmitted
            ) === -1 && l.value.push(u), Hn.value = !1, Wn.value = !1;
          }
        else
          Hn.value = !1, Wn.value = !1;
      }), Ye((c) => {
        console.log("Workflow proceeded:", c);
      });
    }, Su = async () => {
      try {
        await vr(), await Ge();
      } catch (c) {
        throw console.error("Failed to start new conversation:", c), c;
      }
    }, ta = ue(
      () => {
        var c;
        return s.value.allow_new_chat === !0 && l.value.length > 0 && !((c = R.value) != null && c.human_agent_name) && !Vn.value;
      }
    ), as = re(!1), In = re(!1);
    let mi = null;
    const _i = () => {
      In.value = !1, mi && (clearTimeout(mi), mi = null);
    }, na = () => {
      if (!as.value) {
        if (!In.value) {
          In.value = !0, mi = setTimeout(_i, 8e3);
          return;
        }
        _i(), Eu();
      }
    }, Eu = async () => {
      if (!as.value) {
        as.value = !0;
        try {
          await Me(), R.value = {}, ye.value = "", zt.value = [], await vr();
        } catch (c) {
          console.error("Failed to start a new chat:", c);
        } finally {
          as.value = !1;
        }
      }
    }, Cu = async () => {
      Rs.value = !1, l.value = [], R.value = {}, await Su();
    };
    lr(async () => {
      await vr(), Tu(), gt(), document.addEventListener("click", L), (() => {
        const p = l.value.length > 0, u = D.value === "connected", j = document.querySelector('input[type="text"], textarea') !== null;
        return p || u || j;
      })() && setTimeout(Ee, 100);
    }), ci(() => {
      Jt(), window.removeEventListener("message", (c) => {
        c.data.type === "SCROLL_TO_BOTTOM" && pi();
      }), document.removeEventListener("click", L), ut && (ut.disconnect(), ut = null), gt.timeoutId && (clearTimeout(gt.timeoutId), gt.timeoutId = null), le(), S();
    });
    const ls = ue(() => s.value.chat_style === "AURORA"), $t = ue(() => s.value.chat_style === "ASK_ANYTHING" || ls.value), sa = ue(() => s.value.customization_metadata), yi = ue(() => {
      var p;
      const c = (p = sa.value) == null ? void 0 : p.avatar_style;
      return c === "orb" ? !0 : c === "photo" ? !1 : ls.value && !s.value.photo_url;
    }), Is = ue(() => {
      var c;
      return zp(i.value || "", (c = sa.value) == null ? void 0 : c.orb_variant);
    }), Ru = {
      GLASS: "theme-glass",
      TERMINAL: "theme-terminal",
      PLAYFUL: "theme-playful",
      CALM_MINT: "theme-calm",
      SUNRISE: "theme-sunrise"
    }, Iu = ue(() => Ru[s.value.chat_style] || ""), Lu = ue(() => am(s.value.chat_style, {
      chat_background_color: s.value.chat_background_color,
      chat_text_color: s.value.chat_text_color,
      accent_color: s.value.accent_color,
      font_family: s.value.font_family
    })), br = ue(
      () => Array.isArray(s.value.quick_actions) ? s.value.quick_actions.filter((c) => !!c && c.trim().length > 0) : []
    ), ia = ue(() => (s.value.welcome_message || "").trim()), ra = ue(
      () => !$t.value && l.value.length === 0 && !_.value && !Vn.value
    ), Ou = ue(
      () => ra.value && ia.value.length > 0
    ), Nu = ue(
      () => ra.value && !Rs.value && br.value.length > 0
    ), vi = ue(() => s.value.show_citations === !0), oa = ue(() => qp(s.value.show_ai_disclaimer, ea.value)), Pu = (c) => /^[0-9a-f]{16,}$/i.test(c) || /^[0-9a-f-]{32,}$/i.test(c), wr = (c) => {
      const p = (c || "").trim().toLowerCase();
      return !p || p === "unknown" ? "Knowledge base" : p.charAt(0).toUpperCase() + p.slice(1);
    }, kr = (c) => {
      let p = ((c == null ? void 0 : c.name) || "").trim();
      return !p || (p = p.replace(/^[0-9a-f]{16,}[_-]/i, "").replace(/\.(pdf|txt|md|html?|docx?|csv|json)$/i, ""), !p || Pu(p)) ? wr(c == null ? void 0 : c.type) : p;
    }, aa = (c) => {
      const p = kr(c), u = wr(c == null ? void 0 : c.type);
      return p === u ? u : `${p} · ${u}`;
    }, xr = ue(() => s.value.collect_email === !0 && !$t.value), la = re(!1), Ln = re(""), Ls = re(!1), Vn = ue(() => !M.value && xr.value && !la.value), ca = async () => {
      const c = rt.value.trim();
      if (!c) {
        Ln.value = "Please enter your email address.";
        return;
      }
      if (!Ms(c)) {
        Ln.value = "Please enter a valid email address.";
        return;
      }
      Ln.value = "", Ls.value = !0;
      try {
        await Rn(), la.value = !0;
      } catch {
        Ln.value = "Something went wrong. Please try again.";
      } finally {
        Ls.value = !1;
      }
    }, Ar = re(null), ua = re(!0), Tr = { mode: "floating", width: 400, height: 560 }, bi = ue(
      () => {
        var c;
        return Ar.value || ((c = s.value.customization_metadata) == null ? void 0 : c.widget_display) || null;
      }
    ), Mu = ue(() => {
      const c = bi.value;
      return c ? typeof c.mode == "string" && c.mode !== Tr.mode || typeof c.width == "number" && c.width !== Tr.width || typeof c.height == "number" && c.height !== Tr.height : !1;
    }), Du = ue(() => {
      var p;
      const c = {
        width: "100%",
        height: "100%",
        borderRadius: "var(--radius-lg)"
      };
      if (Mu.value) {
        const u = (p = bi.value) == null ? void 0 : p.mode;
        return u === "sidebar-left" || u === "sidebar-right" ? { ...c, borderRadius: "0" } : c;
      }
      return $t.value ? window.innerWidth <= 768 ? {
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
    }), fa = ue(() => $t.value && l.value.length === 0), Fu = ["form", "user_input", "rating", "product", "shopify_output"], $u = ue(
      () => l.value.some(
        (c) => Fu.includes(c.message_type) || Array.isArray(c.attachments) && c.attachments.length > 0
      )
    ), Bu = ue(() => {
      var p, u;
      return $t.value ? !0 : (((p = bi.value) == null ? void 0 : p.mode) === "ask-ai" || ((u = bi.value) == null ? void 0 : u.mode) === "search-bar") && !B.value;
    }), Sr = ue(
      () => Bu.value && ze.value && !Hn.value && !Wn.value && !Vn.value && !Rs.value && !$u.value
    );
    Wt(Sr, (c) => {
      window.parent.postMessage({ type: "WIDGET_SURFACE", palette: c }, "*");
    }, { immediate: !0 });
    const Uu = ue(
      () => s.value.welcome_subtitle || `Ask a question — ${i.value || "the assistant"} answers from what it knows.`
    ), zu = ue(() => {
      var c;
      return ((c = Ar.value) == null ? void 0 : c.hotkey) !== !1;
    });
    return (c, p) => P.value && se.value ? (k(), A("div", cm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: Q
      }, "×"),
      p[20] || (p[20] = Mr('<div class="widget-unavailable-card" data-v-8e3e76f8><div class="widget-unavailable-icon-wrapper" data-v-8e3e76f8><svg class="widget-unavailable-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-8e3e76f8><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-8e3e76f8></path><path d="M9 12l2 2 4-4" data-v-8e3e76f8></path></svg></div><h2 class="widget-unavailable-title" data-v-8e3e76f8>Chat Unavailable</h2><p class="widget-unavailable-message" data-v-8e3e76f8> This chat widget is not currently configured. Please contact the website administrator to enable chat support. </p><div class="widget-unavailable-footer" data-v-8e3e76f8><a class="cm-powered-link" href="https://chat.growmiq.io/" target="_blank" rel="noopener" data-v-8e3e76f8><span class="cm-powered-prefix" data-v-8e3e76f8>Powered by </span><strong class="cm-brand" data-v-8e3e76f8>Growmiq mini</strong></a></div></div>', 1))
    ])) : P.value ? (k(), A("div", um, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: Q
      }, "×"),
      y("div", fm, [
        p[21] || (p[21] = Mr('<div class="auth-error-header" data-v-8e3e76f8><svg class="auth-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-8e3e76f8><circle cx="12" cy="12" r="10" data-v-8e3e76f8></circle><line x1="12" y1="8" x2="12" y2="12" data-v-8e3e76f8></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-8e3e76f8></line></svg><h2 data-v-8e3e76f8>Authentication Error</h2></div>', 1)),
        y("p", hm, ee(F.value), 1),
        y("button", {
          class: "auth-error-refresh-btn",
          onClick: p[0] || (p[0] = () => c.window.location.reload())
        }, " Refresh Page ")
      ])
    ])) : n.value && !P.value ? (k(), A("div", {
      key: 2,
      class: Fe(["chat-container cm-surface", [{ collapsed: !ze.value, "ask-anything-style": $t.value, aurora: ls.value }, Iu.value]]),
      style: be({ ...C(Xe), ...Du.value, ...Lu.value })
    }, [
      O.value ? (k(), A("div", dm, p[22] || (p[22] = [
        Mr('<div class="loading-spinner" data-v-8e3e76f8><div class="dot" data-v-8e3e76f8></div><div class="dot" data-v-8e3e76f8></div><div class="dot" data-v-8e3e76f8></div></div><div class="loading-text" data-v-8e3e76f8>Initializing chat...</div>', 2)
      ]))) : te("", !0),
      !O.value && C(D) !== "connected" ? (k(), A("div", {
        key: 1,
        class: Fe(["connection-status", C(D)])
      }, [
        C(D) === "connecting" ? (k(), A("div", pm, p[23] || (p[23] = [
          vn(" Connecting to chat service... ", -1),
          y("div", { class: "loading-dots" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : C(D) === "failed" ? (k(), A("div", gm, [
          p[24] || (p[24] = vn(" Connection failed. ", -1)),
          y("button", {
            onClick: fu,
            class: "reconnect-button"
          }, " Click here to reconnect ")
        ])) : te("", !0)
      ], 2)) : te("", !0),
      C(w) ? (k(), A("div", {
        key: 2,
        class: "error-alert",
        style: be(C(Te))
      }, ee(C(f)), 5)) : te("", !0),
      Sr.value ? (k(), xc($p, {
        key: 3,
        messages: C(l),
        draft: ye.value,
        "agent-name": C(i),
        suggestions: br.value,
        "welcome-title": C(s).welcome_title,
        "welcome-subtitle": Uu.value,
        placeholder: ie.value,
        "input-enabled": Xt.value,
        loading: C(d),
        "show-citations": vi.value,
        disclaimer: oa.value ? C(dl) : "",
        active: ua.value,
        hotkey: zu.value,
        "can-start-new-chat": ta.value,
        "starting-new-chat": as.value,
        "new-chat-armed": In.value,
        onNewChat: na,
        onCancelNewChat: _i,
        "citation-label": kr,
        "citation-tooltip": aa,
        "display-text": C(st),
        "is-streaming": C(ke),
        "onUpdate:draft": p[1] || (p[1] = (u) => ye.value = u),
        onSend: b,
        onAsk: U,
        onClose: Q
      }, null, 8, ["messages", "draft", "agent-name", "suggestions", "welcome-title", "welcome-subtitle", "placeholder", "input-enabled", "loading", "show-citations", "disclaimer", "active", "hotkey", "can-start-new-chat", "starting-new-chat", "new-chat-armed", "display-text", "is-streaming"])) : fa.value ? (k(), A("div", {
        key: 4,
        class: Fe(["welcome-message-section", { aurora: ls.value }]),
        style: be(C(ne))
      }, [
        y("div", mm, [
          y("div", _m, [
            yi.value ? (k(), A("div", {
              key: 0,
              class: "welcome-orb",
              style: be(Is.value)
            }, null, 4)) : C(it) ? (k(), A("img", {
              key: 1,
              src: C(it),
              alt: C(i),
              class: "welcome-avatar"
            }, null, 8, ym)) : te("", !0),
            y("h1", vm, ee(C(s).welcome_title || `Welcome to ${C(i)}`), 1),
            y("p", bm, ee(C(s).welcome_subtitle || "I'm here to help you with anything you need. What can I assist you with today?"), 1)
          ])
        ]),
        y("div", wm, [
          !C(M) && !Ie.value && xr.value ? (k(), A("div", km, [
            On(y("input", {
              "onUpdate:modelValue": p[2] || (p[2] = (u) => rt.value = u),
              type: "email",
              placeholder: "Enter your email address",
              disabled: C(d) || C(D) !== "connected",
              class: Fe([{
                invalid: rt.value.trim() && !C(Ms)(rt.value.trim()),
                disabled: C(D) !== "connected"
              }, "welcome-email-input"])
            }, null, 10, xm), [
              [Xn, rt.value]
            ])
          ])) : te("", !0),
          y("div", Am, [
            On(y("input", {
              "onUpdate:modelValue": p[3] || (p[3] = (u) => ye.value = u),
              type: "text",
              placeholder: ie.value,
              onKeypress: Es,
              onInput: pt,
              onChange: pt,
              disabled: !Xt.value,
              class: Fe([{ disabled: !Xt.value }, "welcome-message-field"])
            }, null, 42, Tm), [
              [Xn, ye.value]
            ]),
            y("button", {
              class: Fe(["welcome-send-button", { "aurora-send": ls.value }]),
              style: be(C(De)),
              onClick: b,
              disabled: !ye.value.trim() || !Xt.value
            }, [
              ls.value ? (k(), A("svg", Em, p[25] || (p[25] = [
                y("path", {
                  d: "M12 19V5M12 5L5 12M12 5L19 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ]))) : (k(), A("svg", Cm, p[26] || (p[26] = [
                y("path", {
                  d: "M5 12L3 21L21 12L3 3L5 12ZM5 12L13 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ])))
            ], 14, Sm)
          ])
        ]),
        y("div", {
          class: "powered-by-welcome",
          style: be(C(ve))
        }, p[27] || (p[27] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 6)) : te("", !0),
      Hn.value && Cs.value ? (k(), A("div", {
        key: 5,
        class: "landing-page-fullscreen",
        style: be(C(ne))
      }, [
        y("div", Rm, [
          y("div", Im, [
            y("h2", Lm, ee(Cs.value.heading), 1),
            y("div", Om, ee(Cs.value.content), 1)
          ]),
          y("div", Nm, [
            y("button", {
              class: "landing-page-button",
              onClick: Au
            }, ee(Jo.value), 1)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: be(C(ve))
        }, p[28] || (p[28] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 4)) : Wn.value && Et.value ? (k(), A("div", {
        key: 6,
        class: "form-fullscreen",
        style: be(C(ne))
      }, [
        y("div", Pm, [
          Et.value.title || Et.value.description ? (k(), A("div", Mm, [
            Et.value.title ? (k(), A("h2", Dm, ee(Et.value.title), 1)) : te("", !0),
            Et.value.description ? (k(), A("p", Fm, ee(Et.value.description), 1)) : te("", !0)
          ])) : te("", !0),
          y("div", $m, [
            (k(!0), A($e, null, wt(Et.value.fields, (u) => {
              var j, oe;
              return k(), A("div", {
                key: u.name,
                class: "form-field"
              }, [
                y("label", {
                  for: `fullscreen-form-${u.name}`,
                  class: "field-label"
                }, [
                  vn(ee(u.label) + " ", 1),
                  u.required ? (k(), A("span", Um, "*")) : te("", !0)
                ], 8, Bm),
                u.type === "text" || u.type === "email" || u.type === "tel" ? (k(), A("input", {
                  key: 0,
                  id: `fullscreen-form-${u.name}`,
                  type: u.type,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: mt.value[u.name] || "",
                  onInput: (J) => Mt(u.name, J.target.value),
                  onBlur: (J) => Mt(u.name, J.target.value),
                  class: Fe(["form-input", { error: _t.value[u.name] }]),
                  autocomplete: u.type === "email" ? "email" : u.type === "tel" ? "tel" : "off",
                  inputmode: u.type === "tel" ? "tel" : u.type === "email" ? "email" : "text"
                }, null, 42, zm)) : u.type === "number" ? (k(), A("input", {
                  key: 1,
                  id: `fullscreen-form-${u.name}`,
                  type: "number",
                  placeholder: u.placeholder || "",
                  required: u.required,
                  min: u.minLength,
                  max: u.maxLength,
                  value: mt.value[u.name] || "",
                  onInput: (J) => Mt(u.name, J.target.value),
                  class: Fe(["form-input", { error: _t.value[u.name] }])
                }, null, 42, qm)) : u.type === "textarea" ? (k(), A("textarea", {
                  key: 2,
                  id: `fullscreen-form-${u.name}`,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: mt.value[u.name] || "",
                  onInput: (J) => Mt(u.name, J.target.value),
                  class: Fe(["form-textarea", { error: _t.value[u.name] }]),
                  rows: "4"
                }, null, 42, Hm)) : u.type === "select" ? (k(), A("select", {
                  key: 3,
                  id: `fullscreen-form-${u.name}`,
                  required: u.required,
                  value: mt.value[u.name] || "",
                  onChange: (J) => Mt(u.name, J.target.value),
                  class: Fe(["form-select", { error: _t.value[u.name] }])
                }, [
                  y("option", jm, ee(u.placeholder || "Please select..."), 1),
                  (k(!0), A($e, null, wt((Array.isArray(u.options) ? u.options : ((j = u.options) == null ? void 0 : j.split(`
`)) || []).filter((J) => J.trim()), (J) => (k(), A("option", {
                    key: J,
                    value: J.trim()
                  }, ee(J.trim()), 9, Vm))), 128))
                ], 42, Wm)) : u.type === "checkbox" ? (k(), A("label", Km, [
                  y("input", {
                    id: `fullscreen-form-${u.name}`,
                    type: "checkbox",
                    required: u.required,
                    checked: mt.value[u.name] || !1,
                    onChange: (J) => Mt(u.name, J.target.checked),
                    class: "form-checkbox"
                  }, null, 40, Gm),
                  y("span", Ym, ee(u.label), 1)
                ])) : u.type === "radio" ? (k(), A("div", Xm, [
                  (k(!0), A($e, null, wt((Array.isArray(u.options) ? u.options : ((oe = u.options) == null ? void 0 : oe.split(`
`)) || []).filter((J) => J.trim()), (J) => (k(), A("label", {
                    key: J,
                    class: "radio-field"
                  }, [
                    y("input", {
                      type: "radio",
                      name: `fullscreen-form-${u.name}`,
                      value: J.trim(),
                      required: u.required,
                      checked: mt.value[u.name] === J.trim(),
                      onChange: (Pe) => Mt(u.name, J.trim()),
                      class: "form-radio"
                    }, null, 40, Zm),
                    y("span", Jm, ee(J.trim()), 1)
                  ]))), 128))
                ])) : te("", !0),
                _t.value[u.name] ? (k(), A("div", Qm, ee(_t.value[u.name]), 1)) : te("", !0)
              ]);
            }), 128))
          ]),
          y("div", e_, [
            y("button", {
              onClick: p[4] || (p[4] = () => {
                console.log("Submit button clicked!"), bu();
              }),
              disabled: bt.value,
              class: "submit-form-button",
              style: be(C(De))
            }, [
              bt.value ? (k(), A("span", n_, p[29] || (p[29] = [
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1)
              ]))) : (k(), A("span", s_, ee(Et.value.submit_button_text || "Submit"), 1))
            ], 12, t_)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: be(C(ve))
        }, p[30] || (p[30] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 4)) : !fa.value && ze.value && !Sr.value ? (k(), A("div", {
        key: 7,
        class: Fe(["chat-panel", { "ask-anything-chat": $t.value }]),
        style: be(C(ne))
      }, [
        $t.value ? te("", !0) : (k(), A("div", {
          key: 0,
          class: "chat-header",
          style: be(C(ft))
        }, [
          y("div", {
            class: "cm-header-sheen",
            style: be({ background: "linear-gradient(90deg, transparent, " + (C(s).accent_color || "#C9F24E") + ", transparent)" })
          }, null, 4),
          y("div", i_, [
            !jn.value && (yi.value || !C(it)) ? (k(), A("div", {
              key: 0,
              class: "header-orb",
              style: be(Is.value)
            }, null, 4)) : jn.value || C(it) ? (k(), A("img", {
              key: 1,
              src: jn.value || C(it),
              alt: C(R).human_agent_name || C(i),
              class: "header-avatar"
            }, null, 8, r_)) : te("", !0),
            y("div", o_, [
              y("h3", {
                style: be(C(ve))
              }, ee(C(R).human_agent_name || C(i)), 5),
              p[31] || (p[31] = y("div", { class: "status" }, [
                y("span", { class: "status-indicator online" }),
                y("span", { class: "status-text cm-presence" }, "Online · replies instantly")
              ], -1))
            ])
          ]),
          y("div", a_, [
            H.value ? (k(), A("button", {
              key: 0,
              type: "button",
              class: Fe(["header-call", { active: G.value }]),
              style: be(C(ve)),
              title: G.value ? "End voice call" : "Start voice call",
              "aria-label": G.value ? "End voice call" : "Start voice call",
              onClick: vt
            }, p[32] || (p[32] = [
              y("svg", {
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
                y("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" })
              ], -1)
            ]), 14, l_)) : te("", !0),
            ta.value ? (k(), A("button", {
              key: 1,
              type: "button",
              class: Fe(["header-new-chat", { armed: In.value }]),
              style: be(C(ve)),
              disabled: as.value,
              title: In.value ? "This ends the current chat — click again to confirm" : "Start a new chat",
              "aria-label": In.value ? "Confirm starting a new chat" : "Start a new chat",
              onClick: na,
              onBlur: _i
            }, [
              p[33] || (p[33] = y("svg", {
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
                y("path", { d: "M12 20h9" }),
                y("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" })
              ], -1)),
              In.value ? (k(), A("span", u_, "Click again to start a new chat")) : te("", !0)
            ], 46, c_)) : te("", !0),
            y("button", {
              type: "button",
              class: "header-minimize",
              style: be(C(ve)),
              title: "Minimize",
              "aria-label": "Minimize chat",
              onClick: Q
            }, p[34] || (p[34] = [
              y("svg", {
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
                y("path", { d: "M6 9l6 6 6-6" })
              ], -1)
            ]), 4)
          ])
        ], 4)),
        G.value ? (k(), A("div", {
          key: 1,
          class: "voice-call-strip",
          style: be(C(ve))
        }, [
          p[35] || (p[35] = y("span", { class: "voice-pulse" }, null, -1)),
          y("div", null, [
            y("strong", null, ee(X.value), 1),
            ce.value ? (k(), A("small", f_, ee(ce.value), 1)) : te("", !0)
          ]),
          y("button", {
            type: "button",
            onClick: Jt,
            "aria-label": "End voice call"
          }, "End")
        ], 4)) : te("", !0),
        $t.value ? (k(), A("div", {
          key: 2,
          class: "ask-anything-top",
          style: be(C(ft))
        }, [
          y("div", h_, [
            jn.value || C(it) ? (k(), A("img", {
              key: 0,
              src: jn.value || C(it),
              alt: C(R).human_agent_name || C(i),
              class: "header-avatar"
            }, null, 8, d_)) : te("", !0),
            y("div", p_, [
              y("h3", {
                style: be(C(ve))
              }, ee(C(i)), 5),
              y("p", {
                class: "ask-anything-subtitle",
                style: be(C(ve))
              }, ee(C(s).welcome_subtitle || "Ask me anything. I'm here to help."), 5)
            ])
          ])
        ], 4)) : te("", !0),
        C(_) ? (k(), A("div", g_, p[36] || (p[36] = [
          y("div", { class: "loading-spinner" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : te("", !0),
        Vn.value ? (k(), A("div", {
          key: 4,
          class: "cm-email-gate",
          style: be(C(ne))
        }, [
          y("div", {
            class: "cm-email-gate-orb",
            style: be(Is.value)
          }, null, 4),
          y("h3", m_, ee(C(s).welcome_title || "Before we start"), 1),
          p[37] || (p[37] = y("p", { class: "cm-email-gate-text" }, "Enter your email and we'll continue the chat.", -1)),
          On(y("input", {
            "onUpdate:modelValue": p[5] || (p[5] = (u) => rt.value = u),
            type: "email",
            inputmode: "email",
            autocomplete: "email",
            placeholder: "you@example.com",
            class: Fe(["cm-email-gate-input", { invalid: !!Ln.value }]),
            disabled: Ls.value,
            onKeyup: Pi(ca, ["enter"]),
            onInput: p[6] || (p[6] = (u) => Ln.value = "")
          }, null, 42, __), [
            [Xn, rt.value]
          ]),
          Ln.value ? (k(), A("p", y_, ee(Ln.value), 1)) : te("", !0),
          y("button", {
            type: "button",
            class: "cm-email-gate-btn",
            style: be(C(De)),
            disabled: Ls.value,
            onClick: ca
          }, ee(Ls.value ? "Please wait…" : "Continue to chat"), 13, v_)
        ], 4)) : te("", !0),
        On(y("div", {
          class: "chat-messages",
          ref_key: "messagesContainer",
          ref: Y
        }, [
          Ou.value ? (k(), A("div", b_, [
            y("div", w_, [
              yi.value || !C(it) ? (k(), A("div", {
                key: 0,
                class: "cm-welcome-orb",
                style: be(Is.value)
              }, null, 4)) : (k(), A("img", {
                key: 1,
                src: C(it),
                alt: C(i),
                class: "cm-welcome-avatar"
              }, null, 8, k_)),
              y("div", {
                class: "message-bubble cm-welcome-bubble",
                style: be(C(Se))
              }, ee(ia.value), 5)
            ])
          ])) : te("", !0),
          (k(!0), A($e, null, wt(C(l), (u, j) => {
            var oe, J, Pe, Ke, Le, Kn, _n, cs, da, pa, ga, ma, _a, ya, va, ba, wa, ka, xa;
            return k(), A("div", {
              key: j,
              class: Fe([
                "message",
                u.message_type === "bot" || u.message_type === "agent" ? "agent-message" : u.message_type === "system" ? "system-message" : u.message_type === "rating" ? "rating-message" : u.message_type === "form" ? "form-message" : u.message_type === "product" || u.shopify_output ? "product-message" : "user-message"
              ])
            }, [
              u.message_type === "bot" || u.message_type === "agent" ? (k(), A("div", x_, [
                jn.value ? (k(), A("img", {
                  key: 0,
                  src: jn.value,
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, A_)) : !yi.value && C(it) ? (k(), A("img", {
                  key: 1,
                  src: C(it),
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, T_)) : (k(), A("div", {
                  key: 2,
                  class: "cm-msg-avatar-orb",
                  style: be(Is.value)
                }, null, 4))
              ])) : te("", !0),
              y("div", S_, [
                y("div", {
                  class: "message-bubble",
                  style: be(u.message_type === "system" || u.message_type === "rating" || u.message_type === "form" || u.message_type === "product" || u.shopify_output ? {} : u.message_type === "user" ? C(De) : C(Se))
                }, [
                  u.message_type === "rating" ? (k(), A("div", E_, [
                    y("p", C_, "Rate the chat session that you had with " + ee(u.agent_name || C(R).human_agent_name || C(i) || "our agent"), 1),
                    y("div", {
                      class: Fe(["star-rating", { submitted: rn.value || u.isSubmitted }])
                    }, [
                      (k(), A($e, null, wt(5, (I) => y("button", {
                        key: I,
                        class: Fe(["star-button", {
                          warning: I <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) <= 3,
                          success: I <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) > 3,
                          selected: I <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating)
                        }]),
                        onMouseover: (Qt) => !u.isSubmitted && du(I),
                        onMouseleave: (Qt) => !u.isSubmitted && pu,
                        onClick: (Qt) => !u.isSubmitted && gu(I),
                        disabled: rn.value || u.isSubmitted
                      }, " ★ ", 42, R_)), 64))
                    ], 2),
                    u.showFeedback && !u.isSubmitted ? (k(), A("div", I_, [
                      y("div", L_, [
                        On(y("input", {
                          "onUpdate:modelValue": (I) => u.feedback = I,
                          placeholder: "Please share your feedback (optional)",
                          disabled: rn.value,
                          maxlength: "500",
                          class: "feedback-input"
                        }, null, 8, O_), [
                          [Xn, u.feedback]
                        ]),
                        y("div", N_, ee(((oe = u.feedback) == null ? void 0 : oe.length) || 0) + "/500", 1)
                      ]),
                      y("button", {
                        onClick: (I) => mu(u.session_id, sn.value, u.feedback),
                        disabled: rn.value || !sn.value,
                        class: "submit-rating-button",
                        style: be({ backgroundColor: C(s).accent_color || "var(--accent-solid)" })
                      }, ee(rn.value ? "Submitting..." : "Submit Rating"), 13, P_)
                    ])) : te("", !0),
                    u.isSubmitted && u.finalFeedback ? (k(), A("div", M_, [
                      y("div", D_, [
                        y("p", F_, ee(u.finalFeedback), 1)
                      ])
                    ])) : u.isSubmitted ? (k(), A("div", $_, " Thank you for your rating! ")) : te("", !0)
                  ])) : u.message_type === "form" ? (k(), A("div", B_, [
                    (Pe = (J = u.attributes) == null ? void 0 : J.form_data) != null && Pe.title || (Le = (Ke = u.attributes) == null ? void 0 : Ke.form_data) != null && Le.description ? (k(), A("div", U_, [
                      (_n = (Kn = u.attributes) == null ? void 0 : Kn.form_data) != null && _n.title ? (k(), A("h3", z_, ee(u.attributes.form_data.title), 1)) : te("", !0),
                      (da = (cs = u.attributes) == null ? void 0 : cs.form_data) != null && da.description ? (k(), A("p", q_, ee(u.attributes.form_data.description), 1)) : te("", !0)
                    ])) : te("", !0),
                    y("div", H_, [
                      (k(!0), A($e, null, wt((ga = (pa = u.attributes) == null ? void 0 : pa.form_data) == null ? void 0 : ga.fields, (I) => {
                        var Qt, Er;
                        return k(), A("div", {
                          key: I.name,
                          class: "form-field"
                        }, [
                          y("label", {
                            for: `form-${I.name}`,
                            class: "field-label"
                          }, [
                            vn(ee(I.label) + " ", 1),
                            I.required ? (k(), A("span", j_, "*")) : te("", !0)
                          ], 8, W_),
                          I.type === "text" || I.type === "email" || I.type === "tel" ? (k(), A("input", {
                            key: 0,
                            id: `form-${I.name}`,
                            type: I.type,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: mt.value[I.name] || "",
                            onInput: (qe) => Mt(I.name, qe.target.value),
                            onBlur: (qe) => Mt(I.name, qe.target.value),
                            class: Fe(["form-input", { error: _t.value[I.name] }]),
                            disabled: bt.value,
                            autocomplete: I.type === "email" ? "email" : I.type === "tel" ? "tel" : "off",
                            inputmode: I.type === "tel" ? "tel" : I.type === "email" ? "email" : "text"
                          }, null, 42, V_)) : I.type === "number" ? (k(), A("input", {
                            key: 1,
                            id: `form-${I.name}`,
                            type: "number",
                            placeholder: I.placeholder || "",
                            required: I.required,
                            min: I.min,
                            max: I.max,
                            value: mt.value[I.name] || "",
                            onInput: (qe) => Mt(I.name, qe.target.value),
                            class: Fe(["form-input", { error: _t.value[I.name] }]),
                            disabled: bt.value
                          }, null, 42, K_)) : I.type === "textarea" ? (k(), A("textarea", {
                            key: 2,
                            id: `form-${I.name}`,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: mt.value[I.name] || "",
                            onInput: (qe) => Mt(I.name, qe.target.value),
                            class: Fe(["form-textarea", { error: _t.value[I.name] }]),
                            disabled: bt.value,
                            rows: "3"
                          }, null, 42, G_)) : I.type === "select" ? (k(), A("select", {
                            key: 3,
                            id: `form-${I.name}`,
                            required: I.required,
                            value: mt.value[I.name] || "",
                            onChange: (qe) => Mt(I.name, qe.target.value),
                            class: Fe(["form-select", { error: _t.value[I.name] }]),
                            disabled: bt.value
                          }, [
                            y("option", X_, ee(I.placeholder || "Select an option"), 1),
                            (k(!0), A($e, null, wt((Array.isArray(I.options) ? I.options : ((Qt = I.options) == null ? void 0 : Qt.split(`
`)) || []).filter((qe) => qe.trim()), (qe) => (k(), A("option", {
                              key: qe.trim(),
                              value: qe.trim()
                            }, ee(qe.trim()), 9, Z_))), 128))
                          ], 42, Y_)) : I.type === "checkbox" ? (k(), A("div", J_, [
                            y("input", {
                              id: `form-${I.name}`,
                              type: "checkbox",
                              checked: mt.value[I.name] || !1,
                              onChange: (qe) => Mt(I.name, qe.target.checked),
                              class: "form-checkbox",
                              disabled: bt.value
                            }, null, 40, Q_),
                            y("label", {
                              for: `form-${I.name}`,
                              class: "checkbox-label"
                            }, ee(I.placeholder || I.label), 9, ey)
                          ])) : I.type === "radio" ? (k(), A("div", ty, [
                            (k(!0), A($e, null, wt((Array.isArray(I.options) ? I.options : ((Er = I.options) == null ? void 0 : Er.split(`
`)) || []).filter((qe) => qe.trim()), (qe) => (k(), A("div", {
                              key: qe.trim(),
                              class: "radio-option"
                            }, [
                              y("input", {
                                id: `form-${I.name}-${qe.trim()}`,
                                name: `form-${I.name}`,
                                type: "radio",
                                value: qe.trim(),
                                checked: mt.value[I.name] === qe.trim(),
                                onChange: (kv) => Mt(I.name, qe.trim()),
                                class: "form-radio",
                                disabled: bt.value
                              }, null, 40, ny),
                              y("label", {
                                for: `form-${I.name}-${qe.trim()}`,
                                class: "radio-label"
                              }, ee(qe.trim()), 9, sy)
                            ]))), 128))
                          ])) : te("", !0),
                          _t.value[I.name] ? (k(), A("div", iy, ee(_t.value[I.name]), 1)) : te("", !0)
                        ]);
                      }), 128))
                    ]),
                    y("div", ry, [
                      y("button", {
                        onClick: () => {
                          var I;
                          console.log("Regular form submit button clicked!"), yu((I = u.attributes) == null ? void 0 : I.form_data);
                        },
                        disabled: bt.value,
                        class: "form-submit-button",
                        style: be(C(De))
                      }, ee(bt.value ? "Submitting..." : ((_a = (ma = u.attributes) == null ? void 0 : ma.form_data) == null ? void 0 : _a.submit_button_text) || "Submit"), 13, oy)
                    ])
                  ])) : u.message_type === "user_input" ? (k(), A("div", ay, [
                    (ya = u.attributes) != null && ya.prompt_message && u.attributes.prompt_message.trim() ? (k(), A("div", ly, ee(u.attributes.prompt_message), 1)) : te("", !0),
                    u.isSubmitted ? (k(), A("div", hy, [
                      p[38] || (p[38] = y("strong", null, "Your input:", -1)),
                      vn(" " + ee(u.submittedValue) + " ", 1),
                      (va = u.attributes) != null && va.confirmation_message && u.attributes.confirmation_message.trim() ? (k(), A("div", dy, ee(u.attributes.confirmation_message), 1)) : te("", !0)
                    ])) : (k(), A("div", cy, [
                      On(y("textarea", {
                        "onUpdate:modelValue": (I) => u.userInputValue = I,
                        class: "user-input-textarea",
                        placeholder: "Type your message here...",
                        rows: "3",
                        onKeydown: [
                          Pi(Jn((I) => yr(u), ["ctrl"]), ["enter"]),
                          Pi(Jn((I) => yr(u), ["meta"]), ["enter"])
                        ]
                      }, null, 40, uy), [
                        [Xn, u.userInputValue]
                      ]),
                      y("button", {
                        class: "user-input-submit-button",
                        onClick: (I) => yr(u),
                        disabled: !u.userInputValue || !u.userInputValue.trim()
                      }, " Submit ", 8, fy)
                    ]))
                  ])) : u.shopify_output || u.message_type === "product" ? (k(), A("div", py, [
                    u.message ? (k(), A("div", {
                      key: 0,
                      innerHTML: C(Fi)(((wa = (ba = u.shopify_output) == null ? void 0 : ba.products) == null ? void 0 : wa.length) > 0 ? ku(u.message) : u.message),
                      class: "product-message-text"
                    }, null, 8, gy)) : te("", !0),
                    (ka = u.shopify_output) != null && ka.products && u.shopify_output.products.length > 0 ? (k(), A("div", my, [
                      p[40] || (p[40] = y("h3", { class: "carousel-title" }, "Products", -1)),
                      y("div", _y, [
                        (k(!0), A($e, null, wt(u.shopify_output.products, (I) => {
                          var Qt;
                          return k(), A("div", {
                            key: I.id,
                            class: "product-card-compact carousel-item"
                          }, [
                            (Qt = I.image) != null && Qt.src ? (k(), A("div", yy, [
                              y("img", {
                                src: I.image.src,
                                alt: I.title,
                                class: "product-thumbnail"
                              }, null, 8, vy)
                            ])) : te("", !0),
                            y("div", by, [
                              y("div", wy, [
                                y("div", ky, ee(I.title), 1),
                                I.variant_title && I.variant_title !== "Default Title" ? (k(), A("div", xy, ee(I.variant_title), 1)) : te("", !0),
                                y("div", Ay, ee(I.price_formatted || C(a)(I.price, I.currency)), 1)
                              ]),
                              y("div", Ty, [
                                y("button", {
                                  class: "view-details-button-compact",
                                  onClick: (Er) => {
                                    var qe;
                                    return wu(I, (qe = u.shopify_output) == null ? void 0 : qe.shop_domain);
                                  }
                                }, p[39] || (p[39] = [
                                  vn(" View product ", -1),
                                  y("span", { class: "external-link-icon" }, "↗", -1)
                                ]), 8, Sy)
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])) : !u.message && ((xa = u.shopify_output) != null && xa.products) && u.shopify_output.products.length === 0 ? (k(), A("div", Ey, p[41] || (p[41] = [
                      y("p", null, "No products found.", -1)
                    ]))) : !u.message && u.shopify_output && !u.shopify_output.products ? (k(), A("div", Cy, p[42] || (p[42] = [
                      y("p", null, "No products to display.", -1)
                    ]))) : te("", !0)
                  ])) : (k(), A($e, { key: 4 }, [
                    C(ke)(j) ? (k(), A("div", {
                      key: 0,
                      class: "message-streaming",
                      innerHTML: C(Fi)(C(st)(j, u.message))
                    }, null, 8, Ry)) : (k(), A("div", {
                      key: 1,
                      innerHTML: C(Fi)(u.message)
                    }, null, 8, Iy)),
                    u.attachments && u.attachments.length > 0 ? (k(), A("div", Ly, [
                      (k(!0), A($e, null, wt(u.attachments, (I) => (k(), A("div", {
                        key: I.id,
                        class: "attachment-item"
                      }, [
                        C(di)(I.content_type) ? (k(), A("div", Oy, [
                          y("img", {
                            src: C(ss)(I.file_url),
                            alt: I.filename,
                            class: "attachment-image",
                            onClick: Jn((Qt) => C(rs)({ url: I.file_url, filename: I.filename, type: I.content_type, file_url: C(ss)(I.file_url), size: void 0 }), ["stop"]),
                            style: { cursor: "pointer" }
                          }, null, 8, Ny),
                          y("div", Py, [
                            y("a", {
                              href: C(ss)(I.file_url),
                              target: "_blank",
                              class: "attachment-link"
                            }, [
                              p[43] || (p[43] = y("svg", {
                                width: "14",
                                height: "14",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                "stroke-width": "2",
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round"
                              }, [
                                y("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                                y("polyline", { points: "7 10 12 15 17 10" }),
                                y("line", {
                                  x1: "12",
                                  y1: "15",
                                  x2: "12",
                                  y2: "3"
                                })
                              ], -1)),
                              vn(" " + ee(I.filename) + " ", 1),
                              y("span", Dy, "(" + ee(C(ns)(I.file_size)) + ")", 1)
                            ], 8, My)
                          ])
                        ])) : (k(), A("a", {
                          key: 1,
                          href: C(ss)(I.file_url),
                          target: "_blank",
                          class: "attachment-link"
                        }, [
                          p[44] || (p[44] = y("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            "stroke-width": "2",
                            "stroke-linecap": "round",
                            "stroke-linejoin": "round"
                          }, [
                            y("path", { d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" })
                          ], -1)),
                          vn(" " + ee(I.filename) + " ", 1),
                          y("span", $y, "(" + ee(C(ns)(I.file_size)) + ")", 1)
                        ], 8, Fy))
                      ]))), 128))
                    ])) : te("", !0)
                  ], 64))
                ], 4),
                vi.value && (u.message_type === "bot" || u.message_type === "agent") && u.sources && u.sources.length ? (k(), A("div", By, [
                  p[45] || (p[45] = y("span", { class: "citation-label" }, "Sources", -1)),
                  (k(!0), A($e, null, wt(u.sources, (I, Qt) => (k(), A("span", {
                    key: Qt,
                    class: "citation-chip",
                    title: aa(I)
                  }, ee(kr(I)), 9, Uy))), 128))
                ])) : te("", !0),
                y("div", zy, [
                  u.message_type === "user" ? (k(), A("span", qy, " You ")) : te("", !0)
                ])
              ])
            ], 2);
          }), 128)),
          C(d) ? (k(), A("div", {
            key: 1,
            class: Fe(["typing-indicator", { "reading-indicator": vi.value }])
          }, [
            vi.value ? (k(), A($e, { key: 0 }, [
              p[46] || (p[46] = y("div", {
                class: "reading-bars",
                "aria-hidden": "true"
              }, [
                y("span"),
                y("span"),
                y("span")
              ], -1)),
              p[47] || (p[47] = y("span", { class: "reading-label" }, "reading knowledge base", -1))
            ], 64)) : (k(), A("div", {
              key: 1,
              class: "cm-typing-bubble",
              style: be(C(Se))
            }, p[48] || (p[48] = [
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1)
            ]), 4))
          ], 2)) : te("", !0)
        ], 512), [
          [qh, !Vn.value]
        ]),
        Nu.value ? (k(), A("div", Hy, [
          (k(!0), A($e, null, wt(br.value, (u) => (k(), A("button", {
            key: u,
            type: "button",
            class: "cm-quick-action",
            disabled: !Xt.value,
            onClick: (j) => U(u)
          }, ee(u), 9, Wy))), 128))
        ])) : te("", !0),
        !Rs.value && !Vn.value ? (k(), A("div", {
          key: 6,
          class: Fe(["chat-input", { "ask-anything-input": $t.value }])
        }, [
          y("input", {
            ref_key: "fileInputRef",
            ref: Gt,
            type: "file",
            accept: mv,
            multiple: "",
            style: { display: "none" },
            onChange: p[7] || (p[7] = //@ts-ignore
            (...u) => C(mn) && C(mn)(...u))
          }, null, 544),
          C(zt).length > 0 ? (k(), A("div", jy, [
            (k(!0), A($e, null, wt(C(zt), (u, j) => (k(), A("div", {
              key: j,
              class: "file-preview-widget"
            }, [
              y("div", Vy, [
                C(Ss)(u.type) ? (k(), A("img", {
                  key: 0,
                  src: C(Ft)(u),
                  alt: u.filename,
                  class: "file-preview-image-widget",
                  onClick: Jn((oe) => C(rs)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, null, 8, Ky)) : (k(), A("div", {
                  key: 1,
                  class: "file-preview-icon-widget",
                  onClick: Jn((oe) => C(rs)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, p[49] || (p[49] = [
                  y("svg", {
                    width: "20",
                    height: "20",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    "stroke-width": "2"
                  }, [
                    y("path", { d: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" }),
                    y("polyline", { points: "13 2 13 9 20 9" })
                  ], -1)
                ]), 8, Gy))
              ]),
              y("div", Yy, [
                y("div", Xy, ee(u.filename), 1),
                y("div", Zy, ee(C(ns)(u.size)), 1)
              ]),
              y("button", {
                type: "button",
                class: "file-preview-remove-widget",
                onClick: (oe) => C(Yt)(j),
                title: "Remove file"
              }, " × ", 8, Jy)
            ]))), 128))
          ])) : te("", !0),
          Qo.value ? (k(), A("div", Qy, p[50] || (p[50] = [
            y("div", { class: "upload-spinner-widget" }, null, -1),
            y("span", { class: "upload-text-widget" }, "Uploading files...", -1)
          ]))) : te("", !0),
          y("div", ev, [
            On(y("input", {
              "onUpdate:modelValue": p[8] || (p[8] = (u) => ye.value = u),
              type: "text",
              placeholder: ie.value,
              onKeypress: Es,
              onInput: pt,
              onChange: pt,
              onPaste: p[9] || (p[9] = //@ts-ignore
              (...u) => C(As) && C(As)(...u)),
              onDrop: p[10] || (p[10] = //@ts-ignore
              (...u) => C(ks) && C(ks)(...u)),
              onDragover: p[11] || (p[11] = //@ts-ignore
              (...u) => C(xs) && C(xs)(...u)),
              onDragleave: p[12] || (p[12] = //@ts-ignore
              (...u) => C(is) && C(is)(...u)),
              disabled: !Xt.value,
              class: Fe({ disabled: !Xt.value, "ask-anything-field": $t.value })
            }, null, 42, tv), [
              [Xn, ye.value]
            ]),
            xu.value ? (k(), A("button", {
              key: 0,
              type: "button",
              class: "attach-button",
              disabled: Qo.value,
              onClick: p[13] || (p[13] = //@ts-ignore
              (...u) => C(Ts) && C(Ts)(...u)),
              title: `Attach files (${C(zt).length}/${Al} used) or paste screenshots`
            }, p[51] || (p[51] = [
              y("svg", {
                width: "22",
                height: "22",
                viewBox: "0 0 24 24",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                y("path", {
                  d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48",
                  stroke: "currentColor",
                  "stroke-width": "2.2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ], -1),
              y("span", { class: "attach-button-glow" }, null, -1)
            ]), 8, nv)) : te("", !0),
            y("button", {
              class: Fe(["send-button", { "ask-anything-send": $t.value }]),
              style: be(C(De)),
              onClick: b,
              disabled: !ye.value.trim() && C(zt).length === 0 || !Xt.value
            }, p[52] || (p[52] = [
              y("svg", {
                width: "20",
                height: "20",
                viewBox: "0 0 24 24",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg"
              }, [
                y("path", {
                  d: "M12 19V5M5 12l7-7 7 7",
                  stroke: "currentColor",
                  "stroke-width": "2.2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
              ], -1)
            ]), 14, sv)
          ])
        ], 2)) : Rs.value && !Vn.value ? (k(), A("div", iv, [
          y("div", rv, [
            p[53] || (p[53] = y("p", { class: "ended-text" }, "This chat has ended.", -1)),
            y("button", {
              class: "start-new-conversation-button",
              style: be(C(De)),
              onClick: Cu
            }, " Click here to start a new conversation ", 4)
          ])
        ])) : te("", !0),
        oa.value ? (k(), A("div", {
          key: 8,
          class: "ai-disclaimer",
          style: be(C(ve))
        }, ee(C(dl)), 5)) : te("", !0),
        y("div", {
          class: "powered-by",
          style: be(C(ve))
        }, p[54] || (p[54] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Growmiq mini")
          ], -1)
        ]), 4)
      ], 6)) : te("", !0),
      Zo.value ? (k(), A("div", ov, [
        y("div", av, [
          p[55] || (p[55] = y("h3", null, "Rate your conversation", -1)),
          y("div", lv, [
            (k(), A($e, null, wt(5, (u) => y("button", {
              key: u,
              onClick: (j) => gi.value = u,
              class: Fe([{ active: u <= gi.value }, "star-button"])
            }, " ★ ", 10, cv)), 64))
          ]),
          On(y("textarea", {
            "onUpdate:modelValue": p[14] || (p[14] = (u) => mr.value = u),
            placeholder: "Additional feedback (optional)",
            class: "rating-feedback"
          }, null, 512), [
            [Xn, mr.value]
          ]),
          y("div", uv, [
            y("button", {
              onClick: p[15] || (p[15] = (u) => c.submitRating(gi.value, mr.value)),
              disabled: !gi.value,
              class: "submit-button",
              style: be(C(De))
            }, " Submit ", 12, fv),
            y("button", {
              onClick: p[16] || (p[16] = (u) => Zo.value = !1),
              class: "skip-rating"
            }, " Skip ")
          ])
        ])
      ])) : te("", !0),
      C(hi) ? (k(), A("div", {
        key: 9,
        class: "preview-modal-overlay",
        onClick: p[19] || (p[19] = //@ts-ignore
        (...u) => C(qn) && C(qn)(...u))
      }, [
        y("div", {
          class: "preview-modal-content",
          onClick: p[18] || (p[18] = Jn(() => {
          }, ["stop"]))
        }, [
          y("button", {
            class: "preview-modal-close",
            onClick: p[17] || (p[17] = //@ts-ignore
            (...u) => C(qn) && C(qn)(...u))
          }, "×"),
          C(gn) && C(Ss)(C(gn).type) ? (k(), A("div", hv, [
            y("img", {
              src: C(Ft)(C(gn)),
              alt: C(gn).filename,
              class: "preview-modal-image"
            }, null, 8, dv),
            y("div", pv, ee(C(gn).filename), 1)
          ])) : te("", !0)
        ])
      ])) : te("", !0)
    ], 6)) : (k(), A("div", gv));
  }
}), yv = /* @__PURE__ */ Vc(_v, [["__scopeId", "data-v-8e3e76f8"]]);
window.process || (window.process = { env: { NODE_ENV: "production" } });
const Ht = window.__INITIAL_DATA__, au = new URL(window.location.href), lu = au.searchParams.get("preview") === "true", cu = (e) => {
  const t = au.searchParams.get(e);
  if (!(!t || t === "undefined" || t.trim() === ""))
    return t;
}, vv = lu ? cu("widget_id") || (Ht == null ? void 0 : Ht.widgetId) || void 0 : (Ht == null ? void 0 : Ht.widgetId) || void 0, bv = lu ? (Ht == null ? void 0 : Ht.initialToken) || cu("token") || void 0 : (Ht == null ? void 0 : Ht.initialToken) || void 0, wv = ld(yv, {
  widgetId: vv,
  token: bv || void 0,
  initialAuthError: null
  // Let backend determine if auth is required
});
wv.mount("#app");
