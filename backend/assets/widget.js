var zu = Object.defineProperty;
var qu = (t, e, s) => e in t ? zu(t, e, { enumerable: !0, configurable: !0, writable: !0, value: s }) : t[e] = s;
var Ye = (t, e, s) => qu(t, typeof e != "symbol" ? e + "" : e, s);
/**
* @vue/shared v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function uo(t) {
  const e = /* @__PURE__ */ Object.create(null);
  for (const s of t.split(",")) e[s] = 1;
  return (s) => s in e;
}
const Xe = {}, Yn = [], Xt = () => {
}, Hu = () => !1, ji = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // uppercase letter
(t.charCodeAt(2) > 122 || t.charCodeAt(2) < 97), fo = (t) => t.startsWith("onUpdate:"), bt = Object.assign, ho = (t, e) => {
  const s = t.indexOf(e);
  s > -1 && t.splice(s, 1);
}, Wu = Object.prototype.hasOwnProperty, je = (t, e) => Wu.call(t, e), _e = Array.isArray, Xn = (t) => Vi(t) === "[object Map]", dl = (t) => Vi(t) === "[object Set]", ve = (t) => typeof t == "function", ct = (t) => typeof t == "string", An = (t) => typeof t == "symbol", rt = (t) => t !== null && typeof t == "object", pl = (t) => (rt(t) || ve(t)) && ve(t.then) && ve(t.catch), gl = Object.prototype.toString, Vi = (t) => gl.call(t), ju = (t) => Vi(t).slice(8, -1), ml = (t) => Vi(t) === "[object Object]", po = (t) => ct(t) && t !== "NaN" && t[0] !== "-" && "" + parseInt(t, 10) === t, xs = /* @__PURE__ */ uo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ki = (t) => {
  const e = /* @__PURE__ */ Object.create(null);
  return (s) => e[s] || (e[s] = t(s));
}, Vu = /-(\w)/g, wn = Ki(
  (t) => t.replace(Vu, (e, s) => s ? s.toUpperCase() : "")
), Ku = /\B([A-Z])/g, xn = Ki(
  (t) => t.replace(Ku, "-$1").toLowerCase()
), _l = Ki((t) => t.charAt(0).toUpperCase() + t.slice(1)), vr = Ki(
  (t) => t ? `on${_l(t)}` : ""
), bn = (t, e) => !Object.is(t, e), vi = (t, ...e) => {
  for (let s = 0; s < t.length; s++)
    t[s](...e);
}, qr = (t, e, s, n = !1) => {
  Object.defineProperty(t, e, {
    configurable: !0,
    enumerable: !1,
    writable: n,
    value: s
  });
}, Hr = (t) => {
  const e = parseFloat(t);
  return isNaN(e) ? t : e;
};
let da;
const Gi = () => da || (da = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ke(t) {
  if (_e(t)) {
    const e = {};
    for (let s = 0; s < t.length; s++) {
      const n = t[s], i = ct(n) ? Zu(n) : ke(n);
      if (i)
        for (const o in i)
          e[o] = i[o];
    }
    return e;
  } else if (ct(t) || rt(t))
    return t;
}
const Gu = /;(?![^(]*\))/g, Yu = /:([^]+)/, Xu = /\/\*[^]*?\*\//g;
function Zu(t) {
  const e = {};
  return t.replace(Xu, "").split(Gu).forEach((s) => {
    if (s) {
      const n = s.split(Yu);
      n.length > 1 && (e[n[0].trim()] = n[1].trim());
    }
  }), e;
}
function Be(t) {
  let e = "";
  if (ct(t))
    e = t;
  else if (_e(t))
    for (let s = 0; s < t.length; s++) {
      const n = Be(t[s]);
      n && (e += n + " ");
    }
  else if (rt(t))
    for (const s in t)
      t[s] && (e += s + " ");
  return e.trim();
}
const Qu = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", Ju = /* @__PURE__ */ uo(Qu);
function yl(t) {
  return !!t || t === "";
}
const bl = (t) => !!(t && t.__v_isRef === !0), Z = (t) => ct(t) ? t : t == null ? "" : _e(t) || rt(t) && (t.toString === gl || !ve(t.toString)) ? bl(t) ? Z(t.value) : JSON.stringify(t, vl, 2) : String(t), vl = (t, e) => bl(e) ? vl(t, e.value) : Xn(e) ? {
  [`Map(${e.size})`]: [...e.entries()].reduce(
    (s, [n, i], o) => (s[wr(n, o) + " =>"] = i, s),
    {}
  )
} : dl(e) ? {
  [`Set(${e.size})`]: [...e.values()].map((s) => wr(s))
} : An(e) ? wr(e) : rt(e) && !_e(e) && !ml(e) ? String(e) : e, wr = (t, e = "") => {
  var s;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    An(t) ? `Symbol(${(s = t.description) != null ? s : e})` : t
  );
};
/**
* @vue/reactivity v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Ct;
class $u {
  constructor(e = !1) {
    this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Ct, !e && Ct && (this.index = (Ct.scopes || (Ct.scopes = [])).push(
      this
    ) - 1);
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let e, s;
      if (this.scopes)
        for (e = 0, s = this.scopes.length; e < s; e++)
          this.scopes[e].pause();
      for (e = 0, s = this.effects.length; e < s; e++)
        this.effects[e].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let e, s;
      if (this.scopes)
        for (e = 0, s = this.scopes.length; e < s; e++)
          this.scopes[e].resume();
      for (e = 0, s = this.effects.length; e < s; e++)
        this.effects[e].resume();
    }
  }
  run(e) {
    if (this._active) {
      const s = Ct;
      try {
        return Ct = this, e();
      } finally {
        Ct = s;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Ct, Ct = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Ct = this.prevScope, this.prevScope = void 0);
  }
  stop(e) {
    if (this._active) {
      this._active = !1;
      let s, n;
      for (s = 0, n = this.effects.length; s < n; s++)
        this.effects[s].stop();
      for (this.effects.length = 0, s = 0, n = this.cleanups.length; s < n; s++)
        this.cleanups[s]();
      if (this.cleanups.length = 0, this.scopes) {
        for (s = 0, n = this.scopes.length; s < n; s++)
          this.scopes[s].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !e) {
        const i = this.parent.scopes.pop();
        i && i !== this && (this.parent.scopes[this.index] = i, i.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function ef() {
  return Ct;
}
let $e;
const kr = /* @__PURE__ */ new WeakSet();
class wl {
  constructor(e) {
    this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Ct && Ct.active && Ct.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, kr.has(this) && (kr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Sl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, pa(this), Al(this);
    const e = $e, s = Wt;
    $e = this, Wt = !0;
    try {
      return this.fn();
    } finally {
      xl(this), $e = e, Wt = s, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let e = this.deps; e; e = e.nextDep)
        _o(e);
      this.deps = this.depsTail = void 0, pa(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? kr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Wr(this) && this.run();
  }
  get dirty() {
    return Wr(this);
  }
}
let kl = 0, Ts, Es;
function Sl(t, e = !1) {
  if (t.flags |= 8, e) {
    t.next = Es, Es = t;
    return;
  }
  t.next = Ts, Ts = t;
}
function go() {
  kl++;
}
function mo() {
  if (--kl > 0)
    return;
  if (Es) {
    let e = Es;
    for (Es = void 0; e; ) {
      const s = e.next;
      e.next = void 0, e.flags &= -9, e = s;
    }
  }
  let t;
  for (; Ts; ) {
    let e = Ts;
    for (Ts = void 0; e; ) {
      const s = e.next;
      if (e.next = void 0, e.flags &= -9, e.flags & 1)
        try {
          e.trigger();
        } catch (n) {
          t || (t = n);
        }
      e = s;
    }
  }
  if (t) throw t;
}
function Al(t) {
  for (let e = t.deps; e; e = e.nextDep)
    e.version = -1, e.prevActiveLink = e.dep.activeLink, e.dep.activeLink = e;
}
function xl(t) {
  let e, s = t.depsTail, n = s;
  for (; n; ) {
    const i = n.prevDep;
    n.version === -1 ? (n === s && (s = i), _o(n), tf(n)) : e = n, n.dep.activeLink = n.prevActiveLink, n.prevActiveLink = void 0, n = i;
  }
  t.deps = e, t.depsTail = s;
}
function Wr(t) {
  for (let e = t.deps; e; e = e.nextDep)
    if (e.dep.version !== e.version || e.dep.computed && (Tl(e.dep.computed) || e.dep.version !== e.version))
      return !0;
  return !!t._dirty;
}
function Tl(t) {
  if (t.flags & 4 && !(t.flags & 16) || (t.flags &= -17, t.globalVersion === Fs) || (t.globalVersion = Fs, !t.isSSR && t.flags & 128 && (!t.deps && !t._dirty || !Wr(t))))
    return;
  t.flags |= 2;
  const e = t.dep, s = $e, n = Wt;
  $e = t, Wt = !0;
  try {
    Al(t);
    const i = t.fn(t._value);
    (e.version === 0 || bn(i, t._value)) && (t.flags |= 128, t._value = i, e.version++);
  } catch (i) {
    throw e.version++, i;
  } finally {
    $e = s, Wt = n, xl(t), t.flags &= -3;
  }
}
function _o(t, e = !1) {
  const { dep: s, prevSub: n, nextSub: i } = t;
  if (n && (n.nextSub = i, t.prevSub = void 0), i && (i.prevSub = n, t.nextSub = void 0), s.subs === t && (s.subs = n, !n && s.computed)) {
    s.computed.flags &= -5;
    for (let o = s.computed.deps; o; o = o.nextDep)
      _o(o, !0);
  }
  !e && !--s.sc && s.map && s.map.delete(s.key);
}
function tf(t) {
  const { prevDep: e, nextDep: s } = t;
  e && (e.nextDep = s, t.prevDep = void 0), s && (s.prevDep = e, t.nextDep = void 0);
}
let Wt = !0;
const El = [];
function un() {
  El.push(Wt), Wt = !1;
}
function fn() {
  const t = El.pop();
  Wt = t === void 0 ? !0 : t;
}
function pa(t) {
  const { cleanup: e } = t;
  if (t.cleanup = void 0, e) {
    const s = $e;
    $e = void 0;
    try {
      e();
    } finally {
      $e = s;
    }
  }
}
let Fs = 0;
class nf {
  constructor(e, s) {
    this.sub = e, this.dep = s, this.version = s.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class yo {
  // TODO isolatedDeclarations "__v_skip"
  constructor(e) {
    this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(e) {
    if (!$e || !Wt || $e === this.computed)
      return;
    let s = this.activeLink;
    if (s === void 0 || s.sub !== $e)
      s = this.activeLink = new nf($e, this), $e.deps ? (s.prevDep = $e.depsTail, $e.depsTail.nextDep = s, $e.depsTail = s) : $e.deps = $e.depsTail = s, Cl(s);
    else if (s.version === -1 && (s.version = this.version, s.nextDep)) {
      const n = s.nextDep;
      n.prevDep = s.prevDep, s.prevDep && (s.prevDep.nextDep = n), s.prevDep = $e.depsTail, s.nextDep = void 0, $e.depsTail.nextDep = s, $e.depsTail = s, $e.deps === s && ($e.deps = n);
    }
    return s;
  }
  trigger(e) {
    this.version++, Fs++, this.notify(e);
  }
  notify(e) {
    go();
    try {
      for (let s = this.subs; s; s = s.prevSub)
        s.sub.notify() && s.sub.dep.notify();
    } finally {
      mo();
    }
  }
}
function Cl(t) {
  if (t.dep.sc++, t.sub.flags & 4) {
    const e = t.dep.computed;
    if (e && !t.dep.subs) {
      e.flags |= 20;
      for (let n = e.deps; n; n = n.nextDep)
        Cl(n);
    }
    const s = t.dep.subs;
    s !== t && (t.prevSub = s, s && (s.nextSub = t)), t.dep.subs = t;
  }
}
const jr = /* @__PURE__ */ new WeakMap(), Nn = Symbol(
  ""
), Vr = Symbol(
  ""
), Ms = Symbol(
  ""
);
function _t(t, e, s) {
  if (Wt && $e) {
    let n = jr.get(t);
    n || jr.set(t, n = /* @__PURE__ */ new Map());
    let i = n.get(s);
    i || (n.set(s, i = new yo()), i.map = n, i.key = s), i.track();
  }
}
function on(t, e, s, n, i, o) {
  const r = jr.get(t);
  if (!r) {
    Fs++;
    return;
  }
  const a = (c) => {
    c && c.trigger();
  };
  if (go(), e === "clear")
    r.forEach(a);
  else {
    const c = _e(t), u = c && po(s);
    if (c && s === "length") {
      const f = Number(n);
      r.forEach((b, g) => {
        (g === "length" || g === Ms || !An(g) && g >= f) && a(b);
      });
    } else
      switch ((s !== void 0 || r.has(void 0)) && a(r.get(s)), u && a(r.get(Ms)), e) {
        case "add":
          c ? u && a(r.get("length")) : (a(r.get(Nn)), Xn(t) && a(r.get(Vr)));
          break;
        case "delete":
          c || (a(r.get(Nn)), Xn(t) && a(r.get(Vr)));
          break;
        case "set":
          Xn(t) && a(r.get(Nn));
          break;
      }
  }
  mo();
}
function jn(t) {
  const e = We(t);
  return e === t ? e : (_t(e, "iterate", Ms), Bt(t) ? e : e.map(gt));
}
function Yi(t) {
  return _t(t = We(t), "iterate", Ms), t;
}
const sf = {
  __proto__: null,
  [Symbol.iterator]() {
    return Sr(this, Symbol.iterator, gt);
  },
  concat(...t) {
    return jn(this).concat(
      ...t.map((e) => _e(e) ? jn(e) : e)
    );
  },
  entries() {
    return Sr(this, "entries", (t) => (t[1] = gt(t[1]), t));
  },
  every(t, e) {
    return tn(this, "every", t, e, void 0, arguments);
  },
  filter(t, e) {
    return tn(this, "filter", t, e, (s) => s.map(gt), arguments);
  },
  find(t, e) {
    return tn(this, "find", t, e, gt, arguments);
  },
  findIndex(t, e) {
    return tn(this, "findIndex", t, e, void 0, arguments);
  },
  findLast(t, e) {
    return tn(this, "findLast", t, e, gt, arguments);
  },
  findLastIndex(t, e) {
    return tn(this, "findLastIndex", t, e, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(t, e) {
    return tn(this, "forEach", t, e, void 0, arguments);
  },
  includes(...t) {
    return Ar(this, "includes", t);
  },
  indexOf(...t) {
    return Ar(this, "indexOf", t);
  },
  join(t) {
    return jn(this).join(t);
  },
  // keys() iterator only reads `length`, no optimisation required
  lastIndexOf(...t) {
    return Ar(this, "lastIndexOf", t);
  },
  map(t, e) {
    return tn(this, "map", t, e, void 0, arguments);
  },
  pop() {
    return us(this, "pop");
  },
  push(...t) {
    return us(this, "push", t);
  },
  reduce(t, ...e) {
    return ga(this, "reduce", t, e);
  },
  reduceRight(t, ...e) {
    return ga(this, "reduceRight", t, e);
  },
  shift() {
    return us(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(t, e) {
    return tn(this, "some", t, e, void 0, arguments);
  },
  splice(...t) {
    return us(this, "splice", t);
  },
  toReversed() {
    return jn(this).toReversed();
  },
  toSorted(t) {
    return jn(this).toSorted(t);
  },
  toSpliced(...t) {
    return jn(this).toSpliced(...t);
  },
  unshift(...t) {
    return us(this, "unshift", t);
  },
  values() {
    return Sr(this, "values", gt);
  }
};
function Sr(t, e, s) {
  const n = Yi(t), i = n[e]();
  return n !== t && !Bt(t) && (i._next = i.next, i.next = () => {
    const o = i._next();
    return o.value && (o.value = s(o.value)), o;
  }), i;
}
const rf = Array.prototype;
function tn(t, e, s, n, i, o) {
  const r = Yi(t), a = r !== t && !Bt(t), c = r[e];
  if (c !== rf[e]) {
    const b = c.apply(t, o);
    return a ? gt(b) : b;
  }
  let u = s;
  r !== t && (a ? u = function(b, g) {
    return s.call(this, gt(b), g, t);
  } : s.length > 2 && (u = function(b, g) {
    return s.call(this, b, g, t);
  }));
  const f = c.call(r, u, n);
  return a && i ? i(f) : f;
}
function ga(t, e, s, n) {
  const i = Yi(t);
  let o = s;
  return i !== t && (Bt(t) ? s.length > 3 && (o = function(r, a, c) {
    return s.call(this, r, a, c, t);
  }) : o = function(r, a, c) {
    return s.call(this, r, gt(a), c, t);
  }), i[e](o, ...n);
}
function Ar(t, e, s) {
  const n = We(t);
  _t(n, "iterate", Ms);
  const i = n[e](...s);
  return (i === -1 || i === !1) && wo(s[0]) ? (s[0] = We(s[0]), n[e](...s)) : i;
}
function us(t, e, s = []) {
  un(), go();
  const n = We(t)[e].apply(t, s);
  return mo(), fn(), n;
}
const of = /* @__PURE__ */ uo("__proto__,__v_isRef,__isVue"), Rl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((t) => t !== "arguments" && t !== "caller").map((t) => Symbol[t]).filter(An)
);
function af(t) {
  An(t) || (t = String(t));
  const e = We(this);
  return _t(e, "has", t), e.hasOwnProperty(t);
}
class Il {
  constructor(e = !1, s = !1) {
    this._isReadonly = e, this._isShallow = s;
  }
  get(e, s, n) {
    if (s === "__v_skip") return e.__v_skip;
    const i = this._isReadonly, o = this._isShallow;
    if (s === "__v_isReactive")
      return !i;
    if (s === "__v_isReadonly")
      return i;
    if (s === "__v_isShallow")
      return o;
    if (s === "__v_raw")
      return n === (i ? o ? _f : Ml : o ? Fl : Ol).get(e) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
    const r = _e(e);
    if (!i) {
      let c;
      if (r && (c = sf[s]))
        return c;
      if (s === "hasOwnProperty")
        return af;
    }
    const a = Reflect.get(
      e,
      s,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      yt(e) ? e : n
    );
    return (An(s) ? Rl.has(s) : of(s)) || (i || _t(e, "get", s), o) ? a : yt(a) ? r && po(s) ? a : a.value : rt(a) ? i ? Pl(a) : Xi(a) : a;
  }
}
class Ll extends Il {
  constructor(e = !1) {
    super(!1, e);
  }
  set(e, s, n, i) {
    let o = e[s];
    if (!this._isShallow) {
      const c = kn(o);
      if (!Bt(n) && !kn(n) && (o = We(o), n = We(n)), !_e(e) && yt(o) && !yt(n))
        return c ? !1 : (o.value = n, !0);
    }
    const r = _e(e) && po(s) ? Number(s) < e.length : je(e, s), a = Reflect.set(
      e,
      s,
      n,
      yt(e) ? e : i
    );
    return e === We(i) && (r ? bn(n, o) && on(e, "set", s, n) : on(e, "add", s, n)), a;
  }
  deleteProperty(e, s) {
    const n = je(e, s);
    e[s];
    const i = Reflect.deleteProperty(e, s);
    return i && n && on(e, "delete", s, void 0), i;
  }
  has(e, s) {
    const n = Reflect.has(e, s);
    return (!An(s) || !Rl.has(s)) && _t(e, "has", s), n;
  }
  ownKeys(e) {
    return _t(
      e,
      "iterate",
      _e(e) ? "length" : Nn
    ), Reflect.ownKeys(e);
  }
}
class lf extends Il {
  constructor(e = !1) {
    super(!0, e);
  }
  set(e, s) {
    return !0;
  }
  deleteProperty(e, s) {
    return !0;
  }
}
const cf = /* @__PURE__ */ new Ll(), uf = /* @__PURE__ */ new lf(), ff = /* @__PURE__ */ new Ll(!0);
const Kr = (t) => t, hi = (t) => Reflect.getPrototypeOf(t);
function hf(t, e, s) {
  return function(...n) {
    const i = this.__v_raw, o = We(i), r = Xn(o), a = t === "entries" || t === Symbol.iterator && r, c = t === "keys" && r, u = i[t](...n), f = s ? Kr : e ? Fi : gt;
    return !e && _t(
      o,
      "iterate",
      c ? Vr : Nn
    ), {
      // iterator protocol
      next() {
        const { value: b, done: g } = u.next();
        return g ? { value: b, done: g } : {
          value: a ? [f(b[0]), f(b[1])] : f(b),
          done: g
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function di(t) {
  return function(...e) {
    return t === "delete" ? !1 : t === "clear" ? void 0 : this;
  };
}
function df(t, e) {
  const s = {
    get(i) {
      const o = this.__v_raw, r = We(o), a = We(i);
      t || (bn(i, a) && _t(r, "get", i), _t(r, "get", a));
      const { has: c } = hi(r), u = e ? Kr : t ? Fi : gt;
      if (c.call(r, i))
        return u(o.get(i));
      if (c.call(r, a))
        return u(o.get(a));
      o !== r && o.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !t && _t(We(i), "iterate", Nn), Reflect.get(i, "size", i);
    },
    has(i) {
      const o = this.__v_raw, r = We(o), a = We(i);
      return t || (bn(i, a) && _t(r, "has", i), _t(r, "has", a)), i === a ? o.has(i) : o.has(i) || o.has(a);
    },
    forEach(i, o) {
      const r = this, a = r.__v_raw, c = We(a), u = e ? Kr : t ? Fi : gt;
      return !t && _t(c, "iterate", Nn), a.forEach((f, b) => i.call(o, u(f), u(b), r));
    }
  };
  return bt(
    s,
    t ? {
      add: di("add"),
      set: di("set"),
      delete: di("delete"),
      clear: di("clear")
    } : {
      add(i) {
        !e && !Bt(i) && !kn(i) && (i = We(i));
        const o = We(this);
        return hi(o).has.call(o, i) || (o.add(i), on(o, "add", i, i)), this;
      },
      set(i, o) {
        !e && !Bt(o) && !kn(o) && (o = We(o));
        const r = We(this), { has: a, get: c } = hi(r);
        let u = a.call(r, i);
        u || (i = We(i), u = a.call(r, i));
        const f = c.call(r, i);
        return r.set(i, o), u ? bn(o, f) && on(r, "set", i, o) : on(r, "add", i, o), this;
      },
      delete(i) {
        const o = We(this), { has: r, get: a } = hi(o);
        let c = r.call(o, i);
        c || (i = We(i), c = r.call(o, i)), a && a.call(o, i);
        const u = o.delete(i);
        return c && on(o, "delete", i, void 0), u;
      },
      clear() {
        const i = We(this), o = i.size !== 0, r = i.clear();
        return o && on(
          i,
          "clear",
          void 0,
          void 0
        ), r;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((i) => {
    s[i] = hf(i, t, e);
  }), s;
}
function bo(t, e) {
  const s = df(t, e);
  return (n, i, o) => i === "__v_isReactive" ? !t : i === "__v_isReadonly" ? t : i === "__v_raw" ? n : Reflect.get(
    je(s, i) && i in n ? s : n,
    i,
    o
  );
}
const pf = {
  get: /* @__PURE__ */ bo(!1, !1)
}, gf = {
  get: /* @__PURE__ */ bo(!1, !0)
}, mf = {
  get: /* @__PURE__ */ bo(!0, !1)
};
const Ol = /* @__PURE__ */ new WeakMap(), Fl = /* @__PURE__ */ new WeakMap(), Ml = /* @__PURE__ */ new WeakMap(), _f = /* @__PURE__ */ new WeakMap();
function yf(t) {
  switch (t) {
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
function bf(t) {
  return t.__v_skip || !Object.isExtensible(t) ? 0 : yf(ju(t));
}
function Xi(t) {
  return kn(t) ? t : vo(
    t,
    !1,
    cf,
    pf,
    Ol
  );
}
function vf(t) {
  return vo(
    t,
    !1,
    ff,
    gf,
    Fl
  );
}
function Pl(t) {
  return vo(
    t,
    !0,
    uf,
    mf,
    Ml
  );
}
function vo(t, e, s, n, i) {
  if (!rt(t) || t.__v_raw && !(e && t.__v_isReactive))
    return t;
  const o = bf(t);
  if (o === 0)
    return t;
  const r = i.get(t);
  if (r)
    return r;
  const a = new Proxy(
    t,
    o === 2 ? n : s
  );
  return i.set(t, a), a;
}
function Zn(t) {
  return kn(t) ? Zn(t.__v_raw) : !!(t && t.__v_isReactive);
}
function kn(t) {
  return !!(t && t.__v_isReadonly);
}
function Bt(t) {
  return !!(t && t.__v_isShallow);
}
function wo(t) {
  return t ? !!t.__v_raw : !1;
}
function We(t) {
  const e = t && t.__v_raw;
  return e ? We(e) : t;
}
function wf(t) {
  return !je(t, "__v_skip") && Object.isExtensible(t) && qr(t, "__v_skip", !0), t;
}
const gt = (t) => rt(t) ? Xi(t) : t, Fi = (t) => rt(t) ? Pl(t) : t;
function yt(t) {
  return t ? t.__v_isRef === !0 : !1;
}
function ne(t) {
  return kf(t, !1);
}
function kf(t, e) {
  return yt(t) ? t : new Sf(t, e);
}
class Sf {
  constructor(e, s) {
    this.dep = new yo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = s ? e : We(e), this._value = s ? e : gt(e), this.__v_isShallow = s;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(e) {
    const s = this._rawValue, n = this.__v_isShallow || Bt(e) || kn(e);
    e = n ? e : We(e), bn(e, s) && (this._rawValue = e, this._value = n ? e : gt(e), this.dep.trigger());
  }
}
function Af(t) {
  return yt(t) ? t.value : t;
}
const xf = {
  get: (t, e, s) => e === "__v_raw" ? t : Af(Reflect.get(t, e, s)),
  set: (t, e, s, n) => {
    const i = t[e];
    return yt(i) && !yt(s) ? (i.value = s, !0) : Reflect.set(t, e, s, n);
  }
};
function Nl(t) {
  return Zn(t) ? t : new Proxy(t, xf);
}
class Tf {
  constructor(e, s, n) {
    this.fn = e, this.setter = s, this._value = void 0, this.dep = new yo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Fs - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !s, this.isSSR = n;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    $e !== this)
      return Sl(this, !0), !0;
  }
  get value() {
    const e = this.dep.track();
    return Tl(this), e && (e.version = this.dep.version), this._value;
  }
  set value(e) {
    this.setter && this.setter(e);
  }
}
function Ef(t, e, s = !1) {
  let n, i;
  return ve(t) ? n = t : (n = t.get, i = t.set), new Tf(n, i, s);
}
const pi = {}, Mi = /* @__PURE__ */ new WeakMap();
let Mn;
function Cf(t, e = !1, s = Mn) {
  if (s) {
    let n = Mi.get(s);
    n || Mi.set(s, n = []), n.push(t);
  }
}
function Rf(t, e, s = Xe) {
  const { immediate: n, deep: i, once: o, scheduler: r, augmentJob: a, call: c } = s, u = (q) => i ? q : Bt(q) || i === !1 || i === 0 ? an(q, 1) : an(q);
  let f, b, g, O, M = !1, W = !1;
  if (yt(t) ? (b = () => t.value, M = Bt(t)) : Zn(t) ? (b = () => u(t), M = !0) : _e(t) ? (W = !0, M = t.some((q) => Zn(q) || Bt(q)), b = () => t.map((q) => {
    if (yt(q))
      return q.value;
    if (Zn(q))
      return u(q);
    if (ve(q))
      return c ? c(q, 2) : q();
  })) : ve(t) ? e ? b = c ? () => c(t, 2) : t : b = () => {
    if (g) {
      un();
      try {
        g();
      } finally {
        fn();
      }
    }
    const q = Mn;
    Mn = f;
    try {
      return c ? c(t, 3, [O]) : t(O);
    } finally {
      Mn = q;
    }
  } : b = Xt, e && i) {
    const q = b, j = i === !0 ? 1 / 0 : i;
    b = () => an(q(), j);
  }
  const Ee = ef(), le = () => {
    f.stop(), Ee && Ee.active && ho(Ee.effects, f);
  };
  if (o && e) {
    const q = e;
    e = (...j) => {
      q(...j), le();
    };
  }
  let ye = W ? new Array(t.length).fill(pi) : pi;
  const ce = (q) => {
    if (!(!(f.flags & 1) || !f.dirty && !q))
      if (e) {
        const j = f.run();
        if (i || M || (W ? j.some((U, V) => bn(U, ye[V])) : bn(j, ye))) {
          g && g();
          const U = Mn;
          Mn = f;
          try {
            const V = [
              j,
              // pass undefined as the old value when it's changed for the first time
              ye === pi ? void 0 : W && ye[0] === pi ? [] : ye,
              O
            ];
            ye = j, c ? c(e, 3, V) : (
              // @ts-expect-error
              e(...V)
            );
          } finally {
            Mn = U;
          }
        }
      } else
        f.run();
  };
  return a && a(ce), f = new wl(b), f.scheduler = r ? () => r(ce, !1) : ce, O = (q) => Cf(q, !1, f), g = f.onStop = () => {
    const q = Mi.get(f);
    if (q) {
      if (c)
        c(q, 4);
      else
        for (const j of q) j();
      Mi.delete(f);
    }
  }, e ? n ? ce(!0) : ye = f.run() : r ? r(ce.bind(null, !0), !0) : f.run(), le.pause = f.pause.bind(f), le.resume = f.resume.bind(f), le.stop = le, le;
}
function an(t, e = 1 / 0, s) {
  if (e <= 0 || !rt(t) || t.__v_skip || (s = s || /* @__PURE__ */ new Set(), s.has(t)))
    return t;
  if (s.add(t), e--, yt(t))
    an(t.value, e, s);
  else if (_e(t))
    for (let n = 0; n < t.length; n++)
      an(t[n], e, s);
  else if (dl(t) || Xn(t))
    t.forEach((n) => {
      an(n, e, s);
    });
  else if (ml(t)) {
    for (const n in t)
      an(t[n], e, s);
    for (const n of Object.getOwnPropertySymbols(t))
      Object.prototype.propertyIsEnumerable.call(t, n) && an(t[n], e, s);
  }
  return t;
}
/**
* @vue/runtime-core v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function Us(t, e, s, n) {
  try {
    return n ? t(...n) : t();
  } catch (i) {
    Zi(i, e, s);
  }
}
function Jt(t, e, s, n) {
  if (ve(t)) {
    const i = Us(t, e, s, n);
    return i && pl(i) && i.catch((o) => {
      Zi(o, e, s);
    }), i;
  }
  if (_e(t)) {
    const i = [];
    for (let o = 0; o < t.length; o++)
      i.push(Jt(t[o], e, s, n));
    return i;
  }
}
function Zi(t, e, s, n = !0) {
  const i = e ? e.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: r } = e && e.appContext.config || Xe;
  if (e) {
    let a = e.parent;
    const c = e.proxy, u = `https://vuejs.org/error-reference/#runtime-${s}`;
    for (; a; ) {
      const f = a.ec;
      if (f) {
        for (let b = 0; b < f.length; b++)
          if (f[b](t, c, u) === !1)
            return;
      }
      a = a.parent;
    }
    if (o) {
      un(), Us(o, null, 10, [
        t,
        c,
        u
      ]), fn();
      return;
    }
  }
  If(t, s, i, n, r);
}
function If(t, e, s, n = !0, i = !1) {
  if (i)
    throw t;
  console.error(t);
}
const kt = [];
let Gt = -1;
const Qn = [];
let _n = null, Kn = 0;
const Dl = /* @__PURE__ */ Promise.resolve();
let Pi = null;
function Jn(t) {
  const e = Pi || Dl;
  return t ? e.then(this ? t.bind(this) : t) : e;
}
function Lf(t) {
  let e = Gt + 1, s = kt.length;
  for (; e < s; ) {
    const n = e + s >>> 1, i = kt[n], o = Ps(i);
    o < t || o === t && i.flags & 2 ? e = n + 1 : s = n;
  }
  return e;
}
function ko(t) {
  if (!(t.flags & 1)) {
    const e = Ps(t), s = kt[kt.length - 1];
    !s || // fast path when the job id is larger than the tail
    !(t.flags & 2) && e >= Ps(s) ? kt.push(t) : kt.splice(Lf(e), 0, t), t.flags |= 1, Bl();
  }
}
function Bl() {
  Pi || (Pi = Dl.then(zl));
}
function Of(t) {
  _e(t) ? Qn.push(...t) : _n && t.id === -1 ? _n.splice(Kn + 1, 0, t) : t.flags & 1 || (Qn.push(t), t.flags |= 1), Bl();
}
function ma(t, e, s = Gt + 1) {
  for (; s < kt.length; s++) {
    const n = kt[s];
    if (n && n.flags & 2) {
      if (t && n.id !== t.uid)
        continue;
      kt.splice(s, 1), s--, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
    }
  }
}
function Ul(t) {
  if (Qn.length) {
    const e = [...new Set(Qn)].sort(
      (s, n) => Ps(s) - Ps(n)
    );
    if (Qn.length = 0, _n) {
      _n.push(...e);
      return;
    }
    for (_n = e, Kn = 0; Kn < _n.length; Kn++) {
      const s = _n[Kn];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    _n = null, Kn = 0;
  }
}
const Ps = (t) => t.id == null ? t.flags & 2 ? -1 : 1 / 0 : t.id;
function zl(t) {
  try {
    for (Gt = 0; Gt < kt.length; Gt++) {
      const e = kt[Gt];
      e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Us(
        e,
        e.i,
        e.i ? 15 : 14
      ), e.flags & 4 || (e.flags &= -2));
    }
  } finally {
    for (; Gt < kt.length; Gt++) {
      const e = kt[Gt];
      e && (e.flags &= -2);
    }
    Gt = -1, kt.length = 0, Ul(), Pi = null, (kt.length || Qn.length) && zl();
  }
}
let Dt = null, ql = null;
function Ni(t) {
  const e = Dt;
  return Dt = t, ql = t && t.type.__scopeId || null, e;
}
function Ff(t, e = Dt, s) {
  if (!e || t._n)
    return t;
  const n = (...i) => {
    n._d && xa(-1);
    const o = Ni(e);
    let r;
    try {
      r = t(...i);
    } finally {
      Ni(o), n._d && xa(1);
    }
    return r;
  };
  return n._n = !0, n._c = !0, n._d = !0, n;
}
function mn(t, e) {
  if (Dt === null)
    return t;
  const s = tr(Dt), n = t.dirs || (t.dirs = []);
  for (let i = 0; i < e.length; i++) {
    let [o, r, a, c = Xe] = e[i];
    o && (ve(o) && (o = {
      mounted: o,
      updated: o
    }), o.deep && an(r), n.push({
      dir: o,
      instance: s,
      value: r,
      oldValue: void 0,
      arg: a,
      modifiers: c
    }));
  }
  return t;
}
function Ln(t, e, s, n) {
  const i = t.dirs, o = e && e.dirs;
  for (let r = 0; r < i.length; r++) {
    const a = i[r];
    o && (a.oldValue = o[r].value);
    let c = a.dir[n];
    c && (un(), Jt(c, s, 8, [
      t.el,
      a,
      t,
      e
    ]), fn());
  }
}
const Mf = Symbol("_vte"), Pf = (t) => t.__isTeleport;
function So(t, e) {
  t.shapeFlag & 6 && t.component ? (t.transition = e, So(t.component.subTree, e)) : t.shapeFlag & 128 ? (t.ssContent.transition = e.clone(t.ssContent), t.ssFallback.transition = e.clone(t.ssFallback)) : t.transition = e;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function Hl(t, e) {
  return ve(t) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    bt({ name: t.name }, e, { setup: t })
  ) : t;
}
function Wl(t) {
  t.ids = [t.ids[0] + t.ids[2]++ + "-", 0, 0];
}
function Cs(t, e, s, n, i = !1) {
  if (_e(t)) {
    t.forEach(
      (M, W) => Cs(
        M,
        e && (_e(e) ? e[W] : e),
        s,
        n,
        i
      )
    );
    return;
  }
  if (Rs(n) && !i) {
    n.shapeFlag & 512 && n.type.__asyncResolved && n.component.subTree.component && Cs(t, e, s, n.component.subTree);
    return;
  }
  const o = n.shapeFlag & 4 ? tr(n.component) : n.el, r = i ? null : o, { i: a, r: c } = t, u = e && e.r, f = a.refs === Xe ? a.refs = {} : a.refs, b = a.setupState, g = We(b), O = b === Xe ? () => !1 : (M) => je(g, M);
  if (u != null && u !== c && (ct(u) ? (f[u] = null, O(u) && (b[u] = null)) : yt(u) && (u.value = null)), ve(c))
    Us(c, a, 12, [r, f]);
  else {
    const M = ct(c), W = yt(c);
    if (M || W) {
      const Ee = () => {
        if (t.f) {
          const le = M ? O(c) ? b[c] : f[c] : c.value;
          i ? _e(le) && ho(le, o) : _e(le) ? le.includes(o) || le.push(o) : M ? (f[c] = [o], O(c) && (b[c] = f[c])) : (c.value = [o], t.k && (f[t.k] = c.value));
        } else M ? (f[c] = r, O(c) && (b[c] = r)) : W && (c.value = r, t.k && (f[t.k] = r));
      };
      r ? (Ee.id = -1, Lt(Ee, s)) : Ee();
    }
  }
}
Gi().requestIdleCallback;
Gi().cancelIdleCallback;
const Rs = (t) => !!t.type.__asyncLoader, jl = (t) => t.type.__isKeepAlive;
function Nf(t, e) {
  Vl(t, "a", e);
}
function Df(t, e) {
  Vl(t, "da", e);
}
function Vl(t, e, s = St) {
  const n = t.__wdc || (t.__wdc = () => {
    let i = s;
    for (; i; ) {
      if (i.isDeactivated)
        return;
      i = i.parent;
    }
    return t();
  });
  if (Qi(e, n, s), s) {
    let i = s.parent;
    for (; i && i.parent; )
      jl(i.parent.vnode) && Bf(n, e, s, i), i = i.parent;
  }
}
function Bf(t, e, s, n) {
  const i = Qi(
    e,
    t,
    n,
    !0
    /* prepend */
  );
  zs(() => {
    ho(n[e], i);
  }, s);
}
function Qi(t, e, s = St, n = !1) {
  if (s) {
    const i = s[t] || (s[t] = []), o = e.__weh || (e.__weh = (...r) => {
      un();
      const a = qs(s), c = Jt(e, s, t, r);
      return a(), fn(), c;
    });
    return n ? i.unshift(o) : i.push(o), o;
  }
}
const hn = (t) => (e, s = St) => {
  (!Ds || t === "sp") && Qi(t, (...n) => e(...n), s);
}, Uf = hn("bm"), Ji = hn("m"), zf = hn(
  "bu"
), qf = hn("u"), Kl = hn(
  "bum"
), zs = hn("um"), Hf = hn(
  "sp"
), Wf = hn("rtg"), jf = hn("rtc");
function Vf(t, e = St) {
  Qi("ec", t, e);
}
const Kf = Symbol.for("v-ndc");
function pt(t, e, s, n) {
  let i;
  const o = s, r = _e(t);
  if (r || ct(t)) {
    const a = r && Zn(t);
    let c = !1, u = !1;
    a && (c = !Bt(t), u = kn(t), t = Yi(t)), i = new Array(t.length);
    for (let f = 0, b = t.length; f < b; f++)
      i[f] = e(
        c ? u ? Fi(gt(t[f])) : gt(t[f]) : t[f],
        f,
        void 0,
        o
      );
  } else if (typeof t == "number") {
    i = new Array(t);
    for (let a = 0; a < t; a++)
      i[a] = e(a + 1, a, void 0, o);
  } else if (rt(t))
    if (t[Symbol.iterator])
      i = Array.from(
        t,
        (a, c) => e(a, c, void 0, o)
      );
    else {
      const a = Object.keys(t);
      i = new Array(a.length);
      for (let c = 0, u = a.length; c < u; c++) {
        const f = a[c];
        i[c] = e(t[f], f, c, o);
      }
    }
  else
    i = [];
  return i;
}
const Gr = (t) => t ? pc(t) ? tr(t) : Gr(t.parent) : null, Is = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ bt(/* @__PURE__ */ Object.create(null), {
    $: (t) => t,
    $el: (t) => t.vnode.el,
    $data: (t) => t.data,
    $props: (t) => t.props,
    $attrs: (t) => t.attrs,
    $slots: (t) => t.slots,
    $refs: (t) => t.refs,
    $parent: (t) => Gr(t.parent),
    $root: (t) => Gr(t.root),
    $host: (t) => t.ce,
    $emit: (t) => t.emit,
    $options: (t) => Yl(t),
    $forceUpdate: (t) => t.f || (t.f = () => {
      ko(t.update);
    }),
    $nextTick: (t) => t.n || (t.n = Jn.bind(t.proxy)),
    $watch: (t) => ph.bind(t)
  })
), xr = (t, e) => t !== Xe && !t.__isScriptSetup && je(t, e), Gf = {
  get({ _: t }, e) {
    if (e === "__v_skip")
      return !0;
    const { ctx: s, setupState: n, data: i, props: o, accessCache: r, type: a, appContext: c } = t;
    let u;
    if (e[0] !== "$") {
      const O = r[e];
      if (O !== void 0)
        switch (O) {
          case 1:
            return n[e];
          case 2:
            return i[e];
          case 4:
            return s[e];
          case 3:
            return o[e];
        }
      else {
        if (xr(n, e))
          return r[e] = 1, n[e];
        if (i !== Xe && je(i, e))
          return r[e] = 2, i[e];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (u = t.propsOptions[0]) && je(u, e)
        )
          return r[e] = 3, o[e];
        if (s !== Xe && je(s, e))
          return r[e] = 4, s[e];
        Yr && (r[e] = 0);
      }
    }
    const f = Is[e];
    let b, g;
    if (f)
      return e === "$attrs" && _t(t.attrs, "get", ""), f(t);
    if (
      // css module (injected by vue-loader)
      (b = a.__cssModules) && (b = b[e])
    )
      return b;
    if (s !== Xe && je(s, e))
      return r[e] = 4, s[e];
    if (
      // global properties
      g = c.config.globalProperties, je(g, e)
    )
      return g[e];
  },
  set({ _: t }, e, s) {
    const { data: n, setupState: i, ctx: o } = t;
    return xr(i, e) ? (i[e] = s, !0) : n !== Xe && je(n, e) ? (n[e] = s, !0) : je(t.props, e) || e[0] === "$" && e.slice(1) in t ? !1 : (o[e] = s, !0);
  },
  has({
    _: { data: t, setupState: e, accessCache: s, ctx: n, appContext: i, propsOptions: o }
  }, r) {
    let a;
    return !!s[r] || t !== Xe && je(t, r) || xr(e, r) || (a = o[0]) && je(a, r) || je(n, r) || je(Is, r) || je(i.config.globalProperties, r);
  },
  defineProperty(t, e, s) {
    return s.get != null ? t._.accessCache[e] = 0 : je(s, "value") && this.set(t, e, s.value, null), Reflect.defineProperty(t, e, s);
  }
};
function _a(t) {
  return _e(t) ? t.reduce(
    (e, s) => (e[s] = null, e),
    {}
  ) : t;
}
let Yr = !0;
function Yf(t) {
  const e = Yl(t), s = t.proxy, n = t.ctx;
  Yr = !1, e.beforeCreate && ya(e.beforeCreate, t, "bc");
  const {
    // state
    data: i,
    computed: o,
    methods: r,
    watch: a,
    provide: c,
    inject: u,
    // lifecycle
    created: f,
    beforeMount: b,
    mounted: g,
    beforeUpdate: O,
    updated: M,
    activated: W,
    deactivated: Ee,
    beforeDestroy: le,
    beforeUnmount: ye,
    destroyed: ce,
    unmounted: q,
    render: j,
    renderTracked: U,
    renderTriggered: V,
    errorCaptured: Se,
    serverPrefetch: qe,
    // public API
    expose: Me,
    inheritAttrs: v,
    // assets
    components: re,
    directives: Pe,
    filters: te
  } = e;
  if (u && Xf(u, n, null), r)
    for (const me in r) {
      const ue = r[me];
      ve(ue) && (n[me] = ue.bind(s));
    }
  if (i) {
    const me = i.call(s, s);
    rt(me) && (t.data = Xi(me));
  }
  if (Yr = !0, o)
    for (const me in o) {
      const ue = o[me], nt = ve(ue) ? ue.bind(s, s) : ve(ue.get) ? ue.get.bind(s, s) : Xt, Ze = !ve(ue) && ve(ue.set) ? ue.set.bind(s) : Xt, Ae = pe({
        get: nt,
        set: Ze
      });
      Object.defineProperty(n, me, {
        enumerable: !0,
        configurable: !0,
        get: () => Ae.value,
        set: (Qe) => Ae.value = Qe
      });
    }
  if (a)
    for (const me in a)
      Gl(a[me], n, s, me);
  if (c) {
    const me = ve(c) ? c.call(s) : c;
    Reflect.ownKeys(me).forEach((ue) => {
      th(ue, me[ue]);
    });
  }
  f && ya(f, t, "c");
  function fe(me, ue) {
    _e(ue) ? ue.forEach((nt) => me(nt.bind(s))) : ue && me(ue.bind(s));
  }
  if (fe(Uf, b), fe(Ji, g), fe(zf, O), fe(qf, M), fe(Nf, W), fe(Df, Ee), fe(Vf, Se), fe(jf, U), fe(Wf, V), fe(Kl, ye), fe(zs, q), fe(Hf, qe), _e(Me))
    if (Me.length) {
      const me = t.exposed || (t.exposed = {});
      Me.forEach((ue) => {
        Object.defineProperty(me, ue, {
          get: () => s[ue],
          set: (nt) => s[ue] = nt,
          enumerable: !0
        });
      });
    } else t.exposed || (t.exposed = {});
  j && t.render === Xt && (t.render = j), v != null && (t.inheritAttrs = v), re && (t.components = re), Pe && (t.directives = Pe), qe && Wl(t);
}
function Xf(t, e, s = Xt) {
  _e(t) && (t = Xr(t));
  for (const n in t) {
    const i = t[n];
    let o;
    rt(i) ? "default" in i ? o = wi(
      i.from || n,
      i.default,
      !0
    ) : o = wi(i.from || n) : o = wi(i), yt(o) ? Object.defineProperty(e, n, {
      enumerable: !0,
      configurable: !0,
      get: () => o.value,
      set: (r) => o.value = r
    }) : e[n] = o;
  }
}
function ya(t, e, s) {
  Jt(
    _e(t) ? t.map((n) => n.bind(e.proxy)) : t.bind(e.proxy),
    e,
    s
  );
}
function Gl(t, e, s, n) {
  let i = n.includes(".") ? ac(s, n) : () => s[n];
  if (ct(t)) {
    const o = e[t];
    ve(o) && Nt(i, o);
  } else if (ve(t))
    Nt(i, t.bind(s));
  else if (rt(t))
    if (_e(t))
      t.forEach((o) => Gl(o, e, s, n));
    else {
      const o = ve(t.handler) ? t.handler.bind(s) : e[t.handler];
      ve(o) && Nt(i, o, t);
    }
}
function Yl(t) {
  const e = t.type, { mixins: s, extends: n } = e, {
    mixins: i,
    optionsCache: o,
    config: { optionMergeStrategies: r }
  } = t.appContext, a = o.get(e);
  let c;
  return a ? c = a : !i.length && !s && !n ? c = e : (c = {}, i.length && i.forEach(
    (u) => Di(c, u, r, !0)
  ), Di(c, e, r)), rt(e) && o.set(e, c), c;
}
function Di(t, e, s, n = !1) {
  const { mixins: i, extends: o } = e;
  o && Di(t, o, s, !0), i && i.forEach(
    (r) => Di(t, r, s, !0)
  );
  for (const r in e)
    if (!(n && r === "expose")) {
      const a = Zf[r] || s && s[r];
      t[r] = a ? a(t[r], e[r]) : e[r];
    }
  return t;
}
const Zf = {
  data: ba,
  props: va,
  emits: va,
  // objects
  methods: ks,
  computed: ks,
  // lifecycle
  beforeCreate: wt,
  created: wt,
  beforeMount: wt,
  mounted: wt,
  beforeUpdate: wt,
  updated: wt,
  beforeDestroy: wt,
  beforeUnmount: wt,
  destroyed: wt,
  unmounted: wt,
  activated: wt,
  deactivated: wt,
  errorCaptured: wt,
  serverPrefetch: wt,
  // assets
  components: ks,
  directives: ks,
  // watch
  watch: Jf,
  // provide / inject
  provide: ba,
  inject: Qf
};
function ba(t, e) {
  return e ? t ? function() {
    return bt(
      ve(t) ? t.call(this, this) : t,
      ve(e) ? e.call(this, this) : e
    );
  } : e : t;
}
function Qf(t, e) {
  return ks(Xr(t), Xr(e));
}
function Xr(t) {
  if (_e(t)) {
    const e = {};
    for (let s = 0; s < t.length; s++)
      e[t[s]] = t[s];
    return e;
  }
  return t;
}
function wt(t, e) {
  return t ? [...new Set([].concat(t, e))] : e;
}
function ks(t, e) {
  return t ? bt(/* @__PURE__ */ Object.create(null), t, e) : e;
}
function va(t, e) {
  return t ? _e(t) && _e(e) ? [.../* @__PURE__ */ new Set([...t, ...e])] : bt(
    /* @__PURE__ */ Object.create(null),
    _a(t),
    _a(e ?? {})
  ) : e;
}
function Jf(t, e) {
  if (!t) return e;
  if (!e) return t;
  const s = bt(/* @__PURE__ */ Object.create(null), t);
  for (const n in e)
    s[n] = wt(t[n], e[n]);
  return s;
}
function Xl() {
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
let $f = 0;
function eh(t, e) {
  return function(n, i = null) {
    ve(n) || (n = bt({}, n)), i != null && !rt(i) && (i = null);
    const o = Xl(), r = /* @__PURE__ */ new WeakSet(), a = [];
    let c = !1;
    const u = o.app = {
      _uid: $f++,
      _component: n,
      _props: i,
      _container: null,
      _context: o,
      _instance: null,
      version: Ph,
      get config() {
        return o.config;
      },
      set config(f) {
      },
      use(f, ...b) {
        return r.has(f) || (f && ve(f.install) ? (r.add(f), f.install(u, ...b)) : ve(f) && (r.add(f), f(u, ...b))), u;
      },
      mixin(f) {
        return o.mixins.includes(f) || o.mixins.push(f), u;
      },
      component(f, b) {
        return b ? (o.components[f] = b, u) : o.components[f];
      },
      directive(f, b) {
        return b ? (o.directives[f] = b, u) : o.directives[f];
      },
      mount(f, b, g) {
        if (!c) {
          const O = u._ceVNode || Zt(n, i);
          return O.appContext = o, g === !0 ? g = "svg" : g === !1 && (g = void 0), t(O, f, g), c = !0, u._container = f, f.__vue_app__ = u, tr(O.component);
        }
      },
      onUnmount(f) {
        a.push(f);
      },
      unmount() {
        c && (Jt(
          a,
          u._instance,
          16
        ), t(null, u._container), delete u._container.__vue_app__);
      },
      provide(f, b) {
        return o.provides[f] = b, u;
      },
      runWithContext(f) {
        const b = $n;
        $n = u;
        try {
          return f();
        } finally {
          $n = b;
        }
      }
    };
    return u;
  };
}
let $n = null;
function th(t, e) {
  if (St) {
    let s = St.provides;
    const n = St.parent && St.parent.provides;
    n === s && (s = St.provides = Object.create(n)), s[t] = e;
  }
}
function wi(t, e, s = !1) {
  const n = Rh();
  if (n || $n) {
    let i = $n ? $n._context.provides : n ? n.parent == null || n.ce ? n.vnode.appContext && n.vnode.appContext.provides : n.parent.provides : void 0;
    if (i && t in i)
      return i[t];
    if (arguments.length > 1)
      return s && ve(e) ? e.call(n && n.proxy) : e;
  }
}
const Zl = {}, Ql = () => Object.create(Zl), Jl = (t) => Object.getPrototypeOf(t) === Zl;
function nh(t, e, s, n = !1) {
  const i = {}, o = Ql();
  t.propsDefaults = /* @__PURE__ */ Object.create(null), $l(t, e, i, o);
  for (const r in t.propsOptions[0])
    r in i || (i[r] = void 0);
  s ? t.props = n ? i : vf(i) : t.type.props ? t.props = i : t.props = o, t.attrs = o;
}
function sh(t, e, s, n) {
  const {
    props: i,
    attrs: o,
    vnode: { patchFlag: r }
  } = t, a = We(i), [c] = t.propsOptions;
  let u = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (n || r > 0) && !(r & 16)
  ) {
    if (r & 8) {
      const f = t.vnode.dynamicProps;
      for (let b = 0; b < f.length; b++) {
        let g = f[b];
        if ($i(t.emitsOptions, g))
          continue;
        const O = e[g];
        if (c)
          if (je(o, g))
            O !== o[g] && (o[g] = O, u = !0);
          else {
            const M = wn(g);
            i[M] = Zr(
              c,
              a,
              M,
              O,
              t,
              !1
            );
          }
        else
          O !== o[g] && (o[g] = O, u = !0);
      }
    }
  } else {
    $l(t, e, i, o) && (u = !0);
    let f;
    for (const b in a)
      (!e || // for camelCase
      !je(e, b) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = xn(b)) === b || !je(e, f))) && (c ? s && // for camelCase
      (s[b] !== void 0 || // for kebab-case
      s[f] !== void 0) && (i[b] = Zr(
        c,
        a,
        b,
        void 0,
        t,
        !0
      )) : delete i[b]);
    if (o !== a)
      for (const b in o)
        (!e || !je(e, b)) && (delete o[b], u = !0);
  }
  u && on(t.attrs, "set", "");
}
function $l(t, e, s, n) {
  const [i, o] = t.propsOptions;
  let r = !1, a;
  if (e)
    for (let c in e) {
      if (xs(c))
        continue;
      const u = e[c];
      let f;
      i && je(i, f = wn(c)) ? !o || !o.includes(f) ? s[f] = u : (a || (a = {}))[f] = u : $i(t.emitsOptions, c) || (!(c in n) || u !== n[c]) && (n[c] = u, r = !0);
    }
  if (o) {
    const c = We(s), u = a || Xe;
    for (let f = 0; f < o.length; f++) {
      const b = o[f];
      s[b] = Zr(
        i,
        c,
        b,
        u[b],
        t,
        !je(u, b)
      );
    }
  }
  return r;
}
function Zr(t, e, s, n, i, o) {
  const r = t[s];
  if (r != null) {
    const a = je(r, "default");
    if (a && n === void 0) {
      const c = r.default;
      if (r.type !== Function && !r.skipFactory && ve(c)) {
        const { propsDefaults: u } = i;
        if (s in u)
          n = u[s];
        else {
          const f = qs(i);
          n = u[s] = c.call(
            null,
            e
          ), f();
        }
      } else
        n = c;
      i.ce && i.ce._setProp(s, n);
    }
    r[
      0
      /* shouldCast */
    ] && (o && !a ? n = !1 : r[
      1
      /* shouldCastTrue */
    ] && (n === "" || n === xn(s)) && (n = !0));
  }
  return n;
}
const ih = /* @__PURE__ */ new WeakMap();
function ec(t, e, s = !1) {
  const n = s ? ih : e.propsCache, i = n.get(t);
  if (i)
    return i;
  const o = t.props, r = {}, a = [];
  let c = !1;
  if (!ve(t)) {
    const f = (b) => {
      c = !0;
      const [g, O] = ec(b, e, !0);
      bt(r, g), O && a.push(...O);
    };
    !s && e.mixins.length && e.mixins.forEach(f), t.extends && f(t.extends), t.mixins && t.mixins.forEach(f);
  }
  if (!o && !c)
    return rt(t) && n.set(t, Yn), Yn;
  if (_e(o))
    for (let f = 0; f < o.length; f++) {
      const b = wn(o[f]);
      wa(b) && (r[b] = Xe);
    }
  else if (o)
    for (const f in o) {
      const b = wn(f);
      if (wa(b)) {
        const g = o[f], O = r[b] = _e(g) || ve(g) ? { type: g } : bt({}, g), M = O.type;
        let W = !1, Ee = !0;
        if (_e(M))
          for (let le = 0; le < M.length; ++le) {
            const ye = M[le], ce = ve(ye) && ye.name;
            if (ce === "Boolean") {
              W = !0;
              break;
            } else ce === "String" && (Ee = !1);
          }
        else
          W = ve(M) && M.name === "Boolean";
        O[
          0
          /* shouldCast */
        ] = W, O[
          1
          /* shouldCastTrue */
        ] = Ee, (W || je(O, "default")) && a.push(b);
      }
    }
  const u = [r, a];
  return rt(t) && n.set(t, u), u;
}
function wa(t) {
  return t[0] !== "$" && !xs(t);
}
const Ao = (t) => t === "_" || t === "__" || t === "_ctx" || t === "$stable", xo = (t) => _e(t) ? t.map(Yt) : [Yt(t)], rh = (t, e, s) => {
  if (e._n)
    return e;
  const n = Ff((...i) => xo(e(...i)), s);
  return n._c = !1, n;
}, tc = (t, e, s) => {
  const n = t._ctx;
  for (const i in t) {
    if (Ao(i)) continue;
    const o = t[i];
    if (ve(o))
      e[i] = rh(i, o, n);
    else if (o != null) {
      const r = xo(o);
      e[i] = () => r;
    }
  }
}, nc = (t, e) => {
  const s = xo(e);
  t.slots.default = () => s;
}, sc = (t, e, s) => {
  for (const n in e)
    (s || !Ao(n)) && (t[n] = e[n]);
}, oh = (t, e, s) => {
  const n = t.slots = Ql();
  if (t.vnode.shapeFlag & 32) {
    const i = e.__;
    i && qr(n, "__", i, !0);
    const o = e._;
    o ? (sc(n, e, s), s && qr(n, "_", o, !0)) : tc(e, n);
  } else e && nc(t, e);
}, ah = (t, e, s) => {
  const { vnode: n, slots: i } = t;
  let o = !0, r = Xe;
  if (n.shapeFlag & 32) {
    const a = e._;
    a ? s && a === 1 ? o = !1 : sc(i, e, s) : (o = !e.$stable, tc(e, i)), r = e;
  } else e && (nc(t, e), r = { default: 1 });
  if (o)
    for (const a in i)
      !Ao(a) && r[a] == null && delete i[a];
}, Lt = wh;
function lh(t) {
  return ch(t);
}
function ch(t, e) {
  const s = Gi();
  s.__VUE__ = !0;
  const {
    insert: n,
    remove: i,
    patchProp: o,
    createElement: r,
    createText: a,
    createComment: c,
    setText: u,
    setElementText: f,
    parentNode: b,
    nextSibling: g,
    setScopeId: O = Xt,
    insertStaticContent: M
  } = t, W = (d, p, k, E = null, C = null, R = null, H = void 0, D = null, P = !!p.dynamicChildren) => {
    if (d === p)
      return;
    d && !fs(d, p) && (E = ot(d), Qe(d, C, R, !0), d = null), p.patchFlag === -2 && (P = !1, p.dynamicChildren = null);
    const { type: I, ref: ee, shapeFlag: z } = p;
    switch (I) {
      case er:
        Ee(d, p, k, E);
        break;
      case Sn:
        le(d, p, k, E);
        break;
      case ki:
        d == null && ye(p, k, E, H);
        break;
      case Ue:
        re(
          d,
          p,
          k,
          E,
          C,
          R,
          H,
          D,
          P
        );
        break;
      default:
        z & 1 ? j(
          d,
          p,
          k,
          E,
          C,
          R,
          H,
          D,
          P
        ) : z & 6 ? Pe(
          d,
          p,
          k,
          E,
          C,
          R,
          H,
          D,
          P
        ) : (z & 64 || z & 128) && I.process(
          d,
          p,
          k,
          E,
          C,
          R,
          H,
          D,
          P,
          we
        );
    }
    ee != null && C ? Cs(ee, d && d.ref, R, p || d, !p) : ee == null && d && d.ref != null && Cs(d.ref, null, R, d, !0);
  }, Ee = (d, p, k, E) => {
    if (d == null)
      n(
        p.el = a(p.children),
        k,
        E
      );
    else {
      const C = p.el = d.el;
      p.children !== d.children && u(C, p.children);
    }
  }, le = (d, p, k, E) => {
    d == null ? n(
      p.el = c(p.children || ""),
      k,
      E
    ) : p.el = d.el;
  }, ye = (d, p, k, E) => {
    [d.el, d.anchor] = M(
      d.children,
      p,
      k,
      E,
      d.el,
      d.anchor
    );
  }, ce = ({ el: d, anchor: p }, k, E) => {
    let C;
    for (; d && d !== p; )
      C = g(d), n(d, k, E), d = C;
    n(p, k, E);
  }, q = ({ el: d, anchor: p }) => {
    let k;
    for (; d && d !== p; )
      k = g(d), i(d), d = k;
    i(p);
  }, j = (d, p, k, E, C, R, H, D, P) => {
    p.type === "svg" ? H = "svg" : p.type === "math" && (H = "mathml"), d == null ? U(
      p,
      k,
      E,
      C,
      R,
      H,
      D,
      P
    ) : qe(
      d,
      p,
      C,
      R,
      H,
      D,
      P
    );
  }, U = (d, p, k, E, C, R, H, D) => {
    let P, I;
    const { props: ee, shapeFlag: z, transition: K, dirs: se } = d;
    if (P = d.el = r(
      d.type,
      R,
      ee && ee.is,
      ee
    ), z & 8 ? f(P, d.children) : z & 16 && Se(
      d.children,
      P,
      null,
      E,
      C,
      Tr(d, R),
      H,
      D
    ), se && Ln(d, null, E, "created"), V(P, d, d.scopeId, H, E), ee) {
      for (const Ce in ee)
        Ce !== "value" && !xs(Ce) && o(P, Ce, null, ee[Ce], R, E);
      "value" in ee && o(P, "value", null, ee.value, R), (I = ee.onVnodeBeforeMount) && Vt(I, E, d);
    }
    se && Ln(d, null, E, "beforeMount");
    const ge = uh(C, K);
    ge && K.beforeEnter(P), n(P, p, k), ((I = ee && ee.onVnodeMounted) || ge || se) && Lt(() => {
      I && Vt(I, E, d), ge && K.enter(P), se && Ln(d, null, E, "mounted");
    }, C);
  }, V = (d, p, k, E, C) => {
    if (k && O(d, k), E)
      for (let R = 0; R < E.length; R++)
        O(d, E[R]);
    if (C) {
      let R = C.subTree;
      if (p === R || cc(R.type) && (R.ssContent === p || R.ssFallback === p)) {
        const H = C.vnode;
        V(
          d,
          H,
          H.scopeId,
          H.slotScopeIds,
          C.parent
        );
      }
    }
  }, Se = (d, p, k, E, C, R, H, D, P = 0) => {
    for (let I = P; I < d.length; I++) {
      const ee = d[I] = D ? yn(d[I]) : Yt(d[I]);
      W(
        null,
        ee,
        p,
        k,
        E,
        C,
        R,
        H,
        D
      );
    }
  }, qe = (d, p, k, E, C, R, H) => {
    const D = p.el = d.el;
    let { patchFlag: P, dynamicChildren: I, dirs: ee } = p;
    P |= d.patchFlag & 16;
    const z = d.props || Xe, K = p.props || Xe;
    let se;
    if (k && On(k, !1), (se = K.onVnodeBeforeUpdate) && Vt(se, k, p, d), ee && Ln(p, d, k, "beforeUpdate"), k && On(k, !0), (z.innerHTML && K.innerHTML == null || z.textContent && K.textContent == null) && f(D, ""), I ? Me(
      d.dynamicChildren,
      I,
      D,
      k,
      E,
      Tr(p, C),
      R
    ) : H || ue(
      d,
      p,
      D,
      null,
      k,
      E,
      Tr(p, C),
      R,
      !1
    ), P > 0) {
      if (P & 16)
        v(D, z, K, k, C);
      else if (P & 2 && z.class !== K.class && o(D, "class", null, K.class, C), P & 4 && o(D, "style", z.style, K.style, C), P & 8) {
        const ge = p.dynamicProps;
        for (let Ce = 0; Ce < ge.length; Ce++) {
          const he = ge[Ce], st = z[he], Le = K[he];
          (Le !== st || he === "value") && o(D, he, st, Le, C, k);
        }
      }
      P & 1 && d.children !== p.children && f(D, p.children);
    } else !H && I == null && v(D, z, K, k, C);
    ((se = K.onVnodeUpdated) || ee) && Lt(() => {
      se && Vt(se, k, p, d), ee && Ln(p, d, k, "updated");
    }, E);
  }, Me = (d, p, k, E, C, R, H) => {
    for (let D = 0; D < p.length; D++) {
      const P = d[D], I = p[D], ee = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        P.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (P.type === Ue || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !fs(P, I) || // - In the case of a component, it could contain anything.
        P.shapeFlag & 198) ? b(P.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          k
        )
      );
      W(
        P,
        I,
        ee,
        null,
        E,
        C,
        R,
        H,
        !0
      );
    }
  }, v = (d, p, k, E, C) => {
    if (p !== k) {
      if (p !== Xe)
        for (const R in p)
          !xs(R) && !(R in k) && o(
            d,
            R,
            p[R],
            null,
            C,
            E
          );
      for (const R in k) {
        if (xs(R)) continue;
        const H = k[R], D = p[R];
        H !== D && R !== "value" && o(d, R, D, H, C, E);
      }
      "value" in k && o(d, "value", p.value, k.value, C);
    }
  }, re = (d, p, k, E, C, R, H, D, P) => {
    const I = p.el = d ? d.el : a(""), ee = p.anchor = d ? d.anchor : a("");
    let { patchFlag: z, dynamicChildren: K, slotScopeIds: se } = p;
    se && (D = D ? D.concat(se) : se), d == null ? (n(I, k, E), n(ee, k, E), Se(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      p.children || [],
      k,
      ee,
      C,
      R,
      H,
      D,
      P
    )) : z > 0 && z & 64 && K && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    d.dynamicChildren ? (Me(
      d.dynamicChildren,
      K,
      k,
      C,
      R,
      H,
      D
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (p.key != null || C && p === C.subTree) && ic(
      d,
      p,
      !0
      /* shallow */
    )) : ue(
      d,
      p,
      k,
      ee,
      C,
      R,
      H,
      D,
      P
    );
  }, Pe = (d, p, k, E, C, R, H, D, P) => {
    p.slotScopeIds = D, d == null ? p.shapeFlag & 512 ? C.ctx.activate(
      p,
      k,
      E,
      H,
      P
    ) : te(
      p,
      k,
      E,
      C,
      R,
      H,
      P
    ) : et(d, p, P);
  }, te = (d, p, k, E, C, R, H) => {
    const D = d.component = Ch(
      d,
      E,
      C
    );
    if (jl(d) && (D.ctx.renderer = we), Ih(D, !1, H), D.asyncDep) {
      if (C && C.registerDep(D, fe, H), !d.el) {
        const P = D.subTree = Zt(Sn);
        le(null, P, p, k), d.placeholder = P.el;
      }
    } else
      fe(
        D,
        d,
        p,
        k,
        C,
        R,
        H
      );
  }, et = (d, p, k) => {
    const E = p.component = d.component;
    if (bh(d, p, k))
      if (E.asyncDep && !E.asyncResolved) {
        me(E, p, k);
        return;
      } else
        E.next = p, E.update();
    else
      p.el = d.el, E.vnode = p;
  }, fe = (d, p, k, E, C, R, H) => {
    const D = () => {
      if (d.isMounted) {
        let { next: z, bu: K, u: se, parent: ge, vnode: Ce } = d;
        {
          const h = rc(d);
          if (h) {
            z && (z.el = Ce.el, me(d, z, H)), h.asyncDep.then(() => {
              d.isUnmounted || D();
            });
            return;
          }
        }
        let he = z, st;
        On(d, !1), z ? (z.el = Ce.el, me(d, z, H)) : z = Ce, K && vi(K), (st = z.props && z.props.onVnodeBeforeUpdate) && Vt(st, ge, z, Ce), On(d, !0);
        const Le = Sa(d), $ = d.subTree;
        d.subTree = Le, W(
          $,
          Le,
          // parent may have changed if it's in a teleport
          b($.el),
          // anchor may have changed if it's in a fragment
          ot($),
          d,
          C,
          R
        ), z.el = Le.el, he === null && vh(d, Le.el), se && Lt(se, C), (st = z.props && z.props.onVnodeUpdated) && Lt(
          () => Vt(st, ge, z, Ce),
          C
        );
      } else {
        let z;
        const { el: K, props: se } = p, { bm: ge, m: Ce, parent: he, root: st, type: Le } = d, $ = Rs(p);
        On(d, !1), ge && vi(ge), !$ && (z = se && se.onVnodeBeforeMount) && Vt(z, he, p), On(d, !0);
        {
          st.ce && // @ts-expect-error _def is private
          st.ce._def.shadowRoot !== !1 && st.ce._injectChildStyle(Le);
          const h = d.subTree = Sa(d);
          W(
            null,
            h,
            k,
            E,
            d,
            C,
            R
          ), p.el = h.el;
        }
        if (Ce && Lt(Ce, C), !$ && (z = se && se.onVnodeMounted)) {
          const h = p;
          Lt(
            () => Vt(z, he, h),
            C
          );
        }
        (p.shapeFlag & 256 || he && Rs(he.vnode) && he.vnode.shapeFlag & 256) && d.a && Lt(d.a, C), d.isMounted = !0, p = k = E = null;
      }
    };
    d.scope.on();
    const P = d.effect = new wl(D);
    d.scope.off();
    const I = d.update = P.run.bind(P), ee = d.job = P.runIfDirty.bind(P);
    ee.i = d, ee.id = d.uid, P.scheduler = () => ko(ee), On(d, !0), I();
  }, me = (d, p, k) => {
    p.component = d;
    const E = d.vnode.props;
    d.vnode = p, d.next = null, sh(d, p.props, E, k), ah(d, p.children, k), un(), ma(d), fn();
  }, ue = (d, p, k, E, C, R, H, D, P = !1) => {
    const I = d && d.children, ee = d ? d.shapeFlag : 0, z = p.children, { patchFlag: K, shapeFlag: se } = p;
    if (K > 0) {
      if (K & 128) {
        Ze(
          I,
          z,
          k,
          E,
          C,
          R,
          H,
          D,
          P
        );
        return;
      } else if (K & 256) {
        nt(
          I,
          z,
          k,
          E,
          C,
          R,
          H,
          D,
          P
        );
        return;
      }
    }
    se & 8 ? (ee & 16 && tt(I, C, R), z !== I && f(k, z)) : ee & 16 ? se & 16 ? Ze(
      I,
      z,
      k,
      E,
      C,
      R,
      H,
      D,
      P
    ) : tt(I, C, R, !0) : (ee & 8 && f(k, ""), se & 16 && Se(
      z,
      k,
      E,
      C,
      R,
      H,
      D,
      P
    ));
  }, nt = (d, p, k, E, C, R, H, D, P) => {
    d = d || Yn, p = p || Yn;
    const I = d.length, ee = p.length, z = Math.min(I, ee);
    let K;
    for (K = 0; K < z; K++) {
      const se = p[K] = P ? yn(p[K]) : Yt(p[K]);
      W(
        d[K],
        se,
        k,
        null,
        C,
        R,
        H,
        D,
        P
      );
    }
    I > ee ? tt(
      d,
      C,
      R,
      !0,
      !1,
      z
    ) : Se(
      p,
      k,
      E,
      C,
      R,
      H,
      D,
      P,
      z
    );
  }, Ze = (d, p, k, E, C, R, H, D, P) => {
    let I = 0;
    const ee = p.length;
    let z = d.length - 1, K = ee - 1;
    for (; I <= z && I <= K; ) {
      const se = d[I], ge = p[I] = P ? yn(p[I]) : Yt(p[I]);
      if (fs(se, ge))
        W(
          se,
          ge,
          k,
          null,
          C,
          R,
          H,
          D,
          P
        );
      else
        break;
      I++;
    }
    for (; I <= z && I <= K; ) {
      const se = d[z], ge = p[K] = P ? yn(p[K]) : Yt(p[K]);
      if (fs(se, ge))
        W(
          se,
          ge,
          k,
          null,
          C,
          R,
          H,
          D,
          P
        );
      else
        break;
      z--, K--;
    }
    if (I > z) {
      if (I <= K) {
        const se = K + 1, ge = se < ee ? p[se].el : E;
        for (; I <= K; )
          W(
            null,
            p[I] = P ? yn(p[I]) : Yt(p[I]),
            k,
            ge,
            C,
            R,
            H,
            D,
            P
          ), I++;
      }
    } else if (I > K)
      for (; I <= z; )
        Qe(d[I], C, R, !0), I++;
    else {
      const se = I, ge = I, Ce = /* @__PURE__ */ new Map();
      for (I = ge; I <= K; I++) {
        const x = p[I] = P ? yn(p[I]) : Yt(p[I]);
        x.key != null && Ce.set(x.key, I);
      }
      let he, st = 0;
      const Le = K - ge + 1;
      let $ = !1, h = 0;
      const m = new Array(Le);
      for (I = 0; I < Le; I++) m[I] = 0;
      for (I = se; I <= z; I++) {
        const x = d[I];
        if (st >= Le) {
          Qe(x, C, R, !0);
          continue;
        }
        let F;
        if (x.key != null)
          F = Ce.get(x.key);
        else
          for (he = ge; he <= K; he++)
            if (m[he - ge] === 0 && fs(x, p[he])) {
              F = he;
              break;
            }
        F === void 0 ? Qe(x, C, R, !0) : (m[F - ge] = I + 1, F >= h ? h = F : $ = !0, W(
          x,
          p[F],
          k,
          null,
          C,
          R,
          H,
          D,
          P
        ), st++);
      }
      const A = $ ? fh(m) : Yn;
      for (he = A.length - 1, I = Le - 1; I >= 0; I--) {
        const x = ge + I, F = p[x], G = p[x + 1], Y = x + 1 < ee ? (
          // #13559, fallback to el placeholder for unresolved async component
          G.el || G.placeholder
        ) : E;
        m[I] === 0 ? W(
          null,
          F,
          k,
          Y,
          C,
          R,
          H,
          D,
          P
        ) : $ && (he < 0 || I !== A[he] ? Ae(F, k, Y, 2) : he--);
      }
    }
  }, Ae = (d, p, k, E, C = null) => {
    const { el: R, type: H, transition: D, children: P, shapeFlag: I } = d;
    if (I & 6) {
      Ae(d.component.subTree, p, k, E);
      return;
    }
    if (I & 128) {
      d.suspense.move(p, k, E);
      return;
    }
    if (I & 64) {
      H.move(d, p, k, we);
      return;
    }
    if (H === Ue) {
      n(R, p, k);
      for (let z = 0; z < P.length; z++)
        Ae(P[z], p, k, E);
      n(d.anchor, p, k);
      return;
    }
    if (H === ki) {
      ce(d, p, k);
      return;
    }
    if (E !== 2 && I & 1 && D)
      if (E === 0)
        D.beforeEnter(R), n(R, p, k), Lt(() => D.enter(R), C);
      else {
        const { leave: z, delayLeave: K, afterLeave: se } = D, ge = () => {
          d.ctx.isUnmounted ? i(R) : n(R, p, k);
        }, Ce = () => {
          z(R, () => {
            ge(), se && se();
          });
        };
        K ? K(R, ge, Ce) : Ce();
      }
    else
      n(R, p, k);
  }, Qe = (d, p, k, E = !1, C = !1) => {
    const {
      type: R,
      props: H,
      ref: D,
      children: P,
      dynamicChildren: I,
      shapeFlag: ee,
      patchFlag: z,
      dirs: K,
      cacheIndex: se
    } = d;
    if (z === -2 && (C = !1), D != null && (un(), Cs(D, null, k, d, !0), fn()), se != null && (p.renderCache[se] = void 0), ee & 256) {
      p.ctx.deactivate(d);
      return;
    }
    const ge = ee & 1 && K, Ce = !Rs(d);
    let he;
    if (Ce && (he = H && H.onVnodeBeforeUnmount) && Vt(he, p, d), ee & 6)
      He(d.component, k, E);
    else {
      if (ee & 128) {
        d.suspense.unmount(k, E);
        return;
      }
      ge && Ln(d, null, p, "beforeUnmount"), ee & 64 ? d.type.remove(
        d,
        p,
        k,
        we,
        E
      ) : I && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !I.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (R !== Ue || z > 0 && z & 64) ? tt(
        I,
        p,
        k,
        !1,
        !0
      ) : (R === Ue && z & 384 || !C && ee & 16) && tt(P, p, k), E && Ke(d);
    }
    (Ce && (he = H && H.onVnodeUnmounted) || ge) && Lt(() => {
      he && Vt(he, p, d), ge && Ln(d, null, p, "unmounted");
    }, k);
  }, Ke = (d) => {
    const { type: p, el: k, anchor: E, transition: C } = d;
    if (p === Ue) {
      ut(k, E);
      return;
    }
    if (p === ki) {
      q(d);
      return;
    }
    const R = () => {
      i(k), C && !C.persisted && C.afterLeave && C.afterLeave();
    };
    if (d.shapeFlag & 1 && C && !C.persisted) {
      const { leave: H, delayLeave: D } = C, P = () => H(k, R);
      D ? D(d.el, R, P) : P();
    } else
      R();
  }, ut = (d, p) => {
    let k;
    for (; d !== p; )
      k = g(d), i(d), d = k;
    i(p);
  }, He = (d, p, k) => {
    const {
      bum: E,
      scope: C,
      job: R,
      subTree: H,
      um: D,
      m: P,
      a: I,
      parent: ee,
      slots: { __: z }
    } = d;
    ka(P), ka(I), E && vi(E), ee && _e(z) && z.forEach((K) => {
      ee.renderCache[K] = void 0;
    }), C.stop(), R && (R.flags |= 8, Qe(H, d, p, k)), D && Lt(D, p), Lt(() => {
      d.isUnmounted = !0;
    }, p), p && p.pendingBranch && !p.isUnmounted && d.asyncDep && !d.asyncResolved && d.suspenseId === p.pendingId && (p.deps--, p.deps === 0 && p.resolve());
  }, tt = (d, p, k, E = !1, C = !1, R = 0) => {
    for (let H = R; H < d.length; H++)
      Qe(d[H], p, k, E, C);
  }, ot = (d) => {
    if (d.shapeFlag & 6)
      return ot(d.component.subTree);
    if (d.shapeFlag & 128)
      return d.suspense.next();
    const p = g(d.anchor || d.el), k = p && p[Mf];
    return k ? g(k) : p;
  };
  let Rt = !1;
  const N = (d, p, k) => {
    d == null ? p._vnode && Qe(p._vnode, null, null, !0) : W(
      p._vnode || null,
      d,
      p,
      null,
      null,
      null,
      k
    ), p._vnode = d, Rt || (Rt = !0, ma(), Ul(), Rt = !1);
  }, we = {
    p: W,
    um: Qe,
    m: Ae,
    r: Ke,
    mt: te,
    mc: Se,
    pc: ue,
    pbc: Me,
    n: ot,
    o: t
  };
  return {
    render: N,
    hydrate: void 0,
    createApp: eh(N)
  };
}
function Tr({ type: t, props: e }, s) {
  return s === "svg" && t === "foreignObject" || s === "mathml" && t === "annotation-xml" && e && e.encoding && e.encoding.includes("html") ? void 0 : s;
}
function On({ effect: t, job: e }, s) {
  s ? (t.flags |= 32, e.flags |= 4) : (t.flags &= -33, e.flags &= -5);
}
function uh(t, e) {
  return (!t || t && !t.pendingBranch) && e && !e.persisted;
}
function ic(t, e, s = !1) {
  const n = t.children, i = e.children;
  if (_e(n) && _e(i))
    for (let o = 0; o < n.length; o++) {
      const r = n[o];
      let a = i[o];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[o] = yn(i[o]), a.el = r.el), !s && a.patchFlag !== -2 && ic(r, a)), a.type === er && (a.el = r.el), a.type === Sn && !a.el && (a.el = r.el);
    }
}
function fh(t) {
  const e = t.slice(), s = [0];
  let n, i, o, r, a;
  const c = t.length;
  for (n = 0; n < c; n++) {
    const u = t[n];
    if (u !== 0) {
      if (i = s[s.length - 1], t[i] < u) {
        e[n] = i, s.push(n);
        continue;
      }
      for (o = 0, r = s.length - 1; o < r; )
        a = o + r >> 1, t[s[a]] < u ? o = a + 1 : r = a;
      u < t[s[o]] && (o > 0 && (e[n] = s[o - 1]), s[o] = n);
    }
  }
  for (o = s.length, r = s[o - 1]; o-- > 0; )
    s[o] = r, r = e[r];
  return s;
}
function rc(t) {
  const e = t.subTree.component;
  if (e)
    return e.asyncDep && !e.asyncResolved ? e : rc(e);
}
function ka(t) {
  if (t)
    for (let e = 0; e < t.length; e++)
      t[e].flags |= 8;
}
const hh = Symbol.for("v-scx"), dh = () => wi(hh);
function Nt(t, e, s) {
  return oc(t, e, s);
}
function oc(t, e, s = Xe) {
  const { immediate: n, deep: i, flush: o, once: r } = s, a = bt({}, s), c = e && n || !e && o !== "post";
  let u;
  if (Ds) {
    if (o === "sync") {
      const O = dh();
      u = O.__watcherHandles || (O.__watcherHandles = []);
    } else if (!c) {
      const O = () => {
      };
      return O.stop = Xt, O.resume = Xt, O.pause = Xt, O;
    }
  }
  const f = St;
  a.call = (O, M, W) => Jt(O, f, M, W);
  let b = !1;
  o === "post" ? a.scheduler = (O) => {
    Lt(O, f && f.suspense);
  } : o !== "sync" && (b = !0, a.scheduler = (O, M) => {
    M ? O() : ko(O);
  }), a.augmentJob = (O) => {
    e && (O.flags |= 4), b && (O.flags |= 2, f && (O.id = f.uid, O.i = f));
  };
  const g = Rf(t, e, a);
  return Ds && (u ? u.push(g) : c && g()), g;
}
function ph(t, e, s) {
  const n = this.proxy, i = ct(t) ? t.includes(".") ? ac(n, t) : () => n[t] : t.bind(n, n);
  let o;
  ve(e) ? o = e : (o = e.handler, s = e);
  const r = qs(this), a = oc(i, o.bind(n), s);
  return r(), a;
}
function ac(t, e) {
  const s = e.split(".");
  return () => {
    let n = t;
    for (let i = 0; i < s.length && n; i++)
      n = n[s[i]];
    return n;
  };
}
const gh = (t, e) => e === "modelValue" || e === "model-value" ? t.modelModifiers : t[`${e}Modifiers`] || t[`${wn(e)}Modifiers`] || t[`${xn(e)}Modifiers`];
function mh(t, e, ...s) {
  if (t.isUnmounted) return;
  const n = t.vnode.props || Xe;
  let i = s;
  const o = e.startsWith("update:"), r = o && gh(n, e.slice(7));
  r && (r.trim && (i = s.map((f) => ct(f) ? f.trim() : f)), r.number && (i = s.map(Hr)));
  let a, c = n[a = vr(e)] || // also try camelCase event handler (#2249)
  n[a = vr(wn(e))];
  !c && o && (c = n[a = vr(xn(e))]), c && Jt(
    c,
    t,
    6,
    i
  );
  const u = n[a + "Once"];
  if (u) {
    if (!t.emitted)
      t.emitted = {};
    else if (t.emitted[a])
      return;
    t.emitted[a] = !0, Jt(
      u,
      t,
      6,
      i
    );
  }
}
function lc(t, e, s = !1) {
  const n = e.emitsCache, i = n.get(t);
  if (i !== void 0)
    return i;
  const o = t.emits;
  let r = {}, a = !1;
  if (!ve(t)) {
    const c = (u) => {
      const f = lc(u, e, !0);
      f && (a = !0, bt(r, f));
    };
    !s && e.mixins.length && e.mixins.forEach(c), t.extends && c(t.extends), t.mixins && t.mixins.forEach(c);
  }
  return !o && !a ? (rt(t) && n.set(t, null), null) : (_e(o) ? o.forEach((c) => r[c] = null) : bt(r, o), rt(t) && n.set(t, r), r);
}
function $i(t, e) {
  return !t || !ji(e) ? !1 : (e = e.slice(2).replace(/Once$/, ""), je(t, e[0].toLowerCase() + e.slice(1)) || je(t, xn(e)) || je(t, e));
}
function Sa(t) {
  const {
    type: e,
    vnode: s,
    proxy: n,
    withProxy: i,
    propsOptions: [o],
    slots: r,
    attrs: a,
    emit: c,
    render: u,
    renderCache: f,
    props: b,
    data: g,
    setupState: O,
    ctx: M,
    inheritAttrs: W
  } = t, Ee = Ni(t);
  let le, ye;
  try {
    if (s.shapeFlag & 4) {
      const q = i || n, j = q;
      le = Yt(
        u.call(
          j,
          q,
          f,
          b,
          O,
          g,
          M
        )
      ), ye = a;
    } else {
      const q = e;
      le = Yt(
        q.length > 1 ? q(
          b,
          { attrs: a, slots: r, emit: c }
        ) : q(
          b,
          null
        )
      ), ye = e.props ? a : _h(a);
    }
  } catch (q) {
    Ls.length = 0, Zi(q, t, 1), le = Zt(Sn);
  }
  let ce = le;
  if (ye && W !== !1) {
    const q = Object.keys(ye), { shapeFlag: j } = ce;
    q.length && j & 7 && (o && q.some(fo) && (ye = yh(
      ye,
      o
    )), ce = ts(ce, ye, !1, !0));
  }
  return s.dirs && (ce = ts(ce, null, !1, !0), ce.dirs = ce.dirs ? ce.dirs.concat(s.dirs) : s.dirs), s.transition && So(ce, s.transition), le = ce, Ni(Ee), le;
}
const _h = (t) => {
  let e;
  for (const s in t)
    (s === "class" || s === "style" || ji(s)) && ((e || (e = {}))[s] = t[s]);
  return e;
}, yh = (t, e) => {
  const s = {};
  for (const n in t)
    (!fo(n) || !(n.slice(9) in e)) && (s[n] = t[n]);
  return s;
};
function bh(t, e, s) {
  const { props: n, children: i, component: o } = t, { props: r, children: a, patchFlag: c } = e, u = o.emitsOptions;
  if (e.dirs || e.transition)
    return !0;
  if (s && c >= 0) {
    if (c & 1024)
      return !0;
    if (c & 16)
      return n ? Aa(n, r, u) : !!r;
    if (c & 8) {
      const f = e.dynamicProps;
      for (let b = 0; b < f.length; b++) {
        const g = f[b];
        if (r[g] !== n[g] && !$i(u, g))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : n === r ? !1 : n ? r ? Aa(n, r, u) : !0 : !!r;
  return !1;
}
function Aa(t, e, s) {
  const n = Object.keys(e);
  if (n.length !== Object.keys(t).length)
    return !0;
  for (let i = 0; i < n.length; i++) {
    const o = n[i];
    if (e[o] !== t[o] && !$i(s, o))
      return !0;
  }
  return !1;
}
function vh({ vnode: t, parent: e }, s) {
  for (; e; ) {
    const n = e.subTree;
    if (n.suspense && n.suspense.activeBranch === t && (n.el = t.el), n === t)
      (t = e.vnode).el = s, e = e.parent;
    else
      break;
  }
}
const cc = (t) => t.__isSuspense;
function wh(t, e) {
  e && e.pendingBranch ? _e(t) ? e.effects.push(...t) : e.effects.push(t) : Of(t);
}
const Ue = Symbol.for("v-fgt"), er = Symbol.for("v-txt"), Sn = Symbol.for("v-cmt"), ki = Symbol.for("v-stc"), Ls = [];
let Ot = null;
function S(t = !1) {
  Ls.push(Ot = t ? null : []);
}
function kh() {
  Ls.pop(), Ot = Ls[Ls.length - 1] || null;
}
let Ns = 1;
function xa(t, e = !1) {
  Ns += t, t < 0 && Ot && e && (Ot.hasOnce = !0);
}
function uc(t) {
  return t.dynamicChildren = Ns > 0 ? Ot || Yn : null, kh(), Ns > 0 && Ot && Ot.push(t), t;
}
function T(t, e, s, n, i, o) {
  return uc(
    _(
      t,
      e,
      s,
      n,
      i,
      o,
      !0
    )
  );
}
function fc(t, e, s, n, i) {
  return uc(
    Zt(
      t,
      e,
      s,
      n,
      i,
      !0
    )
  );
}
function hc(t) {
  return t ? t.__v_isVNode === !0 : !1;
}
function fs(t, e) {
  return t.type === e.type && t.key === e.key;
}
const dc = ({ key: t }) => t ?? null, Si = ({
  ref: t,
  ref_key: e,
  ref_for: s
}) => (typeof t == "number" && (t = "" + t), t != null ? ct(t) || yt(t) || ve(t) ? { i: Dt, r: t, k: e, f: !!s } : t : null);
function _(t, e = null, s = null, n = 0, i = null, o = t === Ue ? 0 : 1, r = !1, a = !1) {
  const c = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t,
    props: e,
    key: e && dc(e),
    ref: e && Si(e),
    scopeId: ql,
    slotScopeIds: null,
    children: s,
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
    shapeFlag: o,
    patchFlag: n,
    dynamicProps: i,
    dynamicChildren: null,
    appContext: null,
    ctx: Dt
  };
  return a ? (To(c, s), o & 128 && t.normalize(c)) : s && (c.shapeFlag |= ct(s) ? 8 : 16), Ns > 0 && // avoid a block node from tracking itself
  !r && // has current parent block
  Ot && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (c.patchFlag > 0 || o & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  c.patchFlag !== 32 && Ot.push(c), c;
}
const Zt = Sh;
function Sh(t, e = null, s = null, n = 0, i = null, o = !1) {
  if ((!t || t === Kf) && (t = Sn), hc(t)) {
    const a = ts(
      t,
      e,
      !0
      /* mergeRef: true */
    );
    return s && To(a, s), Ns > 0 && !o && Ot && (a.shapeFlag & 6 ? Ot[Ot.indexOf(t)] = a : Ot.push(a)), a.patchFlag = -2, a;
  }
  if (Mh(t) && (t = t.__vccOpts), e) {
    e = Ah(e);
    let { class: a, style: c } = e;
    a && !ct(a) && (e.class = Be(a)), rt(c) && (wo(c) && !_e(c) && (c = bt({}, c)), e.style = ke(c));
  }
  const r = ct(t) ? 1 : cc(t) ? 128 : Pf(t) ? 64 : rt(t) ? 4 : ve(t) ? 2 : 0;
  return _(
    t,
    e,
    s,
    n,
    i,
    r,
    o,
    !0
  );
}
function Ah(t) {
  return t ? wo(t) || Jl(t) ? bt({}, t) : t : null;
}
function ts(t, e, s = !1, n = !1) {
  const { props: i, ref: o, patchFlag: r, children: a, transition: c } = t, u = e ? xh(i || {}, e) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: t.type,
    props: u,
    key: u && dc(u),
    ref: e && e.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      s && o ? _e(o) ? o.concat(Si(e)) : [o, Si(e)] : Si(e)
    ) : o,
    scopeId: t.scopeId,
    slotScopeIds: t.slotScopeIds,
    children: a,
    target: t.target,
    targetStart: t.targetStart,
    targetAnchor: t.targetAnchor,
    staticCount: t.staticCount,
    shapeFlag: t.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: e && t.type !== Ue ? r === -1 ? 16 : r | 16 : r,
    dynamicProps: t.dynamicProps,
    dynamicChildren: t.dynamicChildren,
    appContext: t.appContext,
    dirs: t.dirs,
    transition: c,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: t.component,
    suspense: t.suspense,
    ssContent: t.ssContent && ts(t.ssContent),
    ssFallback: t.ssFallback && ts(t.ssFallback),
    placeholder: t.placeholder,
    el: t.el,
    anchor: t.anchor,
    ctx: t.ctx,
    ce: t.ce
  };
  return c && n && So(
    f,
    c.clone(f)
  ), f;
}
function nn(t = " ", e = 0) {
  return Zt(er, null, t, e);
}
function Er(t, e) {
  const s = Zt(ki, null, t);
  return s.staticCount = e, s;
}
function J(t = "", e = !1) {
  return e ? (S(), fc(Sn, null, t)) : Zt(Sn, null, t);
}
function Yt(t) {
  return t == null || typeof t == "boolean" ? Zt(Sn) : _e(t) ? Zt(
    Ue,
    null,
    // #3666, avoid reference pollution when reusing vnode
    t.slice()
  ) : hc(t) ? yn(t) : Zt(er, null, String(t));
}
function yn(t) {
  return t.el === null && t.patchFlag !== -1 || t.memo ? t : ts(t);
}
function To(t, e) {
  let s = 0;
  const { shapeFlag: n } = t;
  if (e == null)
    e = null;
  else if (_e(e))
    s = 16;
  else if (typeof e == "object")
    if (n & 65) {
      const i = e.default;
      i && (i._c && (i._d = !1), To(t, i()), i._c && (i._d = !0));
      return;
    } else {
      s = 32;
      const i = e._;
      !i && !Jl(e) ? e._ctx = Dt : i === 3 && Dt && (Dt.slots._ === 1 ? e._ = 1 : (e._ = 2, t.patchFlag |= 1024));
    }
  else ve(e) ? (e = { default: e, _ctx: Dt }, s = 32) : (e = String(e), n & 64 ? (s = 16, e = [nn(e)]) : s = 8);
  t.children = e, t.shapeFlag |= s;
}
function xh(...t) {
  const e = {};
  for (let s = 0; s < t.length; s++) {
    const n = t[s];
    for (const i in n)
      if (i === "class")
        e.class !== n.class && (e.class = Be([e.class, n.class]));
      else if (i === "style")
        e.style = ke([e.style, n.style]);
      else if (ji(i)) {
        const o = e[i], r = n[i];
        r && o !== r && !(_e(o) && o.includes(r)) && (e[i] = o ? [].concat(o, r) : r);
      } else i !== "" && (e[i] = n[i]);
  }
  return e;
}
function Vt(t, e, s, n = null) {
  Jt(t, e, 7, [
    s,
    n
  ]);
}
const Th = Xl();
let Eh = 0;
function Ch(t, e, s) {
  const n = t.type, i = (e ? e.appContext : t.appContext) || Th, o = {
    uid: Eh++,
    vnode: t,
    type: n,
    parent: e,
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
    scope: new $u(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: e ? e.provides : Object.create(i.provides),
    ids: e ? e.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: ec(n, i),
    emitsOptions: lc(n, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Xe,
    // inheritAttrs
    inheritAttrs: n.inheritAttrs,
    // state
    ctx: Xe,
    data: Xe,
    props: Xe,
    attrs: Xe,
    slots: Xe,
    refs: Xe,
    setupState: Xe,
    setupContext: null,
    // suspense related
    suspense: s,
    suspenseId: s ? s.pendingId : 0,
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
  return o.ctx = { _: o }, o.root = e ? e.root : o, o.emit = mh.bind(null, o), t.ce && t.ce(o), o;
}
let St = null;
const Rh = () => St || Dt;
let Bi, Qr;
{
  const t = Gi(), e = (s, n) => {
    let i;
    return (i = t[s]) || (i = t[s] = []), i.push(n), (o) => {
      i.length > 1 ? i.forEach((r) => r(o)) : i[0](o);
    };
  };
  Bi = e(
    "__VUE_INSTANCE_SETTERS__",
    (s) => St = s
  ), Qr = e(
    "__VUE_SSR_SETTERS__",
    (s) => Ds = s
  );
}
const qs = (t) => {
  const e = St;
  return Bi(t), t.scope.on(), () => {
    t.scope.off(), Bi(e);
  };
}, Ta = () => {
  St && St.scope.off(), Bi(null);
};
function pc(t) {
  return t.vnode.shapeFlag & 4;
}
let Ds = !1;
function Ih(t, e = !1, s = !1) {
  e && Qr(e);
  const { props: n, children: i } = t.vnode, o = pc(t);
  nh(t, n, o, e), oh(t, i, s || e);
  const r = o ? Lh(t, e) : void 0;
  return e && Qr(!1), r;
}
function Lh(t, e) {
  const s = t.type;
  t.accessCache = /* @__PURE__ */ Object.create(null), t.proxy = new Proxy(t.ctx, Gf);
  const { setup: n } = s;
  if (n) {
    un();
    const i = t.setupContext = n.length > 1 ? Fh(t) : null, o = qs(t), r = Us(
      n,
      t,
      0,
      [
        t.props,
        i
      ]
    ), a = pl(r);
    if (fn(), o(), (a || t.sp) && !Rs(t) && Wl(t), a) {
      if (r.then(Ta, Ta), e)
        return r.then((c) => {
          Ea(t, c);
        }).catch((c) => {
          Zi(c, t, 0);
        });
      t.asyncDep = r;
    } else
      Ea(t, r);
  } else
    gc(t);
}
function Ea(t, e, s) {
  ve(e) ? t.type.__ssrInlineRender ? t.ssrRender = e : t.render = e : rt(e) && (t.setupState = Nl(e)), gc(t);
}
function gc(t, e, s) {
  const n = t.type;
  t.render || (t.render = n.render || Xt);
  {
    const i = qs(t);
    un();
    try {
      Yf(t);
    } finally {
      fn(), i();
    }
  }
}
const Oh = {
  get(t, e) {
    return _t(t, "get", ""), t[e];
  }
};
function Fh(t) {
  const e = (s) => {
    t.exposed = s || {};
  };
  return {
    attrs: new Proxy(t.attrs, Oh),
    slots: t.slots,
    emit: t.emit,
    expose: e
  };
}
function tr(t) {
  return t.exposed ? t.exposeProxy || (t.exposeProxy = new Proxy(Nl(wf(t.exposed)), {
    get(e, s) {
      if (s in e)
        return e[s];
      if (s in Is)
        return Is[s](t);
    },
    has(e, s) {
      return s in e || s in Is;
    }
  })) : t.proxy;
}
function Mh(t) {
  return ve(t) && "__vccOpts" in t;
}
const pe = (t, e) => Ef(t, e, Ds), Ph = "3.5.18";
/**
* @vue/runtime-dom v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Jr;
const Ca = typeof window < "u" && window.trustedTypes;
if (Ca)
  try {
    Jr = /* @__PURE__ */ Ca.createPolicy("vue", {
      createHTML: (t) => t
    });
  } catch {
  }
const mc = Jr ? (t) => Jr.createHTML(t) : (t) => t, Nh = "http://www.w3.org/2000/svg", Dh = "http://www.w3.org/1998/Math/MathML", rn = typeof document < "u" ? document : null, Ra = rn && /* @__PURE__ */ rn.createElement("template"), Bh = {
  insert: (t, e, s) => {
    e.insertBefore(t, s || null);
  },
  remove: (t) => {
    const e = t.parentNode;
    e && e.removeChild(t);
  },
  createElement: (t, e, s, n) => {
    const i = e === "svg" ? rn.createElementNS(Nh, t) : e === "mathml" ? rn.createElementNS(Dh, t) : s ? rn.createElement(t, { is: s }) : rn.createElement(t);
    return t === "select" && n && n.multiple != null && i.setAttribute("multiple", n.multiple), i;
  },
  createText: (t) => rn.createTextNode(t),
  createComment: (t) => rn.createComment(t),
  setText: (t, e) => {
    t.nodeValue = e;
  },
  setElementText: (t, e) => {
    t.textContent = e;
  },
  parentNode: (t) => t.parentNode,
  nextSibling: (t) => t.nextSibling,
  querySelector: (t) => rn.querySelector(t),
  setScopeId(t, e) {
    t.setAttribute(e, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(t, e, s, n, i, o) {
    const r = s ? s.previousSibling : e.lastChild;
    if (i && (i === o || i.nextSibling))
      for (; e.insertBefore(i.cloneNode(!0), s), !(i === o || !(i = i.nextSibling)); )
        ;
    else {
      Ra.innerHTML = mc(
        n === "svg" ? `<svg>${t}</svg>` : n === "mathml" ? `<math>${t}</math>` : t
      );
      const a = Ra.content;
      if (n === "svg" || n === "mathml") {
        const c = a.firstChild;
        for (; c.firstChild; )
          a.appendChild(c.firstChild);
        a.removeChild(c);
      }
      e.insertBefore(a, s);
    }
    return [
      // first
      r ? r.nextSibling : e.firstChild,
      // last
      s ? s.previousSibling : e.lastChild
    ];
  }
}, Uh = Symbol("_vtc");
function zh(t, e, s) {
  const n = t[Uh];
  n && (e = (e ? [e, ...n] : [...n]).join(" ")), e == null ? t.removeAttribute("class") : s ? t.setAttribute("class", e) : t.className = e;
}
const Ui = Symbol("_vod"), _c = Symbol("_vsh"), qh = {
  beforeMount(t, { value: e }, { transition: s }) {
    t[Ui] = t.style.display === "none" ? "" : t.style.display, s && e ? s.beforeEnter(t) : hs(t, e);
  },
  mounted(t, { value: e }, { transition: s }) {
    s && e && s.enter(t);
  },
  updated(t, { value: e, oldValue: s }, { transition: n }) {
    !e != !s && (n ? e ? (n.beforeEnter(t), hs(t, !0), n.enter(t)) : n.leave(t, () => {
      hs(t, !1);
    }) : hs(t, e));
  },
  beforeUnmount(t, { value: e }) {
    hs(t, e);
  }
};
function hs(t, e) {
  t.style.display = e ? t[Ui] : "none", t[_c] = !e;
}
const Hh = Symbol(""), Wh = /(^|;)\s*display\s*:/;
function jh(t, e, s) {
  const n = t.style, i = ct(s);
  let o = !1;
  if (s && !i) {
    if (e)
      if (ct(e))
        for (const r of e.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          s[a] == null && Ai(n, a, "");
        }
      else
        for (const r in e)
          s[r] == null && Ai(n, r, "");
    for (const r in s)
      r === "display" && (o = !0), Ai(n, r, s[r]);
  } else if (i) {
    if (e !== s) {
      const r = n[Hh];
      r && (s += ";" + r), n.cssText = s, o = Wh.test(s);
    }
  } else e && t.removeAttribute("style");
  Ui in t && (t[Ui] = o ? n.display : "", t[_c] && (n.display = "none"));
}
const Ia = /\s*!important$/;
function Ai(t, e, s) {
  if (_e(s))
    s.forEach((n) => Ai(t, e, n));
  else if (s == null && (s = ""), e.startsWith("--"))
    t.setProperty(e, s);
  else {
    const n = Vh(t, e);
    Ia.test(s) ? t.setProperty(
      xn(n),
      s.replace(Ia, ""),
      "important"
    ) : t[n] = s;
  }
}
const La = ["Webkit", "Moz", "ms"], Cr = {};
function Vh(t, e) {
  const s = Cr[e];
  if (s)
    return s;
  let n = wn(e);
  if (n !== "filter" && n in t)
    return Cr[e] = n;
  n = _l(n);
  for (let i = 0; i < La.length; i++) {
    const o = La[i] + n;
    if (o in t)
      return Cr[e] = o;
  }
  return e;
}
const Oa = "http://www.w3.org/1999/xlink";
function Fa(t, e, s, n, i, o = Ju(e)) {
  n && e.startsWith("xlink:") ? s == null ? t.removeAttributeNS(Oa, e.slice(6, e.length)) : t.setAttributeNS(Oa, e, s) : s == null || o && !yl(s) ? t.removeAttribute(e) : t.setAttribute(
    e,
    o ? "" : An(s) ? String(s) : s
  );
}
function Ma(t, e, s, n, i) {
  if (e === "innerHTML" || e === "textContent") {
    s != null && (t[e] = e === "innerHTML" ? mc(s) : s);
    return;
  }
  const o = t.tagName;
  if (e === "value" && o !== "PROGRESS" && // custom elements may use _value internally
  !o.includes("-")) {
    const a = o === "OPTION" ? t.getAttribute("value") || "" : t.value, c = s == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      t.type === "checkbox" ? "on" : ""
    ) : String(s);
    (a !== c || !("_value" in t)) && (t.value = c), s == null && t.removeAttribute(e), t._value = s;
    return;
  }
  let r = !1;
  if (s === "" || s == null) {
    const a = typeof t[e];
    a === "boolean" ? s = yl(s) : s == null && a === "string" ? (s = "", r = !0) : a === "number" && (s = 0, r = !0);
  }
  try {
    t[e] = s;
  } catch {
  }
  r && t.removeAttribute(i || e);
}
function Gn(t, e, s, n) {
  t.addEventListener(e, s, n);
}
function Kh(t, e, s, n) {
  t.removeEventListener(e, s, n);
}
const Pa = Symbol("_vei");
function Gh(t, e, s, n, i = null) {
  const o = t[Pa] || (t[Pa] = {}), r = o[e];
  if (n && r)
    r.value = n;
  else {
    const [a, c] = Yh(e);
    if (n) {
      const u = o[e] = Qh(
        n,
        i
      );
      Gn(t, a, u, c);
    } else r && (Kh(t, a, r, c), o[e] = void 0);
  }
}
const Na = /(?:Once|Passive|Capture)$/;
function Yh(t) {
  let e;
  if (Na.test(t)) {
    e = {};
    let n;
    for (; n = t.match(Na); )
      t = t.slice(0, t.length - n[0].length), e[n[0].toLowerCase()] = !0;
  }
  return [t[2] === ":" ? t.slice(3) : xn(t.slice(2)), e];
}
let Rr = 0;
const Xh = /* @__PURE__ */ Promise.resolve(), Zh = () => Rr || (Xh.then(() => Rr = 0), Rr = Date.now());
function Qh(t, e) {
  const s = (n) => {
    if (!n._vts)
      n._vts = Date.now();
    else if (n._vts <= s.attached)
      return;
    Jt(
      Jh(n, s.value),
      e,
      5,
      [n]
    );
  };
  return s.value = t, s.attached = Zh(), s;
}
function Jh(t, e) {
  if (_e(e)) {
    const s = t.stopImmediatePropagation;
    return t.stopImmediatePropagation = () => {
      s.call(t), t._stopped = !0;
    }, e.map(
      (n) => (i) => !i._stopped && n && n(i)
    );
  } else
    return e;
}
const Da = (t) => t.charCodeAt(0) === 111 && t.charCodeAt(1) === 110 && // lowercase letter
t.charCodeAt(2) > 96 && t.charCodeAt(2) < 123, $h = (t, e, s, n, i, o) => {
  const r = i === "svg";
  e === "class" ? zh(t, n, r) : e === "style" ? jh(t, s, n) : ji(e) ? fo(e) || Gh(t, e, s, n, o) : (e[0] === "." ? (e = e.slice(1), !0) : e[0] === "^" ? (e = e.slice(1), !1) : ed(t, e, n, r)) ? (Ma(t, e, n), !t.tagName.includes("-") && (e === "value" || e === "checked" || e === "selected") && Fa(t, e, n, r, o, e !== "value")) : /* #11081 force set props for possible async custom element */ t._isVueCE && (/[A-Z]/.test(e) || !ct(n)) ? Ma(t, wn(e), n, o, e) : (e === "true-value" ? t._trueValue = n : e === "false-value" && (t._falseValue = n), Fa(t, e, n, r));
};
function ed(t, e, s, n) {
  if (n)
    return !!(e === "innerHTML" || e === "textContent" || e in t && Da(e) && ve(s));
  if (e === "spellcheck" || e === "draggable" || e === "translate" || e === "autocorrect" || e === "form" || e === "list" && t.tagName === "INPUT" || e === "type" && t.tagName === "TEXTAREA")
    return !1;
  if (e === "width" || e === "height") {
    const i = t.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Da(e) && ct(s) ? !1 : e in t;
}
const Ba = (t) => {
  const e = t.props["onUpdate:modelValue"] || !1;
  return _e(e) ? (s) => vi(e, s) : e;
};
function td(t) {
  t.target.composing = !0;
}
function Ua(t) {
  const e = t.target;
  e.composing && (e.composing = !1, e.dispatchEvent(new Event("input")));
}
const Ir = Symbol("_assign"), Fn = {
  created(t, { modifiers: { lazy: e, trim: s, number: n } }, i) {
    t[Ir] = Ba(i);
    const o = n || i.props && i.props.type === "number";
    Gn(t, e ? "change" : "input", (r) => {
      if (r.target.composing) return;
      let a = t.value;
      s && (a = a.trim()), o && (a = Hr(a)), t[Ir](a);
    }), s && Gn(t, "change", () => {
      t.value = t.value.trim();
    }), e || (Gn(t, "compositionstart", td), Gn(t, "compositionend", Ua), Gn(t, "change", Ua));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(t, { value: e }) {
    t.value = e ?? "";
  },
  beforeUpdate(t, { value: e, oldValue: s, modifiers: { lazy: n, trim: i, number: o } }, r) {
    if (t[Ir] = Ba(r), t.composing) return;
    const a = (o || t.type === "number") && !/^0\d/.test(t.value) ? Hr(t.value) : t.value, c = e ?? "";
    a !== c && (document.activeElement === t && t.type !== "range" && (n && e === s || i && t.value.trim() === c) || (t.value = c));
  }
}, nd = ["ctrl", "shift", "alt", "meta"], sd = {
  stop: (t) => t.stopPropagation(),
  prevent: (t) => t.preventDefault(),
  self: (t) => t.target !== t.currentTarget,
  ctrl: (t) => !t.ctrlKey,
  shift: (t) => !t.shiftKey,
  alt: (t) => !t.altKey,
  meta: (t) => !t.metaKey,
  left: (t) => "button" in t && t.button !== 0,
  middle: (t) => "button" in t && t.button !== 1,
  right: (t) => "button" in t && t.button !== 2,
  exact: (t, e) => nd.some((s) => t[`${s}Key`] && !e.includes(s))
}, Pn = (t, e) => {
  const s = t._withMods || (t._withMods = {}), n = e.join(".");
  return s[n] || (s[n] = (i, ...o) => {
    for (let r = 0; r < e.length; r++) {
      const a = sd[e[r]];
      if (a && a(i, e)) return;
    }
    return t(i, ...o);
  });
}, id = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, xi = (t, e) => {
  const s = t._withKeys || (t._withKeys = {}), n = e.join(".");
  return s[n] || (s[n] = (i) => {
    if (!("key" in i))
      return;
    const o = xn(i.key);
    if (e.some(
      (r) => r === o || id[r] === o
    ))
      return t(i);
  });
}, rd = /* @__PURE__ */ bt({ patchProp: $h }, Bh);
let za;
function od() {
  return za || (za = lh(rd));
}
const ad = (...t) => {
  const e = od().createApp(...t), { mount: s } = e;
  return e.mount = (n) => {
    const i = cd(n);
    if (!i) return;
    const o = e._component;
    !ve(o) && !o.render && !o.template && (o.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const r = s(i, !1, ld(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), r;
  }, e;
};
function ld(t) {
  if (t instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && t instanceof MathMLElement)
    return "mathml";
}
function cd(t) {
  return ct(t) ? document.querySelector(t) : t;
}
const es = (t) => {
  const e = t.replace("#", ""), s = parseInt(e.substr(0, 2), 16), n = parseInt(e.substr(2, 2), 16), i = parseInt(e.substr(4, 2), 16);
  return (s * 299 + n * 587 + i * 114) / 1e3 < 128;
}, ud = (t, e) => {
  const s = t.replace("#", ""), n = parseInt(s.substr(0, 2), 16), i = parseInt(s.substr(2, 2), 16), o = parseInt(s.substr(4, 2), 16), r = es(t), a = r ? Math.min(255, n + e) : Math.max(0, n - e), c = r ? Math.min(255, i + e) : Math.max(0, i - e), u = r ? Math.min(255, o + e) : Math.max(0, o - e);
  return `#${a.toString(16).padStart(2, "0")}${c.toString(16).padStart(2, "0")}${u.toString(16).padStart(2, "0")}`;
}, ds = (t) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t), fd = (t) => {
  switch (t.type) {
    case "connection_error":
      return "Unable to connect. Please try again later.";
    case "auth_error":
      return "Authentication failed. Please refresh the page.";
    case "chat_error":
      return "Unable to send message. Please try again.";
    case "ai_config_missing":
      return "Chat service is currently unavailable.";
    default:
      return t.error || "Something went wrong. Please try again.";
  }
};
function Eo() {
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
var Bn = Eo();
function yc(t) {
  Bn = t;
}
var Os = { exec: () => null };
function Ve(t, e = "") {
  let s = typeof t == "string" ? t : t.source;
  const n = {
    replace: (i, o) => {
      let r = typeof o == "string" ? o : o.source;
      return r = r.replace(At.caret, "$1"), s = s.replace(i, r), n;
    },
    getRegex: () => new RegExp(s, e)
  };
  return n;
}
var At = {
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
  listItemRegex: (t) => new RegExp(`^( {0,3}${t})((?:[	 ][^\\n]*)?(?:\\n|$))`),
  nextBulletRegex: (t) => new RegExp(`^ {0,${Math.min(3, t - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),
  hrRegex: (t) => new RegExp(`^ {0,${Math.min(3, t - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),
  fencesBeginRegex: (t) => new RegExp(`^ {0,${Math.min(3, t - 1)}}(?:\`\`\`|~~~)`),
  headingBeginRegex: (t) => new RegExp(`^ {0,${Math.min(3, t - 1)}}#`),
  htmlBeginRegex: (t) => new RegExp(`^ {0,${Math.min(3, t - 1)}}<(?:[a-z].*>|!--)`, "i")
}, hd = /^(?:[ \t]*(?:\n|$))+/, dd = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, pd = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, Hs = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, gd = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Co = /(?:[*+-]|\d{1,9}[.)])/, bc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, vc = Ve(bc).replace(/bull/g, Co).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), md = Ve(bc).replace(/bull/g, Co).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Ro = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, _d = /^[^\n]+/, Io = /(?!\s*\])(?:\\.|[^\[\]\\])+/, yd = Ve(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Io).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), bd = Ve(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Co).getRegex(), nr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Lo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, vd = Ve(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Lo).replace("tag", nr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), wc = Ve(Ro).replace("hr", Hs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", nr).getRegex(), wd = Ve(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", wc).getRegex(), Oo = {
  blockquote: wd,
  code: dd,
  def: yd,
  fences: pd,
  heading: gd,
  hr: Hs,
  html: vd,
  lheading: vc,
  list: bd,
  newline: hd,
  paragraph: wc,
  table: Os,
  text: _d
}, qa = Ve(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", Hs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", nr).getRegex(), kd = {
  ...Oo,
  lheading: md,
  table: qa,
  paragraph: Ve(Ro).replace("hr", Hs).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", qa).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", nr).getRegex()
}, Sd = {
  ...Oo,
  html: Ve(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Lo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: Os,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: Ve(Ro).replace("hr", Hs).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", vc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Ad = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, xd = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, kc = /^( {2,}|\\)\n(?!\s*$)/, Td = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, sr = /[\p{P}\p{S}]/u, Fo = /[\s\p{P}\p{S}]/u, Sc = /[^\s\p{P}\p{S}]/u, Ed = Ve(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Fo).getRegex(), Ac = /(?!~)[\p{P}\p{S}]/u, Cd = /(?!~)[\s\p{P}\p{S}]/u, Rd = /(?:[^\s\p{P}\p{S}]|~)/u, Id = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, xc = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Ld = Ve(xc, "u").replace(/punct/g, sr).getRegex(), Od = Ve(xc, "u").replace(/punct/g, Ac).getRegex(), Tc = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Fd = Ve(Tc, "gu").replace(/notPunctSpace/g, Sc).replace(/punctSpace/g, Fo).replace(/punct/g, sr).getRegex(), Md = Ve(Tc, "gu").replace(/notPunctSpace/g, Rd).replace(/punctSpace/g, Cd).replace(/punct/g, Ac).getRegex(), Pd = Ve(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Sc).replace(/punctSpace/g, Fo).replace(/punct/g, sr).getRegex(), Nd = Ve(/\\(punct)/, "gu").replace(/punct/g, sr).getRegex(), Dd = Ve(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Bd = Ve(Lo).replace("(?:-->|$)", "-->").getRegex(), Ud = Ve(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Bd).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), zi = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, zd = Ve(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", zi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Ec = Ve(/^!?\[(label)\]\[(ref)\]/).replace("label", zi).replace("ref", Io).getRegex(), Cc = Ve(/^!?\[(ref)\](?:\[\])?/).replace("ref", Io).getRegex(), qd = Ve("reflink|nolink(?!\\()", "g").replace("reflink", Ec).replace("nolink", Cc).getRegex(), Mo = {
  _backpedal: Os,
  // only used for GFM url
  anyPunctuation: Nd,
  autolink: Dd,
  blockSkip: Id,
  br: kc,
  code: xd,
  del: Os,
  emStrongLDelim: Ld,
  emStrongRDelimAst: Fd,
  emStrongRDelimUnd: Pd,
  escape: Ad,
  link: zd,
  nolink: Cc,
  punctuation: Ed,
  reflink: Ec,
  reflinkSearch: qd,
  tag: Ud,
  text: Td,
  url: Os
}, Hd = {
  ...Mo,
  link: Ve(/^!?\[(label)\]\((.*?)\)/).replace("label", zi).getRegex(),
  reflink: Ve(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", zi).getRegex()
}, $r = {
  ...Mo,
  emStrongRDelimAst: Md,
  emStrongLDelim: Od,
  url: Ve(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Wd = {
  ...$r,
  br: Ve(kc).replace("{2,}", "*").getRegex(),
  text: Ve($r.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, gi = {
  normal: Oo,
  gfm: kd,
  pedantic: Sd
}, ps = {
  normal: Mo,
  gfm: $r,
  breaks: Wd,
  pedantic: Hd
}, jd = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, Ha = (t) => jd[t];
function Kt(t, e) {
  if (e) {
    if (At.escapeTest.test(t))
      return t.replace(At.escapeReplace, Ha);
  } else if (At.escapeTestNoEncode.test(t))
    return t.replace(At.escapeReplaceNoEncode, Ha);
  return t;
}
function Wa(t) {
  try {
    t = encodeURI(t).replace(At.percentDecode, "%");
  } catch {
    return null;
  }
  return t;
}
function ja(t, e) {
  var o;
  const s = t.replace(At.findPipe, (r, a, c) => {
    let u = !1, f = a;
    for (; --f >= 0 && c[f] === "\\"; ) u = !u;
    return u ? "|" : " |";
  }), n = s.split(At.splitPipe);
  let i = 0;
  if (n[0].trim() || n.shift(), n.length > 0 && !((o = n.at(-1)) != null && o.trim()) && n.pop(), e)
    if (n.length > e)
      n.splice(e);
    else
      for (; n.length < e; ) n.push("");
  for (; i < n.length; i++)
    n[i] = n[i].trim().replace(At.slashPipe, "|");
  return n;
}
function gs(t, e, s) {
  const n = t.length;
  if (n === 0)
    return "";
  let i = 0;
  for (; i < n && t.charAt(n - i - 1) === e; )
    i++;
  return t.slice(0, n - i);
}
function Vd(t, e) {
  if (t.indexOf(e[1]) === -1)
    return -1;
  let s = 0;
  for (let n = 0; n < t.length; n++)
    if (t[n] === "\\")
      n++;
    else if (t[n] === e[0])
      s++;
    else if (t[n] === e[1] && (s--, s < 0))
      return n;
  return s > 0 ? -2 : -1;
}
function Va(t, e, s, n, i) {
  const o = e.href, r = e.title || null, a = t[1].replace(i.other.outputLinkReplace, "$1");
  n.state.inLink = !0;
  const c = {
    type: t[0].charAt(0) === "!" ? "image" : "link",
    raw: s,
    href: o,
    title: r,
    text: a,
    tokens: n.inlineTokens(a)
  };
  return n.state.inLink = !1, c;
}
function Kd(t, e, s) {
  const n = t.match(s.other.indentCodeCompensation);
  if (n === null)
    return e;
  const i = n[1];
  return e.split(`
`).map((o) => {
    const r = o.match(s.other.beginningSpace);
    if (r === null)
      return o;
    const [a] = r;
    return a.length >= i.length ? o.slice(i.length) : o;
  }).join(`
`);
}
var qi = class {
  // set by the lexer
  constructor(t) {
    Ye(this, "options");
    Ye(this, "rules");
    // set by the lexer
    Ye(this, "lexer");
    this.options = t || Bn;
  }
  space(t) {
    const e = this.rules.block.newline.exec(t);
    if (e && e[0].length > 0)
      return {
        type: "space",
        raw: e[0]
      };
  }
  code(t) {
    const e = this.rules.block.code.exec(t);
    if (e) {
      const s = e[0].replace(this.rules.other.codeRemoveIndent, "");
      return {
        type: "code",
        raw: e[0],
        codeBlockStyle: "indented",
        text: this.options.pedantic ? s : gs(s, `
`)
      };
    }
  }
  fences(t) {
    const e = this.rules.block.fences.exec(t);
    if (e) {
      const s = e[0], n = Kd(s, e[3] || "", this.rules);
      return {
        type: "code",
        raw: s,
        lang: e[2] ? e[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : e[2],
        text: n
      };
    }
  }
  heading(t) {
    const e = this.rules.block.heading.exec(t);
    if (e) {
      let s = e[2].trim();
      if (this.rules.other.endingHash.test(s)) {
        const n = gs(s, "#");
        (this.options.pedantic || !n || this.rules.other.endingSpaceChar.test(n)) && (s = n.trim());
      }
      return {
        type: "heading",
        raw: e[0],
        depth: e[1].length,
        text: s,
        tokens: this.lexer.inline(s)
      };
    }
  }
  hr(t) {
    const e = this.rules.block.hr.exec(t);
    if (e)
      return {
        type: "hr",
        raw: gs(e[0], `
`)
      };
  }
  blockquote(t) {
    const e = this.rules.block.blockquote.exec(t);
    if (e) {
      let s = gs(e[0], `
`).split(`
`), n = "", i = "";
      const o = [];
      for (; s.length > 0; ) {
        let r = !1;
        const a = [];
        let c;
        for (c = 0; c < s.length; c++)
          if (this.rules.other.blockquoteStart.test(s[c]))
            a.push(s[c]), r = !0;
          else if (!r)
            a.push(s[c]);
          else
            break;
        s = s.slice(c);
        const u = a.join(`
`), f = u.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
        n = n ? `${n}
${u}` : u, i = i ? `${i}
${f}` : f;
        const b = this.lexer.state.top;
        if (this.lexer.state.top = !0, this.lexer.blockTokens(f, o, !0), this.lexer.state.top = b, s.length === 0)
          break;
        const g = o.at(-1);
        if ((g == null ? void 0 : g.type) === "code")
          break;
        if ((g == null ? void 0 : g.type) === "blockquote") {
          const O = g, M = O.raw + `
` + s.join(`
`), W = this.blockquote(M);
          o[o.length - 1] = W, n = n.substring(0, n.length - O.raw.length) + W.raw, i = i.substring(0, i.length - O.text.length) + W.text;
          break;
        } else if ((g == null ? void 0 : g.type) === "list") {
          const O = g, M = O.raw + `
` + s.join(`
`), W = this.list(M);
          o[o.length - 1] = W, n = n.substring(0, n.length - g.raw.length) + W.raw, i = i.substring(0, i.length - O.raw.length) + W.raw, s = M.substring(o.at(-1).raw.length).split(`
`);
          continue;
        }
      }
      return {
        type: "blockquote",
        raw: n,
        tokens: o,
        text: i
      };
    }
  }
  list(t) {
    let e = this.rules.block.list.exec(t);
    if (e) {
      let s = e[1].trim();
      const n = s.length > 1, i = {
        type: "list",
        raw: "",
        ordered: n,
        start: n ? +s.slice(0, -1) : "",
        loose: !1,
        items: []
      };
      s = n ? `\\d{1,9}\\${s.slice(-1)}` : `\\${s}`, this.options.pedantic && (s = n ? s : "[*+-]");
      const o = this.rules.other.listItemRegex(s);
      let r = !1;
      for (; t; ) {
        let c = !1, u = "", f = "";
        if (!(e = o.exec(t)) || this.rules.block.hr.test(t))
          break;
        u = e[0], t = t.substring(u.length);
        let b = e[2].split(`
`, 1)[0].replace(this.rules.other.listReplaceTabs, (le) => " ".repeat(3 * le.length)), g = t.split(`
`, 1)[0], O = !b.trim(), M = 0;
        if (this.options.pedantic ? (M = 2, f = b.trimStart()) : O ? M = e[1].length + 1 : (M = e[2].search(this.rules.other.nonSpaceChar), M = M > 4 ? 1 : M, f = b.slice(M), M += e[1].length), O && this.rules.other.blankLine.test(g) && (u += g + `
`, t = t.substring(g.length + 1), c = !0), !c) {
          const le = this.rules.other.nextBulletRegex(M), ye = this.rules.other.hrRegex(M), ce = this.rules.other.fencesBeginRegex(M), q = this.rules.other.headingBeginRegex(M), j = this.rules.other.htmlBeginRegex(M);
          for (; t; ) {
            const U = t.split(`
`, 1)[0];
            let V;
            if (g = U, this.options.pedantic ? (g = g.replace(this.rules.other.listReplaceNesting, "  "), V = g) : V = g.replace(this.rules.other.tabCharGlobal, "    "), ce.test(g) || q.test(g) || j.test(g) || le.test(g) || ye.test(g))
              break;
            if (V.search(this.rules.other.nonSpaceChar) >= M || !g.trim())
              f += `
` + V.slice(M);
            else {
              if (O || b.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || ce.test(b) || q.test(b) || ye.test(b))
                break;
              f += `
` + g;
            }
            !O && !g.trim() && (O = !0), u += U + `
`, t = t.substring(U.length + 1), b = V.slice(M);
          }
        }
        i.loose || (r ? i.loose = !0 : this.rules.other.doubleBlankLine.test(u) && (r = !0));
        let W = null, Ee;
        this.options.gfm && (W = this.rules.other.listIsTask.exec(f), W && (Ee = W[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: u,
          task: !!W,
          checked: Ee,
          loose: !1,
          text: f,
          tokens: []
        }), i.raw += u;
      }
      const a = i.items.at(-1);
      if (a)
        a.raw = a.raw.trimEnd(), a.text = a.text.trimEnd();
      else
        return;
      i.raw = i.raw.trimEnd();
      for (let c = 0; c < i.items.length; c++)
        if (this.lexer.state.top = !1, i.items[c].tokens = this.lexer.blockTokens(i.items[c].text, []), !i.loose) {
          const u = i.items[c].tokens.filter((b) => b.type === "space"), f = u.length > 0 && u.some((b) => this.rules.other.anyLine.test(b.raw));
          i.loose = f;
        }
      if (i.loose)
        for (let c = 0; c < i.items.length; c++)
          i.items[c].loose = !0;
      return i;
    }
  }
  html(t) {
    const e = this.rules.block.html.exec(t);
    if (e)
      return {
        type: "html",
        block: !0,
        raw: e[0],
        pre: e[1] === "pre" || e[1] === "script" || e[1] === "style",
        text: e[0]
      };
  }
  def(t) {
    const e = this.rules.block.def.exec(t);
    if (e) {
      const s = e[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), n = e[2] ? e[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = e[3] ? e[3].substring(1, e[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : e[3];
      return {
        type: "def",
        tag: s,
        raw: e[0],
        href: n,
        title: i
      };
    }
  }
  table(t) {
    var r;
    const e = this.rules.block.table.exec(t);
    if (!e || !this.rules.other.tableDelimiter.test(e[2]))
      return;
    const s = ja(e[1]), n = e[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = (r = e[3]) != null && r.trim() ? e[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], o = {
      type: "table",
      raw: e[0],
      header: [],
      align: [],
      rows: []
    };
    if (s.length === n.length) {
      for (const a of n)
        this.rules.other.tableAlignRight.test(a) ? o.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? o.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? o.align.push("left") : o.align.push(null);
      for (let a = 0; a < s.length; a++)
        o.header.push({
          text: s[a],
          tokens: this.lexer.inline(s[a]),
          header: !0,
          align: o.align[a]
        });
      for (const a of i)
        o.rows.push(ja(a, o.header.length).map((c, u) => ({
          text: c,
          tokens: this.lexer.inline(c),
          header: !1,
          align: o.align[u]
        })));
      return o;
    }
  }
  lheading(t) {
    const e = this.rules.block.lheading.exec(t);
    if (e)
      return {
        type: "heading",
        raw: e[0],
        depth: e[2].charAt(0) === "=" ? 1 : 2,
        text: e[1],
        tokens: this.lexer.inline(e[1])
      };
  }
  paragraph(t) {
    const e = this.rules.block.paragraph.exec(t);
    if (e) {
      const s = e[1].charAt(e[1].length - 1) === `
` ? e[1].slice(0, -1) : e[1];
      return {
        type: "paragraph",
        raw: e[0],
        text: s,
        tokens: this.lexer.inline(s)
      };
    }
  }
  text(t) {
    const e = this.rules.block.text.exec(t);
    if (e)
      return {
        type: "text",
        raw: e[0],
        text: e[0],
        tokens: this.lexer.inline(e[0])
      };
  }
  escape(t) {
    const e = this.rules.inline.escape.exec(t);
    if (e)
      return {
        type: "escape",
        raw: e[0],
        text: e[1]
      };
  }
  tag(t) {
    const e = this.rules.inline.tag.exec(t);
    if (e)
      return !this.lexer.state.inLink && this.rules.other.startATag.test(e[0]) ? this.lexer.state.inLink = !0 : this.lexer.state.inLink && this.rules.other.endATag.test(e[0]) && (this.lexer.state.inLink = !1), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(e[0]) ? this.lexer.state.inRawBlock = !0 : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(e[0]) && (this.lexer.state.inRawBlock = !1), {
        type: "html",
        raw: e[0],
        inLink: this.lexer.state.inLink,
        inRawBlock: this.lexer.state.inRawBlock,
        block: !1,
        text: e[0]
      };
  }
  link(t) {
    const e = this.rules.inline.link.exec(t);
    if (e) {
      const s = e[2].trim();
      if (!this.options.pedantic && this.rules.other.startAngleBracket.test(s)) {
        if (!this.rules.other.endAngleBracket.test(s))
          return;
        const o = gs(s.slice(0, -1), "\\");
        if ((s.length - o.length) % 2 === 0)
          return;
      } else {
        const o = Vd(e[2], "()");
        if (o === -2)
          return;
        if (o > -1) {
          const a = (e[0].indexOf("!") === 0 ? 5 : 4) + e[1].length + o;
          e[2] = e[2].substring(0, o), e[0] = e[0].substring(0, a).trim(), e[3] = "";
        }
      }
      let n = e[2], i = "";
      if (this.options.pedantic) {
        const o = this.rules.other.pedanticHrefTitle.exec(n);
        o && (n = o[1], i = o[3]);
      } else
        i = e[3] ? e[3].slice(1, -1) : "";
      return n = n.trim(), this.rules.other.startAngleBracket.test(n) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(s) ? n = n.slice(1) : n = n.slice(1, -1)), Va(e, {
        href: n && n.replace(this.rules.inline.anyPunctuation, "$1"),
        title: i && i.replace(this.rules.inline.anyPunctuation, "$1")
      }, e[0], this.lexer, this.rules);
    }
  }
  reflink(t, e) {
    let s;
    if ((s = this.rules.inline.reflink.exec(t)) || (s = this.rules.inline.nolink.exec(t))) {
      const n = (s[2] || s[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = e[n.toLowerCase()];
      if (!i) {
        const o = s[0].charAt(0);
        return {
          type: "text",
          raw: o,
          text: o
        };
      }
      return Va(s, i, s[0], this.lexer, this.rules);
    }
  }
  emStrong(t, e, s = "") {
    let n = this.rules.inline.emStrongLDelim.exec(t);
    if (!n || n[3] && s.match(this.rules.other.unicodeAlphaNumeric)) return;
    if (!(n[1] || n[2] || "") || !s || this.rules.inline.punctuation.exec(s)) {
      const o = [...n[0]].length - 1;
      let r, a, c = o, u = 0;
      const f = n[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
      for (f.lastIndex = 0, e = e.slice(-1 * t.length + o); (n = f.exec(e)) != null; ) {
        if (r = n[1] || n[2] || n[3] || n[4] || n[5] || n[6], !r) continue;
        if (a = [...r].length, n[3] || n[4]) {
          c += a;
          continue;
        } else if ((n[5] || n[6]) && o % 3 && !((o + a) % 3)) {
          u += a;
          continue;
        }
        if (c -= a, c > 0) continue;
        a = Math.min(a, a + c + u);
        const b = [...n[0]][0].length, g = t.slice(0, o + n.index + b + a);
        if (Math.min(o, a) % 2) {
          const M = g.slice(1, -1);
          return {
            type: "em",
            raw: g,
            text: M,
            tokens: this.lexer.inlineTokens(M)
          };
        }
        const O = g.slice(2, -2);
        return {
          type: "strong",
          raw: g,
          text: O,
          tokens: this.lexer.inlineTokens(O)
        };
      }
    }
  }
  codespan(t) {
    const e = this.rules.inline.code.exec(t);
    if (e) {
      let s = e[2].replace(this.rules.other.newLineCharGlobal, " ");
      const n = this.rules.other.nonSpaceChar.test(s), i = this.rules.other.startingSpaceChar.test(s) && this.rules.other.endingSpaceChar.test(s);
      return n && i && (s = s.substring(1, s.length - 1)), {
        type: "codespan",
        raw: e[0],
        text: s
      };
    }
  }
  br(t) {
    const e = this.rules.inline.br.exec(t);
    if (e)
      return {
        type: "br",
        raw: e[0]
      };
  }
  del(t) {
    const e = this.rules.inline.del.exec(t);
    if (e)
      return {
        type: "del",
        raw: e[0],
        text: e[2],
        tokens: this.lexer.inlineTokens(e[2])
      };
  }
  autolink(t) {
    const e = this.rules.inline.autolink.exec(t);
    if (e) {
      let s, n;
      return e[2] === "@" ? (s = e[1], n = "mailto:" + s) : (s = e[1], n = s), {
        type: "link",
        raw: e[0],
        text: s,
        href: n,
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
  url(t) {
    var s;
    let e;
    if (e = this.rules.inline.url.exec(t)) {
      let n, i;
      if (e[2] === "@")
        n = e[0], i = "mailto:" + n;
      else {
        let o;
        do
          o = e[0], e[0] = ((s = this.rules.inline._backpedal.exec(e[0])) == null ? void 0 : s[0]) ?? "";
        while (o !== e[0]);
        n = e[0], e[1] === "www." ? i = "http://" + e[0] : i = e[0];
      }
      return {
        type: "link",
        raw: e[0],
        text: n,
        href: i,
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
  inlineText(t) {
    const e = this.rules.inline.text.exec(t);
    if (e) {
      const s = this.lexer.state.inRawBlock;
      return {
        type: "text",
        raw: e[0],
        text: e[0],
        escaped: s
      };
    }
  }
}, ln = class eo {
  constructor(e) {
    Ye(this, "tokens");
    Ye(this, "options");
    Ye(this, "state");
    Ye(this, "tokenizer");
    Ye(this, "inlineQueue");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || Bn, this.options.tokenizer = this.options.tokenizer || new qi(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const s = {
      other: At,
      block: gi.normal,
      inline: ps.normal
    };
    this.options.pedantic ? (s.block = gi.pedantic, s.inline = ps.pedantic) : this.options.gfm && (s.block = gi.gfm, this.options.breaks ? s.inline = ps.breaks : s.inline = ps.gfm), this.tokenizer.rules = s;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: gi,
      inline: ps
    };
  }
  /**
   * Static Lex Method
   */
  static lex(e, s) {
    return new eo(s).lex(e);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(e, s) {
    return new eo(s).inlineTokens(e);
  }
  /**
   * Preprocessing
   */
  lex(e) {
    e = e.replace(At.carriageReturn, `
`), this.blockTokens(e, this.tokens);
    for (let s = 0; s < this.inlineQueue.length; s++) {
      const n = this.inlineQueue[s];
      this.inlineTokens(n.src, n.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(e, s = [], n = !1) {
    var i, o, r;
    for (this.options.pedantic && (e = e.replace(At.tabCharGlobal, "    ").replace(At.spaceLine, "")); e; ) {
      let a;
      if ((o = (i = this.options.extensions) == null ? void 0 : i.block) != null && o.some((u) => (a = u.call({ lexer: this }, e, s)) ? (e = e.substring(a.raw.length), s.push(a), !0) : !1))
        continue;
      if (a = this.tokenizer.space(e)) {
        e = e.substring(a.raw.length);
        const u = s.at(-1);
        a.raw.length === 1 && u !== void 0 ? u.raw += `
` : s.push(a);
        continue;
      }
      if (a = this.tokenizer.code(e)) {
        e = e.substring(a.raw.length);
        const u = s.at(-1);
        (u == null ? void 0 : u.type) === "paragraph" || (u == null ? void 0 : u.type) === "text" ? (u.raw += `
` + a.raw, u.text += `
` + a.text, this.inlineQueue.at(-1).src = u.text) : s.push(a);
        continue;
      }
      if (a = this.tokenizer.fences(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      if (a = this.tokenizer.heading(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      if (a = this.tokenizer.hr(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      if (a = this.tokenizer.blockquote(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      if (a = this.tokenizer.list(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      if (a = this.tokenizer.html(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      if (a = this.tokenizer.def(e)) {
        e = e.substring(a.raw.length);
        const u = s.at(-1);
        (u == null ? void 0 : u.type) === "paragraph" || (u == null ? void 0 : u.type) === "text" ? (u.raw += `
` + a.raw, u.text += `
` + a.raw, this.inlineQueue.at(-1).src = u.text) : this.tokens.links[a.tag] || (this.tokens.links[a.tag] = {
          href: a.href,
          title: a.title
        });
        continue;
      }
      if (a = this.tokenizer.table(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      if (a = this.tokenizer.lheading(e)) {
        e = e.substring(a.raw.length), s.push(a);
        continue;
      }
      let c = e;
      if ((r = this.options.extensions) != null && r.startBlock) {
        let u = 1 / 0;
        const f = e.slice(1);
        let b;
        this.options.extensions.startBlock.forEach((g) => {
          b = g.call({ lexer: this }, f), typeof b == "number" && b >= 0 && (u = Math.min(u, b));
        }), u < 1 / 0 && u >= 0 && (c = e.substring(0, u + 1));
      }
      if (this.state.top && (a = this.tokenizer.paragraph(c))) {
        const u = s.at(-1);
        n && (u == null ? void 0 : u.type) === "paragraph" ? (u.raw += `
` + a.raw, u.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text) : s.push(a), n = c.length !== e.length, e = e.substring(a.raw.length);
        continue;
      }
      if (a = this.tokenizer.text(e)) {
        e = e.substring(a.raw.length);
        const u = s.at(-1);
        (u == null ? void 0 : u.type) === "text" ? (u.raw += `
` + a.raw, u.text += `
` + a.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = u.text) : s.push(a);
        continue;
      }
      if (e) {
        const u = "Infinite loop on byte: " + e.charCodeAt(0);
        if (this.options.silent) {
          console.error(u);
          break;
        } else
          throw new Error(u);
      }
    }
    return this.state.top = !0, s;
  }
  inline(e, s = []) {
    return this.inlineQueue.push({ src: e, tokens: s }), s;
  }
  /**
   * Lexing/Compiling
   */
  inlineTokens(e, s = []) {
    var a, c, u;
    let n = e, i = null;
    if (this.tokens.links) {
      const f = Object.keys(this.tokens.links);
      if (f.length > 0)
        for (; (i = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null; )
          f.includes(i[0].slice(i[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
    }
    for (; (i = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null; )
      n = n.slice(0, i.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
    for (; (i = this.tokenizer.rules.inline.blockSkip.exec(n)) != null; )
      n = n.slice(0, i.index) + "[" + "a".repeat(i[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
    let o = !1, r = "";
    for (; e; ) {
      o || (r = ""), o = !1;
      let f;
      if ((c = (a = this.options.extensions) == null ? void 0 : a.inline) != null && c.some((g) => (f = g.call({ lexer: this }, e, s)) ? (e = e.substring(f.raw.length), s.push(f), !0) : !1))
        continue;
      if (f = this.tokenizer.escape(e)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (f = this.tokenizer.tag(e)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (f = this.tokenizer.link(e)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (f = this.tokenizer.reflink(e, this.tokens.links)) {
        e = e.substring(f.raw.length);
        const g = s.at(-1);
        f.type === "text" && (g == null ? void 0 : g.type) === "text" ? (g.raw += f.raw, g.text += f.text) : s.push(f);
        continue;
      }
      if (f = this.tokenizer.emStrong(e, n, r)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (f = this.tokenizer.codespan(e)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (f = this.tokenizer.br(e)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (f = this.tokenizer.del(e)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (f = this.tokenizer.autolink(e)) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      if (!this.state.inLink && (f = this.tokenizer.url(e))) {
        e = e.substring(f.raw.length), s.push(f);
        continue;
      }
      let b = e;
      if ((u = this.options.extensions) != null && u.startInline) {
        let g = 1 / 0;
        const O = e.slice(1);
        let M;
        this.options.extensions.startInline.forEach((W) => {
          M = W.call({ lexer: this }, O), typeof M == "number" && M >= 0 && (g = Math.min(g, M));
        }), g < 1 / 0 && g >= 0 && (b = e.substring(0, g + 1));
      }
      if (f = this.tokenizer.inlineText(b)) {
        e = e.substring(f.raw.length), f.raw.slice(-1) !== "_" && (r = f.raw.slice(-1)), o = !0;
        const g = s.at(-1);
        (g == null ? void 0 : g.type) === "text" ? (g.raw += f.raw, g.text += f.text) : s.push(f);
        continue;
      }
      if (e) {
        const g = "Infinite loop on byte: " + e.charCodeAt(0);
        if (this.options.silent) {
          console.error(g);
          break;
        } else
          throw new Error(g);
      }
    }
    return s;
  }
}, Hi = class {
  // set by the parser
  constructor(t) {
    Ye(this, "options");
    Ye(this, "parser");
    this.options = t || Bn;
  }
  space(t) {
    return "";
  }
  code({ text: t, lang: e, escaped: s }) {
    var o;
    const n = (o = (e || "").match(At.notSpaceStart)) == null ? void 0 : o[0], i = t.replace(At.endingNewline, "") + `
`;
    return n ? '<pre><code class="language-' + Kt(n) + '">' + (s ? i : Kt(i, !0)) + `</code></pre>
` : "<pre><code>" + (s ? i : Kt(i, !0)) + `</code></pre>
`;
  }
  blockquote({ tokens: t }) {
    return `<blockquote>
${this.parser.parse(t)}</blockquote>
`;
  }
  html({ text: t }) {
    return t;
  }
  heading({ tokens: t, depth: e }) {
    return `<h${e}>${this.parser.parseInline(t)}</h${e}>
`;
  }
  hr(t) {
    return `<hr>
`;
  }
  list(t) {
    const e = t.ordered, s = t.start;
    let n = "";
    for (let r = 0; r < t.items.length; r++) {
      const a = t.items[r];
      n += this.listitem(a);
    }
    const i = e ? "ol" : "ul", o = e && s !== 1 ? ' start="' + s + '"' : "";
    return "<" + i + o + `>
` + n + "</" + i + `>
`;
  }
  listitem(t) {
    var s;
    let e = "";
    if (t.task) {
      const n = this.checkbox({ checked: !!t.checked });
      t.loose ? ((s = t.tokens[0]) == null ? void 0 : s.type) === "paragraph" ? (t.tokens[0].text = n + " " + t.tokens[0].text, t.tokens[0].tokens && t.tokens[0].tokens.length > 0 && t.tokens[0].tokens[0].type === "text" && (t.tokens[0].tokens[0].text = n + " " + Kt(t.tokens[0].tokens[0].text), t.tokens[0].tokens[0].escaped = !0)) : t.tokens.unshift({
        type: "text",
        raw: n + " ",
        text: n + " ",
        escaped: !0
      }) : e += n + " ";
    }
    return e += this.parser.parse(t.tokens, !!t.loose), `<li>${e}</li>
`;
  }
  checkbox({ checked: t }) {
    return "<input " + (t ? 'checked="" ' : "") + 'disabled="" type="checkbox">';
  }
  paragraph({ tokens: t }) {
    return `<p>${this.parser.parseInline(t)}</p>
`;
  }
  table(t) {
    let e = "", s = "";
    for (let i = 0; i < t.header.length; i++)
      s += this.tablecell(t.header[i]);
    e += this.tablerow({ text: s });
    let n = "";
    for (let i = 0; i < t.rows.length; i++) {
      const o = t.rows[i];
      s = "";
      for (let r = 0; r < o.length; r++)
        s += this.tablecell(o[r]);
      n += this.tablerow({ text: s });
    }
    return n && (n = `<tbody>${n}</tbody>`), `<table>
<thead>
` + e + `</thead>
` + n + `</table>
`;
  }
  tablerow({ text: t }) {
    return `<tr>
${t}</tr>
`;
  }
  tablecell(t) {
    const e = this.parser.parseInline(t.tokens), s = t.header ? "th" : "td";
    return (t.align ? `<${s} align="${t.align}">` : `<${s}>`) + e + `</${s}>
`;
  }
  /**
   * span level renderer
   */
  strong({ tokens: t }) {
    return `<strong>${this.parser.parseInline(t)}</strong>`;
  }
  em({ tokens: t }) {
    return `<em>${this.parser.parseInline(t)}</em>`;
  }
  codespan({ text: t }) {
    return `<code>${Kt(t, !0)}</code>`;
  }
  br(t) {
    return "<br>";
  }
  del({ tokens: t }) {
    return `<del>${this.parser.parseInline(t)}</del>`;
  }
  link({ href: t, title: e, tokens: s }) {
    const n = this.parser.parseInline(s), i = Wa(t);
    if (i === null)
      return n;
    t = i;
    let o = '<a href="' + t + '"';
    return e && (o += ' title="' + Kt(e) + '"'), o += ">" + n + "</a>", o;
  }
  image({ href: t, title: e, text: s, tokens: n }) {
    n && (s = this.parser.parseInline(n, this.parser.textRenderer));
    const i = Wa(t);
    if (i === null)
      return Kt(s);
    t = i;
    let o = `<img src="${t}" alt="${s}"`;
    return e && (o += ` title="${Kt(e)}"`), o += ">", o;
  }
  text(t) {
    return "tokens" in t && t.tokens ? this.parser.parseInline(t.tokens) : "escaped" in t && t.escaped ? t.text : Kt(t.text);
  }
}, Po = class {
  // no need for block level renderers
  strong({ text: t }) {
    return t;
  }
  em({ text: t }) {
    return t;
  }
  codespan({ text: t }) {
    return t;
  }
  del({ text: t }) {
    return t;
  }
  html({ text: t }) {
    return t;
  }
  text({ text: t }) {
    return t;
  }
  link({ text: t }) {
    return "" + t;
  }
  image({ text: t }) {
    return "" + t;
  }
  br() {
    return "";
  }
}, cn = class to {
  constructor(e) {
    Ye(this, "options");
    Ye(this, "renderer");
    Ye(this, "textRenderer");
    this.options = e || Bn, this.options.renderer = this.options.renderer || new Hi(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Po();
  }
  /**
   * Static Parse Method
   */
  static parse(e, s) {
    return new to(s).parse(e);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(e, s) {
    return new to(s).parseInline(e);
  }
  /**
   * Parse Loop
   */
  parse(e, s = !0) {
    var i, o;
    let n = "";
    for (let r = 0; r < e.length; r++) {
      const a = e[r];
      if ((o = (i = this.options.extensions) == null ? void 0 : i.renderers) != null && o[a.type]) {
        const u = a, f = this.options.extensions.renderers[u.type].call({ parser: this }, u);
        if (f !== !1 || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "paragraph", "text"].includes(u.type)) {
          n += f || "";
          continue;
        }
      }
      const c = a;
      switch (c.type) {
        case "space": {
          n += this.renderer.space(c);
          continue;
        }
        case "hr": {
          n += this.renderer.hr(c);
          continue;
        }
        case "heading": {
          n += this.renderer.heading(c);
          continue;
        }
        case "code": {
          n += this.renderer.code(c);
          continue;
        }
        case "table": {
          n += this.renderer.table(c);
          continue;
        }
        case "blockquote": {
          n += this.renderer.blockquote(c);
          continue;
        }
        case "list": {
          n += this.renderer.list(c);
          continue;
        }
        case "html": {
          n += this.renderer.html(c);
          continue;
        }
        case "paragraph": {
          n += this.renderer.paragraph(c);
          continue;
        }
        case "text": {
          let u = c, f = this.renderer.text(u);
          for (; r + 1 < e.length && e[r + 1].type === "text"; )
            u = e[++r], f += `
` + this.renderer.text(u);
          s ? n += this.renderer.paragraph({
            type: "paragraph",
            raw: f,
            text: f,
            tokens: [{ type: "text", raw: f, text: f, escaped: !0 }]
          }) : n += f;
          continue;
        }
        default: {
          const u = 'Token with "' + c.type + '" type was not found.';
          if (this.options.silent)
            return console.error(u), "";
          throw new Error(u);
        }
      }
    }
    return n;
  }
  /**
   * Parse Inline Tokens
   */
  parseInline(e, s = this.renderer) {
    var i, o;
    let n = "";
    for (let r = 0; r < e.length; r++) {
      const a = e[r];
      if ((o = (i = this.options.extensions) == null ? void 0 : i.renderers) != null && o[a.type]) {
        const u = this.options.extensions.renderers[a.type].call({ parser: this }, a);
        if (u !== !1 || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(a.type)) {
          n += u || "";
          continue;
        }
      }
      const c = a;
      switch (c.type) {
        case "escape": {
          n += s.text(c);
          break;
        }
        case "html": {
          n += s.html(c);
          break;
        }
        case "link": {
          n += s.link(c);
          break;
        }
        case "image": {
          n += s.image(c);
          break;
        }
        case "strong": {
          n += s.strong(c);
          break;
        }
        case "em": {
          n += s.em(c);
          break;
        }
        case "codespan": {
          n += s.codespan(c);
          break;
        }
        case "br": {
          n += s.br(c);
          break;
        }
        case "del": {
          n += s.del(c);
          break;
        }
        case "text": {
          n += s.text(c);
          break;
        }
        default: {
          const u = 'Token with "' + c.type + '" type was not found.';
          if (this.options.silent)
            return console.error(u), "";
          throw new Error(u);
        }
      }
    }
    return n;
  }
}, zr, Ti = (zr = class {
  constructor(t) {
    Ye(this, "options");
    Ye(this, "block");
    this.options = t || Bn;
  }
  /**
   * Process markdown before marked
   */
  preprocess(t) {
    return t;
  }
  /**
   * Process HTML after marked is finished
   */
  postprocess(t) {
    return t;
  }
  /**
   * Process all tokens before walk tokens
   */
  processAllTokens(t) {
    return t;
  }
  /**
   * Provide function to tokenize markdown
   */
  provideLexer() {
    return this.block ? ln.lex : ln.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? cn.parse : cn.parseInline;
  }
}, Ye(zr, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), zr), Gd = class {
  constructor(...t) {
    Ye(this, "defaults", Eo());
    Ye(this, "options", this.setOptions);
    Ye(this, "parse", this.parseMarkdown(!0));
    Ye(this, "parseInline", this.parseMarkdown(!1));
    Ye(this, "Parser", cn);
    Ye(this, "Renderer", Hi);
    Ye(this, "TextRenderer", Po);
    Ye(this, "Lexer", ln);
    Ye(this, "Tokenizer", qi);
    Ye(this, "Hooks", Ti);
    this.use(...t);
  }
  /**
   * Run callback for every token
   */
  walkTokens(t, e) {
    var n, i;
    let s = [];
    for (const o of t)
      switch (s = s.concat(e.call(this, o)), o.type) {
        case "table": {
          const r = o;
          for (const a of r.header)
            s = s.concat(this.walkTokens(a.tokens, e));
          for (const a of r.rows)
            for (const c of a)
              s = s.concat(this.walkTokens(c.tokens, e));
          break;
        }
        case "list": {
          const r = o;
          s = s.concat(this.walkTokens(r.items, e));
          break;
        }
        default: {
          const r = o;
          (i = (n = this.defaults.extensions) == null ? void 0 : n.childTokens) != null && i[r.type] ? this.defaults.extensions.childTokens[r.type].forEach((a) => {
            const c = r[a].flat(1 / 0);
            s = s.concat(this.walkTokens(c, e));
          }) : r.tokens && (s = s.concat(this.walkTokens(r.tokens, e)));
        }
      }
    return s;
  }
  use(...t) {
    const e = this.defaults.extensions || { renderers: {}, childTokens: {} };
    return t.forEach((s) => {
      const n = { ...s };
      if (n.async = this.defaults.async || n.async || !1, s.extensions && (s.extensions.forEach((i) => {
        if (!i.name)
          throw new Error("extension name required");
        if ("renderer" in i) {
          const o = e.renderers[i.name];
          o ? e.renderers[i.name] = function(...r) {
            let a = i.renderer.apply(this, r);
            return a === !1 && (a = o.apply(this, r)), a;
          } : e.renderers[i.name] = i.renderer;
        }
        if ("tokenizer" in i) {
          if (!i.level || i.level !== "block" && i.level !== "inline")
            throw new Error("extension level must be 'block' or 'inline'");
          const o = e[i.level];
          o ? o.unshift(i.tokenizer) : e[i.level] = [i.tokenizer], i.start && (i.level === "block" ? e.startBlock ? e.startBlock.push(i.start) : e.startBlock = [i.start] : i.level === "inline" && (e.startInline ? e.startInline.push(i.start) : e.startInline = [i.start]));
        }
        "childTokens" in i && i.childTokens && (e.childTokens[i.name] = i.childTokens);
      }), n.extensions = e), s.renderer) {
        const i = this.defaults.renderer || new Hi(this.defaults);
        for (const o in s.renderer) {
          if (!(o in i))
            throw new Error(`renderer '${o}' does not exist`);
          if (["options", "parser"].includes(o))
            continue;
          const r = o, a = s.renderer[r], c = i[r];
          i[r] = (...u) => {
            let f = a.apply(i, u);
            return f === !1 && (f = c.apply(i, u)), f || "";
          };
        }
        n.renderer = i;
      }
      if (s.tokenizer) {
        const i = this.defaults.tokenizer || new qi(this.defaults);
        for (const o in s.tokenizer) {
          if (!(o in i))
            throw new Error(`tokenizer '${o}' does not exist`);
          if (["options", "rules", "lexer"].includes(o))
            continue;
          const r = o, a = s.tokenizer[r], c = i[r];
          i[r] = (...u) => {
            let f = a.apply(i, u);
            return f === !1 && (f = c.apply(i, u)), f;
          };
        }
        n.tokenizer = i;
      }
      if (s.hooks) {
        const i = this.defaults.hooks || new Ti();
        for (const o in s.hooks) {
          if (!(o in i))
            throw new Error(`hook '${o}' does not exist`);
          if (["options", "block"].includes(o))
            continue;
          const r = o, a = s.hooks[r], c = i[r];
          Ti.passThroughHooks.has(o) ? i[r] = (u) => {
            if (this.defaults.async)
              return Promise.resolve(a.call(i, u)).then((b) => c.call(i, b));
            const f = a.call(i, u);
            return c.call(i, f);
          } : i[r] = (...u) => {
            let f = a.apply(i, u);
            return f === !1 && (f = c.apply(i, u)), f;
          };
        }
        n.hooks = i;
      }
      if (s.walkTokens) {
        const i = this.defaults.walkTokens, o = s.walkTokens;
        n.walkTokens = function(r) {
          let a = [];
          return a.push(o.call(this, r)), i && (a = a.concat(i.call(this, r))), a;
        };
      }
      this.defaults = { ...this.defaults, ...n };
    }), this;
  }
  setOptions(t) {
    return this.defaults = { ...this.defaults, ...t }, this;
  }
  lexer(t, e) {
    return ln.lex(t, e ?? this.defaults);
  }
  parser(t, e) {
    return cn.parse(t, e ?? this.defaults);
  }
  parseMarkdown(t) {
    return (s, n) => {
      const i = { ...n }, o = { ...this.defaults, ...i }, r = this.onError(!!o.silent, !!o.async);
      if (this.defaults.async === !0 && i.async === !1)
        return r(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
      if (typeof s > "u" || s === null)
        return r(new Error("marked(): input parameter is undefined or null"));
      if (typeof s != "string")
        return r(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(s) + ", string expected"));
      o.hooks && (o.hooks.options = o, o.hooks.block = t);
      const a = o.hooks ? o.hooks.provideLexer() : t ? ln.lex : ln.lexInline, c = o.hooks ? o.hooks.provideParser() : t ? cn.parse : cn.parseInline;
      if (o.async)
        return Promise.resolve(o.hooks ? o.hooks.preprocess(s) : s).then((u) => a(u, o)).then((u) => o.hooks ? o.hooks.processAllTokens(u) : u).then((u) => o.walkTokens ? Promise.all(this.walkTokens(u, o.walkTokens)).then(() => u) : u).then((u) => c(u, o)).then((u) => o.hooks ? o.hooks.postprocess(u) : u).catch(r);
      try {
        o.hooks && (s = o.hooks.preprocess(s));
        let u = a(s, o);
        o.hooks && (u = o.hooks.processAllTokens(u)), o.walkTokens && this.walkTokens(u, o.walkTokens);
        let f = c(u, o);
        return o.hooks && (f = o.hooks.postprocess(f)), f;
      } catch (u) {
        return r(u);
      }
    };
  }
  onError(t, e) {
    return (s) => {
      if (s.message += `
Please report this to https://github.com/markedjs/marked.`, t) {
        const n = "<p>An error occurred:</p><pre>" + Kt(s.message + "", !0) + "</pre>";
        return e ? Promise.resolve(n) : n;
      }
      if (e)
        return Promise.reject(s);
      throw s;
    };
  }
}, Dn = new Gd();
function ze(t, e) {
  return Dn.parse(t, e);
}
ze.options = ze.setOptions = function(t) {
  return Dn.setOptions(t), ze.defaults = Dn.defaults, yc(ze.defaults), ze;
};
ze.getDefaults = Eo;
ze.defaults = Bn;
ze.use = function(...t) {
  return Dn.use(...t), ze.defaults = Dn.defaults, yc(ze.defaults), ze;
};
ze.walkTokens = function(t, e) {
  return Dn.walkTokens(t, e);
};
ze.parseInline = Dn.parseInline;
ze.Parser = cn;
ze.parser = cn.parse;
ze.Renderer = Hi;
ze.TextRenderer = Po;
ze.Lexer = ln;
ze.lexer = ln.lex;
ze.Tokenizer = qi;
ze.Hooks = Ti;
ze.parse = ze;
ze.options;
ze.setOptions;
ze.use;
ze.walkTokens;
ze.parseInline;
cn.parse;
ln.lex;
/*! @license DOMPurify 3.2.6 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.2.6/LICENSE */
const {
  entries: Rc,
  setPrototypeOf: Ka,
  isFrozen: Yd,
  getPrototypeOf: Xd,
  getOwnPropertyDescriptor: Zd
} = Object;
let {
  freeze: xt,
  seal: Ut,
  create: Ic
} = Object, {
  apply: no,
  construct: so
} = typeof Reflect < "u" && Reflect;
xt || (xt = function(e) {
  return e;
});
Ut || (Ut = function(e) {
  return e;
});
no || (no = function(e, s, n) {
  return e.apply(s, n);
});
so || (so = function(e, s) {
  return new e(...s);
});
const mi = Tt(Array.prototype.forEach), Qd = Tt(Array.prototype.lastIndexOf), Ga = Tt(Array.prototype.pop), ms = Tt(Array.prototype.push), Jd = Tt(Array.prototype.splice), Ei = Tt(String.prototype.toLowerCase), Lr = Tt(String.prototype.toString), Ya = Tt(String.prototype.match), _s = Tt(String.prototype.replace), $d = Tt(String.prototype.indexOf), ep = Tt(String.prototype.trim), qt = Tt(Object.prototype.hasOwnProperty), vt = Tt(RegExp.prototype.test), ys = tp(TypeError);
function Tt(t) {
  return function(e) {
    e instanceof RegExp && (e.lastIndex = 0);
    for (var s = arguments.length, n = new Array(s > 1 ? s - 1 : 0), i = 1; i < s; i++)
      n[i - 1] = arguments[i];
    return no(t, e, n);
  };
}
function tp(t) {
  return function() {
    for (var e = arguments.length, s = new Array(e), n = 0; n < e; n++)
      s[n] = arguments[n];
    return so(t, s);
  };
}
function Oe(t, e) {
  let s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Ei;
  Ka && Ka(t, null);
  let n = e.length;
  for (; n--; ) {
    let i = e[n];
    if (typeof i == "string") {
      const o = s(i);
      o !== i && (Yd(e) || (e[n] = o), i = o);
    }
    t[i] = !0;
  }
  return t;
}
function np(t) {
  for (let e = 0; e < t.length; e++)
    qt(t, e) || (t[e] = null);
  return t;
}
function sn(t) {
  const e = Ic(null);
  for (const [s, n] of Rc(t))
    qt(t, s) && (Array.isArray(n) ? e[s] = np(n) : n && typeof n == "object" && n.constructor === Object ? e[s] = sn(n) : e[s] = n);
  return e;
}
function bs(t, e) {
  for (; t !== null; ) {
    const n = Zd(t, e);
    if (n) {
      if (n.get)
        return Tt(n.get);
      if (typeof n.value == "function")
        return Tt(n.value);
    }
    t = Xd(t);
  }
  function s() {
    return null;
  }
  return s;
}
const Xa = xt(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), Or = xt(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), Fr = xt(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), sp = xt(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), Mr = xt(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), ip = xt(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), Za = xt(["#text"]), Qa = xt(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), Pr = xt(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), Ja = xt(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), _i = xt(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), rp = Ut(/\{\{[\w\W]*|[\w\W]*\}\}/gm), op = Ut(/<%[\w\W]*|[\w\W]*%>/gm), ap = Ut(/\$\{[\w\W]*/gm), lp = Ut(/^data-[\-\w.\u00B7-\uFFFF]+$/), cp = Ut(/^aria-[\-\w]+$/), Lc = Ut(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), up = Ut(/^(?:\w+script|data):/i), fp = Ut(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Oc = Ut(/^html$/i), hp = Ut(/^[a-z][.\w]*(-[.\w]+)+$/i);
var $a = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ARIA_ATTR: cp,
  ATTR_WHITESPACE: fp,
  CUSTOM_ELEMENT: hp,
  DATA_ATTR: lp,
  DOCTYPE_NAME: Oc,
  ERB_EXPR: op,
  IS_ALLOWED_URI: Lc,
  IS_SCRIPT_OR_DATA: up,
  MUSTACHE_EXPR: rp,
  TMPLIT_EXPR: ap
});
const vs = {
  element: 1,
  text: 3,
  // Deprecated
  progressingInstruction: 7,
  comment: 8,
  document: 9
}, dp = function() {
  return typeof window > "u" ? null : window;
}, pp = function(e, s) {
  if (typeof e != "object" || typeof e.createPolicy != "function")
    return null;
  let n = null;
  const i = "data-tt-policy-suffix";
  s && s.hasAttribute(i) && (n = s.getAttribute(i));
  const o = "dompurify" + (n ? "#" + n : "");
  try {
    return e.createPolicy(o, {
      createHTML(r) {
        return r;
      },
      createScriptURL(r) {
        return r;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + o + " could not be created."), null;
  }
}, el = function() {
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
function Fc() {
  let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : dp();
  const e = (ie) => Fc(ie);
  if (e.version = "3.2.6", e.removed = [], !t || !t.document || t.document.nodeType !== vs.document || !t.Element)
    return e.isSupported = !1, e;
  let {
    document: s
  } = t;
  const n = s, i = n.currentScript, {
    DocumentFragment: o,
    HTMLTemplateElement: r,
    Node: a,
    Element: c,
    NodeFilter: u,
    NamedNodeMap: f = t.NamedNodeMap || t.MozNamedAttrMap,
    HTMLFormElement: b,
    DOMParser: g,
    trustedTypes: O
  } = t, M = c.prototype, W = bs(M, "cloneNode"), Ee = bs(M, "remove"), le = bs(M, "nextSibling"), ye = bs(M, "childNodes"), ce = bs(M, "parentNode");
  if (typeof r == "function") {
    const ie = s.createElement("template");
    ie.content && ie.content.ownerDocument && (s = ie.content.ownerDocument);
  }
  let q, j = "";
  const {
    implementation: U,
    createNodeIterator: V,
    createDocumentFragment: Se,
    getElementsByTagName: qe
  } = s, {
    importNode: Me
  } = n;
  let v = el();
  e.isSupported = typeof Rc == "function" && typeof ce == "function" && U && U.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: re,
    ERB_EXPR: Pe,
    TMPLIT_EXPR: te,
    DATA_ATTR: et,
    ARIA_ATTR: fe,
    IS_SCRIPT_OR_DATA: me,
    ATTR_WHITESPACE: ue,
    CUSTOM_ELEMENT: nt
  } = $a;
  let {
    IS_ALLOWED_URI: Ze
  } = $a, Ae = null;
  const Qe = Oe({}, [...Xa, ...Or, ...Fr, ...Mr, ...Za]);
  let Ke = null;
  const ut = Oe({}, [...Qa, ...Pr, ...Ja, ..._i]);
  let He = Object.seal(Ic(null, {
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
  })), tt = null, ot = null, Rt = !0, N = !0, we = !1, ae = !0, d = !1, p = !0, k = !1, E = !1, C = !1, R = !1, H = !1, D = !1, P = !0, I = !1;
  const ee = "user-content-";
  let z = !0, K = !1, se = {}, ge = null;
  const Ce = Oe({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let he = null;
  const st = Oe({}, ["audio", "video", "img", "source", "image", "track"]);
  let Le = null;
  const $ = Oe({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), h = "http://www.w3.org/1998/Math/MathML", m = "http://www.w3.org/2000/svg", A = "http://www.w3.org/1999/xhtml";
  let x = A, F = !1, G = null;
  const Y = Oe({}, [h, m, A], Lr);
  let de = Oe({}, ["mi", "mo", "mn", "ms", "mtext"]), xe = Oe({}, ["annotation-xml"]);
  const Re = Oe({}, ["title", "style", "font", "a", "script"]);
  let Ie = null;
  const it = ["application/xhtml+xml", "text/html"], ft = "text/html";
  let Ge = null, jt = null;
  const or = s.createElement("form"), Ws = function(y) {
    return y instanceof RegExp || y instanceof Function;
  }, ss = function() {
    let y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(jt && jt === y)) {
      if ((!y || typeof y != "object") && (y = {}), y = sn(y), Ie = // eslint-disable-next-line unicorn/prefer-includes
      it.indexOf(y.PARSER_MEDIA_TYPE) === -1 ? ft : y.PARSER_MEDIA_TYPE, Ge = Ie === "application/xhtml+xml" ? Lr : Ei, Ae = qt(y, "ALLOWED_TAGS") ? Oe({}, y.ALLOWED_TAGS, Ge) : Qe, Ke = qt(y, "ALLOWED_ATTR") ? Oe({}, y.ALLOWED_ATTR, Ge) : ut, G = qt(y, "ALLOWED_NAMESPACES") ? Oe({}, y.ALLOWED_NAMESPACES, Lr) : Y, Le = qt(y, "ADD_URI_SAFE_ATTR") ? Oe(sn($), y.ADD_URI_SAFE_ATTR, Ge) : $, he = qt(y, "ADD_DATA_URI_TAGS") ? Oe(sn(st), y.ADD_DATA_URI_TAGS, Ge) : st, ge = qt(y, "FORBID_CONTENTS") ? Oe({}, y.FORBID_CONTENTS, Ge) : Ce, tt = qt(y, "FORBID_TAGS") ? Oe({}, y.FORBID_TAGS, Ge) : sn({}), ot = qt(y, "FORBID_ATTR") ? Oe({}, y.FORBID_ATTR, Ge) : sn({}), se = qt(y, "USE_PROFILES") ? y.USE_PROFILES : !1, Rt = y.ALLOW_ARIA_ATTR !== !1, N = y.ALLOW_DATA_ATTR !== !1, we = y.ALLOW_UNKNOWN_PROTOCOLS || !1, ae = y.ALLOW_SELF_CLOSE_IN_ATTR !== !1, d = y.SAFE_FOR_TEMPLATES || !1, p = y.SAFE_FOR_XML !== !1, k = y.WHOLE_DOCUMENT || !1, R = y.RETURN_DOM || !1, H = y.RETURN_DOM_FRAGMENT || !1, D = y.RETURN_TRUSTED_TYPE || !1, C = y.FORCE_BODY || !1, P = y.SANITIZE_DOM !== !1, I = y.SANITIZE_NAMED_PROPS || !1, z = y.KEEP_CONTENT !== !1, K = y.IN_PLACE || !1, Ze = y.ALLOWED_URI_REGEXP || Lc, x = y.NAMESPACE || A, de = y.MATHML_TEXT_INTEGRATION_POINTS || de, xe = y.HTML_INTEGRATION_POINTS || xe, He = y.CUSTOM_ELEMENT_HANDLING || {}, y.CUSTOM_ELEMENT_HANDLING && Ws(y.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (He.tagNameCheck = y.CUSTOM_ELEMENT_HANDLING.tagNameCheck), y.CUSTOM_ELEMENT_HANDLING && Ws(y.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (He.attributeNameCheck = y.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), y.CUSTOM_ELEMENT_HANDLING && typeof y.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (He.allowCustomizedBuiltInElements = y.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), d && (N = !1), H && (R = !0), se && (Ae = Oe({}, Za), Ke = [], se.html === !0 && (Oe(Ae, Xa), Oe(Ke, Qa)), se.svg === !0 && (Oe(Ae, Or), Oe(Ke, Pr), Oe(Ke, _i)), se.svgFilters === !0 && (Oe(Ae, Fr), Oe(Ke, Pr), Oe(Ke, _i)), se.mathMl === !0 && (Oe(Ae, Mr), Oe(Ke, Ja), Oe(Ke, _i))), y.ADD_TAGS && (Ae === Qe && (Ae = sn(Ae)), Oe(Ae, y.ADD_TAGS, Ge)), y.ADD_ATTR && (Ke === ut && (Ke = sn(Ke)), Oe(Ke, y.ADD_ATTR, Ge)), y.ADD_URI_SAFE_ATTR && Oe(Le, y.ADD_URI_SAFE_ATTR, Ge), y.FORBID_CONTENTS && (ge === Ce && (ge = sn(ge)), Oe(ge, y.FORBID_CONTENTS, Ge)), z && (Ae["#text"] = !0), k && Oe(Ae, ["html", "head", "body"]), Ae.table && (Oe(Ae, ["tbody"]), delete tt.tbody), y.TRUSTED_TYPES_POLICY) {
        if (typeof y.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw ys('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof y.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw ys('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        q = y.TRUSTED_TYPES_POLICY, j = q.createHTML("");
      } else
        q === void 0 && (q = pp(O, i)), q !== null && typeof j == "string" && (j = q.createHTML(""));
      xt && xt(y), jt = y;
    }
  }, js = Oe({}, [...Or, ...Fr, ...sp]), Vs = Oe({}, [...Mr, ...ip]), ar = function(y) {
    let B = ce(y);
    (!B || !B.tagName) && (B = {
      namespaceURI: x,
      tagName: "template"
    });
    const Q = Ei(y.tagName), Je = Ei(B.tagName);
    return G[y.namespaceURI] ? y.namespaceURI === m ? B.namespaceURI === A ? Q === "svg" : B.namespaceURI === h ? Q === "svg" && (Je === "annotation-xml" || de[Je]) : !!js[Q] : y.namespaceURI === h ? B.namespaceURI === A ? Q === "math" : B.namespaceURI === m ? Q === "math" && xe[Je] : !!Vs[Q] : y.namespaceURI === A ? B.namespaceURI === m && !xe[Je] || B.namespaceURI === h && !de[Je] ? !1 : !Vs[Q] && (Re[Q] || !js[Q]) : !!(Ie === "application/xhtml+xml" && G[y.namespaceURI]) : !1;
  }, It = function(y) {
    ms(e.removed, {
      element: y
    });
    try {
      ce(y).removeChild(y);
    } catch {
      Ee(y);
    }
  }, Et = function(y, B) {
    try {
      ms(e.removed, {
        attribute: B.getAttributeNode(y),
        from: B
      });
    } catch {
      ms(e.removed, {
        attribute: null,
        from: B
      });
    }
    if (B.removeAttribute(y), y === "is")
      if (R || H)
        try {
          It(B);
        } catch {
        }
      else
        try {
          B.setAttribute(y, "");
        } catch {
        }
  }, Ks = function(y) {
    let B = null, Q = null;
    if (C)
      y = "<remove></remove>" + y;
    else {
      const at = Ya(y, /^[\r\n\t ]+/);
      Q = at && at[0];
    }
    Ie === "application/xhtml+xml" && x === A && (y = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + y + "</body></html>");
    const Je = q ? q.createHTML(y) : y;
    if (x === A)
      try {
        B = new g().parseFromString(Je, Ie);
      } catch {
      }
    if (!B || !B.documentElement) {
      B = U.createDocument(x, "template", null);
      try {
        B.documentElement.innerHTML = F ? j : Je;
      } catch {
      }
    }
    const ht = B.body || B.documentElement;
    return y && Q && ht.insertBefore(s.createTextNode(Q), ht.childNodes[0] || null), x === A ? qe.call(B, k ? "html" : "body")[0] : k ? B.documentElement : ht;
  }, Gs = function(y) {
    return V.call(
      y.ownerDocument || y,
      y,
      // eslint-disable-next-line no-bitwise
      u.SHOW_ELEMENT | u.SHOW_COMMENT | u.SHOW_TEXT | u.SHOW_PROCESSING_INSTRUCTION | u.SHOW_CDATA_SECTION,
      null
    );
  }, is = function(y) {
    return y instanceof b && (typeof y.nodeName != "string" || typeof y.textContent != "string" || typeof y.removeChild != "function" || !(y.attributes instanceof f) || typeof y.removeAttribute != "function" || typeof y.setAttribute != "function" || typeof y.namespaceURI != "string" || typeof y.insertBefore != "function" || typeof y.hasChildNodes != "function");
  }, Ys = function(y) {
    return typeof a == "function" && y instanceof a;
  };
  function zt(ie, y, B) {
    mi(ie, (Q) => {
      Q.call(e, y, B, jt);
    });
  }
  const Xs = function(y) {
    let B = null;
    if (zt(v.beforeSanitizeElements, y, null), is(y))
      return It(y), !0;
    const Q = Ge(y.nodeName);
    if (zt(v.uponSanitizeElement, y, {
      tagName: Q,
      allowedTags: Ae
    }), p && y.hasChildNodes() && !Ys(y.firstElementChild) && vt(/<[/\w!]/g, y.innerHTML) && vt(/<[/\w!]/g, y.textContent) || y.nodeType === vs.progressingInstruction || p && y.nodeType === vs.comment && vt(/<[/\w]/g, y.data))
      return It(y), !0;
    if (!Ae[Q] || tt[Q]) {
      if (!tt[Q] && Qs(Q) && (He.tagNameCheck instanceof RegExp && vt(He.tagNameCheck, Q) || He.tagNameCheck instanceof Function && He.tagNameCheck(Q)))
        return !1;
      if (z && !ge[Q]) {
        const Je = ce(y) || y.parentNode, ht = ye(y) || y.childNodes;
        if (ht && Je) {
          const at = ht.length;
          for (let mt = at - 1; mt >= 0; --mt) {
            const Ft = W(ht[mt], !0);
            Ft.__removalCount = (y.__removalCount || 0) + 1, Je.insertBefore(Ft, le(y));
          }
        }
      }
      return It(y), !0;
    }
    return y instanceof c && !ar(y) || (Q === "noscript" || Q === "noembed" || Q === "noframes") && vt(/<\/no(script|embed|frames)/i, y.innerHTML) ? (It(y), !0) : (d && y.nodeType === vs.text && (B = y.textContent, mi([re, Pe, te], (Je) => {
      B = _s(B, Je, " ");
    }), y.textContent !== B && (ms(e.removed, {
      element: y.cloneNode()
    }), y.textContent = B)), zt(v.afterSanitizeElements, y, null), !1);
  }, Zs = function(y, B, Q) {
    if (P && (B === "id" || B === "name") && (Q in s || Q in or))
      return !1;
    if (!(N && !ot[B] && vt(et, B))) {
      if (!(Rt && vt(fe, B))) {
        if (!Ke[B] || ot[B]) {
          if (
            // First condition does a very basic check if a) it's basically a valid custom element tagname AND
            // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
            !(Qs(y) && (He.tagNameCheck instanceof RegExp && vt(He.tagNameCheck, y) || He.tagNameCheck instanceof Function && He.tagNameCheck(y)) && (He.attributeNameCheck instanceof RegExp && vt(He.attributeNameCheck, B) || He.attributeNameCheck instanceof Function && He.attributeNameCheck(B)) || // Alternative, second condition checks if it's an `is`-attribute, AND
            // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            B === "is" && He.allowCustomizedBuiltInElements && (He.tagNameCheck instanceof RegExp && vt(He.tagNameCheck, Q) || He.tagNameCheck instanceof Function && He.tagNameCheck(Q)))
          ) return !1;
        } else if (!Le[B]) {
          if (!vt(Ze, _s(Q, ue, ""))) {
            if (!((B === "src" || B === "xlink:href" || B === "href") && y !== "script" && $d(Q, "data:") === 0 && he[y])) {
              if (!(we && !vt(me, _s(Q, ue, "")))) {
                if (Q)
                  return !1;
              }
            }
          }
        }
      }
    }
    return !0;
  }, Qs = function(y) {
    return y !== "annotation-xml" && Ya(y, nt);
  }, Js = function(y) {
    zt(v.beforeSanitizeAttributes, y, null);
    const {
      attributes: B
    } = y;
    if (!B || is(y))
      return;
    const Q = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Ke,
      forceKeepAttr: void 0
    };
    let Je = B.length;
    for (; Je--; ) {
      const ht = B[Je], {
        name: at,
        namespaceURI: mt,
        value: Ft
      } = ht, Tn = Ge(at), en = Ft;
      let dt = at === "value" ? en : ep(en);
      if (Q.attrName = Tn, Q.attrValue = dt, Q.keepAttr = !0, Q.forceKeepAttr = void 0, zt(v.uponSanitizeAttribute, y, Q), dt = Q.attrValue, I && (Tn === "id" || Tn === "name") && (Et(at, y), dt = ee + dt), p && vt(/((--!?|])>)|<\/(style|title)/i, dt)) {
        Et(at, y);
        continue;
      }
      if (Q.forceKeepAttr)
        continue;
      if (!Q.keepAttr) {
        Et(at, y);
        continue;
      }
      if (!ae && vt(/\/>/i, dt)) {
        Et(at, y);
        continue;
      }
      d && mi([re, Pe, te], (Un) => {
        dt = _s(dt, Un, " ");
      });
      const $s = Ge(y.nodeName);
      if (!Zs($s, Tn, dt)) {
        Et(at, y);
        continue;
      }
      if (q && typeof O == "object" && typeof O.getAttributeType == "function" && !mt)
        switch (O.getAttributeType($s, Tn)) {
          case "TrustedHTML": {
            dt = q.createHTML(dt);
            break;
          }
          case "TrustedScriptURL": {
            dt = q.createScriptURL(dt);
            break;
          }
        }
      if (dt !== en)
        try {
          mt ? y.setAttributeNS(mt, at, dt) : y.setAttribute(at, dt), is(y) ? It(y) : Ga(e.removed);
        } catch {
          Et(at, y);
        }
    }
    zt(v.afterSanitizeAttributes, y, null);
  }, lr = function ie(y) {
    let B = null;
    const Q = Gs(y);
    for (zt(v.beforeSanitizeShadowDOM, y, null); B = Q.nextNode(); )
      zt(v.uponSanitizeShadowNode, B, null), Xs(B), Js(B), B.content instanceof o && ie(B.content);
    zt(v.afterSanitizeShadowDOM, y, null);
  };
  return e.sanitize = function(ie) {
    let y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, B = null, Q = null, Je = null, ht = null;
    if (F = !ie, F && (ie = "<!-->"), typeof ie != "string" && !Ys(ie))
      if (typeof ie.toString == "function") {
        if (ie = ie.toString(), typeof ie != "string")
          throw ys("dirty is not a string, aborting");
      } else
        throw ys("toString is not a function");
    if (!e.isSupported)
      return ie;
    if (E || ss(y), e.removed = [], typeof ie == "string" && (K = !1), K) {
      if (ie.nodeName) {
        const Ft = Ge(ie.nodeName);
        if (!Ae[Ft] || tt[Ft])
          throw ys("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (ie instanceof a)
      B = Ks("<!---->"), Q = B.ownerDocument.importNode(ie, !0), Q.nodeType === vs.element && Q.nodeName === "BODY" || Q.nodeName === "HTML" ? B = Q : B.appendChild(Q);
    else {
      if (!R && !d && !k && // eslint-disable-next-line unicorn/prefer-includes
      ie.indexOf("<") === -1)
        return q && D ? q.createHTML(ie) : ie;
      if (B = Ks(ie), !B)
        return R ? null : D ? j : "";
    }
    B && C && It(B.firstChild);
    const at = Gs(K ? ie : B);
    for (; Je = at.nextNode(); )
      Xs(Je), Js(Je), Je.content instanceof o && lr(Je.content);
    if (K)
      return ie;
    if (R) {
      if (H)
        for (ht = Se.call(B.ownerDocument); B.firstChild; )
          ht.appendChild(B.firstChild);
      else
        ht = B;
      return (Ke.shadowroot || Ke.shadowrootmode) && (ht = Me.call(n, ht, !0)), ht;
    }
    let mt = k ? B.outerHTML : B.innerHTML;
    return k && Ae["!doctype"] && B.ownerDocument && B.ownerDocument.doctype && B.ownerDocument.doctype.name && vt(Oc, B.ownerDocument.doctype.name) && (mt = "<!DOCTYPE " + B.ownerDocument.doctype.name + `>
` + mt), d && mi([re, Pe, te], (Ft) => {
      mt = _s(mt, Ft, " ");
    }), q && D ? q.createHTML(mt) : mt;
  }, e.setConfig = function() {
    let ie = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    ss(ie), E = !0;
  }, e.clearConfig = function() {
    jt = null, E = !1;
  }, e.isValidAttribute = function(ie, y, B) {
    jt || ss({});
    const Q = Ge(ie), Je = Ge(y);
    return Zs(Q, Je, B);
  }, e.addHook = function(ie, y) {
    typeof y == "function" && ms(v[ie], y);
  }, e.removeHook = function(ie, y) {
    if (y !== void 0) {
      const B = Qd(v[ie], y);
      return B === -1 ? void 0 : Jd(v[ie], B, 1)[0];
    }
    return Ga(v[ie]);
  }, e.removeHooks = function(ie) {
    v[ie] = [];
  }, e.removeAllHooks = function() {
    v = el();
  }, e;
}
var No = Fc();
No.addHook("uponSanitizeElement", (t, e) => {
  var i, o, r, a, c;
  if (e.tagName === "svg") {
    (i = t.parentNode) == null || i.removeChild(t);
    return;
  }
  if (e.tagName === "math") {
    (o = t.parentNode) == null || o.removeChild(t);
    return;
  }
  if (e.tagName === "foreignobject") {
    (r = t.parentNode) == null || r.removeChild(t);
    return;
  }
  const s = t, n = (a = e.tagName) == null ? void 0 : a.toUpperCase();
  (n === "IMG" || n === "AREA" || n === "MAP") && ((c = s.parentNode) == null || c.removeChild(s));
});
No.addHook("afterSanitizeAttributes", (t) => {
  if (t.hasAttribute("href")) {
    const e = t.getAttribute("href") || "";
    try {
      const s = decodeURIComponent(e.toLowerCase());
      (s.includes("javascript:") || s.includes("data:text/html") || s.includes("vbscript:") || s.includes("about:") || s.includes("file:")) && t.removeAttribute("href");
    } catch {
      (e.toLowerCase().includes("javascript:") || e.toLowerCase().includes("data:text/html") || e.toLowerCase().includes("vbscript:") || e.toLowerCase().includes("about:") || e.toLowerCase().includes("file:")) && t.removeAttribute("href");
    }
  }
  if (t.nodeName === "A") {
    const e = (t.getAttribute("href") || "").trim();
    /^(https?:|mailto:)/i.test(e) ? (t.setAttribute("target", "_blank"), t.setAttribute("rel", "noopener noreferrer nofollow")) : t.removeAttribute("href");
  }
  if (t.hasAttribute("src")) {
    const e = t.getAttribute("src") || "";
    try {
      const s = decodeURIComponent(e.toLowerCase());
      (s.includes("javascript:") || s.includes("data:text/html") || s.includes("vbscript:") || s.includes("about:") || s.includes("file:")) && t.removeAttribute("src");
    } catch {
      (e.toLowerCase().includes("javascript:") || e.toLowerCase().includes("data:text/html") || e.toLowerCase().includes("vbscript:") || e.toLowerCase().includes("about:") || e.toLowerCase().includes("file:")) && t.removeAttribute("src");
    }
  }
  if (t.hasAttribute("style")) {
    const e = t.getAttribute("style") || "";
    try {
      const s = decodeURIComponent(e.toLowerCase());
      (s.includes("expression(") || s.includes("behavior:") || s.includes("-moz-binding") || s.includes("import") || s.includes("javascript:") || s.includes("vbscript:")) && t.removeAttribute("style");
    } catch {
      (e.toLowerCase().includes("expression(") || e.toLowerCase().includes("behavior:") || e.toLowerCase().includes("-moz-binding") || e.toLowerCase().includes("import") || e.toLowerCase().includes("javascript:") || e.toLowerCase().includes("vbscript:")) && t.removeAttribute("style");
    }
  }
  Array.from(t.attributes).forEach((e) => {
    e.name.toLowerCase().startsWith("on") && t.removeAttribute(e.name);
  });
});
function gp(t) {
  const e = {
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
  return No.sanitize(t, e);
}
ze.setOptions({
  renderer: new ze.Renderer(),
  gfm: !0,
  breaks: !0
});
const Mc = (t) => gp(ze(t || "")), mp = `// Runs on the audio rendering thread, independently of page/layout work.
class VoiceAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buffer = new Float32Array(24000 * 30)
    this.read = 0
    this.count = 0
    this.phase = 0
    this.playing = false
    this.flushed = false
    this.hold = 0
    this.last = 0
    this.fade = 0
    this.capture = false
    this.input = new Float32Array(2048)
    this.inputLength = 0
    this.port.onmessage = ({ data }) => {
      if (data.type === 'audio') {
        for (const sample of data.samples) {
          if (this.count === this.buffer.length) break
          this.buffer[(this.read + this.count) % this.buffer.length] = sample
          this.count++
        }
      } else if (data.type === 'clear') {
        this.read = this.count = this.phase = 0
        this.playing = this.flushed = false
        this.fade = 0
      } else if (data.type === 'flush') {
        this.flushed = true
      } else if (data.type === 'hold') {
        this.hold = Math.round(data.seconds * sampleRate)
      } else if (data.type === 'capture') {
        this.capture = data.enabled
        this.inputLength = 0
      }
    }
  }

  process(inputs, outputs) {
    const incoming = inputs[0]?.[0]
    if (this.capture && incoming) {
      for (const sample of incoming) {
        this.input[this.inputLength++] = sample
        if (this.inputLength === this.input.length) {
          this.port.postMessage({ type: 'microphone', samples: this.input }, [this.input.buffer])
          this.input = new Float32Array(2048)
          this.inputLength = 0
        }
      }
    }
    const output = outputs[0][0]
    const step = 24000 / sampleRate
    for (let i = 0; i < output.length; i++) {
      if (this.hold > 0) { this.hold--; continue }
      if (!this.playing && (this.count >= 2880 || (this.flushed && this.count > 0))) {
        this.playing = true
        this.fade = 0
      }
      if (!this.playing || this.count === 0) {
        this.playing = false
        this.last *= 0.9
        output[i] = this.last
        continue
      }
      const a = this.buffer[this.read]
      const b = this.count > 1 ? this.buffer[(this.read + 1) % this.buffer.length] : a
      const value = a + (b - a) * this.phase
      this.fade = Math.min(1, this.fade + 1 / 64)
      output[i] = this.last = value * this.fade
      this.phase += step
      const consumed = Math.min(this.count, Math.floor(this.phase))
      this.read = (this.read + consumed) % this.buffer.length
      this.count -= consumed
      this.phase -= consumed
      if (this.count === 0) {
        this.phase = 0
        this.playing = this.flushed = false
      }
    }
    return true
  }
}
registerProcessor('growmiq-voice-audio', VoiceAudioProcessor)
`, _p = /* @__PURE__ */ Hl({
  __name: "AskAiPanel",
  props: {
    messages: { type: Array, required: !0 },
    draft: { type: String, required: !0 },
    agentName: { type: String, required: !0 },
    suggestions: { type: Array, required: !0 },
    welcomeTitle: { type: String, required: !1 },
    welcomeSubtitle: { type: String, required: !1 },
    placeholder: { type: String, required: !0 },
    inputEnabled: { type: Boolean, required: !0 },
    loading: { type: Boolean, required: !0 },
    showCitations: { type: Boolean, required: !0 },
    disclaimer: { type: String, required: !1 },
    active: { type: Boolean, required: !0 },
    hotkey: { type: Boolean, required: !0 },
    citationLabel: { type: Function, required: !0 },
    citationTooltip: { type: Function, required: !0 },
    displayText: { type: Function, required: !0 },
    isStreaming: { type: Function, required: !0 },
    canStartNewChat: { type: Boolean, required: !0 },
    startingNewChat: { type: Boolean, required: !0 },
    newChatArmed: { type: Boolean, required: !0 }
  },
  emits: ["update:draft", "send", "ask", "close", "newChat", "cancelNewChat"],
  setup(t, { expose: e, emit: s }) {
    e();
    const n = t, i = s, o = ne(null), r = ne(null), a = ne(null), c = ["user", "bot", "agent", "system"], u = pe(
      () => n.messages.map((U, V) => ({ message: U, index: V })).filter(({ message: U }) => c.includes(U.message_type))
    ), f = pe(() => u.value.length > 0), b = (U) => {
      i("update:draft", U.target.value);
    }, g = () => {
      !n.inputEnabled || !n.draft.trim() || i("send");
    }, O = (U) => {
      n.inputEnabled && i("ask", U);
    }, M = typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform || ""), W = (U) => {
      if (U.key === "Escape") {
        U.preventDefault(), i("close");
        return;
      }
      const V = M ? U.metaKey && !U.ctrlKey : U.ctrlKey && !U.metaKey;
      n.hotkey && V && !U.altKey && (U.key === "k" || U.key === "K") && (U.preventDefault(), i("close"));
    }, Ee = () => {
      Jn(() => {
        var U;
        return (U = o.value) == null ? void 0 : U.focus();
      });
    };
    let le = 0;
    const ye = () => {
      if (!a.value) return;
      const U = a.value.closest(".askai"), V = r.value;
      if (!U || !V) return;
      const Se = U.offsetHeight - V.offsetHeight, qe = getComputedStyle(V), Me = parseFloat(qe.paddingTop) + parseFloat(qe.paddingBottom), v = Math.ceil(Se + Me + a.value.getBoundingClientRect().height);
      Math.abs(v - le) < 3 || (le = v, window.parent.postMessage({ type: "WIDGET_RESIZE", height: v }, "*"));
    };
    let ce = null;
    const q = pe(
      () => u.value.reduce((U, { message: V, index: Se }) => U + n.displayText(Se, V.message || "").length, 0)
    );
    Nt(
      () => [u.value.length, q.value, n.loading],
      () => Jn(() => {
        r.value && (r.value.scrollTop = r.value.scrollHeight);
      })
    ), Nt(() => n.active, (U) => {
      U && Ee();
    }), Ji(() => {
      n.active && Ee(), window.addEventListener("keydown", W), a.value && typeof ResizeObserver < "u" && (ce = new ResizeObserver(() => ye()), ce.observe(a.value)), ye();
    }), Kl(() => {
      window.removeEventListener("keydown", W), ce == null || ce.disconnect(), ce = null;
    });
    const j = { props: n, emit: i, inputEl: o, bodyEl: r, contentEl: a, RENDERABLE: c, turns: u, hasConversation: f, onInput: b, submit: g, askSuggestion: O, isMac: M, onKeydown: W, focusInput: Ee, get lastReportedHeight() {
      return le;
    }, set lastReportedHeight(U) {
      le = U;
    }, reportHeight: ye, get contentObserver() {
      return ce;
    }, set contentObserver(U) {
      ce = U;
    }, revealedLength: q, get renderMarkdown() {
      return Mc;
    } };
    return Object.defineProperty(j, "__isScriptSetup", { enumerable: !1, value: !0 }), j;
  }
}), Pc = (t, e) => {
  const s = t.__vccOpts || t;
  for (const [n, i] of e)
    s[n] = i;
  return s;
}, yp = { class: "askai" }, bp = { class: "askai__bar" }, vp = ["value", "placeholder", "disabled", "aria-label", "onKeydown"], wp = ["disabled", "title", "aria-label"], kp = {
  key: 0,
  class: "askai__new-hint"
}, Sp = {
  ref: "bodyEl",
  class: "askai__body"
}, Ap = {
  ref: "contentEl",
  class: "askai__content"
}, xp = { class: "askai__intro" }, Tp = { class: "askai__title" }, Ep = {
  key: 0,
  class: "askai__subtitle"
}, Cp = {
  key: 0,
  class: "askai__suggestions"
}, Rp = ["disabled", "onClick"], Ip = ["aria-live"], Lp = {
  key: 0,
  class: "askai__question"
}, Op = {
  key: 1,
  class: "askai__system"
}, Fp = ["innerHTML"], Mp = {
  key: 0,
  class: "askai__sources"
}, Pp = ["title"], Np = {
  key: 0,
  class: "askai__thinking",
  role: "status",
  "aria-live": "polite"
}, Dp = { class: "askai__thinking-text" }, Bp = { class: "askai__foot" }, Up = { key: 0 };
function zp(t, e, s, n, i, o) {
  return S(), T("div", yp, [
    _("div", bp, [
      e[5] || (e[5] = _("svg", {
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
        _("path", { d: "M12 3l1.9 4.9L19 9.8l-4.9 1.9L12 17l-1.9-5.3L5 9.8l5.1-1.9L12 3z" })
      ], -1)),
      _("input", {
        ref: "inputEl",
        type: "text",
        class: "askai__input",
        value: s.draft,
        placeholder: s.placeholder,
        disabled: !s.inputEnabled,
        "aria-label": s.placeholder,
        autocomplete: "off",
        spellcheck: "false",
        onInput: n.onInput,
        onKeydown: xi(Pn(n.submit, ["prevent"]), ["enter"])
      }, null, 40, vp),
      s.canStartNewChat ? (S(), T("button", {
        key: 0,
        type: "button",
        class: Be(["askai__new", { "askai__new--armed": s.newChatArmed }]),
        disabled: s.startingNewChat,
        title: s.newChatArmed ? "This ends the current chat — click again to confirm" : "Start a new chat",
        "aria-label": s.newChatArmed ? "Confirm starting a new chat" : "Start a new chat",
        onClick: e[0] || (e[0] = (r) => n.emit("newChat")),
        onBlur: e[1] || (e[1] = (r) => n.emit("cancelNewChat"))
      }, [
        e[3] || (e[3] = _("svg", {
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
          _("path", { d: "M12 20h9" }),
          _("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" })
        ], -1)),
        s.newChatArmed ? (S(), T("span", kp, "Click again to confirm")) : J("", !0)
      ], 42, wp)) : J("", !0),
      _("button", {
        type: "button",
        class: "askai__close",
        "aria-label": "Close",
        title: "Close (Esc)",
        onClick: e[2] || (e[2] = (r) => n.emit("close"))
      }, e[4] || (e[4] = [
        _("span", { class: "askai__kbd" }, "Esc", -1)
      ]))
    ]),
    _("div", Sp, [
      _("div", Ap, [
        n.hasConversation ? (S(), T(Ue, { key: 1 }, [
          (S(!0), T(Ue, null, pt(n.turns, ({ message: r, index: a }) => (S(), T("div", {
            key: a,
            class: "askai__turn",
            "aria-live": s.isStreaming(a) ? "off" : "polite"
          }, [
            r.message_type === "user" ? (S(), T("p", Lp, Z(r.message), 1)) : r.message_type === "system" ? (S(), T("p", Op, Z(r.message), 1)) : (S(), T(Ue, { key: 2 }, [
              _("div", {
                class: Be(["askai__answer", { "askai__answer--streaming": s.isStreaming(a) }]),
                innerHTML: n.renderMarkdown(s.isStreaming(a) ? s.displayText(a, r.message || "") : r.message || "")
              }, null, 10, Fp),
              s.showCitations && !s.isStreaming(a) && r.sources && r.sources.length ? (S(), T("div", Mp, [
                e[8] || (e[8] = _("span", { class: "askai__label" }, "Sources", -1)),
                (S(!0), T(Ue, null, pt(r.sources, (c, u) => (S(), T("span", {
                  key: u,
                  class: "askai__source",
                  title: s.citationTooltip(c)
                }, Z(s.citationLabel(c)), 9, Pp))), 128))
              ])) : J("", !0)
            ], 64))
          ], 8, Ip))), 128)),
          s.loading ? (S(), T("div", Np, [
            e[9] || (e[9] = _("span", { class: "askai__dot" }, null, -1)),
            e[10] || (e[10] = _("span", { class: "askai__dot" }, null, -1)),
            e[11] || (e[11] = _("span", { class: "askai__dot" }, null, -1)),
            _("span", Dp, Z(s.showCitations ? "Searching the knowledge base" : "Thinking"), 1)
          ])) : J("", !0)
        ], 64)) : (S(), T(Ue, { key: 0 }, [
          _("div", xp, [
            _("h2", Tp, Z(s.welcomeTitle || `Ask ${s.agentName}`), 1),
            s.welcomeSubtitle ? (S(), T("p", Ep, Z(s.welcomeSubtitle), 1)) : J("", !0)
          ]),
          s.suggestions.length && !s.draft.trim() ? (S(), T("div", Cp, [
            e[7] || (e[7] = _("p", { class: "askai__label" }, "Suggested", -1)),
            (S(!0), T(Ue, null, pt(s.suggestions, (r) => (S(), T("button", {
              key: r,
              type: "button",
              class: "askai__suggestion",
              disabled: !s.inputEnabled,
              onClick: (a) => n.askSuggestion(r)
            }, [
              _("span", null, Z(r), 1),
              e[6] || (e[6] = _("svg", {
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
                _("path", { d: "M5 12h14M13 6l6 6-6 6" })
              ], -1))
            ], 8, Rp))), 128))
          ])) : J("", !0)
        ], 64))
      ], 512)
    ], 512),
    _("div", Bp, [
      s.disclaimer ? (S(), T("span", Up, Z(s.disclaimer), 1)) : J("", !0),
      e[12] || (e[12] = _("a", {
        class: "askai__brand",
        href: "https://chat.growmiq.io/",
        target: "_blank",
        rel: "noopener noreferrer"
      }, "Powered by Scalemiq mini", -1))
    ])
  ]);
}
const qp = /* @__PURE__ */ Pc(_p, [["render", zp], ["__scopeId", "data-v-57787e47"], ["__file", "D:/Kavindus/frontend/src/webclient/AskAiPanel.vue"]]), Ss = [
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
], Hp = (t) => (t || "").split("").reduce((e, s) => e + s.charCodeAt(0), 0) % Ss.length, Wp = (t) => {
  const e = Ss[(t % Ss.length + Ss.length) % Ss.length];
  return {
    background: `
            radial-gradient(circle at 32% 28%, rgba(255,255,255,0.22) 0%, transparent 42%),
            radial-gradient(circle at 68% 72%, rgba(0,0,0,0.25) 0%, transparent 38%),
            radial-gradient(ellipse at 50% 50%, ${e.stops})
        `.trim(),
    boxShadow: `0 4px 28px ${e.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
    borderRadius: "50%"
  };
}, jp = (t, e) => {
  const s = typeof e == "number" && Number.isFinite(e) ? e : Hp(t);
  return Wp(s);
}, tl = (t) => {
  var e;
  return !!((e = t == null ? void 0 : t.attributes) != null && e.end_chat);
}, Vp = "AI can make mistakes. Check important info.";
function Kp(t, e = !1) {
  return t !== !1 && !e;
}
const Nc = (t) => !!t && (/^https?:\/\//i.test(t) || t.startsWith("data:")), Gp = (t, e) => t ? Nc(t) || t.startsWith("blob:") ? t : `${e.replace(/\/api\/v1\/?$/, "")}${t.startsWith("/") ? "" : "/"}${t}` : "";
function nl() {
  return typeof window < "u" && window.APP_CONFIG ? window.APP_CONFIG : {};
}
const Bs = {
  get API_URL() {
    return nl().API_URL || "http://localhost:8000/api/v1";
  },
  get WS_URL() {
    return nl().WS_URL || "ws://localhost:8000";
  }
};
function Wi(t) {
  return Gp(t, Bs.API_URL);
}
function Yp(t) {
  const e = pe(() => ({
    backgroundColor: "var(--cm-card)",
    color: "var(--cm-text)"
  })), s = pe(() => ({
    backgroundColor: t.value.chat_bubble_color || "#C9F24E",
    color: es(t.value.chat_bubble_color || "#C9F24E") ? "#FFFFFF" : "#000000"
  })), n = pe(() => ({
    backgroundColor: "var(--cm-agent-bg)",
    color: "var(--cm-text)"
  })), i = pe(() => ({
    backgroundColor: "var(--cm-accent)",
    color: "var(--cm-on-accent)"
  })), o = pe(() => ({
    color: "var(--cm-text)"
  })), r = pe(() => ({
    borderBottom: "1px solid var(--cm-hairline)"
  })), a = pe(() => Wi(t.value.photo_url)), c = pe(() => {
    const u = t.value.chat_background_color || "#ffffff";
    return {
      boxShadow: `0 8px 5px ${es(u) ? "rgba(0, 0, 0, 0.24)" : "rgba(0, 0, 0, 0.12)"}`
    };
  });
  return {
    chatStyles: e,
    chatIconStyles: s,
    agentBubbleStyles: n,
    userBubbleStyles: i,
    messageNameStyles: o,
    headerBorderStyles: r,
    photoUrl: a,
    shadowStyle: c
  };
}
const Xp = /* @__PURE__ */ new Set(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]), Zp = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);
[...Xp, ...Zp];
function Qp(t, e) {
  const s = ne([]), n = ne(!1), i = ne(null), o = (j) => {
    if (j === 0) return "0 Bytes";
    const U = 1024, V = ["Bytes", "KB", "MB", "GB"], Se = Math.floor(Math.log(j) / Math.log(U));
    return parseFloat((j / Math.pow(U, Se)).toFixed(2)) + " " + V[Se];
  }, r = (j) => j.startsWith("image/"), a = (j) => j ? Wi(j) : "", c = (j) => {
    const U = j.file_url || j.url;
    return U ? Wi(U) : "";
  }, u = async (j) => {
    const U = j.target;
    U.files && U.files.length > 0 && (await W(Array.from(U.files)), U.value = "");
  }, f = async (j) => {
    var V;
    j.preventDefault();
    const U = (V = j.dataTransfer) == null ? void 0 : V.files;
    U && U.length > 0 && await W(Array.from(U));
  }, b = (j) => {
    j.preventDefault();
  }, g = (j) => {
    j.preventDefault();
  }, O = async (j) => {
    var Se;
    const U = (Se = j.clipboardData) == null ? void 0 : Se.items;
    if (!U) return;
    const V = [];
    for (const qe of Array.from(U))
      if (qe.kind === "file") {
        const Me = qe.getAsFile();
        Me && V.push(Me);
      }
    V.length > 0 && await W(V);
  }, M = async (j, U = 500) => new Promise((V, Se) => {
    const qe = new FileReader();
    qe.onload = (Me) => {
      var re;
      const v = new Image();
      v.onload = () => {
        const Pe = document.createElement("canvas");
        let te = v.width, et = v.height;
        const fe = 1920;
        (te > fe || et > fe) && (te > et ? (et = et / te * fe, te = fe) : (te = te / et * fe, et = fe)), Pe.width = te, Pe.height = et;
        const me = Pe.getContext("2d");
        if (!me) {
          Se(new Error("Failed to get canvas context"));
          return;
        }
        me.drawImage(v, 0, 0, te, et);
        let ue = 0.9;
        const nt = () => {
          Pe.toBlob((Ze) => {
            if (!Ze) {
              Se(new Error("Failed to compress image"));
              return;
            }
            if (Ze.size / 1024 > U && ue > 0.3)
              ue -= 0.1, nt();
            else {
              const Qe = new FileReader();
              Qe.onload = () => {
                const Ke = Qe.result.split(",")[1];
                V({ blob: Ze, base64: Ke });
              }, Qe.readAsDataURL(Ze);
            }
          }, j.type === "image/png" ? "image/png" : "image/jpeg", ue);
        };
        nt();
      }, v.onerror = () => Se(new Error("Failed to load image")), v.src = (re = Me.target) == null ? void 0 : re.result;
    }, qe.onerror = () => Se(new Error("Failed to read file")), qe.readAsDataURL(j);
  }), W = async (j) => {
    if (s.value.length >= 3) {
      alert("Maximum 3 files allowed per message");
      return;
    }
    const Me = 3 - s.value.length, v = j.slice(0, Me);
    j.length > Me && alert(`Only ${Me} more file(s) can be uploaded. Maximum 3 files per message.`);
    for (const re of v)
      try {
        if (s.value.some((fe) => fe.filename === re.name)) {
          console.warn(`File ${re.name} is already selected`), alert(`File "${re.name}" is already selected`);
          continue;
        }
        const te = re.type.startsWith("image/"), et = te ? 5242880 : 10485760;
        if (re.size > et) {
          const fe = et / 1048576;
          console.error(`File ${re.name} is too large. Maximum size is ${fe}MB`), alert(`File "${re.name}" is too large. Maximum size for ${te ? "images" : "documents"} is ${fe}MB`);
          continue;
        }
        if (te)
          try {
            const { blob: fe, base64: me } = await M(re, 500), ue = fe.size;
            console.log(`Compressed ${re.name}: ${(re.size / 1024).toFixed(2)}KB → ${(ue / 1024).toFixed(2)}KB`), s.value.push({
              content: me,
              filename: re.name,
              type: re.type,
              size: ue,
              url: URL.createObjectURL(fe),
              file_url: URL.createObjectURL(fe)
            });
          } catch (fe) {
            console.error("Image compression failed, uploading original:", fe);
            const me = new FileReader();
            me.onload = (ue) => {
              var Ae;
              const Ze = ((Ae = ue.target) == null ? void 0 : Ae.result).split(",")[1];
              s.value.push({
                content: Ze,
                filename: re.name,
                type: re.type,
                size: re.size,
                url: URL.createObjectURL(re),
                file_url: URL.createObjectURL(re)
              });
            }, me.readAsDataURL(re);
          }
        else {
          const fe = new FileReader();
          fe.onload = (me) => {
            var Ze;
            const nt = ((Ze = me.target) == null ? void 0 : Ze.result).split(",")[1];
            s.value.push({
              content: nt,
              filename: re.name,
              type: re.type || "application/octet-stream",
              size: re.size,
              url: "",
              file_url: ""
            });
          }, fe.readAsDataURL(re);
        }
      } catch (Pe) {
        console.error("File upload error:", Pe);
      }
  };
  return {
    uploadedAttachments: s,
    previewModal: n,
    previewFile: i,
    formatFileSize: o,
    isImageAttachment: r,
    getDownloadUrl: a,
    getPreviewUrl: c,
    handleFileSelect: u,
    handleDrop: f,
    handleDragOver: b,
    handleDragLeave: g,
    handlePaste: O,
    uploadFiles: W,
    removeAttachment: async (j) => {
      const U = s.value[j];
      if (U) {
        try {
          let V = U.url;
          if (V.startsWith("/uploads/") ? V = V.substring(9) : V.startsWith("/") && (V = V.substring(1)), Nc(V))
            try {
              V = new URL(V).pathname.replace(/^\/+/, "");
            } catch {
            }
          const Se = {};
          t.value && (Se.Authorization = `Bearer ${t.value}`);
          const qe = await fetch(`${Bs.API_URL}/files/upload/${V}`, {
            method: "DELETE",
            headers: Se
          });
          if (qe.ok)
            console.log("File deleted successfully from backend.");
          else {
            const Me = await qe.json();
            console.error("Failed to delete file:", Me.detail);
          }
        } catch (V) {
          console.error("Error calling delete API:", V);
        }
        U.url && U.url.startsWith("blob:") && URL.revokeObjectURL(U.url), U.file_url && U.file_url.startsWith("blob:") && URL.revokeObjectURL(U.file_url), s.value.splice(j, 1);
      }
    },
    openPreview: (j) => {
      i.value = j, n.value = !0;
    },
    closePreview: () => {
      n.value = !1, setTimeout(() => {
        i.value = null;
      }, 300);
    },
    openFilePicker: () => {
      var j;
      (j = e.value) == null || j.click();
    },
    isImage: (j) => j.startsWith("image/")
  };
}
const $t = /* @__PURE__ */ Object.create(null);
$t.open = "0";
$t.close = "1";
$t.ping = "2";
$t.pong = "3";
$t.message = "4";
$t.upgrade = "5";
$t.noop = "6";
const Ci = /* @__PURE__ */ Object.create(null);
Object.keys($t).forEach((t) => {
  Ci[$t[t]] = t;
});
const io = { type: "error", data: "parser error" }, Dc = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", Bc = typeof ArrayBuffer == "function", Uc = (t) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(t) : t && t.buffer instanceof ArrayBuffer, Do = ({ type: t, data: e }, s, n) => Dc && e instanceof Blob ? s ? n(e) : sl(e, n) : Bc && (e instanceof ArrayBuffer || Uc(e)) ? s ? n(e) : sl(new Blob([e]), n) : n($t[t] + (e || "")), sl = (t, e) => {
  const s = new FileReader();
  return s.onload = function() {
    const n = s.result.split(",")[1];
    e("b" + (n || ""));
  }, s.readAsDataURL(t);
};
function il(t) {
  return t instanceof Uint8Array ? t : t instanceof ArrayBuffer ? new Uint8Array(t) : new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
}
let Nr;
function Jp(t, e) {
  if (Dc && t.data instanceof Blob)
    return t.data.arrayBuffer().then(il).then(e);
  if (Bc && (t.data instanceof ArrayBuffer || Uc(t.data)))
    return e(il(t.data));
  Do(t, !1, (s) => {
    Nr || (Nr = new TextEncoder()), e(Nr.encode(s));
  });
}
const rl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", As = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let t = 0; t < rl.length; t++)
  As[rl.charCodeAt(t)] = t;
const $p = (t) => {
  let e = t.length * 0.75, s = t.length, n, i = 0, o, r, a, c;
  t[t.length - 1] === "=" && (e--, t[t.length - 2] === "=" && e--);
  const u = new ArrayBuffer(e), f = new Uint8Array(u);
  for (n = 0; n < s; n += 4)
    o = As[t.charCodeAt(n)], r = As[t.charCodeAt(n + 1)], a = As[t.charCodeAt(n + 2)], c = As[t.charCodeAt(n + 3)], f[i++] = o << 2 | r >> 4, f[i++] = (r & 15) << 4 | a >> 2, f[i++] = (a & 3) << 6 | c & 63;
  return u;
}, eg = typeof ArrayBuffer == "function", Bo = (t, e) => {
  if (typeof t != "string")
    return {
      type: "message",
      data: zc(t, e)
    };
  const s = t.charAt(0);
  return s === "b" ? {
    type: "message",
    data: tg(t.substring(1), e)
  } : Ci[s] ? t.length > 1 ? {
    type: Ci[s],
    data: t.substring(1)
  } : {
    type: Ci[s]
  } : io;
}, tg = (t, e) => {
  if (eg) {
    const s = $p(t);
    return zc(s, e);
  } else
    return { base64: !0, data: t };
}, zc = (t, e) => {
  switch (e) {
    case "blob":
      return t instanceof Blob ? t : new Blob([t]);
    case "arraybuffer":
    default:
      return t instanceof ArrayBuffer ? t : t.buffer;
  }
}, qc = "", ng = (t, e) => {
  const s = t.length, n = new Array(s);
  let i = 0;
  t.forEach((o, r) => {
    Do(o, !1, (a) => {
      n[r] = a, ++i === s && e(n.join(qc));
    });
  });
}, sg = (t, e) => {
  const s = t.split(qc), n = [];
  for (let i = 0; i < s.length; i++) {
    const o = Bo(s[i], e);
    if (n.push(o), o.type === "error")
      break;
  }
  return n;
};
function ig() {
  return new TransformStream({
    transform(t, e) {
      Jp(t, (s) => {
        const n = s.length;
        let i;
        if (n < 126)
          i = new Uint8Array(1), new DataView(i.buffer).setUint8(0, n);
        else if (n < 65536) {
          i = new Uint8Array(3);
          const o = new DataView(i.buffer);
          o.setUint8(0, 126), o.setUint16(1, n);
        } else {
          i = new Uint8Array(9);
          const o = new DataView(i.buffer);
          o.setUint8(0, 127), o.setBigUint64(1, BigInt(n));
        }
        t.data && typeof t.data != "string" && (i[0] |= 128), e.enqueue(i), e.enqueue(s);
      });
    }
  });
}
let Dr;
function yi(t) {
  return t.reduce((e, s) => e + s.length, 0);
}
function bi(t, e) {
  if (t[0].length === e)
    return t.shift();
  const s = new Uint8Array(e);
  let n = 0;
  for (let i = 0; i < e; i++)
    s[i] = t[0][n++], n === t[0].length && (t.shift(), n = 0);
  return t.length && n < t[0].length && (t[0] = t[0].slice(n)), s;
}
function rg(t, e) {
  Dr || (Dr = new TextDecoder());
  const s = [];
  let n = 0, i = -1, o = !1;
  return new TransformStream({
    transform(r, a) {
      for (s.push(r); ; ) {
        if (n === 0) {
          if (yi(s) < 1)
            break;
          const c = bi(s, 1);
          o = (c[0] & 128) === 128, i = c[0] & 127, i < 126 ? n = 3 : i === 126 ? n = 1 : n = 2;
        } else if (n === 1) {
          if (yi(s) < 2)
            break;
          const c = bi(s, 2);
          i = new DataView(c.buffer, c.byteOffset, c.length).getUint16(0), n = 3;
        } else if (n === 2) {
          if (yi(s) < 8)
            break;
          const c = bi(s, 8), u = new DataView(c.buffer, c.byteOffset, c.length), f = u.getUint32(0);
          if (f > Math.pow(2, 21) - 1) {
            a.enqueue(io);
            break;
          }
          i = f * Math.pow(2, 32) + u.getUint32(4), n = 3;
        } else {
          if (yi(s) < i)
            break;
          const c = bi(s, i);
          a.enqueue(Bo(o ? c : Dr.decode(c), e)), n = 0;
        }
        if (i === 0 || i > t) {
          a.enqueue(io);
          break;
        }
      }
    }
  });
}
const Hc = 4;
function lt(t) {
  if (t) return og(t);
}
function og(t) {
  for (var e in lt.prototype)
    t[e] = lt.prototype[e];
  return t;
}
lt.prototype.on = lt.prototype.addEventListener = function(t, e) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + t] = this._callbacks["$" + t] || []).push(e), this;
};
lt.prototype.once = function(t, e) {
  function s() {
    this.off(t, s), e.apply(this, arguments);
  }
  return s.fn = e, this.on(t, s), this;
};
lt.prototype.off = lt.prototype.removeListener = lt.prototype.removeAllListeners = lt.prototype.removeEventListener = function(t, e) {
  if (this._callbacks = this._callbacks || {}, arguments.length == 0)
    return this._callbacks = {}, this;
  var s = this._callbacks["$" + t];
  if (!s) return this;
  if (arguments.length == 1)
    return delete this._callbacks["$" + t], this;
  for (var n, i = 0; i < s.length; i++)
    if (n = s[i], n === e || n.fn === e) {
      s.splice(i, 1);
      break;
    }
  return s.length === 0 && delete this._callbacks["$" + t], this;
};
lt.prototype.emit = function(t) {
  this._callbacks = this._callbacks || {};
  for (var e = new Array(arguments.length - 1), s = this._callbacks["$" + t], n = 1; n < arguments.length; n++)
    e[n - 1] = arguments[n];
  if (s) {
    s = s.slice(0);
    for (var n = 0, i = s.length; n < i; ++n)
      s[n].apply(this, e);
  }
  return this;
};
lt.prototype.emitReserved = lt.prototype.emit;
lt.prototype.listeners = function(t) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + t] || [];
};
lt.prototype.hasListeners = function(t) {
  return !!this.listeners(t).length;
};
const ir = typeof Promise == "function" && typeof Promise.resolve == "function" ? (e) => Promise.resolve().then(e) : (e, s) => s(e, 0), Mt = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), ag = "arraybuffer";
function Wc(t, ...e) {
  return e.reduce((s, n) => (t.hasOwnProperty(n) && (s[n] = t[n]), s), {});
}
const lg = Mt.setTimeout, cg = Mt.clearTimeout;
function rr(t, e) {
  e.useNativeTimers ? (t.setTimeoutFn = lg.bind(Mt), t.clearTimeoutFn = cg.bind(Mt)) : (t.setTimeoutFn = Mt.setTimeout.bind(Mt), t.clearTimeoutFn = Mt.clearTimeout.bind(Mt));
}
const ug = 1.33;
function fg(t) {
  return typeof t == "string" ? hg(t) : Math.ceil((t.byteLength || t.size) * ug);
}
function hg(t) {
  let e = 0, s = 0;
  for (let n = 0, i = t.length; n < i; n++)
    e = t.charCodeAt(n), e < 128 ? s += 1 : e < 2048 ? s += 2 : e < 55296 || e >= 57344 ? s += 3 : (n++, s += 4);
  return s;
}
function jc() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function dg(t) {
  let e = "";
  for (let s in t)
    t.hasOwnProperty(s) && (e.length && (e += "&"), e += encodeURIComponent(s) + "=" + encodeURIComponent(t[s]));
  return e;
}
function pg(t) {
  let e = {}, s = t.split("&");
  for (let n = 0, i = s.length; n < i; n++) {
    let o = s[n].split("=");
    e[decodeURIComponent(o[0])] = decodeURIComponent(o[1]);
  }
  return e;
}
class gg extends Error {
  constructor(e, s, n) {
    super(e), this.description = s, this.context = n, this.type = "TransportError";
  }
}
class Uo extends lt {
  /**
   * Transport abstract constructor.
   *
   * @param {Object} opts - options
   * @protected
   */
  constructor(e) {
    super(), this.writable = !1, rr(this, e), this.opts = e, this.query = e.query, this.socket = e.socket, this.supportsBinary = !e.forceBase64;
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
  onError(e, s, n) {
    return super.emitReserved("error", new gg(e, s, n)), this;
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
  send(e) {
    this.readyState === "open" && this.write(e);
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
  onData(e) {
    const s = Bo(e, this.socket.binaryType);
    this.onPacket(s);
  }
  /**
   * Called with a decoded packet.
   *
   * @protected
   */
  onPacket(e) {
    super.emitReserved("packet", e);
  }
  /**
   * Called upon close.
   *
   * @protected
   */
  onClose(e) {
    this.readyState = "closed", super.emitReserved("close", e);
  }
  /**
   * Pauses the transport, in order not to lose packets during an upgrade.
   *
   * @param onPause
   */
  pause(e) {
  }
  createUri(e, s = {}) {
    return e + "://" + this._hostname() + this._port() + this.opts.path + this._query(s);
  }
  _hostname() {
    const e = this.opts.hostname;
    return e.indexOf(":") === -1 ? e : "[" + e + "]";
  }
  _port() {
    return this.opts.port && (this.opts.secure && +(this.opts.port !== 443) || !this.opts.secure && Number(this.opts.port) !== 80) ? ":" + this.opts.port : "";
  }
  _query(e) {
    const s = dg(e);
    return s.length ? "?" + s : "";
  }
}
class mg extends Uo {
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
  pause(e) {
    this.readyState = "pausing";
    const s = () => {
      this.readyState = "paused", e();
    };
    if (this._polling || !this.writable) {
      let n = 0;
      this._polling && (n++, this.once("pollComplete", function() {
        --n || s();
      })), this.writable || (n++, this.once("drain", function() {
        --n || s();
      }));
    } else
      s();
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
  onData(e) {
    const s = (n) => {
      if (this.readyState === "opening" && n.type === "open" && this.onOpen(), n.type === "close")
        return this.onClose({ description: "transport closed by the server" }), !1;
      this.onPacket(n);
    };
    sg(e, this.socket.binaryType).forEach(s), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
  }
  /**
   * For polling, send a close packet.
   *
   * @protected
   */
  doClose() {
    const e = () => {
      this.write([{ type: "close" }]);
    };
    this.readyState === "open" ? e() : this.once("open", e);
  }
  /**
   * Writes a packets payload.
   *
   * @param {Array} packets - data packets
   * @protected
   */
  write(e) {
    this.writable = !1, ng(e, (s) => {
      this.doWrite(s, () => {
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
    const e = this.opts.secure ? "https" : "http", s = this.query || {};
    return this.opts.timestampRequests !== !1 && (s[this.opts.timestampParam] = jc()), !this.supportsBinary && !s.sid && (s.b64 = 1), this.createUri(e, s);
  }
}
let Vc = !1;
try {
  Vc = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const _g = Vc;
function yg() {
}
class bg extends mg {
  /**
   * XHR Polling constructor.
   *
   * @param {Object} opts
   * @package
   */
  constructor(e) {
    if (super(e), typeof location < "u") {
      const s = location.protocol === "https:";
      let n = location.port;
      n || (n = s ? "443" : "80"), this.xd = typeof location < "u" && e.hostname !== location.hostname || n !== e.port;
    }
  }
  /**
   * Sends data.
   *
   * @param {String} data to send.
   * @param {Function} called upon flush.
   * @private
   */
  doWrite(e, s) {
    const n = this.request({
      method: "POST",
      data: e
    });
    n.on("success", s), n.on("error", (i, o) => {
      this.onError("xhr post error", i, o);
    });
  }
  /**
   * Starts a poll cycle.
   *
   * @private
   */
  doPoll() {
    const e = this.request();
    e.on("data", this.onData.bind(this)), e.on("error", (s, n) => {
      this.onError("xhr poll error", s, n);
    }), this.pollXhr = e;
  }
}
class Qt extends lt {
  /**
   * Request constructor
   *
   * @param {Object} options
   * @package
   */
  constructor(e, s, n) {
    super(), this.createRequest = e, rr(this, n), this._opts = n, this._method = n.method || "GET", this._uri = s, this._data = n.data !== void 0 ? n.data : null, this._create();
  }
  /**
   * Creates the XHR object and sends the request.
   *
   * @private
   */
  _create() {
    var e;
    const s = Wc(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
    s.xdomain = !!this._opts.xd;
    const n = this._xhr = this.createRequest(s);
    try {
      n.open(this._method, this._uri, !0);
      try {
        if (this._opts.extraHeaders) {
          n.setDisableHeaderCheck && n.setDisableHeaderCheck(!0);
          for (let i in this._opts.extraHeaders)
            this._opts.extraHeaders.hasOwnProperty(i) && n.setRequestHeader(i, this._opts.extraHeaders[i]);
        }
      } catch {
      }
      if (this._method === "POST")
        try {
          n.setRequestHeader("Content-type", "text/plain;charset=UTF-8");
        } catch {
        }
      try {
        n.setRequestHeader("Accept", "*/*");
      } catch {
      }
      (e = this._opts.cookieJar) === null || e === void 0 || e.addCookies(n), "withCredentials" in n && (n.withCredentials = this._opts.withCredentials), this._opts.requestTimeout && (n.timeout = this._opts.requestTimeout), n.onreadystatechange = () => {
        var i;
        n.readyState === 3 && ((i = this._opts.cookieJar) === null || i === void 0 || i.parseCookies(
          // @ts-ignore
          n.getResponseHeader("set-cookie")
        )), n.readyState === 4 && (n.status === 200 || n.status === 1223 ? this._onLoad() : this.setTimeoutFn(() => {
          this._onError(typeof n.status == "number" ? n.status : 0);
        }, 0));
      }, n.send(this._data);
    } catch (i) {
      this.setTimeoutFn(() => {
        this._onError(i);
      }, 0);
      return;
    }
    typeof document < "u" && (this._index = Qt.requestsCount++, Qt.requests[this._index] = this);
  }
  /**
   * Called upon error.
   *
   * @private
   */
  _onError(e) {
    this.emitReserved("error", e, this._xhr), this._cleanup(!0);
  }
  /**
   * Cleans up house.
   *
   * @private
   */
  _cleanup(e) {
    if (!(typeof this._xhr > "u" || this._xhr === null)) {
      if (this._xhr.onreadystatechange = yg, e)
        try {
          this._xhr.abort();
        } catch {
        }
      typeof document < "u" && delete Qt.requests[this._index], this._xhr = null;
    }
  }
  /**
   * Called upon load.
   *
   * @private
   */
  _onLoad() {
    const e = this._xhr.responseText;
    e !== null && (this.emitReserved("data", e), this.emitReserved("success"), this._cleanup());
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
Qt.requestsCount = 0;
Qt.requests = {};
if (typeof document < "u") {
  if (typeof attachEvent == "function")
    attachEvent("onunload", ol);
  else if (typeof addEventListener == "function") {
    const t = "onpagehide" in Mt ? "pagehide" : "unload";
    addEventListener(t, ol, !1);
  }
}
function ol() {
  for (let t in Qt.requests)
    Qt.requests.hasOwnProperty(t) && Qt.requests[t].abort();
}
const vg = function() {
  const t = Kc({
    xdomain: !1
  });
  return t && t.responseType !== null;
}();
class wg extends bg {
  constructor(e) {
    super(e);
    const s = e && e.forceBase64;
    this.supportsBinary = vg && !s;
  }
  request(e = {}) {
    return Object.assign(e, { xd: this.xd }, this.opts), new Qt(Kc, this.uri(), e);
  }
}
function Kc(t) {
  const e = t.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!e || _g))
      return new XMLHttpRequest();
  } catch {
  }
  if (!e)
    try {
      return new Mt[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const Gc = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class kg extends Uo {
  get name() {
    return "websocket";
  }
  doOpen() {
    const e = this.uri(), s = this.opts.protocols, n = Gc ? {} : Wc(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
    this.opts.extraHeaders && (n.headers = this.opts.extraHeaders);
    try {
      this.ws = this.createSocket(e, s, n);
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
    }, this.ws.onclose = (e) => this.onClose({
      description: "websocket connection closed",
      context: e
    }), this.ws.onmessage = (e) => this.onData(e.data), this.ws.onerror = (e) => this.onError("websocket error", e);
  }
  write(e) {
    this.writable = !1;
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = s === e.length - 1;
      Do(n, this.supportsBinary, (o) => {
        try {
          this.doWrite(n, o);
        } catch {
        }
        i && ir(() => {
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
    const e = this.opts.secure ? "wss" : "ws", s = this.query || {};
    return this.opts.timestampRequests && (s[this.opts.timestampParam] = jc()), this.supportsBinary || (s.b64 = 1), this.createUri(e, s);
  }
}
const Br = Mt.WebSocket || Mt.MozWebSocket;
class Sg extends kg {
  createSocket(e, s, n) {
    return Gc ? new Br(e, s, n) : s ? new Br(e, s) : new Br(e);
  }
  doWrite(e, s) {
    this.ws.send(s);
  }
}
class Ag extends Uo {
  get name() {
    return "webtransport";
  }
  doOpen() {
    try {
      this._transport = new WebTransport(this.createUri("https"), this.opts.transportOptions[this.name]);
    } catch (e) {
      return this.emitReserved("error", e);
    }
    this._transport.closed.then(() => {
      this.onClose();
    }).catch((e) => {
      this.onError("webtransport error", e);
    }), this._transport.ready.then(() => {
      this._transport.createBidirectionalStream().then((e) => {
        const s = rg(Number.MAX_SAFE_INTEGER, this.socket.binaryType), n = e.readable.pipeThrough(s).getReader(), i = ig();
        i.readable.pipeTo(e.writable), this._writer = i.writable.getWriter();
        const o = () => {
          n.read().then(({ done: a, value: c }) => {
            a || (this.onPacket(c), o());
          }).catch((a) => {
          });
        };
        o();
        const r = { type: "open" };
        this.query.sid && (r.data = `{"sid":"${this.query.sid}"}`), this._writer.write(r).then(() => this.onOpen());
      });
    });
  }
  write(e) {
    this.writable = !1;
    for (let s = 0; s < e.length; s++) {
      const n = e[s], i = s === e.length - 1;
      this._writer.write(n).then(() => {
        i && ir(() => {
          this.writable = !0, this.emitReserved("drain");
        }, this.setTimeoutFn);
      });
    }
  }
  doClose() {
    var e;
    (e = this._transport) === null || e === void 0 || e.close();
  }
}
const xg = {
  websocket: Sg,
  webtransport: Ag,
  polling: wg
}, Tg = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, Eg = [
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
function ro(t) {
  if (t.length > 8e3)
    throw "URI too long";
  const e = t, s = t.indexOf("["), n = t.indexOf("]");
  s != -1 && n != -1 && (t = t.substring(0, s) + t.substring(s, n).replace(/:/g, ";") + t.substring(n, t.length));
  let i = Tg.exec(t || ""), o = {}, r = 14;
  for (; r--; )
    o[Eg[r]] = i[r] || "";
  return s != -1 && n != -1 && (o.source = e, o.host = o.host.substring(1, o.host.length - 1).replace(/;/g, ":"), o.authority = o.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), o.ipv6uri = !0), o.pathNames = Cg(o, o.path), o.queryKey = Rg(o, o.query), o;
}
function Cg(t, e) {
  const s = /\/{2,9}/g, n = e.replace(s, "/").split("/");
  return (e.slice(0, 1) == "/" || e.length === 0) && n.splice(0, 1), e.slice(-1) == "/" && n.splice(n.length - 1, 1), n;
}
function Rg(t, e) {
  const s = {};
  return e.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(n, i, o) {
    i && (s[i] = o);
  }), s;
}
const oo = typeof addEventListener == "function" && typeof removeEventListener == "function", Ri = [];
oo && addEventListener("offline", () => {
  Ri.forEach((t) => t());
}, !1);
class vn extends lt {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(e, s) {
    if (super(), this.binaryType = ag, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, e && typeof e == "object" && (s = e, e = null), e) {
      const n = ro(e);
      s.hostname = n.host, s.secure = n.protocol === "https" || n.protocol === "wss", s.port = n.port, n.query && (s.query = n.query);
    } else s.host && (s.hostname = ro(s.host).host);
    rr(this, s), this.secure = s.secure != null ? s.secure : typeof location < "u" && location.protocol === "https:", s.hostname && !s.port && (s.port = this.secure ? "443" : "80"), this.hostname = s.hostname || (typeof location < "u" ? location.hostname : "localhost"), this.port = s.port || (typeof location < "u" && location.port ? location.port : this.secure ? "443" : "80"), this.transports = [], this._transportsByName = {}, s.transports.forEach((n) => {
      const i = n.prototype.name;
      this.transports.push(i), this._transportsByName[i] = n;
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
    }, s), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = pg(this.opts.query)), oo && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
      this.transport && (this.transport.removeAllListeners(), this.transport.close());
    }, addEventListener("beforeunload", this._beforeunloadEventListener, !1)), this.hostname !== "localhost" && (this._offlineEventListener = () => {
      this._onClose("transport close", {
        description: "network connection lost"
      });
    }, Ri.push(this._offlineEventListener))), this.opts.withCredentials && (this._cookieJar = void 0), this._open();
  }
  /**
   * Creates transport of the given type.
   *
   * @param {String} name - transport name
   * @return {Transport}
   * @private
   */
  createTransport(e) {
    const s = Object.assign({}, this.opts.query);
    s.EIO = Hc, s.transport = e, this.id && (s.sid = this.id);
    const n = Object.assign({}, this.opts, {
      query: s,
      socket: this,
      hostname: this.hostname,
      secure: this.secure,
      port: this.port
    }, this.opts.transportOptions[e]);
    return new this._transportsByName[e](n);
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
    const e = this.opts.rememberUpgrade && vn.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
    this.readyState = "opening";
    const s = this.createTransport(e);
    s.open(), this.setTransport(s);
  }
  /**
   * Sets the current transport. Disables the existing one (if any).
   *
   * @private
   */
  setTransport(e) {
    this.transport && this.transport.removeAllListeners(), this.transport = e, e.on("drain", this._onDrain.bind(this)).on("packet", this._onPacket.bind(this)).on("error", this._onError.bind(this)).on("close", (s) => this._onClose("transport close", s));
  }
  /**
   * Called when connection is deemed open.
   *
   * @private
   */
  onOpen() {
    this.readyState = "open", vn.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush();
  }
  /**
   * Handles a packet.
   *
   * @private
   */
  _onPacket(e) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing")
      switch (this.emitReserved("packet", e), this.emitReserved("heartbeat"), e.type) {
        case "open":
          this.onHandshake(JSON.parse(e.data));
          break;
        case "ping":
          this._sendPacket("pong"), this.emitReserved("ping"), this.emitReserved("pong"), this._resetPingTimeout();
          break;
        case "error":
          const s = new Error("server error");
          s.code = e.data, this._onError(s);
          break;
        case "message":
          this.emitReserved("data", e.data), this.emitReserved("message", e.data);
          break;
      }
  }
  /**
   * Called upon handshake completion.
   *
   * @param {Object} data - handshake obj
   * @private
   */
  onHandshake(e) {
    this.emitReserved("handshake", e), this.id = e.sid, this.transport.query.sid = e.sid, this._pingInterval = e.pingInterval, this._pingTimeout = e.pingTimeout, this._maxPayload = e.maxPayload, this.onOpen(), this.readyState !== "closed" && this._resetPingTimeout();
  }
  /**
   * Sets and resets ping timeout timer based on server pings.
   *
   * @private
   */
  _resetPingTimeout() {
    this.clearTimeoutFn(this._pingTimeoutTimer);
    const e = this._pingInterval + this._pingTimeout;
    this._pingTimeoutTime = Date.now() + e, this._pingTimeoutTimer = this.setTimeoutFn(() => {
      this._onClose("ping timeout");
    }, e), this.opts.autoUnref && this._pingTimeoutTimer.unref();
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
      const e = this._getWritablePackets();
      this.transport.send(e), this._prevBufferLen = e.length, this.emitReserved("flush");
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
    let s = 1;
    for (let n = 0; n < this.writeBuffer.length; n++) {
      const i = this.writeBuffer[n].data;
      if (i && (s += fg(i)), n > 0 && s > this._maxPayload)
        return this.writeBuffer.slice(0, n);
      s += 2;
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
    const e = Date.now() > this._pingTimeoutTime;
    return e && (this._pingTimeoutTime = 0, ir(() => {
      this._onClose("ping timeout");
    }, this.setTimeoutFn)), e;
  }
  /**
   * Sends a message.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  write(e, s, n) {
    return this._sendPacket("message", e, s, n), this;
  }
  /**
   * Sends a message. Alias of {@link Socket#write}.
   *
   * @param {String} msg - message.
   * @param {Object} options.
   * @param {Function} fn - callback function.
   * @return {Socket} for chaining.
   */
  send(e, s, n) {
    return this._sendPacket("message", e, s, n), this;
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
  _sendPacket(e, s, n, i) {
    if (typeof s == "function" && (i = s, s = void 0), typeof n == "function" && (i = n, n = null), this.readyState === "closing" || this.readyState === "closed")
      return;
    n = n || {}, n.compress = n.compress !== !1;
    const o = {
      type: e,
      data: s,
      options: n
    };
    this.emitReserved("packetCreate", o), this.writeBuffer.push(o), i && this.once("flush", i), this.flush();
  }
  /**
   * Closes the connection.
   */
  close() {
    const e = () => {
      this._onClose("forced close"), this.transport.close();
    }, s = () => {
      this.off("upgrade", s), this.off("upgradeError", s), e();
    }, n = () => {
      this.once("upgrade", s), this.once("upgradeError", s);
    };
    return (this.readyState === "opening" || this.readyState === "open") && (this.readyState = "closing", this.writeBuffer.length ? this.once("drain", () => {
      this.upgrading ? n() : e();
    }) : this.upgrading ? n() : e()), this;
  }
  /**
   * Called upon transport error
   *
   * @private
   */
  _onError(e) {
    if (vn.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
      return this.transports.shift(), this._open();
    this.emitReserved("error", e), this._onClose("transport error", e);
  }
  /**
   * Called upon transport close.
   *
   * @private
   */
  _onClose(e, s) {
    if (this.readyState === "opening" || this.readyState === "open" || this.readyState === "closing") {
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), oo && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const n = Ri.indexOf(this._offlineEventListener);
        n !== -1 && Ri.splice(n, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", e, s), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
}
vn.protocol = Hc;
class Ig extends vn {
  constructor() {
    super(...arguments), this._upgrades = [];
  }
  onOpen() {
    if (super.onOpen(), this.readyState === "open" && this.opts.upgrade)
      for (let e = 0; e < this._upgrades.length; e++)
        this._probe(this._upgrades[e]);
  }
  /**
   * Probes a transport.
   *
   * @param {String} name - transport name
   * @private
   */
  _probe(e) {
    let s = this.createTransport(e), n = !1;
    vn.priorWebsocketSuccess = !1;
    const i = () => {
      n || (s.send([{ type: "ping", data: "probe" }]), s.once("packet", (b) => {
        if (!n)
          if (b.type === "pong" && b.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", s), !s)
              return;
            vn.priorWebsocketSuccess = s.name === "websocket", this.transport.pause(() => {
              n || this.readyState !== "closed" && (f(), this.setTransport(s), s.send([{ type: "upgrade" }]), this.emitReserved("upgrade", s), s = null, this.upgrading = !1, this.flush());
            });
          } else {
            const g = new Error("probe error");
            g.transport = s.name, this.emitReserved("upgradeError", g);
          }
      }));
    };
    function o() {
      n || (n = !0, f(), s.close(), s = null);
    }
    const r = (b) => {
      const g = new Error("probe error: " + b);
      g.transport = s.name, o(), this.emitReserved("upgradeError", g);
    };
    function a() {
      r("transport closed");
    }
    function c() {
      r("socket closed");
    }
    function u(b) {
      s && b.name !== s.name && o();
    }
    const f = () => {
      s.removeListener("open", i), s.removeListener("error", r), s.removeListener("close", a), this.off("close", c), this.off("upgrading", u);
    };
    s.once("open", i), s.once("error", r), s.once("close", a), this.once("close", c), this.once("upgrading", u), this._upgrades.indexOf("webtransport") !== -1 && e !== "webtransport" ? this.setTimeoutFn(() => {
      n || s.open();
    }, 200) : s.open();
  }
  onHandshake(e) {
    this._upgrades = this._filterUpgrades(e.upgrades), super.onHandshake(e);
  }
  /**
   * Filters upgrades, returning only those matching client transports.
   *
   * @param {Array} upgrades - server upgrades
   * @private
   */
  _filterUpgrades(e) {
    const s = [];
    for (let n = 0; n < e.length; n++)
      ~this.transports.indexOf(e[n]) && s.push(e[n]);
    return s;
  }
}
let Lg = class extends Ig {
  constructor(e, s = {}) {
    const n = typeof e == "object" ? e : s;
    (!n.transports || n.transports && typeof n.transports[0] == "string") && (n.transports = (n.transports || ["polling", "websocket", "webtransport"]).map((i) => xg[i]).filter((i) => !!i)), super(e, n);
  }
};
function Og(t, e = "", s) {
  let n = t;
  s = s || typeof location < "u" && location, t == null && (t = s.protocol + "//" + s.host), typeof t == "string" && (t.charAt(0) === "/" && (t.charAt(1) === "/" ? t = s.protocol + t : t = s.host + t), /^(https?|wss?):\/\//.test(t) || (typeof s < "u" ? t = s.protocol + "//" + t : t = "https://" + t), n = ro(t)), n.port || (/^(http|ws)$/.test(n.protocol) ? n.port = "80" : /^(http|ws)s$/.test(n.protocol) && (n.port = "443")), n.path = n.path || "/";
  const o = n.host.indexOf(":") !== -1 ? "[" + n.host + "]" : n.host;
  return n.id = n.protocol + "://" + o + ":" + n.port + e, n.href = n.protocol + "://" + o + (s && s.port === n.port ? "" : ":" + n.port), n;
}
const Fg = typeof ArrayBuffer == "function", Mg = (t) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(t) : t.buffer instanceof ArrayBuffer, Yc = Object.prototype.toString, Pg = typeof Blob == "function" || typeof Blob < "u" && Yc.call(Blob) === "[object BlobConstructor]", Ng = typeof File == "function" || typeof File < "u" && Yc.call(File) === "[object FileConstructor]";
function zo(t) {
  return Fg && (t instanceof ArrayBuffer || Mg(t)) || Pg && t instanceof Blob || Ng && t instanceof File;
}
function Ii(t, e) {
  if (!t || typeof t != "object")
    return !1;
  if (Array.isArray(t)) {
    for (let s = 0, n = t.length; s < n; s++)
      if (Ii(t[s]))
        return !0;
    return !1;
  }
  if (zo(t))
    return !0;
  if (t.toJSON && typeof t.toJSON == "function" && arguments.length === 1)
    return Ii(t.toJSON(), !0);
  for (const s in t)
    if (Object.prototype.hasOwnProperty.call(t, s) && Ii(t[s]))
      return !0;
  return !1;
}
function Dg(t) {
  const e = [], s = t.data, n = t;
  return n.data = ao(s, e), n.attachments = e.length, { packet: n, buffers: e };
}
function ao(t, e) {
  if (!t)
    return t;
  if (zo(t)) {
    const s = { _placeholder: !0, num: e.length };
    return e.push(t), s;
  } else if (Array.isArray(t)) {
    const s = new Array(t.length);
    for (let n = 0; n < t.length; n++)
      s[n] = ao(t[n], e);
    return s;
  } else if (typeof t == "object" && !(t instanceof Date)) {
    const s = {};
    for (const n in t)
      Object.prototype.hasOwnProperty.call(t, n) && (s[n] = ao(t[n], e));
    return s;
  }
  return t;
}
function Bg(t, e) {
  return t.data = lo(t.data, e), delete t.attachments, t;
}
function lo(t, e) {
  if (!t)
    return t;
  if (t && t._placeholder === !0) {
    if (typeof t.num == "number" && t.num >= 0 && t.num < e.length)
      return e[t.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(t))
    for (let s = 0; s < t.length; s++)
      t[s] = lo(t[s], e);
  else if (typeof t == "object")
    for (const s in t)
      Object.prototype.hasOwnProperty.call(t, s) && (t[s] = lo(t[s], e));
  return t;
}
const Ug = [
  "connect",
  "connect_error",
  "disconnect",
  "disconnecting",
  "newListener",
  "removeListener"
  // used by the Node.js EventEmitter
];
var Fe;
(function(t) {
  t[t.CONNECT = 0] = "CONNECT", t[t.DISCONNECT = 1] = "DISCONNECT", t[t.EVENT = 2] = "EVENT", t[t.ACK = 3] = "ACK", t[t.CONNECT_ERROR = 4] = "CONNECT_ERROR", t[t.BINARY_EVENT = 5] = "BINARY_EVENT", t[t.BINARY_ACK = 6] = "BINARY_ACK";
})(Fe || (Fe = {}));
class zg {
  /**
   * Encoder constructor
   *
   * @param {function} replacer - custom replacer to pass down to JSON.parse
   */
  constructor(e) {
    this.replacer = e;
  }
  /**
   * Encode a packet as a single string if non-binary, or as a
   * buffer sequence, depending on packet type.
   *
   * @param {Object} obj - packet object
   */
  encode(e) {
    return (e.type === Fe.EVENT || e.type === Fe.ACK) && Ii(e) ? this.encodeAsBinary({
      type: e.type === Fe.EVENT ? Fe.BINARY_EVENT : Fe.BINARY_ACK,
      nsp: e.nsp,
      data: e.data,
      id: e.id
    }) : [this.encodeAsString(e)];
  }
  /**
   * Encode packet as string.
   */
  encodeAsString(e) {
    let s = "" + e.type;
    return (e.type === Fe.BINARY_EVENT || e.type === Fe.BINARY_ACK) && (s += e.attachments + "-"), e.nsp && e.nsp !== "/" && (s += e.nsp + ","), e.id != null && (s += e.id), e.data != null && (s += JSON.stringify(e.data, this.replacer)), s;
  }
  /**
   * Encode packet as 'buffer sequence' by removing blobs, and
   * deconstructing packet into object with placeholders and
   * a list of buffers.
   */
  encodeAsBinary(e) {
    const s = Dg(e), n = this.encodeAsString(s.packet), i = s.buffers;
    return i.unshift(n), i;
  }
}
function al(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
class qo extends lt {
  /**
   * Decoder constructor
   *
   * @param {function} reviver - custom reviver to pass down to JSON.stringify
   */
  constructor(e) {
    super(), this.reviver = e;
  }
  /**
   * Decodes an encoded packet string into packet JSON.
   *
   * @param {String} obj - encoded packet
   */
  add(e) {
    let s;
    if (typeof e == "string") {
      if (this.reconstructor)
        throw new Error("got plaintext data when reconstructing a packet");
      s = this.decodeString(e);
      const n = s.type === Fe.BINARY_EVENT;
      n || s.type === Fe.BINARY_ACK ? (s.type = n ? Fe.EVENT : Fe.ACK, this.reconstructor = new qg(s), s.attachments === 0 && super.emitReserved("decoded", s)) : super.emitReserved("decoded", s);
    } else if (zo(e) || e.base64)
      if (this.reconstructor)
        s = this.reconstructor.takeBinaryData(e), s && (this.reconstructor = null, super.emitReserved("decoded", s));
      else
        throw new Error("got binary data when not reconstructing a packet");
    else
      throw new Error("Unknown type: " + e);
  }
  /**
   * Decode a packet String (JSON data)
   *
   * @param {String} str
   * @return {Object} packet
   */
  decodeString(e) {
    let s = 0;
    const n = {
      type: Number(e.charAt(0))
    };
    if (Fe[n.type] === void 0)
      throw new Error("unknown packet type " + n.type);
    if (n.type === Fe.BINARY_EVENT || n.type === Fe.BINARY_ACK) {
      const o = s + 1;
      for (; e.charAt(++s) !== "-" && s != e.length; )
        ;
      const r = e.substring(o, s);
      if (r != Number(r) || e.charAt(s) !== "-")
        throw new Error("Illegal attachments");
      n.attachments = Number(r);
    }
    if (e.charAt(s + 1) === "/") {
      const o = s + 1;
      for (; ++s && !(e.charAt(s) === "," || s === e.length); )
        ;
      n.nsp = e.substring(o, s);
    } else
      n.nsp = "/";
    const i = e.charAt(s + 1);
    if (i !== "" && Number(i) == i) {
      const o = s + 1;
      for (; ++s; ) {
        const r = e.charAt(s);
        if (r == null || Number(r) != r) {
          --s;
          break;
        }
        if (s === e.length)
          break;
      }
      n.id = Number(e.substring(o, s + 1));
    }
    if (e.charAt(++s)) {
      const o = this.tryParse(e.substr(s));
      if (qo.isPayloadValid(n.type, o))
        n.data = o;
      else
        throw new Error("invalid payload");
    }
    return n;
  }
  tryParse(e) {
    try {
      return JSON.parse(e, this.reviver);
    } catch {
      return !1;
    }
  }
  static isPayloadValid(e, s) {
    switch (e) {
      case Fe.CONNECT:
        return al(s);
      case Fe.DISCONNECT:
        return s === void 0;
      case Fe.CONNECT_ERROR:
        return typeof s == "string" || al(s);
      case Fe.EVENT:
      case Fe.BINARY_EVENT:
        return Array.isArray(s) && (typeof s[0] == "number" || typeof s[0] == "string" && Ug.indexOf(s[0]) === -1);
      case Fe.ACK:
      case Fe.BINARY_ACK:
        return Array.isArray(s);
    }
  }
  /**
   * Deallocates a parser's resources
   */
  destroy() {
    this.reconstructor && (this.reconstructor.finishedReconstruction(), this.reconstructor = null);
  }
}
class qg {
  constructor(e) {
    this.packet = e, this.buffers = [], this.reconPack = e;
  }
  /**
   * Method to be called when binary data received from connection
   * after a BINARY_EVENT packet.
   *
   * @param {Buffer | ArrayBuffer} binData - the raw binary data received
   * @return {null | Object} returns null if more binary data is expected or
   *   a reconstructed packet object if all buffers have been received.
   */
  takeBinaryData(e) {
    if (this.buffers.push(e), this.buffers.length === this.reconPack.attachments) {
      const s = Bg(this.reconPack, this.buffers);
      return this.finishedReconstruction(), s;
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
const Hg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: qo,
  Encoder: zg,
  get PacketType() {
    return Fe;
  }
}, Symbol.toStringTag, { value: "Module" }));
function Ht(t, e, s) {
  return t.on(e, s), function() {
    t.off(e, s);
  };
}
const Wg = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class Xc extends lt {
  /**
   * `Socket` constructor.
   */
  constructor(e, s, n) {
    super(), this.connected = !1, this.recovered = !1, this.receiveBuffer = [], this.sendBuffer = [], this._queue = [], this._queueSeq = 0, this.ids = 0, this.acks = {}, this.flags = {}, this.io = e, this.nsp = s, n && n.auth && (this.auth = n.auth), this._opts = Object.assign({}, n), this.io._autoConnect && this.open();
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
    const e = this.io;
    this.subs = [
      Ht(e, "open", this.onopen.bind(this)),
      Ht(e, "packet", this.onpacket.bind(this)),
      Ht(e, "error", this.onerror.bind(this)),
      Ht(e, "close", this.onclose.bind(this))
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
  send(...e) {
    return e.unshift("message"), this.emit.apply(this, e), this;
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
  emit(e, ...s) {
    var n, i, o;
    if (Wg.hasOwnProperty(e))
      throw new Error('"' + e.toString() + '" is a reserved event name');
    if (s.unshift(e), this._opts.retries && !this.flags.fromQueue && !this.flags.volatile)
      return this._addToQueue(s), this;
    const r = {
      type: Fe.EVENT,
      data: s
    };
    if (r.options = {}, r.options.compress = this.flags.compress !== !1, typeof s[s.length - 1] == "function") {
      const f = this.ids++, b = s.pop();
      this._registerAckCallback(f, b), r.id = f;
    }
    const a = (i = (n = this.io.engine) === null || n === void 0 ? void 0 : n.transport) === null || i === void 0 ? void 0 : i.writable, c = this.connected && !(!((o = this.io.engine) === null || o === void 0) && o._hasPingExpired());
    return this.flags.volatile && !a || (c ? (this.notifyOutgoingListeners(r), this.packet(r)) : this.sendBuffer.push(r)), this.flags = {}, this;
  }
  /**
   * @private
   */
  _registerAckCallback(e, s) {
    var n;
    const i = (n = this.flags.timeout) !== null && n !== void 0 ? n : this._opts.ackTimeout;
    if (i === void 0) {
      this.acks[e] = s;
      return;
    }
    const o = this.io.setTimeoutFn(() => {
      delete this.acks[e];
      for (let a = 0; a < this.sendBuffer.length; a++)
        this.sendBuffer[a].id === e && this.sendBuffer.splice(a, 1);
      s.call(this, new Error("operation has timed out"));
    }, i), r = (...a) => {
      this.io.clearTimeoutFn(o), s.apply(this, a);
    };
    r.withError = !0, this.acks[e] = r;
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
  emitWithAck(e, ...s) {
    return new Promise((n, i) => {
      const o = (r, a) => r ? i(r) : n(a);
      o.withError = !0, s.push(o), this.emit(e, ...s);
    });
  }
  /**
   * Add the packet to the queue.
   * @param args
   * @private
   */
  _addToQueue(e) {
    let s;
    typeof e[e.length - 1] == "function" && (s = e.pop());
    const n = {
      id: this._queueSeq++,
      tryCount: 0,
      pending: !1,
      args: e,
      flags: Object.assign({ fromQueue: !0 }, this.flags)
    };
    e.push((i, ...o) => n !== this._queue[0] ? void 0 : (i !== null ? n.tryCount > this._opts.retries && (this._queue.shift(), s && s(i)) : (this._queue.shift(), s && s(null, ...o)), n.pending = !1, this._drainQueue())), this._queue.push(n), this._drainQueue();
  }
  /**
   * Send the first packet of the queue, and wait for an acknowledgement from the server.
   * @param force - whether to resend a packet that has not been acknowledged yet
   *
   * @private
   */
  _drainQueue(e = !1) {
    if (!this.connected || this._queue.length === 0)
      return;
    const s = this._queue[0];
    s.pending && !e || (s.pending = !0, s.tryCount++, this.flags = s.flags, this.emit.apply(this, s.args));
  }
  /**
   * Sends a packet.
   *
   * @param packet
   * @private
   */
  packet(e) {
    e.nsp = this.nsp, this.io._packet(e);
  }
  /**
   * Called upon engine `open`.
   *
   * @private
   */
  onopen() {
    typeof this.auth == "function" ? this.auth((e) => {
      this._sendConnectPacket(e);
    }) : this._sendConnectPacket(this.auth);
  }
  /**
   * Sends a CONNECT packet to initiate the Socket.IO session.
   *
   * @param data
   * @private
   */
  _sendConnectPacket(e) {
    this.packet({
      type: Fe.CONNECT,
      data: this._pid ? Object.assign({ pid: this._pid, offset: this._lastOffset }, e) : e
    });
  }
  /**
   * Called upon engine or manager `error`.
   *
   * @param err
   * @private
   */
  onerror(e) {
    this.connected || this.emitReserved("connect_error", e);
  }
  /**
   * Called upon engine `close`.
   *
   * @param reason
   * @param description
   * @private
   */
  onclose(e, s) {
    this.connected = !1, delete this.id, this.emitReserved("disconnect", e, s), this._clearAcks();
  }
  /**
   * Clears the acknowledgement handlers upon disconnection, since the client will never receive an acknowledgement from
   * the server.
   *
   * @private
   */
  _clearAcks() {
    Object.keys(this.acks).forEach((e) => {
      if (!this.sendBuffer.some((n) => String(n.id) === e)) {
        const n = this.acks[e];
        delete this.acks[e], n.withError && n.call(this, new Error("socket has been disconnected"));
      }
    });
  }
  /**
   * Called with socket packet.
   *
   * @param packet
   * @private
   */
  onpacket(e) {
    if (e.nsp === this.nsp)
      switch (e.type) {
        case Fe.CONNECT:
          e.data && e.data.sid ? this.onconnect(e.data.sid, e.data.pid) : this.emitReserved("connect_error", new Error("It seems you are trying to reach a Socket.IO server in v2.x with a v3.x client, but they are not compatible (more information here: https://socket.io/docs/v3/migrating-from-2-x-to-3-0/)"));
          break;
        case Fe.EVENT:
        case Fe.BINARY_EVENT:
          this.onevent(e);
          break;
        case Fe.ACK:
        case Fe.BINARY_ACK:
          this.onack(e);
          break;
        case Fe.DISCONNECT:
          this.ondisconnect();
          break;
        case Fe.CONNECT_ERROR:
          this.destroy();
          const n = new Error(e.data.message);
          n.data = e.data.data, this.emitReserved("connect_error", n);
          break;
      }
  }
  /**
   * Called upon a server event.
   *
   * @param packet
   * @private
   */
  onevent(e) {
    const s = e.data || [];
    e.id != null && s.push(this.ack(e.id)), this.connected ? this.emitEvent(s) : this.receiveBuffer.push(Object.freeze(s));
  }
  emitEvent(e) {
    if (this._anyListeners && this._anyListeners.length) {
      const s = this._anyListeners.slice();
      for (const n of s)
        n.apply(this, e);
    }
    super.emit.apply(this, e), this._pid && e.length && typeof e[e.length - 1] == "string" && (this._lastOffset = e[e.length - 1]);
  }
  /**
   * Produces an ack callback to emit with an event.
   *
   * @private
   */
  ack(e) {
    const s = this;
    let n = !1;
    return function(...i) {
      n || (n = !0, s.packet({
        type: Fe.ACK,
        id: e,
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
  onack(e) {
    const s = this.acks[e.id];
    typeof s == "function" && (delete this.acks[e.id], s.withError && e.data.unshift(null), s.apply(this, e.data));
  }
  /**
   * Called upon server connect.
   *
   * @private
   */
  onconnect(e, s) {
    this.id = e, this.recovered = s && this._pid === s, this._pid = s, this.connected = !0, this.emitBuffered(), this.emitReserved("connect"), this._drainQueue(!0);
  }
  /**
   * Emit buffered events (received and emitted).
   *
   * @private
   */
  emitBuffered() {
    this.receiveBuffer.forEach((e) => this.emitEvent(e)), this.receiveBuffer = [], this.sendBuffer.forEach((e) => {
      this.notifyOutgoingListeners(e), this.packet(e);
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
    this.subs && (this.subs.forEach((e) => e()), this.subs = void 0), this.io._destroy(this);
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
    return this.connected && this.packet({ type: Fe.DISCONNECT }), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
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
  compress(e) {
    return this.flags.compress = e, this;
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
  timeout(e) {
    return this.flags.timeout = e, this;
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
  onAny(e) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.push(e), this;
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
  prependAny(e) {
    return this._anyListeners = this._anyListeners || [], this._anyListeners.unshift(e), this;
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
  offAny(e) {
    if (!this._anyListeners)
      return this;
    if (e) {
      const s = this._anyListeners;
      for (let n = 0; n < s.length; n++)
        if (e === s[n])
          return s.splice(n, 1), this;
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
  onAnyOutgoing(e) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.push(e), this;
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
  prependAnyOutgoing(e) {
    return this._anyOutgoingListeners = this._anyOutgoingListeners || [], this._anyOutgoingListeners.unshift(e), this;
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
  offAnyOutgoing(e) {
    if (!this._anyOutgoingListeners)
      return this;
    if (e) {
      const s = this._anyOutgoingListeners;
      for (let n = 0; n < s.length; n++)
        if (e === s[n])
          return s.splice(n, 1), this;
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
  notifyOutgoingListeners(e) {
    if (this._anyOutgoingListeners && this._anyOutgoingListeners.length) {
      const s = this._anyOutgoingListeners.slice();
      for (const n of s)
        n.apply(this, e.data);
    }
  }
}
function ns(t) {
  t = t || {}, this.ms = t.min || 100, this.max = t.max || 1e4, this.factor = t.factor || 2, this.jitter = t.jitter > 0 && t.jitter <= 1 ? t.jitter : 0, this.attempts = 0;
}
ns.prototype.duration = function() {
  var t = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var e = Math.random(), s = Math.floor(e * this.jitter * t);
    t = (Math.floor(e * 10) & 1) == 0 ? t - s : t + s;
  }
  return Math.min(t, this.max) | 0;
};
ns.prototype.reset = function() {
  this.attempts = 0;
};
ns.prototype.setMin = function(t) {
  this.ms = t;
};
ns.prototype.setMax = function(t) {
  this.max = t;
};
ns.prototype.setJitter = function(t) {
  this.jitter = t;
};
class co extends lt {
  constructor(e, s) {
    var n;
    super(), this.nsps = {}, this.subs = [], e && typeof e == "object" && (s = e, e = void 0), s = s || {}, s.path = s.path || "/socket.io", this.opts = s, rr(this, s), this.reconnection(s.reconnection !== !1), this.reconnectionAttempts(s.reconnectionAttempts || 1 / 0), this.reconnectionDelay(s.reconnectionDelay || 1e3), this.reconnectionDelayMax(s.reconnectionDelayMax || 5e3), this.randomizationFactor((n = s.randomizationFactor) !== null && n !== void 0 ? n : 0.5), this.backoff = new ns({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(s.timeout == null ? 2e4 : s.timeout), this._readyState = "closed", this.uri = e;
    const i = s.parser || Hg;
    this.encoder = new i.Encoder(), this.decoder = new i.Decoder(), this._autoConnect = s.autoConnect !== !1, this._autoConnect && this.open();
  }
  reconnection(e) {
    return arguments.length ? (this._reconnection = !!e, e || (this.skipReconnect = !0), this) : this._reconnection;
  }
  reconnectionAttempts(e) {
    return e === void 0 ? this._reconnectionAttempts : (this._reconnectionAttempts = e, this);
  }
  reconnectionDelay(e) {
    var s;
    return e === void 0 ? this._reconnectionDelay : (this._reconnectionDelay = e, (s = this.backoff) === null || s === void 0 || s.setMin(e), this);
  }
  randomizationFactor(e) {
    var s;
    return e === void 0 ? this._randomizationFactor : (this._randomizationFactor = e, (s = this.backoff) === null || s === void 0 || s.setJitter(e), this);
  }
  reconnectionDelayMax(e) {
    var s;
    return e === void 0 ? this._reconnectionDelayMax : (this._reconnectionDelayMax = e, (s = this.backoff) === null || s === void 0 || s.setMax(e), this);
  }
  timeout(e) {
    return arguments.length ? (this._timeout = e, this) : this._timeout;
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
  open(e) {
    if (~this._readyState.indexOf("open"))
      return this;
    this.engine = new Lg(this.uri, this.opts);
    const s = this.engine, n = this;
    this._readyState = "opening", this.skipReconnect = !1;
    const i = Ht(s, "open", function() {
      n.onopen(), e && e();
    }), o = (a) => {
      this.cleanup(), this._readyState = "closed", this.emitReserved("error", a), e ? e(a) : this.maybeReconnectOnOpen();
    }, r = Ht(s, "error", o);
    if (this._timeout !== !1) {
      const a = this._timeout, c = this.setTimeoutFn(() => {
        i(), o(new Error("timeout")), s.close();
      }, a);
      this.opts.autoUnref && c.unref(), this.subs.push(() => {
        this.clearTimeoutFn(c);
      });
    }
    return this.subs.push(i), this.subs.push(r), this;
  }
  /**
   * Alias for open()
   *
   * @return self
   * @public
   */
  connect(e) {
    return this.open(e);
  }
  /**
   * Called upon transport open.
   *
   * @private
   */
  onopen() {
    this.cleanup(), this._readyState = "open", this.emitReserved("open");
    const e = this.engine;
    this.subs.push(
      Ht(e, "ping", this.onping.bind(this)),
      Ht(e, "data", this.ondata.bind(this)),
      Ht(e, "error", this.onerror.bind(this)),
      Ht(e, "close", this.onclose.bind(this)),
      // @ts-ignore
      Ht(this.decoder, "decoded", this.ondecoded.bind(this))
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
  ondata(e) {
    try {
      this.decoder.add(e);
    } catch (s) {
      this.onclose("parse error", s);
    }
  }
  /**
   * Called when parser fully decodes a packet.
   *
   * @private
   */
  ondecoded(e) {
    ir(() => {
      this.emitReserved("packet", e);
    }, this.setTimeoutFn);
  }
  /**
   * Called upon socket error.
   *
   * @private
   */
  onerror(e) {
    this.emitReserved("error", e);
  }
  /**
   * Creates a new socket for the given `nsp`.
   *
   * @return {Socket}
   * @public
   */
  socket(e, s) {
    let n = this.nsps[e];
    return n ? this._autoConnect && !n.active && n.connect() : (n = new Xc(this, e, s), this.nsps[e] = n), n;
  }
  /**
   * Called upon a socket close.
   *
   * @param socket
   * @private
   */
  _destroy(e) {
    const s = Object.keys(this.nsps);
    for (const n of s)
      if (this.nsps[n].active)
        return;
    this._close();
  }
  /**
   * Writes a packet.
   *
   * @param packet
   * @private
   */
  _packet(e) {
    const s = this.encoder.encode(e);
    for (let n = 0; n < s.length; n++)
      this.engine.write(s[n], e.options);
  }
  /**
   * Clean up transport subscriptions and packet buffer.
   *
   * @private
   */
  cleanup() {
    this.subs.forEach((e) => e()), this.subs.length = 0, this.decoder.destroy();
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
  onclose(e, s) {
    var n;
    this.cleanup(), (n = this.engine) === null || n === void 0 || n.close(), this.backoff.reset(), this._readyState = "closed", this.emitReserved("close", e, s), this._reconnection && !this.skipReconnect && this.reconnect();
  }
  /**
   * Attempt a reconnection.
   *
   * @private
   */
  reconnect() {
    if (this._reconnecting || this.skipReconnect)
      return this;
    const e = this;
    if (this.backoff.attempts >= this._reconnectionAttempts)
      this.backoff.reset(), this.emitReserved("reconnect_failed"), this._reconnecting = !1;
    else {
      const s = this.backoff.duration();
      this._reconnecting = !0;
      const n = this.setTimeoutFn(() => {
        e.skipReconnect || (this.emitReserved("reconnect_attempt", e.backoff.attempts), !e.skipReconnect && e.open((i) => {
          i ? (e._reconnecting = !1, e.reconnect(), this.emitReserved("reconnect_error", i)) : e.onreconnect();
        }));
      }, s);
      this.opts.autoUnref && n.unref(), this.subs.push(() => {
        this.clearTimeoutFn(n);
      });
    }
  }
  /**
   * Called upon successful reconnect.
   *
   * @private
   */
  onreconnect() {
    const e = this.backoff.attempts;
    this._reconnecting = !1, this.backoff.reset(), this.emitReserved("reconnect", e);
  }
}
const ws = {};
function Li(t, e) {
  typeof t == "object" && (e = t, t = void 0), e = e || {};
  const s = Og(t, e.path || "/socket.io"), n = s.source, i = s.id, o = s.path, r = ws[i] && o in ws[i].nsps, a = e.forceNew || e["force new connection"] || e.multiplex === !1 || r;
  let c;
  return a ? c = new co(n, e) : (ws[i] || (ws[i] = new co(n, e)), c = ws[i]), s.query && !e.query && (e.query = s.queryKey), c.socket(s.path, e);
}
Object.assign(Li, {
  Manager: co,
  Socket: Xc,
  io: Li,
  connect: Li
});
function jg() {
  const t = ne([]), e = ne(!1), s = ne(""), n = ne(!1), i = ne(!1), o = ne(!1), r = ne("connecting"), a = ne(0), c = 5, u = ne({}), f = ne(null), b = ne("");
  let g = null, O = null, M = null, W = null, Ee, le;
  const ye = (N) => {
    Ee = N, N && localStorage.setItem("ctid", N);
  }, ce = (N) => {
    le = N;
  }, q = (N) => {
    var d;
    const we = Ee || localStorage.getItem("ctid"), ae = {};
    we && (ae.conversation_token = we), le && (ae.widget_id = le);
    try {
      ae.page_url = window.parent !== window && ((d = window.parent.location) != null && d.href) ? window.parent.location.href : document.referrer || window.location.href;
    } catch {
      ae.page_url = document.referrer || "";
    }
    return g = Li(`${Bs.WS_URL}/widget`, {
      transports: ["websocket"],
      reconnection: !0,
      reconnectionAttempts: c,
      reconnectionDelay: 1e3,
      auth: Object.keys(ae).length > 0 ? ae : void 0
    }), g.on("connect", () => {
      r.value = "connected", a.value = 0;
    }), g.on("disconnect", () => {
      r.value === "connected" && (console.log("Socket disconnected, setting connection status to connecting"), r.value = "connecting");
    }), g.on("connect_error", () => {
      a.value++, console.error("Socket connection failed, attempt:", a.value, "connection status:", r.value), a.value >= c && (r.value = "failed");
    }), g.on("chat_response", (p) => {
      if (e.value = !1, p.session_id ? (console.log("Captured session_id from chat_response:", p.session_id), b.value = p.session_id) : console.warn("No session_id in chat_response data:", p), p.type === "agent_message") {
        const k = {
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
        p.attachments && Array.isArray(p.attachments) && (k.id = p.message_id, k.attachments = p.attachments.map((E, C) => ({
          id: p.message_id * 1e3 + C,
          filename: E.filename,
          file_url: E.file_url,
          content_type: E.content_type,
          file_size: E.file_size
        }))), t.value.push(k);
      } else p.shopify_output && typeof p.shopify_output == "object" && p.shopify_output.products ? t.value.push({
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
      }) : t.value.push({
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
    }), g.on("handle_taken_over", (p) => {
      t.value.push({
        message: `${p.user_name} joined the conversation`,
        message_type: "system",
        created_at: (/* @__PURE__ */ new Date()).toISOString(),
        session_id: p.session_id
      }), u.value = {
        ...u.value,
        human_agent_name: p.user_name,
        human_agent_profile_pic: p.profile_picture
      }, O && O(p);
    }), g.on("session_initialized", (p) => {
      p.session_id && (console.log("Initialized session_id from session_initialized:", p.session_id), b.value = p.session_id);
    }), g.on("error", Me), g.on("chat_history", v), g.on("rating_submitted", re), g.on("display_form", Pe), g.on("form_submitted", te), g.on("workflow_state", et), g.on("workflow_proceeded", fe), g;
  }, j = async () => {
    try {
      return r.value = "connecting", a.value = 0, g && (g.removeAllListeners(), g.disconnect(), g = null), g = q(""), new Promise((N) => {
        g == null || g.on("connect", () => {
          N(!0);
        }), g == null || g.on("connect_error", () => {
          a.value >= c && N(!1);
        });
      });
    } catch (N) {
      return console.error("Socket initialization failed:", N), r.value = "failed", !1;
    }
  }, U = () => (g && g.disconnect(), j()), V = (N) => {
    O = N;
  }, Se = (N) => {
    M = N;
  }, qe = (N) => {
    W = N;
  }, Me = (N) => {
    e.value = !1, s.value = fd(N), n.value = !0, setTimeout(() => {
      n.value = !1, s.value = "";
    }, 5e3);
  }, v = (N) => {
    if (N.type === "chat_history" && Array.isArray(N.messages)) {
      const we = N.messages.map((ae) => {
        var p, k;
        const d = {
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
        return Array.isArray((p = ae.attributes) == null ? void 0 : p.sources) && ae.attributes.sources.length && (d.sources = ae.attributes.sources), (k = ae.attributes) != null && k.shopify_output && typeof ae.attributes.shopify_output == "object" ? {
          ...d,
          message_type: "product",
          shopify_output: ae.attributes.shopify_output
        } : d;
      });
      t.value = [
        ...we.filter(
          (ae) => !t.value.some(
            (d) => d.message === ae.message && d.created_at === ae.created_at
          )
        ),
        ...t.value
      ];
    }
  }, re = (N) => {
    N.success && t.value.push({
      message: "Thank you for your feedback!",
      message_type: "system",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    });
  }, Pe = (N) => {
    var we;
    console.log("Form display handler in composable:", N), e.value = !1, f.value = N.form_data, console.log("Set currentForm in handleDisplayForm:", f.value), ((we = N.form_data) == null ? void 0 : we.form_full_screen) === !0 ? (console.log("Full screen form detected, triggering workflow state callback"), M && M({
      type: "form",
      form_data: N.form_data,
      session_id: N.session_id
    })) : t.value.push({
      message: "",
      message_type: "form",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: N.session_id,
      attributes: {
        form_data: N.form_data
      }
    });
  }, te = (N) => {
    console.log("Form submitted confirmation received, clearing currentForm"), f.value = null, N.success && console.log("Form submitted successfully");
  }, et = (N) => {
    console.log("Workflow state received in composable:", N), (N.type === "form" || N.type === "display_form") && (console.log("Setting currentForm from workflow state:", N.form_data), f.value = N.form_data), M && M(N);
  }, fe = (N) => {
    console.log("Workflow proceeded in composable:", N), W && W(N);
  }, me = async (N, we) => {
    !g || !N || g.emit("submit_rating", {
      rating: N,
      feedback: we
    });
  }, ue = async (N) => {
    var d;
    if (console.log("Submitting form in socket:", N), console.log("Current form in socket:", f.value), console.log("Socket in socket:", g), !g) {
      console.error("No socket available for form submission");
      return;
    }
    if (!N || Object.keys(N).length === 0) {
      console.error("No form data to submit");
      return;
    }
    const ae = ((d = f.value) == null ? void 0 : d.form_type) === "contact" ? "submit_contact_info" : "submit_form";
    console.log(`Emitting ${ae} event with data:`, N), g.emit(ae, {
      form_data: N
    }), f.value = null;
  }, nt = async () => {
    g && (console.log("Getting workflow state 12"), g.emit("get_workflow_state"));
  }, Ze = async () => {
    g && g.emit("proceed_workflow", {});
  }, Ae = async (N, we, ae = []) => {
    if (!g || !N.trim() && ae.length === 0) return;
    u.value.human_agent_name || (e.value = !0);
    const d = {
      message: N,
      message_type: "user",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    };
    ae.length > 0 && (d.attachments = ae.map((p, k) => {
      let E = "";
      if (p.content_type.startsWith("image/")) {
        const C = atob(p.content), R = new Array(C.length);
        for (let P = 0; P < C.length; P++)
          R[P] = C.charCodeAt(P);
        const H = new Uint8Array(R), D = new Blob([H], { type: p.content_type });
        E = URL.createObjectURL(D);
      }
      return {
        id: Date.now() * 1e3 + k,
        // Temporary ID
        filename: p.filename,
        file_url: E,
        // Temporary blob URL, will be replaced
        content_type: p.content_type,
        file_size: p.size,
        _isTemporary: !0
        // Flag to identify temporary attachments
      };
    })), t.value.push(d), g.emit("chat", {
      message: N,
      email: we,
      files: ae
      // Send files with base64 content
    }), o.value = !0;
  }, Qe = () => {
    t.value = [], o.value = !1, b.value = "", e.value = !1, f.value = null;
  };
  return {
    messages: t,
    loading: e,
    errorMessage: s,
    showError: n,
    loadingHistory: i,
    hasStartedChat: o,
    connectionStatus: r,
    sendMessage: Ae,
    endChat: (N = "CUSTOMER_REQUEST") => new Promise((we) => {
      if (!g || !g.connected) {
        Qe(), we();
        return;
      }
      let ae = !1;
      const d = () => {
        ae || (ae = !0, clearTimeout(p), g == null || g.off("chat_ended", d), Qe(), we());
      }, p = setTimeout(d, 3e3);
      g.on("chat_ended", d), g.emit("end_chat", { reason: N });
    }),
    loadChatHistory: async () => {
      if (g)
        try {
          i.value = !0, g.emit("get_chat_history");
        } catch (N) {
          console.error("Failed to load chat history:", N);
        } finally {
          i.value = !1;
        }
    },
    connect: j,
    reconnect: U,
    cleanup: () => {
      g && (g.removeAllListeners(), g.disconnect(), g = null), O = null, M = null, W = null;
    },
    humanAgent: u,
    onTakeover: V,
    submitRating: me,
    currentForm: f,
    submitForm: ue,
    getWorkflowState: nt,
    proceedWorkflow: Ze,
    onWorkflowState: Se,
    onWorkflowProceeded: qe,
    currentSessionId: b,
    setToken: ye,
    setWidgetId: ce,
    startVoice: (N) => {
      if (!(g != null && g.connected)) throw new Error("Chat connection is not ready");
      Object.entries(N).forEach(([we, ae]) => {
        g == null || g.off(we, ae), g == null || g.on(we, ae);
      }), g.emit("voice_start");
    },
    sendVoiceAudio: (N) => {
      g != null && g.connected && g.emit("voice_audio", N);
    },
    stopVoice: (N) => {
      g != null && g.connected && g.emit("voice_end"), N && Object.entries(N).forEach(([we, ae]) => g == null ? void 0 : g.off(we, ae));
    }
  };
}
function Vg(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var Ur = { exports: {} }, ll;
function Kg() {
  return ll || (ll = 1, function(t) {
    (function() {
      function e(h, m, A) {
        return h.call.apply(h.bind, arguments);
      }
      function s(h, m, A) {
        if (!h) throw Error();
        if (2 < arguments.length) {
          var x = Array.prototype.slice.call(arguments, 2);
          return function() {
            var F = Array.prototype.slice.call(arguments);
            return Array.prototype.unshift.apply(F, x), h.apply(m, F);
          };
        }
        return function() {
          return h.apply(m, arguments);
        };
      }
      function n(h, m, A) {
        return n = Function.prototype.bind && Function.prototype.bind.toString().indexOf("native code") != -1 ? e : s, n.apply(null, arguments);
      }
      var i = Date.now || function() {
        return +/* @__PURE__ */ new Date();
      };
      function o(h, m) {
        this.a = h, this.o = m || h, this.c = this.o.document;
      }
      var r = !!window.FontFace;
      function a(h, m, A, x) {
        if (m = h.c.createElement(m), A) for (var F in A) A.hasOwnProperty(F) && (F == "style" ? m.style.cssText = A[F] : m.setAttribute(F, A[F]));
        return x && m.appendChild(h.c.createTextNode(x)), m;
      }
      function c(h, m, A) {
        h = h.c.getElementsByTagName(m)[0], h || (h = document.documentElement), h.insertBefore(A, h.lastChild);
      }
      function u(h) {
        h.parentNode && h.parentNode.removeChild(h);
      }
      function f(h, m, A) {
        m = m || [], A = A || [];
        for (var x = h.className.split(/\s+/), F = 0; F < m.length; F += 1) {
          for (var G = !1, Y = 0; Y < x.length; Y += 1) if (m[F] === x[Y]) {
            G = !0;
            break;
          }
          G || x.push(m[F]);
        }
        for (m = [], F = 0; F < x.length; F += 1) {
          for (G = !1, Y = 0; Y < A.length; Y += 1) if (x[F] === A[Y]) {
            G = !0;
            break;
          }
          G || m.push(x[F]);
        }
        h.className = m.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
      }
      function b(h, m) {
        for (var A = h.className.split(/\s+/), x = 0, F = A.length; x < F; x++) if (A[x] == m) return !0;
        return !1;
      }
      function g(h) {
        return h.o.location.hostname || h.a.location.hostname;
      }
      function O(h, m, A) {
        function x() {
          de && F && G && (de(Y), de = null);
        }
        m = a(h, "link", { rel: "stylesheet", href: m, media: "all" });
        var F = !1, G = !0, Y = null, de = A || null;
        r ? (m.onload = function() {
          F = !0, x();
        }, m.onerror = function() {
          F = !0, Y = Error("Stylesheet failed to load"), x();
        }) : setTimeout(function() {
          F = !0, x();
        }, 0), c(h, "head", m);
      }
      function M(h, m, A, x) {
        var F = h.c.getElementsByTagName("head")[0];
        if (F) {
          var G = a(h, "script", { src: m }), Y = !1;
          return G.onload = G.onreadystatechange = function() {
            Y || this.readyState && this.readyState != "loaded" && this.readyState != "complete" || (Y = !0, A && A(null), G.onload = G.onreadystatechange = null, G.parentNode.tagName == "HEAD" && F.removeChild(G));
          }, F.appendChild(G), setTimeout(function() {
            Y || (Y = !0, A && A(Error("Script load timeout")));
          }, x || 5e3), G;
        }
        return null;
      }
      function W() {
        this.a = 0, this.c = null;
      }
      function Ee(h) {
        return h.a++, function() {
          h.a--, ye(h);
        };
      }
      function le(h, m) {
        h.c = m, ye(h);
      }
      function ye(h) {
        h.a == 0 && h.c && (h.c(), h.c = null);
      }
      function ce(h) {
        this.a = h || "-";
      }
      ce.prototype.c = function(h) {
        for (var m = [], A = 0; A < arguments.length; A++) m.push(arguments[A].replace(/[\W_]+/g, "").toLowerCase());
        return m.join(this.a);
      };
      function q(h, m) {
        this.c = h, this.f = 4, this.a = "n";
        var A = (m || "n4").match(/^([nio])([1-9])$/i);
        A && (this.a = A[1], this.f = parseInt(A[2], 10));
      }
      function j(h) {
        return Se(h) + " " + (h.f + "00") + " 300px " + U(h.c);
      }
      function U(h) {
        var m = [];
        h = h.split(/,\s*/);
        for (var A = 0; A < h.length; A++) {
          var x = h[A].replace(/['"]/g, "");
          x.indexOf(" ") != -1 || /^\d/.test(x) ? m.push("'" + x + "'") : m.push(x);
        }
        return m.join(",");
      }
      function V(h) {
        return h.a + h.f;
      }
      function Se(h) {
        var m = "normal";
        return h.a === "o" ? m = "oblique" : h.a === "i" && (m = "italic"), m;
      }
      function qe(h) {
        var m = 4, A = "n", x = null;
        return h && ((x = h.match(/(normal|oblique|italic)/i)) && x[1] && (A = x[1].substr(0, 1).toLowerCase()), (x = h.match(/([1-9]00|normal|bold)/i)) && x[1] && (/bold/i.test(x[1]) ? m = 7 : /[1-9]00/.test(x[1]) && (m = parseInt(x[1].substr(0, 1), 10)))), A + m;
      }
      function Me(h, m) {
        this.c = h, this.f = h.o.document.documentElement, this.h = m, this.a = new ce("-"), this.j = m.events !== !1, this.g = m.classes !== !1;
      }
      function v(h) {
        h.g && f(h.f, [h.a.c("wf", "loading")]), Pe(h, "loading");
      }
      function re(h) {
        if (h.g) {
          var m = b(h.f, h.a.c("wf", "active")), A = [], x = [h.a.c("wf", "loading")];
          m || A.push(h.a.c("wf", "inactive")), f(h.f, A, x);
        }
        Pe(h, "inactive");
      }
      function Pe(h, m, A) {
        h.j && h.h[m] && (A ? h.h[m](A.c, V(A)) : h.h[m]());
      }
      function te() {
        this.c = {};
      }
      function et(h, m, A) {
        var x = [], F;
        for (F in m) if (m.hasOwnProperty(F)) {
          var G = h.c[F];
          G && x.push(G(m[F], A));
        }
        return x;
      }
      function fe(h, m) {
        this.c = h, this.f = m, this.a = a(this.c, "span", { "aria-hidden": "true" }, this.f);
      }
      function me(h) {
        c(h.c, "body", h.a);
      }
      function ue(h) {
        return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + U(h.c) + ";" + ("font-style:" + Se(h) + ";font-weight:" + (h.f + "00") + ";");
      }
      function nt(h, m, A, x, F, G) {
        this.g = h, this.j = m, this.a = x, this.c = A, this.f = F || 3e3, this.h = G || void 0;
      }
      nt.prototype.start = function() {
        var h = this.c.o.document, m = this, A = i(), x = new Promise(function(Y, de) {
          function xe() {
            i() - A >= m.f ? de() : h.fonts.load(j(m.a), m.h).then(function(Re) {
              1 <= Re.length ? Y() : setTimeout(xe, 25);
            }, function() {
              de();
            });
          }
          xe();
        }), F = null, G = new Promise(function(Y, de) {
          F = setTimeout(de, m.f);
        });
        Promise.race([G, x]).then(function() {
          F && (clearTimeout(F), F = null), m.g(m.a);
        }, function() {
          m.j(m.a);
        });
      };
      function Ze(h, m, A, x, F, G, Y) {
        this.v = h, this.B = m, this.c = A, this.a = x, this.s = Y || "BESbswy", this.f = {}, this.w = F || 3e3, this.u = G || null, this.m = this.j = this.h = this.g = null, this.g = new fe(this.c, this.s), this.h = new fe(this.c, this.s), this.j = new fe(this.c, this.s), this.m = new fe(this.c, this.s), h = new q(this.a.c + ",serif", V(this.a)), h = ue(h), this.g.a.style.cssText = h, h = new q(this.a.c + ",sans-serif", V(this.a)), h = ue(h), this.h.a.style.cssText = h, h = new q("serif", V(this.a)), h = ue(h), this.j.a.style.cssText = h, h = new q("sans-serif", V(this.a)), h = ue(h), this.m.a.style.cssText = h, me(this.g), me(this.h), me(this.j), me(this.m);
      }
      var Ae = { D: "serif", C: "sans-serif" }, Qe = null;
      function Ke() {
        if (Qe === null) {
          var h = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
          Qe = !!h && (536 > parseInt(h[1], 10) || parseInt(h[1], 10) === 536 && 11 >= parseInt(h[2], 10));
        }
        return Qe;
      }
      Ze.prototype.start = function() {
        this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, this.A = i(), He(this);
      };
      function ut(h, m, A) {
        for (var x in Ae) if (Ae.hasOwnProperty(x) && m === h.f[Ae[x]] && A === h.f[Ae[x]]) return !0;
        return !1;
      }
      function He(h) {
        var m = h.g.a.offsetWidth, A = h.h.a.offsetWidth, x;
        (x = m === h.f.serif && A === h.f["sans-serif"]) || (x = Ke() && ut(h, m, A)), x ? i() - h.A >= h.w ? Ke() && ut(h, m, A) && (h.u === null || h.u.hasOwnProperty(h.a.c)) ? ot(h, h.v) : ot(h, h.B) : tt(h) : ot(h, h.v);
      }
      function tt(h) {
        setTimeout(n(function() {
          He(this);
        }, h), 50);
      }
      function ot(h, m) {
        setTimeout(n(function() {
          u(this.g.a), u(this.h.a), u(this.j.a), u(this.m.a), m(this.a);
        }, h), 0);
      }
      function Rt(h, m, A) {
        this.c = h, this.a = m, this.f = 0, this.m = this.j = !1, this.s = A;
      }
      var N = null;
      Rt.prototype.g = function(h) {
        var m = this.a;
        m.g && f(m.f, [m.a.c("wf", h.c, V(h).toString(), "active")], [m.a.c("wf", h.c, V(h).toString(), "loading"), m.a.c("wf", h.c, V(h).toString(), "inactive")]), Pe(m, "fontactive", h), this.m = !0, we(this);
      }, Rt.prototype.h = function(h) {
        var m = this.a;
        if (m.g) {
          var A = b(m.f, m.a.c("wf", h.c, V(h).toString(), "active")), x = [], F = [m.a.c("wf", h.c, V(h).toString(), "loading")];
          A || x.push(m.a.c("wf", h.c, V(h).toString(), "inactive")), f(m.f, x, F);
        }
        Pe(m, "fontinactive", h), we(this);
      };
      function we(h) {
        --h.f == 0 && h.j && (h.m ? (h = h.a, h.g && f(h.f, [h.a.c("wf", "active")], [h.a.c("wf", "loading"), h.a.c("wf", "inactive")]), Pe(h, "active")) : re(h.a));
      }
      function ae(h) {
        this.j = h, this.a = new te(), this.h = 0, this.f = this.g = !0;
      }
      ae.prototype.load = function(h) {
        this.c = new o(this.j, h.context || this.j), this.g = h.events !== !1, this.f = h.classes !== !1, p(this, new Me(this.c, h), h);
      };
      function d(h, m, A, x, F) {
        var G = --h.h == 0;
        (h.f || h.g) && setTimeout(function() {
          var Y = F || null, de = x || null || {};
          if (A.length === 0 && G) re(m.a);
          else {
            m.f += A.length, G && (m.j = G);
            var xe, Re = [];
            for (xe = 0; xe < A.length; xe++) {
              var Ie = A[xe], it = de[Ie.c], ft = m.a, Ge = Ie;
              if (ft.g && f(ft.f, [ft.a.c("wf", Ge.c, V(Ge).toString(), "loading")]), Pe(ft, "fontloading", Ge), ft = null, N === null) if (window.FontFace) {
                var Ge = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), jt = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                N = Ge ? 42 < parseInt(Ge[1], 10) : !jt;
              } else N = !1;
              N ? ft = new nt(n(m.g, m), n(m.h, m), m.c, Ie, m.s, it) : ft = new Ze(n(m.g, m), n(m.h, m), m.c, Ie, m.s, Y, it), Re.push(ft);
            }
            for (xe = 0; xe < Re.length; xe++) Re[xe].start();
          }
        }, 0);
      }
      function p(h, m, A) {
        var F = [], x = A.timeout;
        v(m);
        var F = et(h.a, A, h.c), G = new Rt(h.c, m, x);
        for (h.h = F.length, m = 0, A = F.length; m < A; m++) F[m].load(function(Y, de, xe) {
          d(h, G, Y, de, xe);
        });
      }
      function k(h, m) {
        this.c = h, this.a = m;
      }
      k.prototype.load = function(h) {
        function m() {
          if (G["__mti_fntLst" + x]) {
            var Y = G["__mti_fntLst" + x](), de = [], xe;
            if (Y) for (var Re = 0; Re < Y.length; Re++) {
              var Ie = Y[Re].fontfamily;
              Y[Re].fontStyle != null && Y[Re].fontWeight != null ? (xe = Y[Re].fontStyle + Y[Re].fontWeight, de.push(new q(Ie, xe))) : de.push(new q(Ie));
            }
            h(de);
          } else setTimeout(function() {
            m();
          }, 50);
        }
        var A = this, x = A.a.projectId, F = A.a.version;
        if (x) {
          var G = A.c.o;
          M(this.c, (A.a.api || "https://fast.fonts.net/jsapi") + "/" + x + ".js" + (F ? "?v=" + F : ""), function(Y) {
            Y ? h([]) : (G["__MonotypeConfiguration__" + x] = function() {
              return A.a;
            }, m());
          }).id = "__MonotypeAPIScript__" + x;
        } else h([]);
      };
      function E(h, m) {
        this.c = h, this.a = m;
      }
      E.prototype.load = function(h) {
        var m, A, x = this.a.urls || [], F = this.a.families || [], G = this.a.testStrings || {}, Y = new W();
        for (m = 0, A = x.length; m < A; m++) O(this.c, x[m], Ee(Y));
        var de = [];
        for (m = 0, A = F.length; m < A; m++) if (x = F[m].split(":"), x[1]) for (var xe = x[1].split(","), Re = 0; Re < xe.length; Re += 1) de.push(new q(x[0], xe[Re]));
        else de.push(new q(x[0]));
        le(Y, function() {
          h(de, G);
        });
      };
      function C(h, m) {
        h ? this.c = h : this.c = R, this.a = [], this.f = [], this.g = m || "";
      }
      var R = "https://fonts.googleapis.com/css";
      function H(h, m) {
        for (var A = m.length, x = 0; x < A; x++) {
          var F = m[x].split(":");
          F.length == 3 && h.f.push(F.pop());
          var G = "";
          F.length == 2 && F[1] != "" && (G = ":"), h.a.push(F.join(G));
        }
      }
      function D(h) {
        if (h.a.length == 0) throw Error("No fonts to load!");
        if (h.c.indexOf("kit=") != -1) return h.c;
        for (var m = h.a.length, A = [], x = 0; x < m; x++) A.push(h.a[x].replace(/ /g, "+"));
        return m = h.c + "?family=" + A.join("%7C"), 0 < h.f.length && (m += "&subset=" + h.f.join(",")), 0 < h.g.length && (m += "&text=" + encodeURIComponent(h.g)), m;
      }
      function P(h) {
        this.f = h, this.a = [], this.c = {};
      }
      var I = { latin: "BESbswy", "latin-ext": "çöüğş", cyrillic: "йяЖ", greek: "αβΣ", khmer: "កខគ", Hanuman: "កខគ" }, ee = { thin: "1", extralight: "2", "extra-light": "2", ultralight: "2", "ultra-light": "2", light: "3", regular: "4", book: "4", medium: "5", "semi-bold": "6", semibold: "6", "demi-bold": "6", demibold: "6", bold: "7", "extra-bold": "8", extrabold: "8", "ultra-bold": "8", ultrabold: "8", black: "9", heavy: "9", l: "3", r: "4", b: "7" }, z = { i: "i", italic: "i", n: "n", normal: "n" }, K = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
      function se(h) {
        for (var m = h.f.length, A = 0; A < m; A++) {
          var x = h.f[A].split(":"), F = x[0].replace(/\+/g, " "), G = ["n4"];
          if (2 <= x.length) {
            var Y, de = x[1];
            if (Y = [], de) for (var de = de.split(","), xe = de.length, Re = 0; Re < xe; Re++) {
              var Ie;
              if (Ie = de[Re], Ie.match(/^[\w-]+$/)) {
                var it = K.exec(Ie.toLowerCase());
                if (it == null) Ie = "";
                else {
                  if (Ie = it[2], Ie = Ie == null || Ie == "" ? "n" : z[Ie], it = it[1], it == null || it == "") it = "4";
                  else var ft = ee[it], it = ft || (isNaN(it) ? "4" : it.substr(0, 1));
                  Ie = [Ie, it].join("");
                }
              } else Ie = "";
              Ie && Y.push(Ie);
            }
            0 < Y.length && (G = Y), x.length == 3 && (x = x[2], Y = [], x = x ? x.split(",") : Y, 0 < x.length && (x = I[x[0]]) && (h.c[F] = x));
          }
          for (h.c[F] || (x = I[F]) && (h.c[F] = x), x = 0; x < G.length; x += 1) h.a.push(new q(F, G[x]));
        }
      }
      function ge(h, m) {
        this.c = h, this.a = m;
      }
      var Ce = { Arimo: !0, Cousine: !0, Tinos: !0 };
      ge.prototype.load = function(h) {
        var m = new W(), A = this.c, x = new C(this.a.api, this.a.text), F = this.a.families;
        H(x, F);
        var G = new P(F);
        se(G), O(A, D(x), Ee(m)), le(m, function() {
          h(G.a, G.c, Ce);
        });
      };
      function he(h, m) {
        this.c = h, this.a = m;
      }
      he.prototype.load = function(h) {
        var m = this.a.id, A = this.c.o;
        m ? M(this.c, (this.a.api || "https://use.typekit.net") + "/" + m + ".js", function(x) {
          if (x) h([]);
          else if (A.Typekit && A.Typekit.config && A.Typekit.config.fn) {
            x = A.Typekit.config.fn;
            for (var F = [], G = 0; G < x.length; G += 2) for (var Y = x[G], de = x[G + 1], xe = 0; xe < de.length; xe++) F.push(new q(Y, de[xe]));
            try {
              A.Typekit.load({ events: !1, classes: !1, async: !0 });
            } catch {
            }
            h(F);
          }
        }, 2e3) : h([]);
      };
      function st(h, m) {
        this.c = h, this.f = m, this.a = [];
      }
      st.prototype.load = function(h) {
        var m = this.f.id, A = this.c.o, x = this;
        m ? (A.__webfontfontdeckmodule__ || (A.__webfontfontdeckmodule__ = {}), A.__webfontfontdeckmodule__[m] = function(F, G) {
          for (var Y = 0, de = G.fonts.length; Y < de; ++Y) {
            var xe = G.fonts[Y];
            x.a.push(new q(xe.name, qe("font-weight:" + xe.weight + ";font-style:" + xe.style)));
          }
          h(x.a);
        }, M(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + g(this.c) + "/" + m + ".js", function(F) {
          F && h([]);
        })) : h([]);
      };
      var Le = new ae(window);
      Le.a.c.custom = function(h, m) {
        return new E(m, h);
      }, Le.a.c.fontdeck = function(h, m) {
        return new st(m, h);
      }, Le.a.c.monotype = function(h, m) {
        return new k(m, h);
      }, Le.a.c.typekit = function(h, m) {
        return new he(m, h);
      }, Le.a.c.google = function(h, m) {
        return new ge(m, h);
      };
      var $ = { load: n(Le.load, Le) };
      t.exports ? t.exports = $ : (window.WebFont = $, window.WebFontConfig && Le.load(window.WebFontConfig));
    })();
  }(Ur)), Ur.exports;
}
var Gg = Kg();
const Yg = /* @__PURE__ */ Vg(Gg), cl = [
  "Space Grotesk:400,500,600,700",
  "Instrument Sans:400,500,600",
  "JetBrains Mono:400,500,600"
], Xg = (t) => {
  const e = [...cl], s = (t == null ? void 0 : t.split(",")[0].trim().replace(/['"]/g, "")) || "", n = cl.some(
    (i) => i.toLowerCase().startsWith(s.toLowerCase())
  );
  s && !n && e.push(s), Yg.load({
    google: { families: e },
    active: () => {
      if (!t) return;
      const i = document.querySelector(".chat-container");
      i && (i.style.fontFamily = t.includes(",") ? t : `"${t}", system-ui, sans-serif`);
    }
  });
};
function Zg() {
  const t = ne({}), e = ne(""), s = (i) => {
    var o;
    t.value = i, i.photo_url && (t.value.photo_url = i.photo_url), Xg(i.font_family), window.parent.postMessage({
      type: "CUSTOMIZATION_UPDATE",
      data: {
        chat_bubble_color: i.chat_bubble_color || "#C9F24E",
        chat_style: i.chat_style,
        chat_initiation_messages: i.chat_initiation_messages || [],
        // Dashboard "Widget placement" defaults — the embed loader merges these
        // under any options the installing developer set.
        widget_display: (o = i.customization_metadata) == null ? void 0 : o.widget_display
      }
    }, "*");
  };
  return {
    customization: t,
    agentName: e,
    applyCustomization: s,
    initializeFromData: () => {
      const i = window.__INITIAL_DATA__;
      i && (s(i.customization || {}), e.value = i.agentName || "");
    }
  };
}
const Qg = 13, Jg = 24;
function $g(t, e) {
  const s = Xi({}), n = [];
  let i = null;
  const o = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, r = (f) => {
    i || n.length === 0 || (i = setTimeout(a, f));
  }, a = () => {
    i = null;
    const f = n[0];
    if (f === void 0) return;
    const b = t.value[f], g = s[f], O = (b == null ? void 0 : b.message) ?? "";
    if (!g || !b) {
      n.shift(), r(0);
      return;
    }
    if (g.shown >= O.length) {
      g.done = !0, n.shift(), r(0);
      return;
    }
    g.shown += 1;
    const M = O[g.shown - 1];
    e == null || e(), r(M === " " ? Jg : Qg);
  };
  Nt(() => t.value.length, (f, b) => {
    b !== void 0 && f < b && (Object.keys(s).forEach((g) => {
      delete s[Number(g)];
    }), n.length = 0);
    for (let g = b ?? 0; g < f; g++) {
      const O = t.value[g];
      if (!O || !O.stream || g in s) continue;
      const M = O.message ?? "";
      o || !M ? s[g] = { shown: M.length, done: !0 } : (s[g] = { shown: 0, done: !1 }, n.push(g));
    }
    r(0);
  });
  const c = (f, b) => {
    const g = s[f];
    return g ? b.slice(0, g.shown) : b;
  }, u = (f) => {
    const b = s[f];
    return !!b && !b.done;
  };
  return zs(() => {
    i && clearTimeout(i);
  }), { displayText: c, isStreaming: u };
}
function em(t) {
  const e = ne(!0);
  let s = 0;
  const n = () => {
    window.parent.postMessage({ type: "UNREAD_COUNT", count: s }, "*");
  }, i = (o) => {
    var r;
    ((r = o == null ? void 0 : o.data) == null ? void 0 : r.type) === "WIDGET_VISIBILITY" && (e.value = !!o.data.open, e.value && s !== 0 && (s = 0, n()));
  };
  Nt(() => t.value.length, (o, r) => {
    if (o <= (r ?? 0) || e.value) return;
    const a = t.value[o - 1];
    a && (a.message_type === "bot" || a.message_type === "agent") && (s += 1, n());
  }), Ji(() => window.addEventListener("message", i)), zs(() => window.removeEventListener("message", i));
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
}, Oi = {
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
  SUNRISE: Oi,
  CHATBOT: Oi,
  ASK_ANYTHING: Oi
}, am = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", ul = "'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
function lm(t) {
  return Math.max(4, Math.round(t * 0.3));
}
function fl(t) {
  const e = (t || "").replace("#", "");
  if (e.length < 6) return "#0B0C10";
  const s = parseInt(e.slice(0, 2), 16), n = parseInt(e.slice(2, 4), 16), i = parseInt(e.slice(4, 6), 16);
  return (0.299 * s + 0.587 * n + 0.114 * i) / 255 > 0.62 ? "#0B0C10" : "#FFFFFF";
}
function cm(t) {
  return om[t || ""] || Oi;
}
const um = "#212529";
function fm(t, e) {
  const s = cm(t), n = (e == null ? void 0 : e.chat_background_color) || "", i = /^#[0-9a-fA-F]{6}$/.test(n), o = n || s.card, r = (e == null ? void 0 : e.chat_text_color) || "", c = /^#[0-9a-fA-F]{6}$/.test(r) && r.toLowerCase() !== um ? r : i ? es(n) ? "#FFFFFF" : "#111111" : s.text, u = i ? es(n) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" : s.muted, f = i ? ud(n, 20) : s.agentBg, b = (e == null ? void 0 : e.accent_color) || s.accent, g = i ? !es(n) : s.light, O = fl(b) === "#0B0C10", M = g === O ? u : b, W = s.mono ? am : e != null && e.font_family ? `${e.font_family}, ${ul}` : ul;
  return {
    "--cm-card": o,
    "--cm-text": c,
    "--cm-muted": u,
    "--cm-agent-bg": f,
    "--cm-accent": b,
    "--cm-on-accent": fl(b),
    "--cm-presence": M,
    "--cm-border": s.border,
    "--cm-glow": s.glow,
    "--cm-radius": `${s.radius}px`,
    "--cm-bubble": `${s.bubble}px`,
    "--cm-bubble-tail": `${lm(s.bubble)}px`,
    "--cm-field-radius": s.mono ? "7px" : "12px",
    "--cm-avatar-radius": s.mono ? "28%" : "50%",
    "--cm-hairline": s.light ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.08)",
    "--cm-body-font": W
  };
}
function hm() {
  const t = {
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
    formatCurrency: (n, i) => {
      if (!n && n !== 0) return "";
      const o = i ? t[i] || i : "", r = typeof n == "string" ? n : n.toString();
      return o ? `${o}${r}` : r;
    },
    getCurrencySymbol: (n) => t[n] || n,
    currencySymbols: t
  };
}
const Vn = "ctid", hl = 3, dm = "image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls", pm = /* @__PURE__ */ Hl({
  __name: "WidgetBuilder",
  props: {
    widgetId: { type: [String, null], required: !1 },
    token: { type: [String, null], required: !1 },
    initialAuthError: { type: [String, null], required: !1 }
  },
  setup(t, { expose: e }) {
    var ha;
    e();
    const s = t, n = pe(() => {
      var l;
      return s.widgetId || ((l = window.__INITIAL_DATA__) == null ? void 0 : l.widgetId);
    }), {
      customization: i,
      agentName: o,
      applyCustomization: r,
      initializeFromData: a
    } = Zg(), { formatCurrency: c } = hm(), {
      messages: u,
      loading: f,
      errorMessage: b,
      showError: g,
      loadingHistory: O,
      hasStartedChat: M,
      connectionStatus: W,
      sendMessage: Ee,
      sendFileAttachments: le,
      endChat: ye,
      loadChatHistory: ce,
      connect: q,
      reconnect: j,
      cleanup: U,
      humanAgent: V,
      onTakeover: Se,
      submitRating: qe,
      submitForm: Me,
      currentForm: v,
      getWorkflowState: re,
      proceedWorkflow: Pe,
      onWorkflowState: te,
      onWorkflowProceeded: et,
      currentSessionId: fe,
      setToken: me,
      setWidgetId: ue,
      startVoice: nt,
      sendVoiceAudio: Ze,
      stopVoice: Ae
    } = jg(), { displayText: Qe, isStreaming: Ke } = $g(u, () => Jn(() => os()));
    em(u);
    const ut = ne(""), He = ne(!0), tt = ne(""), ot = ne(!1), Rt = (l) => {
      const w = l.target;
      ut.value = w.value;
    };
    let N = null;
    const we = () => {
      N && N.disconnect(), N = new MutationObserver((w) => {
        let L = !1, X = !1;
        w.forEach((oe) => {
          if (oe.type === "childList") {
            const be = Array.from(oe.addedNodes).some(
              (De) => {
                var Ne;
                return De.nodeType === Node.ELEMENT_NODE && (De.matches("input, textarea") || ((Ne = De.querySelector) == null ? void 0 : Ne.call(De, "input, textarea")));
              }
            ), Te = Array.from(oe.removedNodes).some(
              (De) => {
                var Ne;
                return De.nodeType === Node.ELEMENT_NODE && (De.matches("input, textarea") || ((Ne = De.querySelector) == null ? void 0 : Ne.call(De, "input, textarea")));
              }
            );
            be && (X = !0, L = !0), Te && (L = !0);
          }
        }), L && (clearTimeout(we.timeoutId), we.timeoutId = setTimeout(() => {
          d();
        }, X ? 50 : 100));
      });
      const l = document.querySelector(".widget-container") || document.body;
      N.observe(l, {
        childList: !0,
        subtree: !0
      });
    };
    we.timeoutId = null;
    let ae = [];
    const d = () => {
      p();
      const l = [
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
      let w = [];
      for (const L of l) {
        const X = document.querySelectorAll(L);
        if (X.length > 0) {
          w = Array.from(X);
          break;
        }
      }
      w.length !== 0 && (ae = w, w.forEach((L) => {
        L.addEventListener("input", E, !0), L.addEventListener("keyup", E, !0), L.addEventListener("change", E, !0), L.addEventListener("keypress", C, !0), L.addEventListener("keydown", R, !0);
      }));
    }, p = () => {
      ae.forEach((l) => {
        l.removeEventListener("input", E), l.removeEventListener("keyup", E), l.removeEventListener("change", E), l.removeEventListener("keypress", C), l.removeEventListener("keydown", R);
      }), ae = [];
    }, k = (l) => !!(l && l.closest && l.closest(".form-message, .form-fullscreen, .cm-email-gate")), E = (l) => {
      if (k(l.target)) return;
      const w = l.target;
      ut.value = w.value;
    }, C = (l) => {
      k(l.target) || l.key === "Enter" && !l.shiftKey && (l.preventDefault(), l.stopPropagation(), en());
    }, R = (l) => {
      k(l.target) || l.key === "Enter" && !l.shiftKey && (l.preventDefault(), l.stopPropagation(), en());
    }, H = (l) => {
      const w = l.target, L = document.querySelector(".header-menu-container");
      document.querySelector(".header-menu-btn");
      const X = document.querySelector(".header-dropdown-menu");
      X && !(L != null && L.contains(w)) && (X.style.display = "none");
    }, D = ne(!0), P = (l) => !l || l === "undefined" || l === "null" || typeof l == "string" && l.trim() === "" ? null : l, I = ne(P(((ha = window.__INITIAL_DATA__) == null ? void 0 : ha.initialToken) || localStorage.getItem(Vn))), ee = pe(() => !!I.value), z = ne(null), K = ne(!1), se = ne(!1), ge = ne(!1), Ce = ne(!1), he = ne("Ready to talk"), st = ne("");
    let Le = null, $ = null, h = null, m = null, A = null, x = null, F = 0;
    const G = /* @__PURE__ */ new Set();
    let Y = 0, de = !1, xe = [], Re = null;
    s.initialAuthError && (z.value = s.initialAuthError, K.value = !0, D.value = !1), a();
    const Ie = window.__INITIAL_DATA__;
    if (Ie != null && Ie.initialToken) {
      const l = P(Ie.initialToken);
      l && (I.value = l, window.parent.postMessage({
        type: "TOKEN_UPDATE",
        token: l
      }, "*"), ot.value = !0);
    }
    const it = ne(!1);
    (Ie == null ? void 0 : Ie.allowAttachments) !== void 0 && (it.value = Ie.allowAttachments);
    const ft = ne(null), {
      chatStyles: Ge,
      chatIconStyles: jt,
      agentBubbleStyles: or,
      userBubbleStyles: Ws,
      messageNameStyles: ss,
      headerBorderStyles: js,
      photoUrl: Vs,
      shadowStyle: ar
    } = Yp(i), It = ne(null), {
      uploadedAttachments: Et,
      previewModal: Ks,
      previewFile: Gs,
      formatFileSize: is,
      isImageAttachment: Ys,
      getDownloadUrl: zt,
      getPreviewUrl: Xs,
      handleFileSelect: Zs,
      handleDrop: Qs,
      handleDragOver: Js,
      handleDragLeave: lr,
      handlePaste: ie,
      uploadFiles: y,
      removeAttachment: B,
      openPreview: Q,
      closePreview: Je,
      openFilePicker: ht,
      isImage: at
    } = Qp(I, It), mt = pe(() => u.value.some(
      (l) => l.message_type === "form" && (!l.isSubmitted || l.isSubmitted === !1)
    )), Ft = pe(() => {
      var l;
      return M.value && ot.value || !mr.value ? W.value === "connected" && !f.value : ds(tt.value.trim()) && W.value === "connected" && !f.value || ((l = window.__INITIAL_DATA__) == null ? void 0 : l.workflow);
    }), Tn = pe(() => W.value === "connected" ? In.value ? "Ask me anything..." : "Type a message..." : "Connecting..."), en = async () => {
      if (!ut.value.trim() && Et.value.length === 0) return;
      !M.value && tt.value && await zn();
      const l = Et.value.map((L) => ({
        content: L.content,
        // base64 content
        filename: L.filename,
        content_type: L.type,
        size: L.size
      }));
      await Ee(ut.value, tt.value, l), Et.value.forEach((L) => {
        L.url && L.url.startsWith("blob:") && URL.revokeObjectURL(L.url), L.file_url && L.file_url.startsWith("blob:") && URL.revokeObjectURL(L.file_url);
      }), ut.value = "", Et.value = [];
      const w = document.querySelector('input[placeholder*="Type a message"]');
      w && (w.value = ""), setTimeout(() => {
        d();
      }, 500);
    }, dt = (l) => {
      Ft.value && (ut.value = l, en());
    }, $s = () => {
      window.parent.postMessage({ type: "WIDGET_MINIMIZE" }, "*");
    }, Un = (l, w, L = 16e3) => {
      const X = w / L, oe = new Int16Array(Math.max(1, Math.floor(l.length / X)));
      for (let be = 0; be < oe.length; be++) {
        const Te = Math.floor(be * X), De = Math.min(l.length, Math.floor((be + 1) * X));
        let Ne = 0;
        for (let Wn = Te; Wn < De; Wn++) Ne += l[Wn];
        const fi = Math.max(-1, Math.min(1, Ne / Math.max(1, De - Te)));
        oe[be] = fi < 0 ? fi * 32768 : fi * 32767;
      }
      return oe.buffer;
    }, Ho = async (l) => {
      if (!$ || !Ce.value) return;
      if (A) {
        const be = new DataView(l), Te = new Float32Array(Math.floor(l.byteLength / 2));
        for (let De = 0; De < Te.length; De++) Te[De] = be.getInt16(De * 2, !0) / 32768;
        A.port.postMessage({ type: "audio", samples: Te }, [Te.buffer]);
        return;
      }
      const w = new Int16Array(l), L = $.createBuffer(1, w.length, 24e3), X = L.getChannelData(0);
      for (let be = 0; be < w.length; be++) X[be] = w[be] / 32768;
      const oe = $.createBufferSource();
      oe.buffer = L, oe.connect(h || $.destination), G.add(oe), oe.onended = () => {
        G.delete(oe), oe.disconnect();
      }, F <= $.currentTime && (F = $.currentTime + 0.12), oe.start(F), F += L.duration;
    }, cr = () => {
      A == null || A.port.postMessage({ type: "clear" }), G.forEach((l) => {
        try {
          l.stop();
        } catch {
        }
        l.disconnect();
      }), G.clear(), F = ($ == null ? void 0 : $.currentTime) || 0;
    }, ei = () => {
      xe.forEach((l) => {
        try {
          l.stop();
        } catch {
        }
        l.disconnect();
      }), Re == null || Re.disconnect(), xe = [], Re = null;
    }, Wo = () => {
      if (!$) return;
      ei(), Re = $.createGain();
      const l = $.currentTime;
      Re.gain.setValueAtTime(1e-4, l);
      for (let w = 0.05; w < 30; w += 3)
        for (const L of [w, w + 0.66])
          Re.gain.setValueAtTime(1e-4, l + L), Re.gain.linearRampToValueAtTime(0.18, l + L + 0.012), Re.gain.setValueAtTime(0.18, l + L + 0.4), Re.gain.linearRampToValueAtTime(1e-4, l + L + 0.42);
      xe = [440, 480].map((w) => {
        const L = $.createOscillator();
        return L.frequency.value = w, L.connect(Re), L.start(), L;
      }), Re.connect($.destination);
    }, jo = () => {
      if (!$) return;
      const l = $.currentTime, w = (L, X, oe) => {
        const be = $.createOscillator(), Te = $.createGain();
        be.frequency.value = L, Te.gain.setValueAtTime(1e-4, l + X), Te.gain.linearRampToValueAtTime(0.18, l + X + 0.01), Te.gain.setValueAtTime(0.18, l + X + oe - 0.02), Te.gain.linearRampToValueAtTime(1e-4, l + X + oe), be.connect(Te), Te.connect($.destination), be.start(l + X), be.stop(l + X + oe + 0.01), be.addEventListener("ended", () => {
          be.disconnect(), Te.disconnect();
        }, { once: !0 });
      };
      w(880, 0, 0.15), w(660, 0.16, 0.26), F = Math.max(F, l + 0.44), A == null || A.port.postMessage({ type: "hold", seconds: 0.44 });
    }, rs = () => {
      Y++, de = !1, Ae(ur), ei(), cr(), A && (A.port.onmessage = null, A.disconnect(), A.port.close(), A = null), m && (m.onaudioprocess = null), m == null || m.disconnect(), x == null || x.disconnect(), h == null || h.disconnect(), Le == null || Le.getTracks().forEach((l) => l.stop()), $ == null || $.close(), m = null, x = null, Le = null, $ = null, h = null, F = 0, de = !1, Ce.value = !1, he.value = "Ready to talk";
    }, ur = {
      voice_ready: () => {
        !Ce.value || de || (ei(), jo(), de = !0, A == null || A.port.postMessage({ type: "capture", enabled: !0 }), he.value = "Listening…");
      },
      voice_listening: () => {
        A == null || A.port.postMessage({ type: "flush" }), de = !0, he.value = "Listening…";
      },
      voice_transcript: (l) => {
        st.value = (l == null ? void 0 : l.text) || "", (l == null ? void 0 : l.role) === "assistant" ? (he.value = l != null && l.finished ? "Listening…" : "Speaking…", l != null && l.finished && (de = !0)) : he.value = "Thinking…";
      },
      voice_interrupted: () => {
        cr(), he.value = "Listening…";
      },
      voice_audio: async (l) => {
        const w = l instanceof ArrayBuffer ? l : l.buffer.slice(l.byteOffset, l.byteOffset + l.byteLength);
        await Ho(w);
      },
      voice_error: (l) => {
        he.value = (l == null ? void 0 : l.message) || "Voice call ended unexpectedly";
      },
      voice_ended: () => {
        (Le || $) && rs();
      }
    }, $c = async () => {
      if (Ce.value) {
        rs();
        return;
      }
      if (!n.value || !I.value) {
        he.value = "Open the chat first, then try again.";
        return;
      }
      Ce.value = !0;
      const l = ++Y;
      try {
        $ = new AudioContext({ latencyHint: "interactive" });
        const w = $.resume(), L = $.createBufferSource();
        if (L.buffer = $.createBuffer(1, 1, $.sampleRate), L.connect($.destination), L.onended = () => L.disconnect(), L.start(), await w, l !== Y) return;
        if (h = $.createGain(), h.gain.value = 0.95, h.connect($.destination), $.audioWorklet) {
          const oe = $, be = URL.createObjectURL(new Blob([mp], { type: "text/javascript" }));
          try {
            if (await oe.audioWorklet.addModule(be), l !== Y) return;
            A = new AudioWorkletNode(oe, "growmiq-voice-audio", {
              numberOfInputs: 1,
              numberOfOutputs: 1,
              outputChannelCount: [1]
            }), A.connect(h), A.port.onmessage = ({ data: Te }) => {
              l !== Y || !de || Te.type === "microphone" && Ze(Un(Te.samples, oe.sampleRate));
            };
          } catch (Te) {
            if (l !== Y) return;
            console.warn("Audio worklet unavailable; using compatibility audio", Te);
          } finally {
            URL.revokeObjectURL(be);
          }
        }
        he.value = "Requesting microphone…";
        const X = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0 } });
        if (l !== Y) {
          X.getTracks().forEach((oe) => oe.stop());
          return;
        }
        if (Le = X, await $.resume(), l !== Y) return;
        F = $.currentTime, de = !1, Ce.value = !0, he.value = "Ringing…", Wo(), x = $.createMediaStreamSource(Le), A ? x.connect(A) : (m = $.createScriptProcessor(4096, 1, 1), m.onaudioprocess = (oe) => {
          !$ || !de || Ze(Un(oe.inputBuffer.getChannelData(0), $.sampleRate));
        }, x.connect(m), m.connect($.destination)), nt(ur);
      } catch (w) {
        if (l !== Y) return;
        console.error("Unable to start voice call", w), rs(), he.value = "Microphone or voice connection unavailable.";
      }
    }, eu = (l) => {
      l.key === "Enter" && !l.shiftKey && (l.preventDefault(), l.stopPropagation(), en());
    }, zn = async () => {
      var l, w, L, X, oe;
      try {
        if (!n.value)
          return console.error("Widget ID is not available"), z.value = "Widget ID is not available. Please refresh and try again.", K.value = !0, !1;
        const be = new URL(`${Bs.API_URL}/widgets/${n.value}`);
        tt.value.trim() && ds(tt.value.trim()) && be.searchParams.append("email", tt.value.trim());
        const Te = {
          Accept: "application/json",
          "Content-Type": "application/json"
        };
        I.value && (Te.Authorization = `Bearer ${I.value}`);
        const De = await fetch(be, {
          headers: Te
        });
        if (De.status === 401) {
          ot.value = !1;
          try {
            const br = (await De.json()).detail || "";
            (br.includes("generate-token") || br.includes("API key") || br.includes("Token required")) && (se.value = !0, z.value = "Widget authentication not configured. Please contact the website administrator.", K.value = !0, localStorage.removeItem(Vn), I.value = null);
          } catch {
            z.value = "Authentication required. Your token has expired or is invalid. Please refresh the page.", K.value = !0, localStorage.removeItem(Vn), I.value = null;
          }
          return !1;
        }
        if (!De.ok) {
          try {
            const Wn = await De.json();
            z.value = Wn.detail || `Error: ${De.statusText}`;
          } catch {
            z.value = `Error: ${De.statusText}. Please try again.`;
          }
          return K.value = !0, !1;
        }
        const Ne = await De.json();
        return Ne.token && (I.value = Ne.token, localStorage.setItem(Vn, Ne.token), window.parent.postMessage({ type: "TOKEN_UPDATE", token: Ne.token }, "*")), ot.value = !0, z.value = null, K.value = !1, me(I.value || void 0), await q() ? (await Vo(), (l = Ne.agent) != null && l.customization && r(Ne.agent.customization), Ne.agent && !(Ne != null && Ne.human_agent) && (o.value = Ne.agent.name), Ne != null && Ne.human_agent && (V.value = Ne.human_agent), ((w = Ne.agent) == null ? void 0 : w.allow_attachments) !== void 0 && (it.value = Ne.agent.allow_attachments), ge.value = !!((L = Ne.agent) != null && L.voice_enabled), ((X = Ne.agent) == null ? void 0 : X.workflow) !== void 0 && (window.__INITIAL_DATA__ = window.__INITIAL_DATA__ || {}, window.__INITIAL_DATA__.workflow = Ne.agent.workflow), (oe = Ne.agent) != null && oe.workflow && await re(), !0) : (console.error("Failed to connect to chat service"), z.value = "Failed to connect to chat service. Please try again.", K.value = !0, !1);
      } catch (be) {
        return console.error("Error checking authorization:", be), z.value = "An unexpected error occurred. Please try again.", K.value = !0, ot.value = !1, !1;
      } finally {
        D.value = !1;
      }
    }, Vo = async () => {
      !M.value && ot.value && (M.value = !0, await ce());
    }, os = () => {
      ft.value && (ft.value.scrollTop = ft.value.scrollHeight);
    };
    Nt(() => u.value, (l) => {
      Jn(() => {
        os();
      });
    }, { deep: !0 }), Nt(W, (l, w) => {
      l === "connected" && w !== "connected" && setTimeout(d, 100);
    }), Nt(() => u.value.length, (l, w) => {
      l > 0 && w === 0 && setTimeout(d, 100);
    });
    let ti = null;
    Nt(() => u.value, (l) => {
      const w = l[l.length - 1];
      !tl(w) || w === ti || (ti = w, Go(w));
    }, { deep: !0 });
    const tu = async () => {
      await j() && await zn();
    }, nu = ne(!1), su = ne(0), iu = ne(""), ni = ne(0), qn = ne(!1), dn = ne({}), pn = ne(!1), gn = ne({}), En = ne(!1), fr = ne(null), Ko = ne("Start Chat"), Cn = ne(!1), Rn = ne(null), ru = pe(() => {
      var w;
      const l = u.value[u.value.length - 1];
      return ((w = l == null ? void 0 : l.attributes) == null ? void 0 : w.request_rating) || !1;
    }), si = pe(() => {
      var w;
      if (!((w = window.__INITIAL_DATA__) != null && w.workflow))
        return !1;
      const l = u.value.find((L) => L.message_type === "rating");
      return (l == null ? void 0 : l.isSubmitted) === !0;
    }), ou = pe(
      () => Wi(V.value.human_agent_profile_pic)
    ), Go = async (l) => {
      var w, L, X, oe, be;
      if (tl(l)) {
        try {
          if (l.session_id && I.value && n.value) {
            const Te = new URL(`${Bs.API_URL}/widgets/${n.value}/end-chat`);
            Te.searchParams.append("session_id", l.session_id), (w = l.attributes) != null && w.end_chat_reason && Te.searchParams.append("reason", l.attributes.end_chat_reason), (L = l.attributes) != null && L.end_chat_description && Te.searchParams.append("description", l.attributes.end_chat_description);
            const De = await fetch(Te, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${I.value}`,
                "Content-Type": "application/json"
              }
            });
            if (De.ok) {
              const Ne = await De.json();
              console.info(`✓ Chat session closed on backend: ${Ne.session_id}`);
            } else
              console.warn(`Failed to close session on backend: ${De.status}`);
          }
        } catch (Te) {
          console.error("Error calling end-chat API:", Te);
        }
        if ((X = l.attributes) != null && X.end_chat && ((oe = l.attributes) != null && oe.request_rating)) {
          const Te = l.agent_name || ((be = V.value) == null ? void 0 : be.human_agent_name) || o.value || "our agent";
          u.value.push({
            message: `Rate the chat session that you had with ${Te}`,
            message_type: "rating",
            created_at: (/* @__PURE__ */ new Date()).toISOString(),
            session_id: l.session_id,
            agent_name: Te,
            showFeedback: !1
          }), fe.value = l.session_id;
        }
      }
    }, au = (l) => {
      qn.value || (ni.value = l);
    }, lu = () => {
      if (!qn.value) {
        const l = u.value[u.value.length - 1];
        ni.value = (l == null ? void 0 : l.selectedRating) || 0;
      }
    }, cu = async (l) => {
      if (!qn.value) {
        ni.value = l;
        const w = u.value[u.value.length - 1];
        w && w.message_type === "rating" && (w.showFeedback = !0, w.selectedRating = l);
      }
    }, uu = async (l, w, L = null) => {
      try {
        qn.value = !0, await qe(w, L);
        const X = u.value.find((oe) => oe.message_type === "rating");
        X && (X.isSubmitted = !0, X.finalRating = w, X.finalFeedback = L);
      } catch (X) {
        console.error("Failed to submit rating:", X);
      } finally {
        qn.value = !1;
      }
    }, fu = (l) => {
      const w = l.shopify_output || {
        id: l.product_id,
        title: l.product_title,
        price: l.product_price,
        image: l.product_image,
        vendor: l.product_vendor
      };
      w && window.parent.postMessage({
        type: "ADD_TO_CART",
        product: w
      }, "*");
    }, hu = (l) => {
      l && window.parent.postMessage({
        type: "ADD_TO_CART",
        product: l
      }, "*");
    }, Yo = (l) => {
      const w = {};
      for (const L of l.fields) {
        const X = dn.value[L.name], oe = ii(L, X);
        oe && (w[L.name] = oe);
      }
      return gn.value = w, Object.keys(w).length === 0;
    }, du = async (l) => {
      if (!(pn.value || !Yo(l)))
        try {
          pn.value = !0, await Me(dn.value);
          const L = u.value.findIndex(
            (X) => X.message_type === "form" && (!X.isSubmitted || X.isSubmitted === !1)
          );
          L !== -1 && u.value.splice(L, 1), dn.value = {}, gn.value = {};
        } catch (L) {
          console.error("Failed to submit form:", L);
        } finally {
          pn.value = !1;
        }
    }, pu = (l, w) => {
      var L, X;
      if (dn.value[l] = w, w && w.toString().trim() !== "") {
        let oe = null;
        if ((L = Rn.value) != null && L.fields && (oe = Rn.value.fields.find((be) => be.name === l)), !oe && ((X = v.value) != null && X.fields) && (oe = v.value.fields.find((be) => be.name === l)), oe) {
          const be = ii(oe, w);
          be ? (gn.value[l] = be, console.log(`Validation error for ${l}:`, be)) : delete gn.value[l];
        }
      } else
        delete gn.value[l], console.log(`Cleared error for ${l}`);
    }, Xo = (l) => {
      const w = l.replace(/\D/g, "");
      return w.length >= 7 && w.length <= 15;
    }, ii = (l, w) => {
      if (l.required && (!w || w.toString().trim() === ""))
        return `${l.label} is required`;
      if (!w || w.toString().trim() === "")
        return null;
      if (l.type === "email" && !ds(w))
        return "Please enter a valid email address";
      if (l.type === "tel" && !Xo(w))
        return "Please enter a valid phone number";
      if ((l.type === "text" || l.type === "textarea") && l.minLength && w.length < l.minLength)
        return `${l.label} must be at least ${l.minLength} characters`;
      if ((l.type === "text" || l.type === "textarea") && l.maxLength && w.length > l.maxLength)
        return `${l.label} must not exceed ${l.maxLength} characters`;
      if (l.type === "number") {
        const L = parseFloat(w);
        if (isNaN(L))
          return `${l.label} must be a valid number`;
        if (l.minLength && L < l.minLength)
          return `${l.label} must be at least ${l.minLength}`;
        if (l.maxLength && L > l.maxLength)
          return `${l.label} must not exceed ${l.maxLength}`;
      }
      return null;
    }, gu = async () => {
      if (!(pn.value || !Rn.value))
        try {
          pn.value = !0, gn.value = {};
          let l = !1;
          for (const w of Rn.value.fields || []) {
            const L = dn.value[w.name], X = ii(w, L);
            X && (gn.value[w.name] = X, l = !0, console.log(`Validation error for field ${w.name}:`, X));
          }
          if (l) {
            pn.value = !1, console.log("Validation failed, not submitting");
            return;
          }
          await Me(dn.value), Cn.value = !1, Rn.value = null, dn.value = {};
        } catch (l) {
          console.error("Failed to submit full screen form:", l);
        } finally {
          pn.value = !1, console.log("Full screen form submission completed");
        }
    }, mu = (l, w) => {
      if (console.log("handleViewDetails called with:", { product: l, shopDomain: w }), !l) {
        console.error("No product provided to handleViewDetails");
        return;
      }
      let L = null;
      if (l.handle && w)
        L = `https://${w}/products/${l.handle}`;
      else if (l.id && w)
        L = `https://${w}/products/${l.id}`;
      else if (w) {
        if (!l.handle && !l.id) {
          console.error("Product handle and ID are both missing! Product:", l), alert("Unable to open product: Product information incomplete.");
          return;
        }
      } else {
        console.error("Shop domain is missing! Product:", l), alert("Unable to open product: Shop domain not available. Please contact support.");
        return;
      }
      L && (console.log("Opening product URL:", L), window.open(L, "_blank"));
    }, _u = (l) => {
      if (!l) return "";
      let w = l.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "");
      const L = [];
      return w = w.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (X, oe, be) => {
        const Te = `__MARKDOWN_LINK_${L.length}__`;
        return console.log("Found markdown link:", X, "-> placeholder:", Te), L.push(X), Te;
      }), console.log("After replacing markdown links with placeholders:", w), console.log("Markdown links array:", L), w = w.replace(/https?:\/\/[^\s\)]+/g, "[link removed]"), console.log("After removing standalone URLs:", w), L.forEach((X, oe) => {
        w = w.replace(`__MARKDOWN_LINK_${oe}__`, X), console.log(`Restored markdown link ${oe}:`, X);
      }), w = w.replace(/\n\s*\n\s*\n/g, `

`).trim(), w;
    }, yu = ne(!1), bu = ne(!1), Zo = pe(() => {
      var l;
      return !!((l = V.value) != null && l.human_agent_name);
    }), vu = pe(() => it.value && Et.value.length < hl), wu = async () => {
      try {
        En.value = !1, fr.value = null, await Pe();
      } catch (l) {
        console.error("Failed to proceed workflow:", l);
      }
    }, ku = async (l) => {
      try {
        if (!l.userInputValue || !l.userInputValue.trim())
          return;
        const w = l.userInputValue.trim();
        l.isSubmitted = !0, l.submittedValue = w, await Ee(w, tt.value);
      } catch (w) {
        console.error("Failed to submit user input:", w), l.isSubmitted = !1, l.submittedValue = null;
      }
    }, ri = async () => {
      var l, w, L;
      try {
        let X = 0;
        const oe = 50;
        for (; !((l = window.__INITIAL_DATA__) != null && l.widgetId) && X < oe; )
          await new Promise((Te) => setTimeout(Te, 100)), X++;
        return (w = window.__INITIAL_DATA__) != null && w.widgetId ? (ue(window.__INITIAL_DATA__.widgetId), await zn() ? ((L = window.__INITIAL_DATA__) != null && L.workflow && ot.value && await re(), !0) : (W.value = "connected", !1)) : (console.error("Widget data not available after waiting"), !1);
      } catch (X) {
        return console.error("Failed to initialize widget:", X), !1;
      }
    };
    window.addEventListener("message", (l) => {
      l.source === window.parent && (!l.data || typeof l.data.type != "string" || (l.data.type === "SCROLL_TO_BOTTOM" && os(), l.data.type === "TOKEN_RECEIVED" && localStorage.setItem(Vn, l.data.token), l.data.type === "WIDGET_VISIBILITY" && (ra.value = !!l.data.open), l.data.type === "WIDGET_DISPLAY" && (ci.value = {
        mode: l.data.mode,
        width: l.data.width,
        height: l.data.height,
        hotkey: l.data.hotkey
      }), l.data.type === "PREFILL_MESSAGE" && typeof l.data.text == "string" && (ut.value = l.data.text.slice(0, 2e3), Jn(() => {
        const w = document.querySelector(
          ".message-input input, .welcome-message-field"
        );
        w == null || w.focus();
      }))));
    });
    const Qo = () => {
      Se(async () => {
        await zn();
      }), te((l) => {
        var w;
        if (Ko.value = l.button_text || "Start Chat", l.type === "landing_page")
          fr.value = l.landing_page_data, En.value = !0, Cn.value = !1;
        else if (l.type === "form" || l.type === "display_form")
          if (((w = l.form_data) == null ? void 0 : w.form_full_screen) === !0)
            Rn.value = l.form_data, Cn.value = !0, En.value = !1;
          else {
            const L = {
              message: "",
              message_type: "form",
              attributes: {
                form_data: l.form_data
              },
              created_at: (/* @__PURE__ */ new Date()).toISOString(),
              isSubmitted: !1
            };
            u.value.findIndex(
              (oe) => oe.message_type === "form" && !oe.isSubmitted
            ) === -1 && u.value.push(L), En.value = !1, Cn.value = !1;
          }
        else
          En.value = !1, Cn.value = !1;
      }), et((l) => {
        console.log("Workflow proceeded:", l);
      });
    }, Jo = async () => {
      try {
        await ri(), await re();
      } catch (l) {
        throw console.error("Failed to start new conversation:", l), l;
      }
    }, Su = pe(
      () => {
        var l;
        return i.value.allow_new_chat === !0 && u.value.length > 0 && !((l = V.value) != null && l.human_agent_name) && !li.value;
      }
    ), as = ne(!1), oi = ne(!1);
    let Hn = null;
    const hr = () => {
      oi.value = !1, Hn && (clearTimeout(Hn), Hn = null);
    }, Au = () => {
      if (!as.value) {
        if (!oi.value) {
          oi.value = !0, Hn = setTimeout(hr, 8e3);
          return;
        }
        hr(), $o();
      }
    }, $o = async () => {
      if (!as.value) {
        as.value = !0;
        try {
          await ye(), V.value = {}, ut.value = "", Et.value = [], await ri();
        } catch (l) {
          console.error("Failed to start a new chat:", l);
        } finally {
          as.value = !1;
        }
      }
    }, xu = async () => {
      si.value = !1, u.value = [], V.value = {}, await Jo();
    };
    Ji(async () => {
      await ri(), Qo(), we(), document.addEventListener("click", H), (() => {
        const w = u.value.length > 0, L = W.value === "connected", X = document.querySelector('input[type="text"], textarea') !== null;
        return w || L || X;
      })() && setTimeout(d, 100);
    }), zs(() => {
      rs(), window.removeEventListener("message", (l) => {
        l.data.type === "SCROLL_TO_BOTTOM" && os();
      }), document.removeEventListener("click", H), N && (N.disconnect(), N = null), we.timeoutId && (clearTimeout(we.timeoutId), we.timeoutId = null), p(), U();
    });
    const dr = pe(() => i.value.chat_style === "AURORA"), In = pe(() => i.value.chat_style === "ASK_ANYTHING" || dr.value), pr = pe(() => i.value.customization_metadata), Tu = pe(() => {
      var w;
      const l = (w = pr.value) == null ? void 0 : w.avatar_style;
      return l === "orb" ? !0 : l === "photo" ? !1 : dr.value && !i.value.photo_url;
    }), Eu = pe(() => {
      var l;
      return jp(o.value || "", (l = pr.value) == null ? void 0 : l.orb_variant);
    }), ea = {
      GLASS: "theme-glass",
      TERMINAL: "theme-terminal",
      PLAYFUL: "theme-playful",
      CALM_MINT: "theme-calm",
      SUNRISE: "theme-sunrise"
    }, Cu = pe(() => ea[i.value.chat_style] || ""), Ru = pe(() => fm(i.value.chat_style, {
      chat_background_color: i.value.chat_background_color,
      chat_text_color: i.value.chat_text_color,
      accent_color: i.value.accent_color,
      font_family: i.value.font_family
    })), ta = pe(
      () => Array.isArray(i.value.quick_actions) ? i.value.quick_actions.filter((l) => !!l && l.trim().length > 0) : []
    ), na = pe(() => (i.value.welcome_message || "").trim()), gr = pe(
      () => !In.value && u.value.length === 0 && !O.value && !li.value
    ), Iu = pe(
      () => gr.value && na.value.length > 0
    ), Lu = pe(
      () => gr.value && !si.value && ta.value.length > 0
    ), Ou = pe(() => i.value.show_citations === !0), Fu = pe(() => Kp(i.value.show_ai_disclaimer, Zo.value)), sa = (l) => /^[0-9a-f]{16,}$/i.test(l) || /^[0-9a-f-]{32,}$/i.test(l), ai = (l) => {
      const w = (l || "").trim().toLowerCase();
      return !w || w === "unknown" ? "Knowledge base" : w.charAt(0).toUpperCase() + w.slice(1);
    }, ia = (l) => {
      let w = ((l == null ? void 0 : l.name) || "").trim();
      return !w || (w = w.replace(/^[0-9a-f]{16,}[_-]/i, "").replace(/\.(pdf|txt|md|html?|docx?|csv|json)$/i, ""), !w || sa(w)) ? ai(l == null ? void 0 : l.type) : w;
    }, Mu = (l) => {
      const w = ia(l), L = ai(l == null ? void 0 : l.type);
      return w === L ? L : `${w} · ${L}`;
    }, mr = pe(() => i.value.collect_email === !0 && !In.value), _r = ne(!1), ls = ne(""), yr = ne(!1), li = pe(() => !M.value && mr.value && !_r.value), Pu = async () => {
      const l = tt.value.trim();
      if (!l) {
        ls.value = "Please enter your email address.";
        return;
      }
      if (!ds(l)) {
        ls.value = "Please enter a valid email address.";
        return;
      }
      ls.value = "", yr.value = !0;
      try {
        await zn(), _r.value = !0;
      } catch {
        ls.value = "Something went wrong. Please try again.";
      } finally {
        yr.value = !1;
      }
    }, ci = ne(null), ra = ne(!0), ui = { mode: "floating", width: 400, height: 560 }, cs = pe(
      () => {
        var l;
        return ci.value || ((l = i.value.customization_metadata) == null ? void 0 : l.widget_display) || null;
      }
    ), oa = pe(() => {
      const l = cs.value;
      return l ? typeof l.mode == "string" && l.mode !== ui.mode || typeof l.width == "number" && l.width !== ui.width || typeof l.height == "number" && l.height !== ui.height : !1;
    }), Nu = pe(() => {
      var w;
      const l = {
        width: "100%",
        height: "100%",
        borderRadius: "var(--radius-lg)"
      };
      if (oa.value) {
        const L = (w = cs.value) == null ? void 0 : w.mode;
        return L === "sidebar-left" || L === "sidebar-right" ? { ...l, borderRadius: "0" } : l;
      }
      return In.value ? window.innerWidth <= 768 ? {
        ...l,
        width: "100vw",
        height: "100vh",
        maxWidth: "100vw",
        maxHeight: "100vh",
        minWidth: "unset",
        borderRadius: "0"
      } : window.innerWidth <= 1024 ? {
        ...l,
        width: "95%",
        maxWidth: "700px",
        minWidth: "500px",
        height: "650px"
      } : {
        ...l,
        width: "100%",
        maxWidth: "400px",
        minWidth: "400px",
        height: "580px"
      } : l;
    }), Du = pe(() => In.value && u.value.length === 0), aa = ["form", "user_input", "rating", "product", "shopify_output"], la = pe(
      () => u.value.some(
        (l) => aa.includes(l.message_type) || Array.isArray(l.attachments) && l.attachments.length > 0
      )
    ), ca = pe(() => {
      var w, L;
      return In.value ? !0 : (((w = cs.value) == null ? void 0 : w.mode) === "ask-ai" || ((L = cs.value) == null ? void 0 : L.mode) === "search-bar") && !it.value;
    }), ua = pe(
      () => ca.value && He.value && !En.value && !Cn.value && !li.value && !si.value && !la.value
    );
    Nt(ua, (l) => {
      window.parent.postMessage({ type: "WIDGET_SURFACE", palette: l }, "*");
    }, { immediate: !0 });
    const Bu = pe(
      () => i.value.welcome_subtitle || `Ask a question — ${o.value || "the assistant"} answers from what it knows.`
    ), Uu = pe(() => {
      var l;
      return ((l = ci.value) == null ? void 0 : l.hotkey) !== !1;
    }), fa = { props: s, widgetId: n, customization: i, agentName: o, applyCustomization: r, initializeFromData: a, formatCurrency: c, messages: u, loading: f, errorMessage: b, showError: g, loadingHistory: O, hasStartedChat: M, connectionStatus: W, socketSendMessage: Ee, sendFileAttachments: le, socketEndChat: ye, loadChatHistory: ce, connect: q, reconnect: j, cleanup: U, humanAgent: V, onTakeover: Se, socketSubmitRating: qe, submitForm: Me, currentForm: v, getWorkflowState: re, proceedWorkflow: Pe, onWorkflowState: te, onWorkflowProceeded: et, currentSessionId: fe, setToken: me, setWidgetId: ue, startVoice: nt, sendVoiceAudio: Ze, stopVoice: Ae, displayText: Qe, isStreaming: Ke, newMessage: ut, isExpanded: He, emailInput: tt, hasConversationToken: ot, handleInputSync: Rt, get domObserver() {
      return N;
    }, set domObserver(l) {
      N = l;
    }, setupDOMObserver: we, get currentInputFields() {
      return ae;
    }, set currentInputFields(l) {
      ae = l;
    }, setupNativeEventListeners: d, cleanupNativeEventListeners: p, isFormField: k, handleNativeInput: E, handleNativeKeyPress: C, handleNativeKeyDown: R, closeHeaderMenu: H, isInitializing: D, TOKEN_KEY: Vn, sanitizeToken: P, token: I, hasToken: ee, authError: z, showAuthError: K, isApiKeyAuthRequired: se, voiceEnabled: ge, voiceCallActive: Ce, voiceCallStatus: he, voiceTranscript: st, get voiceStream() {
      return Le;
    }, set voiceStream(l) {
      Le = l;
    }, get voiceAudioContext() {
      return $;
    }, set voiceAudioContext(l) {
      $ = l;
    }, get voicePlaybackGain() {
      return h;
    }, set voicePlaybackGain(l) {
      h = l;
    }, get voiceProcessor() {
      return m;
    }, set voiceProcessor(l) {
      m = l;
    }, get voiceWorklet() {
      return A;
    }, set voiceWorklet(l) {
      A = l;
    }, get voiceSource() {
      return x;
    }, set voiceSource(l) {
      x = l;
    }, get playbackCursor() {
      return F;
    }, set playbackCursor(l) {
      F = l;
    }, voicePlaybackSources: G, get voiceCallGeneration() {
      return Y;
    }, set voiceCallGeneration(l) {
      Y = l;
    }, get voiceInputReady() {
      return de;
    }, set voiceInputReady(l) {
      de = l;
    }, get ringOscillators() {
      return xe;
    }, set ringOscillators(l) {
      xe = l;
    }, get ringGain() {
      return Re;
    }, set ringGain(l) {
      Re = l;
    }, initialData: Ie, allowAttachments: it, messagesContainer: ft, chatStyles: Ge, chatIconStyles: jt, agentBubbleStyles: or, userBubbleStyles: Ws, messageNameStyles: ss, headerBorderStyles: js, photoUrl: Vs, shadowStyle: ar, fileInputRef: It, uploadedAttachments: Et, previewModal: Ks, previewFile: Gs, formatFileSize: is, isImageAttachment: Ys, getDownloadUrl: zt, getPreviewUrl: Xs, handleFileSelect: Zs, handleDrop: Qs, handleDragOver: Js, handleDragLeave: lr, handlePaste: ie, uploadFiles: y, removeAttachment: B, openPreview: Q, closePreview: Je, openFilePicker: ht, isImage: at, hasActiveForm: mt, isMessageInputEnabled: Ft, placeholderText: Tn, sendMessage: en, sendQuickAction: dt, minimizeWidget: $s, downsamplePcm16: Un, playVoiceAudio: Ho, clearVoicePlayback: cr, stopRingback: ei, startRingback: Wo, playAnswerTone: jo, endVoiceCall: rs, voiceHandlers: ur, startVoiceCall: $c, handleKeyPress: eu, checkAuthorization: zn, fetchChatHistory: Vo, scrollToBottom: os, get endedMessage() {
      return ti;
    }, set endedMessage(l) {
      ti = l;
    }, handleReconnect: tu, showRatingDialog: nu, currentRating: su, ratingFeedback: iu, hoverRating: ni, isSubmittingRating: qn, formData: dn, isSubmittingForm: pn, formErrors: gn, showLandingPage: En, landingPageData: fr, workflowButtonText: Ko, showFullScreenForm: Cn, fullScreenFormData: Rn, ratingEnabled: ru, shouldShowNewConversationOption: si, humanAgentPhotoUrl: ou, handleEndChat: Go, handleStarHover: au, handleStarLeave: lu, handleStarClick: cu, handleSubmitRating: uu, handleAddToCart: fu, handleAddToCartFromCarousel: hu, validateForm: Yo, handleFormSubmit: du, handleFieldChange: pu, isValidPhoneNumber: Xo, validateFormField: ii, submitFullScreenForm: gu, handleViewDetails: mu, removeUrls: _u, isUploading: yu, dragOver: bu, maxFiles: hl, acceptTypes: dm, isHandedOverToHuman: Zo, canUploadMore: vu, handleLandingPageProceed: wu, handleUserInputSubmit: ku, initializeWidget: ri, setupEventListeners: Qo, startNewConversationWorkflow: Jo, canStartNewChat: Su, startingNewChat: as, newChatArmed: oi, get newChatArmTimer() {
      return Hn;
    }, set newChatArmTimer(l) {
      Hn = l;
    }, disarmNewChat: hr, requestNewChat: Au, handleStartNewChat: $o, handleStartNewConversation: xu, isAuroraStyle: dr, isAskAnythingStyle: In, orbMeta: pr, useOrbAvatar: Tu, orbStyle: Eu, THEME_CLASS_MAP: ea, themeClass: Cu, themeVars: Ru, quickActions: ta, welcomeMessageText: na, showOnOpenIntro: gr, showWelcomeBlock: Iu, showQuickActions: Lu, showCitations: Ou, showAiDisclaimer: Fu, looksLikeOpaqueId: sa, prettyType: ai, citationLabel: ia, citationTooltip: Mu, shouldCollectEmail: mr, emailCollected: _r, emailGateError: ls, submittingEmail: yr, showEmailGate: li, submitEmailGate: Pu, parentDisplay: ci, hostVisible: ra, CLASSIC_DISPLAY: ui, resolvedDisplay: cs, hasCustomDisplay: oa, containerStyles: Nu, shouldShowWelcomeMessage: Du, CHAT_ONLY_MESSAGE_TYPES: aa, conversationNeedsChatPanel: la, isAskAiSurface: ca, useAskAiPanel: ua, askAiSubtitle: Bu, askAiHotkey: Uu, get isValidEmail() {
      return ds;
    }, get renderMarkdown() {
      return Mc;
    }, AskAiPanel: qp, get AI_DISCLAIMER_TEXT() {
      return Vp;
    } };
    return Object.defineProperty(fa, "__isScriptSetup", { enumerable: !1, value: !0 }), fa;
  }
}), gm = {
  key: 0,
  class: "widget-unavailable-overlay"
}, mm = {
  key: 1,
  class: "auth-error-overlay"
}, _m = { class: "auth-error-card" }, ym = { class: "auth-error-message" }, bm = {
  key: 0,
  class: "initializing-overlay"
}, vm = {
  key: 0,
  class: "connecting-message"
}, wm = {
  key: 1,
  class: "failed-message"
}, km = { class: "welcome-content" }, Sm = { class: "welcome-header" }, Am = ["src", "alt"], xm = { class: "welcome-title" }, Tm = { class: "welcome-subtitle" }, Em = { class: "welcome-input-container" }, Cm = {
  key: 0,
  class: "email-input"
}, Rm = ["disabled"], Im = { class: "welcome-message-input" }, Lm = ["placeholder", "disabled"], Om = ["disabled"], Fm = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Mm = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Pm = { class: "landing-page-content" }, Nm = { class: "landing-page-header" }, Dm = { class: "landing-page-heading" }, Bm = { class: "landing-page-text" }, Um = { class: "landing-page-actions" }, zm = { class: "form-fullscreen-content" }, qm = {
  key: 0,
  class: "form-header"
}, Hm = {
  key: 0,
  class: "form-title"
}, Wm = {
  key: 1,
  class: "form-description"
}, jm = { class: "form-fields" }, Vm = ["for"], Km = {
  key: 0,
  class: "required-indicator"
}, Gm = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "autocomplete", "inputmode"], Ym = ["id", "placeholder", "required", "min", "max", "value", "onInput"], Xm = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput"], Zm = ["id", "required", "value", "onChange"], Qm = { value: "" }, Jm = ["value"], $m = {
  key: 4,
  class: "checkbox-field"
}, e_ = ["id", "required", "checked", "onChange"], t_ = { class: "checkbox-label" }, n_ = {
  key: 5,
  class: "radio-group"
}, s_ = ["name", "value", "required", "checked", "onChange"], i_ = { class: "radio-label" }, r_ = {
  key: 6,
  class: "field-error"
}, o_ = { class: "form-actions" }, a_ = ["disabled"], l_ = {
  key: 0,
  class: "loading-spinner-inline"
}, c_ = { key: 1 }, u_ = { class: "header-content" }, f_ = ["src", "alt"], h_ = { class: "header-info" }, d_ = { class: "header-actions" }, p_ = ["title", "aria-label"], g_ = ["disabled", "title", "aria-label"], m_ = {
  key: 0,
  class: "new-chat-hint"
}, __ = { key: 0 }, y_ = { class: "ask-anything-header" }, b_ = ["src", "alt"], v_ = { class: "header-info" }, w_ = {
  key: 3,
  class: "loading-history"
}, k_ = { class: "cm-email-gate-title" }, S_ = ["disabled"], A_ = {
  key: 0,
  class: "cm-email-gate-error"
}, x_ = ["disabled"], T_ = {
  class: "chat-messages",
  ref: "messagesContainer"
}, E_ = {
  key: 0,
  class: "cm-welcome-block"
}, C_ = { class: "message agent-message cm-welcome-row" }, R_ = ["src", "alt"], I_ = {
  key: 0,
  class: "cm-msg-avatar",
  "aria-hidden": "true"
}, L_ = ["src"], O_ = ["src"], F_ = { class: "message-col" }, M_ = {
  key: 0,
  class: "rating-content"
}, P_ = { class: "rating-prompt" }, N_ = ["onMouseover", "onMouseleave", "onClick", "disabled"], D_ = {
  key: 0,
  class: "feedback-wrapper"
}, B_ = { class: "feedback-section" }, U_ = ["onUpdate:modelValue", "disabled"], z_ = { class: "feedback-counter" }, q_ = ["onClick", "disabled"], H_ = {
  key: 1,
  class: "submitted-feedback-wrapper"
}, W_ = { class: "submitted-feedback" }, j_ = { class: "submitted-feedback-text" }, V_ = {
  key: 2,
  class: "submitted-message"
}, K_ = {
  key: 1,
  class: "form-content"
}, G_ = {
  key: 0,
  class: "form-header"
}, Y_ = {
  key: 0,
  class: "form-title"
}, X_ = {
  key: 1,
  class: "form-description"
}, Z_ = { class: "form-fields" }, Q_ = ["for"], J_ = {
  key: 0,
  class: "required-indicator"
}, $_ = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "disabled", "autocomplete", "inputmode"], ey = ["id", "placeholder", "required", "min", "max", "value", "onInput", "disabled"], ty = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "disabled"], ny = ["id", "required", "value", "onChange", "disabled"], sy = { value: "" }, iy = ["value"], ry = {
  key: 4,
  class: "checkbox-field"
}, oy = ["id", "checked", "onChange", "disabled"], ay = ["for"], ly = {
  key: 5,
  class: "radio-field"
}, cy = ["id", "name", "value", "checked", "onChange", "disabled"], uy = ["for"], fy = {
  key: 6,
  class: "field-error"
}, hy = { class: "form-actions" }, dy = ["onClick", "disabled"], py = {
  key: 2,
  class: "user-input-content"
}, gy = {
  key: 0,
  class: "user-input-prompt"
}, my = {
  key: 1,
  class: "user-input-form"
}, _y = ["onUpdate:modelValue", "onKeydown"], yy = ["onClick", "disabled"], by = {
  key: 2,
  class: "user-input-submitted"
}, vy = {
  key: 0,
  class: "user-input-confirmation"
}, wy = {
  key: 3,
  class: "product-message-container"
}, ky = ["innerHTML"], Sy = {
  key: 1,
  class: "products-carousel"
}, Ay = { class: "carousel-items" }, xy = {
  key: 0,
  class: "product-image-compact"
}, Ty = ["src", "alt"], Ey = { class: "product-info-compact" }, Cy = { class: "product-text-area" }, Ry = { class: "product-title-compact" }, Iy = {
  key: 0,
  class: "product-variant-compact"
}, Ly = { class: "product-price-compact" }, Oy = { class: "product-actions-compact" }, Fy = ["onClick"], My = {
  key: 2,
  class: "no-products-message"
}, Py = {
  key: 3,
  class: "no-products-message"
}, Ny = ["innerHTML"], Dy = ["innerHTML"], By = {
  key: 2,
  class: "message-attachments"
}, Uy = {
  key: 0,
  class: "attachment-image-container"
}, zy = ["src", "alt", "onClick"], qy = { class: "attachment-image-info" }, Hy = ["href"], Wy = { class: "attachment-size" }, jy = ["href"], Vy = { class: "attachment-size" }, Ky = {
  key: 0,
  class: "citation-chips"
}, Gy = ["title"], Yy = { class: "message-info" }, Xy = {
  key: 0,
  class: "agent-name"
}, Zy = {
  key: 5,
  class: "cm-quick-actions-bar"
}, Qy = ["disabled", "onClick"], Jy = {
  key: 0,
  class: "file-previews-widget"
}, $y = {
  class: "file-preview-content-widget",
  style: { cursor: "pointer" }
}, eb = ["src", "alt", "onClick"], tb = ["onClick"], nb = { class: "file-preview-info-widget" }, sb = { class: "file-preview-name-widget" }, ib = { class: "file-preview-size-widget" }, rb = ["onClick"], ob = {
  key: 1,
  class: "upload-progress-widget"
}, ab = { class: "message-input" }, lb = ["placeholder", "disabled"], cb = ["disabled", "title"], ub = ["disabled"], fb = {
  key: 7,
  class: "new-conversation-section"
}, hb = { class: "conversation-ended-message" }, db = {
  key: 8,
  class: "rating-dialog"
}, pb = { class: "rating-content" }, gb = { class: "star-rating" }, mb = ["onClick"], _b = { class: "rating-actions" }, yb = ["disabled"], bb = {
  key: 0,
  class: "preview-modal-image-container"
}, vb = ["src", "alt"], wb = { class: "preview-modal-filename" }, kb = {
  key: 3,
  class: "widget-loading"
};
function Sb(t, e, s, n, i, o) {
  return n.showAuthError && n.isApiKeyAuthRequired ? (S(), T("div", gm, [
    _("button", {
      type: "button",
      class: "cm-error-close",
      "aria-label": "Close chat",
      title: "Close",
      onClick: n.minimizeWidget
    }, "×"),
    e[20] || (e[20] = Er('<div class="widget-unavailable-card" data-v-a3601fa3><div class="widget-unavailable-icon-wrapper" data-v-a3601fa3><svg class="widget-unavailable-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-a3601fa3><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-a3601fa3></path><path d="M9 12l2 2 4-4" data-v-a3601fa3></path></svg></div><h2 class="widget-unavailable-title" data-v-a3601fa3>Chat Unavailable</h2><p class="widget-unavailable-message" data-v-a3601fa3> This chat widget is not currently configured. Please contact the website administrator to enable chat support. </p><div class="widget-unavailable-footer" data-v-a3601fa3><a class="cm-powered-link" href="https://chat.growmiq.io/" target="_blank" rel="noopener" data-v-a3601fa3><span class="cm-powered-prefix" data-v-a3601fa3>Powered by </span><strong class="cm-brand" data-v-a3601fa3>Scalemiq mini</strong></a></div></div>', 1))
  ])) : n.showAuthError ? (S(), T("div", mm, [
    _("button", {
      type: "button",
      class: "cm-error-close",
      "aria-label": "Close chat",
      title: "Close",
      onClick: n.minimizeWidget
    }, "×"),
    _("div", _m, [
      e[21] || (e[21] = Er('<div class="auth-error-header" data-v-a3601fa3><svg class="auth-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-a3601fa3><circle cx="12" cy="12" r="10" data-v-a3601fa3></circle><line x1="12" y1="8" x2="12" y2="12" data-v-a3601fa3></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-a3601fa3></line></svg><h2 data-v-a3601fa3>Authentication Error</h2></div>', 1)),
      _("p", ym, Z(n.authError), 1),
      _("button", {
        class: "auth-error-refresh-btn",
        onClick: e[0] || (e[0] = () => t.window.location.reload())
      }, " Refresh Page ")
    ])
  ])) : n.widgetId && !n.showAuthError ? (S(), T("div", {
    key: 2,
    class: Be(["chat-container cm-surface", [{ collapsed: !n.isExpanded, "ask-anything-style": n.isAskAnythingStyle, aurora: n.isAuroraStyle }, n.themeClass]]),
    style: ke({ ...n.shadowStyle, ...n.containerStyles, ...n.themeVars })
  }, [
    n.isInitializing ? (S(), T("div", bm, e[22] || (e[22] = [
      Er('<div class="loading-spinner" data-v-a3601fa3><div class="dot" data-v-a3601fa3></div><div class="dot" data-v-a3601fa3></div><div class="dot" data-v-a3601fa3></div></div><div class="loading-text" data-v-a3601fa3>Initializing chat...</div>', 2)
    ]))) : J("", !0),
    !n.isInitializing && n.connectionStatus !== "connected" ? (S(), T("div", {
      key: 1,
      class: Be(["connection-status", n.connectionStatus])
    }, [
      n.connectionStatus === "connecting" ? (S(), T("div", vm, e[23] || (e[23] = [
        nn(" Connecting to chat service... ", -1),
        _("div", { class: "loading-dots" }, [
          _("div", { class: "dot" }),
          _("div", { class: "dot" }),
          _("div", { class: "dot" })
        ], -1)
      ]))) : n.connectionStatus === "failed" ? (S(), T("div", wm, [
        e[24] || (e[24] = nn(" Connection failed. ", -1)),
        _("button", {
          onClick: n.handleReconnect,
          class: "reconnect-button"
        }, " Click here to reconnect ")
      ])) : J("", !0)
    ], 2)) : J("", !0),
    n.showError ? (S(), T("div", {
      key: 2,
      class: "error-alert",
      style: ke(n.chatIconStyles)
    }, Z(n.errorMessage), 5)) : J("", !0),
    n.useAskAiPanel ? (S(), fc(n.AskAiPanel, {
      key: 3,
      messages: n.messages,
      draft: n.newMessage,
      "agent-name": n.agentName,
      suggestions: n.quickActions,
      "welcome-title": n.customization.welcome_title,
      "welcome-subtitle": n.askAiSubtitle,
      placeholder: n.placeholderText,
      "input-enabled": n.isMessageInputEnabled,
      loading: n.loading,
      "show-citations": n.showCitations,
      disclaimer: n.showAiDisclaimer ? n.AI_DISCLAIMER_TEXT : "",
      active: n.hostVisible,
      hotkey: n.askAiHotkey,
      "can-start-new-chat": n.canStartNewChat,
      "starting-new-chat": n.startingNewChat,
      "new-chat-armed": n.newChatArmed,
      onNewChat: n.requestNewChat,
      onCancelNewChat: n.disarmNewChat,
      "citation-label": n.citationLabel,
      "citation-tooltip": n.citationTooltip,
      "display-text": n.displayText,
      "is-streaming": n.isStreaming,
      "onUpdate:draft": e[1] || (e[1] = (r) => n.newMessage = r),
      onSend: n.sendMessage,
      onAsk: n.sendQuickAction,
      onClose: n.minimizeWidget
    }, null, 8, ["messages", "draft", "agent-name", "suggestions", "welcome-title", "welcome-subtitle", "placeholder", "input-enabled", "loading", "show-citations", "disclaimer", "active", "hotkey", "can-start-new-chat", "starting-new-chat", "new-chat-armed", "display-text", "is-streaming"])) : n.shouldShowWelcomeMessage ? (S(), T("div", {
      key: 4,
      class: Be(["welcome-message-section", { aurora: n.isAuroraStyle }]),
      style: ke(n.chatStyles)
    }, [
      _("div", km, [
        _("div", Sm, [
          n.useOrbAvatar ? (S(), T("div", {
            key: 0,
            class: "welcome-orb",
            style: ke(n.orbStyle)
          }, null, 4)) : n.photoUrl ? (S(), T("img", {
            key: 1,
            src: n.photoUrl,
            alt: n.agentName,
            class: "welcome-avatar"
          }, null, 8, Am)) : J("", !0),
          _("h1", xm, Z(n.customization.welcome_title || `Welcome to ${n.agentName}`), 1),
          _("p", Tm, Z(n.customization.welcome_subtitle || "I'm here to help you with anything you need. What can I assist you with today?"), 1)
        ])
      ]),
      _("div", Em, [
        !n.hasStartedChat && !n.hasConversationToken && n.shouldCollectEmail ? (S(), T("div", Cm, [
          mn(_("input", {
            "onUpdate:modelValue": e[2] || (e[2] = (r) => n.emailInput = r),
            type: "email",
            placeholder: "Enter your email address",
            disabled: n.loading || n.connectionStatus !== "connected",
            class: Be([{
              invalid: n.emailInput.trim() && !n.isValidEmail(n.emailInput.trim()),
              disabled: n.connectionStatus !== "connected"
            }, "welcome-email-input"])
          }, null, 10, Rm), [
            [Fn, n.emailInput]
          ])
        ])) : J("", !0),
        _("div", Im, [
          mn(_("input", {
            "onUpdate:modelValue": e[3] || (e[3] = (r) => n.newMessage = r),
            type: "text",
            placeholder: n.placeholderText,
            onKeypress: n.handleKeyPress,
            onInput: n.handleInputSync,
            onChange: n.handleInputSync,
            disabled: !n.isMessageInputEnabled,
            class: Be([{ disabled: !n.isMessageInputEnabled }, "welcome-message-field"])
          }, null, 42, Lm), [
            [Fn, n.newMessage]
          ]),
          _("button", {
            class: Be(["welcome-send-button", { "aurora-send": n.isAuroraStyle }]),
            style: ke(n.userBubbleStyles),
            onClick: n.sendMessage,
            disabled: !n.newMessage.trim() || !n.isMessageInputEnabled
          }, [
            n.isAuroraStyle ? (S(), T("svg", Fm, e[25] || (e[25] = [
              _("path", {
                d: "M12 19V5M12 5L5 12M12 5L19 12",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, null, -1)
            ]))) : (S(), T("svg", Mm, e[26] || (e[26] = [
              _("path", {
                d: "M5 12L3 21L21 12L3 3L5 12ZM5 12L13 12",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              }, null, -1)
            ])))
          ], 14, Om)
        ])
      ]),
      _("div", {
        class: "powered-by-welcome",
        style: ke(n.messageNameStyles)
      }, e[27] || (e[27] = [
        _("a", {
          class: "cm-powered-link",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener"
        }, [
          _("span", { class: "cm-powered-prefix" }, "Powered by "),
          _("strong", { class: "cm-brand" }, "Scalemiq mini")
        ], -1)
      ]), 4)
    ], 6)) : J("", !0),
    n.showLandingPage && n.landingPageData ? (S(), T("div", {
      key: 5,
      class: "landing-page-fullscreen",
      style: ke(n.chatStyles)
    }, [
      _("div", Pm, [
        _("div", Nm, [
          _("h2", Dm, Z(n.landingPageData.heading), 1),
          _("div", Bm, Z(n.landingPageData.content), 1)
        ]),
        _("div", Um, [
          _("button", {
            class: "landing-page-button",
            onClick: n.handleLandingPageProceed
          }, Z(n.workflowButtonText), 1)
        ])
      ]),
      _("div", {
        class: "powered-by-landing",
        style: ke(n.messageNameStyles)
      }, e[28] || (e[28] = [
        _("a", {
          class: "cm-powered-link",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener"
        }, [
          _("span", { class: "cm-powered-prefix" }, "Powered by "),
          _("strong", { class: "cm-brand" }, "Scalemiq mini")
        ], -1)
      ]), 4)
    ], 4)) : n.showFullScreenForm && n.fullScreenFormData ? (S(), T("div", {
      key: 6,
      class: "form-fullscreen",
      style: ke(n.chatStyles)
    }, [
      _("div", zm, [
        n.fullScreenFormData.title || n.fullScreenFormData.description ? (S(), T("div", qm, [
          n.fullScreenFormData.title ? (S(), T("h2", Hm, Z(n.fullScreenFormData.title), 1)) : J("", !0),
          n.fullScreenFormData.description ? (S(), T("p", Wm, Z(n.fullScreenFormData.description), 1)) : J("", !0)
        ])) : J("", !0),
        _("div", jm, [
          (S(!0), T(Ue, null, pt(n.fullScreenFormData.fields, (r) => {
            var a, c;
            return S(), T("div", {
              key: r.name,
              class: "form-field"
            }, [
              _("label", {
                for: `fullscreen-form-${r.name}`,
                class: "field-label"
              }, [
                nn(Z(r.label) + " ", 1),
                r.required ? (S(), T("span", Km, "*")) : J("", !0)
              ], 8, Vm),
              r.type === "text" || r.type === "email" || r.type === "tel" ? (S(), T("input", {
                key: 0,
                id: `fullscreen-form-${r.name}`,
                type: r.type,
                placeholder: r.placeholder || "",
                required: r.required,
                minlength: r.minLength,
                maxlength: r.maxLength,
                value: n.formData[r.name] || "",
                onInput: (u) => n.handleFieldChange(r.name, u.target.value),
                onBlur: (u) => n.handleFieldChange(r.name, u.target.value),
                class: Be(["form-input", { error: n.formErrors[r.name] }]),
                autocomplete: r.type === "email" ? "email" : r.type === "tel" ? "tel" : "off",
                inputmode: r.type === "tel" ? "tel" : r.type === "email" ? "email" : "text"
              }, null, 42, Gm)) : r.type === "number" ? (S(), T("input", {
                key: 1,
                id: `fullscreen-form-${r.name}`,
                type: "number",
                placeholder: r.placeholder || "",
                required: r.required,
                min: r.minLength,
                max: r.maxLength,
                value: n.formData[r.name] || "",
                onInput: (u) => n.handleFieldChange(r.name, u.target.value),
                class: Be(["form-input", { error: n.formErrors[r.name] }])
              }, null, 42, Ym)) : r.type === "textarea" ? (S(), T("textarea", {
                key: 2,
                id: `fullscreen-form-${r.name}`,
                placeholder: r.placeholder || "",
                required: r.required,
                minlength: r.minLength,
                maxlength: r.maxLength,
                value: n.formData[r.name] || "",
                onInput: (u) => n.handleFieldChange(r.name, u.target.value),
                class: Be(["form-textarea", { error: n.formErrors[r.name] }]),
                rows: "4"
              }, null, 42, Xm)) : r.type === "select" ? (S(), T("select", {
                key: 3,
                id: `fullscreen-form-${r.name}`,
                required: r.required,
                value: n.formData[r.name] || "",
                onChange: (u) => n.handleFieldChange(r.name, u.target.value),
                class: Be(["form-select", { error: n.formErrors[r.name] }])
              }, [
                _("option", Qm, Z(r.placeholder || "Please select..."), 1),
                (S(!0), T(Ue, null, pt((Array.isArray(r.options) ? r.options : ((a = r.options) == null ? void 0 : a.split(`
`)) || []).filter((u) => u.trim()), (u) => (S(), T("option", {
                  key: u,
                  value: u.trim()
                }, Z(u.trim()), 9, Jm))), 128))
              ], 42, Zm)) : r.type === "checkbox" ? (S(), T("label", $m, [
                _("input", {
                  id: `fullscreen-form-${r.name}`,
                  type: "checkbox",
                  required: r.required,
                  checked: n.formData[r.name] || !1,
                  onChange: (u) => n.handleFieldChange(r.name, u.target.checked),
                  class: "form-checkbox"
                }, null, 40, e_),
                _("span", t_, Z(r.label), 1)
              ])) : r.type === "radio" ? (S(), T("div", n_, [
                (S(!0), T(Ue, null, pt((Array.isArray(r.options) ? r.options : ((c = r.options) == null ? void 0 : c.split(`
`)) || []).filter((u) => u.trim()), (u) => (S(), T("label", {
                  key: u,
                  class: "radio-field"
                }, [
                  _("input", {
                    type: "radio",
                    name: `fullscreen-form-${r.name}`,
                    value: u.trim(),
                    required: r.required,
                    checked: n.formData[r.name] === u.trim(),
                    onChange: (f) => n.handleFieldChange(r.name, u.trim()),
                    class: "form-radio"
                  }, null, 40, s_),
                  _("span", i_, Z(u.trim()), 1)
                ]))), 128))
              ])) : J("", !0),
              n.formErrors[r.name] ? (S(), T("div", r_, Z(n.formErrors[r.name]), 1)) : J("", !0)
            ]);
          }), 128))
        ]),
        _("div", o_, [
          _("button", {
            onClick: e[4] || (e[4] = () => {
              console.log("Submit button clicked!"), n.submitFullScreenForm();
            }),
            disabled: n.isSubmittingForm,
            class: "submit-form-button",
            style: ke(n.userBubbleStyles)
          }, [
            n.isSubmittingForm ? (S(), T("span", l_, e[29] || (e[29] = [
              _("div", { class: "dot" }, null, -1),
              _("div", { class: "dot" }, null, -1),
              _("div", { class: "dot" }, null, -1)
            ]))) : (S(), T("span", c_, Z(n.fullScreenFormData.submit_button_text || "Submit"), 1))
          ], 12, a_)
        ])
      ]),
      _("div", {
        class: "powered-by-landing",
        style: ke(n.messageNameStyles)
      }, e[30] || (e[30] = [
        _("a", {
          class: "cm-powered-link",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener"
        }, [
          _("span", { class: "cm-powered-prefix" }, "Powered by "),
          _("strong", { class: "cm-brand" }, "Scalemiq mini")
        ], -1)
      ]), 4)
    ], 4)) : !n.shouldShowWelcomeMessage && n.isExpanded && !n.useAskAiPanel ? (S(), T("div", {
      key: 7,
      class: Be(["chat-panel", { "ask-anything-chat": n.isAskAnythingStyle }]),
      style: ke(n.chatStyles)
    }, [
      n.isAskAnythingStyle ? J("", !0) : (S(), T("div", {
        key: 0,
        class: "chat-header",
        style: ke(n.headerBorderStyles)
      }, [
        _("div", {
          class: "cm-header-sheen",
          style: ke({ background: "linear-gradient(90deg, transparent, " + (n.customization.accent_color || "#C9F24E") + ", transparent)" })
        }, null, 4),
        _("div", u_, [
          !n.humanAgentPhotoUrl && (n.useOrbAvatar || !n.photoUrl) ? (S(), T("div", {
            key: 0,
            class: "header-orb",
            style: ke(n.orbStyle)
          }, null, 4)) : n.humanAgentPhotoUrl || n.photoUrl ? (S(), T("img", {
            key: 1,
            src: n.humanAgentPhotoUrl || n.photoUrl,
            alt: n.humanAgent.human_agent_name || n.agentName,
            class: "header-avatar"
          }, null, 8, f_)) : J("", !0),
          _("div", h_, [
            _("h3", {
              style: ke(n.messageNameStyles)
            }, Z(n.humanAgent.human_agent_name || n.agentName), 5),
            e[31] || (e[31] = _("div", { class: "status" }, [
              _("span", { class: "status-indicator online" }),
              _("span", { class: "status-text cm-presence" }, "Online · replies instantly")
            ], -1))
          ])
        ]),
        _("div", d_, [
          n.voiceEnabled ? (S(), T("button", {
            key: 0,
            type: "button",
            class: Be(["header-call", { active: n.voiceCallActive }]),
            style: ke(n.messageNameStyles),
            title: n.voiceCallActive ? "End voice call" : "Start voice call",
            "aria-label": n.voiceCallActive ? "End voice call" : "Start voice call",
            onClick: n.startVoiceCall
          }, e[32] || (e[32] = [
            _("svg", {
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
              _("path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" })
            ], -1)
          ]), 14, p_)) : J("", !0),
          n.canStartNewChat ? (S(), T("button", {
            key: 1,
            type: "button",
            class: Be(["header-new-chat", { armed: n.newChatArmed }]),
            style: ke(n.messageNameStyles),
            disabled: n.startingNewChat,
            title: n.newChatArmed ? "This ends the current chat — click again to confirm" : "Start a new chat",
            "aria-label": n.newChatArmed ? "Confirm starting a new chat" : "Start a new chat",
            onClick: n.requestNewChat,
            onBlur: n.disarmNewChat
          }, [
            e[33] || (e[33] = _("svg", {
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
              _("path", { d: "M12 20h9" }),
              _("path", { d: "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" })
            ], -1)),
            n.newChatArmed ? (S(), T("span", m_, "Click again to start a new chat")) : J("", !0)
          ], 46, g_)) : J("", !0),
          _("button", {
            type: "button",
            class: "header-minimize",
            style: ke(n.messageNameStyles),
            title: "Minimize",
            "aria-label": "Minimize chat",
            onClick: n.minimizeWidget
          }, e[34] || (e[34] = [
            _("svg", {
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
              _("path", { d: "M6 9l6 6 6-6" })
            ], -1)
          ]), 4)
        ])
      ], 4)),
      n.voiceCallActive ? (S(), T("div", {
        key: 1,
        class: "voice-call-strip",
        style: ke(n.messageNameStyles)
      }, [
        e[35] || (e[35] = _("span", { class: "voice-pulse" }, null, -1)),
        _("div", null, [
          _("strong", null, Z(n.voiceCallStatus), 1),
          n.voiceTranscript ? (S(), T("small", __, Z(n.voiceTranscript), 1)) : J("", !0)
        ]),
        _("button", {
          type: "button",
          onClick: n.endVoiceCall,
          "aria-label": "End voice call"
        }, "End")
      ], 4)) : J("", !0),
      n.isAskAnythingStyle ? (S(), T("div", {
        key: 2,
        class: "ask-anything-top",
        style: ke(n.headerBorderStyles)
      }, [
        _("div", y_, [
          n.humanAgentPhotoUrl || n.photoUrl ? (S(), T("img", {
            key: 0,
            src: n.humanAgentPhotoUrl || n.photoUrl,
            alt: n.humanAgent.human_agent_name || n.agentName,
            class: "header-avatar"
          }, null, 8, b_)) : J("", !0),
          _("div", v_, [
            _("h3", {
              style: ke(n.messageNameStyles)
            }, Z(n.agentName), 5),
            _("p", {
              class: "ask-anything-subtitle",
              style: ke(n.messageNameStyles)
            }, Z(n.customization.welcome_subtitle || "Ask me anything. I'm here to help."), 5)
          ])
        ])
      ], 4)) : J("", !0),
      n.loadingHistory ? (S(), T("div", w_, e[36] || (e[36] = [
        _("div", { class: "loading-spinner" }, [
          _("div", { class: "dot" }),
          _("div", { class: "dot" }),
          _("div", { class: "dot" })
        ], -1)
      ]))) : J("", !0),
      n.showEmailGate ? (S(), T("div", {
        key: 4,
        class: "cm-email-gate",
        style: ke(n.chatStyles)
      }, [
        _("div", {
          class: "cm-email-gate-orb",
          style: ke(n.orbStyle)
        }, null, 4),
        _("h3", k_, Z(n.customization.welcome_title || "Before we start"), 1),
        e[37] || (e[37] = _("p", { class: "cm-email-gate-text" }, "Enter your email and we'll continue the chat.", -1)),
        mn(_("input", {
          "onUpdate:modelValue": e[5] || (e[5] = (r) => n.emailInput = r),
          type: "email",
          inputmode: "email",
          autocomplete: "email",
          placeholder: "you@example.com",
          class: Be(["cm-email-gate-input", { invalid: !!n.emailGateError }]),
          disabled: n.submittingEmail,
          onKeyup: xi(n.submitEmailGate, ["enter"]),
          onInput: e[6] || (e[6] = (r) => n.emailGateError = "")
        }, null, 42, S_), [
          [Fn, n.emailInput]
        ]),
        n.emailGateError ? (S(), T("p", A_, Z(n.emailGateError), 1)) : J("", !0),
        _("button", {
          type: "button",
          class: "cm-email-gate-btn",
          style: ke(n.userBubbleStyles),
          disabled: n.submittingEmail,
          onClick: n.submitEmailGate
        }, Z(n.submittingEmail ? "Please wait…" : "Continue to chat"), 13, x_)
      ], 4)) : J("", !0),
      mn(_("div", T_, [
        n.showWelcomeBlock ? (S(), T("div", E_, [
          _("div", C_, [
            n.useOrbAvatar || !n.photoUrl ? (S(), T("div", {
              key: 0,
              class: "cm-welcome-orb",
              style: ke(n.orbStyle)
            }, null, 4)) : (S(), T("img", {
              key: 1,
              src: n.photoUrl,
              alt: n.agentName,
              class: "cm-welcome-avatar"
            }, null, 8, R_)),
            _("div", {
              class: "message-bubble cm-welcome-bubble",
              style: ke(n.agentBubbleStyles)
            }, Z(n.welcomeMessageText), 5)
          ])
        ])) : J("", !0),
        (S(!0), T(Ue, null, pt(n.messages, (r, a) => {
          var c, u, f, b, g, O, M, W, Ee, le, ye, ce, q, j, U, V, Se, qe, Me;
          return S(), T("div", {
            key: a,
            class: Be([
              "message",
              r.message_type === "bot" || r.message_type === "agent" ? "agent-message" : r.message_type === "system" ? "system-message" : r.message_type === "rating" ? "rating-message" : r.message_type === "form" ? "form-message" : r.message_type === "product" || r.shopify_output ? "product-message" : "user-message"
            ])
          }, [
            r.message_type === "bot" || r.message_type === "agent" ? (S(), T("div", I_, [
              n.humanAgentPhotoUrl ? (S(), T("img", {
                key: 0,
                src: n.humanAgentPhotoUrl,
                class: "cm-msg-avatar-img",
                alt: ""
              }, null, 8, L_)) : !n.useOrbAvatar && n.photoUrl ? (S(), T("img", {
                key: 1,
                src: n.photoUrl,
                class: "cm-msg-avatar-img",
                alt: ""
              }, null, 8, O_)) : (S(), T("div", {
                key: 2,
                class: "cm-msg-avatar-orb",
                style: ke(n.orbStyle)
              }, null, 4))
            ])) : J("", !0),
            _("div", F_, [
              _("div", {
                class: "message-bubble",
                style: ke(r.message_type === "system" || r.message_type === "rating" || r.message_type === "form" || r.message_type === "product" || r.shopify_output ? {} : r.message_type === "user" ? n.userBubbleStyles : n.agentBubbleStyles)
              }, [
                r.message_type === "rating" ? (S(), T("div", M_, [
                  _("p", P_, "Rate the chat session that you had with " + Z(r.agent_name || n.humanAgent.human_agent_name || n.agentName || "our agent"), 1),
                  _("div", {
                    class: Be(["star-rating", { submitted: n.isSubmittingRating || r.isSubmitted }])
                  }, [
                    (S(), T(Ue, null, pt(5, (v) => _("button", {
                      key: v,
                      class: Be(["star-button", {
                        warning: v <= (r.isSubmitted ? r.finalRating : n.hoverRating || r.selectedRating) && (r.isSubmitted ? r.finalRating : n.hoverRating || r.selectedRating) <= 3,
                        success: v <= (r.isSubmitted ? r.finalRating : n.hoverRating || r.selectedRating) && (r.isSubmitted ? r.finalRating : n.hoverRating || r.selectedRating) > 3,
                        selected: v <= (r.isSubmitted ? r.finalRating : n.hoverRating || r.selectedRating)
                      }]),
                      onMouseover: (re) => !r.isSubmitted && n.handleStarHover(v),
                      onMouseleave: (re) => !r.isSubmitted && n.handleStarLeave,
                      onClick: (re) => !r.isSubmitted && n.handleStarClick(v),
                      disabled: n.isSubmittingRating || r.isSubmitted
                    }, " ★ ", 42, N_)), 64))
                  ], 2),
                  r.showFeedback && !r.isSubmitted ? (S(), T("div", D_, [
                    _("div", B_, [
                      mn(_("input", {
                        "onUpdate:modelValue": (v) => r.feedback = v,
                        placeholder: "Please share your feedback (optional)",
                        disabled: n.isSubmittingRating,
                        maxlength: "500",
                        class: "feedback-input"
                      }, null, 8, U_), [
                        [Fn, r.feedback]
                      ]),
                      _("div", z_, Z(((c = r.feedback) == null ? void 0 : c.length) || 0) + "/500", 1)
                    ]),
                    _("button", {
                      onClick: (v) => n.handleSubmitRating(r.session_id, n.hoverRating, r.feedback),
                      disabled: n.isSubmittingRating || !n.hoverRating,
                      class: "submit-rating-button",
                      style: ke({ backgroundColor: n.customization.accent_color || "var(--accent-solid)" })
                    }, Z(n.isSubmittingRating ? "Submitting..." : "Submit Rating"), 13, q_)
                  ])) : J("", !0),
                  r.isSubmitted && r.finalFeedback ? (S(), T("div", H_, [
                    _("div", W_, [
                      _("p", j_, Z(r.finalFeedback), 1)
                    ])
                  ])) : r.isSubmitted ? (S(), T("div", V_, " Thank you for your rating! ")) : J("", !0)
                ])) : r.message_type === "form" ? (S(), T("div", K_, [
                  (f = (u = r.attributes) == null ? void 0 : u.form_data) != null && f.title || (g = (b = r.attributes) == null ? void 0 : b.form_data) != null && g.description ? (S(), T("div", G_, [
                    (M = (O = r.attributes) == null ? void 0 : O.form_data) != null && M.title ? (S(), T("h3", Y_, Z(r.attributes.form_data.title), 1)) : J("", !0),
                    (Ee = (W = r.attributes) == null ? void 0 : W.form_data) != null && Ee.description ? (S(), T("p", X_, Z(r.attributes.form_data.description), 1)) : J("", !0)
                  ])) : J("", !0),
                  _("div", Z_, [
                    (S(!0), T(Ue, null, pt((ye = (le = r.attributes) == null ? void 0 : le.form_data) == null ? void 0 : ye.fields, (v) => {
                      var re, Pe;
                      return S(), T("div", {
                        key: v.name,
                        class: "form-field"
                      }, [
                        _("label", {
                          for: `form-${v.name}`,
                          class: "field-label"
                        }, [
                          nn(Z(v.label) + " ", 1),
                          v.required ? (S(), T("span", J_, "*")) : J("", !0)
                        ], 8, Q_),
                        v.type === "text" || v.type === "email" || v.type === "tel" ? (S(), T("input", {
                          key: 0,
                          id: `form-${v.name}`,
                          type: v.type,
                          placeholder: v.placeholder || "",
                          required: v.required,
                          minlength: v.minLength,
                          maxlength: v.maxLength,
                          value: n.formData[v.name] || "",
                          onInput: (te) => n.handleFieldChange(v.name, te.target.value),
                          onBlur: (te) => n.handleFieldChange(v.name, te.target.value),
                          class: Be(["form-input", { error: n.formErrors[v.name] }]),
                          disabled: n.isSubmittingForm,
                          autocomplete: v.type === "email" ? "email" : v.type === "tel" ? "tel" : "off",
                          inputmode: v.type === "tel" ? "tel" : v.type === "email" ? "email" : "text"
                        }, null, 42, $_)) : v.type === "number" ? (S(), T("input", {
                          key: 1,
                          id: `form-${v.name}`,
                          type: "number",
                          placeholder: v.placeholder || "",
                          required: v.required,
                          min: v.min,
                          max: v.max,
                          value: n.formData[v.name] || "",
                          onInput: (te) => n.handleFieldChange(v.name, te.target.value),
                          class: Be(["form-input", { error: n.formErrors[v.name] }]),
                          disabled: n.isSubmittingForm
                        }, null, 42, ey)) : v.type === "textarea" ? (S(), T("textarea", {
                          key: 2,
                          id: `form-${v.name}`,
                          placeholder: v.placeholder || "",
                          required: v.required,
                          minlength: v.minLength,
                          maxlength: v.maxLength,
                          value: n.formData[v.name] || "",
                          onInput: (te) => n.handleFieldChange(v.name, te.target.value),
                          class: Be(["form-textarea", { error: n.formErrors[v.name] }]),
                          disabled: n.isSubmittingForm,
                          rows: "3"
                        }, null, 42, ty)) : v.type === "select" ? (S(), T("select", {
                          key: 3,
                          id: `form-${v.name}`,
                          required: v.required,
                          value: n.formData[v.name] || "",
                          onChange: (te) => n.handleFieldChange(v.name, te.target.value),
                          class: Be(["form-select", { error: n.formErrors[v.name] }]),
                          disabled: n.isSubmittingForm
                        }, [
                          _("option", sy, Z(v.placeholder || "Select an option"), 1),
                          (S(!0), T(Ue, null, pt((Array.isArray(v.options) ? v.options : ((re = v.options) == null ? void 0 : re.split(`
`)) || []).filter((te) => te.trim()), (te) => (S(), T("option", {
                            key: te.trim(),
                            value: te.trim()
                          }, Z(te.trim()), 9, iy))), 128))
                        ], 42, ny)) : v.type === "checkbox" ? (S(), T("div", ry, [
                          _("input", {
                            id: `form-${v.name}`,
                            type: "checkbox",
                            checked: n.formData[v.name] || !1,
                            onChange: (te) => n.handleFieldChange(v.name, te.target.checked),
                            class: "form-checkbox",
                            disabled: n.isSubmittingForm
                          }, null, 40, oy),
                          _("label", {
                            for: `form-${v.name}`,
                            class: "checkbox-label"
                          }, Z(v.placeholder || v.label), 9, ay)
                        ])) : v.type === "radio" ? (S(), T("div", ly, [
                          (S(!0), T(Ue, null, pt((Array.isArray(v.options) ? v.options : ((Pe = v.options) == null ? void 0 : Pe.split(`
`)) || []).filter((te) => te.trim()), (te) => (S(), T("div", {
                            key: te.trim(),
                            class: "radio-option"
                          }, [
                            _("input", {
                              id: `form-${v.name}-${te.trim()}`,
                              name: `form-${v.name}`,
                              type: "radio",
                              value: te.trim(),
                              checked: n.formData[v.name] === te.trim(),
                              onChange: (et) => n.handleFieldChange(v.name, te.trim()),
                              class: "form-radio",
                              disabled: n.isSubmittingForm
                            }, null, 40, cy),
                            _("label", {
                              for: `form-${v.name}-${te.trim()}`,
                              class: "radio-label"
                            }, Z(te.trim()), 9, uy)
                          ]))), 128))
                        ])) : J("", !0),
                        n.formErrors[v.name] ? (S(), T("div", fy, Z(n.formErrors[v.name]), 1)) : J("", !0)
                      ]);
                    }), 128))
                  ]),
                  _("div", hy, [
                    _("button", {
                      onClick: () => {
                        var v;
                        console.log("Regular form submit button clicked!"), n.handleFormSubmit((v = r.attributes) == null ? void 0 : v.form_data);
                      },
                      disabled: n.isSubmittingForm,
                      class: "form-submit-button",
                      style: ke(n.userBubbleStyles)
                    }, Z(n.isSubmittingForm ? "Submitting..." : ((q = (ce = r.attributes) == null ? void 0 : ce.form_data) == null ? void 0 : q.submit_button_text) || "Submit"), 13, dy)
                  ])
                ])) : r.message_type === "user_input" ? (S(), T("div", py, [
                  (j = r.attributes) != null && j.prompt_message && r.attributes.prompt_message.trim() ? (S(), T("div", gy, Z(r.attributes.prompt_message), 1)) : J("", !0),
                  r.isSubmitted ? (S(), T("div", by, [
                    e[38] || (e[38] = _("strong", null, "Your input:", -1)),
                    nn(" " + Z(r.submittedValue) + " ", 1),
                    (U = r.attributes) != null && U.confirmation_message && r.attributes.confirmation_message.trim() ? (S(), T("div", vy, Z(r.attributes.confirmation_message), 1)) : J("", !0)
                  ])) : (S(), T("div", my, [
                    mn(_("textarea", {
                      "onUpdate:modelValue": (v) => r.userInputValue = v,
                      class: "user-input-textarea",
                      placeholder: "Type your message here...",
                      rows: "3",
                      onKeydown: [
                        xi(Pn((v) => n.handleUserInputSubmit(r), ["ctrl"]), ["enter"]),
                        xi(Pn((v) => n.handleUserInputSubmit(r), ["meta"]), ["enter"])
                      ]
                    }, null, 40, _y), [
                      [Fn, r.userInputValue]
                    ]),
                    _("button", {
                      class: "user-input-submit-button",
                      onClick: (v) => n.handleUserInputSubmit(r),
                      disabled: !r.userInputValue || !r.userInputValue.trim()
                    }, " Submit ", 8, yy)
                  ]))
                ])) : r.shopify_output || r.message_type === "product" ? (S(), T("div", wy, [
                  r.message ? (S(), T("div", {
                    key: 0,
                    innerHTML: n.renderMarkdown(((Se = (V = r.shopify_output) == null ? void 0 : V.products) == null ? void 0 : Se.length) > 0 ? n.removeUrls(r.message) : r.message),
                    class: "product-message-text"
                  }, null, 8, ky)) : J("", !0),
                  (qe = r.shopify_output) != null && qe.products && r.shopify_output.products.length > 0 ? (S(), T("div", Sy, [
                    e[40] || (e[40] = _("h3", { class: "carousel-title" }, "Products", -1)),
                    _("div", Ay, [
                      (S(!0), T(Ue, null, pt(r.shopify_output.products, (v) => {
                        var re;
                        return S(), T("div", {
                          key: v.id,
                          class: "product-card-compact carousel-item"
                        }, [
                          (re = v.image) != null && re.src ? (S(), T("div", xy, [
                            _("img", {
                              src: v.image.src,
                              alt: v.title,
                              class: "product-thumbnail"
                            }, null, 8, Ty)
                          ])) : J("", !0),
                          _("div", Ey, [
                            _("div", Cy, [
                              _("div", Ry, Z(v.title), 1),
                              v.variant_title && v.variant_title !== "Default Title" ? (S(), T("div", Iy, Z(v.variant_title), 1)) : J("", !0),
                              _("div", Ly, Z(v.price_formatted || n.formatCurrency(v.price, v.currency)), 1)
                            ]),
                            _("div", Oy, [
                              _("button", {
                                class: "view-details-button-compact",
                                onClick: (Pe) => {
                                  var te;
                                  return n.handleViewDetails(v, (te = r.shopify_output) == null ? void 0 : te.shop_domain);
                                }
                              }, [...e[39] || (e[39] = [
                                nn(" View product ", -1),
                                _("span", { class: "external-link-icon" }, "↗", -1)
                              ])], 8, Fy)
                            ])
                          ])
                        ]);
                      }), 128))
                    ])
                  ])) : !r.message && ((Me = r.shopify_output) != null && Me.products) && r.shopify_output.products.length === 0 ? (S(), T("div", My, [...e[41] || (e[41] = [
                    _("p", null, "No products found.", -1)
                  ])])) : !r.message && r.shopify_output && !r.shopify_output.products ? (S(), T("div", Py, [...e[42] || (e[42] = [
                    _("p", null, "No products to display.", -1)
                  ])])) : J("", !0)
                ])) : (S(), T(Ue, { key: 4 }, [
                  n.isStreaming(a) ? (S(), T("div", {
                    key: 0,
                    class: "message-streaming",
                    innerHTML: n.renderMarkdown(n.displayText(a, r.message))
                  }, null, 8, Ny)) : (S(), T("div", {
                    key: 1,
                    innerHTML: n.renderMarkdown(r.message)
                  }, null, 8, Dy)),
                  r.attachments && r.attachments.length > 0 ? (S(), T("div", By, [
                    (S(!0), T(Ue, null, pt(r.attachments, (v) => (S(), T("div", {
                      key: v.id,
                      class: "attachment-item"
                    }, [
                      n.isImageAttachment(v.content_type) ? (S(), T("div", Uy, [
                        _("img", {
                          src: n.getDownloadUrl(v.file_url),
                          alt: v.filename,
                          class: "attachment-image",
                          onClick: Pn((re) => n.openPreview({ url: v.file_url, filename: v.filename, type: v.content_type, file_url: n.getDownloadUrl(v.file_url), size: void 0 }), ["stop"]),
                          style: { cursor: "pointer" }
                        }, null, 8, zy),
                        _("div", qy, [
                          _("a", {
                            href: n.getDownloadUrl(v.file_url),
                            target: "_blank",
                            class: "attachment-link"
                          }, [
                            e[43] || (e[43] = _("svg", {
                              width: "14",
                              height: "14",
                              viewBox: "0 0 24 24",
                              fill: "none",
                              stroke: "currentColor",
                              "stroke-width": "2",
                              "stroke-linecap": "round",
                              "stroke-linejoin": "round"
                            }, [
                              _("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
                              _("polyline", { points: "7 10 12 15 17 10" }),
                              _("line", {
                                x1: "12",
                                y1: "15",
                                x2: "12",
                                y2: "3"
                              })
                            ], -1)),
                            nn(" " + Z(v.filename) + " ", 1),
                            _("span", Wy, "(" + Z(n.formatFileSize(v.file_size)) + ")", 1)
                          ], 8, Hy)
                        ])
                      ])) : (S(), T("a", {
                        key: 1,
                        href: n.getDownloadUrl(v.file_url),
                        target: "_blank",
                        class: "attachment-link"
                      }, [
                        e[44] || (e[44] = _("svg", {
                          width: "14",
                          height: "14",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          "stroke-width": "2",
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round"
                        }, [
                          _("path", { d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" })
                        ], -1)),
                        nn(" " + Z(v.filename) + " ", 1),
                        _("span", Vy, "(" + Z(n.formatFileSize(v.file_size)) + ")", 1)
                      ], 8, jy))
                    ]))), 128))
                  ])) : J("", !0)
                ], 64))
              ], 4),
              n.showCitations && (r.message_type === "bot" || r.message_type === "agent") && r.sources && r.sources.length ? (S(), T("div", Ky, [
                e[45] || (e[45] = _("span", { class: "citation-label" }, "Sources", -1)),
                (S(!0), T(Ue, null, pt(r.sources, (v, re) => (S(), T("span", {
                  key: re,
                  class: "citation-chip",
                  title: n.citationTooltip(v)
                }, Z(n.citationLabel(v)), 9, Gy))), 128))
              ])) : J("", !0),
              _("div", Yy, [
                r.message_type === "user" ? (S(), T("span", Xy, " You ")) : J("", !0)
              ])
            ])
          ], 2);
        }), 128)),
        n.loading ? (S(), T("div", {
          key: 1,
          class: Be(["typing-indicator", { "reading-indicator": n.showCitations }])
        }, [
          n.showCitations ? (S(), T(Ue, { key: 0 }, [
            e[46] || (e[46] = _("div", {
              class: "reading-bars",
              "aria-hidden": "true"
            }, [
              _("span"),
              _("span"),
              _("span")
            ], -1)),
            e[47] || (e[47] = _("span", { class: "reading-label" }, "reading knowledge base", -1))
          ], 64)) : (S(), T("div", {
            key: 1,
            class: "cm-typing-bubble",
            style: ke(n.agentBubbleStyles)
          }, e[48] || (e[48] = [
            _("span", { class: "cm-typing-dot" }, null, -1),
            _("span", { class: "cm-typing-dot" }, null, -1),
            _("span", { class: "cm-typing-dot" }, null, -1)
          ]), 4))
        ], 2)) : J("", !0)
      ], 512), [
        [qh, !n.showEmailGate]
      ]),
      n.showQuickActions ? (S(), T("div", Zy, [
        (S(!0), T(Ue, null, pt(n.quickActions, (r) => (S(), T("button", {
          key: r,
          type: "button",
          class: "cm-quick-action",
          disabled: !n.isMessageInputEnabled,
          onClick: (a) => n.sendQuickAction(r)
        }, Z(r), 9, Qy))), 128))
      ])) : J("", !0),
      !n.shouldShowNewConversationOption && !n.showEmailGate ? (S(), T("div", {
        key: 6,
        class: Be(["chat-input", { "ask-anything-input": n.isAskAnythingStyle }])
      }, [
        _("input", {
          ref: "fileInputRef",
          type: "file",
          accept: n.acceptTypes,
          multiple: "",
          style: { display: "none" },
          onChange: e[7] || (e[7] = (...r) => n.handleFileSelect && n.handleFileSelect(...r))
        }, null, 544),
        n.uploadedAttachments.length > 0 ? (S(), T("div", Jy, [
          (S(!0), T(Ue, null, pt(n.uploadedAttachments, (r, a) => (S(), T("div", {
            key: a,
            class: "file-preview-widget"
          }, [
            _("div", $y, [
              n.isImage(r.type) ? (S(), T("img", {
                key: 0,
                src: n.getPreviewUrl(r),
                alt: r.filename,
                class: "file-preview-image-widget",
                onClick: Pn((c) => n.openPreview(r), ["stop"]),
                style: { cursor: "pointer" }
              }, null, 8, eb)) : (S(), T("div", {
                key: 1,
                class: "file-preview-icon-widget",
                onClick: Pn((c) => n.openPreview(r), ["stop"]),
                style: { cursor: "pointer" }
              }, [...e[49] || (e[49] = [
                _("svg", {
                  width: "20",
                  height: "20",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2"
                }, [
                  _("path", { d: "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" }),
                  _("polyline", { points: "13 2 13 9 20 9" })
                ], -1)
              ])], 8, tb))
            ]),
            _("div", nb, [
              _("div", sb, Z(r.filename), 1),
              _("div", ib, Z(n.formatFileSize(r.size)), 1)
            ]),
            _("button", {
              type: "button",
              class: "file-preview-remove-widget",
              onClick: (c) => n.removeAttachment(a),
              title: "Remove file"
            }, " × ", 8, rb)
          ]))), 128))
        ])) : J("", !0),
        n.isUploading ? (S(), T("div", ob, e[50] || (e[50] = [
          _("div", { class: "upload-spinner-widget" }, null, -1),
          _("span", { class: "upload-text-widget" }, "Uploading files...", -1)
        ]))) : J("", !0),
        _("div", ab, [
          mn(_("input", {
            "onUpdate:modelValue": e[8] || (e[8] = (r) => n.newMessage = r),
            type: "text",
            placeholder: n.placeholderText,
            onKeypress: n.handleKeyPress,
            onInput: n.handleInputSync,
            onChange: n.handleInputSync,
            onPaste: e[9] || (e[9] = (...r) => n.handlePaste && n.handlePaste(...r)),
            onDrop: e[10] || (e[10] = (...r) => n.handleDrop && n.handleDrop(...r)),
            onDragover: e[11] || (e[11] = (...r) => n.handleDragOver && n.handleDragOver(...r)),
            onDragleave: e[12] || (e[12] = (...r) => n.handleDragLeave && n.handleDragLeave(...r)),
            disabled: !n.isMessageInputEnabled,
            class: Be({ disabled: !n.isMessageInputEnabled, "ask-anything-field": n.isAskAnythingStyle })
          }, null, 42, lb), [
            [Fn, n.newMessage]
          ]),
          n.canUploadMore ? (S(), T("button", {
            key: 0,
            type: "button",
            class: "attach-button",
            disabled: n.isUploading,
            onClick: e[13] || (e[13] = (...r) => n.openFilePicker && n.openFilePicker(...r)),
            title: `Attach files (${n.uploadedAttachments.length}/${n.maxFiles} used) or paste screenshots`
          }, e[51] || (e[51] = [
            _("svg", {
              width: "22",
              height: "22",
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              _("path", {
                d: "M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48",
                stroke: "currentColor",
                "stroke-width": "2.2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              })
            ], -1),
            _("span", { class: "attach-button-glow" }, null, -1)
          ]), 8, cb)) : J("", !0),
          _("button", {
            class: Be(["send-button", { "ask-anything-send": n.isAskAnythingStyle }]),
            style: ke(n.userBubbleStyles),
            onClick: n.sendMessage,
            disabled: !n.newMessage.trim() && n.uploadedAttachments.length === 0 || !n.isMessageInputEnabled
          }, e[52] || (e[52] = [
            _("svg", {
              width: "20",
              height: "20",
              viewBox: "0 0 24 24",
              fill: "none",
              xmlns: "http://www.w3.org/2000/svg"
            }, [
              _("path", {
                d: "M12 19V5M5 12l7-7 7 7",
                stroke: "currentColor",
                "stroke-width": "2.2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round"
              })
            ], -1)
          ]), 14, ub)
        ])
      ], 2)) : n.shouldShowNewConversationOption && !n.showEmailGate ? (S(), T("div", fb, [
        _("div", hb, [
          e[53] || (e[53] = _("p", { class: "ended-text" }, "This chat has ended.", -1)),
          _("button", {
            class: "start-new-conversation-button",
            style: ke(n.userBubbleStyles),
            onClick: n.handleStartNewConversation
          }, " Click here to start a new conversation ", 4)
        ])
      ])) : J("", !0),
      n.showAiDisclaimer ? (S(), T("div", {
        key: 8,
        class: "ai-disclaimer",
        style: ke(n.messageNameStyles)
      }, Z(n.AI_DISCLAIMER_TEXT), 5)) : J("", !0),
      _("div", {
        class: "powered-by",
        style: ke(n.messageNameStyles)
      }, e[54] || (e[54] = [
        _("a", {
          class: "cm-powered-link",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener"
        }, [
          _("span", { class: "cm-powered-prefix" }, "Powered by "),
          _("strong", { class: "cm-brand" }, "Scalemiq mini")
        ], -1)
      ]), 4)
    ], 6)) : J("", !0),
    n.showRatingDialog ? (S(), T("div", db, [
      _("div", pb, [
        e[55] || (e[55] = _("h3", null, "Rate your conversation", -1)),
        _("div", gb, [
          (S(), T(Ue, null, pt(5, (r) => _("button", {
            key: r,
            onClick: (a) => n.currentRating = r,
            class: Be([{ active: r <= n.currentRating }, "star-button"])
          }, " ★ ", 10, mb)), 64))
        ]),
        mn(_("textarea", {
          "onUpdate:modelValue": e[14] || (e[14] = (r) => n.ratingFeedback = r),
          placeholder: "Additional feedback (optional)",
          class: "rating-feedback"
        }, null, 512), [
          [Fn, n.ratingFeedback]
        ]),
        _("div", _b, [
          _("button", {
            onClick: e[15] || (e[15] = (r) => t.submitRating(n.currentRating, n.ratingFeedback)),
            disabled: !n.currentRating,
            class: "submit-button",
            style: ke(n.userBubbleStyles)
          }, " Submit ", 12, yb),
          _("button", {
            onClick: e[16] || (e[16] = (r) => n.showRatingDialog = !1),
            class: "skip-rating"
          }, " Skip ")
        ])
      ])
    ])) : J("", !0),
    n.previewModal ? (S(), T("div", {
      key: 9,
      class: "preview-modal-overlay",
      onClick: e[19] || (e[19] = (...r) => n.closePreview && n.closePreview(...r))
    }, [
      _("div", {
        class: "preview-modal-content",
        onClick: e[18] || (e[18] = Pn(() => {
        }, ["stop"]))
      }, [
        _("button", {
          class: "preview-modal-close",
          onClick: e[17] || (e[17] = (...r) => n.closePreview && n.closePreview(...r))
        }, "×"),
        n.previewFile && n.isImage(n.previewFile.type) ? (S(), T("div", bb, [
          _("img", {
            src: n.getPreviewUrl(n.previewFile),
            alt: n.previewFile.filename,
            class: "preview-modal-image"
          }, null, 8, vb),
          _("div", wb, Z(n.previewFile.filename), 1)
        ])) : J("", !0)
      ])
    ])) : J("", !0)
  ], 6)) : (S(), T("div", kb));
}
const Ab = /* @__PURE__ */ Pc(pm, [["render", Sb], ["__scopeId", "data-v-a3601fa3"], ["__file", "D:/Kavindus/frontend/src/webclient/WidgetBuilder.vue"]]);
window.process || (window.process = { env: { NODE_ENV: "production" } });
const Pt = window.__INITIAL_DATA__, Zc = new URL(window.location.href), Qc = Zc.searchParams.get("preview") === "true", Jc = (t) => {
  const e = Zc.searchParams.get(t);
  if (!(!e || e === "undefined" || e.trim() === ""))
    return e;
}, xb = Qc ? Jc("widget_id") || (Pt == null ? void 0 : Pt.widgetId) || void 0 : (Pt == null ? void 0 : Pt.widgetId) || void 0, Tb = Qc ? (Pt == null ? void 0 : Pt.initialToken) || Jc("token") || void 0 : (Pt == null ? void 0 : Pt.initialToken) || void 0, Eb = ad(Ab, {
  widgetId: xb,
  token: Tb || void 0,
  initialAuthError: null
  // Let backend determine if auth is required
});
Eb.mount("#app");
