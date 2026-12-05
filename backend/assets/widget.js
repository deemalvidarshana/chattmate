var Vu = Object.defineProperty;
var Ku = (e, t, n) => t in e ? Vu(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Je = (e, t, n) => Ku(e, typeof t != "symbol" ? t + "" : t, n);
/**
* @vue/shared v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function bo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Qe = {}, ds = [], cn = () => {
}, Gu = () => !1, tr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), wo = (e) => e.startsWith("onUpdate:"), St = Object.assign, ko = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Yu = Object.prototype.hasOwnProperty, Ke = (e, t) => Yu.call(e, t), de = Array.isArray, ps = (e) => nr(e) === "[object Map]", Cl = (e) => nr(e) === "[object Set]", me = (e) => typeof e == "function", dt = (e) => typeof e == "string", Bn = (e) => typeof e == "symbol", ot = (e) => e !== null && typeof e == "object", Rl = (e) => (ot(e) || me(e)) && me(e.then) && me(e.catch), Il = Object.prototype.toString, nr = (e) => Il.call(e), Xu = (e) => nr(e).slice(8, -1), Ll = (e) => nr(e) === "[object Object]", xo = (e) => dt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Ks = /* @__PURE__ */ bo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), sr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Zu = /-(\w)/g, Dn = sr(
  (e) => e.replace(Zu, (t, n) => n ? n.toUpperCase() : "")
), Ju = /\B([A-Z])/g, Un = sr(
  (e) => e.replace(Ju, "-$1").toLowerCase()
), Ol = sr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Rr = sr(
  (e) => e ? `on${Ol(e)}` : ""
), Pn = (e, t) => !Object.is(e, t), Ii = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Xr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Zr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ea;
const ir = () => Ea || (Ea = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function we(e) {
  if (de(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = dt(s) ? nf(s) : we(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (dt(e) || ot(e))
    return e;
}
const Qu = /;(?![^(]*\))/g, ef = /:([^]+)/, tf = /\/\*[^]*?\*\//g;
function nf(e) {
  const t = {};
  return e.replace(tf, "").split(Qu).forEach((n) => {
    if (n) {
      const s = n.split(ef);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function $e(e) {
  let t = "";
  if (dt(e))
    t = e;
  else if (de(e))
    for (let n = 0; n < e.length; n++) {
      const s = $e(e[n]);
      s && (t += s + " ");
    }
  else if (ot(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const sf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", rf = /* @__PURE__ */ bo(sf);
function Nl(e) {
  return !!e || e === "";
}
const Pl = (e) => !!(e && e.__v_isRef === !0), te = (e) => dt(e) ? e : e == null ? "" : de(e) || ot(e) && (e.toString === Il || !me(e.toString)) ? Pl(e) ? te(e.value) : JSON.stringify(e, Ml, 2) : String(e), Ml = (e, t) => Pl(t) ? Ml(e, t.value) : ps(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Ir(s, r) + " =>"] = i, n),
    {}
  )
} : Cl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ir(n))
} : Bn(t) ? Ir(t) : ot(t) && !de(t) && !Ll(t) ? String(t) : t, Ir = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Bn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ft;
class of {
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
function af() {
  return Ft;
}
let tt;
const Lr = /* @__PURE__ */ new WeakSet();
class Dl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ft && Ft.active && Ft.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Lr.has(this) && (Lr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || $l(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ca(this), Bl(this);
    const t = tt, n = tn;
    tt = this, tn = !0;
    try {
      return this.fn();
    } finally {
      Ul(this), tt = t, tn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        So(t);
      this.deps = this.depsTail = void 0, Ca(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Lr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Jr(this) && this.run();
  }
  get dirty() {
    return Jr(this);
  }
}
let Fl = 0, Gs, Ys;
function $l(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Ys, Ys = e;
    return;
  }
  e.next = Gs, Gs = e;
}
function To() {
  Fl++;
}
function Ao() {
  if (--Fl > 0)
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
function Bl(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ul(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), So(s), lf(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Jr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (zl(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function zl(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ti) || (e.globalVersion = ti, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Jr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = tt, s = tn;
  tt = e, tn = !0;
  try {
    Bl(e);
    const i = e.fn(e._value);
    (t.version === 0 || Pn(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    tt = n, tn = s, Ul(e), e.flags &= -3;
  }
}
function So(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      So(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function lf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let tn = !0;
const ql = [];
function xn() {
  ql.push(tn), tn = !1;
}
function Tn() {
  const e = ql.pop();
  tn = e === void 0 ? !0 : e;
}
function Ca(e) {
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
class cf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Eo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!tt || !tn || tt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== tt)
      n = this.activeLink = new cf(tt, this), tt.deps ? (n.prevDep = tt.depsTail, tt.depsTail.nextDep = n, tt.depsTail = n) : tt.deps = tt.depsTail = n, Hl(n);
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
    To();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      Ao();
    }
  }
}
function Hl(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Hl(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Qr = /* @__PURE__ */ new WeakMap(), es = Symbol(
  ""
), eo = Symbol(
  ""
), ni = Symbol(
  ""
);
function Tt(e, t, n) {
  if (tn && tt) {
    let s = Qr.get(e);
    s || Qr.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new Eo()), i.map = s, i.key = n), i.track();
  }
}
function vn(e, t, n, s, i, r) {
  const o = Qr.get(e);
  if (!o) {
    ti++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (To(), t === "clear")
    o.forEach(a);
  else {
    const l = de(e), d = l && xo(n);
    if (l && n === "length") {
      const f = Number(s);
      o.forEach((w, _) => {
        (_ === "length" || _ === ni || !Bn(_) && _ >= f) && a(w);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), d && a(o.get(ni)), t) {
        case "add":
          l ? d && a(o.get("length")) : (a(o.get(es)), ps(e) && a(o.get(eo)));
          break;
        case "delete":
          l || (a(o.get(es)), ps(e) && a(o.get(eo)));
          break;
        case "set":
          ps(e) && a(o.get(es));
          break;
      }
  }
  Ao();
}
function us(e) {
  const t = Ve(e);
  return t === e ? t : (Tt(t, "iterate", ni), Gt(e) ? t : t.map(kt));
}
function rr(e) {
  return Tt(e = Ve(e), "iterate", ni), e;
}
const uf = {
  __proto__: null,
  [Symbol.iterator]() {
    return Or(this, Symbol.iterator, kt);
  },
  concat(...e) {
    return us(this).concat(
      ...e.map((t) => de(t) ? us(t) : t)
    );
  },
  entries() {
    return Or(this, "entries", (e) => (e[1] = kt(e[1]), e));
  },
  every(e, t) {
    return gn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return gn(this, "filter", e, t, (n) => n.map(kt), arguments);
  },
  find(e, t) {
    return gn(this, "find", e, t, kt, arguments);
  },
  findIndex(e, t) {
    return gn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return gn(this, "findLast", e, t, kt, arguments);
  },
  findLastIndex(e, t) {
    return gn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return gn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Nr(this, "includes", e);
  },
  indexOf(...e) {
    return Nr(this, "indexOf", e);
  },
  join(e) {
    return us(this).join(e);
  },
  // keys() iterator only reads `length`, no optimisation required
  lastIndexOf(...e) {
    return Nr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return gn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ls(this, "pop");
  },
  push(...e) {
    return Ls(this, "push", e);
  },
  reduce(e, ...t) {
    return Ra(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ra(this, "reduceRight", e, t);
  },
  shift() {
    return Ls(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return gn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ls(this, "splice", e);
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
    return Ls(this, "unshift", e);
  },
  values() {
    return Or(this, "values", kt);
  }
};
function Or(e, t, n) {
  const s = rr(e), i = s[t]();
  return s !== e && !Gt(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.value && (r.value = n(r.value)), r;
  }), i;
}
const ff = Array.prototype;
function gn(e, t, n, s, i, r) {
  const o = rr(e), a = o !== e && !Gt(e), l = o[t];
  if (l !== ff[t]) {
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
function Ra(e, t, n, s) {
  const i = rr(e);
  let r = n;
  return i !== e && (Gt(e) ? n.length > 3 && (r = function(o, a, l) {
    return n.call(this, o, a, l, e);
  }) : r = function(o, a, l) {
    return n.call(this, o, kt(a), l, e);
  }), i[t](r, ...s);
}
function Nr(e, t, n) {
  const s = Ve(e);
  Tt(s, "iterate", ni);
  const i = s[t](...n);
  return (i === -1 || i === !1) && Io(n[0]) ? (n[0] = Ve(n[0]), s[t](...n)) : i;
}
function Ls(e, t, n = []) {
  xn(), To();
  const s = Ve(e)[t].apply(e, n);
  return Ao(), Tn(), s;
}
const hf = /* @__PURE__ */ bo("__proto__,__v_isRef,__isVue"), Wl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Bn)
);
function df(e) {
  Bn(e) || (e = String(e));
  const t = Ve(this);
  return Tt(t, "has", e), t.hasOwnProperty(e);
}
class jl {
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
      return s === (i ? r ? xf : Yl : r ? Gl : Kl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = de(t);
    if (!i) {
      let l;
      if (o && (l = uf[n]))
        return l;
      if (n === "hasOwnProperty")
        return df;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      At(t) ? t : s
    );
    return (Bn(n) ? Wl.has(n) : hf(n)) || (i || Tt(t, "get", n), r) ? a : At(a) ? o && xo(n) ? a : a.value : ot(a) ? i ? Xl(a) : or(a) : a;
  }
}
class Vl extends jl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    if (!this._isShallow) {
      const l = Fn(r);
      if (!Gt(s) && !Fn(s) && (r = Ve(r), s = Ve(s)), !de(t) && At(r) && !At(s))
        return l ? !1 : (r.value = s, !0);
    }
    const o = de(t) && xo(n) ? Number(n) < t.length : Ke(t, n), a = Reflect.set(
      t,
      n,
      s,
      At(t) ? t : i
    );
    return t === Ve(i) && (o ? Pn(s, r) && vn(t, "set", n, s) : vn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = Ke(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && vn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Bn(n) || !Wl.has(n)) && Tt(t, "has", n), s;
  }
  ownKeys(t) {
    return Tt(
      t,
      "iterate",
      de(t) ? "length" : es
    ), Reflect.ownKeys(t);
  }
}
class pf extends jl {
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
const gf = /* @__PURE__ */ new Vl(), mf = /* @__PURE__ */ new pf(), _f = /* @__PURE__ */ new Vl(!0);
const to = (e) => e, ki = (e) => Reflect.getPrototypeOf(e);
function yf(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = Ve(i), o = ps(r), a = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = i[e](...s), f = n ? to : t ? Wi : kt;
    return !t && Tt(
      r,
      "iterate",
      l ? eo : es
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
function xi(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function vf(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = Ve(r), a = Ve(i);
      e || (Pn(i, a) && Tt(o, "get", i), Tt(o, "get", a));
      const { has: l } = ki(o), d = t ? to : e ? Wi : kt;
      if (l.call(o, i))
        return d(r.get(i));
      if (l.call(o, a))
        return d(r.get(a));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Tt(Ve(i), "iterate", es), Reflect.get(i, "size", i);
    },
    has(i) {
      const r = this.__v_raw, o = Ve(r), a = Ve(i);
      return e || (Pn(i, a) && Tt(o, "has", i), Tt(o, "has", a)), i === a ? r.has(i) : r.has(i) || r.has(a);
    },
    forEach(i, r) {
      const o = this, a = o.__v_raw, l = Ve(a), d = t ? to : e ? Wi : kt;
      return !e && Tt(l, "iterate", es), a.forEach((f, w) => i.call(r, d(f), d(w), o));
    }
  };
  return St(
    n,
    e ? {
      add: xi("add"),
      set: xi("set"),
      delete: xi("delete"),
      clear: xi("clear")
    } : {
      add(i) {
        !t && !Gt(i) && !Fn(i) && (i = Ve(i));
        const r = Ve(this);
        return ki(r).has.call(r, i) || (r.add(i), vn(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Gt(r) && !Fn(r) && (r = Ve(r));
        const o = Ve(this), { has: a, get: l } = ki(o);
        let d = a.call(o, i);
        d || (i = Ve(i), d = a.call(o, i));
        const f = l.call(o, i);
        return o.set(i, r), d ? Pn(r, f) && vn(o, "set", i, r) : vn(o, "add", i, r), this;
      },
      delete(i) {
        const r = Ve(this), { has: o, get: a } = ki(r);
        let l = o.call(r, i);
        l || (i = Ve(i), l = o.call(r, i)), a && a.call(r, i);
        const d = r.delete(i);
        return l && vn(r, "delete", i, void 0), d;
      },
      clear() {
        const i = Ve(this), r = i.size !== 0, o = i.clear();
        return r && vn(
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
    n[i] = yf(i, e, t);
  }), n;
}
function Co(e, t) {
  const n = vf(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    Ke(n, i) && i in s ? n : s,
    i,
    r
  );
}
const bf = {
  get: /* @__PURE__ */ Co(!1, !1)
}, wf = {
  get: /* @__PURE__ */ Co(!1, !0)
}, kf = {
  get: /* @__PURE__ */ Co(!0, !1)
};
const Kl = /* @__PURE__ */ new WeakMap(), Gl = /* @__PURE__ */ new WeakMap(), Yl = /* @__PURE__ */ new WeakMap(), xf = /* @__PURE__ */ new WeakMap();
function Tf(e) {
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
function Af(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Tf(Xu(e));
}
function or(e) {
  return Fn(e) ? e : Ro(
    e,
    !1,
    gf,
    bf,
    Kl
  );
}
function Sf(e) {
  return Ro(
    e,
    !1,
    _f,
    wf,
    Gl
  );
}
function Xl(e) {
  return Ro(
    e,
    !0,
    mf,
    kf,
    Yl
  );
}
function Ro(e, t, n, s, i) {
  if (!ot(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Af(e);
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
  return Fn(e) ? gs(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Fn(e) {
  return !!(e && e.__v_isReadonly);
}
function Gt(e) {
  return !!(e && e.__v_isShallow);
}
function Io(e) {
  return e ? !!e.__v_raw : !1;
}
function Ve(e) {
  const t = e && e.__v_raw;
  return t ? Ve(t) : e;
}
function Ef(e) {
  return !Ke(e, "__v_skip") && Object.isExtensible(e) && Xr(e, "__v_skip", !0), e;
}
const kt = (e) => ot(e) ? or(e) : e, Wi = (e) => ot(e) ? Xl(e) : e;
function At(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function re(e) {
  return Cf(e, !1);
}
function Cf(e, t) {
  return At(e) ? e : new Rf(e, t);
}
class Rf {
  constructor(t, n) {
    this.dep = new Eo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ve(t), this._value = n ? t : kt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Gt(t) || Fn(t);
    t = s ? t : Ve(t), Pn(t, n) && (this._rawValue = t, this._value = s ? t : kt(t), this.dep.trigger());
  }
}
function E(e) {
  return At(e) ? e.value : e;
}
const If = {
  get: (e, t, n) => t === "__v_raw" ? e : E(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return At(i) && !At(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Zl(e) {
  return gs(e) ? e : new Proxy(e, If);
}
class Lf {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Eo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ti - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    tt !== this)
      return $l(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return zl(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Of(e, t, n = !1) {
  let s, i;
  return me(e) ? s = e : (s = e.get, i = e.set), new Lf(s, i, n);
}
const Ti = {}, ji = /* @__PURE__ */ new WeakMap();
let Jn;
function Nf(e, t = !1, n = Jn) {
  if (n) {
    let s = ji.get(n);
    s || ji.set(n, s = []), s.push(e);
  }
}
function Pf(e, t, n = Qe) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: a, call: l } = n, d = (S) => i ? S : Gt(S) || i === !1 || i === 0 ? bn(S, 1) : bn(S);
  let f, w, _, M, D = !1, Y = !1;
  if (At(e) ? (w = () => e.value, D = Gt(e)) : gs(e) ? (w = () => d(e), D = !0) : de(e) ? (Y = !0, D = e.some((S) => gs(S) || Gt(S)), w = () => e.map((S) => {
    if (At(S))
      return S.value;
    if (gs(S))
      return d(S);
    if (me(S))
      return l ? l(S, 2) : S();
  })) : me(e) ? t ? w = l ? () => l(e, 2) : e : w = () => {
    if (_) {
      xn();
      try {
        _();
      } finally {
        Tn();
      }
    }
    const S = Jn;
    Jn = f;
    try {
      return l ? l(e, 3, [M]) : e(M);
    } finally {
      Jn = S;
    }
  } : w = cn, t && i) {
    const S = w, R = i === !0 ? 1 / 0 : i;
    w = () => bn(S(), R);
  }
  const Me = af(), he = () => {
    f.stop(), Me && Me.active && ko(Me.effects, f);
  };
  if (r && t) {
    const S = t;
    t = (...R) => {
      S(...R), he();
    };
  }
  let ge = Y ? new Array(e.length).fill(Ti) : Ti;
  const ke = (S) => {
    if (!(!(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const R = f.run();
        if (i || D || (Y ? R.some((K, X) => Pn(K, ge[X])) : Pn(R, ge))) {
          _ && _();
          const K = Jn;
          Jn = f;
          try {
            const X = [
              R,
              // pass undefined as the old value when it's changed for the first time
              ge === Ti ? void 0 : Y && ge[0] === Ti ? [] : ge,
              M
            ];
            ge = R, l ? l(t, 3, X) : (
              // @ts-expect-error
              t(...X)
            );
          } finally {
            Jn = K;
          }
        }
      } else
        f.run();
  };
  return a && a(ke), f = new Dl(w), f.scheduler = o ? () => o(ke, !1) : ke, M = (S) => Nf(S, !1, f), _ = f.onStop = () => {
    const S = ji.get(f);
    if (S) {
      if (l)
        l(S, 4);
      else
        for (const R of S) R();
      ji.delete(f);
    }
  }, t ? s ? ke(!0) : ge = f.run() : o ? o(ke.bind(null, !0), !0) : f.run(), he.pause = f.pause.bind(f), he.resume = f.resume.bind(f), he.stop = he, he;
}
function bn(e, t = 1 / 0, n) {
  if (t <= 0 || !ot(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Set(), n.has(e)))
    return e;
  if (n.add(e), t--, At(e))
    bn(e.value, t, n);
  else if (de(e))
    for (let s = 0; s < e.length; s++)
      bn(e[s], t, n);
  else if (Cl(e) || ps(e))
    e.forEach((s) => {
      bn(s, t, n);
    });
  else if (Ll(e)) {
    for (const s in e)
      bn(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && bn(e[s], t, n);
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
    ar(i, t, n);
  }
}
function hn(e, t, n, s) {
  if (me(e)) {
    const i = ai(e, t, n, s);
    return i && Rl(i) && i.catch((r) => {
      ar(r, t, n);
    }), i;
  }
  if (de(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(hn(e[r], t, n, s));
    return i;
  }
}
function ar(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = t && t.appContext.config || Qe;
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
      xn(), ai(r, null, 10, [
        e,
        l,
        d
      ]), Tn();
      return;
    }
  }
  Mf(e, n, i, s, o);
}
function Mf(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const It = [];
let an = -1;
const ms = [];
let On = null, fs = 0;
const Jl = /* @__PURE__ */ Promise.resolve();
let Vi = null;
function _s(e) {
  const t = Vi || Jl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Df(e) {
  let t = an + 1, n = It.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = It[s], r = si(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Lo(e) {
  if (!(e.flags & 1)) {
    const t = si(e), n = It[It.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= si(n) ? It.push(e) : It.splice(Df(t), 0, e), e.flags |= 1, Ql();
  }
}
function Ql() {
  Vi || (Vi = Jl.then(tc));
}
function Ff(e) {
  de(e) ? ms.push(...e) : On && e.id === -1 ? On.splice(fs + 1, 0, e) : e.flags & 1 || (ms.push(e), e.flags |= 1), Ql();
}
function Ia(e, t, n = an + 1) {
  for (; n < It.length; n++) {
    const s = It[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      It.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function ec(e) {
  if (ms.length) {
    const t = [...new Set(ms)].sort(
      (n, s) => si(n) - si(s)
    );
    if (ms.length = 0, On) {
      On.push(...t);
      return;
    }
    for (On = t, fs = 0; fs < On.length; fs++) {
      const n = On[fs];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    On = null, fs = 0;
  }
}
const si = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function tc(e) {
  try {
    for (an = 0; an < It.length; an++) {
      const t = It[an];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), ai(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; an < It.length; an++) {
      const t = It[an];
      t && (t.flags &= -2);
    }
    an = -1, It.length = 0, ec(), Vi = null, (It.length || ms.length) && tc();
  }
}
let Kt = null, nc = null;
function Ki(e) {
  const t = Kt;
  return Kt = e, nc = e && e.type.__scopeId || null, t;
}
function $f(e, t = Kt, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Ba(-1);
    const r = Ki(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Ki(r), s._d && Ba(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Ln(e, t) {
  if (Kt === null)
    return e;
  const n = hr(Kt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, a, l = Qe] = t[i];
    r && (me(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && bn(o), s.push({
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
function Yn(e, t, n, s) {
  const i = e.dirs, r = t && t.dirs;
  for (let o = 0; o < i.length; o++) {
    const a = i[o];
    r && (a.oldValue = r[o].value);
    let l = a.dir[s];
    l && (xn(), hn(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), Tn());
  }
}
const Bf = Symbol("_vte"), Uf = (e) => e.__isTeleport;
function Oo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Oo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function sc(e, t) {
  return me(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    St({ name: e.name }, t, { setup: e })
  ) : e;
}
function ic(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Xs(e, t, n, s, i = !1) {
  if (de(e)) {
    e.forEach(
      (D, Y) => Xs(
        D,
        t && (de(t) ? t[Y] : t),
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
  const r = s.shapeFlag & 4 ? hr(s.component) : s.el, o = i ? null : r, { i: a, r: l } = e, d = t && t.r, f = a.refs === Qe ? a.refs = {} : a.refs, w = a.setupState, _ = Ve(w), M = w === Qe ? () => !1 : (D) => Ke(_, D);
  if (d != null && d !== l && (dt(d) ? (f[d] = null, M(d) && (w[d] = null)) : At(d) && (d.value = null)), me(l))
    ai(l, a, 12, [o, f]);
  else {
    const D = dt(l), Y = At(l);
    if (D || Y) {
      const Me = () => {
        if (e.f) {
          const he = D ? M(l) ? w[l] : f[l] : l.value;
          i ? de(he) && ko(he, r) : de(he) ? he.includes(r) || he.push(r) : D ? (f[l] = [r], M(l) && (w[l] = f[l])) : (l.value = [r], e.k && (f[e.k] = l.value));
        } else D ? (f[l] = o, M(l) && (w[l] = o)) : Y && (l.value = o, e.k && (f[e.k] = o));
      };
      o ? (Me.id = -1, zt(Me, n)) : Me();
    }
  }
}
ir().requestIdleCallback;
ir().cancelIdleCallback;
const Zs = (e) => !!e.type.__asyncLoader, rc = (e) => e.type.__isKeepAlive;
function zf(e, t) {
  oc(e, "a", t);
}
function qf(e, t) {
  oc(e, "da", t);
}
function oc(e, t, n = Lt) {
  const s = e.__wdc || (e.__wdc = () => {
    let i = n;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return e();
  });
  if (lr(t, s, n), n) {
    let i = n.parent;
    for (; i && i.parent; )
      rc(i.parent.vnode) && Hf(s, t, n, i), i = i.parent;
  }
}
function Hf(e, t, n, s) {
  const i = lr(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  li(() => {
    ko(s[t], i);
  }, n);
}
function lr(e, t, n = Lt, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      xn();
      const a = ci(n), l = hn(t, n, e, o);
      return a(), Tn(), l;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const An = (e) => (t, n = Lt) => {
  (!ri || e === "sp") && lr(e, (...s) => t(...s), n);
}, Wf = An("bm"), cr = An("m"), jf = An(
  "bu"
), Vf = An("u"), ac = An(
  "bum"
), li = An("um"), Kf = An(
  "sp"
), Gf = An("rtg"), Yf = An("rtc");
function Xf(e, t = Lt) {
  lr("ec", e, t);
}
const Zf = Symbol.for("v-ndc");
function wt(e, t, n, s) {
  let i;
  const r = n, o = de(e);
  if (o || dt(e)) {
    const a = o && gs(e);
    let l = !1, d = !1;
    a && (l = !Gt(e), d = Fn(e), e = rr(e)), i = new Array(e.length);
    for (let f = 0, w = e.length; f < w; f++)
      i[f] = t(
        l ? d ? Wi(kt(e[f])) : kt(e[f]) : e[f],
        f,
        void 0,
        r
      );
  } else if (typeof e == "number") {
    i = new Array(e);
    for (let a = 0; a < e; a++)
      i[a] = t(a + 1, a, void 0, r);
  } else if (ot(e))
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
const no = (e) => e ? Rc(e) ? hr(e) : no(e.parent) : null, Js = (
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
    $parent: (e) => no(e.parent),
    $root: (e) => no(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => cc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Lo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = _s.bind(e.proxy)),
    $watch: (e) => vh.bind(e)
  })
), Pr = (e, t) => e !== Qe && !e.__isScriptSetup && Ke(e, t), Jf = {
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
        if (Pr(s, t))
          return o[t] = 1, s[t];
        if (i !== Qe && Ke(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && Ke(d, t)
        )
          return o[t] = 3, r[t];
        if (n !== Qe && Ke(n, t))
          return o[t] = 4, n[t];
        so && (o[t] = 0);
      }
    }
    const f = Js[t];
    let w, _;
    if (f)
      return t === "$attrs" && Tt(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (w = a.__cssModules) && (w = w[t])
    )
      return w;
    if (n !== Qe && Ke(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      _ = l.config.globalProperties, Ke(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Pr(i, t) ? (i[t] = n, !0) : s !== Qe && Ke(s, t) ? (s[t] = n, !0) : Ke(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r }
  }, o) {
    let a;
    return !!n[o] || e !== Qe && Ke(e, o) || Pr(t, o) || (a = r[0]) && Ke(a, o) || Ke(s, o) || Ke(Js, o) || Ke(i.config.globalProperties, o);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ke(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function La(e) {
  return de(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let so = !0;
function Qf(e) {
  const t = cc(e), n = e.proxy, s = e.ctx;
  so = !1, t.beforeCreate && Oa(t.beforeCreate, e, "bc");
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
    activated: Y,
    deactivated: Me,
    beforeDestroy: he,
    beforeUnmount: ge,
    destroyed: ke,
    unmounted: S,
    render: R,
    renderTracked: K,
    renderTriggered: X,
    errorCaptured: Se,
    serverPrefetch: ze,
    // public API
    expose: Xe,
    inheritAttrs: Le,
    // assets
    components: _e,
    directives: Ze,
    filters: et
  } = t;
  if (d && eh(d, s, null), o)
    for (const pe in o) {
      const le = o[pe];
      me(le) && (s[pe] = le.bind(n));
    }
  if (i) {
    const pe = i.call(n, n);
    ot(pe) && (e.data = or(pe));
  }
  if (so = !0, r)
    for (const pe in r) {
      const le = r[pe], lt = me(le) ? le.bind(n, n) : me(le.get) ? le.get.bind(n, n) : cn, nt = !me(le) && me(le.set) ? le.set.bind(n) : cn, xe = ue({
        get: lt,
        set: nt
      });
      Object.defineProperty(s, pe, {
        enumerable: !0,
        configurable: !0,
        get: () => xe.value,
        set: (ye) => xe.value = ye
      });
    }
  if (a)
    for (const pe in a)
      lc(a[pe], s, n, pe);
  if (l) {
    const pe = me(l) ? l.call(n) : l;
    Reflect.ownKeys(pe).forEach((le) => {
      oh(le, pe[le]);
    });
  }
  f && Oa(f, e, "c");
  function fe(pe, le) {
    de(le) ? le.forEach((lt) => pe(lt.bind(n))) : le && pe(le.bind(n));
  }
  if (fe(Wf, w), fe(cr, _), fe(jf, M), fe(Vf, D), fe(zf, Y), fe(qf, Me), fe(Xf, Se), fe(Yf, K), fe(Gf, X), fe(ac, ge), fe(li, S), fe(Kf, ze), de(Xe))
    if (Xe.length) {
      const pe = e.exposed || (e.exposed = {});
      Xe.forEach((le) => {
        Object.defineProperty(pe, le, {
          get: () => n[le],
          set: (lt) => n[le] = lt,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === cn && (e.render = R), Le != null && (e.inheritAttrs = Le), _e && (e.components = _e), Ze && (e.directives = Ze), ze && ic(e);
}
function eh(e, t, n = cn) {
  de(e) && (e = io(e));
  for (const s in e) {
    const i = e[s];
    let r;
    ot(i) ? "default" in i ? r = Li(
      i.from || s,
      i.default,
      !0
    ) : r = Li(i.from || s) : r = Li(i), At(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function Oa(e, t, n) {
  hn(
    de(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function lc(e, t, n, s) {
  let i = s.includes(".") ? kc(n, s) : () => n[s];
  if (dt(e)) {
    const r = t[e];
    me(r) && Vt(i, r);
  } else if (me(e))
    Vt(i, e.bind(n));
  else if (ot(e))
    if (de(e))
      e.forEach((r) => lc(r, t, n, s));
    else {
      const r = me(e.handler) ? e.handler.bind(n) : t[e.handler];
      me(r) && Vt(i, r, e);
    }
}
function cc(e) {
  const t = e.type, { mixins: n, extends: s } = t, {
    mixins: i,
    optionsCache: r,
    config: { optionMergeStrategies: o }
  } = e.appContext, a = r.get(t);
  let l;
  return a ? l = a : !i.length && !n && !s ? l = t : (l = {}, i.length && i.forEach(
    (d) => Gi(l, d, o, !0)
  ), Gi(l, t, o)), ot(t) && r.set(t, l), l;
}
function Gi(e, t, n, s = !1) {
  const { mixins: i, extends: r } = t;
  r && Gi(e, r, n, !0), i && i.forEach(
    (o) => Gi(e, o, n, !0)
  );
  for (const o in t)
    if (!(s && o === "expose")) {
      const a = th[o] || n && n[o];
      e[o] = a ? a(e[o], t[o]) : t[o];
    }
  return e;
}
const th = {
  data: Na,
  props: Pa,
  emits: Pa,
  // objects
  methods: Ws,
  computed: Ws,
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
  components: Ws,
  directives: Ws,
  // watch
  watch: sh,
  // provide / inject
  provide: Na,
  inject: nh
};
function Na(e, t) {
  return t ? e ? function() {
    return St(
      me(e) ? e.call(this, this) : e,
      me(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function nh(e, t) {
  return Ws(io(e), io(t));
}
function io(e) {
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
function Ws(e, t) {
  return e ? St(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Pa(e, t) {
  return e ? de(e) && de(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : St(
    /* @__PURE__ */ Object.create(null),
    La(e),
    La(t ?? {})
  ) : t;
}
function sh(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = St(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = Rt(e[s], t[s]);
  return n;
}
function uc() {
  return {
    app: null,
    config: {
      isNativeTag: Gu,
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
let ih = 0;
function rh(e, t) {
  return function(s, i = null) {
    me(s) || (s = St({}, s)), i != null && !ot(i) && (i = null);
    const r = uc(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const d = r.app = {
      _uid: ih++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: Uh,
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
          return M.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(M, f, _), l = !0, d._container = f, f.__vue_app__ = d, hr(M.component);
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
function oh(e, t) {
  if (Lt) {
    let n = Lt.provides;
    const s = Lt.parent && Lt.parent.provides;
    s === n && (n = Lt.provides = Object.create(s)), n[e] = t;
  }
}
function Li(e, t, n = !1) {
  const s = Ph();
  if (s || ys) {
    let i = ys ? ys._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && me(t) ? t.call(s && s.proxy) : t;
  }
}
const fc = {}, hc = () => Object.create(fc), dc = (e) => Object.getPrototypeOf(e) === fc;
function ah(e, t, n, s = !1) {
  const i = {}, r = hc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), pc(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : Sf(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function lh(e, t, n, s) {
  const {
    props: i,
    attrs: r,
    vnode: { patchFlag: o }
  } = e, a = Ve(i), [l] = e.propsOptions;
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
        if (ur(e.emitsOptions, _))
          continue;
        const M = t[_];
        if (l)
          if (Ke(r, _))
            M !== r[_] && (r[_] = M, d = !0);
          else {
            const D = Dn(_);
            i[D] = ro(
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
    pc(e, t, i, r) && (d = !0);
    let f;
    for (const w in a)
      (!t || // for camelCase
      !Ke(t, w) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = Un(w)) === w || !Ke(t, f))) && (l ? n && // for camelCase
      (n[w] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[w] = ro(
        l,
        a,
        w,
        void 0,
        e,
        !0
      )) : delete i[w]);
    if (r !== a)
      for (const w in r)
        (!t || !Ke(t, w)) && (delete r[w], d = !0);
  }
  d && vn(e.attrs, "set", "");
}
function pc(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, a;
  if (t)
    for (let l in t) {
      if (Ks(l))
        continue;
      const d = t[l];
      let f;
      i && Ke(i, f = Dn(l)) ? !r || !r.includes(f) ? n[f] = d : (a || (a = {}))[f] = d : ur(e.emitsOptions, l) || (!(l in s) || d !== s[l]) && (s[l] = d, o = !0);
    }
  if (r) {
    const l = Ve(n), d = a || Qe;
    for (let f = 0; f < r.length; f++) {
      const w = r[f];
      n[w] = ro(
        i,
        l,
        w,
        d[w],
        e,
        !Ke(d, w)
      );
    }
  }
  return o;
}
function ro(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const a = Ke(o, "default");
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
    ] && (s === "" || s === Un(n)) && (s = !0));
  }
  return s;
}
const ch = /* @__PURE__ */ new WeakMap();
function gc(e, t, n = !1) {
  const s = n ? ch : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, a = [];
  let l = !1;
  if (!me(e)) {
    const f = (w) => {
      l = !0;
      const [_, M] = gc(w, t, !0);
      St(o, _), M && a.push(...M);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !l)
    return ot(e) && s.set(e, ds), ds;
  if (de(r))
    for (let f = 0; f < r.length; f++) {
      const w = Dn(r[f]);
      Ma(w) && (o[w] = Qe);
    }
  else if (r)
    for (const f in r) {
      const w = Dn(f);
      if (Ma(w)) {
        const _ = r[f], M = o[w] = de(_) || me(_) ? { type: _ } : St({}, _), D = M.type;
        let Y = !1, Me = !0;
        if (de(D))
          for (let he = 0; he < D.length; ++he) {
            const ge = D[he], ke = me(ge) && ge.name;
            if (ke === "Boolean") {
              Y = !0;
              break;
            } else ke === "String" && (Me = !1);
          }
        else
          Y = me(D) && D.name === "Boolean";
        M[
          0
          /* shouldCast */
        ] = Y, M[
          1
          /* shouldCastTrue */
        ] = Me, (Y || Ke(M, "default")) && a.push(w);
      }
    }
  const d = [o, a];
  return ot(e) && s.set(e, d), d;
}
function Ma(e) {
  return e[0] !== "$" && !Ks(e);
}
const No = (e) => e === "_" || e === "__" || e === "_ctx" || e === "$stable", Po = (e) => de(e) ? e.map(ln) : [ln(e)], uh = (e, t, n) => {
  if (t._n)
    return t;
  const s = $f((...i) => Po(t(...i)), n);
  return s._c = !1, s;
}, mc = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (No(i)) continue;
    const r = e[i];
    if (me(r))
      t[i] = uh(i, r, s);
    else if (r != null) {
      const o = Po(r);
      t[i] = () => o;
    }
  }
}, _c = (e, t) => {
  const n = Po(t);
  e.slots.default = () => n;
}, yc = (e, t, n) => {
  for (const s in t)
    (n || !No(s)) && (e[s] = t[s]);
}, fh = (e, t, n) => {
  const s = e.slots = hc();
  if (e.vnode.shapeFlag & 32) {
    const i = t.__;
    i && Xr(s, "__", i, !0);
    const r = t._;
    r ? (yc(s, t, n), n && Xr(s, "_", r, !0)) : mc(t, s);
  } else t && _c(e, t);
}, hh = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = Qe;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : yc(i, t, n) : (r = !t.$stable, mc(t, i)), o = t;
  } else t && (_c(e, t), o = { default: 1 });
  if (r)
    for (const a in i)
      !No(a) && o[a] == null && delete i[a];
}, zt = Sh;
function dh(e) {
  return ph(e);
}
function ph(e, t) {
  const n = ir();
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
  } = e, Y = (m, g, x, N = null, L = null, O = null, q = void 0, $ = null, F = !!g.dynamicChildren) => {
    if (m === g)
      return;
    m && !Os(m, g) && (N = ut(m), ye(m, L, O, !0), m = null), g.patchFlag === -2 && (F = !1, g.dynamicChildren = null);
    const { type: P, ref: se, shapeFlag: H } = g;
    switch (P) {
      case fr:
        Me(m, g, x, N);
        break;
      case $n:
        he(m, g, x, N);
        break;
      case Oi:
        m == null && ge(g, x, N, q);
        break;
      case Be:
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
        ) : H & 6 ? Ze(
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
    se != null && L ? Xs(se, m && m.ref, O, g || m, !g) : se == null && m && m.ref != null && Xs(m.ref, null, O, m, !0);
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
  }, ke = ({ el: m, anchor: g }, x, N) => {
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
    g.type === "svg" ? q = "svg" : g.type === "math" && (q = "mathml"), m == null ? K(
      g,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ) : ze(
      m,
      g,
      L,
      O,
      q,
      $,
      F
    );
  }, K = (m, g, x, N, L, O, q, $) => {
    let F, P;
    const { props: se, shapeFlag: H, transition: G, dirs: J } = m;
    if (F = m.el = o(
      m.type,
      O,
      se && se.is,
      se
    ), H & 8 ? f(F, m.children) : H & 16 && Se(
      m.children,
      F,
      null,
      N,
      L,
      Mr(m, O),
      q,
      $
    ), J && Yn(m, null, N, "created"), X(F, m, m.scopeId, q, N), se) {
      for (const Te in se)
        Te !== "value" && !Ks(Te) && r(F, Te, null, se[Te], O, N);
      "value" in se && r(F, "value", null, se.value, O), (P = se.onVnodeBeforeMount) && rn(P, N, m);
    }
    J && Yn(m, null, N, "beforeMount");
    const ce = gh(L, G);
    ce && G.beforeEnter(F), s(F, g, x), ((P = se && se.onVnodeMounted) || ce || J) && zt(() => {
      P && rn(P, N, m), ce && G.enter(F), J && Yn(m, null, N, "mounted");
    }, L);
  }, X = (m, g, x, N, L) => {
    if (x && M(m, x), N)
      for (let O = 0; O < N.length; O++)
        M(m, N[O]);
    if (L) {
      let O = L.subTree;
      if (g === O || Tc(O.type) && (O.ssContent === g || O.ssFallback === g)) {
        const q = L.vnode;
        X(
          m,
          q,
          q.scopeId,
          q.slotScopeIds,
          L.parent
        );
      }
    }
  }, Se = (m, g, x, N, L, O, q, $, F = 0) => {
    for (let P = F; P < m.length; P++) {
      const se = m[P] = $ ? Nn(m[P]) : ln(m[P]);
      Y(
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
  }, ze = (m, g, x, N, L, O, q) => {
    const $ = g.el = m.el;
    let { patchFlag: F, dynamicChildren: P, dirs: se } = g;
    F |= m.patchFlag & 16;
    const H = m.props || Qe, G = g.props || Qe;
    let J;
    if (x && Xn(x, !1), (J = G.onVnodeBeforeUpdate) && rn(J, x, g, m), se && Yn(g, m, x, "beforeUpdate"), x && Xn(x, !0), (H.innerHTML && G.innerHTML == null || H.textContent && G.textContent == null) && f($, ""), P ? Xe(
      m.dynamicChildren,
      P,
      $,
      x,
      N,
      Mr(g, L),
      O
    ) : q || le(
      m,
      g,
      $,
      null,
      x,
      N,
      Mr(g, L),
      O,
      !1
    ), F > 0) {
      if (F & 16)
        Le($, H, G, x, L);
      else if (F & 2 && H.class !== G.class && r($, "class", null, G.class, L), F & 4 && r($, "style", H.style, G.style, L), F & 8) {
        const ce = g.dynamicProps;
        for (let Te = 0; Te < ce.length; Te++) {
          const V = ce[Te], Ye = H[V], Ce = G[V];
          (Ce !== Ye || V === "value") && r($, V, Ye, Ce, L, x);
        }
      }
      F & 1 && m.children !== g.children && f($, g.children);
    } else !q && P == null && Le($, H, G, x, L);
    ((J = G.onVnodeUpdated) || se) && zt(() => {
      J && rn(J, x, g, m), se && Yn(g, m, x, "updated");
    }, N);
  }, Xe = (m, g, x, N, L, O, q) => {
    for (let $ = 0; $ < g.length; $++) {
      const F = m[$], P = g[$], se = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        F.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (F.type === Be || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Os(F, P) || // - In the case of a component, it could contain anything.
        F.shapeFlag & 198) ? w(F.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          x
        )
      );
      Y(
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
  }, Le = (m, g, x, N, L) => {
    if (g !== x) {
      if (g !== Qe)
        for (const O in g)
          !Ks(O) && !(O in x) && r(
            m,
            O,
            g[O],
            null,
            L,
            N
          );
      for (const O in x) {
        if (Ks(O)) continue;
        const q = x[O], $ = g[O];
        q !== $ && O !== "value" && r(m, O, $, q, L, N);
      }
      "value" in x && r(m, "value", g.value, x.value, L);
    }
  }, _e = (m, g, x, N, L, O, q, $, F) => {
    const P = g.el = m ? m.el : a(""), se = g.anchor = m ? m.anchor : a("");
    let { patchFlag: H, dynamicChildren: G, slotScopeIds: J } = g;
    J && ($ = $ ? $.concat(J) : J), m == null ? (s(P, x, N), s(se, x, N), Se(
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
    m.dynamicChildren ? (Xe(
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
    (g.key != null || L && g === L.subTree) && vc(
      m,
      g,
      !0
      /* shallow */
    )) : le(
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
  }, Ze = (m, g, x, N, L, O, q, $, F) => {
    g.slotScopeIds = $, m == null ? g.shapeFlag & 512 ? L.ctx.activate(
      g,
      x,
      N,
      q,
      F
    ) : et(
      g,
      x,
      N,
      L,
      O,
      q,
      F
    ) : at(m, g, F);
  }, et = (m, g, x, N, L, O, q) => {
    const $ = m.component = Nh(
      m,
      N,
      L
    );
    if (rc(m) && ($.ctx.renderer = Ee), Mh($, !1, q), $.asyncDep) {
      if (L && L.registerDep($, fe, q), !m.el) {
        const F = $.subTree = un($n);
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
  }, at = (m, g, x) => {
    const N = g.component = m.component;
    if (Th(m, g, x))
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
        let { next: H, bu: G, u: J, parent: ce, vnode: Te } = m;
        {
          const h = bc(m);
          if (h) {
            H && (H.el = Te.el, pe(m, H, q)), h.asyncDep.then(() => {
              m.isUnmounted || $();
            });
            return;
          }
        }
        let V = H, Ye;
        Xn(m, !1), H ? (H.el = Te.el, pe(m, H, q)) : H = Te, G && Ii(G), (Ye = H.props && H.props.onVnodeBeforeUpdate) && rn(Ye, ce, H, Te), Xn(m, !0);
        const Ce = Fa(m), rt = m.subTree;
        m.subTree = Ce, Y(
          rt,
          Ce,
          // parent may have changed if it's in a teleport
          w(rt.el),
          // anchor may have changed if it's in a fragment
          ut(rt),
          m,
          L,
          O
        ), H.el = Ce.el, V === null && Ah(m, Ce.el), J && zt(J, L), (Ye = H.props && H.props.onVnodeUpdated) && zt(
          () => rn(Ye, ce, H, Te),
          L
        );
      } else {
        let H;
        const { el: G, props: J } = g, { bm: ce, m: Te, parent: V, root: Ye, type: Ce } = m, rt = Zs(g);
        Xn(m, !1), ce && Ii(ce), !rt && (H = J && J.onVnodeBeforeMount) && rn(H, V, g), Xn(m, !0);
        {
          Ye.ce && // @ts-expect-error _def is private
          Ye.ce._def.shadowRoot !== !1 && Ye.ce._injectChildStyle(Ce);
          const h = m.subTree = Fa(m);
          Y(
            null,
            h,
            x,
            N,
            m,
            L,
            O
          ), g.el = h.el;
        }
        if (Te && zt(Te, L), !rt && (H = J && J.onVnodeMounted)) {
          const h = g;
          zt(
            () => rn(H, V, h),
            L
          );
        }
        (g.shapeFlag & 256 || V && Zs(V.vnode) && V.vnode.shapeFlag & 256) && m.a && zt(m.a, L), m.isMounted = !0, g = x = N = null;
      }
    };
    m.scope.on();
    const F = m.effect = new Dl($);
    m.scope.off();
    const P = m.update = F.run.bind(F), se = m.job = F.runIfDirty.bind(F);
    se.i = m, se.id = m.uid, F.scheduler = () => Lo(se), Xn(m, !0), P();
  }, pe = (m, g, x) => {
    g.component = m;
    const N = m.vnode.props;
    m.vnode = g, m.next = null, lh(m, g.props, N, x), hh(m, g.children, x), xn(), Ia(m), Tn();
  }, le = (m, g, x, N, L, O, q, $, F = !1) => {
    const P = m && m.children, se = m ? m.shapeFlag : 0, H = g.children, { patchFlag: G, shapeFlag: J } = g;
    if (G > 0) {
      if (G & 128) {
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
      } else if (G & 256) {
        lt(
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
    J & 8 ? (se & 16 && pt(P, L, O), H !== P && f(x, H)) : se & 16 ? J & 16 ? nt(
      P,
      H,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ) : pt(P, L, O, !0) : (se & 8 && f(x, ""), J & 16 && Se(
      H,
      x,
      N,
      L,
      O,
      q,
      $,
      F
    ));
  }, lt = (m, g, x, N, L, O, q, $, F) => {
    m = m || ds, g = g || ds;
    const P = m.length, se = g.length, H = Math.min(P, se);
    let G;
    for (G = 0; G < H; G++) {
      const J = g[G] = F ? Nn(g[G]) : ln(g[G]);
      Y(
        m[G],
        J,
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
    ) : Se(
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
  }, nt = (m, g, x, N, L, O, q, $, F) => {
    let P = 0;
    const se = g.length;
    let H = m.length - 1, G = se - 1;
    for (; P <= H && P <= G; ) {
      const J = m[P], ce = g[P] = F ? Nn(g[P]) : ln(g[P]);
      if (Os(J, ce))
        Y(
          J,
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
      const J = m[H], ce = g[G] = F ? Nn(g[G]) : ln(g[G]);
      if (Os(J, ce))
        Y(
          J,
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
        const J = G + 1, ce = J < se ? g[J].el : N;
        for (; P <= G; )
          Y(
            null,
            g[P] = F ? Nn(g[P]) : ln(g[P]),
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
      const J = P, ce = P, Te = /* @__PURE__ */ new Map();
      for (P = ce; P <= G; P++) {
        const A = g[P] = F ? Nn(g[P]) : ln(g[P]);
        A.key != null && Te.set(A.key, P);
      }
      let V, Ye = 0;
      const Ce = G - ce + 1;
      let rt = !1, h = 0;
      const v = new Array(Ce);
      for (P = 0; P < Ce; P++) v[P] = 0;
      for (P = J; P <= H; P++) {
        const A = m[P];
        if (Ye >= Ce) {
          ye(A, L, O, !0);
          continue;
        }
        let U;
        if (A.key != null)
          U = Te.get(A.key);
        else
          for (V = ce; V <= G; V++)
            if (v[V - ce] === 0 && Os(A, g[V])) {
              U = V;
              break;
            }
        U === void 0 ? ye(A, L, O, !0) : (v[U - ce] = P + 1, U >= h ? h = U : rt = !0, Y(
          A,
          g[U],
          x,
          null,
          L,
          O,
          q,
          $,
          F
        ), Ye++);
      }
      const C = rt ? mh(v) : ds;
      for (V = C.length - 1, P = Ce - 1; P >= 0; P--) {
        const A = ce + P, U = g[A], j = g[A + 1], Q = A + 1 < se ? (
          // #13559, fallback to el placeholder for unresolved async component
          j.el || j.placeholder
        ) : N;
        v[P] === 0 ? Y(
          null,
          U,
          x,
          Q,
          L,
          O,
          q,
          $,
          F
        ) : rt && (V < 0 || P !== C[V] ? xe(U, x, Q, 2) : V--);
      }
    }
  }, xe = (m, g, x, N, L = null) => {
    const { el: O, type: q, transition: $, children: F, shapeFlag: P } = m;
    if (P & 6) {
      xe(m.component.subTree, g, x, N);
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
    if (q === Be) {
      s(O, g, x);
      for (let H = 0; H < F.length; H++)
        xe(F[H], g, x, N);
      s(m.anchor, g, x);
      return;
    }
    if (q === Oi) {
      ke(m, g, x);
      return;
    }
    if (N !== 2 && P & 1 && $)
      if (N === 0)
        $.beforeEnter(O), s(O, g, x), zt(() => $.enter(O), L);
      else {
        const { leave: H, delayLeave: G, afterLeave: J } = $, ce = () => {
          m.ctx.isUnmounted ? i(O) : s(O, g, x);
        }, Te = () => {
          H(O, () => {
            ce(), J && J();
          });
        };
        G ? G(O, ce, Te) : Te();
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
      cacheIndex: J
    } = m;
    if (H === -2 && (L = !1), $ != null && (xn(), Xs($, null, x, m, !0), Tn()), J != null && (g.renderCache[J] = void 0), se & 256) {
      g.ctx.deactivate(m);
      return;
    }
    const ce = se & 1 && G, Te = !Zs(m);
    let V;
    if (Te && (V = q && q.onVnodeBeforeUnmount) && rn(V, g, m), se & 6)
      Oe(m.component, x, N);
    else {
      if (se & 128) {
        m.suspense.unmount(x, N);
        return;
      }
      ce && Yn(m, null, g, "beforeUnmount"), se & 64 ? m.type.remove(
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
      (O !== Be || H > 0 && H & 64) ? pt(
        P,
        g,
        x,
        !1,
        !0
      ) : (O === Be && H & 384 || !L && se & 16) && pt(F, g, x), N && qe(m);
    }
    (Te && (V = q && q.onVnodeUnmounted) || ce) && zt(() => {
      V && rn(V, g, m), ce && Yn(m, null, g, "unmounted");
    }, x);
  }, qe = (m) => {
    const { type: g, el: x, anchor: N, transition: L } = m;
    if (g === Be) {
      it(x, N);
      return;
    }
    if (g === Oi) {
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
  }, it = (m, g) => {
    let x;
    for (; m !== g; )
      x = _(m), i(m), m = x;
    i(g);
  }, Oe = (m, g, x) => {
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
    Da(F), Da(P), N && Ii(N), se && de(H) && H.forEach((G) => {
      se.renderCache[G] = void 0;
    }), L.stop(), O && (O.flags |= 8, ye(q, m, g, x)), $ && zt($, g), zt(() => {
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
    const g = _(m.anchor || m.el), x = g && g[Bf];
    return x ? _(x) : g;
  };
  let gt = !1;
  const z = (m, g, x) => {
    m == null ? g._vnode && ye(g._vnode, null, null, !0) : Y(
      g._vnode || null,
      m,
      g,
      null,
      null,
      null,
      x
    ), g._vnode = m, gt || (gt = !0, Ia(), ec(), gt = !1);
  }, Ee = {
    p: Y,
    um: ye,
    m: xe,
    r: qe,
    mt: et,
    mc: Se,
    pc: le,
    pbc: Xe,
    n: ut,
    o: e
  };
  return {
    render: z,
    hydrate: void 0,
    createApp: rh(z)
  };
}
function Mr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Xn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function gh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function vc(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (de(s) && de(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let a = i[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[r] = Nn(i[r]), a.el = o.el), !n && a.patchFlag !== -2 && vc(o, a)), a.type === fr && (a.el = o.el), a.type === $n && !a.el && (a.el = o.el);
    }
}
function mh(e) {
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
function bc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : bc(t);
}
function Da(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const _h = Symbol.for("v-scx"), yh = () => Li(_h);
function Vt(e, t, n) {
  return wc(e, t, n);
}
function wc(e, t, n = Qe) {
  const { immediate: s, deep: i, flush: r, once: o } = n, a = St({}, n), l = t && s || !t && r !== "post";
  let d;
  if (ri) {
    if (r === "sync") {
      const M = yh();
      d = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!l) {
      const M = () => {
      };
      return M.stop = cn, M.resume = cn, M.pause = cn, M;
    }
  }
  const f = Lt;
  a.call = (M, D, Y) => hn(M, f, D, Y);
  let w = !1;
  r === "post" ? a.scheduler = (M) => {
    zt(M, f && f.suspense);
  } : r !== "sync" && (w = !0, a.scheduler = (M, D) => {
    D ? M() : Lo(M);
  }), a.augmentJob = (M) => {
    t && (M.flags |= 4), w && (M.flags |= 2, f && (M.id = f.uid, M.i = f));
  };
  const _ = Pf(e, t, a);
  return ri && (d ? d.push(_) : l && _()), _;
}
function vh(e, t, n) {
  const s = this.proxy, i = dt(e) ? e.includes(".") ? kc(s, e) : () => s[e] : e.bind(s, s);
  let r;
  me(t) ? r = t : (r = t.handler, n = t);
  const o = ci(this), a = wc(i, r.bind(s), n);
  return o(), a;
}
function kc(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const bh = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Dn(t)}Modifiers`] || e[`${Un(t)}Modifiers`];
function wh(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Qe;
  let i = n;
  const r = t.startsWith("update:"), o = r && bh(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => dt(f) ? f.trim() : f)), o.number && (i = n.map(Zr)));
  let a, l = s[a = Rr(t)] || // also try camelCase event handler (#2249)
  s[a = Rr(Dn(t))];
  !l && r && (l = s[a = Rr(Un(t))]), l && hn(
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
function xc(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, a = !1;
  if (!me(e)) {
    const l = (d) => {
      const f = xc(d, t, !0);
      f && (a = !0, St(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !r && !a ? (ot(e) && s.set(e, null), null) : (de(r) ? r.forEach((l) => o[l] = null) : St(o, r), ot(e) && s.set(e, o), o);
}
function ur(e, t) {
  return !e || !tr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ke(e, t[0].toLowerCase() + t.slice(1)) || Ke(e, Un(t)) || Ke(e, t));
}
function Fa(e) {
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
    inheritAttrs: Y
  } = e, Me = Ki(e);
  let he, ge;
  try {
    if (n.shapeFlag & 4) {
      const S = i || s, R = S;
      he = ln(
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
      he = ln(
        S.length > 1 ? S(
          w,
          { attrs: a, slots: o, emit: l }
        ) : S(
          w,
          null
        )
      ), ge = t.props ? a : kh(a);
    }
  } catch (S) {
    Qs.length = 0, ar(S, e, 1), he = un($n);
  }
  let ke = he;
  if (ge && Y !== !1) {
    const S = Object.keys(ge), { shapeFlag: R } = ke;
    S.length && R & 7 && (r && S.some(wo) && (ge = xh(
      ge,
      r
    )), ke = bs(ke, ge, !1, !0));
  }
  return n.dirs && (ke = bs(ke, null, !1, !0), ke.dirs = ke.dirs ? ke.dirs.concat(n.dirs) : n.dirs), n.transition && Oo(ke, n.transition), he = ke, Ki(Me), he;
}
const kh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || tr(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, xh = (e, t) => {
  const n = {};
  for (const s in e)
    (!wo(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function Th(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: a, patchFlag: l } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return s ? $a(s, o, d) : !!o;
    if (l & 8) {
      const f = t.dynamicProps;
      for (let w = 0; w < f.length; w++) {
        const _ = f[w];
        if (o[_] !== s[_] && !ur(d, _))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : s === o ? !1 : s ? o ? $a(s, o, d) : !0 : !!o;
  return !1;
}
function $a(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length)
    return !0;
  for (let i = 0; i < s.length; i++) {
    const r = s[i];
    if (t[r] !== e[r] && !ur(n, r))
      return !0;
  }
  return !1;
}
function Ah({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Tc = (e) => e.__isSuspense;
function Sh(e, t) {
  t && t.pendingBranch ? de(e) ? t.effects.push(...e) : t.effects.push(e) : Ff(e);
}
const Be = Symbol.for("v-fgt"), fr = Symbol.for("v-txt"), $n = Symbol.for("v-cmt"), Oi = Symbol.for("v-stc"), Qs = [];
let qt = null;
function k(e = !1) {
  Qs.push(qt = e ? null : []);
}
function Eh() {
  Qs.pop(), qt = Qs[Qs.length - 1] || null;
}
let ii = 1;
function Ba(e, t = !1) {
  ii += e, e < 0 && qt && t && (qt.hasOnce = !0);
}
function Ac(e) {
  return e.dynamicChildren = ii > 0 ? qt || ds : null, Eh(), ii > 0 && qt && qt.push(e), e;
}
function T(e, t, n, s, i, r) {
  return Ac(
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
function Sc(e, t, n, s, i) {
  return Ac(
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
function Ec(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Os(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Cc = ({ key: e }) => e ?? null, Ni = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? dt(e) || At(e) || me(e) ? { i: Kt, r: e, k: t, f: !!n } : e : null);
function y(e, t = null, n = null, s = 0, i = null, r = e === Be ? 0 : 1, o = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Cc(t),
    ref: t && Ni(t),
    scopeId: nc,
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
    ctx: Kt
  };
  return a ? (Mo(l, n), r & 128 && e.normalize(l)) : n && (l.shapeFlag |= dt(n) ? 8 : 16), ii > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  qt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && qt.push(l), l;
}
const un = Ch;
function Ch(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Zf) && (e = $n), Ec(e)) {
    const a = bs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Mo(a, n), ii > 0 && !r && qt && (a.shapeFlag & 6 ? qt[qt.indexOf(e)] = a : qt.push(a)), a.patchFlag = -2, a;
  }
  if (Bh(e) && (e = e.__vccOpts), t) {
    t = Rh(t);
    let { class: a, style: l } = t;
    a && !dt(a) && (t.class = $e(a)), ot(l) && (Io(l) && !de(l) && (l = St({}, l)), t.style = we(l));
  }
  const o = dt(e) ? 1 : Tc(e) ? 128 : Uf(e) ? 64 : ot(e) ? 4 : me(e) ? 2 : 0;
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
function Rh(e) {
  return e ? Io(e) || dc(e) ? St({}, e) : e : null;
}
function bs(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: a, transition: l } = e, d = t ? Ih(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Cc(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? de(r) ? r.concat(Ni(t)) : [r, Ni(t)] : Ni(t)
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
    patchFlag: t && e.type !== Be ? o === -1 ? 16 : o | 16 : o,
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
  return l && s && Oo(
    f,
    l.clone(f)
  ), f;
}
function mn(e = " ", t = 0) {
  return un(fr, null, e, t);
}
function Dr(e, t) {
  const n = un(Oi, null, e);
  return n.staticCount = t, n;
}
function ne(e = "", t = !1) {
  return t ? (k(), Sc($n, null, e)) : un($n, null, e);
}
function ln(e) {
  return e == null || typeof e == "boolean" ? un($n) : de(e) ? un(
    Be,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Ec(e) ? Nn(e) : un(fr, null, String(e));
}
function Nn(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : bs(e);
}
function Mo(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (de(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Mo(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !dc(t) ? t._ctx = Kt : i === 3 && Kt && (Kt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else me(t) ? (t = { default: t, _ctx: Kt }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [mn(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ih(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = $e([t.class, s.class]));
      else if (i === "style")
        t.style = we([t.style, s.style]);
      else if (tr(i)) {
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
const Lh = uc();
let Oh = 0;
function Nh(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Lh, r = {
    uid: Oh++,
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
    scope: new of(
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
    propsOptions: gc(s, i),
    emitsOptions: xc(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Qe,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: Qe,
    data: Qe,
    props: Qe,
    attrs: Qe,
    slots: Qe,
    refs: Qe,
    setupState: Qe,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = wh.bind(null, r), e.ce && e.ce(r), r;
}
let Lt = null;
const Ph = () => Lt || Kt;
let Yi, oo;
{
  const e = ir(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Yi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Lt = n
  ), oo = t(
    "__VUE_SSR_SETTERS__",
    (n) => ri = n
  );
}
const ci = (e) => {
  const t = Lt;
  return Yi(e), e.scope.on(), () => {
    e.scope.off(), Yi(t);
  };
}, Ua = () => {
  Lt && Lt.scope.off(), Yi(null);
};
function Rc(e) {
  return e.vnode.shapeFlag & 4;
}
let ri = !1;
function Mh(e, t = !1, n = !1) {
  t && oo(t);
  const { props: s, children: i } = e.vnode, r = Rc(e);
  ah(e, s, r, t), fh(e, i, n || t);
  const o = r ? Dh(e, t) : void 0;
  return t && oo(!1), o;
}
function Dh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Jf);
  const { setup: s } = n;
  if (s) {
    xn();
    const i = e.setupContext = s.length > 1 ? $h(e) : null, r = ci(e), o = ai(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = Rl(o);
    if (Tn(), r(), (a || e.sp) && !Zs(e) && ic(e), a) {
      if (o.then(Ua, Ua), t)
        return o.then((l) => {
          za(e, l);
        }).catch((l) => {
          ar(l, e, 0);
        });
      e.asyncDep = o;
    } else
      za(e, o);
  } else
    Ic(e);
}
function za(e, t, n) {
  me(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ot(t) && (e.setupState = Zl(t)), Ic(e);
}
function Ic(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || cn);
  {
    const i = ci(e);
    xn();
    try {
      Qf(e);
    } finally {
      Tn(), i();
    }
  }
}
const Fh = {
  get(e, t) {
    return Tt(e, "get", ""), e[t];
  }
};
function $h(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Fh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function hr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Zl(Ef(e.exposed)), {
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
function Bh(e) {
  return me(e) && "__vccOpts" in e;
}
const ue = (e, t) => Of(e, t, ri), Uh = "3.5.18";
/**
* @vue/runtime-dom v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ao;
const qa = typeof window < "u" && window.trustedTypes;
if (qa)
  try {
    ao = /* @__PURE__ */ qa.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Lc = ao ? (e) => ao.createHTML(e) : (e) => e, zh = "http://www.w3.org/2000/svg", qh = "http://www.w3.org/1998/Math/MathML", yn = typeof document < "u" ? document : null, Ha = yn && /* @__PURE__ */ yn.createElement("template"), Hh = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? yn.createElementNS(zh, e) : t === "mathml" ? yn.createElementNS(qh, e) : n ? yn.createElement(e, { is: n }) : yn.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => yn.createTextNode(e),
  createComment: (e) => yn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => yn.querySelector(e),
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
      Ha.innerHTML = Lc(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Ha.content;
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
}, Wh = Symbol("_vtc");
function jh(e, t, n) {
  const s = e[Wh];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Xi = Symbol("_vod"), Oc = Symbol("_vsh"), Vh = {
  beforeMount(e, { value: t }, { transition: n }) {
    e[Xi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ns(e, t);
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
  e.style.display = t ? e[Xi] : "none", e[Oc] = !t;
}
const Kh = Symbol(""), Gh = /(^|;)\s*display\s*:/;
function Yh(e, t, n) {
  const s = e.style, i = dt(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (dt(t))
        for (const o of t.split(";")) {
          const a = o.slice(0, o.indexOf(":")).trim();
          n[a] == null && Pi(s, a, "");
        }
      else
        for (const o in t)
          n[o] == null && Pi(s, o, "");
    for (const o in n)
      o === "display" && (r = !0), Pi(s, o, n[o]);
  } else if (i) {
    if (t !== n) {
      const o = s[Kh];
      o && (n += ";" + o), s.cssText = n, r = Gh.test(n);
    }
  } else t && e.removeAttribute("style");
  Xi in e && (e[Xi] = r ? s.display : "", e[Oc] && (s.display = "none"));
}
const Wa = /\s*!important$/;
function Pi(e, t, n) {
  if (de(n))
    n.forEach((s) => Pi(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Xh(e, t);
    Wa.test(n) ? e.setProperty(
      Un(s),
      n.replace(Wa, ""),
      "important"
    ) : e[s] = n;
  }
}
const ja = ["Webkit", "Moz", "ms"], Fr = {};
function Xh(e, t) {
  const n = Fr[t];
  if (n)
    return n;
  let s = Dn(t);
  if (s !== "filter" && s in e)
    return Fr[t] = s;
  s = Ol(s);
  for (let i = 0; i < ja.length; i++) {
    const r = ja[i] + s;
    if (r in e)
      return Fr[t] = r;
  }
  return t;
}
const Va = "http://www.w3.org/1999/xlink";
function Ka(e, t, n, s, i, r = rf(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Va, t.slice(6, t.length)) : e.setAttributeNS(Va, t, n) : n == null || r && !Nl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Bn(n) ? String(n) : n
  );
}
function Ga(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Lc(n) : n);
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
    a === "boolean" ? n = Nl(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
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
function Zh(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Ya = Symbol("_vei");
function Jh(e, t, n, s, i = null) {
  const r = e[Ya] || (e[Ya] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [a, l] = Qh(t);
    if (s) {
      const d = r[t] = nd(
        s,
        i
      );
      hs(e, a, d, l);
    } else o && (Zh(e, a, o, l), r[t] = void 0);
  }
}
const Xa = /(?:Once|Passive|Capture)$/;
function Qh(e) {
  let t;
  if (Xa.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Xa); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : Un(e.slice(2)), t];
}
let $r = 0;
const ed = /* @__PURE__ */ Promise.resolve(), td = () => $r || (ed.then(() => $r = 0), $r = Date.now());
function nd(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    hn(
      sd(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = td(), n;
}
function sd(e, t) {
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
const Za = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, id = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? jh(e, s, o) : t === "style" ? Yh(e, n, s) : tr(t) ? wo(t) || Jh(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : rd(e, t, s, o)) ? (Ga(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ka(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !dt(s)) ? Ga(e, Dn(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ka(e, t, s, o));
};
function rd(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Za(t) && me(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Za(t) && dt(n) ? !1 : t in e;
}
const Ja = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return de(t) ? (n) => Ii(t, n) : t;
};
function od(e) {
  e.target.composing = !0;
}
function Qa(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Br = Symbol("_assign"), Zn = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e[Br] = Ja(i);
    const r = s || i.props && i.props.type === "number";
    hs(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = Zr(a)), e[Br](a);
    }), n && hs(e, "change", () => {
      e.value = e.value.trim();
    }), t || (hs(e, "compositionstart", od), hs(e, "compositionend", Qa), hs(e, "change", Qa));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, o) {
    if (e[Br] = Ja(o), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? Zr(e.value) : e.value, l = t ?? "";
    a !== l && (document.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === l) || (e.value = l));
  }
}, ad = ["ctrl", "shift", "alt", "meta"], ld = {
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
  exact: (e, t) => ad.some((n) => e[`${n}Key`] && !t.includes(n))
}, Qn = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const a = ld[t[o]];
      if (a && a(i, t)) return;
    }
    return e(i, ...r);
  });
}, cd = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Mi = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (i) => {
    if (!("key" in i))
      return;
    const r = Un(i.key);
    if (t.some(
      (o) => o === r || cd[o] === r
    ))
      return e(i);
  });
}, ud = /* @__PURE__ */ St({ patchProp: id }, Hh);
let el;
function fd() {
  return el || (el = dh(ud));
}
const hd = (...e) => {
  const t = fd().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = pd(s);
    if (!i) return;
    const r = t._component;
    !me(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, dd(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
};
function dd(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function pd(e) {
  return dt(e) ? document.querySelector(e) : e;
}
const vs = (e) => {
  const t = e.replace("#", ""), n = parseInt(t.substr(0, 2), 16), s = parseInt(t.substr(2, 2), 16), i = parseInt(t.substr(4, 2), 16);
  return (n * 299 + s * 587 + i * 114) / 1e3 < 128;
}, gd = (e, t) => {
  const n = e.replace("#", ""), s = parseInt(n.substr(0, 2), 16), i = parseInt(n.substr(2, 2), 16), r = parseInt(n.substr(4, 2), 16), o = vs(e), a = o ? Math.min(255, s + t) : Math.max(0, s - t), l = o ? Math.min(255, i + t) : Math.max(0, i - t), d = o ? Math.min(255, r + t) : Math.max(0, r - t);
  return `#${a.toString(16).padStart(2, "0")}${l.toString(16).padStart(2, "0")}${d.toString(16).padStart(2, "0")}`;
}, Ps = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e), md = (e) => {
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
function Do() {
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
var ns = Do();
function Nc(e) {
  ns = e;
}
var ei = { exec: () => null };
function Ge(e, t = "") {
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
}, _d = /^(?:[ \t]*(?:\n|$))+/, yd = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, vd = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, ui = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, bd = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Fo = /(?:[*+-]|\d{1,9}[.)])/, Pc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Mc = Ge(Pc).replace(/bull/g, Fo).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), wd = Ge(Pc).replace(/bull/g, Fo).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), $o = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, kd = /^[^\n]+/, Bo = /(?!\s*\])(?:\\.|[^\[\]\\])+/, xd = Ge(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Bo).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Td = Ge(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Fo).getRegex(), dr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Uo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Ad = Ge(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Uo).replace("tag", dr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Dc = Ge($o).replace("hr", ui).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex(), Sd = Ge(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Dc).getRegex(), zo = {
  blockquote: Sd,
  code: yd,
  def: xd,
  fences: vd,
  heading: bd,
  hr: ui,
  html: Ad,
  lheading: Mc,
  list: Td,
  newline: _d,
  paragraph: Dc,
  table: ei,
  text: kd
}, tl = Ge(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", ui).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex(), Ed = {
  ...zo,
  lheading: wd,
  table: tl,
  paragraph: Ge($o).replace("hr", ui).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", tl).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex()
}, Cd = {
  ...zo,
  html: Ge(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Uo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: ei,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: Ge($o).replace("hr", ui).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Mc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Rd = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Id = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Fc = /^( {2,}|\\)\n(?!\s*$)/, Ld = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, pr = /[\p{P}\p{S}]/u, qo = /[\s\p{P}\p{S}]/u, $c = /[^\s\p{P}\p{S}]/u, Od = Ge(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, qo).getRegex(), Bc = /(?!~)[\p{P}\p{S}]/u, Nd = /(?!~)[\s\p{P}\p{S}]/u, Pd = /(?:[^\s\p{P}\p{S}]|~)/u, Md = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Uc = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Dd = Ge(Uc, "u").replace(/punct/g, pr).getRegex(), Fd = Ge(Uc, "u").replace(/punct/g, Bc).getRegex(), zc = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", $d = Ge(zc, "gu").replace(/notPunctSpace/g, $c).replace(/punctSpace/g, qo).replace(/punct/g, pr).getRegex(), Bd = Ge(zc, "gu").replace(/notPunctSpace/g, Pd).replace(/punctSpace/g, Nd).replace(/punct/g, Bc).getRegex(), Ud = Ge(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, $c).replace(/punctSpace/g, qo).replace(/punct/g, pr).getRegex(), zd = Ge(/\\(punct)/, "gu").replace(/punct/g, pr).getRegex(), qd = Ge(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Hd = Ge(Uo).replace("(?:-->|$)", "-->").getRegex(), Wd = Ge(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Hd).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Zi = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, jd = Ge(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Zi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), qc = Ge(/^!?\[(label)\]\[(ref)\]/).replace("label", Zi).replace("ref", Bo).getRegex(), Hc = Ge(/^!?\[(ref)\](?:\[\])?/).replace("ref", Bo).getRegex(), Vd = Ge("reflink|nolink(?!\\()", "g").replace("reflink", qc).replace("nolink", Hc).getRegex(), Ho = {
  _backpedal: ei,
  // only used for GFM url
  anyPunctuation: zd,
  autolink: qd,
  blockSkip: Md,
  br: Fc,
  code: Id,
  del: ei,
  emStrongLDelim: Dd,
  emStrongRDelimAst: $d,
  emStrongRDelimUnd: Ud,
  escape: Rd,
  link: jd,
  nolink: Hc,
  punctuation: Od,
  reflink: qc,
  reflinkSearch: Vd,
  tag: Wd,
  text: Ld,
  url: ei
}, Kd = {
  ...Ho,
  link: Ge(/^!?\[(label)\]\((.*?)\)/).replace("label", Zi).getRegex(),
  reflink: Ge(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Zi).getRegex()
}, lo = {
  ...Ho,
  emStrongRDelimAst: Bd,
  emStrongLDelim: Fd,
  url: Ge(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Gd = {
  ...lo,
  br: Ge(Fc).replace("{2,}", "*").getRegex(),
  text: Ge(lo.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Ai = {
  normal: zo,
  gfm: Ed,
  pedantic: Cd
}, Ms = {
  normal: Ho,
  gfm: lo,
  breaks: Gd,
  pedantic: Kd
}, Yd = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, nl = (e) => Yd[e];
function on(e, t) {
  if (t) {
    if (Ot.escapeTest.test(e))
      return e.replace(Ot.escapeReplace, nl);
  } else if (Ot.escapeTestNoEncode.test(e))
    return e.replace(Ot.escapeReplaceNoEncode, nl);
  return e;
}
function sl(e) {
  try {
    e = encodeURI(e).replace(Ot.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function il(e, t) {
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
function Ds(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let i = 0;
  for (; i < s && e.charAt(s - i - 1) === t; )
    i++;
  return e.slice(0, s - i);
}
function Xd(e, t) {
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
function rl(e, t, n, s, i) {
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
function Zd(e, t, n) {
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
var Ji = class {
  // set by the lexer
  constructor(e) {
    Je(this, "options");
    Je(this, "rules");
    // set by the lexer
    Je(this, "lexer");
    this.options = e || ns;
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
      const n = t[0], s = Zd(n, t[3] || "", this.rules);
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
`), Y = this.blockquote(D);
          r[r.length - 1] = Y, s = s.substring(0, s.length - M.raw.length) + Y.raw, i = i.substring(0, i.length - M.text.length) + Y.text;
          break;
        } else if ((_ == null ? void 0 : _.type) === "list") {
          const M = _, D = M.raw + `
` + n.join(`
`), Y = this.list(D);
          r[r.length - 1] = Y, s = s.substring(0, s.length - _.raw.length) + Y.raw, i = i.substring(0, i.length - M.raw.length) + Y.raw, n = D.substring(r.at(-1).raw.length).split(`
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
          const he = this.rules.other.nextBulletRegex(D), ge = this.rules.other.hrRegex(D), ke = this.rules.other.fencesBeginRegex(D), S = this.rules.other.headingBeginRegex(D), R = this.rules.other.htmlBeginRegex(D);
          for (; e; ) {
            const K = e.split(`
`, 1)[0];
            let X;
            if (_ = K, this.options.pedantic ? (_ = _.replace(this.rules.other.listReplaceNesting, "  "), X = _) : X = _.replace(this.rules.other.tabCharGlobal, "    "), ke.test(_) || S.test(_) || R.test(_) || he.test(_) || ge.test(_))
              break;
            if (X.search(this.rules.other.nonSpaceChar) >= D || !_.trim())
              f += `
` + X.slice(D);
            else {
              if (M || w.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || ke.test(w) || S.test(w) || ge.test(w))
                break;
              f += `
` + _;
            }
            !M && !_.trim() && (M = !0), d += K + `
`, e = e.substring(K.length + 1), w = X.slice(D);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(d) && (o = !0));
        let Y = null, Me;
        this.options.gfm && (Y = this.rules.other.listIsTask.exec(f), Y && (Me = Y[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: d,
          task: !!Y,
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
    const n = il(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = (o = t[3]) != null && o.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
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
        r.rows.push(il(a, r.header.length).map((l, d) => ({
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
        const r = Xd(t[2], "()");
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
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), rl(t, {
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
      return rl(n, i, n[0], this.lexer, this.rules);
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
}, wn = class co {
  constructor(t) {
    Je(this, "tokens");
    Je(this, "options");
    Je(this, "state");
    Je(this, "tokenizer");
    Je(this, "inlineQueue");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || ns, this.options.tokenizer = this.options.tokenizer || new Ji(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Ot,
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
    return new co(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new co(n).inlineTokens(t);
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
        this.options.extensions.startInline.forEach((Y) => {
          D = Y.call({ lexer: this }, M), typeof D == "number" && D >= 0 && (_ = Math.min(_, D));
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
}, Qi = class {
  // set by the parser
  constructor(e) {
    Je(this, "options");
    Je(this, "parser");
    this.options = e || ns;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    var r;
    const s = (r = (t || "").match(Ot.notSpaceStart)) == null ? void 0 : r[0], i = e.replace(Ot.endingNewline, "") + `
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
    const s = this.parser.parseInline(n), i = sl(e);
    if (i === null)
      return s;
    e = i;
    let r = '<a href="' + e + '"';
    return t && (r += ' title="' + on(t) + '"'), r += ">" + s + "</a>", r;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const i = sl(e);
    if (i === null)
      return on(n);
    e = i;
    let r = `<img src="${e}" alt="${n}"`;
    return t && (r += ` title="${on(t)}"`), r += ">", r;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : on(e.text);
  }
}, Wo = class {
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
}, kn = class uo {
  constructor(t) {
    Je(this, "options");
    Je(this, "renderer");
    Je(this, "textRenderer");
    this.options = t || ns, this.options.renderer = this.options.renderer || new Qi(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Wo();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new uo(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new uo(n).parseInline(t);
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
}, Yr, Di = (Yr = class {
  constructor(e) {
    Je(this, "options");
    Je(this, "block");
    this.options = e || ns;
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
    return this.block ? wn.lex : wn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? kn.parse : kn.parseInline;
  }
}, Je(Yr, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), Yr), Jd = class {
  constructor(...e) {
    Je(this, "defaults", Do());
    Je(this, "options", this.setOptions);
    Je(this, "parse", this.parseMarkdown(!0));
    Je(this, "parseInline", this.parseMarkdown(!1));
    Je(this, "Parser", kn);
    Je(this, "Renderer", Qi);
    Je(this, "TextRenderer", Wo);
    Je(this, "Lexer", wn);
    Je(this, "Tokenizer", Ji);
    Je(this, "Hooks", Di);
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
        const i = this.defaults.renderer || new Qi(this.defaults);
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
        const i = this.defaults.tokenizer || new Ji(this.defaults);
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
        const i = this.defaults.hooks || new Di();
        for (const r in n.hooks) {
          if (!(r in i))
            throw new Error(`hook '${r}' does not exist`);
          if (["options", "block"].includes(r))
            continue;
          const o = r, a = n.hooks[o], l = i[o];
          Di.passThroughHooks.has(r) ? i[o] = (d) => {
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
    return wn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return kn.parse(e, t ?? this.defaults);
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
      const a = r.hooks ? r.hooks.provideLexer() : e ? wn.lex : wn.lexInline, l = r.hooks ? r.hooks.provideParser() : e ? kn.parse : kn.parseInline;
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
}, ts = new Jd();
function Ue(e, t) {
  return ts.parse(e, t);
}
Ue.options = Ue.setOptions = function(e) {
  return ts.setOptions(e), Ue.defaults = ts.defaults, Nc(Ue.defaults), Ue;
};
Ue.getDefaults = Do;
Ue.defaults = ns;
Ue.use = function(...e) {
  return ts.use(...e), Ue.defaults = ts.defaults, Nc(Ue.defaults), Ue;
};
Ue.walkTokens = function(e, t) {
  return ts.walkTokens(e, t);
};
Ue.parseInline = ts.parseInline;
Ue.Parser = kn;
Ue.parser = kn.parse;
Ue.Renderer = Qi;
Ue.TextRenderer = Wo;
Ue.Lexer = wn;
Ue.lexer = wn.lex;
Ue.Tokenizer = Ji;
Ue.Hooks = Di;
Ue.parse = Ue;
Ue.options;
Ue.setOptions;
Ue.use;
Ue.walkTokens;
Ue.parseInline;
kn.parse;
wn.lex;
/*! @license DOMPurify 3.2.6 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.2.6/LICENSE */
const {
  entries: Wc,
  setPrototypeOf: ol,
  isFrozen: Qd,
  getPrototypeOf: ep,
  getOwnPropertyDescriptor: tp
} = Object;
let {
  freeze: Nt,
  seal: Yt,
  create: jc
} = Object, {
  apply: fo,
  construct: ho
} = typeof Reflect < "u" && Reflect;
Nt || (Nt = function(t) {
  return t;
});
Yt || (Yt = function(t) {
  return t;
});
fo || (fo = function(t, n, s) {
  return t.apply(n, s);
});
ho || (ho = function(t, n) {
  return new t(...n);
});
const Si = Pt(Array.prototype.forEach), np = Pt(Array.prototype.lastIndexOf), al = Pt(Array.prototype.pop), Fs = Pt(Array.prototype.push), sp = Pt(Array.prototype.splice), Fi = Pt(String.prototype.toLowerCase), Ur = Pt(String.prototype.toString), ll = Pt(String.prototype.match), $s = Pt(String.prototype.replace), ip = Pt(String.prototype.indexOf), rp = Pt(String.prototype.trim), Qt = Pt(Object.prototype.hasOwnProperty), Ct = Pt(RegExp.prototype.test), Bs = op(TypeError);
function Pt(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++)
      s[i - 1] = arguments[i];
    return fo(e, t, s);
  };
}
function op(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++)
      n[s] = arguments[s];
    return ho(e, n);
  };
}
function Ie(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Fi;
  ol && ol(e, null);
  let s = t.length;
  for (; s--; ) {
    let i = t[s];
    if (typeof i == "string") {
      const r = n(i);
      r !== i && (Qd(t) || (t[s] = r), i = r);
    }
    e[i] = !0;
  }
  return e;
}
function ap(e) {
  for (let t = 0; t < e.length; t++)
    Qt(e, t) || (e[t] = null);
  return e;
}
function _n(e) {
  const t = jc(null);
  for (const [n, s] of Wc(e))
    Qt(e, n) && (Array.isArray(s) ? t[n] = ap(s) : s && typeof s == "object" && s.constructor === Object ? t[n] = _n(s) : t[n] = s);
  return t;
}
function Us(e, t) {
  for (; e !== null; ) {
    const s = tp(e, t);
    if (s) {
      if (s.get)
        return Pt(s.get);
      if (typeof s.value == "function")
        return Pt(s.value);
    }
    e = ep(e);
  }
  function n() {
    return null;
  }
  return n;
}
const cl = Nt(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), zr = Nt(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), qr = Nt(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), lp = Nt(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), Hr = Nt(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), cp = Nt(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), ul = Nt(["#text"]), fl = Nt(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), Wr = Nt(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), hl = Nt(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Ei = Nt(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), up = Yt(/\{\{[\w\W]*|[\w\W]*\}\}/gm), fp = Yt(/<%[\w\W]*|[\w\W]*%>/gm), hp = Yt(/\$\{[\w\W]*/gm), dp = Yt(/^data-[\-\w.\u00B7-\uFFFF]+$/), pp = Yt(/^aria-[\-\w]+$/), Vc = Yt(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), gp = Yt(/^(?:\w+script|data):/i), mp = Yt(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Kc = Yt(/^html$/i), _p = Yt(/^[a-z][.\w]*(-[.\w]+)+$/i);
var dl = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ARIA_ATTR: pp,
  ATTR_WHITESPACE: mp,
  CUSTOM_ELEMENT: _p,
  DATA_ATTR: dp,
  DOCTYPE_NAME: Kc,
  ERB_EXPR: fp,
  IS_ALLOWED_URI: Vc,
  IS_SCRIPT_OR_DATA: gp,
  MUSTACHE_EXPR: up,
  TMPLIT_EXPR: hp
});
const zs = {
  element: 1,
  text: 3,
  // Deprecated
  progressingInstruction: 7,
  comment: 8,
  document: 9
}, yp = function() {
  return typeof window > "u" ? null : window;
}, vp = function(t, n) {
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
}, pl = function() {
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
function Gc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : yp();
  const t = (ie) => Gc(ie);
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
  } = e, D = l.prototype, Y = Us(D, "cloneNode"), Me = Us(D, "remove"), he = Us(D, "nextSibling"), ge = Us(D, "childNodes"), ke = Us(D, "parentNode");
  if (typeof o == "function") {
    const ie = n.createElement("template");
    ie.content && ie.content.ownerDocument && (n = ie.content.ownerDocument);
  }
  let S, R = "";
  const {
    implementation: K,
    createNodeIterator: X,
    createDocumentFragment: Se,
    getElementsByTagName: ze
  } = n, {
    importNode: Xe
  } = s;
  let Le = pl();
  t.isSupported = typeof Wc == "function" && typeof ke == "function" && K && K.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: _e,
    ERB_EXPR: Ze,
    TMPLIT_EXPR: et,
    DATA_ATTR: at,
    ARIA_ATTR: fe,
    IS_SCRIPT_OR_DATA: pe,
    ATTR_WHITESPACE: le,
    CUSTOM_ELEMENT: lt
  } = dl;
  let {
    IS_ALLOWED_URI: nt
  } = dl, xe = null;
  const ye = Ie({}, [...cl, ...zr, ...qr, ...Hr, ...ul]);
  let qe = null;
  const it = Ie({}, [...fl, ...Wr, ...hl, ...Ei]);
  let Oe = Object.seal(jc(null, {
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
  })), pt = null, ut = null, gt = !0, z = !0, Ee = !1, ae = !0, m = !1, g = !0, x = !1, N = !1, L = !1, O = !1, q = !1, $ = !1, F = !0, P = !1;
  const se = "user-content-";
  let H = !0, G = !1, J = {}, ce = null;
  const Te = Ie({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let V = null;
  const Ye = Ie({}, ["audio", "video", "img", "source", "image", "track"]);
  let Ce = null;
  const rt = Ie({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), h = "http://www.w3.org/1998/Math/MathML", v = "http://www.w3.org/2000/svg", C = "http://www.w3.org/1999/xhtml";
  let A = C, U = !1, j = null;
  const Q = Ie({}, [h, v, C], Ur);
  let ve = Ie({}, ["mi", "mo", "mn", "ms", "mtext"]), Ae = Ie({}, ["annotation-xml"]);
  const He = Ie({}, ["title", "style", "font", "a", "script"]);
  let We = null;
  const ft = ["application/xhtml+xml", "text/html"], ct = "text/html";
  let Re = null, Xt = null;
  const $t = n.createElement("form"), fi = function(b) {
    return b instanceof RegExp || b instanceof Function;
  }, ss = function() {
    let b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(Xt && Xt === b)) {
      if ((!b || typeof b != "object") && (b = {}), b = _n(b), We = // eslint-disable-next-line unicorn/prefer-includes
      ft.indexOf(b.PARSER_MEDIA_TYPE) === -1 ? ct : b.PARSER_MEDIA_TYPE, Re = We === "application/xhtml+xml" ? Ur : Fi, xe = Qt(b, "ALLOWED_TAGS") ? Ie({}, b.ALLOWED_TAGS, Re) : ye, qe = Qt(b, "ALLOWED_ATTR") ? Ie({}, b.ALLOWED_ATTR, Re) : it, j = Qt(b, "ALLOWED_NAMESPACES") ? Ie({}, b.ALLOWED_NAMESPACES, Ur) : Q, Ce = Qt(b, "ADD_URI_SAFE_ATTR") ? Ie(_n(rt), b.ADD_URI_SAFE_ATTR, Re) : rt, V = Qt(b, "ADD_DATA_URI_TAGS") ? Ie(_n(Ye), b.ADD_DATA_URI_TAGS, Re) : Ye, ce = Qt(b, "FORBID_CONTENTS") ? Ie({}, b.FORBID_CONTENTS, Re) : Te, pt = Qt(b, "FORBID_TAGS") ? Ie({}, b.FORBID_TAGS, Re) : _n({}), ut = Qt(b, "FORBID_ATTR") ? Ie({}, b.FORBID_ATTR, Re) : _n({}), J = Qt(b, "USE_PROFILES") ? b.USE_PROFILES : !1, gt = b.ALLOW_ARIA_ATTR !== !1, z = b.ALLOW_DATA_ATTR !== !1, Ee = b.ALLOW_UNKNOWN_PROTOCOLS || !1, ae = b.ALLOW_SELF_CLOSE_IN_ATTR !== !1, m = b.SAFE_FOR_TEMPLATES || !1, g = b.SAFE_FOR_XML !== !1, x = b.WHOLE_DOCUMENT || !1, O = b.RETURN_DOM || !1, q = b.RETURN_DOM_FRAGMENT || !1, $ = b.RETURN_TRUSTED_TYPE || !1, L = b.FORCE_BODY || !1, F = b.SANITIZE_DOM !== !1, P = b.SANITIZE_NAMED_PROPS || !1, H = b.KEEP_CONTENT !== !1, G = b.IN_PLACE || !1, nt = b.ALLOWED_URI_REGEXP || Vc, A = b.NAMESPACE || C, ve = b.MATHML_TEXT_INTEGRATION_POINTS || ve, Ae = b.HTML_INTEGRATION_POINTS || Ae, Oe = b.CUSTOM_ELEMENT_HANDLING || {}, b.CUSTOM_ELEMENT_HANDLING && fi(b.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (Oe.tagNameCheck = b.CUSTOM_ELEMENT_HANDLING.tagNameCheck), b.CUSTOM_ELEMENT_HANDLING && fi(b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (Oe.attributeNameCheck = b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), b.CUSTOM_ELEMENT_HANDLING && typeof b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (Oe.allowCustomizedBuiltInElements = b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), m && (z = !1), q && (O = !0), J && (xe = Ie({}, ul), qe = [], J.html === !0 && (Ie(xe, cl), Ie(qe, fl)), J.svg === !0 && (Ie(xe, zr), Ie(qe, Wr), Ie(qe, Ei)), J.svgFilters === !0 && (Ie(xe, qr), Ie(qe, Wr), Ie(qe, Ei)), J.mathMl === !0 && (Ie(xe, Hr), Ie(qe, hl), Ie(qe, Ei))), b.ADD_TAGS && (xe === ye && (xe = _n(xe)), Ie(xe, b.ADD_TAGS, Re)), b.ADD_ATTR && (qe === it && (qe = _n(qe)), Ie(qe, b.ADD_ATTR, Re)), b.ADD_URI_SAFE_ATTR && Ie(Ce, b.ADD_URI_SAFE_ATTR, Re), b.FORBID_CONTENTS && (ce === Te && (ce = _n(ce)), Ie(ce, b.FORBID_CONTENTS, Re)), H && (xe["#text"] = !0), x && Ie(xe, ["html", "head", "body"]), xe.table && (Ie(xe, ["tbody"]), delete pt.tbody), b.TRUSTED_TYPES_POLICY) {
        if (typeof b.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw Bs('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof b.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw Bs('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        S = b.TRUSTED_TYPES_POLICY, R = S.createHTML("");
      } else
        S === void 0 && (S = vp(M, i)), S !== null && typeof R == "string" && (R = S.createHTML(""));
      Nt && Nt(b), Xt = b;
    }
  }, Bt = Ie({}, [...zr, ...qr, ...lp]), hi = Ie({}, [...Hr, ...cp]), zn = function(b) {
    let B = ke(b);
    (!B || !B.tagName) && (B = {
      namespaceURI: A,
      tagName: "template"
    });
    const ee = Fi(b.tagName), De = Fi(B.tagName);
    return j[b.namespaceURI] ? b.namespaceURI === v ? B.namespaceURI === C ? ee === "svg" : B.namespaceURI === h ? ee === "svg" && (De === "annotation-xml" || ve[De]) : !!Bt[ee] : b.namespaceURI === h ? B.namespaceURI === C ? ee === "math" : B.namespaceURI === v ? ee === "math" && Ae[De] : !!hi[ee] : b.namespaceURI === C ? B.namespaceURI === v && !Ae[De] || B.namespaceURI === h && !ve[De] ? !1 : !hi[ee] && (He[ee] || !Bt[ee]) : !!(We === "application/xhtml+xml" && j[b.namespaceURI]) : !1;
  }, Mt = function(b) {
    Fs(t.removed, {
      element: b
    });
    try {
      ke(b).removeChild(b);
    } catch {
      Me(b);
    }
  }, Sn = function(b, B) {
    try {
      Fs(t.removed, {
        attribute: B.getAttributeNode(b),
        from: B
      });
    } catch {
      Fs(t.removed, {
        attribute: null,
        from: B
      });
    }
    if (B.removeAttribute(b), b === "is")
      if (O || q)
        try {
          Mt(B);
        } catch {
        }
      else
        try {
          B.setAttribute(b, "");
        } catch {
        }
  }, qn = function(b) {
    let B = null, ee = null;
    if (L)
      b = "<remove></remove>" + b;
    else {
      const st = ll(b, /^[\r\n\t ]+/);
      ee = st && st[0];
    }
    We === "application/xhtml+xml" && A === C && (b = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + b + "</body></html>");
    const De = S ? S.createHTML(b) : b;
    if (A === C)
      try {
        B = new _().parseFromString(De, We);
      } catch {
      }
    if (!B || !B.documentElement) {
      B = K.createDocument(A, "template", null);
      try {
        B.documentElement.innerHTML = U ? R : De;
      } catch {
      }
    }
    const mt = B.body || B.documentElement;
    return b && ee && mt.insertBefore(n.createTextNode(ee), mt.childNodes[0] || null), A === C ? ze.call(B, x ? "html" : "body")[0] : x ? B.documentElement : mt;
  }, ks = function(b) {
    return X.call(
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
  function Ht(ie, b, B) {
    Si(ie, (ee) => {
      ee.call(t, b, B, Xt);
    });
  }
  const Ts = function(b) {
    let B = null;
    if (Ht(Le.beforeSanitizeElements, b, null), is(b))
      return Mt(b), !0;
    const ee = Re(b.nodeName);
    if (Ht(Le.uponSanitizeElement, b, {
      tagName: ee,
      allowedTags: xe
    }), g && b.hasChildNodes() && !xs(b.firstElementChild) && Ct(/<[/\w!]/g, b.innerHTML) && Ct(/<[/\w!]/g, b.textContent) || b.nodeType === zs.progressingInstruction || g && b.nodeType === zs.comment && Ct(/<[/\w]/g, b.data))
      return Mt(b), !0;
    if (!xe[ee] || pt[ee]) {
      if (!pt[ee] && di(ee) && (Oe.tagNameCheck instanceof RegExp && Ct(Oe.tagNameCheck, ee) || Oe.tagNameCheck instanceof Function && Oe.tagNameCheck(ee)))
        return !1;
      if (H && !ce[ee]) {
        const De = ke(b) || b.parentNode, mt = ge(b) || b.childNodes;
        if (mt && De) {
          const st = mt.length;
          for (let xt = st - 1; xt >= 0; --xt) {
            const Zt = Y(mt[xt], !0);
            Zt.__removalCount = (b.__removalCount || 0) + 1, De.insertBefore(Zt, he(b));
          }
        }
      }
      return Mt(b), !0;
    }
    return b instanceof l && !zn(b) || (ee === "noscript" || ee === "noembed" || ee === "noframes") && Ct(/<\/no(script|embed|frames)/i, b.innerHTML) ? (Mt(b), !0) : (m && b.nodeType === zs.text && (B = b.textContent, Si([_e, Ze, et], (De) => {
      B = $s(B, De, " ");
    }), b.textContent !== B && (Fs(t.removed, {
      element: b.cloneNode()
    }), b.textContent = B)), Ht(Le.afterSanitizeElements, b, null), !1);
  }, As = function(b, B, ee) {
    if (F && (B === "id" || B === "name") && (ee in n || ee in $t))
      return !1;
    if (!(z && !ut[B] && Ct(at, B))) {
      if (!(gt && Ct(fe, B))) {
        if (!qe[B] || ut[B]) {
          if (
            // First condition does a very basic check if a) it's basically a valid custom element tagname AND
            // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
            !(di(b) && (Oe.tagNameCheck instanceof RegExp && Ct(Oe.tagNameCheck, b) || Oe.tagNameCheck instanceof Function && Oe.tagNameCheck(b)) && (Oe.attributeNameCheck instanceof RegExp && Ct(Oe.attributeNameCheck, B) || Oe.attributeNameCheck instanceof Function && Oe.attributeNameCheck(B)) || // Alternative, second condition checks if it's an `is`-attribute, AND
            // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            B === "is" && Oe.allowCustomizedBuiltInElements && (Oe.tagNameCheck instanceof RegExp && Ct(Oe.tagNameCheck, ee) || Oe.tagNameCheck instanceof Function && Oe.tagNameCheck(ee)))
          ) return !1;
        } else if (!Ce[B]) {
          if (!Ct(nt, $s(ee, le, ""))) {
            if (!((B === "src" || B === "xlink:href" || B === "href") && b !== "script" && ip(ee, "data:") === 0 && V[b])) {
              if (!(Ee && !Ct(pe, $s(ee, le, "")))) {
                if (ee)
                  return !1;
              }
            }
          }
        }
      }
    }
    return !0;
  }, di = function(b) {
    return b !== "annotation-xml" && ll(b, lt);
  }, rs = function(b) {
    Ht(Le.beforeSanitizeAttributes, b, null);
    const {
      attributes: B
    } = b;
    if (!B || is(b))
      return;
    const ee = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: qe,
      forceKeepAttr: void 0
    };
    let De = B.length;
    for (; De--; ) {
      const mt = B[De], {
        name: st,
        namespaceURI: xt,
        value: Zt
      } = mt, En = Re(st), Hn = Zt;
      let vt = st === "value" ? Hn : rp(Hn);
      if (ee.attrName = En, ee.attrValue = vt, ee.keepAttr = !0, ee.forceKeepAttr = void 0, Ht(Le.uponSanitizeAttribute, b, ee), vt = ee.attrValue, P && (En === "id" || En === "name") && (Sn(st, b), vt = se + vt), g && Ct(/((--!?|])>)|<\/(style|title)/i, vt)) {
        Sn(st, b);
        continue;
      }
      if (ee.forceKeepAttr)
        continue;
      if (!ee.keepAttr) {
        Sn(st, b);
        continue;
      }
      if (!ae && Ct(/\/>/i, vt)) {
        Sn(st, b);
        continue;
      }
      m && Si([_e, Ze, et], (Cn) => {
        vt = $s(vt, Cn, " ");
      });
      const pi = Re(b.nodeName);
      if (!As(pi, En, vt)) {
        Sn(st, b);
        continue;
      }
      if (S && typeof M == "object" && typeof M.getAttributeType == "function" && !xt)
        switch (M.getAttributeType(pi, En)) {
          case "TrustedHTML": {
            vt = S.createHTML(vt);
            break;
          }
          case "TrustedScriptURL": {
            vt = S.createScriptURL(vt);
            break;
          }
        }
      if (vt !== Hn)
        try {
          xt ? b.setAttributeNS(xt, st, vt) : b.setAttribute(st, vt), is(b) ? Mt(b) : al(t.removed);
        } catch {
          Sn(st, b);
        }
    }
    Ht(Le.afterSanitizeAttributes, b, null);
  }, os = function ie(b) {
    let B = null;
    const ee = ks(b);
    for (Ht(Le.beforeSanitizeShadowDOM, b, null); B = ee.nextNode(); )
      Ht(Le.uponSanitizeShadowNode, B, null), Ts(B), rs(B), B.content instanceof r && ie(B.content);
    Ht(Le.afterSanitizeShadowDOM, b, null);
  };
  return t.sanitize = function(ie) {
    let b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, B = null, ee = null, De = null, mt = null;
    if (U = !ie, U && (ie = "<!-->"), typeof ie != "string" && !xs(ie))
      if (typeof ie.toString == "function") {
        if (ie = ie.toString(), typeof ie != "string")
          throw Bs("dirty is not a string, aborting");
      } else
        throw Bs("toString is not a function");
    if (!t.isSupported)
      return ie;
    if (N || ss(b), t.removed = [], typeof ie == "string" && (G = !1), G) {
      if (ie.nodeName) {
        const Zt = Re(ie.nodeName);
        if (!xe[Zt] || pt[Zt])
          throw Bs("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (ie instanceof a)
      B = qn("<!---->"), ee = B.ownerDocument.importNode(ie, !0), ee.nodeType === zs.element && ee.nodeName === "BODY" || ee.nodeName === "HTML" ? B = ee : B.appendChild(ee);
    else {
      if (!O && !m && !x && // eslint-disable-next-line unicorn/prefer-includes
      ie.indexOf("<") === -1)
        return S && $ ? S.createHTML(ie) : ie;
      if (B = qn(ie), !B)
        return O ? null : $ ? R : "";
    }
    B && L && Mt(B.firstChild);
    const st = ks(G ? ie : B);
    for (; De = st.nextNode(); )
      Ts(De), rs(De), De.content instanceof r && os(De.content);
    if (G)
      return ie;
    if (O) {
      if (q)
        for (mt = Se.call(B.ownerDocument); B.firstChild; )
          mt.appendChild(B.firstChild);
      else
        mt = B;
      return (qe.shadowroot || qe.shadowrootmode) && (mt = Xe.call(s, mt, !0)), mt;
    }
    let xt = x ? B.outerHTML : B.innerHTML;
    return x && xe["!doctype"] && B.ownerDocument && B.ownerDocument.doctype && B.ownerDocument.doctype.name && Ct(Kc, B.ownerDocument.doctype.name) && (xt = "<!DOCTYPE " + B.ownerDocument.doctype.name + `>
` + xt), m && Si([_e, Ze, et], (Zt) => {
      xt = $s(xt, Zt, " ");
    }), S && $ ? S.createHTML(xt) : xt;
  }, t.setConfig = function() {
    let ie = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ss(ie), N = !0;
  }, t.clearConfig = function() {
    Xt = null, N = !1;
  }, t.isValidAttribute = function(ie, b, B) {
    Xt || ss({});
    const ee = Re(ie), De = Re(b);
    return As(ee, De, B);
  }, t.addHook = function(ie, b) {
    typeof b == "function" && Fs(Le[ie], b);
  }, t.removeHook = function(ie, b) {
    if (b !== void 0) {
      const B = np(Le[ie], b);
      return B === -1 ? void 0 : sp(Le[ie], B, 1)[0];
    }
    return al(Le[ie]);
  }, t.removeHooks = function(ie) {
    Le[ie] = [];
  }, t.removeAllHooks = function() {
    Le = pl();
  }, t;
}
var jo = Gc();
jo.addHook("uponSanitizeElement", (e, t) => {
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
jo.addHook("afterSanitizeAttributes", (e) => {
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
function bp(e) {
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
  return jo.sanitize(e, t);
}
Ue.setOptions({
  renderer: new Ue.Renderer(),
  gfm: !0,
  breaks: !0
});
const $i = (e) => bp(Ue(e || "")), wp = { class: "askai" }, kp = { class: "askai__bar" }, xp = ["value", "placeholder", "disabled", "aria-label", "onKeydown"], Tp = ["disabled", "title", "aria-label"], Ap = {
  key: 0,
  class: "askai__new-hint"
}, Sp = { class: "askai__intro" }, Ep = { class: "askai__title" }, Cp = {
  key: 0,
  class: "askai__subtitle"
}, Rp = {
  key: 0,
  class: "askai__suggestions"
}, Ip = ["disabled", "onClick"], Lp = ["aria-live"], Op = {
  key: 0,
  class: "askai__question"
}, Np = {
  key: 1,
  class: "askai__system"
}, Pp = ["innerHTML"], Mp = {
  key: 0,
  class: "askai__sources"
}, Dp = ["title"], Fp = {
  key: 0,
  class: "askai__thinking",
  role: "status",
  "aria-live": "polite"
}, $p = { class: "askai__thinking-text" }, Bp = { class: "askai__foot" }, Up = { key: 0 }, zp = /* @__PURE__ */ sc({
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
    }, Y = () => {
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
      const K = S.offsetHeight - R.offsetHeight, X = getComputedStyle(R), Se = parseFloat(X.paddingTop) + parseFloat(X.paddingBottom), ze = Math.ceil(K + Se + o.value.getBoundingClientRect().height);
      Math.abs(ze - Me) < 3 || (Me = ze, window.parent.postMessage({ type: "WIDGET_RESIZE", height: ze }, "*"));
    };
    let ge = null;
    const ke = ue(
      () => l.value.reduce((S, { message: R, index: K }) => S + n.displayText(K, R.message || "").length, 0)
    );
    return Vt(
      () => [l.value.length, ke.value, n.loading],
      () => _s(() => {
        r.value && (r.value.scrollTop = r.value.scrollHeight);
      })
    ), Vt(() => n.active, (S) => {
      S && Y();
    }), cr(() => {
      n.active && Y(), window.addEventListener("keydown", D), o.value && typeof ResizeObserver < "u" && (ge = new ResizeObserver(() => he()), ge.observe(o.value)), he();
    }), ac(() => {
      window.removeEventListener("keydown", D), ge == null || ge.disconnect(), ge = null;
    }), (S, R) => (k(), T("div", wp, [
      y("div", kp, [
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
          onKeydown: Mi(Qn(w, ["prevent"]), ["enter"])
        }, null, 40, xp),
        S.canStartNewChat ? (k(), T("button", {
          key: 0,
          type: "button",
          class: $e(["askai__new", { "askai__new--armed": S.newChatArmed }]),
          disabled: S.startingNewChat,
          title: S.newChatArmed ? "This ends the current chat — click again to confirm" : "Start a new chat",
          "aria-label": S.newChatArmed ? "Confirm starting a new chat" : "Start a new chat",
          onClick: R[0] || (R[0] = (K) => s("newChat")),
          onBlur: R[1] || (R[1] = (K) => s("cancelNewChat"))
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
          S.newChatArmed ? (k(), T("span", Ap, "Click again to confirm")) : ne("", !0)
        ], 42, Tp)) : ne("", !0),
        y("button", {
          type: "button",
          class: "askai__close",
          "aria-label": "Close",
          title: "Close (Esc)",
          onClick: R[2] || (R[2] = (K) => s("close"))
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
          d.value ? (k(), T(Be, { key: 1 }, [
            (k(!0), T(Be, null, wt(l.value, ({ message: K, index: X }) => (k(), T("div", {
              key: X,
              class: "askai__turn",
              "aria-live": S.isStreaming(X) ? "off" : "polite"
            }, [
              K.message_type === "user" ? (k(), T("p", Op, te(K.message), 1)) : K.message_type === "system" ? (k(), T("p", Np, te(K.message), 1)) : (k(), T(Be, { key: 2 }, [
                y("div", {
                  class: $e(["askai__answer", { "askai__answer--streaming": S.isStreaming(X) }]),
                  innerHTML: E($i)(S.isStreaming(X) ? S.displayText(X, K.message || "") : K.message || "")
                }, null, 10, Pp),
                S.showCitations && !S.isStreaming(X) && K.sources && K.sources.length ? (k(), T("div", Mp, [
                  R[8] || (R[8] = y("span", { class: "askai__label" }, "Sources", -1)),
                  (k(!0), T(Be, null, wt(K.sources, (Se, ze) => (k(), T("span", {
                    key: ze,
                    class: "askai__source",
                    title: S.citationTooltip(Se)
                  }, te(S.citationLabel(Se)), 9, Dp))), 128))
                ])) : ne("", !0)
              ], 64))
            ], 8, Lp))), 128)),
            S.loading ? (k(), T("div", Fp, [
              R[9] || (R[9] = y("span", { class: "askai__dot" }, null, -1)),
              R[10] || (R[10] = y("span", { class: "askai__dot" }, null, -1)),
              R[11] || (R[11] = y("span", { class: "askai__dot" }, null, -1)),
              y("span", $p, te(S.showCitations ? "Searching the knowledge base" : "Thinking"), 1)
            ])) : ne("", !0)
          ], 64)) : (k(), T(Be, { key: 0 }, [
            y("div", Sp, [
              y("h2", Ep, te(S.welcomeTitle || `Ask ${S.agentName}`), 1),
              S.welcomeSubtitle ? (k(), T("p", Cp, te(S.welcomeSubtitle), 1)) : ne("", !0)
            ]),
            S.suggestions.length && !S.draft.trim() ? (k(), T("div", Rp, [
              R[7] || (R[7] = y("p", { class: "askai__label" }, "Suggested", -1)),
              (k(!0), T(Be, null, wt(S.suggestions, (K) => (k(), T("button", {
                key: K,
                type: "button",
                class: "askai__suggestion",
                disabled: !S.inputEnabled,
                onClick: (X) => _(K)
              }, [
                y("span", null, te(K), 1),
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
              ], 8, Ip))), 128))
            ])) : ne("", !0)
          ], 64))
        ], 512)
      ], 512),
      y("div", Bp, [
        S.disclaimer ? (k(), T("span", Up, te(S.disclaimer), 1)) : ne("", !0),
        R[12] || (R[12] = y("a", {
          class: "askai__brand",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Powered by Growmiq mini", -1))
      ])
    ]));
  }
}), Yc = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, qp = /* @__PURE__ */ Yc(zp, [["__scopeId", "data-v-213b5b9d"]]), js = [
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
], Hp = (e) => (e || "").split("").reduce((t, n) => t + n.charCodeAt(0), 0) % js.length, Wp = (e) => {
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
}, jp = (e, t) => {
  const n = typeof t == "number" && Number.isFinite(t) ? t : Hp(e);
  return Wp(n);
}, gl = (e) => {
  var t;
  return !!((t = e == null ? void 0 : e.attributes) != null && t.end_chat);
}, ml = "AI can make mistakes. Check important info.";
function Vp(e, t = !1) {
  return e !== !1 && !t;
}
const Xc = (e) => !!e && (/^https?:\/\//i.test(e) || e.startsWith("data:")), Kp = (e, t) => e ? Xc(e) || e.startsWith("blob:") ? e : `${t.replace(/\/api\/v1\/?$/, "")}${e.startsWith("/") ? "" : "/"}${e}` : "";
function _l() {
  return typeof window < "u" && window.APP_CONFIG ? window.APP_CONFIG : {};
}
const oi = {
  get API_URL() {
    return _l().API_URL || "http://localhost:8000/api/v1";
  },
  get WS_URL() {
    return _l().WS_URL || "ws://localhost:8000";
  }
};
function er(e) {
  return Kp(e, oi.API_URL);
}
function Gp(e) {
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
  })), a = ue(() => er(e.value.photo_url)), l = ue(() => {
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
const Yp = /* @__PURE__ */ new Set(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]), Xp = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);
[...Yp, ...Xp];
function Zp(e, t) {
  const n = re([]), s = re(!1), i = re(null), r = (R) => {
    if (R === 0) return "0 Bytes";
    const K = 1024, X = ["Bytes", "KB", "MB", "GB"], Se = Math.floor(Math.log(R) / Math.log(K));
    return parseFloat((R / Math.pow(K, Se)).toFixed(2)) + " " + X[Se];
  }, o = (R) => R.startsWith("image/"), a = (R) => R ? er(R) : "", l = (R) => {
    const K = R.file_url || R.url;
    return K ? er(K) : "";
  }, d = async (R) => {
    const K = R.target;
    K.files && K.files.length > 0 && (await Y(Array.from(K.files)), K.value = "");
  }, f = async (R) => {
    var X;
    R.preventDefault();
    const K = (X = R.dataTransfer) == null ? void 0 : X.files;
    K && K.length > 0 && await Y(Array.from(K));
  }, w = (R) => {
    R.preventDefault();
  }, _ = (R) => {
    R.preventDefault();
  }, M = async (R) => {
    var Se;
    const K = (Se = R.clipboardData) == null ? void 0 : Se.items;
    if (!K) return;
    const X = [];
    for (const ze of Array.from(K))
      if (ze.kind === "file") {
        const Xe = ze.getAsFile();
        Xe && X.push(Xe);
      }
    X.length > 0 && await Y(X);
  }, D = async (R, K = 500) => new Promise((X, Se) => {
    const ze = new FileReader();
    ze.onload = (Xe) => {
      var _e;
      const Le = new Image();
      Le.onload = () => {
        const Ze = document.createElement("canvas");
        let et = Le.width, at = Le.height;
        const fe = 1920;
        (et > fe || at > fe) && (et > at ? (at = at / et * fe, et = fe) : (et = et / at * fe, at = fe)), Ze.width = et, Ze.height = at;
        const pe = Ze.getContext("2d");
        if (!pe) {
          Se(new Error("Failed to get canvas context"));
          return;
        }
        pe.drawImage(Le, 0, 0, et, at);
        let le = 0.9;
        const lt = () => {
          Ze.toBlob((nt) => {
            if (!nt) {
              Se(new Error("Failed to compress image"));
              return;
            }
            if (nt.size / 1024 > K && le > 0.3)
              le -= 0.1, lt();
            else {
              const ye = new FileReader();
              ye.onload = () => {
                const qe = ye.result.split(",")[1];
                X({ blob: nt, base64: qe });
              }, ye.readAsDataURL(nt);
            }
          }, R.type === "image/png" ? "image/png" : "image/jpeg", le);
        };
        lt();
      }, Le.onerror = () => Se(new Error("Failed to load image")), Le.src = (_e = Xe.target) == null ? void 0 : _e.result;
    }, ze.onerror = () => Se(new Error("Failed to read file")), ze.readAsDataURL(R);
  }), Y = async (R) => {
    if (n.value.length >= 3) {
      alert("Maximum 3 files allowed per message");
      return;
    }
    const Xe = 3 - n.value.length, Le = R.slice(0, Xe);
    R.length > Xe && alert(`Only ${Xe} more file(s) can be uploaded. Maximum 3 files per message.`);
    for (const _e of Le)
      try {
        if (n.value.some((fe) => fe.filename === _e.name)) {
          console.warn(`File ${_e.name} is already selected`), alert(`File "${_e.name}" is already selected`);
          continue;
        }
        const et = _e.type.startsWith("image/"), at = et ? 5242880 : 10485760;
        if (_e.size > at) {
          const fe = at / 1048576;
          console.error(`File ${_e.name} is too large. Maximum size is ${fe}MB`), alert(`File "${_e.name}" is too large. Maximum size for ${et ? "images" : "documents"} is ${fe}MB`);
          continue;
        }
        if (et)
          try {
            const { blob: fe, base64: pe } = await D(_e, 500), le = fe.size;
            console.log(`Compressed ${_e.name}: ${(_e.size / 1024).toFixed(2)}KB → ${(le / 1024).toFixed(2)}KB`), n.value.push({
              content: pe,
              filename: _e.name,
              type: _e.type,
              size: le,
              url: URL.createObjectURL(fe),
              file_url: URL.createObjectURL(fe)
            });
          } catch (fe) {
            console.error("Image compression failed, uploading original:", fe);
            const pe = new FileReader();
            pe.onload = (le) => {
              var xe;
              const nt = ((xe = le.target) == null ? void 0 : xe.result).split(",")[1];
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
          const fe = new FileReader();
          fe.onload = (pe) => {
            var nt;
            const lt = ((nt = pe.target) == null ? void 0 : nt.result).split(",")[1];
            n.value.push({
              content: lt,
              filename: _e.name,
              type: _e.type || "application/octet-stream",
              size: _e.size,
              url: "",
              file_url: ""
            });
          }, fe.readAsDataURL(_e);
        }
      } catch (Ze) {
        console.error("File upload error:", Ze);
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
    uploadFiles: Y,
    removeAttachment: async (R) => {
      const K = n.value[R];
      if (K) {
        try {
          let X = K.url;
          if (X.startsWith("/uploads/") ? X = X.substring(9) : X.startsWith("/") && (X = X.substring(1)), Xc(X))
            try {
              X = new URL(X).pathname.replace(/^\/+/, "");
            } catch {
            }
          const Se = {};
          e.value && (Se.Authorization = `Bearer ${e.value}`);
          const ze = await fetch(`${oi.API_URL}/files/upload/${X}`, {
            method: "DELETE",
            headers: Se
          });
          if (ze.ok)
            console.log("File deleted successfully from backend.");
          else {
            const Xe = await ze.json();
            console.error("Failed to delete file:", Xe.detail);
          }
        } catch (X) {
          console.error("Error calling delete API:", X);
        }
        K.url && K.url.startsWith("blob:") && URL.revokeObjectURL(K.url), K.file_url && K.file_url.startsWith("blob:") && URL.revokeObjectURL(K.file_url), n.value.splice(R, 1);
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
const Bi = /* @__PURE__ */ Object.create(null);
Object.keys(dn).forEach((e) => {
  Bi[dn[e]] = e;
});
const po = { type: "error", data: "parser error" }, Zc = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", Jc = typeof ArrayBuffer == "function", Qc = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer, Vo = ({ type: e, data: t }, n, s) => Zc && t instanceof Blob ? n ? s(t) : yl(t, s) : Jc && (t instanceof ArrayBuffer || Qc(t)) ? n ? s(t) : yl(new Blob([t]), s) : s(dn[e] + (t || "")), yl = (e, t) => {
  const n = new FileReader();
  return n.onload = function() {
    const s = n.result.split(",")[1];
    t("b" + (s || ""));
  }, n.readAsDataURL(e);
};
function vl(e) {
  return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
let jr;
function Jp(e, t) {
  if (Zc && e.data instanceof Blob)
    return e.data.arrayBuffer().then(vl).then(t);
  if (Jc && (e.data instanceof ArrayBuffer || Qc(e.data)))
    return t(vl(e.data));
  Vo(e, !1, (n) => {
    jr || (jr = new TextEncoder()), t(jr.encode(n));
  });
}
const bl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Vs = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let e = 0; e < bl.length; e++)
  Vs[bl.charCodeAt(e)] = e;
const Qp = (e) => {
  let t = e.length * 0.75, n = e.length, s, i = 0, r, o, a, l;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  const d = new ArrayBuffer(t), f = new Uint8Array(d);
  for (s = 0; s < n; s += 4)
    r = Vs[e.charCodeAt(s)], o = Vs[e.charCodeAt(s + 1)], a = Vs[e.charCodeAt(s + 2)], l = Vs[e.charCodeAt(s + 3)], f[i++] = r << 2 | o >> 4, f[i++] = (o & 15) << 4 | a >> 2, f[i++] = (a & 3) << 6 | l & 63;
  return d;
}, eg = typeof ArrayBuffer == "function", Ko = (e, t) => {
  if (typeof e != "string")
    return {
      type: "message",
      data: eu(e, t)
    };
  const n = e.charAt(0);
  return n === "b" ? {
    type: "message",
    data: tg(e.substring(1), t)
  } : Bi[n] ? e.length > 1 ? {
    type: Bi[n],
    data: e.substring(1)
  } : {
    type: Bi[n]
  } : po;
}, tg = (e, t) => {
  if (eg) {
    const n = Qp(e);
    return eu(n, t);
  } else
    return { base64: !0, data: e };
}, eu = (e, t) => {
  switch (t) {
    case "blob":
      return e instanceof Blob ? e : new Blob([e]);
    case "arraybuffer":
    default:
      return e instanceof ArrayBuffer ? e : e.buffer;
  }
}, tu = "", ng = (e, t) => {
  const n = e.length, s = new Array(n);
  let i = 0;
  e.forEach((r, o) => {
    Vo(r, !1, (a) => {
      s[o] = a, ++i === n && t(s.join(tu));
    });
  });
}, sg = (e, t) => {
  const n = e.split(tu), s = [];
  for (let i = 0; i < n.length; i++) {
    const r = Ko(n[i], t);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function ig() {
  return new TransformStream({
    transform(e, t) {
      Jp(e, (n) => {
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
let Vr;
function Ci(e) {
  return e.reduce((t, n) => t + n.length, 0);
}
function Ri(e, t) {
  if (e[0].length === t)
    return e.shift();
  const n = new Uint8Array(t);
  let s = 0;
  for (let i = 0; i < t; i++)
    n[i] = e[0][s++], s === e[0].length && (e.shift(), s = 0);
  return e.length && s < e[0].length && (e[0] = e[0].slice(s)), n;
}
function rg(e, t) {
  Vr || (Vr = new TextDecoder());
  const n = [];
  let s = 0, i = -1, r = !1;
  return new TransformStream({
    transform(o, a) {
      for (n.push(o); ; ) {
        if (s === 0) {
          if (Ci(n) < 1)
            break;
          const l = Ri(n, 1);
          r = (l[0] & 128) === 128, i = l[0] & 127, i < 126 ? s = 3 : i === 126 ? s = 1 : s = 2;
        } else if (s === 1) {
          if (Ci(n) < 2)
            break;
          const l = Ri(n, 2);
          i = new DataView(l.buffer, l.byteOffset, l.length).getUint16(0), s = 3;
        } else if (s === 2) {
          if (Ci(n) < 8)
            break;
          const l = Ri(n, 8), d = new DataView(l.buffer, l.byteOffset, l.length), f = d.getUint32(0);
          if (f > Math.pow(2, 21) - 1) {
            a.enqueue(po);
            break;
          }
          i = f * Math.pow(2, 32) + d.getUint32(4), s = 3;
        } else {
          if (Ci(n) < i)
            break;
          const l = Ri(n, i);
          a.enqueue(Ko(r ? l : Vr.decode(l), t)), s = 0;
        }
        if (i === 0 || i > e) {
          a.enqueue(po);
          break;
        }
      }
    }
  });
}
const nu = 4;
function ht(e) {
  if (e) return og(e);
}
function og(e) {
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
const gr = typeof Promise == "function" && typeof Promise.resolve == "function" ? (t) => Promise.resolve().then(t) : (t, n) => n(t, 0), Wt = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), ag = "arraybuffer";
function su(e, ...t) {
  return t.reduce((n, s) => (e.hasOwnProperty(s) && (n[s] = e[s]), n), {});
}
const lg = Wt.setTimeout, cg = Wt.clearTimeout;
function mr(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = lg.bind(Wt), e.clearTimeoutFn = cg.bind(Wt)) : (e.setTimeoutFn = Wt.setTimeout.bind(Wt), e.clearTimeoutFn = Wt.clearTimeout.bind(Wt));
}
const ug = 1.33;
function fg(e) {
  return typeof e == "string" ? hg(e) : Math.ceil((e.byteLength || e.size) * ug);
}
function hg(e) {
  let t = 0, n = 0;
  for (let s = 0, i = e.length; s < i; s++)
    t = e.charCodeAt(s), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (s++, n += 4);
  return n;
}
function iu() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function dg(e) {
  let t = "";
  for (let n in e)
    e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t;
}
function pg(e) {
  let t = {}, n = e.split("&");
  for (let s = 0, i = n.length; s < i; s++) {
    let r = n[s].split("=");
    t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
  }
  return t;
}
class gg extends Error {
  constructor(t, n, s) {
    super(t), this.description = n, this.context = s, this.type = "TransportError";
  }
}
class Go extends ht {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(t) {
    super(), this.writable = !1, mr(this, t), this.opts = t, this.query = t.query, this.socket = t.socket, this.supportsBinary = !t.forceBase64;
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
    return super.emitReserved("error", new gg(t, n, s)), this;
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
    const n = Ko(t, this.socket.binaryType);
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
    const n = dg(t);
    return n.length ? "?" + n : "";
  }
}
class mg extends Go {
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
    sg(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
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
    this.writable = !1, ng(t, (n) => {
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
    return this.opts.timestampRequests !== !1 && (n[this.opts.timestampParam] = iu()), !this.supportsBinary && !n.sid && (n.b64 = 1), this.createUri(t, n);
  }
}
let ru = !1;
try {
  ru = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const _g = ru;
function yg() {
}
class vg extends mg {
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
    super(), this.createRequest = t, mr(this, s), this._opts = s, this._method = s.method || "GET", this._uri = n, this._data = s.data !== void 0 ? s.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var t;
    const n = su(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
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
      if (this._xhr.onreadystatechange = yg, t)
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
    attachEvent("onunload", wl);
  else if (typeof addEventListener == "function") {
    const e = "onpagehide" in Wt ? "pagehide" : "unload";
    addEventListener(e, wl, !1);
  }
}
function wl() {
  for (let e in fn.requests)
    fn.requests.hasOwnProperty(e) && fn.requests[e].abort();
}
const bg = function() {
  const e = ou({
    xdomain: !1
  });
  return e && e.responseType !== null;
}();
class wg extends vg {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = bg && !n;
  }
  request(t = {}) {
    return Object.assign(t, { xd: this.xd }, this.opts), new fn(ou, this.uri(), t);
  }
}
function ou(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || _g))
      return new XMLHttpRequest();
  } catch {
  }
  if (!t)
    try {
      return new Wt[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const au = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class kg extends Go {
  get name() {
    return "websocket";
  }
  doOpen() {
    const t = this.uri(), n = this.opts.protocols, s = au ? {} : su(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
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
      Vo(s, this.supportsBinary, (r) => {
        try {
          this.doWrite(s, r);
        } catch {
        }
        i && gr(() => {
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
    return this.opts.timestampRequests && (n[this.opts.timestampParam] = iu()), this.supportsBinary || (n.b64 = 1), this.createUri(t, n);
  }
}
const Kr = Wt.WebSocket || Wt.MozWebSocket;
class xg extends kg {
  createSocket(t, n, s) {
    return au ? new Kr(t, n, s) : n ? new Kr(t, n) : new Kr(t);
  }
  doWrite(t, n) {
    this.ws.send(n);
  }
}
class Tg extends Go {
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
        const n = rg(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = t.readable.pipeThrough(n).getReader(), i = ig();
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
        i && gr(() => {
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
const Ag = {
  websocket: xg,
  webtransport: Tg,
  polling: wg
}, Sg = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, Eg = [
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
function go(e) {
  if (e.length > 8e3)
    throw "URI too long";
  const t = e, n = e.indexOf("["), s = e.indexOf("]");
  n != -1 && s != -1 && (e = e.substring(0, n) + e.substring(n, s).replace(/:/g, ";") + e.substring(s, e.length));
  let i = Sg.exec(e || ""), r = {}, o = 14;
  for (; o--; )
    r[Eg[o]] = i[o] || "";
  return n != -1 && s != -1 && (r.source = t, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = Cg(r, r.path), r.queryKey = Rg(r, r.query), r;
}
function Cg(e, t) {
  const n = /\/{2,9}/g, s = t.replace(n, "/").split("/");
  return (t.slice(0, 1) == "/" || t.length === 0) && s.splice(0, 1), t.slice(-1) == "/" && s.splice(s.length - 1, 1), s;
}
function Rg(e, t) {
  const n = {};
  return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(s, i, r) {
    i && (n[i] = r);
  }), n;
}
const mo = typeof addEventListener == "function" && typeof removeEventListener == "function", Ui = [];
mo && addEventListener("offline", () => {
  Ui.forEach((e) => e());
}, !1);
class Mn extends ht {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(t, n) {
    if (super(), this.binaryType = ag, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
      const s = go(t);
      n.hostname = s.host, n.secure = s.protocol === "https" || s.protocol === "wss", n.port = s.port, s.query && (n.query = s.query);
    } else n.host && (n.hostname = go(n.host).host);
    mr(this, n), this.secure = n.secure != null ? n.secure : typeof location < "u" && location.protocol === "https:", n.hostname && !n.port && (n.port = this.secure ? "443" : "80"), this.hostname = n.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = n.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), this.transports = [], this._transportsByName = {}, n.transports.forEach((s) => {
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
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = pg(this.opts.query)), mo && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, Ui.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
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
    n.EIO = nu, n.transport = t, this.id && (n.sid = this.id);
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
    const t = this.opts.rememberUpgrade && Mn.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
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
    this.readyState = "open", Mn.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush();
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
      if (i && (n += fg(i)), s > 0 && n > this._maxPayload)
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
    return t && (this._pingTimeoutTime = 0, gr(() => {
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
    if (Mn.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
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
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), mo && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const s = Ui.indexOf(this._offlineEventListener);
        s !== -1 && Ui.splice(s, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", t, n), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
}
Mn.protocol = nu;
class Ig extends Mn {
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
    Mn.priorWebsocketSuccess = !1;
    const i = () => {
      s || (n.send([{ type: "ping", data: "probe" }]), n.once("packet", (w) => {
        if (!s)
          if (w.type === "pong" && w.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", n), !n)
              return;
            Mn.priorWebsocketSuccess = n.name === "websocket", this.transport.pause(() => {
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
let Lg = class extends Ig {
  constructor(t, n = {}) {
    const s = typeof t == "object" ? t : n;
    (!s.transports || s.transports && typeof s.transports[0] == "string") && (s.transports = (s.transports || ["polling", "websocket", "webtransport"]).map((i) => Ag[i]).filter((i) => !!i)), super(t, s);
  }
};
function Og(e, t = "", n) {
  let s = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), s = go(e)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + t, s.href = s.protocol + "://" + r + (n && n.port === s.port ? "" : ":" + s.port), s;
}
const Ng = typeof ArrayBuffer == "function", Pg = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer, lu = Object.prototype.toString, Mg = typeof Blob == "function" || typeof Blob < "u" && lu.call(Blob) === "[object BlobConstructor]", Dg = typeof File == "function" || typeof File < "u" && lu.call(File) === "[object FileConstructor]";
function Yo(e) {
  return Ng && (e instanceof ArrayBuffer || Pg(e)) || Mg && e instanceof Blob || Dg && e instanceof File;
}
function zi(e, t) {
  if (!e || typeof e != "object")
    return !1;
  if (Array.isArray(e)) {
    for (let n = 0, s = e.length; n < s; n++)
      if (zi(e[n]))
        return !0;
    return !1;
  }
  if (Yo(e))
    return !0;
  if (e.toJSON && typeof e.toJSON == "function" && arguments.length === 1)
    return zi(e.toJSON(), !0);
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && zi(e[n]))
      return !0;
  return !1;
}
function Fg(e) {
  const t = [], n = e.data, s = e;
  return s.data = _o(n, t), s.attachments = t.length, { packet: s, buffers: t };
}
function _o(e, t) {
  if (!e)
    return e;
  if (Yo(e)) {
    const n = { _placeholder: !0, num: t.length };
    return t.push(e), n;
  } else if (Array.isArray(e)) {
    const n = new Array(e.length);
    for (let s = 0; s < e.length; s++)
      n[s] = _o(e[s], t);
    return n;
  } else if (typeof e == "object" && !(e instanceof Date)) {
    const n = {};
    for (const s in e)
      Object.prototype.hasOwnProperty.call(e, s) && (n[s] = _o(e[s], t));
    return n;
  }
  return e;
}
function $g(e, t) {
  return e.data = yo(e.data, t), delete e.attachments, e;
}
function yo(e, t) {
  if (!e)
    return e;
  if (e && e._placeholder === !0) {
    if (typeof e.num == "number" && e.num >= 0 && e.num < t.length)
      return t[e.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(e))
    for (let n = 0; n < e.length; n++)
      e[n] = yo(e[n], t);
  else if (typeof e == "object")
    for (const n in e)
      Object.prototype.hasOwnProperty.call(e, n) && (e[n] = yo(e[n], t));
  return e;
}
const Bg = [
  "connect",
  "connect_error",
  "disconnect",
  "disconnecting",
  "newListener",
  "removeListener"
  // used by the Node.js EventEmitter
];
var Pe;
(function(e) {
  e[e.CONNECT = 0] = "CONNECT", e[e.DISCONNECT = 1] = "DISCONNECT", e[e.EVENT = 2] = "EVENT", e[e.ACK = 3] = "ACK", e[e.CONNECT_ERROR = 4] = "CONNECT_ERROR", e[e.BINARY_EVENT = 5] = "BINARY_EVENT", e[e.BINARY_ACK = 6] = "BINARY_ACK";
})(Pe || (Pe = {}));
class Ug {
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
    return (t.type === Pe.EVENT || t.type === Pe.ACK) && zi(t) ? this.encodeAsBinary({
      type: t.type === Pe.EVENT ? Pe.BINARY_EVENT : Pe.BINARY_ACK,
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
    return (t.type === Pe.BINARY_EVENT || t.type === Pe.BINARY_ACK) && (n += t.attachments + "-"), t.nsp && t.nsp !== "/" && (n += t.nsp + ","), t.id != null && (n += t.id), t.data != null && (n += JSON.stringify(t.data, this.replacer)), n;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(t) {
    const n = Fg(t), s = this.encodeAsString(n.packet), i = n.buffers;
    return i.unshift(s), i;
  }
}
function kl(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
class Xo extends ht {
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
      const s = n.type === Pe.BINARY_EVENT;
      s || n.type === Pe.BINARY_ACK ? (n.type = s ? Pe.EVENT : Pe.ACK, this.reconstructor = new zg(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n);
    } else if (Yo(t) || t.base64)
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
    if (Pe[s.type] === void 0)
      throw new Error("unknown packet type " + s.type);
    if (s.type === Pe.BINARY_EVENT || s.type === Pe.BINARY_ACK) {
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
      if (Xo.isPayloadValid(s.type, r))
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
      case Pe.CONNECT:
        return kl(n);
      case Pe.DISCONNECT:
        return n === void 0;
      case Pe.CONNECT_ERROR:
        return typeof n == "string" || kl(n);
      case Pe.EVENT:
      case Pe.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && Bg.indexOf(n[0]) === -1);
      case Pe.ACK:
      case Pe.BINARY_ACK:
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
class zg {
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
      const n = $g(this.reconPack, this.buffers);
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
const qg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Xo,
  Encoder: Ug,
  get PacketType() {
    return Pe;
  }
}, Symbol.toStringTag, { value: "Module" }));
function en(e, t, n) {
  return e.on(t, n), function() {
    e.off(t, n);
  };
}
const Hg = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class cu extends ht {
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
    if (Hg.hasOwnProperty(t))
      throw new Error('"' + t.toString() + '" is a reserved event name');
    if (n.unshift(t), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(n), this;
    const o = {
      type: Pe.EVENT,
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
      type: Pe.CONNECT,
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
        case Pe.CONNECT:
          t.data && t.data.sid ? this.onconnect(t.data.sid, t.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case Pe.EVENT:
        case Pe.BINARY_EVENT:
          this.onevent(t);
          break;
        case Pe.ACK:
        case Pe.BINARY_ACK:
          this.onack(t);
          break;
        case Pe.DISCONNECT:
          this.ondisconnect();
          break;
        case Pe.CONNECT_ERROR:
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
        type: Pe.ACK,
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
    return this.connected && this.packet({ type: Pe.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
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
class vo extends ht {
  constructor(t, n) {
    var s;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, mr(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((s = n.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new ws({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || qg;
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
    this.engine = new Lg(this.uri, this.opts);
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
    gr(() => {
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
    return s ? this._autoConnect && !s.active && s.connect() : (s = new cu(this, t, n), this.nsps[t] = s), s;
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
function qi(e, t) {
  typeof e == "object" && (t = e, e = void 0), t = t || {};
  const n = Og(e, t.path || "/socket.io"), s = n.source, i = n.id, r = n.path, o = qs[i] && r in qs[i].nsps, a = t.forceNew || t["force new connection"] || t.multiplex === !1 || o;
  let l;
  return a ? l = new vo(s, t) : (qs[i] || (qs[i] = new vo(s, t)), l = qs[i]), n.query && !t.query && (t.query = n.queryKey), l.socket(n.path, t);
}
Object.assign(qi, {
  Manager: vo,
  Socket: cu,
  io: qi,
  connect: qi
});
function Wg() {
  const e = re([]), t = re(!1), n = re(""), s = re(!1), i = re(!1), r = re(!1), o = re("connecting"), a = re(0), l = 5, d = re({}), f = re(null), w = re("");
  let _ = null, M = null, D = null, Y = null, Me, he;
  const ge = (z) => {
    Me = z, z && localStorage.setItem("ctid", z);
  }, ke = (z) => {
    he = z;
  }, S = (z) => {
    var m;
    const Ee = Me || localStorage.getItem("ctid"), ae = {};
    Ee && (ae.conversation_token = Ee), he && (ae.widget_id = he);
    try {
      ae.page_url = window.parent !== window && ((m = window.parent.location) != null && m.href) ? window.parent.location.href : document.referrer || window.location.href;
    } catch {
      ae.page_url = document.referrer || "";
    }
    return _ = qi(`${oi.WS_URL}/widget`, {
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
    }), _.on("error", Xe), _.on("chat_history", Le), _.on("rating_submitted", _e), _.on("display_form", Ze), _.on("form_submitted", et), _.on("workflow_state", at), _.on("workflow_proceeded", fe), _;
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
  }, K = () => (_ && _.disconnect(), R()), X = (z) => {
    M = z;
  }, Se = (z) => {
    D = z;
  }, ze = (z) => {
    Y = z;
  }, Xe = (z) => {
    t.value = !1, n.value = md(z), s.value = !0, setTimeout(() => {
      s.value = !1, n.value = "";
    }, 5e3);
  }, Le = (z) => {
    if (z.type === "chat_history" && Array.isArray(z.messages)) {
      const Ee = z.messages.map((ae) => {
        var g, x;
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
        return Array.isArray((g = ae.attributes) == null ? void 0 : g.sources) && ae.attributes.sources.length && (m.sources = ae.attributes.sources), (x = ae.attributes) != null && x.shopify_output && typeof ae.attributes.shopify_output == "object" ? {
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
  }, Ze = (z) => {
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
  }, et = (z) => {
    console.log("Form submitted confirmation received, clearing currentForm"), f.value = null, z.success && console.log("Form submitted successfully");
  }, at = (z) => {
    console.log("Workflow state received in composable:", z), (z.type === "form" || z.type === "display_form") && (console.log("Setting currentForm from workflow state:", z.form_data), f.value = z.form_data), D && D(z);
  }, fe = (z) => {
    console.log("Workflow proceeded in composable:", z), Y && Y(z);
  }, pe = async (z, Ee) => {
    !_ || !z || _.emit("submit_rating", {
      rating: z,
      feedback: Ee
    });
  }, le = async (z) => {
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
  }, lt = async () => {
    _ && (console.log("Getting workflow state 12"), _.emit("get_workflow_state"));
  }, nt = async () => {
    _ && _.emit("proceed_workflow", {});
  }, xe = async (z, Ee, ae = []) => {
    if (!_ || !z.trim() && ae.length === 0) return;
    d.value.human_agent_name || (t.value = !0);
    const m = {
      message: z,
      message_type: "user",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    };
    ae.length > 0 && (m.attachments = ae.map((g, x) => {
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
    sendMessage: xe,
    endChat: (z = "CUSTOMER_REQUEST") => new Promise((Ee) => {
      if (!_ || !_.connected) {
        ye(), Ee();
        return;
      }
      let ae = !1;
      const m = () => {
        ae || (ae = !0, clearTimeout(g), _ == null || _.off("chat_ended", m), ye(), Ee());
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
    reconnect: K,
    cleanup: () => {
      _ && (_.removeAllListeners(), _.disconnect(), _ = null), M = null, D = null, Y = null;
    },
    humanAgent: d,
    onTakeover: X,
    submitRating: pe,
    currentForm: f,
    submitForm: le,
    getWorkflowState: lt,
    proceedWorkflow: nt,
    onWorkflowState: Se,
    onWorkflowProceeded: ze,
    currentSessionId: w,
    setToken: ge,
    setWidgetId: ke,
    startVoice: (z) => {
      if (!(_ != null && _.connected)) throw new Error("Chat connection is not ready");
      Object.entries(z).forEach(([Ee, ae]) => {
        _ == null || _.off(Ee, ae), _ == null || _.on(Ee, ae);
      }), _.emit("voice_start");
    },
    sendVoiceAudio: (z) => {
      _ != null && _.connected && _.emit("voice_audio", z);
    },
    stopVoice: (z) => {
      _ != null && _.connected && _.emit("voice_end"), z && Object.entries(z).forEach(([Ee, ae]) => _ == null ? void 0 : _.off(Ee, ae));
    }
  };
}
function jg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Gr = { exports: {} }, xl;
function Vg() {
  return xl || (xl = 1, function(e) {
    (function() {
      function t(h, v, C) {
        return h.call.apply(h.bind, arguments);
      }
      function n(h, v, C) {
        if (!h) throw Error();
        if (2 < arguments.length) {
          var A = Array.prototype.slice.call(arguments, 2);
          return function() {
            var U = Array.prototype.slice.call(arguments);
            return Array.prototype.unshift.apply(U, A), h.apply(v, U);
          };
        }
        return function() {
          return h.apply(v, arguments);
        };
      }
      function s(h, v, C) {
        return s = Function.prototype.bind && Function.prototype.bind.toString().indexOf("native code") != -1 ? t : n, s.apply(null, arguments);
      }
      var i = Date.now || function() {
        return +/* @__PURE__ */ new Date();
      };
      function r(h, v) {
        this.a = h, this.o = v || h, this.c = this.o.document;
      }
      var o = !!window.FontFace;
      function a(h, v, C, A) {
        if (v = h.c.createElement(v), C) for (var U in C) C.hasOwnProperty(U) && (U == "style" ? v.style.cssText = C[U] : v.setAttribute(U, C[U]));
        return A && v.appendChild(h.c.createTextNode(A)), v;
      }
      function l(h, v, C) {
        h = h.c.getElementsByTagName(v)[0], h || (h = document.documentElement), h.insertBefore(C, h.lastChild);
      }
      function d(h) {
        h.parentNode && h.parentNode.removeChild(h);
      }
      function f(h, v, C) {
        v = v || [], C = C || [];
        for (var A = h.className.split(/\s+/), U = 0; U < v.length; U += 1) {
          for (var j = !1, Q = 0; Q < A.length; Q += 1) if (v[U] === A[Q]) {
            j = !0;
            break;
          }
          j || A.push(v[U]);
        }
        for (v = [], U = 0; U < A.length; U += 1) {
          for (j = !1, Q = 0; Q < C.length; Q += 1) if (A[U] === C[Q]) {
            j = !0;
            break;
          }
          j || v.push(A[U]);
        }
        h.className = v.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
      }
      function w(h, v) {
        for (var C = h.className.split(/\s+/), A = 0, U = C.length; A < U; A++) if (C[A] == v) return !0;
        return !1;
      }
      function _(h) {
        return h.o.location.hostname || h.a.location.hostname;
      }
      function M(h, v, C) {
        function A() {
          ve && U && j && (ve(Q), ve = null);
        }
        v = a(h, "link", { rel: "stylesheet", href: v, media: "all" });
        var U = !1, j = !0, Q = null, ve = C || null;
        o ? (v.onload = function() {
          U = !0, A();
        }, v.onerror = function() {
          U = !0, Q = Error("Stylesheet failed to load"), A();
        }) : setTimeout(function() {
          U = !0, A();
        }, 0), l(h, "head", v);
      }
      function D(h, v, C, A) {
        var U = h.c.getElementsByTagName("head")[0];
        if (U) {
          var j = a(h, "script", { src: v }), Q = !1;
          return j.onload = j.onreadystatechange = function() {
            Q || this.readyState && this.readyState != "loaded" && this.readyState != "complete" || (Q = !0, C && C(null), j.onload = j.onreadystatechange = null, j.parentNode.tagName == "HEAD" && U.removeChild(j));
          }, U.appendChild(j), setTimeout(function() {
            Q || (Q = !0, C && C(Error("Script load timeout")));
          }, A || 5e3), j;
        }
        return null;
      }
      function Y() {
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
      function ke(h) {
        this.a = h || "-";
      }
      ke.prototype.c = function(h) {
        for (var v = [], C = 0; C < arguments.length; C++) v.push(arguments[C].replace(/[\W_]+/g, "").toLowerCase());
        return v.join(this.a);
      };
      function S(h, v) {
        this.c = h, this.f = 4, this.a = "n";
        var C = (v || "n4").match(/^([nio])([1-9])$/i);
        C && (this.a = C[1], this.f = parseInt(C[2], 10));
      }
      function R(h) {
        return Se(h) + " " + (h.f + "00") + " 300px " + K(h.c);
      }
      function K(h) {
        var v = [];
        h = h.split(/,\s*/);
        for (var C = 0; C < h.length; C++) {
          var A = h[C].replace(/['"]/g, "");
          A.indexOf(" ") != -1 || /^\d/.test(A) ? v.push("'" + A + "'") : v.push(A);
        }
        return v.join(",");
      }
      function X(h) {
        return h.a + h.f;
      }
      function Se(h) {
        var v = "normal";
        return h.a === "o" ? v = "oblique" : h.a === "i" && (v = "italic"), v;
      }
      function ze(h) {
        var v = 4, C = "n", A = null;
        return h && ((A = h.match(/(normal|oblique|italic)/i)) && A[1] && (C = A[1].substr(0, 1).toLowerCase()), (A = h.match(/([1-9]00|normal|bold)/i)) && A[1] && (/bold/i.test(A[1]) ? v = 7 : /[1-9]00/.test(A[1]) && (v = parseInt(A[1].substr(0, 1), 10)))), C + v;
      }
      function Xe(h, v) {
        this.c = h, this.f = h.o.document.documentElement, this.h = v, this.a = new ke("-"), this.j = v.events !== !1, this.g = v.classes !== !1;
      }
      function Le(h) {
        h.g && f(h.f, [h.a.c("wf", "loading")]), Ze(h, "loading");
      }
      function _e(h) {
        if (h.g) {
          var v = w(h.f, h.a.c("wf", "active")), C = [], A = [h.a.c("wf", "loading")];
          v || C.push(h.a.c("wf", "inactive")), f(h.f, C, A);
        }
        Ze(h, "inactive");
      }
      function Ze(h, v, C) {
        h.j && h.h[v] && (C ? h.h[v](C.c, X(C)) : h.h[v]());
      }
      function et() {
        this.c = {};
      }
      function at(h, v, C) {
        var A = [], U;
        for (U in v) if (v.hasOwnProperty(U)) {
          var j = h.c[U];
          j && A.push(j(v[U], C));
        }
        return A;
      }
      function fe(h, v) {
        this.c = h, this.f = v, this.a = a(this.c, "span", { "aria-hidden": "true" }, this.f);
      }
      function pe(h) {
        l(h.c, "body", h.a);
      }
      function le(h) {
        return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + K(h.c) + ";" + ("font-style:" + Se(h) + ";font-weight:" + (h.f + "00") + ";");
      }
      function lt(h, v, C, A, U, j) {
        this.g = h, this.j = v, this.a = A, this.c = C, this.f = U || 3e3, this.h = j || void 0;
      }
      lt.prototype.start = function() {
        var h = this.c.o.document, v = this, C = i(), A = new Promise(function(Q, ve) {
          function Ae() {
            i() - C >= v.f ? ve() : h.fonts.load(R(v.a), v.h).then(function(He) {
              1 <= He.length ? Q() : setTimeout(Ae, 25);
            }, function() {
              ve();
            });
          }
          Ae();
        }), U = null, j = new Promise(function(Q, ve) {
          U = setTimeout(ve, v.f);
        });
        Promise.race([j, A]).then(function() {
          U && (clearTimeout(U), U = null), v.g(v.a);
        }, function() {
          v.j(v.a);
        });
      };
      function nt(h, v, C, A, U, j, Q) {
        this.v = h, this.B = v, this.c = C, this.a = A, this.s = Q || "BESbswy", this.f = {}, this.w = U || 3e3, this.u = j || null, this.m = this.j = this.h = this.g = null, this.g = new fe(this.c, this.s), this.h = new fe(this.c, this.s), this.j = new fe(this.c, this.s), this.m = new fe(this.c, this.s), h = new S(this.a.c + ",serif", X(this.a)), h = le(h), this.g.a.style.cssText = h, h = new S(this.a.c + ",sans-serif", X(this.a)), h = le(h), this.h.a.style.cssText = h, h = new S("serif", X(this.a)), h = le(h), this.j.a.style.cssText = h, h = new S("sans-serif", X(this.a)), h = le(h), this.m.a.style.cssText = h, pe(this.g), pe(this.h), pe(this.j), pe(this.m);
      }
      var xe = { D: "serif", C: "sans-serif" }, ye = null;
      function qe() {
        if (ye === null) {
          var h = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
          ye = !!h && (536 > parseInt(h[1], 10) || parseInt(h[1], 10) === 536 && 11 >= parseInt(h[2], 10));
        }
        return ye;
      }
      nt.prototype.start = function() {
        this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, this.A = i(), Oe(this);
      };
      function it(h, v, C) {
        for (var A in xe) if (xe.hasOwnProperty(A) && v === h.f[xe[A]] && C === h.f[xe[A]]) return !0;
        return !1;
      }
      function Oe(h) {
        var v = h.g.a.offsetWidth, C = h.h.a.offsetWidth, A;
        (A = v === h.f.serif && C === h.f["sans-serif"]) || (A = qe() && it(h, v, C)), A ? i() - h.A >= h.w ? qe() && it(h, v, C) && (h.u === null || h.u.hasOwnProperty(h.a.c)) ? ut(h, h.v) : ut(h, h.B) : pt(h) : ut(h, h.v);
      }
      function pt(h) {
        setTimeout(s(function() {
          Oe(this);
        }, h), 50);
      }
      function ut(h, v) {
        setTimeout(s(function() {
          d(this.g.a), d(this.h.a), d(this.j.a), d(this.m.a), v(this.a);
        }, h), 0);
      }
      function gt(h, v, C) {
        this.c = h, this.a = v, this.f = 0, this.m = this.j = !1, this.s = C;
      }
      var z = null;
      gt.prototype.g = function(h) {
        var v = this.a;
        v.g && f(v.f, [v.a.c("wf", h.c, X(h).toString(), "active")], [v.a.c("wf", h.c, X(h).toString(), "loading"), v.a.c("wf", h.c, X(h).toString(), "inactive")]), Ze(v, "fontactive", h), this.m = !0, Ee(this);
      }, gt.prototype.h = function(h) {
        var v = this.a;
        if (v.g) {
          var C = w(v.f, v.a.c("wf", h.c, X(h).toString(), "active")), A = [], U = [v.a.c("wf", h.c, X(h).toString(), "loading")];
          C || A.push(v.a.c("wf", h.c, X(h).toString(), "inactive")), f(v.f, A, U);
        }
        Ze(v, "fontinactive", h), Ee(this);
      };
      function Ee(h) {
        --h.f == 0 && h.j && (h.m ? (h = h.a, h.g && f(h.f, [h.a.c("wf", "active")], [h.a.c("wf", "loading"), h.a.c("wf", "inactive")]), Ze(h, "active")) : _e(h.a));
      }
      function ae(h) {
        this.j = h, this.a = new et(), this.h = 0, this.f = this.g = !0;
      }
      ae.prototype.load = function(h) {
        this.c = new r(this.j, h.context || this.j), this.g = h.events !== !1, this.f = h.classes !== !1, g(this, new Xe(this.c, h), h);
      };
      function m(h, v, C, A, U) {
        var j = --h.h == 0;
        (h.f || h.g) && setTimeout(function() {
          var Q = U || null, ve = A || null || {};
          if (C.length === 0 && j) _e(v.a);
          else {
            v.f += C.length, j && (v.j = j);
            var Ae, He = [];
            for (Ae = 0; Ae < C.length; Ae++) {
              var We = C[Ae], ft = ve[We.c], ct = v.a, Re = We;
              if (ct.g && f(ct.f, [ct.a.c("wf", Re.c, X(Re).toString(), "loading")]), Ze(ct, "fontloading", Re), ct = null, z === null) if (window.FontFace) {
                var Re = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), Xt = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                z = Re ? 42 < parseInt(Re[1], 10) : !Xt;
              } else z = !1;
              z ? ct = new lt(s(v.g, v), s(v.h, v), v.c, We, v.s, ft) : ct = new nt(s(v.g, v), s(v.h, v), v.c, We, v.s, Q, ft), He.push(ct);
            }
            for (Ae = 0; Ae < He.length; Ae++) He[Ae].start();
          }
        }, 0);
      }
      function g(h, v, C) {
        var U = [], A = C.timeout;
        Le(v);
        var U = at(h.a, C, h.c), j = new gt(h.c, v, A);
        for (h.h = U.length, v = 0, C = U.length; v < C; v++) U[v].load(function(Q, ve, Ae) {
          m(h, j, Q, ve, Ae);
        });
      }
      function x(h, v) {
        this.c = h, this.a = v;
      }
      x.prototype.load = function(h) {
        function v() {
          if (j["__mti_fntLst" + A]) {
            var Q = j["__mti_fntLst" + A](), ve = [], Ae;
            if (Q) for (var He = 0; He < Q.length; He++) {
              var We = Q[He].fontfamily;
              Q[He].fontStyle != null && Q[He].fontWeight != null ? (Ae = Q[He].fontStyle + Q[He].fontWeight, ve.push(new S(We, Ae))) : ve.push(new S(We));
            }
            h(ve);
          } else setTimeout(function() {
            v();
          }, 50);
        }
        var C = this, A = C.a.projectId, U = C.a.version;
        if (A) {
          var j = C.c.o;
          D(this.c, (C.a.api || "https://fast.fonts.net/jsapi") + "/" + A + ".js" + (U ? "?v=" + U : ""), function(Q) {
            Q ? h([]) : (j["__MonotypeConfiguration__" + A] = function() {
              return C.a;
            }, v());
          }).id = "__MonotypeAPIScript__" + A;
        } else h([]);
      };
      function N(h, v) {
        this.c = h, this.a = v;
      }
      N.prototype.load = function(h) {
        var v, C, A = this.a.urls || [], U = this.a.families || [], j = this.a.testStrings || {}, Q = new Y();
        for (v = 0, C = A.length; v < C; v++) M(this.c, A[v], Me(Q));
        var ve = [];
        for (v = 0, C = U.length; v < C; v++) if (A = U[v].split(":"), A[1]) for (var Ae = A[1].split(","), He = 0; He < Ae.length; He += 1) ve.push(new S(A[0], Ae[He]));
        else ve.push(new S(A[0]));
        he(Q, function() {
          h(ve, j);
        });
      };
      function L(h, v) {
        h ? this.c = h : this.c = O, this.a = [], this.f = [], this.g = v || "";
      }
      var O = "https://fonts.googleapis.com/css";
      function q(h, v) {
        for (var C = v.length, A = 0; A < C; A++) {
          var U = v[A].split(":");
          U.length == 3 && h.f.push(U.pop());
          var j = "";
          U.length == 2 && U[1] != "" && (j = ":"), h.a.push(U.join(j));
        }
      }
      function $(h) {
        if (h.a.length == 0) throw Error("No fonts to load!");
        if (h.c.indexOf("kit=") != -1) return h.c;
        for (var v = h.a.length, C = [], A = 0; A < v; A++) C.push(h.a[A].replace(/ /g, "+"));
        return v = h.c + "?family=" + C.join("%7C"), 0 < h.f.length && (v += "&subset=" + h.f.join(",")), 0 < h.g.length && (v += "&text=" + encodeURIComponent(h.g)), v;
      }
      function F(h) {
        this.f = h, this.a = [], this.c = {};
      }
      var P = { latin: "BESbswy", "latin-ext": "çöüğş", cyrillic: "йяЖ", greek: "αβΣ", khmer: "កខគ", Hanuman: "កខគ" }, se = { thin: "1", extralight: "2", "extra-light": "2", ultralight: "2", "ultra-light": "2", light: "3", regular: "4", book: "4", medium: "5", "semi-bold": "6", semibold: "6", "demi-bold": "6", demibold: "6", bold: "7", "extra-bold": "8", extrabold: "8", "ultra-bold": "8", ultrabold: "8", black: "9", heavy: "9", l: "3", r: "4", b: "7" }, H = { i: "i", italic: "i", n: "n", normal: "n" }, G = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
      function J(h) {
        for (var v = h.f.length, C = 0; C < v; C++) {
          var A = h.f[C].split(":"), U = A[0].replace(/\+/g, " "), j = ["n4"];
          if (2 <= A.length) {
            var Q, ve = A[1];
            if (Q = [], ve) for (var ve = ve.split(","), Ae = ve.length, He = 0; He < Ae; He++) {
              var We;
              if (We = ve[He], We.match(/^[\w-]+$/)) {
                var ft = G.exec(We.toLowerCase());
                if (ft == null) We = "";
                else {
                  if (We = ft[2], We = We == null || We == "" ? "n" : H[We], ft = ft[1], ft == null || ft == "") ft = "4";
                  else var ct = se[ft], ft = ct || (isNaN(ft) ? "4" : ft.substr(0, 1));
                  We = [We, ft].join("");
                }
              } else We = "";
              We && Q.push(We);
            }
            0 < Q.length && (j = Q), A.length == 3 && (A = A[2], Q = [], A = A ? A.split(",") : Q, 0 < A.length && (A = P[A[0]]) && (h.c[U] = A));
          }
          for (h.c[U] || (A = P[U]) && (h.c[U] = A), A = 0; A < j.length; A += 1) h.a.push(new S(U, j[A]));
        }
      }
      function ce(h, v) {
        this.c = h, this.a = v;
      }
      var Te = { Arimo: !0, Cousine: !0, Tinos: !0 };
      ce.prototype.load = function(h) {
        var v = new Y(), C = this.c, A = new L(this.a.api, this.a.text), U = this.a.families;
        q(A, U);
        var j = new F(U);
        J(j), M(C, $(A), Me(v)), he(v, function() {
          h(j.a, j.c, Te);
        });
      };
      function V(h, v) {
        this.c = h, this.a = v;
      }
      V.prototype.load = function(h) {
        var v = this.a.id, C = this.c.o;
        v ? D(this.c, (this.a.api || "https://use.typekit.net") + "/" + v + ".js", function(A) {
          if (A) h([]);
          else if (C.Typekit && C.Typekit.config && C.Typekit.config.fn) {
            A = C.Typekit.config.fn;
            for (var U = [], j = 0; j < A.length; j += 2) for (var Q = A[j], ve = A[j + 1], Ae = 0; Ae < ve.length; Ae++) U.push(new S(Q, ve[Ae]));
            try {
              C.Typekit.load({ events: !1, classes: !1, async: !0 });
            } catch {
            }
            h(U);
          }
        }, 2e3) : h([]);
      };
      function Ye(h, v) {
        this.c = h, this.f = v, this.a = [];
      }
      Ye.prototype.load = function(h) {
        var v = this.f.id, C = this.c.o, A = this;
        v ? (C.__webfontfontdeckmodule__ || (C.__webfontfontdeckmodule__ = {}), C.__webfontfontdeckmodule__[v] = function(U, j) {
          for (var Q = 0, ve = j.fonts.length; Q < ve; ++Q) {
            var Ae = j.fonts[Q];
            A.a.push(new S(Ae.name, ze("font-weight:" + Ae.weight + ";font-style:" + Ae.style)));
          }
          h(A.a);
        }, D(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + _(this.c) + "/" + v + ".js", function(U) {
          U && h([]);
        })) : h([]);
      };
      var Ce = new ae(window);
      Ce.a.c.custom = function(h, v) {
        return new N(v, h);
      }, Ce.a.c.fontdeck = function(h, v) {
        return new Ye(v, h);
      }, Ce.a.c.monotype = function(h, v) {
        return new x(v, h);
      }, Ce.a.c.typekit = function(h, v) {
        return new V(v, h);
      }, Ce.a.c.google = function(h, v) {
        return new ce(v, h);
      };
      var rt = { load: s(Ce.load, Ce) };
      e.exports ? e.exports = rt : (window.WebFont = rt, window.WebFontConfig && Ce.load(window.WebFontConfig));
    })();
  }(Gr)), Gr.exports;
}
var Kg = Vg();
const Gg = /* @__PURE__ */ jg(Kg), Tl = [
  "Space Grotesk:400,500,600,700",
  "Instrument Sans:400,500,600",
  "JetBrains Mono:400,500,600"
], Yg = (e) => {
  const t = [...Tl], n = (e == null ? void 0 : e.split(",")[0].trim().replace(/['"]/g, "")) || "", s = Tl.some(
    (i) => i.toLowerCase().startsWith(n.toLowerCase())
  );
  n && !s && t.push(n), Gg.load({
    google: { families: t },
    active: () => {
      if (!e) return;
      const i = document.querySelector(".chat-container");
      i && (i.style.fontFamily = e.includes(",") ? e : `"${e}", system-ui, sans-serif`);
    }
  });
};
function Xg() {
  const e = re({}), t = re(""), n = (i) => {
    var r;
    e.value = i, i.photo_url && (e.value.photo_url = i.photo_url), Yg(i.font_family), window.parent.postMessage({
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
const Zg = 13, Jg = 24;
function Qg(e, t) {
  const n = or({}), s = [];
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
    t == null || t(), o(D === " " ? Jg : Zg);
  };
  Vt(() => e.value.length, (f, w) => {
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
function em(e) {
  const t = re(!0);
  let n = 0;
  const s = () => {
    window.parent.postMessage({ type: "UNREAD_COUNT", count: n }, "*");
  }, i = (r) => {
    var o;
    ((o = r == null ? void 0 : r.data) == null ? void 0 : o.type) === "WIDGET_VISIBILITY" && (t.value = !!r.data.open, t.value && n !== 0 && (n = 0, s()));
  };
  Vt(() => e.value.length, (r, o) => {
    if (r <= (o ?? 0) || t.value) return;
    const a = e.value[r - 1];
    a && (a.message_type === "bot" || a.message_type === "agent") && (n += 1, s());
  }), cr(() => window.addEventListener("message", i)), li(() => window.removeEventListener("message", i));
}
const tm = {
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
}, nm = {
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
}, sm = {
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
}, im = {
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
}, rm = {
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
}, Hi = {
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
}, om = {
  GLASS: tm,
  AURORA: nm,
  TERMINAL: sm,
  CALM_MINT: im,
  PLAYFUL: rm,
  SUNRISE: Hi,
  CHATBOT: Hi,
  ASK_ANYTHING: Hi
}, am = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", Al = "'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
function lm(e) {
  return Math.max(4, Math.round(e * 0.3));
}
function Sl(e) {
  const t = (e || "").replace("#", "");
  if (t.length < 6) return "#0B0C10";
  const n = parseInt(t.slice(0, 2), 16), s = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
  return (0.299 * n + 0.587 * s + 0.114 * i) / 255 > 0.62 ? "#0B0C10" : "#FFFFFF";
}
function cm(e) {
  return om[e || ""] || Hi;
}
const um = "#212529";
function fm(e, t) {
  const n = cm(e), s = (t == null ? void 0 : t.chat_background_color) || "", i = /^#[0-9a-fA-F]{6}$/.test(s), r = s || n.card, o = (t == null ? void 0 : t.chat_text_color) || "", l = /^#[0-9a-fA-F]{6}$/.test(o) && o.toLowerCase() !== um ? o : i ? vs(s) ? "#FFFFFF" : "#111111" : n.text, d = i ? vs(s) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" : n.muted, f = i ? gd(s, 20) : n.agentBg, w = (t == null ? void 0 : t.accent_color) || n.accent, _ = i ? !vs(s) : n.light, M = Sl(w) === "#0B0C10", D = _ === M ? d : w, Y = n.mono ? am : t != null && t.font_family ? `${t.font_family}, ${Al}` : Al;
  return {
    "--cm-card": r,
    "--cm-text": l,
    "--cm-muted": d,
    "--cm-agent-bg": f,
    "--cm-accent": w,
    "--cm-on-accent": Sl(w),
    "--cm-presence": D,
    "--cm-border": n.border,
    "--cm-glow": n.glow,
    "--cm-radius": `${n.radius}px`,
    "--cm-bubble": `${n.bubble}px`,
    "--cm-bubble-tail": `${lm(n.bubble)}px`,
    "--cm-field-radius": n.mono ? "7px" : "12px",
    "--cm-avatar-radius": n.mono ? "28%" : "50%",
    "--cm-hairline": n.light ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.08)",
    "--cm-body-font": Y
  };
}
function hm() {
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
const dm = {
  key: 0,
  class: "widget-unavailable-overlay"
}, pm = {
  key: 1,
  class: "auth-error-overlay"
}, gm = { class: "auth-error-card" }, mm = { class: "auth-error-message" }, _m = {
  key: 0,
  class: "initializing-overlay"
}, ym = {
  key: 0,
  class: "connecting-message"
}, vm = {
  key: 1,
  class: "failed-message"
}, bm = { class: "welcome-content" }, wm = { class: "welcome-header" }, km = ["src", "alt"], xm = { class: "welcome-title" }, Tm = { class: "welcome-subtitle" }, Am = { class: "welcome-input-container" }, Sm = {
  key: 0,
  class: "email-input"
}, Em = ["disabled"], Cm = { class: "welcome-message-input" }, Rm = ["placeholder", "disabled"], Im = ["disabled"], Lm = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Om = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Nm = { class: "landing-page-content" }, Pm = { class: "landing-page-header" }, Mm = { class: "landing-page-heading" }, Dm = { class: "landing-page-text" }, Fm = { class: "landing-page-actions" }, $m = { class: "form-fullscreen-content" }, Bm = {
  key: 0,
  class: "form-header"
}, Um = {
  key: 0,
  class: "form-title"
}, zm = {
  key: 1,
  class: "form-description"
}, qm = { class: "form-fields" }, Hm = ["for"], Wm = {
  key: 0,
  class: "required-indicator"
}, jm = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "autocomplete", "inputmode"], Vm = ["id", "placeholder", "required", "min", "max", "value", "onInput"], Km = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput"], Gm = ["id", "required", "value", "onChange"], Ym = { value: "" }, Xm = ["value"], Zm = {
  key: 4,
  class: "checkbox-field"
}, Jm = ["id", "required", "checked", "onChange"], Qm = { class: "checkbox-label" }, e_ = {
  key: 5,
  class: "radio-group"
}, t_ = ["name", "value", "required", "checked", "onChange"], n_ = { class: "radio-label" }, s_ = {
  key: 6,
  class: "field-error"
}, i_ = { class: "form-actions" }, r_ = ["disabled"], o_ = {
  key: 0,
  class: "loading-spinner-inline"
}, a_ = { key: 1 }, l_ = { class: "header-content" }, c_ = ["src", "alt"], u_ = { class: "header-info" }, f_ = { class: "header-actions" }, h_ = ["title", "aria-label"], d_ = ["disabled", "title", "aria-label"], p_ = {
  key: 0,
  class: "new-chat-hint"
}, g_ = { key: 0 }, m_ = { class: "ask-anything-header" }, __ = ["src", "alt"], y_ = { class: "header-info" }, v_ = {
  key: 3,
  class: "loading-history"
}, b_ = { class: "cm-email-gate-title" }, w_ = ["disabled"], k_ = {
  key: 0,
  class: "cm-email-gate-error"
}, x_ = ["disabled"], T_ = {
  key: 0,
  class: "cm-welcome-block"
}, A_ = { class: "message agent-message cm-welcome-row" }, S_ = ["src", "alt"], E_ = {
  key: 0,
  class: "cm-msg-avatar",
  "aria-hidden": "true"
}, C_ = ["src"], R_ = ["src"], I_ = { class: "message-col" }, L_ = {
  key: 0,
  class: "rating-content"
}, O_ = { class: "rating-prompt" }, N_ = ["onMouseover", "onMouseleave", "onClick", "disabled"], P_ = {
  key: 0,
  class: "feedback-wrapper"
}, M_ = { class: "feedback-section" }, D_ = ["onUpdate:modelValue", "disabled"], F_ = { class: "feedback-counter" }, $_ = ["onClick", "disabled"], B_ = {
  key: 1,
  class: "submitted-feedback-wrapper"
}, U_ = { class: "submitted-feedback" }, z_ = { class: "submitted-feedback-text" }, q_ = {
  key: 2,
  class: "submitted-message"
}, H_ = {
  key: 1,
  class: "form-content"
}, W_ = {
  key: 0,
  class: "form-header"
}, j_ = {
  key: 0,
  class: "form-title"
}, V_ = {
  key: 1,
  class: "form-description"
}, K_ = { class: "form-fields" }, G_ = ["for"], Y_ = {
  key: 0,
  class: "required-indicator"
}, X_ = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "disabled", "autocomplete", "inputmode"], Z_ = ["id", "placeholder", "required", "min", "max", "value", "onInput", "disabled"], J_ = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "disabled"], Q_ = ["id", "required", "value", "onChange", "disabled"], ey = { value: "" }, ty = ["value"], ny = {
  key: 4,
  class: "checkbox-field"
}, sy = ["id", "checked", "onChange", "disabled"], iy = ["for"], ry = {
  key: 5,
  class: "radio-field"
}, oy = ["id", "name", "value", "checked", "onChange", "disabled"], ay = ["for"], ly = {
  key: 6,
  class: "field-error"
}, cy = { class: "form-actions" }, uy = ["onClick", "disabled"], fy = {
  key: 2,
  class: "user-input-content"
}, hy = {
  key: 0,
  class: "user-input-prompt"
}, dy = {
  key: 1,
  class: "user-input-form"
}, py = ["onUpdate:modelValue", "onKeydown"], gy = ["onClick", "disabled"], my = {
  key: 2,
  class: "user-input-submitted"
}, _y = {
  key: 0,
  class: "user-input-confirmation"
}, yy = {
  key: 3,
  class: "product-message-container"
}, vy = ["innerHTML"], by = {
  key: 1,
  class: "products-carousel"
}, wy = { class: "carousel-items" }, ky = {
  key: 0,
  class: "product-image-compact"
}, xy = ["src", "alt"], Ty = { class: "product-info-compact" }, Ay = { class: "product-text-area" }, Sy = { class: "product-title-compact" }, Ey = {
  key: 0,
  class: "product-variant-compact"
}, Cy = { class: "product-price-compact" }, Ry = { class: "product-actions-compact" }, Iy = ["onClick"], Ly = {
  key: 2,
  class: "no-products-message"
}, Oy = {
  key: 3,
  class: "no-products-message"
}, Ny = ["innerHTML"], Py = ["innerHTML"], My = {
  key: 2,
  class: "message-attachments"
}, Dy = {
  key: 0,
  class: "attachment-image-container"
}, Fy = ["src", "alt", "onClick"], $y = { class: "attachment-image-info" }, By = ["href"], Uy = { class: "attachment-size" }, zy = ["href"], qy = { class: "attachment-size" }, Hy = {
  key: 0,
  class: "citation-chips"
}, Wy = ["title"], jy = { class: "message-info" }, Vy = {
  key: 0,
  class: "agent-name"
}, Ky = {
  key: 5,
  class: "cm-quick-actions-bar"
}, Gy = ["disabled", "onClick"], Yy = {
  key: 0,
  class: "file-previews-widget"
}, Xy = {
  class: "file-preview-content-widget",
  style: { cursor: "pointer" }
}, Zy = ["src", "alt", "onClick"], Jy = ["onClick"], Qy = { class: "file-preview-info-widget" }, ev = { class: "file-preview-name-widget" }, tv = { class: "file-preview-size-widget" }, nv = ["onClick"], sv = {
  key: 1,
  class: "upload-progress-widget"
}, iv = { class: "message-input" }, rv = ["placeholder", "disabled"], ov = ["disabled", "title"], av = ["disabled"], lv = {
  key: 7,
  class: "new-conversation-section"
}, cv = { class: "conversation-ended-message" }, uv = {
  key: 8,
  class: "rating-dialog"
}, fv = { class: "rating-content" }, hv = { class: "star-rating" }, dv = ["onClick"], pv = { class: "rating-actions" }, gv = ["disabled"], mv = {
  key: 0,
  class: "preview-modal-image-container"
}, _v = ["src", "alt"], yv = { class: "preview-modal-filename" }, vv = {
  key: 3,
  class: "widget-loading"
}, Hs = "ctid", El = 3, bv = "image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls", wv = /* @__PURE__ */ sc({
  __name: "WidgetBuilder",
  props: {
    widgetId: {},
    token: {},
    initialAuthError: {}
  },
  setup(e) {
    var ga;
    const t = e, n = ue(() => {
      var c;
      return t.widgetId || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.widgetId);
    }), {
      customization: s,
      agentName: i,
      applyCustomization: r,
      initializeFromData: o
    } = Xg(), { formatCurrency: a } = hm(), {
      messages: l,
      loading: d,
      errorMessage: f,
      showError: w,
      loadingHistory: _,
      hasStartedChat: M,
      connectionStatus: D,
      sendMessage: Y,
      endChat: Me,
      loadChatHistory: he,
      connect: ge,
      reconnect: ke,
      cleanup: S,
      humanAgent: R,
      onTakeover: K,
      submitRating: X,
      submitForm: Se,
      currentForm: ze,
      getWorkflowState: Xe,
      proceedWorkflow: Le,
      onWorkflowState: _e,
      onWorkflowProceeded: Ze,
      currentSessionId: et,
      setToken: at,
      setWidgetId: fe,
      startVoice: pe,
      sendVoiceAudio: le,
      stopVoice: lt
    } = Wg(), { displayText: nt, isStreaming: xe } = Qg(l, () => _s(() => gi()));
    em(l);
    const ye = re(""), qe = re(!0), it = re(""), Oe = re(!1), pt = (c) => {
      const p = c.target;
      ye.value = p.value;
    };
    let ut = null;
    const gt = () => {
      ut && ut.disconnect(), ut = new MutationObserver((p) => {
        let u = !1, W = !1;
        p.forEach((oe) => {
          if (oe.type === "childList") {
            const Z = Array.from(oe.addedNodes).some(
              (Fe) => {
                var Ne;
                return Fe.nodeType === Node.ELEMENT_NODE && (Fe.matches("input, textarea") || ((Ne = Fe.querySelector) == null ? void 0 : Ne.call(Fe, "input, textarea")));
              }
            ), be = Array.from(oe.removedNodes).some(
              (Fe) => {
                var Ne;
                return Fe.nodeType === Node.ELEMENT_NODE && (Fe.matches("input, textarea") || ((Ne = Fe.querySelector) == null ? void 0 : Ne.call(Fe, "input, textarea")));
              }
            );
            Z && (W = !0, u = !0), be && (u = !0);
          }
        }), u && (clearTimeout(gt.timeoutId), gt.timeoutId = setTimeout(() => {
          Ee();
        }, W ? 50 : 100));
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
      let p = [];
      for (const u of c) {
        const W = document.querySelectorAll(u);
        if (W.length > 0) {
          p = Array.from(W);
          break;
        }
      }
      p.length !== 0 && (z = p, p.forEach((u) => {
        u.addEventListener("input", g, !0), u.addEventListener("keyup", g, !0), u.addEventListener("change", g, !0), u.addEventListener("keypress", x, !0), u.addEventListener("keydown", N, !0);
      }));
    }, ae = () => {
      z.forEach((c) => {
        c.removeEventListener("input", g), c.removeEventListener("keyup", g), c.removeEventListener("change", g), c.removeEventListener("keypress", x), c.removeEventListener("keydown", N);
      }), z = [];
    }, m = (c) => !!(c && c.closest && c.closest(".form-message, .form-fullscreen, .cm-email-gate")), g = (c) => {
      if (m(c.target)) return;
      const p = c.target;
      ye.value = p.value;
    }, x = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), De());
    }, N = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), De());
    }, L = (c) => {
      const p = c.target, u = document.querySelector(".header-menu-container");
      document.querySelector(".header-menu-btn");
      const W = document.querySelector(".header-dropdown-menu");
      W && !(u != null && u.contains(p)) && (W.style.display = "none");
    }, O = re(!0), q = (c) => !c || c === "undefined" || c === "null" || typeof c == "string" && c.trim() === "" ? null : c, $ = re(q(((ga = window.__INITIAL_DATA__) == null ? void 0 : ga.initialToken) || localStorage.getItem(Hs)));
    ue(() => !!$.value);
    const F = re(null), P = re(!1), se = re(!1), H = re(!1), G = re(!1), J = re("Ready to talk"), ce = re("");
    let Te = null, V = null, Ye = null, Ce = null, rt = null, h = 0;
    const v = /* @__PURE__ */ new Set();
    let C = 0, A = !1, U = [], j = null;
    t.initialAuthError && (F.value = t.initialAuthError, P.value = !0, O.value = !1), o();
    const Q = window.__INITIAL_DATA__;
    if (Q != null && Q.initialToken) {
      const c = q(Q.initialToken);
      c && ($.value = c, window.parent.postMessage({
        type: "TOKEN_UPDATE",
        token: c
      }, "*"), Oe.value = !0);
    }
    const ve = re(!1);
    (Q == null ? void 0 : Q.allowAttachments) !== void 0 && (ve.value = Q.allowAttachments);
    const Ae = re(null), {
      chatStyles: He,
      chatIconStyles: We,
      agentBubbleStyles: ft,
      userBubbleStyles: ct,
      messageNameStyles: Re,
      headerBorderStyles: Xt,
      photoUrl: $t,
      shadowStyle: fi
    } = Gp(s), ss = re(null), {
      uploadedAttachments: Bt,
      previewModal: hi,
      previewFile: zn,
      formatFileSize: Mt,
      isImageAttachment: Sn,
      getDownloadUrl: qn,
      getPreviewUrl: ks,
      handleFileSelect: is,
      handleDrop: xs,
      handleDragOver: Ht,
      handleDragLeave: Ts,
      handlePaste: As,
      removeAttachment: di,
      openPreview: rs,
      closePreview: os,
      openFilePicker: ie,
      isImage: b
    } = Zp($, ss);
    ue(() => l.value.some(
      (c) => c.message_type === "form" && (!c.isSubmitted || c.isSubmitted === !1)
    ));
    const B = ue(() => {
      var c;
      return M.value && Oe.value || !Tr.value ? D.value === "connected" && !d.value : Ps(it.value.trim()) && D.value === "connected" && !d.value || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.workflow);
    }), ee = ue(() => D.value === "connected" ? Ut.value ? "Ask me anything..." : "Type a message..." : "Connecting..."), De = async () => {
      if (!ye.value.trim() && Bt.value.length === 0) return;
      !M.value && it.value && await Ss();
      const c = Bt.value.map((u) => ({
        content: u.content,
        // base64 content
        filename: u.filename,
        content_type: u.type,
        size: u.size
      }));
      await Y(ye.value, it.value, c), Bt.value.forEach((u) => {
        u.url && u.url.startsWith("blob:") && URL.revokeObjectURL(u.url), u.file_url && u.file_url.startsWith("blob:") && URL.revokeObjectURL(u.file_url);
      }), ye.value = "", Bt.value = [];
      const p = document.querySelector('input[placeholder*="Type a message"]');
      p && (p.value = ""), setTimeout(() => {
        Ee();
      }, 500);
    }, mt = (c) => {
      B.value && (ye.value = c, De());
    }, st = () => {
      window.parent.postMessage({ type: "WIDGET_MINIMIZE" }, "*");
    }, xt = (c, p, u = 16e3) => {
      const W = p / u, oe = new Int16Array(Math.max(1, Math.floor(c.length / W)));
      for (let Z = 0; Z < oe.length; Z++) {
        const be = Math.floor(Z * W), Fe = Math.min(c.length, Math.floor((Z + 1) * W));
        let Ne = 0;
        for (let pn = be; pn < Fe; pn++) Ne += c[pn];
        const Gn = Math.max(-1, Math.min(1, Ne / Math.max(1, Fe - be)));
        oe[Z] = Gn < 0 ? Gn * 32768 : Gn * 32767;
      }
      return oe.buffer;
    }, Zt = async (c) => {
      if (!V || !G.value) return;
      const p = new Int16Array(c), u = V.createBuffer(1, p.length, 24e3), W = u.getChannelData(0), oe = Math.min(24, Math.floor(p.length / 2));
      for (let be = 0; be < p.length; be++) {
        const Fe = oe ? Math.min(1, be / oe, (p.length - 1 - be) / oe) : 1;
        W[be] = p[be] / 32768 * Fe;
      }
      const Z = V.createBufferSource();
      Z.buffer = u, Z.connect(Ye || V.destination), v.add(Z), Z.onended = () => {
        v.delete(Z), Z.disconnect();
      }, h <= V.currentTime && (h = V.currentTime + 0.12), Z.start(h), h += u.duration;
    }, En = () => {
      v.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), v.clear(), h = (V == null ? void 0 : V.currentTime) || 0;
    }, Hn = () => {
      U.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), j == null || j.disconnect(), U = [], j = null;
    }, vt = () => {
      if (!V) return;
      Hn(), j = V.createGain();
      const c = V.currentTime;
      j.gain.setValueAtTime(1e-4, c);
      for (let p = 0.05; p < 15; p += 3)
        for (const u of [p, p + 0.66])
          j.gain.setValueAtTime(1e-4, c + u), j.gain.linearRampToValueAtTime(0.18, c + u + 0.012), j.gain.setValueAtTime(0.18, c + u + 0.4), j.gain.linearRampToValueAtTime(1e-4, c + u + 0.42);
      U = [440, 480].map((p) => {
        const u = V.createOscillator();
        return u.frequency.value = p, u.connect(j), u.start(), u;
      }), j.connect(V.destination);
    }, pi = () => {
      if (!V) return;
      const c = V.currentTime, p = (u, W, oe) => {
        const Z = V.createOscillator(), be = V.createGain();
        Z.frequency.value = u, be.gain.setValueAtTime(1e-4, c + W), be.gain.linearRampToValueAtTime(0.18, c + W + 0.01), be.gain.setValueAtTime(0.18, c + W + oe - 0.02), be.gain.linearRampToValueAtTime(1e-4, c + W + oe), Z.connect(be), be.connect(V.destination), Z.start(c + W), Z.stop(c + W + oe + 0.01), Z.addEventListener("ended", () => {
          Z.disconnect(), be.disconnect();
        }, { once: !0 });
      };
      p(880, 0, 0.15), p(660, 0.16, 0.26), h = Math.max(h, c + 0.44);
    }, Cn = () => {
      C++, A = !1, lt(Zo), Hn(), En(), Ce && (Ce.onaudioprocess = null), Ce == null || Ce.disconnect(), rt == null || rt.disconnect(), Ye == null || Ye.disconnect(), Te == null || Te.getTracks().forEach((c) => c.stop()), V == null || V.close(), Ce = null, rt = null, Te = null, V = null, Ye = null, h = 0, A = !1, G.value = !1, J.value = "Ready to talk";
    }, Zo = {
      voice_ready: () => {
        !G.value || A || (Hn(), pi(), A = !0, J.value = "Listening…");
      },
      voice_listening: () => {
        A = !0, J.value = "Listening…";
      },
      voice_transcript: (c) => {
        ce.value = (c == null ? void 0 : c.text) || "", (c == null ? void 0 : c.role) === "assistant" ? (J.value = c != null && c.finished ? "Listening…" : "Speaking…", c != null && c.finished && (A = !0)) : J.value = "Thinking…";
      },
      voice_interrupted: () => {
        En(), J.value = "Listening…";
      },
      voice_audio: async (c) => {
        const p = c instanceof ArrayBuffer ? c : c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength);
        await Zt(p);
      },
      voice_error: (c) => {
        J.value = (c == null ? void 0 : c.message) || "Voice call ended unexpectedly";
      },
      voice_ended: () => {
        (Te || V) && Cn();
      }
    }, du = async () => {
      if (G.value) {
        Cn();
        return;
      }
      if (!n.value || !$.value) {
        J.value = "Open the chat first, then try again.";
        return;
      }
      G.value = !0;
      const c = ++C;
      try {
        V = new AudioContext({ latencyHint: "interactive" });
        const p = V.resume(), u = V.createBufferSource();
        if (u.buffer = V.createBuffer(1, 1, V.sampleRate), u.connect(V.destination), u.onended = () => u.disconnect(), u.start(), await p, c !== C) return;
        Ye = V.createGain(), Ye.gain.value = 0.95, Ye.connect(V.destination), J.value = "Requesting microphone…";
        const W = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0 } });
        if (c !== C) {
          W.getTracks().forEach((oe) => oe.stop());
          return;
        }
        if (Te = W, await V.resume(), c !== C) return;
        h = V.currentTime, A = !1, G.value = !0, J.value = "Ringing…", vt(), rt = V.createMediaStreamSource(Te), Ce = V.createScriptProcessor(4096, 1, 1), Ce.onaudioprocess = (oe) => {
          !V || !A || le(xt(oe.inputBuffer.getChannelData(0), V.sampleRate));
        }, rt.connect(Ce), Ce.connect(V.destination), pe(Zo);
      } catch (p) {
        if (c !== C) return;
        console.error("Unable to start voice call", p), Cn(), J.value = "Microphone or voice connection unavailable.";
      }
    }, Jo = (c) => {
      c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), De());
    }, Ss = async () => {
      var c, p, u, W, oe;
      try {
        if (!n.value)
          return console.error("Widget ID is not available"), F.value = "Widget ID is not available. Please refresh and try again.", P.value = !0, !1;
        const Z = new URL(`${oi.API_URL}/widgets/${n.value}`);
        it.value.trim() && Ps(it.value.trim()) && Z.searchParams.append("email", it.value.trim());
        const be = {
          Accept: "application/json",
          "Content-Type": "application/json"
        };
        $.value && (be.Authorization = `Bearer ${$.value}`);
        const Fe = await fetch(Z, {
          headers: be
        });
        if (Fe.status === 401) {
          Oe.value = !1;
          try {
            const cs = (await Fe.json()).detail || "";
            (cs.includes("generate-token") || cs.includes("API key") || cs.includes("Token required")) && (se.value = !0, F.value = "Widget authentication not configured. Please contact the website administrator.", P.value = !0, localStorage.removeItem(Hs), $.value = null);
          } catch {
            F.value = "Authentication required. Your token has expired or is invalid. Please refresh the page.", P.value = !0, localStorage.removeItem(Hs), $.value = null;
          }
          return !1;
        }
        if (!Fe.ok) {
          try {
            const pn = await Fe.json();
            F.value = pn.detail || `Error: ${Fe.statusText}`;
          } catch {
            F.value = `Error: ${Fe.statusText}. Please try again.`;
          }
          return P.value = !0, !1;
        }
        const Ne = await Fe.json();
        return Ne.token && ($.value = Ne.token, localStorage.setItem(Hs, Ne.token), window.parent.postMessage({ type: "TOKEN_UPDATE", token: Ne.token }, "*")), Oe.value = !0, F.value = null, P.value = !1, at($.value || void 0), await ge() ? (await pu(), (c = Ne.agent) != null && c.customization && r(Ne.agent.customization), Ne.agent && !(Ne != null && Ne.human_agent) && (i.value = Ne.agent.name), Ne != null && Ne.human_agent && (R.value = Ne.human_agent), ((p = Ne.agent) == null ? void 0 : p.allow_attachments) !== void 0 && (ve.value = Ne.agent.allow_attachments), H.value = !!((u = Ne.agent) != null && u.voice_enabled), ((W = Ne.agent) == null ? void 0 : W.workflow) !== void 0 && (window.__INITIAL_DATA__ = window.__INITIAL_DATA__ || {}, window.__INITIAL_DATA__.workflow = Ne.agent.workflow), (oe = Ne.agent) != null && oe.workflow && await Xe(), !0) : (console.error("Failed to connect to chat service"), F.value = "Failed to connect to chat service. Please try again.", P.value = !0, !1);
      } catch (Z) {
        return console.error("Error checking authorization:", Z), F.value = "An unexpected error occurred. Please try again.", P.value = !0, Oe.value = !1, !1;
      } finally {
        O.value = !1;
      }
    }, pu = async () => {
      !M.value && Oe.value && (M.value = !0, await he());
    }, gi = () => {
      Ae.value && (Ae.value.scrollTop = Ae.value.scrollHeight);
    };
    Vt(() => l.value, (c) => {
      _s(() => {
        gi();
      });
    }, { deep: !0 }), Vt(D, (c, p) => {
      c === "connected" && p !== "connected" && setTimeout(Ee, 100);
    }), Vt(() => l.value.length, (c, p) => {
      c > 0 && p === 0 && setTimeout(Ee, 100);
    });
    let Qo = null;
    Vt(() => l.value, (c) => {
      const p = c[c.length - 1];
      !gl(p) || p === Qo || (Qo = p, mu(p));
    }, { deep: !0 });
    const gu = async () => {
      await ke() && await Ss();
    }, ea = re(!1), mi = re(0), _r = re(""), nn = re(0), sn = re(!1), _t = re({}), bt = re(!1), yt = re({}), Wn = re(!1), Es = re(null), ta = re("Start Chat"), jn = re(!1), Et = re(null);
    ue(() => {
      var p;
      const c = l.value[l.value.length - 1];
      return ((p = c == null ? void 0 : c.attributes) == null ? void 0 : p.request_rating) || !1;
    });
    const Cs = ue(() => {
      var p;
      if (!((p = window.__INITIAL_DATA__) != null && p.workflow))
        return !1;
      const c = l.value.find((u) => u.message_type === "rating");
      return (c == null ? void 0 : c.isSubmitted) === !0;
    }), Vn = ue(
      () => er(R.value.human_agent_profile_pic)
    ), mu = async (c) => {
      var p, u, W, oe, Z;
      if (gl(c)) {
        try {
          if (c.session_id && $.value && n.value) {
            const be = new URL(`${oi.API_URL}/widgets/${n.value}/end-chat`);
            be.searchParams.append("session_id", c.session_id), (p = c.attributes) != null && p.end_chat_reason && be.searchParams.append("reason", c.attributes.end_chat_reason), (u = c.attributes) != null && u.end_chat_description && be.searchParams.append("description", c.attributes.end_chat_description);
            const Fe = await fetch(be, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${$.value}`,
                "Content-Type": "application/json"
              }
            });
            if (Fe.ok) {
              const Ne = await Fe.json();
              console.info(`✓ Chat session closed on backend: ${Ne.session_id}`);
            } else
              console.warn(`Failed to close session on backend: ${Fe.status}`);
          }
        } catch (be) {
          console.error("Error calling end-chat API:", be);
        }
        if ((W = c.attributes) != null && W.end_chat && ((oe = c.attributes) != null && oe.request_rating)) {
          const be = c.agent_name || ((Z = R.value) == null ? void 0 : Z.human_agent_name) || i.value || "our agent";
          l.value.push({
            message: `Rate the chat session that you had with ${be}`,
            message_type: "rating",
            created_at: (/* @__PURE__ */ new Date()).toISOString(),
            session_id: c.session_id,
            agent_name: be,
            showFeedback: !1
          }), et.value = c.session_id;
        }
      }
    }, _u = (c) => {
      sn.value || (nn.value = c);
    }, yu = () => {
      if (!sn.value) {
        const c = l.value[l.value.length - 1];
        nn.value = (c == null ? void 0 : c.selectedRating) || 0;
      }
    }, vu = async (c) => {
      if (!sn.value) {
        nn.value = c;
        const p = l.value[l.value.length - 1];
        p && p.message_type === "rating" && (p.showFeedback = !0, p.selectedRating = c);
      }
    }, bu = async (c, p, u = null) => {
      try {
        sn.value = !0, await X(p, u);
        const W = l.value.find((oe) => oe.message_type === "rating");
        W && (W.isSubmitted = !0, W.finalRating = p, W.finalFeedback = u);
      } catch (W) {
        console.error("Failed to submit rating:", W);
      } finally {
        sn.value = !1;
      }
    }, wu = (c) => {
      const p = {};
      for (const u of c.fields) {
        const W = _t.value[u.name], oe = yr(u, W);
        oe && (p[u.name] = oe);
      }
      return yt.value = p, Object.keys(p).length === 0;
    }, ku = async (c) => {
      if (!(bt.value || !wu(c)))
        try {
          bt.value = !0, await Se(_t.value);
          const u = l.value.findIndex(
            (W) => W.message_type === "form" && (!W.isSubmitted || W.isSubmitted === !1)
          );
          u !== -1 && l.value.splice(u, 1), _t.value = {}, yt.value = {};
        } catch (u) {
          console.error("Failed to submit form:", u);
        } finally {
          bt.value = !1;
        }
    }, Dt = (c, p) => {
      var u, W;
      if (_t.value[c] = p, p && p.toString().trim() !== "") {
        let oe = null;
        if ((u = Et.value) != null && u.fields && (oe = Et.value.fields.find((Z) => Z.name === c)), !oe && ((W = ze.value) != null && W.fields) && (oe = ze.value.fields.find((Z) => Z.name === c)), oe) {
          const Z = yr(oe, p);
          Z ? (yt.value[c] = Z, console.log(`Validation error for ${c}:`, Z)) : delete yt.value[c];
        }
      } else
        delete yt.value[c], console.log(`Cleared error for ${c}`);
    }, xu = (c) => {
      const p = c.replace(/\D/g, "");
      return p.length >= 7 && p.length <= 15;
    }, yr = (c, p) => {
      if (c.required && (!p || p.toString().trim() === ""))
        return `${c.label} is required`;
      if (!p || p.toString().trim() === "")
        return null;
      if (c.type === "email" && !Ps(p))
        return "Please enter a valid email address";
      if (c.type === "tel" && !xu(p))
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
    }, Tu = async () => {
      if (!(bt.value || !Et.value))
        try {
          bt.value = !0, yt.value = {};
          let c = !1;
          for (const p of Et.value.fields || []) {
            const u = _t.value[p.name], W = yr(p, u);
            W && (yt.value[p.name] = W, c = !0, console.log(`Validation error for field ${p.name}:`, W));
          }
          if (c) {
            bt.value = !1, console.log("Validation failed, not submitting");
            return;
          }
          await Se(_t.value), jn.value = !1, Et.value = null, _t.value = {};
        } catch (c) {
          console.error("Failed to submit full screen form:", c);
        } finally {
          bt.value = !1, console.log("Full screen form submission completed");
        }
    }, Au = (c, p) => {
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
    }, Su = (c) => {
      if (!c) return "";
      let p = c.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "");
      const u = [];
      return p = p.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (W, oe, Z) => {
        const be = `__MARKDOWN_LINK_${u.length}__`;
        return console.log("Found markdown link:", W, "-> placeholder:", be), u.push(W), be;
      }), console.log("After replacing markdown links with placeholders:", p), console.log("Markdown links array:", u), p = p.replace(/https?:\/\/[^\s\)]+/g, "[link removed]"), console.log("After removing standalone URLs:", p), u.forEach((W, oe) => {
        p = p.replace(`__MARKDOWN_LINK_${oe}__`, W), console.log(`Restored markdown link ${oe}:`, W);
      }), p = p.replace(/\n\s*\n\s*\n/g, `

`).trim(), p;
    }, na = re(!1);
    re(!1);
    const sa = ue(() => {
      var c;
      return !!((c = R.value) != null && c.human_agent_name);
    }), Eu = ue(() => ve.value && sa.value && Bt.value.length < El), Cu = async () => {
      try {
        Wn.value = !1, Es.value = null, await Le();
      } catch (c) {
        console.error("Failed to proceed workflow:", c);
      }
    }, vr = async (c) => {
      try {
        if (!c.userInputValue || !c.userInputValue.trim())
          return;
        const p = c.userInputValue.trim();
        c.isSubmitted = !0, c.submittedValue = p, await Y(p, it.value);
      } catch (p) {
        console.error("Failed to submit user input:", p), c.isSubmitted = !1, c.submittedValue = null;
      }
    }, br = async () => {
      var c, p, u;
      try {
        let W = 0;
        const oe = 50;
        for (; !((c = window.__INITIAL_DATA__) != null && c.widgetId) && W < oe; )
          await new Promise((be) => setTimeout(be, 100)), W++;
        return (p = window.__INITIAL_DATA__) != null && p.widgetId ? (fe(window.__INITIAL_DATA__.widgetId), await Ss() ? ((u = window.__INITIAL_DATA__) != null && u.workflow && Oe.value && await Xe(), !0) : (D.value = "connected", !1)) : (console.error("Widget data not available after waiting"), !1);
      } catch (W) {
        return console.error("Failed to initialize widget:", W), !1;
      }
    };
    window.addEventListener("message", (c) => {
      c.source === window.parent && (!c.data || typeof c.data.type != "string" || (c.data.type === "SCROLL_TO_BOTTOM" && gi(), c.data.type === "TOKEN_RECEIVED" && localStorage.setItem(Hs, c.data.token), c.data.type === "WIDGET_VISIBILITY" && (da.value = !!c.data.open), c.data.type === "WIDGET_DISPLAY" && (Ar.value = {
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
    const Ru = () => {
      K(async () => {
        await Ss();
      }), _e((c) => {
        var p;
        if (ta.value = c.button_text || "Start Chat", c.type === "landing_page")
          Es.value = c.landing_page_data, Wn.value = !0, jn.value = !1;
        else if (c.type === "form" || c.type === "display_form")
          if (((p = c.form_data) == null ? void 0 : p.form_full_screen) === !0)
            Et.value = c.form_data, jn.value = !0, Wn.value = !1;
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
            ) === -1 && l.value.push(u), Wn.value = !1, jn.value = !1;
          }
        else
          Wn.value = !1, jn.value = !1;
      }), Ze((c) => {
        console.log("Workflow proceeded:", c);
      });
    }, Iu = async () => {
      try {
        await br(), await Xe();
      } catch (c) {
        throw console.error("Failed to start new conversation:", c), c;
      }
    }, ia = ue(
      () => {
        var c;
        return s.value.allow_new_chat === !0 && l.value.length > 0 && !((c = R.value) != null && c.human_agent_name) && !Kn.value;
      }
    ), as = re(!1), Rn = re(!1);
    let _i = null;
    const yi = () => {
      Rn.value = !1, _i && (clearTimeout(_i), _i = null);
    }, ra = () => {
      if (!as.value) {
        if (!Rn.value) {
          Rn.value = !0, _i = setTimeout(yi, 8e3);
          return;
        }
        yi(), Lu();
      }
    }, Lu = async () => {
      if (!as.value) {
        as.value = !0;
        try {
          await Me(), R.value = {}, ye.value = "", Bt.value = [], await br();
        } catch (c) {
          console.error("Failed to start a new chat:", c);
        } finally {
          as.value = !1;
        }
      }
    }, Ou = async () => {
      Cs.value = !1, l.value = [], R.value = {}, await Iu();
    };
    cr(async () => {
      await br(), Ru(), gt(), document.addEventListener("click", L), (() => {
        const p = l.value.length > 0, u = D.value === "connected", W = document.querySelector('input[type="text"], textarea') !== null;
        return p || u || W;
      })() && setTimeout(Ee, 100);
    }), li(() => {
      Cn(), window.removeEventListener("message", (c) => {
        c.data.type === "SCROLL_TO_BOTTOM" && gi();
      }), document.removeEventListener("click", L), ut && (ut.disconnect(), ut = null), gt.timeoutId && (clearTimeout(gt.timeoutId), gt.timeoutId = null), ae(), S();
    });
    const ls = ue(() => s.value.chat_style === "AURORA"), Ut = ue(() => s.value.chat_style === "ASK_ANYTHING" || ls.value), oa = ue(() => s.value.customization_metadata), vi = ue(() => {
      var p;
      const c = (p = oa.value) == null ? void 0 : p.avatar_style;
      return c === "orb" ? !0 : c === "photo" ? !1 : ls.value && !s.value.photo_url;
    }), Rs = ue(() => {
      var c;
      return jp(i.value || "", (c = oa.value) == null ? void 0 : c.orb_variant);
    }), Nu = {
      GLASS: "theme-glass",
      TERMINAL: "theme-terminal",
      PLAYFUL: "theme-playful",
      CALM_MINT: "theme-calm",
      SUNRISE: "theme-sunrise"
    }, Pu = ue(() => Nu[s.value.chat_style] || ""), Mu = ue(() => fm(s.value.chat_style, {
      chat_background_color: s.value.chat_background_color,
      chat_text_color: s.value.chat_text_color,
      accent_color: s.value.accent_color,
      font_family: s.value.font_family
    })), wr = ue(
      () => Array.isArray(s.value.quick_actions) ? s.value.quick_actions.filter((c) => !!c && c.trim().length > 0) : []
    ), aa = ue(() => (s.value.welcome_message || "").trim()), la = ue(
      () => !Ut.value && l.value.length === 0 && !_.value && !Kn.value
    ), Du = ue(
      () => la.value && aa.value.length > 0
    ), Fu = ue(
      () => la.value && !Cs.value && wr.value.length > 0
    ), bi = ue(() => s.value.show_citations === !0), ca = ue(() => Vp(s.value.show_ai_disclaimer, sa.value)), $u = (c) => /^[0-9a-f]{16,}$/i.test(c) || /^[0-9a-f-]{32,}$/i.test(c), kr = (c) => {
      const p = (c || "").trim().toLowerCase();
      return !p || p === "unknown" ? "Knowledge base" : p.charAt(0).toUpperCase() + p.slice(1);
    }, xr = (c) => {
      let p = ((c == null ? void 0 : c.name) || "").trim();
      return !p || (p = p.replace(/^[0-9a-f]{16,}[_-]/i, "").replace(/\.(pdf|txt|md|html?|docx?|csv|json)$/i, ""), !p || $u(p)) ? kr(c == null ? void 0 : c.type) : p;
    }, ua = (c) => {
      const p = xr(c), u = kr(c == null ? void 0 : c.type);
      return p === u ? u : `${p} · ${u}`;
    }, Tr = ue(() => s.value.collect_email === !0 && !Ut.value), fa = re(!1), In = re(""), Is = re(!1), Kn = ue(() => !M.value && Tr.value && !fa.value), ha = async () => {
      const c = it.value.trim();
      if (!c) {
        In.value = "Please enter your email address.";
        return;
      }
      if (!Ps(c)) {
        In.value = "Please enter a valid email address.";
        return;
      }
      In.value = "", Is.value = !0;
      try {
        await Ss(), fa.value = !0;
      } catch {
        In.value = "Something went wrong. Please try again.";
      } finally {
        Is.value = !1;
      }
    }, Ar = re(null), da = re(!0), Sr = { mode: "floating", width: 400, height: 560 }, wi = ue(
      () => {
        var c;
        return Ar.value || ((c = s.value.customization_metadata) == null ? void 0 : c.widget_display) || null;
      }
    ), Bu = ue(() => {
      const c = wi.value;
      return c ? typeof c.mode == "string" && c.mode !== Sr.mode || typeof c.width == "number" && c.width !== Sr.width || typeof c.height == "number" && c.height !== Sr.height : !1;
    }), Uu = ue(() => {
      var p;
      const c = {
        width: "100%",
        height: "100%",
        borderRadius: "var(--radius-lg)"
      };
      if (Bu.value) {
        const u = (p = wi.value) == null ? void 0 : p.mode;
        return u === "sidebar-left" || u === "sidebar-right" ? { ...c, borderRadius: "0" } : c;
      }
      return Ut.value ? window.innerWidth <= 768 ? {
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
    }), pa = ue(() => Ut.value && l.value.length === 0), zu = ["form", "user_input", "rating", "product", "shopify_output"], qu = ue(
      () => l.value.some(
        (c) => zu.includes(c.message_type) || Array.isArray(c.attachments) && c.attachments.length > 0
      )
    ), Hu = ue(() => {
      var p, u;
      return Ut.value ? !0 : (((p = wi.value) == null ? void 0 : p.mode) === "ask-ai" || ((u = wi.value) == null ? void 0 : u.mode) === "search-bar") && !ve.value;
    }), Er = ue(
      () => Hu.value && qe.value && !Wn.value && !jn.value && !Kn.value && !Cs.value && !qu.value
    );
    Vt(Er, (c) => {
      window.parent.postMessage({ type: "WIDGET_SURFACE", palette: c }, "*");
    }, { immediate: !0 });
    const Wu = ue(
      () => s.value.welcome_subtitle || `Ask a question — ${i.value || "the assistant"} answers from what it knows.`
    ), ju = ue(() => {
      var c;
      return ((c = Ar.value) == null ? void 0 : c.hotkey) !== !1;
    });
    return (c, p) => P.value && se.value ? (k(), T("div", dm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: st
      }, "×"),
      p[20] || (p[20] = Dr('<div class="widget-unavailable-card" data-v-28490029><div class="widget-unavailable-icon-wrapper" data-v-28490029><svg class="widget-unavailable-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-28490029><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-28490029></path><path d="M9 12l2 2 4-4" data-v-28490029></path></svg></div><h2 class="widget-unavailable-title" data-v-28490029>Chat Unavailable</h2><p class="widget-unavailable-message" data-v-28490029> This chat widget is not currently configured. Please contact the website administrator to enable chat support. </p><div class="widget-unavailable-footer" data-v-28490029><a class="cm-powered-link" href="https://chat.growmiq.io/" target="_blank" rel="noopener" data-v-28490029><span class="cm-powered-prefix" data-v-28490029>Powered by </span><strong class="cm-brand" data-v-28490029>Growmiq mini</strong></a></div></div>', 1))
    ])) : P.value ? (k(), T("div", pm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: st
      }, "×"),
      y("div", gm, [
        p[21] || (p[21] = Dr('<div class="auth-error-header" data-v-28490029><svg class="auth-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-28490029><circle cx="12" cy="12" r="10" data-v-28490029></circle><line x1="12" y1="8" x2="12" y2="12" data-v-28490029></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-28490029></line></svg><h2 data-v-28490029>Authentication Error</h2></div>', 1)),
        y("p", mm, te(F.value), 1),
        y("button", {
          class: "auth-error-refresh-btn",
          onClick: p[0] || (p[0] = () => c.window.location.reload())
        }, " Refresh Page ")
      ])
    ])) : n.value && !P.value ? (k(), T("div", {
      key: 2,
      class: $e(["chat-container cm-surface", [{ collapsed: !qe.value, "ask-anything-style": Ut.value, aurora: ls.value }, Pu.value]]),
      style: we({ ...E(fi), ...Uu.value, ...Mu.value })
    }, [
      O.value ? (k(), T("div", _m, p[22] || (p[22] = [
        Dr('<div class="loading-spinner" data-v-28490029><div class="dot" data-v-28490029></div><div class="dot" data-v-28490029></div><div class="dot" data-v-28490029></div></div><div class="loading-text" data-v-28490029>Initializing chat...</div>', 2)
      ]))) : ne("", !0),
      !O.value && E(D) !== "connected" ? (k(), T("div", {
        key: 1,
        class: $e(["connection-status", E(D)])
      }, [
        E(D) === "connecting" ? (k(), T("div", ym, p[23] || (p[23] = [
          mn(" Connecting to chat service... ", -1),
          y("div", { class: "loading-dots" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : E(D) === "failed" ? (k(), T("div", vm, [
          p[24] || (p[24] = mn(" Connection failed. ", -1)),
          y("button", {
            onClick: gu,
            class: "reconnect-button"
          }, " Click here to reconnect ")
        ])) : ne("", !0)
      ], 2)) : ne("", !0),
      E(w) ? (k(), T("div", {
        key: 2,
        class: "error-alert",
        style: we(E(We))
      }, te(E(f)), 5)) : ne("", !0),
      Er.value ? (k(), Sc(qp, {
        key: 3,
        messages: E(l),
        draft: ye.value,
        "agent-name": E(i),
        suggestions: wr.value,
        "welcome-title": E(s).welcome_title,
        "welcome-subtitle": Wu.value,
        placeholder: ee.value,
        "input-enabled": B.value,
        loading: E(d),
        "show-citations": bi.value,
        disclaimer: ca.value ? E(ml) : "",
        active: da.value,
        hotkey: ju.value,
        "can-start-new-chat": ia.value,
        "starting-new-chat": as.value,
        "new-chat-armed": Rn.value,
        onNewChat: ra,
        onCancelNewChat: yi,
        "citation-label": xr,
        "citation-tooltip": ua,
        "display-text": E(nt),
        "is-streaming": E(xe),
        "onUpdate:draft": p[1] || (p[1] = (u) => ye.value = u),
        onSend: De,
        onAsk: mt,
        onClose: st
      }, null, 8, ["messages", "draft", "agent-name", "suggestions", "welcome-title", "welcome-subtitle", "placeholder", "input-enabled", "loading", "show-citations", "disclaimer", "active", "hotkey", "can-start-new-chat", "starting-new-chat", "new-chat-armed", "display-text", "is-streaming"])) : pa.value ? (k(), T("div", {
        key: 4,
        class: $e(["welcome-message-section", { aurora: ls.value }]),
        style: we(E(He))
      }, [
        y("div", bm, [
          y("div", wm, [
            vi.value ? (k(), T("div", {
              key: 0,
              class: "welcome-orb",
              style: we(Rs.value)
            }, null, 4)) : E($t) ? (k(), T("img", {
              key: 1,
              src: E($t),
              alt: E(i),
              class: "welcome-avatar"
            }, null, 8, km)) : ne("", !0),
            y("h1", xm, te(E(s).welcome_title || `Welcome to ${E(i)}`), 1),
            y("p", Tm, te(E(s).welcome_subtitle || "I'm here to help you with anything you need. What can I assist you with today?"), 1)
          ])
        ]),
        y("div", Am, [
          !E(M) && !Oe.value && Tr.value ? (k(), T("div", Sm, [
            Ln(y("input", {
              "onUpdate:modelValue": p[2] || (p[2] = (u) => it.value = u),
              type: "email",
              placeholder: "Enter your email address",
              disabled: E(d) || E(D) !== "connected",
              class: $e([{
                invalid: it.value.trim() && !E(Ps)(it.value.trim()),
                disabled: E(D) !== "connected"
              }, "welcome-email-input"])
            }, null, 10, Em), [
              [Zn, it.value]
            ])
          ])) : ne("", !0),
          y("div", Cm, [
            Ln(y("input", {
              "onUpdate:modelValue": p[3] || (p[3] = (u) => ye.value = u),
              type: "text",
              placeholder: ee.value,
              onKeypress: Jo,
              onInput: pt,
              onChange: pt,
              disabled: !B.value,
              class: $e([{ disabled: !B.value }, "welcome-message-field"])
            }, null, 42, Rm), [
              [Zn, ye.value]
            ]),
            y("button", {
              class: $e(["welcome-send-button", { "aurora-send": ls.value }]),
              style: we(E(ct)),
              onClick: De,
              disabled: !ye.value.trim() || !B.value
            }, [
              ls.value ? (k(), T("svg", Lm, p[25] || (p[25] = [
                y("path", {
                  d: "M12 19V5M12 5L5 12M12 5L19 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ]))) : (k(), T("svg", Om, p[26] || (p[26] = [
                y("path", {
                  d: "M5 12L3 21L21 12L3 3L5 12ZM5 12L13 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ])))
            ], 14, Im)
          ])
        ]),
        y("div", {
          class: "powered-by-welcome",
          style: we(E(Re))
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
      ], 6)) : ne("", !0),
      Wn.value && Es.value ? (k(), T("div", {
        key: 5,
        class: "landing-page-fullscreen",
        style: we(E(He))
      }, [
        y("div", Nm, [
          y("div", Pm, [
            y("h2", Mm, te(Es.value.heading), 1),
            y("div", Dm, te(Es.value.content), 1)
          ]),
          y("div", Fm, [
            y("button", {
              class: "landing-page-button",
              onClick: Cu
            }, te(ta.value), 1)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: we(E(Re))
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
      ], 4)) : jn.value && Et.value ? (k(), T("div", {
        key: 6,
        class: "form-fullscreen",
        style: we(E(He))
      }, [
        y("div", $m, [
          Et.value.title || Et.value.description ? (k(), T("div", Bm, [
            Et.value.title ? (k(), T("h2", Um, te(Et.value.title), 1)) : ne("", !0),
            Et.value.description ? (k(), T("p", zm, te(Et.value.description), 1)) : ne("", !0)
          ])) : ne("", !0),
          y("div", qm, [
            (k(!0), T(Be, null, wt(Et.value.fields, (u) => {
              var W, oe;
              return k(), T("div", {
                key: u.name,
                class: "form-field"
              }, [
                y("label", {
                  for: `fullscreen-form-${u.name}`,
                  class: "field-label"
                }, [
                  mn(te(u.label) + " ", 1),
                  u.required ? (k(), T("span", Wm, "*")) : ne("", !0)
                ], 8, Hm),
                u.type === "text" || u.type === "email" || u.type === "tel" ? (k(), T("input", {
                  key: 0,
                  id: `fullscreen-form-${u.name}`,
                  type: u.type,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: _t.value[u.name] || "",
                  onInput: (Z) => Dt(u.name, Z.target.value),
                  onBlur: (Z) => Dt(u.name, Z.target.value),
                  class: $e(["form-input", { error: yt.value[u.name] }]),
                  autocomplete: u.type === "email" ? "email" : u.type === "tel" ? "tel" : "off",
                  inputmode: u.type === "tel" ? "tel" : u.type === "email" ? "email" : "text"
                }, null, 42, jm)) : u.type === "number" ? (k(), T("input", {
                  key: 1,
                  id: `fullscreen-form-${u.name}`,
                  type: "number",
                  placeholder: u.placeholder || "",
                  required: u.required,
                  min: u.minLength,
                  max: u.maxLength,
                  value: _t.value[u.name] || "",
                  onInput: (Z) => Dt(u.name, Z.target.value),
                  class: $e(["form-input", { error: yt.value[u.name] }])
                }, null, 42, Vm)) : u.type === "textarea" ? (k(), T("textarea", {
                  key: 2,
                  id: `fullscreen-form-${u.name}`,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: _t.value[u.name] || "",
                  onInput: (Z) => Dt(u.name, Z.target.value),
                  class: $e(["form-textarea", { error: yt.value[u.name] }]),
                  rows: "4"
                }, null, 42, Km)) : u.type === "select" ? (k(), T("select", {
                  key: 3,
                  id: `fullscreen-form-${u.name}`,
                  required: u.required,
                  value: _t.value[u.name] || "",
                  onChange: (Z) => Dt(u.name, Z.target.value),
                  class: $e(["form-select", { error: yt.value[u.name] }])
                }, [
                  y("option", Ym, te(u.placeholder || "Please select..."), 1),
                  (k(!0), T(Be, null, wt((Array.isArray(u.options) ? u.options : ((W = u.options) == null ? void 0 : W.split(`
`)) || []).filter((Z) => Z.trim()), (Z) => (k(), T("option", {
                    key: Z,
                    value: Z.trim()
                  }, te(Z.trim()), 9, Xm))), 128))
                ], 42, Gm)) : u.type === "checkbox" ? (k(), T("label", Zm, [
                  y("input", {
                    id: `fullscreen-form-${u.name}`,
                    type: "checkbox",
                    required: u.required,
                    checked: _t.value[u.name] || !1,
                    onChange: (Z) => Dt(u.name, Z.target.checked),
                    class: "form-checkbox"
                  }, null, 40, Jm),
                  y("span", Qm, te(u.label), 1)
                ])) : u.type === "radio" ? (k(), T("div", e_, [
                  (k(!0), T(Be, null, wt((Array.isArray(u.options) ? u.options : ((oe = u.options) == null ? void 0 : oe.split(`
`)) || []).filter((Z) => Z.trim()), (Z) => (k(), T("label", {
                    key: Z,
                    class: "radio-field"
                  }, [
                    y("input", {
                      type: "radio",
                      name: `fullscreen-form-${u.name}`,
                      value: Z.trim(),
                      required: u.required,
                      checked: _t.value[u.name] === Z.trim(),
                      onChange: (be) => Dt(u.name, Z.trim()),
                      class: "form-radio"
                    }, null, 40, t_),
                    y("span", n_, te(Z.trim()), 1)
                  ]))), 128))
                ])) : ne("", !0),
                yt.value[u.name] ? (k(), T("div", s_, te(yt.value[u.name]), 1)) : ne("", !0)
              ]);
            }), 128))
          ]),
          y("div", i_, [
            y("button", {
              onClick: p[4] || (p[4] = () => {
                console.log("Submit button clicked!"), Tu();
              }),
              disabled: bt.value,
              class: "submit-form-button",
              style: we(E(ct))
            }, [
              bt.value ? (k(), T("span", o_, p[29] || (p[29] = [
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1)
              ]))) : (k(), T("span", a_, te(Et.value.submit_button_text || "Submit"), 1))
            ], 12, r_)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: we(E(Re))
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
      ], 4)) : !pa.value && qe.value && !Er.value ? (k(), T("div", {
        key: 7,
        class: $e(["chat-panel", { "ask-anything-chat": Ut.value }]),
        style: we(E(He))
      }, [
        Ut.value ? ne("", !0) : (k(), T("div", {
          key: 0,
          class: "chat-header",
          style: we(E(Xt))
        }, [
          y("div", {
            class: "cm-header-sheen",
            style: we({ background: "linear-gradient(90deg, transparent, " + (E(s).accent_color || "#C9F24E") + ", transparent)" })
          }, null, 4),
          y("div", l_, [
            !Vn.value && (vi.value || !E($t)) ? (k(), T("div", {
              key: 0,
              class: "header-orb",
              style: we(Rs.value)
            }, null, 4)) : Vn.value || E($t) ? (k(), T("img", {
              key: 1,
              src: Vn.value || E($t),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, c_)) : ne("", !0),
            y("div", u_, [
              y("h3", {
                style: we(E(Re))
              }, te(E(R).human_agent_name || E(i)), 5),
              p[31] || (p[31] = y("div", { class: "status" }, [
                y("span", { class: "status-indicator online" }),
                y("span", { class: "status-text cm-presence" }, "Online · replies instantly")
              ], -1))
            ])
          ]),
          y("div", f_, [
            H.value ? (k(), T("button", {
              key: 0,
              type: "button",
              class: $e(["header-call", { active: G.value }]),
              style: we(E(Re)),
              title: G.value ? "End voice call" : "Start voice call",
              "aria-label": G.value ? "End voice call" : "Start voice call",
              onClick: du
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
            ]), 14, h_)) : ne("", !0),
            ia.value ? (k(), T("button", {
              key: 1,
              type: "button",
              class: $e(["header-new-chat", { armed: Rn.value }]),
              style: we(E(Re)),
              disabled: as.value,
              title: Rn.value ? "This ends the current chat — click again to confirm" : "Start a new chat",
              "aria-label": Rn.value ? "Confirm starting a new chat" : "Start a new chat",
              onClick: ra,
              onBlur: yi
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
              Rn.value ? (k(), T("span", p_, "Click again to start a new chat")) : ne("", !0)
            ], 46, d_)) : ne("", !0),
            y("button", {
              type: "button",
              class: "header-minimize",
              style: we(E(Re)),
              title: "Minimize",
              "aria-label": "Minimize chat",
              onClick: st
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
        G.value ? (k(), T("div", {
          key: 1,
          class: "voice-call-strip",
          style: we(E(Re))
        }, [
          p[35] || (p[35] = y("span", { class: "voice-pulse" }, null, -1)),
          y("div", null, [
            y("strong", null, te(J.value), 1),
            ce.value ? (k(), T("small", g_, te(ce.value), 1)) : ne("", !0)
          ]),
          y("button", {
            type: "button",
            onClick: Cn,
            "aria-label": "End voice call"
          }, "End")
        ], 4)) : ne("", !0),
        Ut.value ? (k(), T("div", {
          key: 2,
          class: "ask-anything-top",
          style: we(E(Xt))
        }, [
          y("div", m_, [
            Vn.value || E($t) ? (k(), T("img", {
              key: 0,
              src: Vn.value || E($t),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, __)) : ne("", !0),
            y("div", y_, [
              y("h3", {
                style: we(E(Re))
              }, te(E(i)), 5),
              y("p", {
                class: "ask-anything-subtitle",
                style: we(E(Re))
              }, te(E(s).welcome_subtitle || "Ask me anything. I'm here to help."), 5)
            ])
          ])
        ], 4)) : ne("", !0),
        E(_) ? (k(), T("div", v_, p[36] || (p[36] = [
          y("div", { class: "loading-spinner" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : ne("", !0),
        Kn.value ? (k(), T("div", {
          key: 4,
          class: "cm-email-gate",
          style: we(E(He))
        }, [
          y("div", {
            class: "cm-email-gate-orb",
            style: we(Rs.value)
          }, null, 4),
          y("h3", b_, te(E(s).welcome_title || "Before we start"), 1),
          p[37] || (p[37] = y("p", { class: "cm-email-gate-text" }, "Enter your email and we'll continue the chat.", -1)),
          Ln(y("input", {
            "onUpdate:modelValue": p[5] || (p[5] = (u) => it.value = u),
            type: "email",
            inputmode: "email",
            autocomplete: "email",
            placeholder: "you@example.com",
            class: $e(["cm-email-gate-input", { invalid: !!In.value }]),
            disabled: Is.value,
            onKeyup: Mi(ha, ["enter"]),
            onInput: p[6] || (p[6] = (u) => In.value = "")
          }, null, 42, w_), [
            [Zn, it.value]
          ]),
          In.value ? (k(), T("p", k_, te(In.value), 1)) : ne("", !0),
          y("button", {
            type: "button",
            class: "cm-email-gate-btn",
            style: we(E(ct)),
            disabled: Is.value,
            onClick: ha
          }, te(Is.value ? "Please wait…" : "Continue to chat"), 13, x_)
        ], 4)) : ne("", !0),
        Ln(y("div", {
          class: "chat-messages",
          ref_key: "messagesContainer",
          ref: Ae
        }, [
          Du.value ? (k(), T("div", T_, [
            y("div", A_, [
              vi.value || !E($t) ? (k(), T("div", {
                key: 0,
                class: "cm-welcome-orb",
                style: we(Rs.value)
              }, null, 4)) : (k(), T("img", {
                key: 1,
                src: E($t),
                alt: E(i),
                class: "cm-welcome-avatar"
              }, null, 8, S_)),
              y("div", {
                class: "message-bubble cm-welcome-bubble",
                style: we(E(ft))
              }, te(aa.value), 5)
            ])
          ])) : ne("", !0),
          (k(!0), T(Be, null, wt(E(l), (u, W) => {
            var oe, Z, be, Fe, Ne, Gn, pn, cs, ma, _a, ya, va, ba, wa, ka, xa, Ta, Aa, Sa;
            return k(), T("div", {
              key: W,
              class: $e([
                "message",
                u.message_type === "bot" || u.message_type === "agent" ? "agent-message" : u.message_type === "system" ? "system-message" : u.message_type === "rating" ? "rating-message" : u.message_type === "form" ? "form-message" : u.message_type === "product" || u.shopify_output ? "product-message" : "user-message"
              ])
            }, [
              u.message_type === "bot" || u.message_type === "agent" ? (k(), T("div", E_, [
                Vn.value ? (k(), T("img", {
                  key: 0,
                  src: Vn.value,
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, C_)) : !vi.value && E($t) ? (k(), T("img", {
                  key: 1,
                  src: E($t),
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, R_)) : (k(), T("div", {
                  key: 2,
                  class: "cm-msg-avatar-orb",
                  style: we(Rs.value)
                }, null, 4))
              ])) : ne("", !0),
              y("div", I_, [
                y("div", {
                  class: "message-bubble",
                  style: we(u.message_type === "system" || u.message_type === "rating" || u.message_type === "form" || u.message_type === "product" || u.shopify_output ? {} : u.message_type === "user" ? E(ct) : E(ft))
                }, [
                  u.message_type === "rating" ? (k(), T("div", L_, [
                    y("p", O_, "Rate the chat session that you had with " + te(u.agent_name || E(R).human_agent_name || E(i) || "our agent"), 1),
                    y("div", {
                      class: $e(["star-rating", { submitted: sn.value || u.isSubmitted }])
                    }, [
                      (k(), T(Be, null, wt(5, (I) => y("button", {
                        key: I,
                        class: $e(["star-button", {
                          warning: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) <= 3,
                          success: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) > 3,
                          selected: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating)
                        }]),
                        onMouseover: (Jt) => !u.isSubmitted && _u(I),
                        onMouseleave: (Jt) => !u.isSubmitted && yu,
                        onClick: (Jt) => !u.isSubmitted && vu(I),
                        disabled: sn.value || u.isSubmitted
                      }, " ★ ", 42, N_)), 64))
                    ], 2),
                    u.showFeedback && !u.isSubmitted ? (k(), T("div", P_, [
                      y("div", M_, [
                        Ln(y("input", {
                          "onUpdate:modelValue": (I) => u.feedback = I,
                          placeholder: "Please share your feedback (optional)",
                          disabled: sn.value,
                          maxlength: "500",
                          class: "feedback-input"
                        }, null, 8, D_), [
                          [Zn, u.feedback]
                        ]),
                        y("div", F_, te(((oe = u.feedback) == null ? void 0 : oe.length) || 0) + "/500", 1)
                      ]),
                      y("button", {
                        onClick: (I) => bu(u.session_id, nn.value, u.feedback),
                        disabled: sn.value || !nn.value,
                        class: "submit-rating-button",
                        style: we({ backgroundColor: E(s).accent_color || "var(--accent-solid)" })
                      }, te(sn.value ? "Submitting..." : "Submit Rating"), 13, $_)
                    ])) : ne("", !0),
                    u.isSubmitted && u.finalFeedback ? (k(), T("div", B_, [
                      y("div", U_, [
                        y("p", z_, te(u.finalFeedback), 1)
                      ])
                    ])) : u.isSubmitted ? (k(), T("div", q_, " Thank you for your rating! ")) : ne("", !0)
                  ])) : u.message_type === "form" ? (k(), T("div", H_, [
                    (be = (Z = u.attributes) == null ? void 0 : Z.form_data) != null && be.title || (Ne = (Fe = u.attributes) == null ? void 0 : Fe.form_data) != null && Ne.description ? (k(), T("div", W_, [
                      (pn = (Gn = u.attributes) == null ? void 0 : Gn.form_data) != null && pn.title ? (k(), T("h3", j_, te(u.attributes.form_data.title), 1)) : ne("", !0),
                      (ma = (cs = u.attributes) == null ? void 0 : cs.form_data) != null && ma.description ? (k(), T("p", V_, te(u.attributes.form_data.description), 1)) : ne("", !0)
                    ])) : ne("", !0),
                    y("div", K_, [
                      (k(!0), T(Be, null, wt((ya = (_a = u.attributes) == null ? void 0 : _a.form_data) == null ? void 0 : ya.fields, (I) => {
                        var Jt, Cr;
                        return k(), T("div", {
                          key: I.name,
                          class: "form-field"
                        }, [
                          y("label", {
                            for: `form-${I.name}`,
                            class: "field-label"
                          }, [
                            mn(te(I.label) + " ", 1),
                            I.required ? (k(), T("span", Y_, "*")) : ne("", !0)
                          ], 8, G_),
                          I.type === "text" || I.type === "email" || I.type === "tel" ? (k(), T("input", {
                            key: 0,
                            id: `form-${I.name}`,
                            type: I.type,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: _t.value[I.name] || "",
                            onInput: (je) => Dt(I.name, je.target.value),
                            onBlur: (je) => Dt(I.name, je.target.value),
                            class: $e(["form-input", { error: yt.value[I.name] }]),
                            disabled: bt.value,
                            autocomplete: I.type === "email" ? "email" : I.type === "tel" ? "tel" : "off",
                            inputmode: I.type === "tel" ? "tel" : I.type === "email" ? "email" : "text"
                          }, null, 42, X_)) : I.type === "number" ? (k(), T("input", {
                            key: 1,
                            id: `form-${I.name}`,
                            type: "number",
                            placeholder: I.placeholder || "",
                            required: I.required,
                            min: I.min,
                            max: I.max,
                            value: _t.value[I.name] || "",
                            onInput: (je) => Dt(I.name, je.target.value),
                            class: $e(["form-input", { error: yt.value[I.name] }]),
                            disabled: bt.value
                          }, null, 42, Z_)) : I.type === "textarea" ? (k(), T("textarea", {
                            key: 2,
                            id: `form-${I.name}`,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: _t.value[I.name] || "",
                            onInput: (je) => Dt(I.name, je.target.value),
                            class: $e(["form-textarea", { error: yt.value[I.name] }]),
                            disabled: bt.value,
                            rows: "3"
                          }, null, 42, J_)) : I.type === "select" ? (k(), T("select", {
                            key: 3,
                            id: `form-${I.name}`,
                            required: I.required,
                            value: _t.value[I.name] || "",
                            onChange: (je) => Dt(I.name, je.target.value),
                            class: $e(["form-select", { error: yt.value[I.name] }]),
                            disabled: bt.value
                          }, [
                            y("option", ey, te(I.placeholder || "Select an option"), 1),
                            (k(!0), T(Be, null, wt((Array.isArray(I.options) ? I.options : ((Jt = I.options) == null ? void 0 : Jt.split(`
`)) || []).filter((je) => je.trim()), (je) => (k(), T("option", {
                              key: je.trim(),
                              value: je.trim()
                            }, te(je.trim()), 9, ty))), 128))
                          ], 42, Q_)) : I.type === "checkbox" ? (k(), T("div", ny, [
                            y("input", {
                              id: `form-${I.name}`,
                              type: "checkbox",
                              checked: _t.value[I.name] || !1,
                              onChange: (je) => Dt(I.name, je.target.checked),
                              class: "form-checkbox",
                              disabled: bt.value
                            }, null, 40, sy),
                            y("label", {
                              for: `form-${I.name}`,
                              class: "checkbox-label"
                            }, te(I.placeholder || I.label), 9, iy)
                          ])) : I.type === "radio" ? (k(), T("div", ry, [
                            (k(!0), T(Be, null, wt((Array.isArray(I.options) ? I.options : ((Cr = I.options) == null ? void 0 : Cr.split(`
`)) || []).filter((je) => je.trim()), (je) => (k(), T("div", {
                              key: je.trim(),
                              class: "radio-option"
                            }, [
                              y("input", {
                                id: `form-${I.name}-${je.trim()}`,
                                name: `form-${I.name}`,
                                type: "radio",
                                value: je.trim(),
                                checked: _t.value[I.name] === je.trim(),
                                onChange: (Sv) => Dt(I.name, je.trim()),
                                class: "form-radio",
                                disabled: bt.value
                              }, null, 40, oy),
                              y("label", {
                                for: `form-${I.name}-${je.trim()}`,
                                class: "radio-label"
                              }, te(je.trim()), 9, ay)
                            ]))), 128))
                          ])) : ne("", !0),
                          yt.value[I.name] ? (k(), T("div", ly, te(yt.value[I.name]), 1)) : ne("", !0)
                        ]);
                      }), 128))
                    ]),
                    y("div", cy, [
                      y("button", {
                        onClick: () => {
                          var I;
                          console.log("Regular form submit button clicked!"), ku((I = u.attributes) == null ? void 0 : I.form_data);
                        },
                        disabled: bt.value,
                        class: "form-submit-button",
                        style: we(E(ct))
                      }, te(bt.value ? "Submitting..." : ((ba = (va = u.attributes) == null ? void 0 : va.form_data) == null ? void 0 : ba.submit_button_text) || "Submit"), 13, uy)
                    ])
                  ])) : u.message_type === "user_input" ? (k(), T("div", fy, [
                    (wa = u.attributes) != null && wa.prompt_message && u.attributes.prompt_message.trim() ? (k(), T("div", hy, te(u.attributes.prompt_message), 1)) : ne("", !0),
                    u.isSubmitted ? (k(), T("div", my, [
                      p[38] || (p[38] = y("strong", null, "Your input:", -1)),
                      mn(" " + te(u.submittedValue) + " ", 1),
                      (ka = u.attributes) != null && ka.confirmation_message && u.attributes.confirmation_message.trim() ? (k(), T("div", _y, te(u.attributes.confirmation_message), 1)) : ne("", !0)
                    ])) : (k(), T("div", dy, [
                      Ln(y("textarea", {
                        "onUpdate:modelValue": (I) => u.userInputValue = I,
                        class: "user-input-textarea",
                        placeholder: "Type your message here...",
                        rows: "3",
                        onKeydown: [
                          Mi(Qn((I) => vr(u), ["ctrl"]), ["enter"]),
                          Mi(Qn((I) => vr(u), ["meta"]), ["enter"])
                        ]
                      }, null, 40, py), [
                        [Zn, u.userInputValue]
                      ]),
                      y("button", {
                        class: "user-input-submit-button",
                        onClick: (I) => vr(u),
                        disabled: !u.userInputValue || !u.userInputValue.trim()
                      }, " Submit ", 8, gy)
                    ]))
                  ])) : u.shopify_output || u.message_type === "product" ? (k(), T("div", yy, [
                    u.message ? (k(), T("div", {
                      key: 0,
                      innerHTML: E($i)(((Ta = (xa = u.shopify_output) == null ? void 0 : xa.products) == null ? void 0 : Ta.length) > 0 ? Su(u.message) : u.message),
                      class: "product-message-text"
                    }, null, 8, vy)) : ne("", !0),
                    (Aa = u.shopify_output) != null && Aa.products && u.shopify_output.products.length > 0 ? (k(), T("div", by, [
                      p[40] || (p[40] = y("h3", { class: "carousel-title" }, "Products", -1)),
                      y("div", wy, [
                        (k(!0), T(Be, null, wt(u.shopify_output.products, (I) => {
                          var Jt;
                          return k(), T("div", {
                            key: I.id,
                            class: "product-card-compact carousel-item"
                          }, [
                            (Jt = I.image) != null && Jt.src ? (k(), T("div", ky, [
                              y("img", {
                                src: I.image.src,
                                alt: I.title,
                                class: "product-thumbnail"
                              }, null, 8, xy)
                            ])) : ne("", !0),
                            y("div", Ty, [
                              y("div", Ay, [
                                y("div", Sy, te(I.title), 1),
                                I.variant_title && I.variant_title !== "Default Title" ? (k(), T("div", Ey, te(I.variant_title), 1)) : ne("", !0),
                                y("div", Cy, te(I.price_formatted || E(a)(I.price, I.currency)), 1)
                              ]),
                              y("div", Ry, [
                                y("button", {
                                  class: "view-details-button-compact",
                                  onClick: (Cr) => {
                                    var je;
                                    return Au(I, (je = u.shopify_output) == null ? void 0 : je.shop_domain);
                                  }
                                }, p[39] || (p[39] = [
                                  mn(" View product ", -1),
                                  y("span", { class: "external-link-icon" }, "↗", -1)
                                ]), 8, Iy)
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])) : !u.message && ((Sa = u.shopify_output) != null && Sa.products) && u.shopify_output.products.length === 0 ? (k(), T("div", Ly, p[41] || (p[41] = [
                      y("p", null, "No products found.", -1)
                    ]))) : !u.message && u.shopify_output && !u.shopify_output.products ? (k(), T("div", Oy, p[42] || (p[42] = [
                      y("p", null, "No products to display.", -1)
                    ]))) : ne("", !0)
                  ])) : (k(), T(Be, { key: 4 }, [
                    E(xe)(W) ? (k(), T("div", {
                      key: 0,
                      class: "message-streaming",
                      innerHTML: E($i)(E(nt)(W, u.message))
                    }, null, 8, Ny)) : (k(), T("div", {
                      key: 1,
                      innerHTML: E($i)(u.message)
                    }, null, 8, Py)),
                    u.attachments && u.attachments.length > 0 ? (k(), T("div", My, [
                      (k(!0), T(Be, null, wt(u.attachments, (I) => (k(), T("div", {
                        key: I.id,
                        class: "attachment-item"
                      }, [
                        E(Sn)(I.content_type) ? (k(), T("div", Dy, [
                          y("img", {
                            src: E(qn)(I.file_url),
                            alt: I.filename,
                            class: "attachment-image",
                            onClick: Qn((Jt) => E(rs)({ url: I.file_url, filename: I.filename, type: I.content_type, file_url: E(qn)(I.file_url), size: void 0 }), ["stop"]),
                            style: { cursor: "pointer" }
                          }, null, 8, Fy),
                          y("div", $y, [
                            y("a", {
                              href: E(qn)(I.file_url),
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
                              mn(" " + te(I.filename) + " ", 1),
                              y("span", Uy, "(" + te(E(Mt)(I.file_size)) + ")", 1)
                            ], 8, By)
                          ])
                        ])) : (k(), T("a", {
                          key: 1,
                          href: E(qn)(I.file_url),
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
                          mn(" " + te(I.filename) + " ", 1),
                          y("span", qy, "(" + te(E(Mt)(I.file_size)) + ")", 1)
                        ], 8, zy))
                      ]))), 128))
                    ])) : ne("", !0)
                  ], 64))
                ], 4),
                bi.value && (u.message_type === "bot" || u.message_type === "agent") && u.sources && u.sources.length ? (k(), T("div", Hy, [
                  p[45] || (p[45] = y("span", { class: "citation-label" }, "Sources", -1)),
                  (k(!0), T(Be, null, wt(u.sources, (I, Jt) => (k(), T("span", {
                    key: Jt,
                    class: "citation-chip",
                    title: ua(I)
                  }, te(xr(I)), 9, Wy))), 128))
                ])) : ne("", !0),
                y("div", jy, [
                  u.message_type === "user" ? (k(), T("span", Vy, " You ")) : ne("", !0)
                ])
              ])
            ], 2);
          }), 128)),
          E(d) ? (k(), T("div", {
            key: 1,
            class: $e(["typing-indicator", { "reading-indicator": bi.value }])
          }, [
            bi.value ? (k(), T(Be, { key: 0 }, [
              p[46] || (p[46] = y("div", {
                class: "reading-bars",
                "aria-hidden": "true"
              }, [
                y("span"),
                y("span"),
                y("span")
              ], -1)),
              p[47] || (p[47] = y("span", { class: "reading-label" }, "reading knowledge base", -1))
            ], 64)) : (k(), T("div", {
              key: 1,
              class: "cm-typing-bubble",
              style: we(E(ft))
            }, p[48] || (p[48] = [
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1)
            ]), 4))
          ], 2)) : ne("", !0)
        ], 512), [
          [Vh, !Kn.value]
        ]),
        Fu.value ? (k(), T("div", Ky, [
          (k(!0), T(Be, null, wt(wr.value, (u) => (k(), T("button", {
            key: u,
            type: "button",
            class: "cm-quick-action",
            disabled: !B.value,
            onClick: (W) => mt(u)
          }, te(u), 9, Gy))), 128))
        ])) : ne("", !0),
        !Cs.value && !Kn.value ? (k(), T("div", {
          key: 6,
          class: $e(["chat-input", { "ask-anything-input": Ut.value }])
        }, [
          y("input", {
            ref_key: "fileInputRef",
            ref: ss,
            type: "file",
            accept: bv,
            multiple: "",
            style: { display: "none" },
            onChange: p[7] || (p[7] = //@ts-ignore
            (...u) => E(is) && E(is)(...u))
          }, null, 544),
          E(Bt).length > 0 ? (k(), T("div", Yy, [
            (k(!0), T(Be, null, wt(E(Bt), (u, W) => (k(), T("div", {
              key: W,
              class: "file-preview-widget"
            }, [
              y("div", Xy, [
                E(b)(u.type) ? (k(), T("img", {
                  key: 0,
                  src: E(ks)(u),
                  alt: u.filename,
                  class: "file-preview-image-widget",
                  onClick: Qn((oe) => E(rs)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, null, 8, Zy)) : (k(), T("div", {
                  key: 1,
                  class: "file-preview-icon-widget",
                  onClick: Qn((oe) => E(rs)(u), ["stop"]),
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
                ]), 8, Jy))
              ]),
              y("div", Qy, [
                y("div", ev, te(u.filename), 1),
                y("div", tv, te(E(Mt)(u.size)), 1)
              ]),
              y("button", {
                type: "button",
                class: "file-preview-remove-widget",
                onClick: (oe) => E(di)(W),
                title: "Remove file"
              }, " × ", 8, nv)
            ]))), 128))
          ])) : ne("", !0),
          na.value ? (k(), T("div", sv, p[50] || (p[50] = [
            y("div", { class: "upload-spinner-widget" }, null, -1),
            y("span", { class: "upload-text-widget" }, "Uploading files...", -1)
          ]))) : ne("", !0),
          y("div", iv, [
            Ln(y("input", {
              "onUpdate:modelValue": p[8] || (p[8] = (u) => ye.value = u),
              type: "text",
              placeholder: ee.value,
              onKeypress: Jo,
              onInput: pt,
              onChange: pt,
              onPaste: p[9] || (p[9] = //@ts-ignore
              (...u) => E(As) && E(As)(...u)),
              onDrop: p[10] || (p[10] = //@ts-ignore
              (...u) => E(xs) && E(xs)(...u)),
              onDragover: p[11] || (p[11] = //@ts-ignore
              (...u) => E(Ht) && E(Ht)(...u)),
              onDragleave: p[12] || (p[12] = //@ts-ignore
              (...u) => E(Ts) && E(Ts)(...u)),
              disabled: !B.value,
              class: $e({ disabled: !B.value, "ask-anything-field": Ut.value })
            }, null, 42, rv), [
              [Zn, ye.value]
            ]),
            Eu.value ? (k(), T("button", {
              key: 0,
              type: "button",
              class: "attach-button",
              disabled: na.value,
              onClick: p[13] || (p[13] = //@ts-ignore
              (...u) => E(ie) && E(ie)(...u)),
              title: `Attach files (${E(Bt).length}/${El} used) or paste screenshots`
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
            ]), 8, ov)) : ne("", !0),
            y("button", {
              class: $e(["send-button", { "ask-anything-send": Ut.value }]),
              style: we(E(ct)),
              onClick: De,
              disabled: !ye.value.trim() && E(Bt).length === 0 || !B.value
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
            ]), 14, av)
          ])
        ], 2)) : Cs.value && !Kn.value ? (k(), T("div", lv, [
          y("div", cv, [
            p[53] || (p[53] = y("p", { class: "ended-text" }, "This chat has ended.", -1)),
            y("button", {
              class: "start-new-conversation-button",
              style: we(E(ct)),
              onClick: Ou
            }, " Click here to start a new conversation ", 4)
          ])
        ])) : ne("", !0),
        ca.value ? (k(), T("div", {
          key: 8,
          class: "ai-disclaimer",
          style: we(E(Re))
        }, te(E(ml)), 5)) : ne("", !0),
        y("div", {
          class: "powered-by",
          style: we(E(Re))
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
      ], 6)) : ne("", !0),
      ea.value ? (k(), T("div", uv, [
        y("div", fv, [
          p[55] || (p[55] = y("h3", null, "Rate your conversation", -1)),
          y("div", hv, [
            (k(), T(Be, null, wt(5, (u) => y("button", {
              key: u,
              onClick: (W) => mi.value = u,
              class: $e([{ active: u <= mi.value }, "star-button"])
            }, " ★ ", 10, dv)), 64))
          ]),
          Ln(y("textarea", {
            "onUpdate:modelValue": p[14] || (p[14] = (u) => _r.value = u),
            placeholder: "Additional feedback (optional)",
            class: "rating-feedback"
          }, null, 512), [
            [Zn, _r.value]
          ]),
          y("div", pv, [
            y("button", {
              onClick: p[15] || (p[15] = (u) => c.submitRating(mi.value, _r.value)),
              disabled: !mi.value,
              class: "submit-button",
              style: we(E(ct))
            }, " Submit ", 12, gv),
            y("button", {
              onClick: p[16] || (p[16] = (u) => ea.value = !1),
              class: "skip-rating"
            }, " Skip ")
          ])
        ])
      ])) : ne("", !0),
      E(hi) ? (k(), T("div", {
        key: 9,
        class: "preview-modal-overlay",
        onClick: p[19] || (p[19] = //@ts-ignore
        (...u) => E(os) && E(os)(...u))
      }, [
        y("div", {
          class: "preview-modal-content",
          onClick: p[18] || (p[18] = Qn(() => {
          }, ["stop"]))
        }, [
          y("button", {
            class: "preview-modal-close",
            onClick: p[17] || (p[17] = //@ts-ignore
            (...u) => E(os) && E(os)(...u))
          }, "×"),
          E(zn) && E(b)(E(zn).type) ? (k(), T("div", mv, [
            y("img", {
              src: E(ks)(E(zn)),
              alt: E(zn).filename,
              class: "preview-modal-image"
            }, null, 8, _v),
            y("div", yv, te(E(zn).filename), 1)
          ])) : ne("", !0)
        ])
      ])) : ne("", !0)
    ], 6)) : (k(), T("div", vv));
  }
}), kv = /* @__PURE__ */ Yc(wv, [["__scopeId", "data-v-28490029"]]);
window.process || (window.process = { env: { NODE_ENV: "production" } });
const jt = window.__INITIAL_DATA__, uu = new URL(window.location.href), fu = uu.searchParams.get("preview") === "true", hu = (e) => {
  const t = uu.searchParams.get(e);
  if (!(!t || t === "undefined" || t.trim() === ""))
    return t;
}, xv = fu ? hu("widget_id") || (jt == null ? void 0 : jt.widgetId) || void 0 : (jt == null ? void 0 : jt.widgetId) || void 0, Tv = fu ? (jt == null ? void 0 : jt.initialToken) || hu("token") || void 0 : (jt == null ? void 0 : jt.initialToken) || void 0, Av = hd(kv, {
  widgetId: xv,
  token: Tv || void 0,
  initialAuthError: null
  // Let backend determine if auth is required
});
Av.mount("#app");
