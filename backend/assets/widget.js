var Wu = Object.defineProperty;
var ju = (e, t, n) => t in e ? Wu(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Ze = (e, t, n) => ju(e, typeof t != "symbol" ? t + "" : t, n);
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
const Je = {}, ls = [], cn = () => {
}, Vu = () => !1, er = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), wo = (e) => e.startsWith("onUpdate:"), Et = Object.assign, ko = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Ku = Object.prototype.hasOwnProperty, He = (e, t) => Ku.call(e, t), de = Array.isArray, cs = (e) => tr(e) === "[object Map]", El = (e) => tr(e) === "[object Set]", me = (e) => typeof e == "function", mt = (e) => typeof e == "string", Fn = (e) => typeof e == "symbol", at = (e) => e !== null && typeof e == "object", Cl = (e) => (at(e) || me(e)) && me(e.then) && me(e.catch), Rl = Object.prototype.toString, tr = (e) => Rl.call(e), Gu = (e) => tr(e).slice(8, -1), Il = (e) => tr(e) === "[object Object]", xo = (e) => mt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Vs = /* @__PURE__ */ bo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), nr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Yu = /-(\w)/g, Pn = nr(
  (e) => e.replace(Yu, (t, n) => n ? n.toUpperCase() : "")
), Xu = /\B([A-Z])/g, $n = nr(
  (e) => e.replace(Xu, "-$1").toLowerCase()
), Ll = nr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Rr = nr(
  (e) => e ? `on${Ll(e)}` : ""
), On = (e, t) => !Object.is(e, t), Ri = (e, ...t) => {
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
let Sa;
const sr = () => Sa || (Sa = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function be(e) {
  if (de(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = mt(s) ? ef(s) : be(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (mt(e) || at(e))
    return e;
}
const Zu = /;(?![^(]*\))/g, Ju = /:([^]+)/, Qu = /\/\*[^]*?\*\//g;
function ef(e) {
  const t = {};
  return e.replace(Qu, "").split(Zu).forEach((n) => {
    if (n) {
      const s = n.split(Ju);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function De(e) {
  let t = "";
  if (mt(e))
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
const tf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", nf = /* @__PURE__ */ bo(tf);
function Ol(e) {
  return !!e || e === "";
}
const Nl = (e) => !!(e && e.__v_isRef === !0), ee = (e) => mt(e) ? e : e == null ? "" : de(e) || at(e) && (e.toString === Rl || !me(e.toString)) ? Nl(e) ? ee(e.value) : JSON.stringify(e, Pl, 2) : String(e), Pl = (e, t) => Nl(t) ? Pl(e, t.value) : cs(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Ir(s, r) + " =>"] = i, n),
    {}
  )
} : El(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ir(n))
} : Fn(t) ? Ir(t) : at(t) && !de(t) && !Il(t) ? String(t) : t, Ir = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Fn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let $t;
class sf {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = $t, !t && $t && (this.index = ($t.scopes || ($t.scopes = [])).push(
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
      const n = $t;
      try {
        return $t = this, t();
      } finally {
        $t = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = $t, $t = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && ($t = this.prevScope, this.prevScope = void 0);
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
function rf() {
  return $t;
}
let st;
const Lr = /* @__PURE__ */ new WeakSet();
class Ml {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, $t && $t.active && $t.effects.push(this);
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
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Fl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ea(this), $l(this);
    const t = st, n = tn;
    st = this, tn = !0;
    try {
      return this.fn();
    } finally {
      Bl(this), st = t, tn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        So(t);
      this.deps = this.depsTail = void 0, Ea(this), this.onStop && this.onStop(), this.flags &= -2;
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
let Dl = 0, Ks, Gs;
function Fl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Gs, Gs = e;
    return;
  }
  e.next = Ks, Ks = e;
}
function Ao() {
  Dl++;
}
function To() {
  if (--Dl > 0)
    return;
  if (Gs) {
    let t = Gs;
    for (Gs = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Ks; ) {
    let t = Ks;
    for (Ks = void 0; t; ) {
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
function $l(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Bl(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), So(s), of(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Jr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Ul(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Ul(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ei) || (e.globalVersion = ei, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Jr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = st, s = tn;
  st = e, tn = !0;
  try {
    $l(e);
    const i = e.fn(e._value);
    (t.version === 0 || On(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    st = n, tn = s, Bl(e), e.flags &= -3;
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
function of(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let tn = !0;
const zl = [];
function xn() {
  zl.push(tn), tn = !1;
}
function An() {
  const e = zl.pop();
  tn = e === void 0 ? !0 : e;
}
function Ea(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = st;
    st = void 0;
    try {
      t();
    } finally {
      st = n;
    }
  }
}
let ei = 0;
class af {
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
    if (!st || !tn || st === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== st)
      n = this.activeLink = new af(st, this), st.deps ? (n.prevDep = st.depsTail, st.depsTail.nextDep = n, st.depsTail = n) : st.deps = st.depsTail = n, ql(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = st.depsTail, n.nextDep = void 0, st.depsTail.nextDep = n, st.depsTail = n, st.deps === n && (st.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, ei++, this.notify(t);
  }
  notify(t) {
    Ao();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      To();
    }
  }
}
function ql(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        ql(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Qr = /* @__PURE__ */ new WeakMap(), Zn = Symbol(
  ""
), eo = Symbol(
  ""
), ti = Symbol(
  ""
);
function Tt(e, t, n) {
  if (tn && st) {
    let s = Qr.get(e);
    s || Qr.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new Eo()), i.map = s, i.key = n), i.track();
  }
}
function vn(e, t, n, s, i, r) {
  const o = Qr.get(e);
  if (!o) {
    ei++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (Ao(), t === "clear")
    o.forEach(a);
  else {
    const l = de(e), d = l && xo(n);
    if (l && n === "length") {
      const f = Number(s);
      o.forEach((w, _) => {
        (_ === "length" || _ === ti || !Fn(_) && _ >= f) && a(w);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), d && a(o.get(ti)), t) {
        case "add":
          l ? d && a(o.get("length")) : (a(o.get(Zn)), cs(e) && a(o.get(eo)));
          break;
        case "delete":
          l || (a(o.get(Zn)), cs(e) && a(o.get(eo)));
          break;
        case "set":
          cs(e) && a(o.get(Zn));
          break;
      }
  }
  To();
}
function rs(e) {
  const t = qe(e);
  return t === e ? t : (Tt(t, "iterate", ti), Yt(e) ? t : t.map(xt));
}
function ir(e) {
  return Tt(e = qe(e), "iterate", ti), e;
}
const lf = {
  __proto__: null,
  [Symbol.iterator]() {
    return Or(this, Symbol.iterator, xt);
  },
  concat(...e) {
    return rs(this).concat(
      ...e.map((t) => de(t) ? rs(t) : t)
    );
  },
  entries() {
    return Or(this, "entries", (e) => (e[1] = xt(e[1]), e));
  },
  every(e, t) {
    return gn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return gn(this, "filter", e, t, (n) => n.map(xt), arguments);
  },
  find(e, t) {
    return gn(this, "find", e, t, xt, arguments);
  },
  findIndex(e, t) {
    return gn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return gn(this, "findLast", e, t, xt, arguments);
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
    return rs(this).join(e);
  },
  // keys() iterator only reads `length`, no optimisation required
  lastIndexOf(...e) {
    return Nr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return gn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Is(this, "pop");
  },
  push(...e) {
    return Is(this, "push", e);
  },
  reduce(e, ...t) {
    return Ca(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return Ca(this, "reduceRight", e, t);
  },
  shift() {
    return Is(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return gn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Is(this, "splice", e);
  },
  toReversed() {
    return rs(this).toReversed();
  },
  toSorted(e) {
    return rs(this).toSorted(e);
  },
  toSpliced(...e) {
    return rs(this).toSpliced(...e);
  },
  unshift(...e) {
    return Is(this, "unshift", e);
  },
  values() {
    return Or(this, "values", xt);
  }
};
function Or(e, t, n) {
  const s = ir(e), i = s[t]();
  return s !== e && !Yt(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.value && (r.value = n(r.value)), r;
  }), i;
}
const cf = Array.prototype;
function gn(e, t, n, s, i, r) {
  const o = ir(e), a = o !== e && !Yt(e), l = o[t];
  if (l !== cf[t]) {
    const w = l.apply(e, r);
    return a ? xt(w) : w;
  }
  let d = n;
  o !== e && (a ? d = function(w, _) {
    return n.call(this, xt(w), _, e);
  } : n.length > 2 && (d = function(w, _) {
    return n.call(this, w, _, e);
  }));
  const f = l.call(o, d, s);
  return a && i ? i(f) : f;
}
function Ca(e, t, n, s) {
  const i = ir(e);
  let r = n;
  return i !== e && (Yt(e) ? n.length > 3 && (r = function(o, a, l) {
    return n.call(this, o, a, l, e);
  }) : r = function(o, a, l) {
    return n.call(this, o, xt(a), l, e);
  }), i[t](r, ...s);
}
function Nr(e, t, n) {
  const s = qe(e);
  Tt(s, "iterate", ti);
  const i = s[t](...n);
  return (i === -1 || i === !1) && Io(n[0]) ? (n[0] = qe(n[0]), s[t](...n)) : i;
}
function Is(e, t, n = []) {
  xn(), Ao();
  const s = qe(e)[t].apply(e, n);
  return To(), An(), s;
}
const uf = /* @__PURE__ */ bo("__proto__,__v_isRef,__isVue"), Hl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Fn)
);
function ff(e) {
  Fn(e) || (e = String(e));
  const t = qe(this);
  return Tt(t, "has", e), t.hasOwnProperty(e);
}
class Wl {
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
      return s === (i ? r ? wf : Gl : r ? Kl : Vl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = de(t);
    if (!i) {
      let l;
      if (o && (l = lf[n]))
        return l;
      if (n === "hasOwnProperty")
        return ff;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      St(t) ? t : s
    );
    return (Fn(n) ? Hl.has(n) : uf(n)) || (i || Tt(t, "get", n), r) ? a : St(a) ? o && xo(n) ? a : a.value : at(a) ? i ? Yl(a) : rr(a) : a;
  }
}
class jl extends Wl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    if (!this._isShallow) {
      const l = Mn(r);
      if (!Yt(s) && !Mn(s) && (r = qe(r), s = qe(s)), !de(t) && St(r) && !St(s))
        return l ? !1 : (r.value = s, !0);
    }
    const o = de(t) && xo(n) ? Number(n) < t.length : He(t, n), a = Reflect.set(
      t,
      n,
      s,
      St(t) ? t : i
    );
    return t === qe(i) && (o ? On(s, r) && vn(t, "set", n, s) : vn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = He(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && vn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Fn(n) || !Hl.has(n)) && Tt(t, "has", n), s;
  }
  ownKeys(t) {
    return Tt(
      t,
      "iterate",
      de(t) ? "length" : Zn
    ), Reflect.ownKeys(t);
  }
}
class hf extends Wl {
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
const df = /* @__PURE__ */ new jl(), pf = /* @__PURE__ */ new hf(), gf = /* @__PURE__ */ new jl(!0);
const to = (e) => e, wi = (e) => Reflect.getPrototypeOf(e);
function mf(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = qe(i), o = cs(r), a = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = i[e](...s), f = n ? to : t ? Hi : xt;
    return !t && Tt(
      r,
      "iterate",
      l ? eo : Zn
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
function _f(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = qe(r), a = qe(i);
      e || (On(i, a) && Tt(o, "get", i), Tt(o, "get", a));
      const { has: l } = wi(o), d = t ? to : e ? Hi : xt;
      if (l.call(o, i))
        return d(r.get(i));
      if (l.call(o, a))
        return d(r.get(a));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && Tt(qe(i), "iterate", Zn), Reflect.get(i, "size", i);
    },
    has(i) {
      const r = this.__v_raw, o = qe(r), a = qe(i);
      return e || (On(i, a) && Tt(o, "has", i), Tt(o, "has", a)), i === a ? r.has(i) : r.has(i) || r.has(a);
    },
    forEach(i, r) {
      const o = this, a = o.__v_raw, l = qe(a), d = t ? to : e ? Hi : xt;
      return !e && Tt(l, "iterate", Zn), a.forEach((f, w) => i.call(r, d(f), d(w), o));
    }
  };
  return Et(
    n,
    e ? {
      add: ki("add"),
      set: ki("set"),
      delete: ki("delete"),
      clear: ki("clear")
    } : {
      add(i) {
        !t && !Yt(i) && !Mn(i) && (i = qe(i));
        const r = qe(this);
        return wi(r).has.call(r, i) || (r.add(i), vn(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Yt(r) && !Mn(r) && (r = qe(r));
        const o = qe(this), { has: a, get: l } = wi(o);
        let d = a.call(o, i);
        d || (i = qe(i), d = a.call(o, i));
        const f = l.call(o, i);
        return o.set(i, r), d ? On(r, f) && vn(o, "set", i, r) : vn(o, "add", i, r), this;
      },
      delete(i) {
        const r = qe(this), { has: o, get: a } = wi(r);
        let l = o.call(r, i);
        l || (i = qe(i), l = o.call(r, i)), a && a.call(r, i);
        const d = r.delete(i);
        return l && vn(r, "delete", i, void 0), d;
      },
      clear() {
        const i = qe(this), r = i.size !== 0, o = i.clear();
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
    n[i] = mf(i, e, t);
  }), n;
}
function Co(e, t) {
  const n = _f(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    He(n, i) && i in s ? n : s,
    i,
    r
  );
}
const yf = {
  get: /* @__PURE__ */ Co(!1, !1)
}, vf = {
  get: /* @__PURE__ */ Co(!1, !0)
}, bf = {
  get: /* @__PURE__ */ Co(!0, !1)
};
const Vl = /* @__PURE__ */ new WeakMap(), Kl = /* @__PURE__ */ new WeakMap(), Gl = /* @__PURE__ */ new WeakMap(), wf = /* @__PURE__ */ new WeakMap();
function kf(e) {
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
function xf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : kf(Gu(e));
}
function rr(e) {
  return Mn(e) ? e : Ro(
    e,
    !1,
    df,
    yf,
    Vl
  );
}
function Af(e) {
  return Ro(
    e,
    !1,
    gf,
    vf,
    Kl
  );
}
function Yl(e) {
  return Ro(
    e,
    !0,
    pf,
    bf,
    Gl
  );
}
function Ro(e, t, n, s, i) {
  if (!at(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = xf(e);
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
function us(e) {
  return Mn(e) ? us(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Mn(e) {
  return !!(e && e.__v_isReadonly);
}
function Yt(e) {
  return !!(e && e.__v_isShallow);
}
function Io(e) {
  return e ? !!e.__v_raw : !1;
}
function qe(e) {
  const t = e && e.__v_raw;
  return t ? qe(t) : e;
}
function Tf(e) {
  return !He(e, "__v_skip") && Object.isExtensible(e) && Xr(e, "__v_skip", !0), e;
}
const xt = (e) => at(e) ? rr(e) : e, Hi = (e) => at(e) ? Yl(e) : e;
function St(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function re(e) {
  return Sf(e, !1);
}
function Sf(e, t) {
  return St(e) ? e : new Ef(e, t);
}
class Ef {
  constructor(t, n) {
    this.dep = new Eo(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : qe(t), this._value = n ? t : xt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Yt(t) || Mn(t);
    t = s ? t : qe(t), On(t, n) && (this._rawValue = t, this._value = s ? t : xt(t), this.dep.trigger());
  }
}
function E(e) {
  return St(e) ? e.value : e;
}
const Cf = {
  get: (e, t, n) => t === "__v_raw" ? e : E(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return St(i) && !St(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Xl(e) {
  return us(e) ? e : new Proxy(e, Cf);
}
class Rf {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Eo(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ei - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    st !== this)
      return Fl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Ul(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function If(e, t, n = !1) {
  let s, i;
  return me(e) ? s = e : (s = e.get, i = e.set), new Rf(s, i, n);
}
const xi = {}, Wi = /* @__PURE__ */ new WeakMap();
let Yn;
function Lf(e, t = !1, n = Yn) {
  if (n) {
    let s = Wi.get(n);
    s || Wi.set(n, s = []), s.push(e);
  }
}
function Of(e, t, n = Je) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: a, call: l } = n, d = (T) => i ? T : Yt(T) || i === !1 || i === 0 ? bn(T, 1) : bn(T);
  let f, w, _, M, F = !1, G = !1;
  if (St(e) ? (w = () => e.value, F = Yt(e)) : us(e) ? (w = () => d(e), F = !0) : de(e) ? (G = !0, F = e.some((T) => us(T) || Yt(T)), w = () => e.map((T) => {
    if (St(T))
      return T.value;
    if (us(T))
      return d(T);
    if (me(T))
      return l ? l(T, 2) : T();
  })) : me(e) ? t ? w = l ? () => l(e, 2) : e : w = () => {
    if (_) {
      xn();
      try {
        _();
      } finally {
        An();
      }
    }
    const T = Yn;
    Yn = f;
    try {
      return l ? l(e, 3, [M]) : e(M);
    } finally {
      Yn = T;
    }
  } : w = cn, t && i) {
    const T = w, R = i === !0 ? 1 / 0 : i;
    w = () => bn(T(), R);
  }
  const Pe = rf(), he = () => {
    f.stop(), Pe && Pe.active && ko(Pe.effects, f);
  };
  if (r && t) {
    const T = t;
    t = (...R) => {
      T(...R), he();
    };
  }
  let ge = G ? new Array(e.length).fill(xi) : xi;
  const we = (T) => {
    if (!(!(f.flags & 1) || !f.dirty && !T))
      if (t) {
        const R = f.run();
        if (i || F || (G ? R.some((j, Y) => On(j, ge[Y])) : On(R, ge))) {
          _ && _();
          const j = Yn;
          Yn = f;
          try {
            const Y = [
              R,
              // pass undefined as the old value when it's changed for the first time
              ge === xi ? void 0 : G && ge[0] === xi ? [] : ge,
              M
            ];
            ge = R, l ? l(t, 3, Y) : (
              // @ts-expect-error
              t(...Y)
            );
          } finally {
            Yn = j;
          }
        }
      } else
        f.run();
  };
  return a && a(we), f = new Ml(w), f.scheduler = o ? () => o(we, !1) : we, M = (T) => Lf(T, !1, f), _ = f.onStop = () => {
    const T = Wi.get(f);
    if (T) {
      if (l)
        l(T, 4);
      else
        for (const R of T) R();
      Wi.delete(f);
    }
  }, t ? s ? we(!0) : ge = f.run() : o ? o(we.bind(null, !0), !0) : f.run(), he.pause = f.pause.bind(f), he.resume = f.resume.bind(f), he.stop = he, he;
}
function bn(e, t = 1 / 0, n) {
  if (t <= 0 || !at(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Set(), n.has(e)))
    return e;
  if (n.add(e), t--, St(e))
    bn(e.value, t, n);
  else if (de(e))
    for (let s = 0; s < e.length; s++)
      bn(e[s], t, n);
  else if (El(e) || cs(e))
    e.forEach((s) => {
      bn(s, t, n);
    });
  else if (Il(e)) {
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
function oi(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (i) {
    or(i, t, n);
  }
}
function hn(e, t, n, s) {
  if (me(e)) {
    const i = oi(e, t, n, s);
    return i && Cl(i) && i.catch((r) => {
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
      xn(), oi(r, null, 10, [
        e,
        l,
        d
      ]), An();
      return;
    }
  }
  Nf(e, n, i, s, o);
}
function Nf(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Lt = [];
let an = -1;
const fs = [];
let In = null, os = 0;
const Zl = /* @__PURE__ */ Promise.resolve();
let ji = null;
function hs(e) {
  const t = ji || Zl;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Pf(e) {
  let t = an + 1, n = Lt.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Lt[s], r = ni(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Lo(e) {
  if (!(e.flags & 1)) {
    const t = ni(e), n = Lt[Lt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ni(n) ? Lt.push(e) : Lt.splice(Pf(t), 0, e), e.flags |= 1, Jl();
  }
}
function Jl() {
  ji || (ji = Zl.then(ec));
}
function Mf(e) {
  de(e) ? fs.push(...e) : In && e.id === -1 ? In.splice(os + 1, 0, e) : e.flags & 1 || (fs.push(e), e.flags |= 1), Jl();
}
function Ra(e, t, n = an + 1) {
  for (; n < Lt.length; n++) {
    const s = Lt[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Lt.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function Ql(e) {
  if (fs.length) {
    const t = [...new Set(fs)].sort(
      (n, s) => ni(n) - ni(s)
    );
    if (fs.length = 0, In) {
      In.push(...t);
      return;
    }
    for (In = t, os = 0; os < In.length; os++) {
      const n = In[os];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    In = null, os = 0;
  }
}
const ni = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function ec(e) {
  try {
    for (an = 0; an < Lt.length; an++) {
      const t = Lt[an];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), oi(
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
    an = -1, Lt.length = 0, Ql(), ji = null, (Lt.length || fs.length) && ec();
  }
}
let Gt = null, tc = null;
function Vi(e) {
  const t = Gt;
  return Gt = e, tc = e && e.type.__scopeId || null, t;
}
function Df(e, t = Gt, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && $a(-1);
    const r = Vi(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Vi(r), s._d && $a(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Rn(e, t) {
  if (Gt === null)
    return e;
  const n = fr(Gt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, a, l = Je] = t[i];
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
function Vn(e, t, n, s) {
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
    ]), An());
  }
}
const Ff = Symbol("_vte"), $f = (e) => e.__isTeleport;
function Oo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Oo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function nc(e, t) {
  return me(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Et({ name: e.name }, t, { setup: e })
  ) : e;
}
function sc(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ys(e, t, n, s, i = !1) {
  if (de(e)) {
    e.forEach(
      (F, G) => Ys(
        F,
        t && (de(t) ? t[G] : t),
        n,
        s,
        i
      )
    );
    return;
  }
  if (Xs(s) && !i) {
    s.shapeFlag & 512 && s.type.__asyncResolved && s.component.subTree.component && Ys(e, t, n, s.component.subTree);
    return;
  }
  const r = s.shapeFlag & 4 ? fr(s.component) : s.el, o = i ? null : r, { i: a, r: l } = e, d = t && t.r, f = a.refs === Je ? a.refs = {} : a.refs, w = a.setupState, _ = qe(w), M = w === Je ? () => !1 : (F) => He(_, F);
  if (d != null && d !== l && (mt(d) ? (f[d] = null, M(d) && (w[d] = null)) : St(d) && (d.value = null)), me(l))
    oi(l, a, 12, [o, f]);
  else {
    const F = mt(l), G = St(l);
    if (F || G) {
      const Pe = () => {
        if (e.f) {
          const he = F ? M(l) ? w[l] : f[l] : l.value;
          i ? de(he) && ko(he, r) : de(he) ? he.includes(r) || he.push(r) : F ? (f[l] = [r], M(l) && (w[l] = f[l])) : (l.value = [r], e.k && (f[e.k] = l.value));
        } else F ? (f[l] = o, M(l) && (w[l] = o)) : G && (l.value = o, e.k && (f[e.k] = o));
      };
      o ? (Pe.id = -1, zt(Pe, n)) : Pe();
    }
  }
}
sr().requestIdleCallback;
sr().cancelIdleCallback;
const Xs = (e) => !!e.type.__asyncLoader, ic = (e) => e.type.__isKeepAlive;
function Bf(e, t) {
  rc(e, "a", t);
}
function Uf(e, t) {
  rc(e, "da", t);
}
function rc(e, t, n = Ot) {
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
      ic(i.parent.vnode) && zf(s, t, n, i), i = i.parent;
  }
}
function zf(e, t, n, s) {
  const i = ar(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  ai(() => {
    ko(s[t], i);
  }, n);
}
function ar(e, t, n = Ot, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      xn();
      const a = li(n), l = hn(t, n, e, o);
      return a(), An(), l;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const Tn = (e) => (t, n = Ot) => {
  (!ii || e === "sp") && ar(e, (...s) => t(...s), n);
}, qf = Tn("bm"), lr = Tn("m"), Hf = Tn(
  "bu"
), Wf = Tn("u"), oc = Tn(
  "bum"
), ai = Tn("um"), jf = Tn(
  "sp"
), Vf = Tn("rtg"), Kf = Tn("rtc");
function Gf(e, t = Ot) {
  ar("ec", e, t);
}
const Yf = Symbol.for("v-ndc");
function kt(e, t, n, s) {
  let i;
  const r = n, o = de(e);
  if (o || mt(e)) {
    const a = o && us(e);
    let l = !1, d = !1;
    a && (l = !Yt(e), d = Mn(e), e = ir(e)), i = new Array(e.length);
    for (let f = 0, w = e.length; f < w; f++)
      i[f] = t(
        l ? d ? Hi(xt(e[f])) : xt(e[f]) : e[f],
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
const no = (e) => e ? Cc(e) ? fr(e) : no(e.parent) : null, Zs = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Et(/* @__PURE__ */ Object.create(null), {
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
    $options: (e) => lc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Lo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = hs.bind(e.proxy)),
    $watch: (e) => _h.bind(e)
  })
), Pr = (e, t) => e !== Je && !e.__isScriptSetup && He(e, t), Xf = {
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
        if (i !== Je && He(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && He(d, t)
        )
          return o[t] = 3, r[t];
        if (n !== Je && He(n, t))
          return o[t] = 4, n[t];
        so && (o[t] = 0);
      }
    }
    const f = Zs[t];
    let w, _;
    if (f)
      return t === "$attrs" && Tt(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (w = a.__cssModules) && (w = w[t])
    )
      return w;
    if (n !== Je && He(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      _ = l.config.globalProperties, He(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Pr(i, t) ? (i[t] = n, !0) : s !== Je && He(s, t) ? (s[t] = n, !0) : He(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r }
  }, o) {
    let a;
    return !!n[o] || e !== Je && He(e, o) || Pr(t, o) || (a = r[0]) && He(a, o) || He(s, o) || He(Zs, o) || He(i.config.globalProperties, o);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : He(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Ia(e) {
  return de(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let so = !0;
function Zf(e) {
  const t = lc(e), n = e.proxy, s = e.ctx;
  so = !1, t.beforeCreate && La(t.beforeCreate, e, "bc");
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
    updated: F,
    activated: G,
    deactivated: Pe,
    beforeDestroy: he,
    beforeUnmount: ge,
    destroyed: we,
    unmounted: T,
    render: R,
    renderTracked: j,
    renderTriggered: Y,
    errorCaptured: Se,
    serverPrefetch: Be,
    // public API
    expose: Ke,
    inheritAttrs: Re,
    // assets
    components: _e,
    directives: Ye,
    filters: Qe
  } = t;
  if (d && Jf(d, s, null), o)
    for (const pe in o) {
      const ae = o[pe];
      me(ae) && (s[pe] = ae.bind(n));
    }
  if (i) {
    const pe = i.call(n, n);
    at(pe) && (e.data = rr(pe));
  }
  if (so = !0, r)
    for (const pe in r) {
      const ae = r[pe], ct = me(ae) ? ae.bind(n, n) : me(ae.get) ? ae.get.bind(n, n) : cn, it = !me(ae) && me(ae.set) ? ae.set.bind(n) : cn, ke = ue({
        get: ct,
        set: it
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
      ac(a[pe], s, n, pe);
  if (l) {
    const pe = me(l) ? l.call(n) : l;
    Reflect.ownKeys(pe).forEach((ae) => {
      ih(ae, pe[ae]);
    });
  }
  f && La(f, e, "c");
  function fe(pe, ae) {
    de(ae) ? ae.forEach((ct) => pe(ct.bind(n))) : ae && pe(ae.bind(n));
  }
  if (fe(qf, w), fe(lr, _), fe(Hf, M), fe(Wf, F), fe(Bf, G), fe(Uf, Pe), fe(Gf, Se), fe(Kf, j), fe(Vf, Y), fe(oc, ge), fe(ai, T), fe(jf, Be), de(Ke))
    if (Ke.length) {
      const pe = e.exposed || (e.exposed = {});
      Ke.forEach((ae) => {
        Object.defineProperty(pe, ae, {
          get: () => n[ae],
          set: (ct) => n[ae] = ct,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === cn && (e.render = R), Re != null && (e.inheritAttrs = Re), _e && (e.components = _e), Ye && (e.directives = Ye), Be && sc(e);
}
function Jf(e, t, n = cn) {
  de(e) && (e = io(e));
  for (const s in e) {
    const i = e[s];
    let r;
    at(i) ? "default" in i ? r = Ii(
      i.from || s,
      i.default,
      !0
    ) : r = Ii(i.from || s) : r = Ii(i), St(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function La(e, t, n) {
  hn(
    de(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function ac(e, t, n, s) {
  let i = s.includes(".") ? wc(n, s) : () => n[s];
  if (mt(e)) {
    const r = t[e];
    me(r) && Kt(i, r);
  } else if (me(e))
    Kt(i, e.bind(n));
  else if (at(e))
    if (de(e))
      e.forEach((r) => ac(r, t, n, s));
    else {
      const r = me(e.handler) ? e.handler.bind(n) : t[e.handler];
      me(r) && Kt(i, r, e);
    }
}
function lc(e) {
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
      const a = Qf[o] || n && n[o];
      e[o] = a ? a(e[o], t[o]) : t[o];
    }
  return e;
}
const Qf = {
  data: Oa,
  props: Na,
  emits: Na,
  // objects
  methods: Hs,
  computed: Hs,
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
  components: Hs,
  directives: Hs,
  // watch
  watch: th,
  // provide / inject
  provide: Oa,
  inject: eh
};
function Oa(e, t) {
  return t ? e ? function() {
    return Et(
      me(e) ? e.call(this, this) : e,
      me(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function eh(e, t) {
  return Hs(io(e), io(t));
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
function It(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Hs(e, t) {
  return e ? Et(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Na(e, t) {
  return e ? de(e) && de(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Et(
    /* @__PURE__ */ Object.create(null),
    Ia(e),
    Ia(t ?? {})
  ) : t;
}
function th(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Et(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = It(e[s], t[s]);
  return n;
}
function cc() {
  return {
    app: null,
    config: {
      isNativeTag: Vu,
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
let nh = 0;
function sh(e, t) {
  return function(s, i = null) {
    me(s) || (s = Et({}, s)), i != null && !at(i) && (i = null);
    const r = cc(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const d = r.app = {
      _uid: nh++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: $h,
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
        const w = ds;
        ds = d;
        try {
          return f();
        } finally {
          ds = w;
        }
      }
    };
    return d;
  };
}
let ds = null;
function ih(e, t) {
  if (Ot) {
    let n = Ot.provides;
    const s = Ot.parent && Ot.parent.provides;
    s === n && (n = Ot.provides = Object.create(s)), n[e] = t;
  }
}
function Ii(e, t, n = !1) {
  const s = Oh();
  if (s || ds) {
    let i = ds ? ds._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && me(t) ? t.call(s && s.proxy) : t;
  }
}
const uc = {}, fc = () => Object.create(uc), hc = (e) => Object.getPrototypeOf(e) === uc;
function rh(e, t, n, s = !1) {
  const i = {}, r = fc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), dc(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : Af(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function oh(e, t, n, s) {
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
            const F = Pn(_);
            i[F] = ro(
              l,
              a,
              F,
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
    dc(e, t, i, r) && (d = !0);
    let f;
    for (const w in a)
      (!t || // for camelCase
      !He(t, w) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = $n(w)) === w || !He(t, f))) && (l ? n && // for camelCase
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
        (!t || !He(t, w)) && (delete r[w], d = !0);
  }
  d && vn(e.attrs, "set", "");
}
function dc(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, a;
  if (t)
    for (let l in t) {
      if (Vs(l))
        continue;
      const d = t[l];
      let f;
      i && He(i, f = Pn(l)) ? !r || !r.includes(f) ? n[f] = d : (a || (a = {}))[f] = d : cr(e.emitsOptions, l) || (!(l in s) || d !== s[l]) && (s[l] = d, o = !0);
    }
  if (r) {
    const l = qe(n), d = a || Je;
    for (let f = 0; f < r.length; f++) {
      const w = r[f];
      n[w] = ro(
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
function ro(e, t, n, s, i, r) {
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
          const f = li(i);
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
    ] && (s === "" || s === $n(n)) && (s = !0));
  }
  return s;
}
const ah = /* @__PURE__ */ new WeakMap();
function pc(e, t, n = !1) {
  const s = n ? ah : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, a = [];
  let l = !1;
  if (!me(e)) {
    const f = (w) => {
      l = !0;
      const [_, M] = pc(w, t, !0);
      Et(o, _), M && a.push(...M);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !l)
    return at(e) && s.set(e, ls), ls;
  if (de(r))
    for (let f = 0; f < r.length; f++) {
      const w = Pn(r[f]);
      Pa(w) && (o[w] = Je);
    }
  else if (r)
    for (const f in r) {
      const w = Pn(f);
      if (Pa(w)) {
        const _ = r[f], M = o[w] = de(_) || me(_) ? { type: _ } : Et({}, _), F = M.type;
        let G = !1, Pe = !0;
        if (de(F))
          for (let he = 0; he < F.length; ++he) {
            const ge = F[he], we = me(ge) && ge.name;
            if (we === "Boolean") {
              G = !0;
              break;
            } else we === "String" && (Pe = !1);
          }
        else
          G = me(F) && F.name === "Boolean";
        M[
          0
          /* shouldCast */
        ] = G, M[
          1
          /* shouldCastTrue */
        ] = Pe, (G || He(M, "default")) && a.push(w);
      }
    }
  const d = [o, a];
  return at(e) && s.set(e, d), d;
}
function Pa(e) {
  return e[0] !== "$" && !Vs(e);
}
const No = (e) => e === "_" || e === "__" || e === "_ctx" || e === "$stable", Po = (e) => de(e) ? e.map(ln) : [ln(e)], lh = (e, t, n) => {
  if (t._n)
    return t;
  const s = Df((...i) => Po(t(...i)), n);
  return s._c = !1, s;
}, gc = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (No(i)) continue;
    const r = e[i];
    if (me(r))
      t[i] = lh(i, r, s);
    else if (r != null) {
      const o = Po(r);
      t[i] = () => o;
    }
  }
}, mc = (e, t) => {
  const n = Po(t);
  e.slots.default = () => n;
}, _c = (e, t, n) => {
  for (const s in t)
    (n || !No(s)) && (e[s] = t[s]);
}, ch = (e, t, n) => {
  const s = e.slots = fc();
  if (e.vnode.shapeFlag & 32) {
    const i = t.__;
    i && Xr(s, "__", i, !0);
    const r = t._;
    r ? (_c(s, t, n), n && Xr(s, "_", r, !0)) : gc(t, s);
  } else t && mc(e, t);
}, uh = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = Je;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : _c(i, t, n) : (r = !t.$stable, gc(t, i)), o = t;
  } else t && (mc(e, t), o = { default: 1 });
  if (r)
    for (const a in i)
      !No(a) && o[a] == null && delete i[a];
}, zt = Ah;
function fh(e) {
  return hh(e);
}
function hh(e, t) {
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
    insertStaticContent: F
  } = e, G = (m, g, x, N = null, L = null, O = null, q = void 0, B = null, $ = !!g.dynamicChildren) => {
    if (m === g)
      return;
    m && !Ls(m, g) && (N = ft(m), ye(m, L, O, !0), m = null), g.patchFlag === -2 && ($ = !1, g.dynamicChildren = null);
    const { type: P, ref: ne, shapeFlag: H } = g;
    switch (P) {
      case ur:
        Pe(m, g, x, N);
        break;
      case Dn:
        he(m, g, x, N);
        break;
      case Li:
        m == null && ge(g, x, N, q);
        break;
      case Fe:
        _e(
          m,
          g,
          x,
          N,
          L,
          O,
          q,
          B,
          $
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
          B,
          $
        ) : H & 6 ? Ye(
          m,
          g,
          x,
          N,
          L,
          O,
          q,
          B,
          $
        ) : (H & 64 || H & 128) && P.process(
          m,
          g,
          x,
          N,
          L,
          O,
          q,
          B,
          $,
          Ee
        );
    }
    ne != null && L ? Ys(ne, m && m.ref, O, g || m, !g) : ne == null && m && m.ref != null && Ys(m.ref, null, O, m, !0);
  }, Pe = (m, g, x, N) => {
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
    [m.el, m.anchor] = F(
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
  }, T = ({ el: m, anchor: g }) => {
    let x;
    for (; m && m !== g; )
      x = _(m), i(m), m = x;
    i(g);
  }, R = (m, g, x, N, L, O, q, B, $) => {
    g.type === "svg" ? q = "svg" : g.type === "math" && (q = "mathml"), m == null ? j(
      g,
      x,
      N,
      L,
      O,
      q,
      B,
      $
    ) : Be(
      m,
      g,
      L,
      O,
      q,
      B,
      $
    );
  }, j = (m, g, x, N, L, O, q, B) => {
    let $, P;
    const { props: ne, shapeFlag: H, transition: X, dirs: J } = m;
    if ($ = m.el = o(
      m.type,
      O,
      ne && ne.is,
      ne
    ), H & 8 ? f($, m.children) : H & 16 && Se(
      m.children,
      $,
      null,
      N,
      L,
      Mr(m, O),
      q,
      B
    ), J && Vn(m, null, N, "created"), Y($, m, m.scopeId, q, N), ne) {
      for (const Te in ne)
        Te !== "value" && !Vs(Te) && r($, Te, null, ne[Te], O, N);
      "value" in ne && r($, "value", null, ne.value, O), (P = ne.onVnodeBeforeMount) && rn(P, N, m);
    }
    J && Vn(m, null, N, "beforeMount");
    const ce = dh(L, X);
    ce && X.beforeEnter($), s($, g, x), ((P = ne && ne.onVnodeMounted) || ce || J) && zt(() => {
      P && rn(P, N, m), ce && X.enter($), J && Vn(m, null, N, "mounted");
    }, L);
  }, Y = (m, g, x, N, L) => {
    if (x && M(m, x), N)
      for (let O = 0; O < N.length; O++)
        M(m, N[O]);
    if (L) {
      let O = L.subTree;
      if (g === O || xc(O.type) && (O.ssContent === g || O.ssFallback === g)) {
        const q = L.vnode;
        Y(
          m,
          q,
          q.scopeId,
          q.slotScopeIds,
          L.parent
        );
      }
    }
  }, Se = (m, g, x, N, L, O, q, B, $ = 0) => {
    for (let P = $; P < m.length; P++) {
      const ne = m[P] = B ? Ln(m[P]) : ln(m[P]);
      G(
        null,
        ne,
        g,
        x,
        N,
        L,
        O,
        q,
        B
      );
    }
  }, Be = (m, g, x, N, L, O, q) => {
    const B = g.el = m.el;
    let { patchFlag: $, dynamicChildren: P, dirs: ne } = g;
    $ |= m.patchFlag & 16;
    const H = m.props || Je, X = g.props || Je;
    let J;
    if (x && Kn(x, !1), (J = X.onVnodeBeforeUpdate) && rn(J, x, g, m), ne && Vn(g, m, x, "beforeUpdate"), x && Kn(x, !0), (H.innerHTML && X.innerHTML == null || H.textContent && X.textContent == null) && f(B, ""), P ? Ke(
      m.dynamicChildren,
      P,
      B,
      x,
      N,
      Mr(g, L),
      O
    ) : q || ae(
      m,
      g,
      B,
      null,
      x,
      N,
      Mr(g, L),
      O,
      !1
    ), $ > 0) {
      if ($ & 16)
        Re(B, H, X, x, L);
      else if ($ & 2 && H.class !== X.class && r(B, "class", null, X.class, L), $ & 4 && r(B, "style", H.style, X.style, L), $ & 8) {
        const ce = g.dynamicProps;
        for (let Te = 0; Te < ce.length; Te++) {
          const W = ce[Te], je = H[W], xe = X[W];
          (xe !== je || W === "value") && r(B, W, je, xe, L, x);
        }
      }
      $ & 1 && m.children !== g.children && f(B, g.children);
    } else !q && P == null && Re(B, H, X, x, L);
    ((J = X.onVnodeUpdated) || ne) && zt(() => {
      J && rn(J, x, g, m), ne && Vn(g, m, x, "updated");
    }, N);
  }, Ke = (m, g, x, N, L, O, q) => {
    for (let B = 0; B < g.length; B++) {
      const $ = m[B], P = g[B], ne = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        $.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        ($.type === Fe || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Ls($, P) || // - In the case of a component, it could contain anything.
        $.shapeFlag & 198) ? w($.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          x
        )
      );
      G(
        $,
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
  }, Re = (m, g, x, N, L) => {
    if (g !== x) {
      if (g !== Je)
        for (const O in g)
          !Vs(O) && !(O in x) && r(
            m,
            O,
            g[O],
            null,
            L,
            N
          );
      for (const O in x) {
        if (Vs(O)) continue;
        const q = x[O], B = g[O];
        q !== B && O !== "value" && r(m, O, B, q, L, N);
      }
      "value" in x && r(m, "value", g.value, x.value, L);
    }
  }, _e = (m, g, x, N, L, O, q, B, $) => {
    const P = g.el = m ? m.el : a(""), ne = g.anchor = m ? m.anchor : a("");
    let { patchFlag: H, dynamicChildren: X, slotScopeIds: J } = g;
    J && (B = B ? B.concat(J) : J), m == null ? (s(P, x, N), s(ne, x, N), Se(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      g.children || [],
      x,
      ne,
      L,
      O,
      q,
      B,
      $
    )) : H > 0 && H & 64 && X && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren ? (Ke(
      m.dynamicChildren,
      X,
      x,
      L,
      O,
      q,
      B
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || L && g === L.subTree) && yc(
      m,
      g,
      !0
      /* shallow */
    )) : ae(
      m,
      g,
      x,
      ne,
      L,
      O,
      q,
      B,
      $
    );
  }, Ye = (m, g, x, N, L, O, q, B, $) => {
    g.slotScopeIds = B, m == null ? g.shapeFlag & 512 ? L.ctx.activate(
      g,
      x,
      N,
      q,
      $
    ) : Qe(
      g,
      x,
      N,
      L,
      O,
      q,
      $
    ) : lt(m, g, $);
  }, Qe = (m, g, x, N, L, O, q) => {
    const B = m.component = Lh(
      m,
      N,
      L
    );
    if (ic(m) && (B.ctx.renderer = Ee), Nh(B, !1, q), B.asyncDep) {
      if (L && L.registerDep(B, fe, q), !m.el) {
        const $ = B.subTree = un(Dn);
        he(null, $, g, x), m.placeholder = $.el;
      }
    } else
      fe(
        B,
        m,
        g,
        x,
        L,
        O,
        q
      );
  }, lt = (m, g, x) => {
    const N = g.component = m.component;
    if (kh(m, g, x))
      if (N.asyncDep && !N.asyncResolved) {
        pe(N, g, x);
        return;
      } else
        N.next = g, N.update();
    else
      g.el = m.el, N.vnode = g;
  }, fe = (m, g, x, N, L, O, q) => {
    const B = () => {
      if (m.isMounted) {
        let { next: H, bu: X, u: J, parent: ce, vnode: Te } = m;
        {
          const h = vc(m);
          if (h) {
            H && (H.el = Te.el, pe(m, H, q)), h.asyncDep.then(() => {
              m.isUnmounted || B();
            });
            return;
          }
        }
        let W = H, je;
        Kn(m, !1), H ? (H.el = Te.el, pe(m, H, q)) : H = Te, X && Ri(X), (je = H.props && H.props.onVnodeBeforeUpdate) && rn(je, ce, H, Te), Kn(m, !0);
        const xe = Da(m), rt = m.subTree;
        m.subTree = xe, G(
          rt,
          xe,
          // parent may have changed if it's in a teleport
          w(rt.el),
          // anchor may have changed if it's in a fragment
          ft(rt),
          m,
          L,
          O
        ), H.el = xe.el, W === null && xh(m, xe.el), J && zt(J, L), (je = H.props && H.props.onVnodeUpdated) && zt(
          () => rn(je, ce, H, Te),
          L
        );
      } else {
        let H;
        const { el: X, props: J } = g, { bm: ce, m: Te, parent: W, root: je, type: xe } = m, rt = Xs(g);
        Kn(m, !1), ce && Ri(ce), !rt && (H = J && J.onVnodeBeforeMount) && rn(H, W, g), Kn(m, !0);
        {
          je.ce && // @ts-expect-error _def is private
          je.ce._def.shadowRoot !== !1 && je.ce._injectChildStyle(xe);
          const h = m.subTree = Da(m);
          G(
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
            () => rn(H, W, h),
            L
          );
        }
        (g.shapeFlag & 256 || W && Xs(W.vnode) && W.vnode.shapeFlag & 256) && m.a && zt(m.a, L), m.isMounted = !0, g = x = N = null;
      }
    };
    m.scope.on();
    const $ = m.effect = new Ml(B);
    m.scope.off();
    const P = m.update = $.run.bind($), ne = m.job = $.runIfDirty.bind($);
    ne.i = m, ne.id = m.uid, $.scheduler = () => Lo(ne), Kn(m, !0), P();
  }, pe = (m, g, x) => {
    g.component = m;
    const N = m.vnode.props;
    m.vnode = g, m.next = null, oh(m, g.props, N, x), uh(m, g.children, x), xn(), Ra(m), An();
  }, ae = (m, g, x, N, L, O, q, B, $ = !1) => {
    const P = m && m.children, ne = m ? m.shapeFlag : 0, H = g.children, { patchFlag: X, shapeFlag: J } = g;
    if (X > 0) {
      if (X & 128) {
        it(
          P,
          H,
          x,
          N,
          L,
          O,
          q,
          B,
          $
        );
        return;
      } else if (X & 256) {
        ct(
          P,
          H,
          x,
          N,
          L,
          O,
          q,
          B,
          $
        );
        return;
      }
    }
    J & 8 ? (ne & 16 && _t(P, L, O), H !== P && f(x, H)) : ne & 16 ? J & 16 ? it(
      P,
      H,
      x,
      N,
      L,
      O,
      q,
      B,
      $
    ) : _t(P, L, O, !0) : (ne & 8 && f(x, ""), J & 16 && Se(
      H,
      x,
      N,
      L,
      O,
      q,
      B,
      $
    ));
  }, ct = (m, g, x, N, L, O, q, B, $) => {
    m = m || ls, g = g || ls;
    const P = m.length, ne = g.length, H = Math.min(P, ne);
    let X;
    for (X = 0; X < H; X++) {
      const J = g[X] = $ ? Ln(g[X]) : ln(g[X]);
      G(
        m[X],
        J,
        x,
        null,
        L,
        O,
        q,
        B,
        $
      );
    }
    P > ne ? _t(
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
      B,
      $,
      H
    );
  }, it = (m, g, x, N, L, O, q, B, $) => {
    let P = 0;
    const ne = g.length;
    let H = m.length - 1, X = ne - 1;
    for (; P <= H && P <= X; ) {
      const J = m[P], ce = g[P] = $ ? Ln(g[P]) : ln(g[P]);
      if (Ls(J, ce))
        G(
          J,
          ce,
          x,
          null,
          L,
          O,
          q,
          B,
          $
        );
      else
        break;
      P++;
    }
    for (; P <= H && P <= X; ) {
      const J = m[H], ce = g[X] = $ ? Ln(g[X]) : ln(g[X]);
      if (Ls(J, ce))
        G(
          J,
          ce,
          x,
          null,
          L,
          O,
          q,
          B,
          $
        );
      else
        break;
      H--, X--;
    }
    if (P > H) {
      if (P <= X) {
        const J = X + 1, ce = J < ne ? g[J].el : N;
        for (; P <= X; )
          G(
            null,
            g[P] = $ ? Ln(g[P]) : ln(g[P]),
            x,
            ce,
            L,
            O,
            q,
            B,
            $
          ), P++;
      }
    } else if (P > X)
      for (; P <= H; )
        ye(m[P], L, O, !0), P++;
    else {
      const J = P, ce = P, Te = /* @__PURE__ */ new Map();
      for (P = ce; P <= X; P++) {
        const S = g[P] = $ ? Ln(g[P]) : ln(g[P]);
        S.key != null && Te.set(S.key, P);
      }
      let W, je = 0;
      const xe = X - ce + 1;
      let rt = !1, h = 0;
      const v = new Array(xe);
      for (P = 0; P < xe; P++) v[P] = 0;
      for (P = J; P <= H; P++) {
        const S = m[P];
        if (je >= xe) {
          ye(S, L, O, !0);
          continue;
        }
        let D;
        if (S.key != null)
          D = Te.get(S.key);
        else
          for (W = ce; W <= X; W++)
            if (v[W - ce] === 0 && Ls(S, g[W])) {
              D = W;
              break;
            }
        D === void 0 ? ye(S, L, O, !0) : (v[D - ce] = P + 1, D >= h ? h = D : rt = !0, G(
          S,
          g[D],
          x,
          null,
          L,
          O,
          q,
          B,
          $
        ), je++);
      }
      const C = rt ? ph(v) : ls;
      for (W = C.length - 1, P = xe - 1; P >= 0; P--) {
        const S = ce + P, D = g[S], K = g[S + 1], se = S + 1 < ne ? (
          // #13559, fallback to el placeholder for unresolved async component
          K.el || K.placeholder
        ) : N;
        v[P] === 0 ? G(
          null,
          D,
          x,
          se,
          L,
          O,
          q,
          B,
          $
        ) : rt && (W < 0 || P !== C[W] ? ke(D, x, se, 2) : W--);
      }
    }
  }, ke = (m, g, x, N, L = null) => {
    const { el: O, type: q, transition: B, children: $, shapeFlag: P } = m;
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
    if (q === Fe) {
      s(O, g, x);
      for (let H = 0; H < $.length; H++)
        ke($[H], g, x, N);
      s(m.anchor, g, x);
      return;
    }
    if (q === Li) {
      we(m, g, x);
      return;
    }
    if (N !== 2 && P & 1 && B)
      if (N === 0)
        B.beforeEnter(O), s(O, g, x), zt(() => B.enter(O), L);
      else {
        const { leave: H, delayLeave: X, afterLeave: J } = B, ce = () => {
          m.ctx.isUnmounted ? i(O) : s(O, g, x);
        }, Te = () => {
          H(O, () => {
            ce(), J && J();
          });
        };
        X ? X(O, ce, Te) : Te();
      }
    else
      s(O, g, x);
  }, ye = (m, g, x, N = !1, L = !1) => {
    const {
      type: O,
      props: q,
      ref: B,
      children: $,
      dynamicChildren: P,
      shapeFlag: ne,
      patchFlag: H,
      dirs: X,
      cacheIndex: J
    } = m;
    if (H === -2 && (L = !1), B != null && (xn(), Ys(B, null, x, m, !0), An()), J != null && (g.renderCache[J] = void 0), ne & 256) {
      g.ctx.deactivate(m);
      return;
    }
    const ce = ne & 1 && X, Te = !Xs(m);
    let W;
    if (Te && (W = q && q.onVnodeBeforeUnmount) && rn(W, g, m), ne & 6)
      Ie(m.component, x, N);
    else {
      if (ne & 128) {
        m.suspense.unmount(x, N);
        return;
      }
      ce && Vn(m, null, g, "beforeUnmount"), ne & 64 ? m.type.remove(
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
      (O !== Fe || H > 0 && H & 64) ? _t(
        P,
        g,
        x,
        !1,
        !0
      ) : (O === Fe && H & 384 || !L && ne & 16) && _t($, g, x), N && Ue(m);
    }
    (Te && (W = q && q.onVnodeUnmounted) || ce) && zt(() => {
      W && rn(W, g, m), ce && Vn(m, null, g, "unmounted");
    }, x);
  }, Ue = (m) => {
    const { type: g, el: x, anchor: N, transition: L } = m;
    if (g === Fe) {
      ot(x, N);
      return;
    }
    if (g === Li) {
      T(m);
      return;
    }
    const O = () => {
      i(x), L && !L.persisted && L.afterLeave && L.afterLeave();
    };
    if (m.shapeFlag & 1 && L && !L.persisted) {
      const { leave: q, delayLeave: B } = L, $ = () => q(x, O);
      B ? B(m.el, O, $) : $();
    } else
      O();
  }, ot = (m, g) => {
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
      um: B,
      m: $,
      a: P,
      parent: ne,
      slots: { __: H }
    } = m;
    Ma($), Ma(P), N && Ri(N), ne && de(H) && H.forEach((X) => {
      ne.renderCache[X] = void 0;
    }), L.stop(), O && (O.flags |= 8, ye(q, m, g, x)), B && zt(B, g), zt(() => {
      m.isUnmounted = !0;
    }, g), g && g.pendingBranch && !g.isUnmounted && m.asyncDep && !m.asyncResolved && m.suspenseId === g.pendingId && (g.deps--, g.deps === 0 && g.resolve());
  }, _t = (m, g, x, N = !1, L = !1, O = 0) => {
    for (let q = O; q < m.length; q++)
      ye(m[q], g, x, N, L);
  }, ft = (m) => {
    if (m.shapeFlag & 6)
      return ft(m.component.subTree);
    if (m.shapeFlag & 128)
      return m.suspense.next();
    const g = _(m.anchor || m.el), x = g && g[Ff];
    return x ? _(x) : g;
  };
  let yt = !1;
  const z = (m, g, x) => {
    m == null ? g._vnode && ye(g._vnode, null, null, !0) : G(
      g._vnode || null,
      m,
      g,
      null,
      null,
      null,
      x
    ), g._vnode = m, yt || (yt = !0, Ra(), Ql(), yt = !1);
  }, Ee = {
    p: G,
    um: ye,
    m: ke,
    r: Ue,
    mt: Qe,
    mc: Se,
    pc: ae,
    pbc: Ke,
    n: ft,
    o: e
  };
  return {
    render: z,
    hydrate: void 0,
    createApp: sh(z)
  };
}
function Mr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Kn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function dh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function yc(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (de(s) && de(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let a = i[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[r] = Ln(i[r]), a.el = o.el), !n && a.patchFlag !== -2 && yc(o, a)), a.type === ur && (a.el = o.el), a.type === Dn && !a.el && (a.el = o.el);
    }
}
function ph(e) {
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
function vc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : vc(t);
}
function Ma(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const gh = Symbol.for("v-scx"), mh = () => Ii(gh);
function Kt(e, t, n) {
  return bc(e, t, n);
}
function bc(e, t, n = Je) {
  const { immediate: s, deep: i, flush: r, once: o } = n, a = Et({}, n), l = t && s || !t && r !== "post";
  let d;
  if (ii) {
    if (r === "sync") {
      const M = mh();
      d = M.__watcherHandles || (M.__watcherHandles = []);
    } else if (!l) {
      const M = () => {
      };
      return M.stop = cn, M.resume = cn, M.pause = cn, M;
    }
  }
  const f = Ot;
  a.call = (M, F, G) => hn(M, f, F, G);
  let w = !1;
  r === "post" ? a.scheduler = (M) => {
    zt(M, f && f.suspense);
  } : r !== "sync" && (w = !0, a.scheduler = (M, F) => {
    F ? M() : Lo(M);
  }), a.augmentJob = (M) => {
    t && (M.flags |= 4), w && (M.flags |= 2, f && (M.id = f.uid, M.i = f));
  };
  const _ = Of(e, t, a);
  return ii && (d ? d.push(_) : l && _()), _;
}
function _h(e, t, n) {
  const s = this.proxy, i = mt(e) ? e.includes(".") ? wc(s, e) : () => s[e] : e.bind(s, s);
  let r;
  me(t) ? r = t : (r = t.handler, n = t);
  const o = li(this), a = bc(i, r.bind(s), n);
  return o(), a;
}
function wc(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const yh = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Pn(t)}Modifiers`] || e[`${$n(t)}Modifiers`];
function vh(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || Je;
  let i = n;
  const r = t.startsWith("update:"), o = r && yh(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => mt(f) ? f.trim() : f)), o.number && (i = n.map(Zr)));
  let a, l = s[a = Rr(t)] || // also try camelCase event handler (#2249)
  s[a = Rr(Pn(t))];
  !l && r && (l = s[a = Rr($n(t))]), l && hn(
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
function kc(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, a = !1;
  if (!me(e)) {
    const l = (d) => {
      const f = kc(d, t, !0);
      f && (a = !0, Et(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !r && !a ? (at(e) && s.set(e, null), null) : (de(r) ? r.forEach((l) => o[l] = null) : Et(o, r), at(e) && s.set(e, o), o);
}
function cr(e, t) {
  return !e || !er(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), He(e, t[0].toLowerCase() + t.slice(1)) || He(e, $n(t)) || He(e, t));
}
function Da(e) {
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
    ctx: F,
    inheritAttrs: G
  } = e, Pe = Vi(e);
  let he, ge;
  try {
    if (n.shapeFlag & 4) {
      const T = i || s, R = T;
      he = ln(
        d.call(
          R,
          T,
          f,
          w,
          M,
          _,
          F
        )
      ), ge = a;
    } else {
      const T = t;
      he = ln(
        T.length > 1 ? T(
          w,
          { attrs: a, slots: o, emit: l }
        ) : T(
          w,
          null
        )
      ), ge = t.props ? a : bh(a);
    }
  } catch (T) {
    Js.length = 0, or(T, e, 1), he = un(Dn);
  }
  let we = he;
  if (ge && G !== !1) {
    const T = Object.keys(ge), { shapeFlag: R } = we;
    T.length && R & 7 && (r && T.some(wo) && (ge = wh(
      ge,
      r
    )), we = gs(we, ge, !1, !0));
  }
  return n.dirs && (we = gs(we, null, !1, !0), we.dirs = we.dirs ? we.dirs.concat(n.dirs) : n.dirs), n.transition && Oo(we, n.transition), he = we, Vi(Pe), he;
}
const bh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || er(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, wh = (e, t) => {
  const n = {};
  for (const s in e)
    (!wo(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
  return n;
};
function kh(e, t, n) {
  const { props: s, children: i, component: r } = e, { props: o, children: a, patchFlag: l } = t, d = r.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return s ? Fa(s, o, d) : !!o;
    if (l & 8) {
      const f = t.dynamicProps;
      for (let w = 0; w < f.length; w++) {
        const _ = f[w];
        if (o[_] !== s[_] && !cr(d, _))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : s === o ? !1 : s ? o ? Fa(s, o, d) : !0 : !!o;
  return !1;
}
function Fa(e, t, n) {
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
function xh({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const xc = (e) => e.__isSuspense;
function Ah(e, t) {
  t && t.pendingBranch ? de(e) ? t.effects.push(...e) : t.effects.push(e) : Mf(e);
}
const Fe = Symbol.for("v-fgt"), ur = Symbol.for("v-txt"), Dn = Symbol.for("v-cmt"), Li = Symbol.for("v-stc"), Js = [];
let qt = null;
function k(e = !1) {
  Js.push(qt = e ? null : []);
}
function Th() {
  Js.pop(), qt = Js[Js.length - 1] || null;
}
let si = 1;
function $a(e, t = !1) {
  si += e, e < 0 && qt && t && (qt.hasOnce = !0);
}
function Ac(e) {
  return e.dynamicChildren = si > 0 ? qt || ls : null, Th(), si > 0 && qt && qt.push(e), e;
}
function A(e, t, n, s, i, r) {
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
function Tc(e, t, n, s, i) {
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
function Sc(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Ls(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Ec = ({ key: e }) => e ?? null, Oi = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? mt(e) || St(e) || me(e) ? { i: Gt, r: e, k: t, f: !!n } : e : null);
function y(e, t = null, n = null, s = 0, i = null, r = e === Fe ? 0 : 1, o = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Ec(t),
    ref: t && Oi(t),
    scopeId: tc,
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
    ctx: Gt
  };
  return a ? (Mo(l, n), r & 128 && e.normalize(l)) : n && (l.shapeFlag |= mt(n) ? 8 : 16), si > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  qt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && qt.push(l), l;
}
const un = Sh;
function Sh(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Yf) && (e = Dn), Sc(e)) {
    const a = gs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Mo(a, n), si > 0 && !r && qt && (a.shapeFlag & 6 ? qt[qt.indexOf(e)] = a : qt.push(a)), a.patchFlag = -2, a;
  }
  if (Fh(e) && (e = e.__vccOpts), t) {
    t = Eh(t);
    let { class: a, style: l } = t;
    a && !mt(a) && (t.class = De(a)), at(l) && (Io(l) && !de(l) && (l = Et({}, l)), t.style = be(l));
  }
  const o = mt(e) ? 1 : xc(e) ? 128 : $f(e) ? 64 : at(e) ? 4 : me(e) ? 2 : 0;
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
function Eh(e) {
  return e ? Io(e) || hc(e) ? Et({}, e) : e : null;
}
function gs(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: a, transition: l } = e, d = t ? Ch(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Ec(d),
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
    ssContent: e.ssContent && gs(e.ssContent),
    ssFallback: e.ssFallback && gs(e.ssFallback),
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
  return un(ur, null, e, t);
}
function Dr(e, t) {
  const n = un(Li, null, e);
  return n.staticCount = t, n;
}
function te(e = "", t = !1) {
  return t ? (k(), Tc(Dn, null, e)) : un(Dn, null, e);
}
function ln(e) {
  return e == null || typeof e == "boolean" ? un(Dn) : de(e) ? un(
    Fe,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Sc(e) ? Ln(e) : un(ur, null, String(e));
}
function Ln(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : gs(e);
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
      !i && !hc(t) ? t._ctx = Gt : i === 3 && Gt && (Gt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else me(t) ? (t = { default: t, _ctx: Gt }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [mn(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ch(...e) {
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
const Rh = cc();
let Ih = 0;
function Lh(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Rh, r = {
    uid: Ih++,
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
    scope: new sf(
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
    propsOptions: pc(s, i),
    emitsOptions: kc(s, i),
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = vh.bind(null, r), e.ce && e.ce(r), r;
}
let Ot = null;
const Oh = () => Ot || Gt;
let Gi, oo;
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
  ), oo = t(
    "__VUE_SSR_SETTERS__",
    (n) => ii = n
  );
}
const li = (e) => {
  const t = Ot;
  return Gi(e), e.scope.on(), () => {
    e.scope.off(), Gi(t);
  };
}, Ba = () => {
  Ot && Ot.scope.off(), Gi(null);
};
function Cc(e) {
  return e.vnode.shapeFlag & 4;
}
let ii = !1;
function Nh(e, t = !1, n = !1) {
  t && oo(t);
  const { props: s, children: i } = e.vnode, r = Cc(e);
  rh(e, s, r, t), ch(e, i, n || t);
  const o = r ? Ph(e, t) : void 0;
  return t && oo(!1), o;
}
function Ph(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Xf);
  const { setup: s } = n;
  if (s) {
    xn();
    const i = e.setupContext = s.length > 1 ? Dh(e) : null, r = li(e), o = oi(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = Cl(o);
    if (An(), r(), (a || e.sp) && !Xs(e) && sc(e), a) {
      if (o.then(Ba, Ba), t)
        return o.then((l) => {
          Ua(e, l);
        }).catch((l) => {
          or(l, e, 0);
        });
      e.asyncDep = o;
    } else
      Ua(e, o);
  } else
    Rc(e);
}
function Ua(e, t, n) {
  me(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : at(t) && (e.setupState = Xl(t)), Rc(e);
}
function Rc(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || cn);
  {
    const i = li(e);
    xn();
    try {
      Zf(e);
    } finally {
      An(), i();
    }
  }
}
const Mh = {
  get(e, t) {
    return Tt(e, "get", ""), e[t];
  }
};
function Dh(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Mh),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function fr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Xl(Tf(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Zs)
        return Zs[n](e);
    },
    has(t, n) {
      return n in t || n in Zs;
    }
  })) : e.proxy;
}
function Fh(e) {
  return me(e) && "__vccOpts" in e;
}
const ue = (e, t) => If(e, t, ii), $h = "3.5.18";
/**
* @vue/runtime-dom v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ao;
const za = typeof window < "u" && window.trustedTypes;
if (za)
  try {
    ao = /* @__PURE__ */ za.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Ic = ao ? (e) => ao.createHTML(e) : (e) => e, Bh = "http://www.w3.org/2000/svg", Uh = "http://www.w3.org/1998/Math/MathML", yn = typeof document < "u" ? document : null, qa = yn && /* @__PURE__ */ yn.createElement("template"), zh = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? yn.createElementNS(Bh, e) : t === "mathml" ? yn.createElementNS(Uh, e) : n ? yn.createElement(e, { is: n }) : yn.createElement(e);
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
      qa.innerHTML = Ic(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const a = qa.content;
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
}, qh = Symbol("_vtc");
function Hh(e, t, n) {
  const s = e[qh];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Yi = Symbol("_vod"), Lc = Symbol("_vsh"), Wh = {
  beforeMount(e, { value: t }, { transition: n }) {
    e[Yi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Os(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: s }) {
    !t != !n && (s ? t ? (s.beforeEnter(e), Os(e, !0), s.enter(e)) : s.leave(e, () => {
      Os(e, !1);
    }) : Os(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Os(e, t);
  }
};
function Os(e, t) {
  e.style.display = t ? e[Yi] : "none", e[Lc] = !t;
}
const jh = Symbol(""), Vh = /(^|;)\s*display\s*:/;
function Kh(e, t, n) {
  const s = e.style, i = mt(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (mt(t))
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
      const o = s[jh];
      o && (n += ";" + o), s.cssText = n, r = Vh.test(n);
    }
  } else t && e.removeAttribute("style");
  Yi in e && (e[Yi] = r ? s.display : "", e[Lc] && (s.display = "none"));
}
const Ha = /\s*!important$/;
function Ni(e, t, n) {
  if (de(n))
    n.forEach((s) => Ni(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Gh(e, t);
    Ha.test(n) ? e.setProperty(
      $n(s),
      n.replace(Ha, ""),
      "important"
    ) : e[s] = n;
  }
}
const Wa = ["Webkit", "Moz", "ms"], Fr = {};
function Gh(e, t) {
  const n = Fr[t];
  if (n)
    return n;
  let s = Pn(t);
  if (s !== "filter" && s in e)
    return Fr[t] = s;
  s = Ll(s);
  for (let i = 0; i < Wa.length; i++) {
    const r = Wa[i] + s;
    if (r in e)
      return Fr[t] = r;
  }
  return t;
}
const ja = "http://www.w3.org/1999/xlink";
function Va(e, t, n, s, i, r = nf(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ja, t.slice(6, t.length)) : e.setAttributeNS(ja, t, n) : n == null || r && !Ol(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Fn(n) ? String(n) : n
  );
}
function Ka(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Ic(n) : n);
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
    a === "boolean" ? n = Ol(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  o && e.removeAttribute(i || t);
}
function as(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function Yh(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Ga = Symbol("_vei");
function Xh(e, t, n, s, i = null) {
  const r = e[Ga] || (e[Ga] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [a, l] = Zh(t);
    if (s) {
      const d = r[t] = ed(
        s,
        i
      );
      as(e, a, d, l);
    } else o && (Yh(e, a, o, l), r[t] = void 0);
  }
}
const Ya = /(?:Once|Passive|Capture)$/;
function Zh(e) {
  let t;
  if (Ya.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Ya); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : $n(e.slice(2)), t];
}
let $r = 0;
const Jh = /* @__PURE__ */ Promise.resolve(), Qh = () => $r || (Jh.then(() => $r = 0), $r = Date.now());
function ed(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    hn(
      td(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = Qh(), n;
}
function td(e, t) {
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
const Xa = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, nd = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? Hh(e, s, o) : t === "style" ? Kh(e, n, s) : er(t) ? wo(t) || Xh(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : sd(e, t, s, o)) ? (Ka(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Va(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !mt(s)) ? Ka(e, Pn(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Va(e, t, s, o));
};
function sd(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Xa(t) && me(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Xa(t) && mt(n) ? !1 : t in e;
}
const Za = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return de(t) ? (n) => Ri(t, n) : t;
};
function id(e) {
  e.target.composing = !0;
}
function Ja(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Br = Symbol("_assign"), Gn = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e[Br] = Za(i);
    const r = s || i.props && i.props.type === "number";
    as(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = Zr(a)), e[Br](a);
    }), n && as(e, "change", () => {
      e.value = e.value.trim();
    }), t || (as(e, "compositionstart", id), as(e, "compositionend", Ja), as(e, "change", Ja));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, o) {
    if (e[Br] = Za(o), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? Zr(e.value) : e.value, l = t ?? "";
    a !== l && (document.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === l) || (e.value = l));
  }
}, rd = ["ctrl", "shift", "alt", "meta"], od = {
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
  exact: (e, t) => rd.some((n) => e[`${n}Key`] && !t.includes(n))
}, Xn = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const a = od[t[o]];
      if (a && a(i, t)) return;
    }
    return e(i, ...r);
  });
}, ad = {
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
    const r = $n(i.key);
    if (t.some(
      (o) => o === r || ad[o] === r
    ))
      return e(i);
  });
}, ld = /* @__PURE__ */ Et({ patchProp: nd }, zh);
let Qa;
function cd() {
  return Qa || (Qa = fh(ld));
}
const ud = (...e) => {
  const t = cd().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = hd(s);
    if (!i) return;
    const r = t._component;
    !me(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, fd(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
};
function fd(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function hd(e) {
  return mt(e) ? document.querySelector(e) : e;
}
const ps = (e) => {
  const t = e.replace("#", ""), n = parseInt(t.substr(0, 2), 16), s = parseInt(t.substr(2, 2), 16), i = parseInt(t.substr(4, 2), 16);
  return (n * 299 + s * 587 + i * 114) / 1e3 < 128;
}, dd = (e, t) => {
  const n = e.replace("#", ""), s = parseInt(n.substr(0, 2), 16), i = parseInt(n.substr(2, 2), 16), r = parseInt(n.substr(4, 2), 16), o = ps(e), a = o ? Math.min(255, s + t) : Math.max(0, s - t), l = o ? Math.min(255, i + t) : Math.max(0, i - t), d = o ? Math.min(255, r + t) : Math.max(0, r - t);
  return `#${a.toString(16).padStart(2, "0")}${l.toString(16).padStart(2, "0")}${d.toString(16).padStart(2, "0")}`;
}, Ns = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e), pd = (e) => {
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
var Qn = Do();
function Oc(e) {
  Qn = e;
}
var Qs = { exec: () => null };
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
}, gd = /^(?:[ \t]*(?:\n|$))+/, md = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, _d = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, ci = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, yd = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, Fo = /(?:[*+-]|\d{1,9}[.)])/, Nc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Pc = We(Nc).replace(/bull/g, Fo).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), vd = We(Nc).replace(/bull/g, Fo).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), $o = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, bd = /^[^\n]+/, Bo = /(?!\s*\])(?:\\.|[^\[\]\\])+/, wd = We(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Bo).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), kd = We(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, Fo).getRegex(), hr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", Uo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, xd = We(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", Uo).replace("tag", hr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Mc = We($o).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex(), Ad = We(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Mc).getRegex(), zo = {
  blockquote: Ad,
  code: md,
  def: wd,
  fences: _d,
  heading: yd,
  hr: ci,
  html: xd,
  lheading: Pc,
  list: kd,
  newline: gd,
  paragraph: Mc,
  table: Qs,
  text: bd
}, el = We(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex(), Td = {
  ...zo,
  lheading: vd,
  table: el,
  paragraph: We($o).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", el).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", hr).getRegex()
}, Sd = {
  ...zo,
  html: We(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", Uo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: Qs,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: We($o).replace("hr", ci).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Pc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Ed = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Cd = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, Dc = /^( {2,}|\\)\n(?!\s*$)/, Rd = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, dr = /[\p{P}\p{S}]/u, qo = /[\s\p{P}\p{S}]/u, Fc = /[^\s\p{P}\p{S}]/u, Id = We(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, qo).getRegex(), $c = /(?!~)[\p{P}\p{S}]/u, Ld = /(?!~)[\s\p{P}\p{S}]/u, Od = /(?:[^\s\p{P}\p{S}]|~)/u, Nd = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, Bc = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Pd = We(Bc, "u").replace(/punct/g, dr).getRegex(), Md = We(Bc, "u").replace(/punct/g, $c).getRegex(), Uc = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Dd = We(Uc, "gu").replace(/notPunctSpace/g, Fc).replace(/punctSpace/g, qo).replace(/punct/g, dr).getRegex(), Fd = We(Uc, "gu").replace(/notPunctSpace/g, Od).replace(/punctSpace/g, Ld).replace(/punct/g, $c).getRegex(), $d = We(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Fc).replace(/punctSpace/g, qo).replace(/punct/g, dr).getRegex(), Bd = We(/\\(punct)/, "gu").replace(/punct/g, dr).getRegex(), Ud = We(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), zd = We(Uo).replace("(?:-->|$)", "-->").getRegex(), qd = We(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", zd).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Xi = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Hd = We(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Xi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), zc = We(/^!?\[(label)\]\[(ref)\]/).replace("label", Xi).replace("ref", Bo).getRegex(), qc = We(/^!?\[(ref)\](?:\[\])?/).replace("ref", Bo).getRegex(), Wd = We("reflink|nolink(?!\\()", "g").replace("reflink", zc).replace("nolink", qc).getRegex(), Ho = {
  _backpedal: Qs,
  // only used for GFM url
  anyPunctuation: Bd,
  autolink: Ud,
  blockSkip: Nd,
  br: Dc,
  code: Cd,
  del: Qs,
  emStrongLDelim: Pd,
  emStrongRDelimAst: Dd,
  emStrongRDelimUnd: $d,
  escape: Ed,
  link: Hd,
  nolink: qc,
  punctuation: Id,
  reflink: zc,
  reflinkSearch: Wd,
  tag: qd,
  text: Rd,
  url: Qs
}, jd = {
  ...Ho,
  link: We(/^!?\[(label)\]\((.*?)\)/).replace("label", Xi).getRegex(),
  reflink: We(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Xi).getRegex()
}, lo = {
  ...Ho,
  emStrongRDelimAst: Fd,
  emStrongLDelim: Md,
  url: We(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Vd = {
  ...lo,
  br: We(Dc).replace("{2,}", "*").getRegex(),
  text: We(lo.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Ai = {
  normal: zo,
  gfm: Td,
  pedantic: Sd
}, Ps = {
  normal: Ho,
  gfm: lo,
  breaks: Vd,
  pedantic: jd
}, Kd = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, tl = (e) => Kd[e];
function on(e, t) {
  if (t) {
    if (Nt.escapeTest.test(e))
      return e.replace(Nt.escapeReplace, tl);
  } else if (Nt.escapeTestNoEncode.test(e))
    return e.replace(Nt.escapeReplaceNoEncode, tl);
  return e;
}
function nl(e) {
  try {
    e = encodeURI(e).replace(Nt.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function sl(e, t) {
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
function Ms(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let i = 0;
  for (; i < s && e.charAt(s - i - 1) === t; )
    i++;
  return e.slice(0, s - i);
}
function Gd(e, t) {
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
function il(e, t, n, s, i) {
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
function Yd(e, t, n) {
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
    this.options = e || Qn;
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
        text: this.options.pedantic ? n : Ms(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = Yd(n, t[3] || "", this.rules);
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
        const s = Ms(n, "#");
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
        raw: Ms(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = Ms(t[0], `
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
          const M = _, F = M.raw + `
` + n.join(`
`), G = this.blockquote(F);
          r[r.length - 1] = G, s = s.substring(0, s.length - M.raw.length) + G.raw, i = i.substring(0, i.length - M.text.length) + G.text;
          break;
        } else if ((_ == null ? void 0 : _.type) === "list") {
          const M = _, F = M.raw + `
` + n.join(`
`), G = this.list(F);
          r[r.length - 1] = G, s = s.substring(0, s.length - _.raw.length) + G.raw, i = i.substring(0, i.length - M.raw.length) + G.raw, n = F.substring(r.at(-1).raw.length).split(`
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
`, 1)[0], M = !w.trim(), F = 0;
        if (this.options.pedantic ? (F = 2, f = w.trimStart()) : M ? F = t[1].length + 1 : (F = t[2].search(this.rules.other.nonSpaceChar), F = F > 4 ? 1 : F, f = w.slice(F), F += t[1].length), M && this.rules.other.blankLine.test(_) && (d += _ + `
`, e = e.substring(_.length + 1), l = !0), !l) {
          const he = this.rules.other.nextBulletRegex(F), ge = this.rules.other.hrRegex(F), we = this.rules.other.fencesBeginRegex(F), T = this.rules.other.headingBeginRegex(F), R = this.rules.other.htmlBeginRegex(F);
          for (; e; ) {
            const j = e.split(`
`, 1)[0];
            let Y;
            if (_ = j, this.options.pedantic ? (_ = _.replace(this.rules.other.listReplaceNesting, "  "), Y = _) : Y = _.replace(this.rules.other.tabCharGlobal, "    "), we.test(_) || T.test(_) || R.test(_) || he.test(_) || ge.test(_))
              break;
            if (Y.search(this.rules.other.nonSpaceChar) >= F || !_.trim())
              f += `
` + Y.slice(F);
            else {
              if (M || w.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || we.test(w) || T.test(w) || ge.test(w))
                break;
              f += `
` + _;
            }
            !M && !_.trim() && (M = !0), d += j + `
`, e = e.substring(j.length + 1), w = Y.slice(F);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(d) && (o = !0));
        let G = null, Pe;
        this.options.gfm && (G = this.rules.other.listIsTask.exec(f), G && (Pe = G[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: d,
          task: !!G,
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
    const n = sl(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = (o = t[3]) != null && o.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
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
        r.rows.push(sl(a, r.header.length).map((l, d) => ({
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
        const r = Ms(n.slice(0, -1), "\\");
        if ((n.length - r.length) % 2 === 0)
          return;
      } else {
        const r = Gd(t[2], "()");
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
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), il(t, {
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
      return il(n, i, n[0], this.lexer, this.rules);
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
          const F = _.slice(1, -1);
          return {
            type: "em",
            raw: _,
            text: F,
            tokens: this.lexer.inlineTokens(F)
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
    Ze(this, "tokens");
    Ze(this, "options");
    Ze(this, "state");
    Ze(this, "tokenizer");
    Ze(this, "inlineQueue");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || Qn, this.options.tokenizer = this.options.tokenizer || new Zi(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Nt,
      block: Ai.normal,
      inline: Ps.normal
    };
    this.options.pedantic ? (n.block = Ai.pedantic, n.inline = Ps.pedantic) : this.options.gfm && (n.block = Ai.gfm, this.options.breaks ? n.inline = Ps.breaks : n.inline = Ps.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Ai,
      inline: Ps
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
        let F;
        this.options.extensions.startInline.forEach((G) => {
          F = G.call({ lexer: this }, M), typeof F == "number" && F >= 0 && (_ = Math.min(_, F));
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
    this.options = e || Qn;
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
    const s = this.parser.parseInline(n), i = nl(e);
    if (i === null)
      return s;
    e = i;
    let r = '<a href="' + e + '"';
    return t && (r += ' title="' + on(t) + '"'), r += ">" + s + "</a>", r;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const i = nl(e);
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
    Ze(this, "options");
    Ze(this, "renderer");
    Ze(this, "textRenderer");
    this.options = t || Qn, this.options.renderer = this.options.renderer || new Ji(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new Wo();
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
}, Yr, Mi = (Yr = class {
  constructor(e) {
    Ze(this, "options");
    Ze(this, "block");
    this.options = e || Qn;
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
}, Ze(Yr, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), Yr), Xd = class {
  constructor(...e) {
    Ze(this, "defaults", Do());
    Ze(this, "options", this.setOptions);
    Ze(this, "parse", this.parseMarkdown(!0));
    Ze(this, "parseInline", this.parseMarkdown(!1));
    Ze(this, "Parser", kn);
    Ze(this, "Renderer", Ji);
    Ze(this, "TextRenderer", Wo);
    Ze(this, "Lexer", wn);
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
}, Jn = new Xd();
function $e(e, t) {
  return Jn.parse(e, t);
}
$e.options = $e.setOptions = function(e) {
  return Jn.setOptions(e), $e.defaults = Jn.defaults, Oc($e.defaults), $e;
};
$e.getDefaults = Do;
$e.defaults = Qn;
$e.use = function(...e) {
  return Jn.use(...e), $e.defaults = Jn.defaults, Oc($e.defaults), $e;
};
$e.walkTokens = function(e, t) {
  return Jn.walkTokens(e, t);
};
$e.parseInline = Jn.parseInline;
$e.Parser = kn;
$e.parser = kn.parse;
$e.Renderer = Ji;
$e.TextRenderer = Wo;
$e.Lexer = wn;
$e.lexer = wn.lex;
$e.Tokenizer = Zi;
$e.Hooks = Mi;
$e.parse = $e;
$e.options;
$e.setOptions;
$e.use;
$e.walkTokens;
$e.parseInline;
kn.parse;
wn.lex;
/*! @license DOMPurify 3.2.6 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.2.6/LICENSE */
const {
  entries: Hc,
  setPrototypeOf: rl,
  isFrozen: Zd,
  getPrototypeOf: Jd,
  getOwnPropertyDescriptor: Qd
} = Object;
let {
  freeze: Pt,
  seal: Xt,
  create: Wc
} = Object, {
  apply: fo,
  construct: ho
} = typeof Reflect < "u" && Reflect;
Pt || (Pt = function(t) {
  return t;
});
Xt || (Xt = function(t) {
  return t;
});
fo || (fo = function(t, n, s) {
  return t.apply(n, s);
});
ho || (ho = function(t, n) {
  return new t(...n);
});
const Ti = Mt(Array.prototype.forEach), ep = Mt(Array.prototype.lastIndexOf), ol = Mt(Array.prototype.pop), Ds = Mt(Array.prototype.push), tp = Mt(Array.prototype.splice), Di = Mt(String.prototype.toLowerCase), Ur = Mt(String.prototype.toString), al = Mt(String.prototype.match), Fs = Mt(String.prototype.replace), np = Mt(String.prototype.indexOf), sp = Mt(String.prototype.trim), Qt = Mt(Object.prototype.hasOwnProperty), Rt = Mt(RegExp.prototype.test), $s = ip(TypeError);
function Mt(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++)
      s[i - 1] = arguments[i];
    return fo(e, t, s);
  };
}
function ip(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++)
      n[s] = arguments[s];
    return ho(e, n);
  };
}
function Ce(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Di;
  rl && rl(e, null);
  let s = t.length;
  for (; s--; ) {
    let i = t[s];
    if (typeof i == "string") {
      const r = n(i);
      r !== i && (Zd(t) || (t[s] = r), i = r);
    }
    e[i] = !0;
  }
  return e;
}
function rp(e) {
  for (let t = 0; t < e.length; t++)
    Qt(e, t) || (e[t] = null);
  return e;
}
function _n(e) {
  const t = Wc(null);
  for (const [n, s] of Hc(e))
    Qt(e, n) && (Array.isArray(s) ? t[n] = rp(s) : s && typeof s == "object" && s.constructor === Object ? t[n] = _n(s) : t[n] = s);
  return t;
}
function Bs(e, t) {
  for (; e !== null; ) {
    const s = Qd(e, t);
    if (s) {
      if (s.get)
        return Mt(s.get);
      if (typeof s.value == "function")
        return Mt(s.value);
    }
    e = Jd(e);
  }
  function n() {
    return null;
  }
  return n;
}
const ll = Pt(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), zr = Pt(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), qr = Pt(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), op = Pt(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), Hr = Pt(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), ap = Pt(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), cl = Pt(["#text"]), ul = Pt(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), Wr = Pt(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), fl = Pt(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Si = Pt(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), lp = Xt(/\{\{[\w\W]*|[\w\W]*\}\}/gm), cp = Xt(/<%[\w\W]*|[\w\W]*%>/gm), up = Xt(/\$\{[\w\W]*/gm), fp = Xt(/^data-[\-\w.\u00B7-\uFFFF]+$/), hp = Xt(/^aria-[\-\w]+$/), jc = Xt(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), dp = Xt(/^(?:\w+script|data):/i), pp = Xt(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Vc = Xt(/^html$/i), gp = Xt(/^[a-z][.\w]*(-[.\w]+)+$/i);
var hl = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ARIA_ATTR: hp,
  ATTR_WHITESPACE: pp,
  CUSTOM_ELEMENT: gp,
  DATA_ATTR: fp,
  DOCTYPE_NAME: Vc,
  ERB_EXPR: cp,
  IS_ALLOWED_URI: jc,
  IS_SCRIPT_OR_DATA: dp,
  MUSTACHE_EXPR: lp,
  TMPLIT_EXPR: up
});
const Us = {
  element: 1,
  text: 3,
  // Deprecated
  progressingInstruction: 7,
  comment: 8,
  document: 9
}, mp = function() {
  return typeof window > "u" ? null : window;
}, _p = function(t, n) {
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
}, dl = function() {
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
function Kc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : mp();
  const t = (ie) => Kc(ie);
  if (t.version = "3.2.6", t.removed = [], !e || !e.document || e.document.nodeType !== Us.document || !e.Element)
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
  } = e, F = l.prototype, G = Bs(F, "cloneNode"), Pe = Bs(F, "remove"), he = Bs(F, "nextSibling"), ge = Bs(F, "childNodes"), we = Bs(F, "parentNode");
  if (typeof o == "function") {
    const ie = n.createElement("template");
    ie.content && ie.content.ownerDocument && (n = ie.content.ownerDocument);
  }
  let T, R = "";
  const {
    implementation: j,
    createNodeIterator: Y,
    createDocumentFragment: Se,
    getElementsByTagName: Be
  } = n, {
    importNode: Ke
  } = s;
  let Re = dl();
  t.isSupported = typeof Hc == "function" && typeof we == "function" && j && j.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: _e,
    ERB_EXPR: Ye,
    TMPLIT_EXPR: Qe,
    DATA_ATTR: lt,
    ARIA_ATTR: fe,
    IS_SCRIPT_OR_DATA: pe,
    ATTR_WHITESPACE: ae,
    CUSTOM_ELEMENT: ct
  } = hl;
  let {
    IS_ALLOWED_URI: it
  } = hl, ke = null;
  const ye = Ce({}, [...ll, ...zr, ...qr, ...Hr, ...cl]);
  let Ue = null;
  const ot = Ce({}, [...ul, ...Wr, ...fl, ...Si]);
  let Ie = Object.seal(Wc(null, {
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
  })), _t = null, ft = null, yt = !0, z = !0, Ee = !1, le = !0, m = !1, g = !0, x = !1, N = !1, L = !1, O = !1, q = !1, B = !1, $ = !0, P = !1;
  const ne = "user-content-";
  let H = !0, X = !1, J = {}, ce = null;
  const Te = Ce({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let W = null;
  const je = Ce({}, ["audio", "video", "img", "source", "image", "track"]);
  let xe = null;
  const rt = Ce({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), h = "http://www.w3.org/1998/Math/MathML", v = "http://www.w3.org/2000/svg", C = "http://www.w3.org/1999/xhtml";
  let S = C, D = !1, K = null;
  const se = Ce({}, [h, v, C], Ur);
  let ve = Ce({}, ["mi", "mo", "mn", "ms", "mtext"]), Ae = Ce({}, ["annotation-xml"]);
  const et = Ce({}, ["title", "style", "font", "a", "script"]);
  let Me = null;
  const tt = ["application/xhtml+xml", "text/html"], nt = "text/html";
  let Ge = null, pt = null;
  const mr = n.createElement("form"), _s = function(b) {
    return b instanceof RegExp || b instanceof Function;
  }, Dt = function() {
    let b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(pt && pt === b)) {
      if ((!b || typeof b != "object") && (b = {}), b = _n(b), Me = // eslint-disable-next-line unicorn/prefer-includes
      tt.indexOf(b.PARSER_MEDIA_TYPE) === -1 ? nt : b.PARSER_MEDIA_TYPE, Ge = Me === "application/xhtml+xml" ? Ur : Di, ke = Qt(b, "ALLOWED_TAGS") ? Ce({}, b.ALLOWED_TAGS, Ge) : ye, Ue = Qt(b, "ALLOWED_ATTR") ? Ce({}, b.ALLOWED_ATTR, Ge) : ot, K = Qt(b, "ALLOWED_NAMESPACES") ? Ce({}, b.ALLOWED_NAMESPACES, Ur) : se, xe = Qt(b, "ADD_URI_SAFE_ATTR") ? Ce(_n(rt), b.ADD_URI_SAFE_ATTR, Ge) : rt, W = Qt(b, "ADD_DATA_URI_TAGS") ? Ce(_n(je), b.ADD_DATA_URI_TAGS, Ge) : je, ce = Qt(b, "FORBID_CONTENTS") ? Ce({}, b.FORBID_CONTENTS, Ge) : Te, _t = Qt(b, "FORBID_TAGS") ? Ce({}, b.FORBID_TAGS, Ge) : _n({}), ft = Qt(b, "FORBID_ATTR") ? Ce({}, b.FORBID_ATTR, Ge) : _n({}), J = Qt(b, "USE_PROFILES") ? b.USE_PROFILES : !1, yt = b.ALLOW_ARIA_ATTR !== !1, z = b.ALLOW_DATA_ATTR !== !1, Ee = b.ALLOW_UNKNOWN_PROTOCOLS || !1, le = b.ALLOW_SELF_CLOSE_IN_ATTR !== !1, m = b.SAFE_FOR_TEMPLATES || !1, g = b.SAFE_FOR_XML !== !1, x = b.WHOLE_DOCUMENT || !1, O = b.RETURN_DOM || !1, q = b.RETURN_DOM_FRAGMENT || !1, B = b.RETURN_TRUSTED_TYPE || !1, L = b.FORCE_BODY || !1, $ = b.SANITIZE_DOM !== !1, P = b.SANITIZE_NAMED_PROPS || !1, H = b.KEEP_CONTENT !== !1, X = b.IN_PLACE || !1, it = b.ALLOWED_URI_REGEXP || jc, S = b.NAMESPACE || C, ve = b.MATHML_TEXT_INTEGRATION_POINTS || ve, Ae = b.HTML_INTEGRATION_POINTS || Ae, Ie = b.CUSTOM_ELEMENT_HANDLING || {}, b.CUSTOM_ELEMENT_HANDLING && _s(b.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (Ie.tagNameCheck = b.CUSTOM_ELEMENT_HANDLING.tagNameCheck), b.CUSTOM_ELEMENT_HANDLING && _s(b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (Ie.attributeNameCheck = b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), b.CUSTOM_ELEMENT_HANDLING && typeof b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (Ie.allowCustomizedBuiltInElements = b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), m && (z = !1), q && (O = !0), J && (ke = Ce({}, cl), Ue = [], J.html === !0 && (Ce(ke, ll), Ce(Ue, ul)), J.svg === !0 && (Ce(ke, zr), Ce(Ue, Wr), Ce(Ue, Si)), J.svgFilters === !0 && (Ce(ke, qr), Ce(Ue, Wr), Ce(Ue, Si)), J.mathMl === !0 && (Ce(ke, Hr), Ce(Ue, fl), Ce(Ue, Si))), b.ADD_TAGS && (ke === ye && (ke = _n(ke)), Ce(ke, b.ADD_TAGS, Ge)), b.ADD_ATTR && (Ue === ot && (Ue = _n(Ue)), Ce(Ue, b.ADD_ATTR, Ge)), b.ADD_URI_SAFE_ATTR && Ce(xe, b.ADD_URI_SAFE_ATTR, Ge), b.FORBID_CONTENTS && (ce === Te && (ce = _n(ce)), Ce(ce, b.FORBID_CONTENTS, Ge)), H && (ke["#text"] = !0), x && Ce(ke, ["html", "head", "body"]), ke.table && (Ce(ke, ["tbody"]), delete _t.tbody), b.TRUSTED_TYPES_POLICY) {
        if (typeof b.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw $s('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof b.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw $s('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        T = b.TRUSTED_TYPES_POLICY, R = T.createHTML("");
      } else
        T === void 0 && (T = _p(M, i)), T !== null && typeof R == "string" && (R = T.createHTML(""));
      Pt && Pt(b), pt = b;
    }
  }, ui = Ce({}, [...zr, ...qr, ...op]), Sn = Ce({}, [...Hr, ...ap]), ys = function(b) {
    let U = we(b);
    (!U || !U.tagName) && (U = {
      namespaceURI: S,
      tagName: "template"
    });
    const Z = Di(b.tagName), Xe = Di(U.tagName);
    return K[b.namespaceURI] ? b.namespaceURI === v ? U.namespaceURI === C ? Z === "svg" : U.namespaceURI === h ? Z === "svg" && (Xe === "annotation-xml" || ve[Xe]) : !!ui[Z] : b.namespaceURI === h ? U.namespaceURI === C ? Z === "math" : U.namespaceURI === v ? Z === "math" && Ae[Xe] : !!Sn[Z] : b.namespaceURI === C ? U.namespaceURI === v && !Ae[Xe] || U.namespaceURI === h && !ve[Xe] ? !1 : !Sn[Z] && (et[Z] || !ui[Z]) : !!(Me === "application/xhtml+xml" && K[b.namespaceURI]) : !1;
  }, Ht = function(b) {
    Ds(t.removed, {
      element: b
    });
    try {
      we(b).removeChild(b);
    } catch {
      Pe(b);
    }
  }, Zt = function(b, U) {
    try {
      Ds(t.removed, {
        attribute: U.getAttributeNode(b),
        from: U
      });
    } catch {
      Ds(t.removed, {
        attribute: null,
        from: U
      });
    }
    if (U.removeAttribute(b), b === "is")
      if (O || q)
        try {
          Ht(U);
        } catch {
        }
      else
        try {
          U.setAttribute(b, "");
        } catch {
        }
  }, vs = function(b) {
    let U = null, Z = null;
    if (L)
      b = "<remove></remove>" + b;
    else {
      const dt = al(b, /^[\r\n\t ]+/);
      Z = dt && dt[0];
    }
    Me === "application/xhtml+xml" && S === C && (b = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + b + "</body></html>");
    const Xe = T ? T.createHTML(b) : b;
    if (S === C)
      try {
        U = new _().parseFromString(Xe, Me);
      } catch {
      }
    if (!U || !U.documentElement) {
      U = j.createDocument(S, "template", null);
      try {
        U.documentElement.innerHTML = D ? R : Xe;
      } catch {
      }
    }
    const ht = U.body || U.documentElement;
    return b && Z && ht.insertBefore(n.createTextNode(Z), ht.childNodes[0] || null), S === C ? Be.call(U, x ? "html" : "body")[0] : x ? U.documentElement : ht;
  }, bs = function(b) {
    return Y.call(
      b.ownerDocument || b,
      b,
      // eslint-disable-next-line no-bitwise
      d.SHOW_ELEMENT | d.SHOW_COMMENT | d.SHOW_TEXT | d.SHOW_PROCESSING_INSTRUCTION | d.SHOW_CDATA_SECTION,
      null
    );
  }, es = function(b) {
    return b instanceof w && (typeof b.nodeName != "string" || typeof b.textContent != "string" || typeof b.removeChild != "function" || !(b.attributes instanceof f) || typeof b.removeAttribute != "function" || typeof b.setAttribute != "function" || typeof b.namespaceURI != "string" || typeof b.insertBefore != "function" || typeof b.hasChildNodes != "function");
  }, ws = function(b) {
    return typeof a == "function" && b instanceof a;
  };
  function Wt(ie, b, U) {
    Ti(ie, (Z) => {
      Z.call(t, b, U, pt);
    });
  }
  const ks = function(b) {
    let U = null;
    if (Wt(Re.beforeSanitizeElements, b, null), es(b))
      return Ht(b), !0;
    const Z = Ge(b.nodeName);
    if (Wt(Re.uponSanitizeElement, b, {
      tagName: Z,
      allowedTags: ke
    }), g && b.hasChildNodes() && !ws(b.firstElementChild) && Rt(/<[/\w!]/g, b.innerHTML) && Rt(/<[/\w!]/g, b.textContent) || b.nodeType === Us.progressingInstruction || g && b.nodeType === Us.comment && Rt(/<[/\w]/g, b.data))
      return Ht(b), !0;
    if (!ke[Z] || _t[Z]) {
      if (!_t[Z] && ts(Z) && (Ie.tagNameCheck instanceof RegExp && Rt(Ie.tagNameCheck, Z) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(Z)))
        return !1;
      if (H && !ce[Z]) {
        const Xe = we(b) || b.parentNode, ht = ge(b) || b.childNodes;
        if (ht && Xe) {
          const dt = ht.length;
          for (let At = dt - 1; At >= 0; --At) {
            const Bt = G(ht[At], !0);
            Bt.__removalCount = (b.__removalCount || 0) + 1, Xe.insertBefore(Bt, he(b));
          }
        }
      }
      return Ht(b), !0;
    }
    return b instanceof l && !ys(b) || (Z === "noscript" || Z === "noembed" || Z === "noframes") && Rt(/<\/no(script|embed|frames)/i, b.innerHTML) ? (Ht(b), !0) : (m && b.nodeType === Us.text && (U = b.textContent, Ti([_e, Ye, Qe], (Xe) => {
      U = Fs(U, Xe, " ");
    }), b.textContent !== U && (Ds(t.removed, {
      element: b.cloneNode()
    }), b.textContent = U)), Wt(Re.afterSanitizeElements, b, null), !1);
  }, fi = function(b, U, Z) {
    if ($ && (U === "id" || U === "name") && (Z in n || Z in mr))
      return !1;
    if (!(z && !ft[U] && Rt(lt, U))) {
      if (!(yt && Rt(fe, U))) {
        if (!Ue[U] || ft[U]) {
          if (
            // First condition does a very basic check if a) it's basically a valid custom element tagname AND
            // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
            !(ts(b) && (Ie.tagNameCheck instanceof RegExp && Rt(Ie.tagNameCheck, b) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(b)) && (Ie.attributeNameCheck instanceof RegExp && Rt(Ie.attributeNameCheck, U) || Ie.attributeNameCheck instanceof Function && Ie.attributeNameCheck(U)) || // Alternative, second condition checks if it's an `is`-attribute, AND
            // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            U === "is" && Ie.allowCustomizedBuiltInElements && (Ie.tagNameCheck instanceof RegExp && Rt(Ie.tagNameCheck, Z) || Ie.tagNameCheck instanceof Function && Ie.tagNameCheck(Z)))
          ) return !1;
        } else if (!xe[U]) {
          if (!Rt(it, Fs(Z, ae, ""))) {
            if (!((U === "src" || U === "xlink:href" || U === "href") && b !== "script" && np(Z, "data:") === 0 && W[b])) {
              if (!(Ee && !Rt(pe, Fs(Z, ae, "")))) {
                if (Z)
                  return !1;
              }
            }
          }
        }
      }
    }
    return !0;
  }, ts = function(b) {
    return b !== "annotation-xml" && al(b, ct);
  }, Bn = function(b) {
    Wt(Re.beforeSanitizeAttributes, b, null);
    const {
      attributes: U
    } = b;
    if (!U || es(b))
      return;
    const Z = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: Ue,
      forceKeepAttr: void 0
    };
    let Xe = U.length;
    for (; Xe--; ) {
      const ht = U[Xe], {
        name: dt,
        namespaceURI: At,
        value: Bt
      } = ht, Un = Ge(dt), xs = Bt;
      let ut = dt === "value" ? xs : sp(xs);
      if (Z.attrName = Un, Z.attrValue = ut, Z.keepAttr = !0, Z.forceKeepAttr = void 0, Wt(Re.uponSanitizeAttribute, b, Z), ut = Z.attrValue, P && (Un === "id" || Un === "name") && (Zt(dt, b), ut = ne + ut), g && Rt(/((--!?|])>)|<\/(style|title)/i, ut)) {
        Zt(dt, b);
        continue;
      }
      if (Z.forceKeepAttr)
        continue;
      if (!Z.keepAttr) {
        Zt(dt, b);
        continue;
      }
      if (!le && Rt(/\/>/i, ut)) {
        Zt(dt, b);
        continue;
      }
      m && Ti([_e, Ye, Qe], (di) => {
        ut = Fs(ut, di, " ");
      });
      const As = Ge(b.nodeName);
      if (!fi(As, Un, ut)) {
        Zt(dt, b);
        continue;
      }
      if (T && typeof M == "object" && typeof M.getAttributeType == "function" && !At)
        switch (M.getAttributeType(As, Un)) {
          case "TrustedHTML": {
            ut = T.createHTML(ut);
            break;
          }
          case "TrustedScriptURL": {
            ut = T.createScriptURL(ut);
            break;
          }
        }
      if (ut !== xs)
        try {
          At ? b.setAttributeNS(At, dt, ut) : b.setAttribute(dt, ut), es(b) ? Ht(b) : ol(t.removed);
        } catch {
          Zt(dt, b);
        }
    }
    Wt(Re.afterSanitizeAttributes, b, null);
  }, hi = function ie(b) {
    let U = null;
    const Z = bs(b);
    for (Wt(Re.beforeSanitizeShadowDOM, b, null); U = Z.nextNode(); )
      Wt(Re.uponSanitizeShadowNode, U, null), ks(U), Bn(U), U.content instanceof r && ie(U.content);
    Wt(Re.afterSanitizeShadowDOM, b, null);
  };
  return t.sanitize = function(ie) {
    let b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, U = null, Z = null, Xe = null, ht = null;
    if (D = !ie, D && (ie = "<!-->"), typeof ie != "string" && !ws(ie))
      if (typeof ie.toString == "function") {
        if (ie = ie.toString(), typeof ie != "string")
          throw $s("dirty is not a string, aborting");
      } else
        throw $s("toString is not a function");
    if (!t.isSupported)
      return ie;
    if (N || Dt(b), t.removed = [], typeof ie == "string" && (X = !1), X) {
      if (ie.nodeName) {
        const Bt = Ge(ie.nodeName);
        if (!ke[Bt] || _t[Bt])
          throw $s("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (ie instanceof a)
      U = vs("<!---->"), Z = U.ownerDocument.importNode(ie, !0), Z.nodeType === Us.element && Z.nodeName === "BODY" || Z.nodeName === "HTML" ? U = Z : U.appendChild(Z);
    else {
      if (!O && !m && !x && // eslint-disable-next-line unicorn/prefer-includes
      ie.indexOf("<") === -1)
        return T && B ? T.createHTML(ie) : ie;
      if (U = vs(ie), !U)
        return O ? null : B ? R : "";
    }
    U && L && Ht(U.firstChild);
    const dt = bs(X ? ie : U);
    for (; Xe = dt.nextNode(); )
      ks(Xe), Bn(Xe), Xe.content instanceof r && hi(Xe.content);
    if (X)
      return ie;
    if (O) {
      if (q)
        for (ht = Se.call(U.ownerDocument); U.firstChild; )
          ht.appendChild(U.firstChild);
      else
        ht = U;
      return (Ue.shadowroot || Ue.shadowrootmode) && (ht = Ke.call(s, ht, !0)), ht;
    }
    let At = x ? U.outerHTML : U.innerHTML;
    return x && ke["!doctype"] && U.ownerDocument && U.ownerDocument.doctype && U.ownerDocument.doctype.name && Rt(Vc, U.ownerDocument.doctype.name) && (At = "<!DOCTYPE " + U.ownerDocument.doctype.name + `>
` + At), m && Ti([_e, Ye, Qe], (Bt) => {
      At = Fs(At, Bt, " ");
    }), T && B ? T.createHTML(At) : At;
  }, t.setConfig = function() {
    let ie = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    Dt(ie), N = !0;
  }, t.clearConfig = function() {
    pt = null, N = !1;
  }, t.isValidAttribute = function(ie, b, U) {
    pt || Dt({});
    const Z = Ge(ie), Xe = Ge(b);
    return fi(Z, Xe, U);
  }, t.addHook = function(ie, b) {
    typeof b == "function" && Ds(Re[ie], b);
  }, t.removeHook = function(ie, b) {
    if (b !== void 0) {
      const U = ep(Re[ie], b);
      return U === -1 ? void 0 : tp(Re[ie], U, 1)[0];
    }
    return ol(Re[ie]);
  }, t.removeHooks = function(ie) {
    Re[ie] = [];
  }, t.removeAllHooks = function() {
    Re = dl();
  }, t;
}
var jo = Kc();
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
function yp(e) {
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
$e.setOptions({
  renderer: new $e.Renderer(),
  gfm: !0,
  breaks: !0
});
const Fi = (e) => yp($e(e || "")), vp = { class: "askai" }, bp = { class: "askai__bar" }, wp = ["value", "placeholder", "disabled", "aria-label", "onKeydown"], kp = ["disabled", "title", "aria-label"], xp = {
  key: 0,
  class: "askai__new-hint"
}, Ap = { class: "askai__intro" }, Tp = { class: "askai__title" }, Sp = {
  key: 0,
  class: "askai__subtitle"
}, Ep = {
  key: 0,
  class: "askai__suggestions"
}, Cp = ["disabled", "onClick"], Rp = ["aria-live"], Ip = {
  key: 0,
  class: "askai__question"
}, Lp = {
  key: 1,
  class: "askai__system"
}, Op = ["innerHTML"], Np = {
  key: 0,
  class: "askai__sources"
}, Pp = ["title"], Mp = {
  key: 0,
  class: "askai__thinking",
  role: "status",
  "aria-live": "polite"
}, Dp = { class: "askai__thinking-text" }, Fp = { class: "askai__foot" }, $p = { key: 0 }, Bp = /* @__PURE__ */ nc({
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
      () => n.messages.map((T, R) => ({ message: T, index: R })).filter(({ message: T }) => a.includes(T.message_type))
    ), d = ue(() => l.value.length > 0), f = (T) => {
      s("update:draft", T.target.value);
    }, w = () => {
      !n.inputEnabled || !n.draft.trim() || s("send");
    }, _ = (T) => {
      n.inputEnabled && s("ask", T);
    }, M = typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform || ""), F = (T) => {
      if (T.key === "Escape") {
        T.preventDefault(), s("close");
        return;
      }
      const R = M ? T.metaKey && !T.ctrlKey : T.ctrlKey && !T.metaKey;
      n.hotkey && R && !T.altKey && (T.key === "k" || T.key === "K") && (T.preventDefault(), s("close"));
    }, G = () => {
      hs(() => {
        var T;
        return (T = i.value) == null ? void 0 : T.focus();
      });
    };
    let Pe = 0;
    const he = () => {
      if (!o.value) return;
      const T = o.value.closest(".askai"), R = r.value;
      if (!T || !R) return;
      const j = T.offsetHeight - R.offsetHeight, Y = getComputedStyle(R), Se = parseFloat(Y.paddingTop) + parseFloat(Y.paddingBottom), Be = Math.ceil(j + Se + o.value.getBoundingClientRect().height);
      Math.abs(Be - Pe) < 3 || (Pe = Be, window.parent.postMessage({ type: "WIDGET_RESIZE", height: Be }, "*"));
    };
    let ge = null;
    const we = ue(
      () => l.value.reduce((T, { message: R, index: j }) => T + n.displayText(j, R.message || "").length, 0)
    );
    return Kt(
      () => [l.value.length, we.value, n.loading],
      () => hs(() => {
        r.value && (r.value.scrollTop = r.value.scrollHeight);
      })
    ), Kt(() => n.active, (T) => {
      T && G();
    }), lr(() => {
      n.active && G(), window.addEventListener("keydown", F), o.value && typeof ResizeObserver < "u" && (ge = new ResizeObserver(() => he()), ge.observe(o.value)), he();
    }), oc(() => {
      window.removeEventListener("keydown", F), ge == null || ge.disconnect(), ge = null;
    }), (T, R) => (k(), A("div", vp, [
      y("div", bp, [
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
          value: T.draft,
          placeholder: T.placeholder,
          disabled: !T.inputEnabled,
          "aria-label": T.placeholder,
          autocomplete: "off",
          spellcheck: "false",
          onInput: f,
          onKeydown: Pi(Xn(w, ["prevent"]), ["enter"])
        }, null, 40, wp),
        T.canStartNewChat ? (k(), A("button", {
          key: 0,
          type: "button",
          class: De(["askai__new", { "askai__new--armed": T.newChatArmed }]),
          disabled: T.startingNewChat,
          title: T.newChatArmed ? "This ends the current chat — click again to confirm" : "Start a new chat",
          "aria-label": T.newChatArmed ? "Confirm starting a new chat" : "Start a new chat",
          onClick: R[0] || (R[0] = (j) => s("newChat")),
          onBlur: R[1] || (R[1] = (j) => s("cancelNewChat"))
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
          T.newChatArmed ? (k(), A("span", xp, "Click again to confirm")) : te("", !0)
        ], 42, kp)) : te("", !0),
        y("button", {
          type: "button",
          class: "askai__close",
          "aria-label": "Close",
          title: "Close (Esc)",
          onClick: R[2] || (R[2] = (j) => s("close"))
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
          d.value ? (k(), A(Fe, { key: 1 }, [
            (k(!0), A(Fe, null, kt(l.value, ({ message: j, index: Y }) => (k(), A("div", {
              key: Y,
              class: "askai__turn",
              "aria-live": T.isStreaming(Y) ? "off" : "polite"
            }, [
              j.message_type === "user" ? (k(), A("p", Ip, ee(j.message), 1)) : j.message_type === "system" ? (k(), A("p", Lp, ee(j.message), 1)) : (k(), A(Fe, { key: 2 }, [
                y("div", {
                  class: De(["askai__answer", { "askai__answer--streaming": T.isStreaming(Y) }]),
                  innerHTML: E(Fi)(T.isStreaming(Y) ? T.displayText(Y, j.message || "") : j.message || "")
                }, null, 10, Op),
                T.showCitations && !T.isStreaming(Y) && j.sources && j.sources.length ? (k(), A("div", Np, [
                  R[8] || (R[8] = y("span", { class: "askai__label" }, "Sources", -1)),
                  (k(!0), A(Fe, null, kt(j.sources, (Se, Be) => (k(), A("span", {
                    key: Be,
                    class: "askai__source",
                    title: T.citationTooltip(Se)
                  }, ee(T.citationLabel(Se)), 9, Pp))), 128))
                ])) : te("", !0)
              ], 64))
            ], 8, Rp))), 128)),
            T.loading ? (k(), A("div", Mp, [
              R[9] || (R[9] = y("span", { class: "askai__dot" }, null, -1)),
              R[10] || (R[10] = y("span", { class: "askai__dot" }, null, -1)),
              R[11] || (R[11] = y("span", { class: "askai__dot" }, null, -1)),
              y("span", Dp, ee(T.showCitations ? "Searching the knowledge base" : "Thinking"), 1)
            ])) : te("", !0)
          ], 64)) : (k(), A(Fe, { key: 0 }, [
            y("div", Ap, [
              y("h2", Tp, ee(T.welcomeTitle || `Ask ${T.agentName}`), 1),
              T.welcomeSubtitle ? (k(), A("p", Sp, ee(T.welcomeSubtitle), 1)) : te("", !0)
            ]),
            T.suggestions.length && !T.draft.trim() ? (k(), A("div", Ep, [
              R[7] || (R[7] = y("p", { class: "askai__label" }, "Suggested", -1)),
              (k(!0), A(Fe, null, kt(T.suggestions, (j) => (k(), A("button", {
                key: j,
                type: "button",
                class: "askai__suggestion",
                disabled: !T.inputEnabled,
                onClick: (Y) => _(j)
              }, [
                y("span", null, ee(j), 1),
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
              ], 8, Cp))), 128))
            ])) : te("", !0)
          ], 64))
        ], 512)
      ], 512),
      y("div", Fp, [
        T.disclaimer ? (k(), A("span", $p, ee(T.disclaimer), 1)) : te("", !0),
        R[12] || (R[12] = y("a", {
          class: "askai__brand",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Powered by Growmiq mini", -1))
      ])
    ]));
  }
}), Gc = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, Up = /* @__PURE__ */ Gc(Bp, [["__scopeId", "data-v-213b5b9d"]]), Ws = [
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
], zp = (e) => (e || "").split("").reduce((t, n) => t + n.charCodeAt(0), 0) % Ws.length, qp = (e) => {
  const t = Ws[(e % Ws.length + Ws.length) % Ws.length];
  return {
    background: `
            radial-gradient(circle at 32% 28%, rgba(255,255,255,0.22) 0%, transparent 42%),
            radial-gradient(circle at 68% 72%, rgba(0,0,0,0.25) 0%, transparent 38%),
            radial-gradient(ellipse at 50% 50%, ${t.stops})
        `.trim(),
    boxShadow: `0 4px 28px ${t.glow}, inset 0 1px 0 rgba(255,255,255,0.15)`,
    borderRadius: "50%"
  };
}, Hp = (e, t) => {
  const n = typeof t == "number" && Number.isFinite(t) ? t : zp(e);
  return qp(n);
}, pl = (e) => {
  var t;
  return !!((t = e == null ? void 0 : e.attributes) != null && t.end_chat);
}, gl = "AI can make mistakes. Check important info.";
function Wp(e, t = !1) {
  return e !== !1 && !t;
}
const Yc = (e) => !!e && (/^https?:\/\//i.test(e) || e.startsWith("data:")), jp = (e, t) => e ? Yc(e) || e.startsWith("blob:") ? e : `${t.replace(/\/api\/v1\/?$/, "")}${e.startsWith("/") ? "" : "/"}${e}` : "";
function ml() {
  return typeof window < "u" && window.APP_CONFIG ? window.APP_CONFIG : {};
}
const ri = {
  get API_URL() {
    return ml().API_URL || "http://localhost:8000/api/v1";
  },
  get WS_URL() {
    return ml().WS_URL || "ws://localhost:8000";
  }
};
function Qi(e) {
  return jp(e, ri.API_URL);
}
function Vp(e) {
  const t = ue(() => ({
    backgroundColor: "var(--cm-card)",
    color: "var(--cm-text)"
  })), n = ue(() => ({
    backgroundColor: e.value.chat_bubble_color || "#C9F24E",
    color: ps(e.value.chat_bubble_color || "#C9F24E") ? "#FFFFFF" : "#000000"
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
      boxShadow: `0 8px 5px ${ps(d) ? "rgba(0, 0, 0, 0.24)" : "rgba(0, 0, 0, 0.12)"}`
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
const Kp = /* @__PURE__ */ new Set(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]), Gp = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);
[...Kp, ...Gp];
function Yp(e, t) {
  const n = re([]), s = re(!1), i = re(null), r = (R) => {
    if (R === 0) return "0 Bytes";
    const j = 1024, Y = ["Bytes", "KB", "MB", "GB"], Se = Math.floor(Math.log(R) / Math.log(j));
    return parseFloat((R / Math.pow(j, Se)).toFixed(2)) + " " + Y[Se];
  }, o = (R) => R.startsWith("image/"), a = (R) => R ? Qi(R) : "", l = (R) => {
    const j = R.file_url || R.url;
    return j ? Qi(j) : "";
  }, d = async (R) => {
    const j = R.target;
    j.files && j.files.length > 0 && (await G(Array.from(j.files)), j.value = "");
  }, f = async (R) => {
    var Y;
    R.preventDefault();
    const j = (Y = R.dataTransfer) == null ? void 0 : Y.files;
    j && j.length > 0 && await G(Array.from(j));
  }, w = (R) => {
    R.preventDefault();
  }, _ = (R) => {
    R.preventDefault();
  }, M = async (R) => {
    var Se;
    const j = (Se = R.clipboardData) == null ? void 0 : Se.items;
    if (!j) return;
    const Y = [];
    for (const Be of Array.from(j))
      if (Be.kind === "file") {
        const Ke = Be.getAsFile();
        Ke && Y.push(Ke);
      }
    Y.length > 0 && await G(Y);
  }, F = async (R, j = 500) => new Promise((Y, Se) => {
    const Be = new FileReader();
    Be.onload = (Ke) => {
      var _e;
      const Re = new Image();
      Re.onload = () => {
        const Ye = document.createElement("canvas");
        let Qe = Re.width, lt = Re.height;
        const fe = 1920;
        (Qe > fe || lt > fe) && (Qe > lt ? (lt = lt / Qe * fe, Qe = fe) : (Qe = Qe / lt * fe, lt = fe)), Ye.width = Qe, Ye.height = lt;
        const pe = Ye.getContext("2d");
        if (!pe) {
          Se(new Error("Failed to get canvas context"));
          return;
        }
        pe.drawImage(Re, 0, 0, Qe, lt);
        let ae = 0.9;
        const ct = () => {
          Ye.toBlob((it) => {
            if (!it) {
              Se(new Error("Failed to compress image"));
              return;
            }
            if (it.size / 1024 > j && ae > 0.3)
              ae -= 0.1, ct();
            else {
              const ye = new FileReader();
              ye.onload = () => {
                const Ue = ye.result.split(",")[1];
                Y({ blob: it, base64: Ue });
              }, ye.readAsDataURL(it);
            }
          }, R.type === "image/png" ? "image/png" : "image/jpeg", ae);
        };
        ct();
      }, Re.onerror = () => Se(new Error("Failed to load image")), Re.src = (_e = Ke.target) == null ? void 0 : _e.result;
    }, Be.onerror = () => Se(new Error("Failed to read file")), Be.readAsDataURL(R);
  }), G = async (R) => {
    if (n.value.length >= 3) {
      alert("Maximum 3 files allowed per message");
      return;
    }
    const Ke = 3 - n.value.length, Re = R.slice(0, Ke);
    R.length > Ke && alert(`Only ${Ke} more file(s) can be uploaded. Maximum 3 files per message.`);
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
            const { blob: fe, base64: pe } = await F(_e, 500), ae = fe.size;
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
              const it = ((ke = ae.target) == null ? void 0 : ke.result).split(",")[1];
              n.value.push({
                content: it,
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
            var it;
            const ct = ((it = pe.target) == null ? void 0 : it.result).split(",")[1];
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
    uploadFiles: G,
    removeAttachment: async (R) => {
      const j = n.value[R];
      if (j) {
        try {
          let Y = j.url;
          if (Y.startsWith("/uploads/") ? Y = Y.substring(9) : Y.startsWith("/") && (Y = Y.substring(1)), Yc(Y))
            try {
              Y = new URL(Y).pathname.replace(/^\/+/, "");
            } catch {
            }
          const Se = {};
          e.value && (Se.Authorization = `Bearer ${e.value}`);
          const Be = await fetch(`${ri.API_URL}/files/upload/${Y}`, {
            method: "DELETE",
            headers: Se
          });
          if (Be.ok)
            console.log("File deleted successfully from backend.");
          else {
            const Ke = await Be.json();
            console.error("Failed to delete file:", Ke.detail);
          }
        } catch (Y) {
          console.error("Error calling delete API:", Y);
        }
        j.url && j.url.startsWith("blob:") && URL.revokeObjectURL(j.url), j.file_url && j.file_url.startsWith("blob:") && URL.revokeObjectURL(j.file_url), n.value.splice(R, 1);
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
const po = { type: "error", data: "parser error" }, Xc = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", Zc = typeof ArrayBuffer == "function", Jc = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer, Vo = ({ type: e, data: t }, n, s) => Xc && t instanceof Blob ? n ? s(t) : _l(t, s) : Zc && (t instanceof ArrayBuffer || Jc(t)) ? n ? s(t) : _l(new Blob([t]), s) : s(dn[e] + (t || "")), _l = (e, t) => {
  const n = new FileReader();
  return n.onload = function() {
    const s = n.result.split(",")[1];
    t("b" + (s || ""));
  }, n.readAsDataURL(e);
};
function yl(e) {
  return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
let jr;
function Xp(e, t) {
  if (Xc && e.data instanceof Blob)
    return e.data.arrayBuffer().then(yl).then(t);
  if (Zc && (e.data instanceof ArrayBuffer || Jc(e.data)))
    return t(yl(e.data));
  Vo(e, !1, (n) => {
    jr || (jr = new TextEncoder()), t(jr.encode(n));
  });
}
const vl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", js = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let e = 0; e < vl.length; e++)
  js[vl.charCodeAt(e)] = e;
const Zp = (e) => {
  let t = e.length * 0.75, n = e.length, s, i = 0, r, o, a, l;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  const d = new ArrayBuffer(t), f = new Uint8Array(d);
  for (s = 0; s < n; s += 4)
    r = js[e.charCodeAt(s)], o = js[e.charCodeAt(s + 1)], a = js[e.charCodeAt(s + 2)], l = js[e.charCodeAt(s + 3)], f[i++] = r << 2 | o >> 4, f[i++] = (o & 15) << 4 | a >> 2, f[i++] = (a & 3) << 6 | l & 63;
  return d;
}, Jp = typeof ArrayBuffer == "function", Ko = (e, t) => {
  if (typeof e != "string")
    return {
      type: "message",
      data: Qc(e, t)
    };
  const n = e.charAt(0);
  return n === "b" ? {
    type: "message",
    data: Qp(e.substring(1), t)
  } : $i[n] ? e.length > 1 ? {
    type: $i[n],
    data: e.substring(1)
  } : {
    type: $i[n]
  } : po;
}, Qp = (e, t) => {
  if (Jp) {
    const n = Zp(e);
    return Qc(n, t);
  } else
    return { base64: !0, data: e };
}, Qc = (e, t) => {
  switch (t) {
    case "blob":
      return e instanceof Blob ? e : new Blob([e]);
    case "arraybuffer":
    default:
      return e instanceof ArrayBuffer ? e : e.buffer;
  }
}, eu = "", eg = (e, t) => {
  const n = e.length, s = new Array(n);
  let i = 0;
  e.forEach((r, o) => {
    Vo(r, !1, (a) => {
      s[o] = a, ++i === n && t(s.join(eu));
    });
  });
}, tg = (e, t) => {
  const n = e.split(eu), s = [];
  for (let i = 0; i < n.length; i++) {
    const r = Ko(n[i], t);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function ng() {
  return new TransformStream({
    transform(e, t) {
      Xp(e, (n) => {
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
function sg(e, t) {
  Vr || (Vr = new TextDecoder());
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
            a.enqueue(po);
            break;
          }
          i = f * Math.pow(2, 32) + d.getUint32(4), s = 3;
        } else {
          if (Ei(n) < i)
            break;
          const l = Ci(n, i);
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
const tu = 4;
function gt(e) {
  if (e) return ig(e);
}
function ig(e) {
  for (var t in gt.prototype)
    e[t] = gt.prototype[t];
  return e;
}
gt.prototype.on = gt.prototype.addEventListener = function(e, t) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e] = this._callbacks["$" + e] || []).push(t), this;
};
gt.prototype.once = function(e, t) {
  function n() {
    this.off(e, n), t.apply(this, arguments);
  }
  return n.fn = t, this.on(e, n), this;
};
gt.prototype.off = gt.prototype.removeListener = gt.prototype.removeAllListeners = gt.prototype.removeEventListener = function(e, t) {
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
gt.prototype.emit = function(e) {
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
gt.prototype.emitReserved = gt.prototype.emit;
gt.prototype.listeners = function(e) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + e] || [];
};
gt.prototype.hasListeners = function(e) {
  return !!this.listeners(e).length;
};
const pr = typeof Promise == "function" && typeof Promise.resolve == "function" ? (t) => Promise.resolve().then(t) : (t, n) => n(t, 0), jt = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), rg = "arraybuffer";
function nu(e, ...t) {
  return t.reduce((n, s) => (e.hasOwnProperty(s) && (n[s] = e[s]), n), {});
}
const og = jt.setTimeout, ag = jt.clearTimeout;
function gr(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = og.bind(jt), e.clearTimeoutFn = ag.bind(jt)) : (e.setTimeoutFn = jt.setTimeout.bind(jt), e.clearTimeoutFn = jt.clearTimeout.bind(jt));
}
const lg = 1.33;
function cg(e) {
  return typeof e == "string" ? ug(e) : Math.ceil((e.byteLength || e.size) * lg);
}
function ug(e) {
  let t = 0, n = 0;
  for (let s = 0, i = e.length; s < i; s++)
    t = e.charCodeAt(s), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (s++, n += 4);
  return n;
}
function su() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function fg(e) {
  let t = "";
  for (let n in e)
    e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t;
}
function hg(e) {
  let t = {}, n = e.split("&");
  for (let s = 0, i = n.length; s < i; s++) {
    let r = n[s].split("=");
    t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
  }
  return t;
}
class dg extends Error {
  constructor(t, n, s) {
    super(t), this.description = n, this.context = s, this.type = "TransportError";
  }
}
class Go extends gt {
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
    return super.emitReserved("error", new dg(t, n, s)), this;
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
    const n = fg(t);
    return n.length ? "?" + n : "";
  }
}
class pg extends Go {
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
    tg(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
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
    this.writable = !1, eg(t, (n) => {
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
    return this.opts.timestampRequests !== !1 && (n[this.opts.timestampParam] = su()), !this.supportsBinary && !n.sid && (n.b64 = 1), this.createUri(t, n);
  }
}
let iu = !1;
try {
  iu = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const gg = iu;
function mg() {
}
class _g extends pg {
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
class fn extends gt {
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
    const n = nu(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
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
      if (this._xhr.onreadystatechange = mg, t)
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
    attachEvent("onunload", bl);
  else if (typeof addEventListener == "function") {
    const e = "onpagehide" in jt ? "pagehide" : "unload";
    addEventListener(e, bl, !1);
  }
}
function bl() {
  for (let e in fn.requests)
    fn.requests.hasOwnProperty(e) && fn.requests[e].abort();
}
const yg = function() {
  const e = ru({
    xdomain: !1
  });
  return e && e.responseType !== null;
}();
class vg extends _g {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = yg && !n;
  }
  request(t = {}) {
    return Object.assign(t, { xd: this.xd }, this.opts), new fn(ru, this.uri(), t);
  }
}
function ru(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || gg))
      return new XMLHttpRequest();
  } catch {
  }
  if (!t)
    try {
      return new jt[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const ou = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class bg extends Go {
  get name() {
    return "websocket";
  }
  doOpen() {
    const t = this.uri(), n = this.opts.protocols, s = ou ? {} : nu(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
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
    return this.opts.timestampRequests && (n[this.opts.timestampParam] = su()), this.supportsBinary || (n.b64 = 1), this.createUri(t, n);
  }
}
const Kr = jt.WebSocket || jt.MozWebSocket;
class wg extends bg {
  createSocket(t, n, s) {
    return ou ? new Kr(t, n, s) : n ? new Kr(t, n) : new Kr(t);
  }
  doWrite(t, n) {
    this.ws.send(n);
  }
}
class kg extends Go {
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
        const n = sg(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = t.readable.pipeThrough(n).getReader(), i = ng();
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
const xg = {
  websocket: wg,
  webtransport: kg,
  polling: vg
}, Ag = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, Tg = [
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
  let i = Ag.exec(e || ""), r = {}, o = 14;
  for (; o--; )
    r[Tg[o]] = i[o] || "";
  return n != -1 && s != -1 && (r.source = t, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = Sg(r, r.path), r.queryKey = Eg(r, r.query), r;
}
function Sg(e, t) {
  const n = /\/{2,9}/g, s = t.replace(n, "/").split("/");
  return (t.slice(0, 1) == "/" || t.length === 0) && s.splice(0, 1), t.slice(-1) == "/" && s.splice(s.length - 1, 1), s;
}
function Eg(e, t) {
  const n = {};
  return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(s, i, r) {
    i && (n[i] = r);
  }), n;
}
const mo = typeof addEventListener == "function" && typeof removeEventListener == "function", Bi = [];
mo && addEventListener("offline", () => {
  Bi.forEach((e) => e());
}, !1);
class Nn extends gt {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(t, n) {
    if (super(), this.binaryType = rg, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
      const s = go(t);
      n.hostname = s.host, n.secure = s.protocol === "https" || s.protocol === "wss", n.port = s.port, s.query && (n.query = s.query);
    } else n.host && (n.hostname = go(n.host).host);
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
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = hg(this.opts.query)), mo && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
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
    n.EIO = tu, n.transport = t, this.id && (n.sid = this.id);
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
    const t = this.opts.rememberUpgrade && Nn.priorWebsocketSuccess && this.transports.indexOf("websocket") !== -1 ? "websocket" : this.transports[0];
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
    this.readyState = "open", Nn.priorWebsocketSuccess = this.transport.name === "websocket", this.emitReserved("open"), this.flush();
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
      if (i && (n += cg(i)), s > 0 && n > this._maxPayload)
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
    if (Nn.priorWebsocketSuccess = !1, this.opts.tryAllTransports && this.transports.length > 1 && this.readyState === "opening")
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
        const s = Bi.indexOf(this._offlineEventListener);
        s !== -1 && Bi.splice(s, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", t, n), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
}
Nn.protocol = tu;
class Cg extends Nn {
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
    Nn.priorWebsocketSuccess = !1;
    const i = () => {
      s || (n.send([{ type: "ping", data: "probe" }]), n.once("packet", (w) => {
        if (!s)
          if (w.type === "pong" && w.data === "probe") {
            if (this.upgrading = !0, this.emitReserved("upgrading", n), !n)
              return;
            Nn.priorWebsocketSuccess = n.name === "websocket", this.transport.pause(() => {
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
let Rg = class extends Cg {
  constructor(t, n = {}) {
    const s = typeof t == "object" ? t : n;
    (!s.transports || s.transports && typeof s.transports[0] == "string") && (s.transports = (s.transports || ["polling", "websocket", "webtransport"]).map((i) => xg[i]).filter((i) => !!i)), super(t, s);
  }
};
function Ig(e, t = "", n) {
  let s = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), s = go(e)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + t, s.href = s.protocol + "://" + r + (n && n.port === s.port ? "" : ":" + s.port), s;
}
const Lg = typeof ArrayBuffer == "function", Og = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer, au = Object.prototype.toString, Ng = typeof Blob == "function" || typeof Blob < "u" && au.call(Blob) === "[object BlobConstructor]", Pg = typeof File == "function" || typeof File < "u" && au.call(File) === "[object FileConstructor]";
function Yo(e) {
  return Lg && (e instanceof ArrayBuffer || Og(e)) || Ng && e instanceof Blob || Pg && e instanceof File;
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
  if (Yo(e))
    return !0;
  if (e.toJSON && typeof e.toJSON == "function" && arguments.length === 1)
    return Ui(e.toJSON(), !0);
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && Ui(e[n]))
      return !0;
  return !1;
}
function Mg(e) {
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
function Dg(e, t) {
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
const Fg = [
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
class $g {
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
    const n = Mg(t), s = this.encodeAsString(n.packet), i = n.buffers;
    return i.unshift(s), i;
  }
}
function wl(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
class Xo extends gt {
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
      s || n.type === Oe.BINARY_ACK ? (n.type = s ? Oe.EVENT : Oe.ACK, this.reconstructor = new Bg(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n);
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
      case Oe.CONNECT:
        return wl(n);
      case Oe.DISCONNECT:
        return n === void 0;
      case Oe.CONNECT_ERROR:
        return typeof n == "string" || wl(n);
      case Oe.EVENT:
      case Oe.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && Fg.indexOf(n[0]) === -1);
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
class Bg {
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
      const n = Dg(this.reconPack, this.buffers);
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
const Ug = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Xo,
  Encoder: $g,
  get PacketType() {
    return Oe;
  }
}, Symbol.toStringTag, { value: "Module" }));
function en(e, t, n) {
  return e.on(t, n), function() {
    e.off(t, n);
  };
}
const zg = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class lu extends gt {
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
    if (zg.hasOwnProperty(t))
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
function ms(e) {
  e = e || {}, this.ms = e.min || 100, this.max = e.max || 1e4, this.factor = e.factor || 2, this.jitter = e.jitter > 0 && e.jitter <= 1 ? e.jitter : 0, this.attempts = 0;
}
ms.prototype.duration = function() {
  var e = this.ms * Math.pow(this.factor, this.attempts++);
  if (this.jitter) {
    var t = Math.random(), n = Math.floor(t * this.jitter * e);
    e = (Math.floor(t * 10) & 1) == 0 ? e - n : e + n;
  }
  return Math.min(e, this.max) | 0;
};
ms.prototype.reset = function() {
  this.attempts = 0;
};
ms.prototype.setMin = function(e) {
  this.ms = e;
};
ms.prototype.setMax = function(e) {
  this.max = e;
};
ms.prototype.setJitter = function(e) {
  this.jitter = e;
};
class vo extends gt {
  constructor(t, n) {
    var s;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, gr(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((s = n.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new ms({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || Ug;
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
    this.engine = new Rg(this.uri, this.opts);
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
    return s ? this._autoConnect && !s.active && s.connect() : (s = new lu(this, t, n), this.nsps[t] = s), s;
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
const zs = {};
function zi(e, t) {
  typeof e == "object" && (t = e, e = void 0), t = t || {};
  const n = Ig(e, t.path || "/socket.io"), s = n.source, i = n.id, r = n.path, o = zs[i] && r in zs[i].nsps, a = t.forceNew || t["force new connection"] || t.multiplex === !1 || o;
  let l;
  return a ? l = new vo(s, t) : (zs[i] || (zs[i] = new vo(s, t)), l = zs[i]), n.query && !t.query && (t.query = n.queryKey), l.socket(n.path, t);
}
Object.assign(zi, {
  Manager: vo,
  Socket: lu,
  io: zi,
  connect: zi
});
function qg() {
  const e = re([]), t = re(!1), n = re(""), s = re(!1), i = re(!1), r = re(!1), o = re("connecting"), a = re(0), l = 5, d = re({}), f = re(null), w = re("");
  let _ = null, M = null, F = null, G = null, Pe, he;
  const ge = (z) => {
    Pe = z, z && localStorage.setItem("ctid", z);
  }, we = (z) => {
    he = z;
  }, T = (z) => {
    var m;
    const Ee = Pe || localStorage.getItem("ctid"), le = {};
    Ee && (le.conversation_token = Ee), he && (le.widget_id = he);
    try {
      le.page_url = window.parent !== window && ((m = window.parent.location) != null && m.href) ? window.parent.location.href : document.referrer || window.location.href;
    } catch {
      le.page_url = document.referrer || "";
    }
    return _ = zi(`${ri.WS_URL}/widget`, {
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
    }), _.on("error", Ke), _.on("chat_history", Re), _.on("rating_submitted", _e), _.on("display_form", Ye), _.on("form_submitted", Qe), _.on("workflow_state", lt), _.on("workflow_proceeded", fe), _;
  }, R = async () => {
    try {
      return o.value = "connecting", a.value = 0, _ && (_.removeAllListeners(), _.disconnect(), _ = null), _ = T(""), new Promise((z) => {
        _ == null || _.on("connect", () => {
          z(!0);
        }), _ == null || _.on("connect_error", () => {
          a.value >= l && z(!1);
        });
      });
    } catch (z) {
      return console.error("Socket initialization failed:", z), o.value = "failed", !1;
    }
  }, j = () => (_ && _.disconnect(), R()), Y = (z) => {
    M = z;
  }, Se = (z) => {
    F = z;
  }, Be = (z) => {
    G = z;
  }, Ke = (z) => {
    t.value = !1, n.value = pd(z), s.value = !0, setTimeout(() => {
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
    console.log("Form display handler in composable:", z), t.value = !1, f.value = z.form_data, console.log("Set currentForm in handleDisplayForm:", f.value), ((Ee = z.form_data) == null ? void 0 : Ee.form_full_screen) === !0 ? (console.log("Full screen form detected, triggering workflow state callback"), F && F({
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
    console.log("Workflow state received in composable:", z), (z.type === "form" || z.type === "display_form") && (console.log("Setting currentForm from workflow state:", z.form_data), f.value = z.form_data), F && F(z);
  }, fe = (z) => {
    console.log("Workflow proceeded in composable:", z), G && G(z);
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
  }, it = async () => {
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
        for (let $ = 0; $ < L.length; $++)
          O[$] = L.charCodeAt($);
        const q = new Uint8Array(O), B = new Blob([q], { type: g.content_type });
        N = URL.createObjectURL(B);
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
    reconnect: j,
    cleanup: () => {
      _ && (_.removeAllListeners(), _.disconnect(), _ = null), M = null, F = null, G = null;
    },
    humanAgent: d,
    onTakeover: Y,
    submitRating: pe,
    currentForm: f,
    submitForm: ae,
    getWorkflowState: ct,
    proceedWorkflow: it,
    onWorkflowState: Se,
    onWorkflowProceeded: Be,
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
function Hg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Gr = { exports: {} }, kl;
function Wg() {
  return kl || (kl = 1, function(e) {
    (function() {
      function t(h, v, C) {
        return h.call.apply(h.bind, arguments);
      }
      function n(h, v, C) {
        if (!h) throw Error();
        if (2 < arguments.length) {
          var S = Array.prototype.slice.call(arguments, 2);
          return function() {
            var D = Array.prototype.slice.call(arguments);
            return Array.prototype.unshift.apply(D, S), h.apply(v, D);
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
      function a(h, v, C, S) {
        if (v = h.c.createElement(v), C) for (var D in C) C.hasOwnProperty(D) && (D == "style" ? v.style.cssText = C[D] : v.setAttribute(D, C[D]));
        return S && v.appendChild(h.c.createTextNode(S)), v;
      }
      function l(h, v, C) {
        h = h.c.getElementsByTagName(v)[0], h || (h = document.documentElement), h.insertBefore(C, h.lastChild);
      }
      function d(h) {
        h.parentNode && h.parentNode.removeChild(h);
      }
      function f(h, v, C) {
        v = v || [], C = C || [];
        for (var S = h.className.split(/\s+/), D = 0; D < v.length; D += 1) {
          for (var K = !1, se = 0; se < S.length; se += 1) if (v[D] === S[se]) {
            K = !0;
            break;
          }
          K || S.push(v[D]);
        }
        for (v = [], D = 0; D < S.length; D += 1) {
          for (K = !1, se = 0; se < C.length; se += 1) if (S[D] === C[se]) {
            K = !0;
            break;
          }
          K || v.push(S[D]);
        }
        h.className = v.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
      }
      function w(h, v) {
        for (var C = h.className.split(/\s+/), S = 0, D = C.length; S < D; S++) if (C[S] == v) return !0;
        return !1;
      }
      function _(h) {
        return h.o.location.hostname || h.a.location.hostname;
      }
      function M(h, v, C) {
        function S() {
          ve && D && K && (ve(se), ve = null);
        }
        v = a(h, "link", { rel: "stylesheet", href: v, media: "all" });
        var D = !1, K = !0, se = null, ve = C || null;
        o ? (v.onload = function() {
          D = !0, S();
        }, v.onerror = function() {
          D = !0, se = Error("Stylesheet failed to load"), S();
        }) : setTimeout(function() {
          D = !0, S();
        }, 0), l(h, "head", v);
      }
      function F(h, v, C, S) {
        var D = h.c.getElementsByTagName("head")[0];
        if (D) {
          var K = a(h, "script", { src: v }), se = !1;
          return K.onload = K.onreadystatechange = function() {
            se || this.readyState && this.readyState != "loaded" && this.readyState != "complete" || (se = !0, C && C(null), K.onload = K.onreadystatechange = null, K.parentNode.tagName == "HEAD" && D.removeChild(K));
          }, D.appendChild(K), setTimeout(function() {
            se || (se = !0, C && C(Error("Script load timeout")));
          }, S || 5e3), K;
        }
        return null;
      }
      function G() {
        this.a = 0, this.c = null;
      }
      function Pe(h) {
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
        for (var v = [], C = 0; C < arguments.length; C++) v.push(arguments[C].replace(/[\W_]+/g, "").toLowerCase());
        return v.join(this.a);
      };
      function T(h, v) {
        this.c = h, this.f = 4, this.a = "n";
        var C = (v || "n4").match(/^([nio])([1-9])$/i);
        C && (this.a = C[1], this.f = parseInt(C[2], 10));
      }
      function R(h) {
        return Se(h) + " " + (h.f + "00") + " 300px " + j(h.c);
      }
      function j(h) {
        var v = [];
        h = h.split(/,\s*/);
        for (var C = 0; C < h.length; C++) {
          var S = h[C].replace(/['"]/g, "");
          S.indexOf(" ") != -1 || /^\d/.test(S) ? v.push("'" + S + "'") : v.push(S);
        }
        return v.join(",");
      }
      function Y(h) {
        return h.a + h.f;
      }
      function Se(h) {
        var v = "normal";
        return h.a === "o" ? v = "oblique" : h.a === "i" && (v = "italic"), v;
      }
      function Be(h) {
        var v = 4, C = "n", S = null;
        return h && ((S = h.match(/(normal|oblique|italic)/i)) && S[1] && (C = S[1].substr(0, 1).toLowerCase()), (S = h.match(/([1-9]00|normal|bold)/i)) && S[1] && (/bold/i.test(S[1]) ? v = 7 : /[1-9]00/.test(S[1]) && (v = parseInt(S[1].substr(0, 1), 10)))), C + v;
      }
      function Ke(h, v) {
        this.c = h, this.f = h.o.document.documentElement, this.h = v, this.a = new we("-"), this.j = v.events !== !1, this.g = v.classes !== !1;
      }
      function Re(h) {
        h.g && f(h.f, [h.a.c("wf", "loading")]), Ye(h, "loading");
      }
      function _e(h) {
        if (h.g) {
          var v = w(h.f, h.a.c("wf", "active")), C = [], S = [h.a.c("wf", "loading")];
          v || C.push(h.a.c("wf", "inactive")), f(h.f, C, S);
        }
        Ye(h, "inactive");
      }
      function Ye(h, v, C) {
        h.j && h.h[v] && (C ? h.h[v](C.c, Y(C)) : h.h[v]());
      }
      function Qe() {
        this.c = {};
      }
      function lt(h, v, C) {
        var S = [], D;
        for (D in v) if (v.hasOwnProperty(D)) {
          var K = h.c[D];
          K && S.push(K(v[D], C));
        }
        return S;
      }
      function fe(h, v) {
        this.c = h, this.f = v, this.a = a(this.c, "span", { "aria-hidden": "true" }, this.f);
      }
      function pe(h) {
        l(h.c, "body", h.a);
      }
      function ae(h) {
        return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + j(h.c) + ";" + ("font-style:" + Se(h) + ";font-weight:" + (h.f + "00") + ";");
      }
      function ct(h, v, C, S, D, K) {
        this.g = h, this.j = v, this.a = S, this.c = C, this.f = D || 3e3, this.h = K || void 0;
      }
      ct.prototype.start = function() {
        var h = this.c.o.document, v = this, C = i(), S = new Promise(function(se, ve) {
          function Ae() {
            i() - C >= v.f ? ve() : h.fonts.load(R(v.a), v.h).then(function(et) {
              1 <= et.length ? se() : setTimeout(Ae, 25);
            }, function() {
              ve();
            });
          }
          Ae();
        }), D = null, K = new Promise(function(se, ve) {
          D = setTimeout(ve, v.f);
        });
        Promise.race([K, S]).then(function() {
          D && (clearTimeout(D), D = null), v.g(v.a);
        }, function() {
          v.j(v.a);
        });
      };
      function it(h, v, C, S, D, K, se) {
        this.v = h, this.B = v, this.c = C, this.a = S, this.s = se || "BESbswy", this.f = {}, this.w = D || 3e3, this.u = K || null, this.m = this.j = this.h = this.g = null, this.g = new fe(this.c, this.s), this.h = new fe(this.c, this.s), this.j = new fe(this.c, this.s), this.m = new fe(this.c, this.s), h = new T(this.a.c + ",serif", Y(this.a)), h = ae(h), this.g.a.style.cssText = h, h = new T(this.a.c + ",sans-serif", Y(this.a)), h = ae(h), this.h.a.style.cssText = h, h = new T("serif", Y(this.a)), h = ae(h), this.j.a.style.cssText = h, h = new T("sans-serif", Y(this.a)), h = ae(h), this.m.a.style.cssText = h, pe(this.g), pe(this.h), pe(this.j), pe(this.m);
      }
      var ke = { D: "serif", C: "sans-serif" }, ye = null;
      function Ue() {
        if (ye === null) {
          var h = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
          ye = !!h && (536 > parseInt(h[1], 10) || parseInt(h[1], 10) === 536 && 11 >= parseInt(h[2], 10));
        }
        return ye;
      }
      it.prototype.start = function() {
        this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, this.A = i(), Ie(this);
      };
      function ot(h, v, C) {
        for (var S in ke) if (ke.hasOwnProperty(S) && v === h.f[ke[S]] && C === h.f[ke[S]]) return !0;
        return !1;
      }
      function Ie(h) {
        var v = h.g.a.offsetWidth, C = h.h.a.offsetWidth, S;
        (S = v === h.f.serif && C === h.f["sans-serif"]) || (S = Ue() && ot(h, v, C)), S ? i() - h.A >= h.w ? Ue() && ot(h, v, C) && (h.u === null || h.u.hasOwnProperty(h.a.c)) ? ft(h, h.v) : ft(h, h.B) : _t(h) : ft(h, h.v);
      }
      function _t(h) {
        setTimeout(s(function() {
          Ie(this);
        }, h), 50);
      }
      function ft(h, v) {
        setTimeout(s(function() {
          d(this.g.a), d(this.h.a), d(this.j.a), d(this.m.a), v(this.a);
        }, h), 0);
      }
      function yt(h, v, C) {
        this.c = h, this.a = v, this.f = 0, this.m = this.j = !1, this.s = C;
      }
      var z = null;
      yt.prototype.g = function(h) {
        var v = this.a;
        v.g && f(v.f, [v.a.c("wf", h.c, Y(h).toString(), "active")], [v.a.c("wf", h.c, Y(h).toString(), "loading"), v.a.c("wf", h.c, Y(h).toString(), "inactive")]), Ye(v, "fontactive", h), this.m = !0, Ee(this);
      }, yt.prototype.h = function(h) {
        var v = this.a;
        if (v.g) {
          var C = w(v.f, v.a.c("wf", h.c, Y(h).toString(), "active")), S = [], D = [v.a.c("wf", h.c, Y(h).toString(), "loading")];
          C || S.push(v.a.c("wf", h.c, Y(h).toString(), "inactive")), f(v.f, S, D);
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
        this.c = new r(this.j, h.context || this.j), this.g = h.events !== !1, this.f = h.classes !== !1, g(this, new Ke(this.c, h), h);
      };
      function m(h, v, C, S, D) {
        var K = --h.h == 0;
        (h.f || h.g) && setTimeout(function() {
          var se = D || null, ve = S || null || {};
          if (C.length === 0 && K) _e(v.a);
          else {
            v.f += C.length, K && (v.j = K);
            var Ae, et = [];
            for (Ae = 0; Ae < C.length; Ae++) {
              var Me = C[Ae], tt = ve[Me.c], nt = v.a, Ge = Me;
              if (nt.g && f(nt.f, [nt.a.c("wf", Ge.c, Y(Ge).toString(), "loading")]), Ye(nt, "fontloading", Ge), nt = null, z === null) if (window.FontFace) {
                var Ge = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), pt = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                z = Ge ? 42 < parseInt(Ge[1], 10) : !pt;
              } else z = !1;
              z ? nt = new ct(s(v.g, v), s(v.h, v), v.c, Me, v.s, tt) : nt = new it(s(v.g, v), s(v.h, v), v.c, Me, v.s, se, tt), et.push(nt);
            }
            for (Ae = 0; Ae < et.length; Ae++) et[Ae].start();
          }
        }, 0);
      }
      function g(h, v, C) {
        var D = [], S = C.timeout;
        Re(v);
        var D = lt(h.a, C, h.c), K = new yt(h.c, v, S);
        for (h.h = D.length, v = 0, C = D.length; v < C; v++) D[v].load(function(se, ve, Ae) {
          m(h, K, se, ve, Ae);
        });
      }
      function x(h, v) {
        this.c = h, this.a = v;
      }
      x.prototype.load = function(h) {
        function v() {
          if (K["__mti_fntLst" + S]) {
            var se = K["__mti_fntLst" + S](), ve = [], Ae;
            if (se) for (var et = 0; et < se.length; et++) {
              var Me = se[et].fontfamily;
              se[et].fontStyle != null && se[et].fontWeight != null ? (Ae = se[et].fontStyle + se[et].fontWeight, ve.push(new T(Me, Ae))) : ve.push(new T(Me));
            }
            h(ve);
          } else setTimeout(function() {
            v();
          }, 50);
        }
        var C = this, S = C.a.projectId, D = C.a.version;
        if (S) {
          var K = C.c.o;
          F(this.c, (C.a.api || "https://fast.fonts.net/jsapi") + "/" + S + ".js" + (D ? "?v=" + D : ""), function(se) {
            se ? h([]) : (K["__MonotypeConfiguration__" + S] = function() {
              return C.a;
            }, v());
          }).id = "__MonotypeAPIScript__" + S;
        } else h([]);
      };
      function N(h, v) {
        this.c = h, this.a = v;
      }
      N.prototype.load = function(h) {
        var v, C, S = this.a.urls || [], D = this.a.families || [], K = this.a.testStrings || {}, se = new G();
        for (v = 0, C = S.length; v < C; v++) M(this.c, S[v], Pe(se));
        var ve = [];
        for (v = 0, C = D.length; v < C; v++) if (S = D[v].split(":"), S[1]) for (var Ae = S[1].split(","), et = 0; et < Ae.length; et += 1) ve.push(new T(S[0], Ae[et]));
        else ve.push(new T(S[0]));
        he(se, function() {
          h(ve, K);
        });
      };
      function L(h, v) {
        h ? this.c = h : this.c = O, this.a = [], this.f = [], this.g = v || "";
      }
      var O = "https://fonts.googleapis.com/css";
      function q(h, v) {
        for (var C = v.length, S = 0; S < C; S++) {
          var D = v[S].split(":");
          D.length == 3 && h.f.push(D.pop());
          var K = "";
          D.length == 2 && D[1] != "" && (K = ":"), h.a.push(D.join(K));
        }
      }
      function B(h) {
        if (h.a.length == 0) throw Error("No fonts to load!");
        if (h.c.indexOf("kit=") != -1) return h.c;
        for (var v = h.a.length, C = [], S = 0; S < v; S++) C.push(h.a[S].replace(/ /g, "+"));
        return v = h.c + "?family=" + C.join("%7C"), 0 < h.f.length && (v += "&subset=" + h.f.join(",")), 0 < h.g.length && (v += "&text=" + encodeURIComponent(h.g)), v;
      }
      function $(h) {
        this.f = h, this.a = [], this.c = {};
      }
      var P = { latin: "BESbswy", "latin-ext": "çöüğş", cyrillic: "йяЖ", greek: "αβΣ", khmer: "កខគ", Hanuman: "កខគ" }, ne = { thin: "1", extralight: "2", "extra-light": "2", ultralight: "2", "ultra-light": "2", light: "3", regular: "4", book: "4", medium: "5", "semi-bold": "6", semibold: "6", "demi-bold": "6", demibold: "6", bold: "7", "extra-bold": "8", extrabold: "8", "ultra-bold": "8", ultrabold: "8", black: "9", heavy: "9", l: "3", r: "4", b: "7" }, H = { i: "i", italic: "i", n: "n", normal: "n" }, X = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
      function J(h) {
        for (var v = h.f.length, C = 0; C < v; C++) {
          var S = h.f[C].split(":"), D = S[0].replace(/\+/g, " "), K = ["n4"];
          if (2 <= S.length) {
            var se, ve = S[1];
            if (se = [], ve) for (var ve = ve.split(","), Ae = ve.length, et = 0; et < Ae; et++) {
              var Me;
              if (Me = ve[et], Me.match(/^[\w-]+$/)) {
                var tt = X.exec(Me.toLowerCase());
                if (tt == null) Me = "";
                else {
                  if (Me = tt[2], Me = Me == null || Me == "" ? "n" : H[Me], tt = tt[1], tt == null || tt == "") tt = "4";
                  else var nt = ne[tt], tt = nt || (isNaN(tt) ? "4" : tt.substr(0, 1));
                  Me = [Me, tt].join("");
                }
              } else Me = "";
              Me && se.push(Me);
            }
            0 < se.length && (K = se), S.length == 3 && (S = S[2], se = [], S = S ? S.split(",") : se, 0 < S.length && (S = P[S[0]]) && (h.c[D] = S));
          }
          for (h.c[D] || (S = P[D]) && (h.c[D] = S), S = 0; S < K.length; S += 1) h.a.push(new T(D, K[S]));
        }
      }
      function ce(h, v) {
        this.c = h, this.a = v;
      }
      var Te = { Arimo: !0, Cousine: !0, Tinos: !0 };
      ce.prototype.load = function(h) {
        var v = new G(), C = this.c, S = new L(this.a.api, this.a.text), D = this.a.families;
        q(S, D);
        var K = new $(D);
        J(K), M(C, B(S), Pe(v)), he(v, function() {
          h(K.a, K.c, Te);
        });
      };
      function W(h, v) {
        this.c = h, this.a = v;
      }
      W.prototype.load = function(h) {
        var v = this.a.id, C = this.c.o;
        v ? F(this.c, (this.a.api || "https://use.typekit.net") + "/" + v + ".js", function(S) {
          if (S) h([]);
          else if (C.Typekit && C.Typekit.config && C.Typekit.config.fn) {
            S = C.Typekit.config.fn;
            for (var D = [], K = 0; K < S.length; K += 2) for (var se = S[K], ve = S[K + 1], Ae = 0; Ae < ve.length; Ae++) D.push(new T(se, ve[Ae]));
            try {
              C.Typekit.load({ events: !1, classes: !1, async: !0 });
            } catch {
            }
            h(D);
          }
        }, 2e3) : h([]);
      };
      function je(h, v) {
        this.c = h, this.f = v, this.a = [];
      }
      je.prototype.load = function(h) {
        var v = this.f.id, C = this.c.o, S = this;
        v ? (C.__webfontfontdeckmodule__ || (C.__webfontfontdeckmodule__ = {}), C.__webfontfontdeckmodule__[v] = function(D, K) {
          for (var se = 0, ve = K.fonts.length; se < ve; ++se) {
            var Ae = K.fonts[se];
            S.a.push(new T(Ae.name, Be("font-weight:" + Ae.weight + ";font-style:" + Ae.style)));
          }
          h(S.a);
        }, F(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + _(this.c) + "/" + v + ".js", function(D) {
          D && h([]);
        })) : h([]);
      };
      var xe = new le(window);
      xe.a.c.custom = function(h, v) {
        return new N(v, h);
      }, xe.a.c.fontdeck = function(h, v) {
        return new je(v, h);
      }, xe.a.c.monotype = function(h, v) {
        return new x(v, h);
      }, xe.a.c.typekit = function(h, v) {
        return new W(v, h);
      }, xe.a.c.google = function(h, v) {
        return new ce(v, h);
      };
      var rt = { load: s(xe.load, xe) };
      e.exports ? e.exports = rt : (window.WebFont = rt, window.WebFontConfig && xe.load(window.WebFontConfig));
    })();
  }(Gr)), Gr.exports;
}
var jg = Wg();
const Vg = /* @__PURE__ */ Hg(jg), xl = [
  "Space Grotesk:400,500,600,700",
  "Instrument Sans:400,500,600",
  "JetBrains Mono:400,500,600"
], Kg = (e) => {
  const t = [...xl], n = (e == null ? void 0 : e.split(",")[0].trim().replace(/['"]/g, "")) || "", s = xl.some(
    (i) => i.toLowerCase().startsWith(n.toLowerCase())
  );
  n && !s && t.push(n), Vg.load({
    google: { families: t },
    active: () => {
      if (!e) return;
      const i = document.querySelector(".chat-container");
      i && (i.style.fontFamily = e.includes(",") ? e : `"${e}", system-ui, sans-serif`);
    }
  });
};
function Gg() {
  const e = re({}), t = re(""), n = (i) => {
    var r;
    e.value = i, i.photo_url && (e.value.photo_url = i.photo_url), Kg(i.font_family), window.parent.postMessage({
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
const Yg = 13, Xg = 24;
function Zg(e, t) {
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
    const F = M[_.shown - 1];
    t == null || t(), o(F === " " ? Xg : Yg);
  };
  Kt(() => e.value.length, (f, w) => {
    w !== void 0 && f < w && (Object.keys(n).forEach((_) => {
      delete n[Number(_)];
    }), s.length = 0);
    for (let _ = w ?? 0; _ < f; _++) {
      const M = e.value[_];
      if (!M || !M.stream || _ in n) continue;
      const F = M.message ?? "";
      r || !F ? n[_] = { shown: F.length, done: !0 } : (n[_] = { shown: 0, done: !1 }, s.push(_));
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
  return ai(() => {
    i && clearTimeout(i);
  }), { displayText: l, isStreaming: d };
}
function Jg(e) {
  const t = re(!0);
  let n = 0;
  const s = () => {
    window.parent.postMessage({ type: "UNREAD_COUNT", count: n }, "*");
  }, i = (r) => {
    var o;
    ((o = r == null ? void 0 : r.data) == null ? void 0 : o.type) === "WIDGET_VISIBILITY" && (t.value = !!r.data.open, t.value && n !== 0 && (n = 0, s()));
  };
  Kt(() => e.value.length, (r, o) => {
    if (r <= (o ?? 0) || t.value) return;
    const a = e.value[r - 1];
    a && (a.message_type === "bot" || a.message_type === "agent") && (n += 1, s());
  }), lr(() => window.addEventListener("message", i)), ai(() => window.removeEventListener("message", i));
}
const Qg = {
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
}, em = {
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
}, tm = {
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
}, nm = {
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
}, sm = {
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
}, im = {
  GLASS: Qg,
  AURORA: em,
  TERMINAL: tm,
  CALM_MINT: nm,
  PLAYFUL: sm,
  SUNRISE: qi,
  CHATBOT: qi,
  ASK_ANYTHING: qi
}, rm = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", Al = "'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
function om(e) {
  return Math.max(4, Math.round(e * 0.3));
}
function Tl(e) {
  const t = (e || "").replace("#", "");
  if (t.length < 6) return "#0B0C10";
  const n = parseInt(t.slice(0, 2), 16), s = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
  return (0.299 * n + 0.587 * s + 0.114 * i) / 255 > 0.62 ? "#0B0C10" : "#FFFFFF";
}
function am(e) {
  return im[e || ""] || qi;
}
const lm = "#212529";
function cm(e, t) {
  const n = am(e), s = (t == null ? void 0 : t.chat_background_color) || "", i = /^#[0-9a-fA-F]{6}$/.test(s), r = s || n.card, o = (t == null ? void 0 : t.chat_text_color) || "", l = /^#[0-9a-fA-F]{6}$/.test(o) && o.toLowerCase() !== lm ? o : i ? ps(s) ? "#FFFFFF" : "#111111" : n.text, d = i ? ps(s) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" : n.muted, f = i ? dd(s, 20) : n.agentBg, w = (t == null ? void 0 : t.accent_color) || n.accent, _ = i ? !ps(s) : n.light, M = Tl(w) === "#0B0C10", F = _ === M ? d : w, G = n.mono ? rm : t != null && t.font_family ? `${t.font_family}, ${Al}` : Al;
  return {
    "--cm-card": r,
    "--cm-text": l,
    "--cm-muted": d,
    "--cm-agent-bg": f,
    "--cm-accent": w,
    "--cm-on-accent": Tl(w),
    "--cm-presence": F,
    "--cm-border": n.border,
    "--cm-glow": n.glow,
    "--cm-radius": `${n.radius}px`,
    "--cm-bubble": `${n.bubble}px`,
    "--cm-bubble-tail": `${om(n.bubble)}px`,
    "--cm-field-radius": n.mono ? "7px" : "12px",
    "--cm-avatar-radius": n.mono ? "28%" : "50%",
    "--cm-hairline": n.light ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.08)",
    "--cm-body-font": G
  };
}
function um() {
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
const fm = {
  key: 0,
  class: "widget-unavailable-overlay"
}, hm = {
  key: 1,
  class: "auth-error-overlay"
}, dm = { class: "auth-error-card" }, pm = { class: "auth-error-message" }, gm = {
  key: 0,
  class: "initializing-overlay"
}, mm = {
  key: 0,
  class: "connecting-message"
}, _m = {
  key: 1,
  class: "failed-message"
}, ym = { class: "welcome-content" }, vm = { class: "welcome-header" }, bm = ["src", "alt"], wm = { class: "welcome-title" }, km = { class: "welcome-subtitle" }, xm = { class: "welcome-input-container" }, Am = {
  key: 0,
  class: "email-input"
}, Tm = ["disabled"], Sm = { class: "welcome-message-input" }, Em = ["placeholder", "disabled"], Cm = ["disabled"], Rm = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Im = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Lm = { class: "landing-page-content" }, Om = { class: "landing-page-header" }, Nm = { class: "landing-page-heading" }, Pm = { class: "landing-page-text" }, Mm = { class: "landing-page-actions" }, Dm = { class: "form-fullscreen-content" }, Fm = {
  key: 0,
  class: "form-header"
}, $m = {
  key: 0,
  class: "form-title"
}, Bm = {
  key: 1,
  class: "form-description"
}, Um = { class: "form-fields" }, zm = ["for"], qm = {
  key: 0,
  class: "required-indicator"
}, Hm = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "autocomplete", "inputmode"], Wm = ["id", "placeholder", "required", "min", "max", "value", "onInput"], jm = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput"], Vm = ["id", "required", "value", "onChange"], Km = { value: "" }, Gm = ["value"], Ym = {
  key: 4,
  class: "checkbox-field"
}, Xm = ["id", "required", "checked", "onChange"], Zm = { class: "checkbox-label" }, Jm = {
  key: 5,
  class: "radio-group"
}, Qm = ["name", "value", "required", "checked", "onChange"], e_ = { class: "radio-label" }, t_ = {
  key: 6,
  class: "field-error"
}, n_ = { class: "form-actions" }, s_ = ["disabled"], i_ = {
  key: 0,
  class: "loading-spinner-inline"
}, r_ = { key: 1 }, o_ = { class: "header-content" }, a_ = ["src", "alt"], l_ = { class: "header-info" }, c_ = { class: "header-actions" }, u_ = ["title", "aria-label"], f_ = ["disabled", "title", "aria-label"], h_ = {
  key: 0,
  class: "new-chat-hint"
}, d_ = { key: 0 }, p_ = { class: "ask-anything-header" }, g_ = ["src", "alt"], m_ = { class: "header-info" }, __ = {
  key: 3,
  class: "loading-history"
}, y_ = { class: "cm-email-gate-title" }, v_ = ["disabled"], b_ = {
  key: 0,
  class: "cm-email-gate-error"
}, w_ = ["disabled"], k_ = {
  key: 0,
  class: "cm-welcome-block"
}, x_ = { class: "message agent-message cm-welcome-row" }, A_ = ["src", "alt"], T_ = {
  key: 0,
  class: "cm-msg-avatar",
  "aria-hidden": "true"
}, S_ = ["src"], E_ = ["src"], C_ = { class: "message-col" }, R_ = {
  key: 0,
  class: "rating-content"
}, I_ = { class: "rating-prompt" }, L_ = ["onMouseover", "onMouseleave", "onClick", "disabled"], O_ = {
  key: 0,
  class: "feedback-wrapper"
}, N_ = { class: "feedback-section" }, P_ = ["onUpdate:modelValue", "disabled"], M_ = { class: "feedback-counter" }, D_ = ["onClick", "disabled"], F_ = {
  key: 1,
  class: "submitted-feedback-wrapper"
}, $_ = { class: "submitted-feedback" }, B_ = { class: "submitted-feedback-text" }, U_ = {
  key: 2,
  class: "submitted-message"
}, z_ = {
  key: 1,
  class: "form-content"
}, q_ = {
  key: 0,
  class: "form-header"
}, H_ = {
  key: 0,
  class: "form-title"
}, W_ = {
  key: 1,
  class: "form-description"
}, j_ = { class: "form-fields" }, V_ = ["for"], K_ = {
  key: 0,
  class: "required-indicator"
}, G_ = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "disabled", "autocomplete", "inputmode"], Y_ = ["id", "placeholder", "required", "min", "max", "value", "onInput", "disabled"], X_ = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "disabled"], Z_ = ["id", "required", "value", "onChange", "disabled"], J_ = { value: "" }, Q_ = ["value"], ey = {
  key: 4,
  class: "checkbox-field"
}, ty = ["id", "checked", "onChange", "disabled"], ny = ["for"], sy = {
  key: 5,
  class: "radio-field"
}, iy = ["id", "name", "value", "checked", "onChange", "disabled"], ry = ["for"], oy = {
  key: 6,
  class: "field-error"
}, ay = { class: "form-actions" }, ly = ["onClick", "disabled"], cy = {
  key: 2,
  class: "user-input-content"
}, uy = {
  key: 0,
  class: "user-input-prompt"
}, fy = {
  key: 1,
  class: "user-input-form"
}, hy = ["onUpdate:modelValue", "onKeydown"], dy = ["onClick", "disabled"], py = {
  key: 2,
  class: "user-input-submitted"
}, gy = {
  key: 0,
  class: "user-input-confirmation"
}, my = {
  key: 3,
  class: "product-message-container"
}, _y = ["innerHTML"], yy = {
  key: 1,
  class: "products-carousel"
}, vy = { class: "carousel-items" }, by = {
  key: 0,
  class: "product-image-compact"
}, wy = ["src", "alt"], ky = { class: "product-info-compact" }, xy = { class: "product-text-area" }, Ay = { class: "product-title-compact" }, Ty = {
  key: 0,
  class: "product-variant-compact"
}, Sy = { class: "product-price-compact" }, Ey = { class: "product-actions-compact" }, Cy = ["onClick"], Ry = {
  key: 2,
  class: "no-products-message"
}, Iy = {
  key: 3,
  class: "no-products-message"
}, Ly = ["innerHTML"], Oy = ["innerHTML"], Ny = {
  key: 2,
  class: "message-attachments"
}, Py = {
  key: 0,
  class: "attachment-image-container"
}, My = ["src", "alt", "onClick"], Dy = { class: "attachment-image-info" }, Fy = ["href"], $y = { class: "attachment-size" }, By = ["href"], Uy = { class: "attachment-size" }, zy = {
  key: 0,
  class: "citation-chips"
}, qy = ["title"], Hy = { class: "message-info" }, Wy = {
  key: 0,
  class: "agent-name"
}, jy = {
  key: 5,
  class: "cm-quick-actions-bar"
}, Vy = ["disabled", "onClick"], Ky = {
  key: 0,
  class: "file-previews-widget"
}, Gy = {
  class: "file-preview-content-widget",
  style: { cursor: "pointer" }
}, Yy = ["src", "alt", "onClick"], Xy = ["onClick"], Zy = { class: "file-preview-info-widget" }, Jy = { class: "file-preview-name-widget" }, Qy = { class: "file-preview-size-widget" }, ev = ["onClick"], tv = {
  key: 1,
  class: "upload-progress-widget"
}, nv = { class: "message-input" }, sv = ["placeholder", "disabled"], iv = ["disabled", "title"], rv = ["disabled"], ov = {
  key: 7,
  class: "new-conversation-section"
}, av = { class: "conversation-ended-message" }, lv = {
  key: 8,
  class: "rating-dialog"
}, cv = { class: "rating-content" }, uv = { class: "star-rating" }, fv = ["onClick"], hv = { class: "rating-actions" }, dv = ["disabled"], pv = {
  key: 0,
  class: "preview-modal-image-container"
}, gv = ["src", "alt"], mv = { class: "preview-modal-filename" }, _v = {
  key: 3,
  class: "widget-loading"
}, qs = "ctid", Sl = 3, yv = "image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls", vv = /* @__PURE__ */ nc({
  __name: "WidgetBuilder",
  props: {
    widgetId: {},
    token: {},
    initialAuthError: {}
  },
  setup(e) {
    var pa;
    const t = e, n = ue(() => {
      var c;
      return t.widgetId || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.widgetId);
    }), {
      customization: s,
      agentName: i,
      applyCustomization: r,
      initializeFromData: o
    } = Gg(), { formatCurrency: a } = um(), {
      messages: l,
      loading: d,
      errorMessage: f,
      showError: w,
      loadingHistory: _,
      hasStartedChat: M,
      connectionStatus: F,
      sendMessage: G,
      endChat: Pe,
      loadChatHistory: he,
      connect: ge,
      reconnect: we,
      cleanup: T,
      humanAgent: R,
      onTakeover: j,
      submitRating: Y,
      submitForm: Se,
      currentForm: Be,
      getWorkflowState: Ke,
      proceedWorkflow: Re,
      onWorkflowState: _e,
      onWorkflowProceeded: Ye,
      currentSessionId: Qe,
      setToken: lt,
      setWidgetId: fe,
      startVoice: pe,
      sendVoiceAudio: ae,
      stopVoice: ct
    } = qg(), { displayText: it, isStreaming: ke } = Zg(l, () => hs(() => pi()));
    Jg(l);
    const ye = re(""), Ue = re(!0), ot = re(""), Ie = re(!1), _t = (c) => {
      const p = c.target;
      ye.value = p.value;
    };
    let ft = null;
    const yt = () => {
      ft && ft.disconnect(), ft = new MutationObserver((p) => {
        let u = !1, V = !1;
        p.forEach((oe) => {
          if (oe.type === "childList") {
            const Q = Array.from(oe.addedNodes).some(
              (Ve) => {
                var Le;
                return Ve.nodeType === Node.ELEMENT_NODE && (Ve.matches("input, textarea") || ((Le = Ve.querySelector) == null ? void 0 : Le.call(Ve, "input, textarea")));
              }
            ), Ne = Array.from(oe.removedNodes).some(
              (Ve) => {
                var Le;
                return Ve.nodeType === Node.ELEMENT_NODE && (Ve.matches("input, textarea") || ((Le = Ve.querySelector) == null ? void 0 : Le.call(Ve, "input, textarea")));
              }
            );
            Q && (V = !0, u = !0), Ne && (u = !0);
          }
        }), u && (clearTimeout(yt.timeoutId), yt.timeoutId = setTimeout(() => {
          Ee();
        }, V ? 50 : 100));
      });
      const c = document.querySelector(".widget-container") || document.body;
      ft.observe(c, {
        childList: !0,
        subtree: !0
      });
    };
    yt.timeoutId = null;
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
        const V = document.querySelectorAll(u);
        if (V.length > 0) {
          p = Array.from(V);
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
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), Z());
    }, N = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), Z());
    }, L = (c) => {
      const p = c.target, u = document.querySelector(".header-menu-container");
      document.querySelector(".header-menu-btn");
      const V = document.querySelector(".header-dropdown-menu");
      V && !(u != null && u.contains(p)) && (V.style.display = "none");
    }, O = re(!0), q = (c) => !c || c === "undefined" || c === "null" || typeof c == "string" && c.trim() === "" ? null : c, B = re(q(((pa = window.__INITIAL_DATA__) == null ? void 0 : pa.initialToken) || localStorage.getItem(qs)));
    ue(() => !!B.value);
    const $ = re(null), P = re(!1), ne = re(!1), H = re(!1), X = re(!1), J = re("Ready to talk"), ce = re("");
    let Te = null, W = null, je = null, xe = null, rt = null, h = null, v = 0, C = !1, S = [], D = null;
    t.initialAuthError && ($.value = t.initialAuthError, P.value = !0, O.value = !1), o();
    const K = window.__INITIAL_DATA__;
    if (K != null && K.initialToken) {
      const c = q(K.initialToken);
      c && (B.value = c, window.parent.postMessage({
        type: "TOKEN_UPDATE",
        token: c
      }, "*"), Ie.value = !0);
    }
    const se = re(!1);
    (K == null ? void 0 : K.allowAttachments) !== void 0 && (se.value = K.allowAttachments);
    const ve = re(null), {
      chatStyles: Ae,
      chatIconStyles: et,
      agentBubbleStyles: Me,
      userBubbleStyles: tt,
      messageNameStyles: nt,
      headerBorderStyles: Ge,
      photoUrl: pt,
      shadowStyle: mr
    } = Vp(s), _s = re(null), {
      uploadedAttachments: Dt,
      previewModal: ui,
      previewFile: Sn,
      formatFileSize: ys,
      isImageAttachment: Ht,
      getDownloadUrl: Zt,
      getPreviewUrl: vs,
      handleFileSelect: bs,
      handleDrop: es,
      handleDragOver: ws,
      handleDragLeave: Wt,
      handlePaste: ks,
      removeAttachment: fi,
      openPreview: ts,
      closePreview: Bn,
      openFilePicker: hi,
      isImage: ie
    } = Yp(B, _s);
    ue(() => l.value.some(
      (c) => c.message_type === "form" && (!c.isSubmitted || c.isSubmitted === !1)
    ));
    const b = ue(() => {
      var c;
      return M.value && Ie.value || !Ar.value ? F.value === "connected" && !d.value : Ns(ot.value.trim()) && F.value === "connected" && !d.value || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.workflow);
    }), U = ue(() => F.value === "connected" ? Ut.value ? "Ask me anything..." : "Type a message..." : "Connecting..."), Z = async () => {
      if (!ye.value.trim() && Dt.value.length === 0) return;
      !M.value && ot.value && await Ts();
      const c = Dt.value.map((u) => ({
        content: u.content,
        // base64 content
        filename: u.filename,
        content_type: u.type,
        size: u.size
      }));
      await G(ye.value, ot.value, c), Dt.value.forEach((u) => {
        u.url && u.url.startsWith("blob:") && URL.revokeObjectURL(u.url), u.file_url && u.file_url.startsWith("blob:") && URL.revokeObjectURL(u.file_url);
      }), ye.value = "", Dt.value = [];
      const p = document.querySelector('input[placeholder*="Type a message"]');
      p && (p.value = ""), setTimeout(() => {
        Ee();
      }, 500);
    }, Xe = (c) => {
      b.value && (ye.value = c, Z());
    }, ht = () => {
      window.parent.postMessage({ type: "WIDGET_MINIMIZE" }, "*");
    }, dt = (c, p, u = 16e3) => {
      const V = p / u, oe = new Int16Array(Math.max(1, Math.floor(c.length / V)));
      for (let Q = 0; Q < oe.length; Q++) {
        const Ne = Math.floor(Q * V), Ve = Math.min(c.length, Math.floor((Q + 1) * V));
        let Le = 0;
        for (let pn = Ne; pn < Ve; pn++) Le += c[pn];
        const jn = Math.max(-1, Math.min(1, Le / Math.max(1, Ve - Ne)));
        oe[Q] = jn < 0 ? jn * 32768 : jn * 32767;
      }
      return oe.buffer;
    }, At = async (c) => {
      if (!W) return;
      const p = new Int16Array(c), u = W.createBuffer(1, p.length, 24e3), V = u.getChannelData(0);
      for (let Q = 0; Q < p.length; Q++) V[Q] = p[Q] / 32768;
      const oe = W.createBufferSource();
      oe.buffer = u, oe.connect(je || W.destination), oe.onended = () => oe.disconnect(), v = Math.max(v, W.currentTime), oe.start(v), v += u.duration;
    }, Bt = () => {
      S.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), D == null || D.disconnect(), S = [], D = null;
    }, Un = () => {
      if (!W) return;
      Bt(), D = W.createGain();
      const c = W.currentTime;
      D.gain.setValueAtTime(1e-4, c);
      for (let p = 0.05; p < 15; p += 3)
        for (const u of [p, p + 0.66])
          D.gain.setValueAtTime(1e-4, c + u), D.gain.linearRampToValueAtTime(0.24, c + u + 0.012), D.gain.setValueAtTime(0.24, c + u + 0.4), D.gain.linearRampToValueAtTime(1e-4, c + u + 0.42);
      S = [440, 480].map((p) => {
        const u = W.createOscillator();
        return u.frequency.value = p, u.connect(D), u.start(), u;
      }), D.connect(W.destination);
    }, xs = () => {
      if (!W) return;
      const c = W.currentTime, p = (u, V, oe) => {
        const Q = W.createOscillator(), Ne = W.createGain();
        Q.frequency.value = u, Ne.gain.setValueAtTime(1e-4, c + V), Ne.gain.linearRampToValueAtTime(0.27, c + V + 0.01), Ne.gain.setValueAtTime(0.27, c + V + oe - 0.02), Ne.gain.linearRampToValueAtTime(1e-4, c + V + oe), Q.connect(Ne), Ne.connect(W.destination), Q.start(c + V), Q.stop(c + V + oe + 0.01), Q.addEventListener("ended", () => {
          Q.disconnect(), Ne.disconnect();
        }, { once: !0 });
      };
      p(880, 0, 0.15), p(660, 0.16, 0.26), v = Math.max(v, c + 0.44);
    }, ut = () => {
      ct(As), Bt(), rt == null || rt.disconnect(), h == null || h.disconnect(), je == null || je.disconnect(), xe == null || xe.disconnect(), Te == null || Te.getTracks().forEach((c) => c.stop()), W == null || W.close(), rt = null, h = null, Te = null, W = null, je = null, xe = null, v = 0, C = !1, X.value = !1, J.value = "Ready to talk";
    }, As = {
      voice_ready: () => {
        Bt(), xs(), J.value = "Connected…";
      },
      voice_listening: () => {
        C = !0, J.value = "Listening…";
      },
      voice_transcript: (c) => {
        ce.value = (c == null ? void 0 : c.text) || "", (c == null ? void 0 : c.role) === "assistant" ? (J.value = c != null && c.finished ? "Listening…" : "Speaking…", c != null && c.finished && (C = !0)) : J.value = "Thinking…";
      },
      voice_interrupted: () => {
        v = (W == null ? void 0 : W.currentTime) || 0, J.value = "Listening…";
      },
      voice_audio: async (c) => {
        const p = c instanceof ArrayBuffer ? c : c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength);
        await At(p);
      },
      voice_error: (c) => {
        J.value = (c == null ? void 0 : c.message) || "Voice call ended unexpectedly";
      },
      voice_ended: () => {
        (Te || W) && ut();
      }
    }, di = async () => {
      if (X.value) {
        ut();
        return;
      }
      if (!n.value || !B.value) {
        J.value = "Open the chat first, then try again.";
        return;
      }
      try {
        W = new AudioContext({ latencyHint: "interactive" });
        const c = W.resume(), p = W.createBufferSource();
        p.buffer = W.createBuffer(1, 1, W.sampleRate), p.connect(W.destination), p.onended = () => p.disconnect(), p.start(), await c, je = W.createGain(), je.gain.value = 2.5, xe = W.createDynamicsCompressor(), xe.threshold.value = -6, xe.knee.value = 6, xe.ratio.value = 12, xe.attack.value = 3e-3, xe.release.value = 0.15, je.connect(xe), xe.connect(W.destination), J.value = "Requesting microphone…", Te = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0 } }), await W.resume(), v = W.currentTime, C = !1, X.value = !0, J.value = "Ringing…", Un(), pe(As), h = W.createMediaStreamSource(Te), rt = W.createScriptProcessor(4096, 1, 1), rt.onaudioprocess = (u) => {
          !W || !C || ae(dt(u.inputBuffer.getChannelData(0), W.sampleRate));
        }, h.connect(rt), rt.connect(W.destination);
      } catch (c) {
        console.error("Unable to start voice call", c), ut(), J.value = "Microphone or voice connection unavailable.";
      }
    }, Zo = (c) => {
      c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), Z());
    }, Ts = async () => {
      var c, p, u, V, oe;
      try {
        if (!n.value)
          return console.error("Widget ID is not available"), $.value = "Widget ID is not available. Please refresh and try again.", P.value = !0, !1;
        const Q = new URL(`${ri.API_URL}/widgets/${n.value}`);
        ot.value.trim() && Ns(ot.value.trim()) && Q.searchParams.append("email", ot.value.trim());
        const Ne = {
          Accept: "application/json",
          "Content-Type": "application/json"
        };
        B.value && (Ne.Authorization = `Bearer ${B.value}`);
        const Ve = await fetch(Q, {
          headers: Ne
        });
        if (Ve.status === 401) {
          Ie.value = !1;
          try {
            const is = (await Ve.json()).detail || "";
            (is.includes("generate-token") || is.includes("API key") || is.includes("Token required")) && (ne.value = !0, $.value = "Widget authentication not configured. Please contact the website administrator.", P.value = !0, localStorage.removeItem(qs), B.value = null);
          } catch {
            $.value = "Authentication required. Your token has expired or is invalid. Please refresh the page.", P.value = !0, localStorage.removeItem(qs), B.value = null;
          }
          return !1;
        }
        if (!Ve.ok) {
          try {
            const pn = await Ve.json();
            $.value = pn.detail || `Error: ${Ve.statusText}`;
          } catch {
            $.value = `Error: ${Ve.statusText}. Please try again.`;
          }
          return P.value = !0, !1;
        }
        const Le = await Ve.json();
        return Le.token && (B.value = Le.token, localStorage.setItem(qs, Le.token), window.parent.postMessage({ type: "TOKEN_UPDATE", token: Le.token }, "*")), Ie.value = !0, $.value = null, P.value = !1, lt(B.value || void 0), await ge() ? (await hu(), (c = Le.agent) != null && c.customization && r(Le.agent.customization), Le.agent && !(Le != null && Le.human_agent) && (i.value = Le.agent.name), Le != null && Le.human_agent && (R.value = Le.human_agent), ((p = Le.agent) == null ? void 0 : p.allow_attachments) !== void 0 && (se.value = Le.agent.allow_attachments), H.value = !!((u = Le.agent) != null && u.voice_enabled), ((V = Le.agent) == null ? void 0 : V.workflow) !== void 0 && (window.__INITIAL_DATA__ = window.__INITIAL_DATA__ || {}, window.__INITIAL_DATA__.workflow = Le.agent.workflow), (oe = Le.agent) != null && oe.workflow && await Ke(), !0) : (console.error("Failed to connect to chat service"), $.value = "Failed to connect to chat service. Please try again.", P.value = !0, !1);
      } catch (Q) {
        return console.error("Error checking authorization:", Q), $.value = "An unexpected error occurred. Please try again.", P.value = !0, Ie.value = !1, !1;
      } finally {
        O.value = !1;
      }
    }, hu = async () => {
      !M.value && Ie.value && (M.value = !0, await he());
    }, pi = () => {
      ve.value && (ve.value.scrollTop = ve.value.scrollHeight);
    };
    Kt(() => l.value, (c) => {
      hs(() => {
        pi();
      });
    }, { deep: !0 }), Kt(F, (c, p) => {
      c === "connected" && p !== "connected" && setTimeout(Ee, 100);
    }), Kt(() => l.value.length, (c, p) => {
      c > 0 && p === 0 && setTimeout(Ee, 100);
    });
    let Jo = null;
    Kt(() => l.value, (c) => {
      const p = c[c.length - 1];
      !pl(p) || p === Jo || (Jo = p, pu(p));
    }, { deep: !0 });
    const du = async () => {
      await we() && await Ts();
    }, Qo = re(!1), gi = re(0), _r = re(""), nn = re(0), sn = re(!1), vt = re({}), wt = re(!1), bt = re({}), zn = re(!1), Ss = re(null), ea = re("Start Chat"), qn = re(!1), Ct = re(null);
    ue(() => {
      var p;
      const c = l.value[l.value.length - 1];
      return ((p = c == null ? void 0 : c.attributes) == null ? void 0 : p.request_rating) || !1;
    });
    const Es = ue(() => {
      var p;
      if (!((p = window.__INITIAL_DATA__) != null && p.workflow))
        return !1;
      const c = l.value.find((u) => u.message_type === "rating");
      return (c == null ? void 0 : c.isSubmitted) === !0;
    }), Hn = ue(
      () => Qi(R.value.human_agent_profile_pic)
    ), pu = async (c) => {
      var p, u, V, oe, Q;
      if (pl(c)) {
        try {
          if (c.session_id && B.value && n.value) {
            const Ne = new URL(`${ri.API_URL}/widgets/${n.value}/end-chat`);
            Ne.searchParams.append("session_id", c.session_id), (p = c.attributes) != null && p.end_chat_reason && Ne.searchParams.append("reason", c.attributes.end_chat_reason), (u = c.attributes) != null && u.end_chat_description && Ne.searchParams.append("description", c.attributes.end_chat_description);
            const Ve = await fetch(Ne, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${B.value}`,
                "Content-Type": "application/json"
              }
            });
            if (Ve.ok) {
              const Le = await Ve.json();
              console.info(`✓ Chat session closed on backend: ${Le.session_id}`);
            } else
              console.warn(`Failed to close session on backend: ${Ve.status}`);
          }
        } catch (Ne) {
          console.error("Error calling end-chat API:", Ne);
        }
        if ((V = c.attributes) != null && V.end_chat && ((oe = c.attributes) != null && oe.request_rating)) {
          const Ne = c.agent_name || ((Q = R.value) == null ? void 0 : Q.human_agent_name) || i.value || "our agent";
          l.value.push({
            message: `Rate the chat session that you had with ${Ne}`,
            message_type: "rating",
            created_at: (/* @__PURE__ */ new Date()).toISOString(),
            session_id: c.session_id,
            agent_name: Ne,
            showFeedback: !1
          }), Qe.value = c.session_id;
        }
      }
    }, gu = (c) => {
      sn.value || (nn.value = c);
    }, mu = () => {
      if (!sn.value) {
        const c = l.value[l.value.length - 1];
        nn.value = (c == null ? void 0 : c.selectedRating) || 0;
      }
    }, _u = async (c) => {
      if (!sn.value) {
        nn.value = c;
        const p = l.value[l.value.length - 1];
        p && p.message_type === "rating" && (p.showFeedback = !0, p.selectedRating = c);
      }
    }, yu = async (c, p, u = null) => {
      try {
        sn.value = !0, await Y(p, u);
        const V = l.value.find((oe) => oe.message_type === "rating");
        V && (V.isSubmitted = !0, V.finalRating = p, V.finalFeedback = u);
      } catch (V) {
        console.error("Failed to submit rating:", V);
      } finally {
        sn.value = !1;
      }
    }, vu = (c) => {
      const p = {};
      for (const u of c.fields) {
        const V = vt.value[u.name], oe = yr(u, V);
        oe && (p[u.name] = oe);
      }
      return bt.value = p, Object.keys(p).length === 0;
    }, bu = async (c) => {
      if (!(wt.value || !vu(c)))
        try {
          wt.value = !0, await Se(vt.value);
          const u = l.value.findIndex(
            (V) => V.message_type === "form" && (!V.isSubmitted || V.isSubmitted === !1)
          );
          u !== -1 && l.value.splice(u, 1), vt.value = {}, bt.value = {};
        } catch (u) {
          console.error("Failed to submit form:", u);
        } finally {
          wt.value = !1;
        }
    }, Ft = (c, p) => {
      var u, V;
      if (vt.value[c] = p, p && p.toString().trim() !== "") {
        let oe = null;
        if ((u = Ct.value) != null && u.fields && (oe = Ct.value.fields.find((Q) => Q.name === c)), !oe && ((V = Be.value) != null && V.fields) && (oe = Be.value.fields.find((Q) => Q.name === c)), oe) {
          const Q = yr(oe, p);
          Q ? (bt.value[c] = Q, console.log(`Validation error for ${c}:`, Q)) : delete bt.value[c];
        }
      } else
        delete bt.value[c], console.log(`Cleared error for ${c}`);
    }, wu = (c) => {
      const p = c.replace(/\D/g, "");
      return p.length >= 7 && p.length <= 15;
    }, yr = (c, p) => {
      if (c.required && (!p || p.toString().trim() === ""))
        return `${c.label} is required`;
      if (!p || p.toString().trim() === "")
        return null;
      if (c.type === "email" && !Ns(p))
        return "Please enter a valid email address";
      if (c.type === "tel" && !wu(p))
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
    }, ku = async () => {
      if (!(wt.value || !Ct.value))
        try {
          wt.value = !0, bt.value = {};
          let c = !1;
          for (const p of Ct.value.fields || []) {
            const u = vt.value[p.name], V = yr(p, u);
            V && (bt.value[p.name] = V, c = !0, console.log(`Validation error for field ${p.name}:`, V));
          }
          if (c) {
            wt.value = !1, console.log("Validation failed, not submitting");
            return;
          }
          await Se(vt.value), qn.value = !1, Ct.value = null, vt.value = {};
        } catch (c) {
          console.error("Failed to submit full screen form:", c);
        } finally {
          wt.value = !1, console.log("Full screen form submission completed");
        }
    }, xu = (c, p) => {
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
    }, Au = (c) => {
      if (!c) return "";
      let p = c.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "");
      const u = [];
      return p = p.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (V, oe, Q) => {
        const Ne = `__MARKDOWN_LINK_${u.length}__`;
        return console.log("Found markdown link:", V, "-> placeholder:", Ne), u.push(V), Ne;
      }), console.log("After replacing markdown links with placeholders:", p), console.log("Markdown links array:", u), p = p.replace(/https?:\/\/[^\s\)]+/g, "[link removed]"), console.log("After removing standalone URLs:", p), u.forEach((V, oe) => {
        p = p.replace(`__MARKDOWN_LINK_${oe}__`, V), console.log(`Restored markdown link ${oe}:`, V);
      }), p = p.replace(/\n\s*\n\s*\n/g, `

`).trim(), p;
    }, ta = re(!1);
    re(!1);
    const na = ue(() => {
      var c;
      return !!((c = R.value) != null && c.human_agent_name);
    }), Tu = ue(() => se.value && na.value && Dt.value.length < Sl), Su = async () => {
      try {
        zn.value = !1, Ss.value = null, await Re();
      } catch (c) {
        console.error("Failed to proceed workflow:", c);
      }
    }, vr = async (c) => {
      try {
        if (!c.userInputValue || !c.userInputValue.trim())
          return;
        const p = c.userInputValue.trim();
        c.isSubmitted = !0, c.submittedValue = p, await G(p, ot.value);
      } catch (p) {
        console.error("Failed to submit user input:", p), c.isSubmitted = !1, c.submittedValue = null;
      }
    }, br = async () => {
      var c, p, u;
      try {
        let V = 0;
        const oe = 50;
        for (; !((c = window.__INITIAL_DATA__) != null && c.widgetId) && V < oe; )
          await new Promise((Ne) => setTimeout(Ne, 100)), V++;
        return (p = window.__INITIAL_DATA__) != null && p.widgetId ? (fe(window.__INITIAL_DATA__.widgetId), await Ts() ? ((u = window.__INITIAL_DATA__) != null && u.workflow && Ie.value && await Ke(), !0) : (F.value = "connected", !1)) : (console.error("Widget data not available after waiting"), !1);
      } catch (V) {
        return console.error("Failed to initialize widget:", V), !1;
      }
    };
    window.addEventListener("message", (c) => {
      c.source === window.parent && (!c.data || typeof c.data.type != "string" || (c.data.type === "SCROLL_TO_BOTTOM" && pi(), c.data.type === "TOKEN_RECEIVED" && localStorage.setItem(qs, c.data.token), c.data.type === "WIDGET_VISIBILITY" && (ha.value = !!c.data.open), c.data.type === "WIDGET_DISPLAY" && (Tr.value = {
        mode: c.data.mode,
        width: c.data.width,
        height: c.data.height,
        hotkey: c.data.hotkey
      }), c.data.type === "PREFILL_MESSAGE" && typeof c.data.text == "string" && (ye.value = c.data.text.slice(0, 2e3), hs(() => {
        const p = document.querySelector(
          ".message-input input, .welcome-message-field"
        );
        p == null || p.focus();
      }))));
    });
    const Eu = () => {
      j(async () => {
        await Ts();
      }), _e((c) => {
        var p;
        if (ea.value = c.button_text || "Start Chat", c.type === "landing_page")
          Ss.value = c.landing_page_data, zn.value = !0, qn.value = !1;
        else if (c.type === "form" || c.type === "display_form")
          if (((p = c.form_data) == null ? void 0 : p.form_full_screen) === !0)
            Ct.value = c.form_data, qn.value = !0, zn.value = !1;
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
            ) === -1 && l.value.push(u), zn.value = !1, qn.value = !1;
          }
        else
          zn.value = !1, qn.value = !1;
      }), Ye((c) => {
        console.log("Workflow proceeded:", c);
      });
    }, Cu = async () => {
      try {
        await br(), await Ke();
      } catch (c) {
        throw console.error("Failed to start new conversation:", c), c;
      }
    }, sa = ue(
      () => {
        var c;
        return s.value.allow_new_chat === !0 && l.value.length > 0 && !((c = R.value) != null && c.human_agent_name) && !Wn.value;
      }
    ), ns = re(!1), En = re(!1);
    let mi = null;
    const _i = () => {
      En.value = !1, mi && (clearTimeout(mi), mi = null);
    }, ia = () => {
      if (!ns.value) {
        if (!En.value) {
          En.value = !0, mi = setTimeout(_i, 8e3);
          return;
        }
        _i(), Ru();
      }
    }, Ru = async () => {
      if (!ns.value) {
        ns.value = !0;
        try {
          await Pe(), R.value = {}, ye.value = "", Dt.value = [], await br();
        } catch (c) {
          console.error("Failed to start a new chat:", c);
        } finally {
          ns.value = !1;
        }
      }
    }, Iu = async () => {
      Es.value = !1, l.value = [], R.value = {}, await Cu();
    };
    lr(async () => {
      await br(), Eu(), yt(), document.addEventListener("click", L), (() => {
        const p = l.value.length > 0, u = F.value === "connected", V = document.querySelector('input[type="text"], textarea') !== null;
        return p || u || V;
      })() && setTimeout(Ee, 100);
    }), ai(() => {
      ut(), window.removeEventListener("message", (c) => {
        c.data.type === "SCROLL_TO_BOTTOM" && pi();
      }), document.removeEventListener("click", L), ft && (ft.disconnect(), ft = null), yt.timeoutId && (clearTimeout(yt.timeoutId), yt.timeoutId = null), le(), T();
    });
    const ss = ue(() => s.value.chat_style === "AURORA"), Ut = ue(() => s.value.chat_style === "ASK_ANYTHING" || ss.value), ra = ue(() => s.value.customization_metadata), yi = ue(() => {
      var p;
      const c = (p = ra.value) == null ? void 0 : p.avatar_style;
      return c === "orb" ? !0 : c === "photo" ? !1 : ss.value && !s.value.photo_url;
    }), Cs = ue(() => {
      var c;
      return Hp(i.value || "", (c = ra.value) == null ? void 0 : c.orb_variant);
    }), Lu = {
      GLASS: "theme-glass",
      TERMINAL: "theme-terminal",
      PLAYFUL: "theme-playful",
      CALM_MINT: "theme-calm",
      SUNRISE: "theme-sunrise"
    }, Ou = ue(() => Lu[s.value.chat_style] || ""), Nu = ue(() => cm(s.value.chat_style, {
      chat_background_color: s.value.chat_background_color,
      chat_text_color: s.value.chat_text_color,
      accent_color: s.value.accent_color,
      font_family: s.value.font_family
    })), wr = ue(
      () => Array.isArray(s.value.quick_actions) ? s.value.quick_actions.filter((c) => !!c && c.trim().length > 0) : []
    ), oa = ue(() => (s.value.welcome_message || "").trim()), aa = ue(
      () => !Ut.value && l.value.length === 0 && !_.value && !Wn.value
    ), Pu = ue(
      () => aa.value && oa.value.length > 0
    ), Mu = ue(
      () => aa.value && !Es.value && wr.value.length > 0
    ), vi = ue(() => s.value.show_citations === !0), la = ue(() => Wp(s.value.show_ai_disclaimer, na.value)), Du = (c) => /^[0-9a-f]{16,}$/i.test(c) || /^[0-9a-f-]{32,}$/i.test(c), kr = (c) => {
      const p = (c || "").trim().toLowerCase();
      return !p || p === "unknown" ? "Knowledge base" : p.charAt(0).toUpperCase() + p.slice(1);
    }, xr = (c) => {
      let p = ((c == null ? void 0 : c.name) || "").trim();
      return !p || (p = p.replace(/^[0-9a-f]{16,}[_-]/i, "").replace(/\.(pdf|txt|md|html?|docx?|csv|json)$/i, ""), !p || Du(p)) ? kr(c == null ? void 0 : c.type) : p;
    }, ca = (c) => {
      const p = xr(c), u = kr(c == null ? void 0 : c.type);
      return p === u ? u : `${p} · ${u}`;
    }, Ar = ue(() => s.value.collect_email === !0 && !Ut.value), ua = re(!1), Cn = re(""), Rs = re(!1), Wn = ue(() => !M.value && Ar.value && !ua.value), fa = async () => {
      const c = ot.value.trim();
      if (!c) {
        Cn.value = "Please enter your email address.";
        return;
      }
      if (!Ns(c)) {
        Cn.value = "Please enter a valid email address.";
        return;
      }
      Cn.value = "", Rs.value = !0;
      try {
        await Ts(), ua.value = !0;
      } catch {
        Cn.value = "Something went wrong. Please try again.";
      } finally {
        Rs.value = !1;
      }
    }, Tr = re(null), ha = re(!0), Sr = { mode: "floating", width: 400, height: 560 }, bi = ue(
      () => {
        var c;
        return Tr.value || ((c = s.value.customization_metadata) == null ? void 0 : c.widget_display) || null;
      }
    ), Fu = ue(() => {
      const c = bi.value;
      return c ? typeof c.mode == "string" && c.mode !== Sr.mode || typeof c.width == "number" && c.width !== Sr.width || typeof c.height == "number" && c.height !== Sr.height : !1;
    }), $u = ue(() => {
      var p;
      const c = {
        width: "100%",
        height: "100%",
        borderRadius: "var(--radius-lg)"
      };
      if (Fu.value) {
        const u = (p = bi.value) == null ? void 0 : p.mode;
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
    }), da = ue(() => Ut.value && l.value.length === 0), Bu = ["form", "user_input", "rating", "product", "shopify_output"], Uu = ue(
      () => l.value.some(
        (c) => Bu.includes(c.message_type) || Array.isArray(c.attachments) && c.attachments.length > 0
      )
    ), zu = ue(() => {
      var p, u;
      return Ut.value ? !0 : (((p = bi.value) == null ? void 0 : p.mode) === "ask-ai" || ((u = bi.value) == null ? void 0 : u.mode) === "search-bar") && !se.value;
    }), Er = ue(
      () => zu.value && Ue.value && !zn.value && !qn.value && !Wn.value && !Es.value && !Uu.value
    );
    Kt(Er, (c) => {
      window.parent.postMessage({ type: "WIDGET_SURFACE", palette: c }, "*");
    }, { immediate: !0 });
    const qu = ue(
      () => s.value.welcome_subtitle || `Ask a question — ${i.value || "the assistant"} answers from what it knows.`
    ), Hu = ue(() => {
      var c;
      return ((c = Tr.value) == null ? void 0 : c.hotkey) !== !1;
    });
    return (c, p) => P.value && ne.value ? (k(), A("div", fm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: ht
      }, "×"),
      p[20] || (p[20] = Dr('<div class="widget-unavailable-card" data-v-e78b0942><div class="widget-unavailable-icon-wrapper" data-v-e78b0942><svg class="widget-unavailable-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-e78b0942><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-e78b0942></path><path d="M9 12l2 2 4-4" data-v-e78b0942></path></svg></div><h2 class="widget-unavailable-title" data-v-e78b0942>Chat Unavailable</h2><p class="widget-unavailable-message" data-v-e78b0942> This chat widget is not currently configured. Please contact the website administrator to enable chat support. </p><div class="widget-unavailable-footer" data-v-e78b0942><a class="cm-powered-link" href="https://chat.growmiq.io/" target="_blank" rel="noopener" data-v-e78b0942><span class="cm-powered-prefix" data-v-e78b0942>Powered by </span><strong class="cm-brand" data-v-e78b0942>Growmiq mini</strong></a></div></div>', 1))
    ])) : P.value ? (k(), A("div", hm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: ht
      }, "×"),
      y("div", dm, [
        p[21] || (p[21] = Dr('<div class="auth-error-header" data-v-e78b0942><svg class="auth-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-e78b0942><circle cx="12" cy="12" r="10" data-v-e78b0942></circle><line x1="12" y1="8" x2="12" y2="12" data-v-e78b0942></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-e78b0942></line></svg><h2 data-v-e78b0942>Authentication Error</h2></div>', 1)),
        y("p", pm, ee($.value), 1),
        y("button", {
          class: "auth-error-refresh-btn",
          onClick: p[0] || (p[0] = () => c.window.location.reload())
        }, " Refresh Page ")
      ])
    ])) : n.value && !P.value ? (k(), A("div", {
      key: 2,
      class: De(["chat-container cm-surface", [{ collapsed: !Ue.value, "ask-anything-style": Ut.value, aurora: ss.value }, Ou.value]]),
      style: be({ ...E(mr), ...$u.value, ...Nu.value })
    }, [
      O.value ? (k(), A("div", gm, p[22] || (p[22] = [
        Dr('<div class="loading-spinner" data-v-e78b0942><div class="dot" data-v-e78b0942></div><div class="dot" data-v-e78b0942></div><div class="dot" data-v-e78b0942></div></div><div class="loading-text" data-v-e78b0942>Initializing chat...</div>', 2)
      ]))) : te("", !0),
      !O.value && E(F) !== "connected" ? (k(), A("div", {
        key: 1,
        class: De(["connection-status", E(F)])
      }, [
        E(F) === "connecting" ? (k(), A("div", mm, p[23] || (p[23] = [
          mn(" Connecting to chat service... ", -1),
          y("div", { class: "loading-dots" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : E(F) === "failed" ? (k(), A("div", _m, [
          p[24] || (p[24] = mn(" Connection failed. ", -1)),
          y("button", {
            onClick: du,
            class: "reconnect-button"
          }, " Click here to reconnect ")
        ])) : te("", !0)
      ], 2)) : te("", !0),
      E(w) ? (k(), A("div", {
        key: 2,
        class: "error-alert",
        style: be(E(et))
      }, ee(E(f)), 5)) : te("", !0),
      Er.value ? (k(), Tc(Up, {
        key: 3,
        messages: E(l),
        draft: ye.value,
        "agent-name": E(i),
        suggestions: wr.value,
        "welcome-title": E(s).welcome_title,
        "welcome-subtitle": qu.value,
        placeholder: U.value,
        "input-enabled": b.value,
        loading: E(d),
        "show-citations": vi.value,
        disclaimer: la.value ? E(gl) : "",
        active: ha.value,
        hotkey: Hu.value,
        "can-start-new-chat": sa.value,
        "starting-new-chat": ns.value,
        "new-chat-armed": En.value,
        onNewChat: ia,
        onCancelNewChat: _i,
        "citation-label": xr,
        "citation-tooltip": ca,
        "display-text": E(it),
        "is-streaming": E(ke),
        "onUpdate:draft": p[1] || (p[1] = (u) => ye.value = u),
        onSend: Z,
        onAsk: Xe,
        onClose: ht
      }, null, 8, ["messages", "draft", "agent-name", "suggestions", "welcome-title", "welcome-subtitle", "placeholder", "input-enabled", "loading", "show-citations", "disclaimer", "active", "hotkey", "can-start-new-chat", "starting-new-chat", "new-chat-armed", "display-text", "is-streaming"])) : da.value ? (k(), A("div", {
        key: 4,
        class: De(["welcome-message-section", { aurora: ss.value }]),
        style: be(E(Ae))
      }, [
        y("div", ym, [
          y("div", vm, [
            yi.value ? (k(), A("div", {
              key: 0,
              class: "welcome-orb",
              style: be(Cs.value)
            }, null, 4)) : E(pt) ? (k(), A("img", {
              key: 1,
              src: E(pt),
              alt: E(i),
              class: "welcome-avatar"
            }, null, 8, bm)) : te("", !0),
            y("h1", wm, ee(E(s).welcome_title || `Welcome to ${E(i)}`), 1),
            y("p", km, ee(E(s).welcome_subtitle || "I'm here to help you with anything you need. What can I assist you with today?"), 1)
          ])
        ]),
        y("div", xm, [
          !E(M) && !Ie.value && Ar.value ? (k(), A("div", Am, [
            Rn(y("input", {
              "onUpdate:modelValue": p[2] || (p[2] = (u) => ot.value = u),
              type: "email",
              placeholder: "Enter your email address",
              disabled: E(d) || E(F) !== "connected",
              class: De([{
                invalid: ot.value.trim() && !E(Ns)(ot.value.trim()),
                disabled: E(F) !== "connected"
              }, "welcome-email-input"])
            }, null, 10, Tm), [
              [Gn, ot.value]
            ])
          ])) : te("", !0),
          y("div", Sm, [
            Rn(y("input", {
              "onUpdate:modelValue": p[3] || (p[3] = (u) => ye.value = u),
              type: "text",
              placeholder: U.value,
              onKeypress: Zo,
              onInput: _t,
              onChange: _t,
              disabled: !b.value,
              class: De([{ disabled: !b.value }, "welcome-message-field"])
            }, null, 42, Em), [
              [Gn, ye.value]
            ]),
            y("button", {
              class: De(["welcome-send-button", { "aurora-send": ss.value }]),
              style: be(E(tt)),
              onClick: Z,
              disabled: !ye.value.trim() || !b.value
            }, [
              ss.value ? (k(), A("svg", Rm, p[25] || (p[25] = [
                y("path", {
                  d: "M12 19V5M12 5L5 12M12 5L19 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ]))) : (k(), A("svg", Im, p[26] || (p[26] = [
                y("path", {
                  d: "M5 12L3 21L21 12L3 3L5 12ZM5 12L13 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ])))
            ], 14, Cm)
          ])
        ]),
        y("div", {
          class: "powered-by-welcome",
          style: be(E(nt))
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
      zn.value && Ss.value ? (k(), A("div", {
        key: 5,
        class: "landing-page-fullscreen",
        style: be(E(Ae))
      }, [
        y("div", Lm, [
          y("div", Om, [
            y("h2", Nm, ee(Ss.value.heading), 1),
            y("div", Pm, ee(Ss.value.content), 1)
          ]),
          y("div", Mm, [
            y("button", {
              class: "landing-page-button",
              onClick: Su
            }, ee(ea.value), 1)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: be(E(nt))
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
      ], 4)) : qn.value && Ct.value ? (k(), A("div", {
        key: 6,
        class: "form-fullscreen",
        style: be(E(Ae))
      }, [
        y("div", Dm, [
          Ct.value.title || Ct.value.description ? (k(), A("div", Fm, [
            Ct.value.title ? (k(), A("h2", $m, ee(Ct.value.title), 1)) : te("", !0),
            Ct.value.description ? (k(), A("p", Bm, ee(Ct.value.description), 1)) : te("", !0)
          ])) : te("", !0),
          y("div", Um, [
            (k(!0), A(Fe, null, kt(Ct.value.fields, (u) => {
              var V, oe;
              return k(), A("div", {
                key: u.name,
                class: "form-field"
              }, [
                y("label", {
                  for: `fullscreen-form-${u.name}`,
                  class: "field-label"
                }, [
                  mn(ee(u.label) + " ", 1),
                  u.required ? (k(), A("span", qm, "*")) : te("", !0)
                ], 8, zm),
                u.type === "text" || u.type === "email" || u.type === "tel" ? (k(), A("input", {
                  key: 0,
                  id: `fullscreen-form-${u.name}`,
                  type: u.type,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (Q) => Ft(u.name, Q.target.value),
                  onBlur: (Q) => Ft(u.name, Q.target.value),
                  class: De(["form-input", { error: bt.value[u.name] }]),
                  autocomplete: u.type === "email" ? "email" : u.type === "tel" ? "tel" : "off",
                  inputmode: u.type === "tel" ? "tel" : u.type === "email" ? "email" : "text"
                }, null, 42, Hm)) : u.type === "number" ? (k(), A("input", {
                  key: 1,
                  id: `fullscreen-form-${u.name}`,
                  type: "number",
                  placeholder: u.placeholder || "",
                  required: u.required,
                  min: u.minLength,
                  max: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (Q) => Ft(u.name, Q.target.value),
                  class: De(["form-input", { error: bt.value[u.name] }])
                }, null, 42, Wm)) : u.type === "textarea" ? (k(), A("textarea", {
                  key: 2,
                  id: `fullscreen-form-${u.name}`,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (Q) => Ft(u.name, Q.target.value),
                  class: De(["form-textarea", { error: bt.value[u.name] }]),
                  rows: "4"
                }, null, 42, jm)) : u.type === "select" ? (k(), A("select", {
                  key: 3,
                  id: `fullscreen-form-${u.name}`,
                  required: u.required,
                  value: vt.value[u.name] || "",
                  onChange: (Q) => Ft(u.name, Q.target.value),
                  class: De(["form-select", { error: bt.value[u.name] }])
                }, [
                  y("option", Km, ee(u.placeholder || "Please select..."), 1),
                  (k(!0), A(Fe, null, kt((Array.isArray(u.options) ? u.options : ((V = u.options) == null ? void 0 : V.split(`
`)) || []).filter((Q) => Q.trim()), (Q) => (k(), A("option", {
                    key: Q,
                    value: Q.trim()
                  }, ee(Q.trim()), 9, Gm))), 128))
                ], 42, Vm)) : u.type === "checkbox" ? (k(), A("label", Ym, [
                  y("input", {
                    id: `fullscreen-form-${u.name}`,
                    type: "checkbox",
                    required: u.required,
                    checked: vt.value[u.name] || !1,
                    onChange: (Q) => Ft(u.name, Q.target.checked),
                    class: "form-checkbox"
                  }, null, 40, Xm),
                  y("span", Zm, ee(u.label), 1)
                ])) : u.type === "radio" ? (k(), A("div", Jm, [
                  (k(!0), A(Fe, null, kt((Array.isArray(u.options) ? u.options : ((oe = u.options) == null ? void 0 : oe.split(`
`)) || []).filter((Q) => Q.trim()), (Q) => (k(), A("label", {
                    key: Q,
                    class: "radio-field"
                  }, [
                    y("input", {
                      type: "radio",
                      name: `fullscreen-form-${u.name}`,
                      value: Q.trim(),
                      required: u.required,
                      checked: vt.value[u.name] === Q.trim(),
                      onChange: (Ne) => Ft(u.name, Q.trim()),
                      class: "form-radio"
                    }, null, 40, Qm),
                    y("span", e_, ee(Q.trim()), 1)
                  ]))), 128))
                ])) : te("", !0),
                bt.value[u.name] ? (k(), A("div", t_, ee(bt.value[u.name]), 1)) : te("", !0)
              ]);
            }), 128))
          ]),
          y("div", n_, [
            y("button", {
              onClick: p[4] || (p[4] = () => {
                console.log("Submit button clicked!"), ku();
              }),
              disabled: wt.value,
              class: "submit-form-button",
              style: be(E(tt))
            }, [
              wt.value ? (k(), A("span", i_, p[29] || (p[29] = [
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1)
              ]))) : (k(), A("span", r_, ee(Ct.value.submit_button_text || "Submit"), 1))
            ], 12, s_)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: be(E(nt))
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
      ], 4)) : !da.value && Ue.value && !Er.value ? (k(), A("div", {
        key: 7,
        class: De(["chat-panel", { "ask-anything-chat": Ut.value }]),
        style: be(E(Ae))
      }, [
        Ut.value ? te("", !0) : (k(), A("div", {
          key: 0,
          class: "chat-header",
          style: be(E(Ge))
        }, [
          y("div", {
            class: "cm-header-sheen",
            style: be({ background: "linear-gradient(90deg, transparent, " + (E(s).accent_color || "#C9F24E") + ", transparent)" })
          }, null, 4),
          y("div", o_, [
            !Hn.value && (yi.value || !E(pt)) ? (k(), A("div", {
              key: 0,
              class: "header-orb",
              style: be(Cs.value)
            }, null, 4)) : Hn.value || E(pt) ? (k(), A("img", {
              key: 1,
              src: Hn.value || E(pt),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, a_)) : te("", !0),
            y("div", l_, [
              y("h3", {
                style: be(E(nt))
              }, ee(E(R).human_agent_name || E(i)), 5),
              p[31] || (p[31] = y("div", { class: "status" }, [
                y("span", { class: "status-indicator online" }),
                y("span", { class: "status-text cm-presence" }, "Online · replies instantly")
              ], -1))
            ])
          ]),
          y("div", c_, [
            H.value ? (k(), A("button", {
              key: 0,
              type: "button",
              class: De(["header-call", { active: X.value }]),
              style: be(E(nt)),
              title: X.value ? "End voice call" : "Start voice call",
              "aria-label": X.value ? "End voice call" : "Start voice call",
              onClick: di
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
            ]), 14, u_)) : te("", !0),
            sa.value ? (k(), A("button", {
              key: 1,
              type: "button",
              class: De(["header-new-chat", { armed: En.value }]),
              style: be(E(nt)),
              disabled: ns.value,
              title: En.value ? "This ends the current chat — click again to confirm" : "Start a new chat",
              "aria-label": En.value ? "Confirm starting a new chat" : "Start a new chat",
              onClick: ia,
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
              En.value ? (k(), A("span", h_, "Click again to start a new chat")) : te("", !0)
            ], 46, f_)) : te("", !0),
            y("button", {
              type: "button",
              class: "header-minimize",
              style: be(E(nt)),
              title: "Minimize",
              "aria-label": "Minimize chat",
              onClick: ht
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
        X.value ? (k(), A("div", {
          key: 1,
          class: "voice-call-strip",
          style: be(E(nt))
        }, [
          p[35] || (p[35] = y("span", { class: "voice-pulse" }, null, -1)),
          y("div", null, [
            y("strong", null, ee(J.value), 1),
            ce.value ? (k(), A("small", d_, ee(ce.value), 1)) : te("", !0)
          ]),
          y("button", {
            type: "button",
            onClick: ut,
            "aria-label": "End voice call"
          }, "End")
        ], 4)) : te("", !0),
        Ut.value ? (k(), A("div", {
          key: 2,
          class: "ask-anything-top",
          style: be(E(Ge))
        }, [
          y("div", p_, [
            Hn.value || E(pt) ? (k(), A("img", {
              key: 0,
              src: Hn.value || E(pt),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, g_)) : te("", !0),
            y("div", m_, [
              y("h3", {
                style: be(E(nt))
              }, ee(E(i)), 5),
              y("p", {
                class: "ask-anything-subtitle",
                style: be(E(nt))
              }, ee(E(s).welcome_subtitle || "Ask me anything. I'm here to help."), 5)
            ])
          ])
        ], 4)) : te("", !0),
        E(_) ? (k(), A("div", __, p[36] || (p[36] = [
          y("div", { class: "loading-spinner" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : te("", !0),
        Wn.value ? (k(), A("div", {
          key: 4,
          class: "cm-email-gate",
          style: be(E(Ae))
        }, [
          y("div", {
            class: "cm-email-gate-orb",
            style: be(Cs.value)
          }, null, 4),
          y("h3", y_, ee(E(s).welcome_title || "Before we start"), 1),
          p[37] || (p[37] = y("p", { class: "cm-email-gate-text" }, "Enter your email and we'll continue the chat.", -1)),
          Rn(y("input", {
            "onUpdate:modelValue": p[5] || (p[5] = (u) => ot.value = u),
            type: "email",
            inputmode: "email",
            autocomplete: "email",
            placeholder: "you@example.com",
            class: De(["cm-email-gate-input", { invalid: !!Cn.value }]),
            disabled: Rs.value,
            onKeyup: Pi(fa, ["enter"]),
            onInput: p[6] || (p[6] = (u) => Cn.value = "")
          }, null, 42, v_), [
            [Gn, ot.value]
          ]),
          Cn.value ? (k(), A("p", b_, ee(Cn.value), 1)) : te("", !0),
          y("button", {
            type: "button",
            class: "cm-email-gate-btn",
            style: be(E(tt)),
            disabled: Rs.value,
            onClick: fa
          }, ee(Rs.value ? "Please wait…" : "Continue to chat"), 13, w_)
        ], 4)) : te("", !0),
        Rn(y("div", {
          class: "chat-messages",
          ref_key: "messagesContainer",
          ref: ve
        }, [
          Pu.value ? (k(), A("div", k_, [
            y("div", x_, [
              yi.value || !E(pt) ? (k(), A("div", {
                key: 0,
                class: "cm-welcome-orb",
                style: be(Cs.value)
              }, null, 4)) : (k(), A("img", {
                key: 1,
                src: E(pt),
                alt: E(i),
                class: "cm-welcome-avatar"
              }, null, 8, A_)),
              y("div", {
                class: "message-bubble cm-welcome-bubble",
                style: be(E(Me))
              }, ee(oa.value), 5)
            ])
          ])) : te("", !0),
          (k(!0), A(Fe, null, kt(E(l), (u, V) => {
            var oe, Q, Ne, Ve, Le, jn, pn, is, ga, ma, _a, ya, va, ba, wa, ka, xa, Aa, Ta;
            return k(), A("div", {
              key: V,
              class: De([
                "message",
                u.message_type === "bot" || u.message_type === "agent" ? "agent-message" : u.message_type === "system" ? "system-message" : u.message_type === "rating" ? "rating-message" : u.message_type === "form" ? "form-message" : u.message_type === "product" || u.shopify_output ? "product-message" : "user-message"
              ])
            }, [
              u.message_type === "bot" || u.message_type === "agent" ? (k(), A("div", T_, [
                Hn.value ? (k(), A("img", {
                  key: 0,
                  src: Hn.value,
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, S_)) : !yi.value && E(pt) ? (k(), A("img", {
                  key: 1,
                  src: E(pt),
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, E_)) : (k(), A("div", {
                  key: 2,
                  class: "cm-msg-avatar-orb",
                  style: be(Cs.value)
                }, null, 4))
              ])) : te("", !0),
              y("div", C_, [
                y("div", {
                  class: "message-bubble",
                  style: be(u.message_type === "system" || u.message_type === "rating" || u.message_type === "form" || u.message_type === "product" || u.shopify_output ? {} : u.message_type === "user" ? E(tt) : E(Me))
                }, [
                  u.message_type === "rating" ? (k(), A("div", R_, [
                    y("p", I_, "Rate the chat session that you had with " + ee(u.agent_name || E(R).human_agent_name || E(i) || "our agent"), 1),
                    y("div", {
                      class: De(["star-rating", { submitted: sn.value || u.isSubmitted }])
                    }, [
                      (k(), A(Fe, null, kt(5, (I) => y("button", {
                        key: I,
                        class: De(["star-button", {
                          warning: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) <= 3,
                          success: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating) > 3,
                          selected: I <= (u.isSubmitted ? u.finalRating : nn.value || u.selectedRating)
                        }]),
                        onMouseover: (Jt) => !u.isSubmitted && gu(I),
                        onMouseleave: (Jt) => !u.isSubmitted && mu,
                        onClick: (Jt) => !u.isSubmitted && _u(I),
                        disabled: sn.value || u.isSubmitted
                      }, " ★ ", 42, L_)), 64))
                    ], 2),
                    u.showFeedback && !u.isSubmitted ? (k(), A("div", O_, [
                      y("div", N_, [
                        Rn(y("input", {
                          "onUpdate:modelValue": (I) => u.feedback = I,
                          placeholder: "Please share your feedback (optional)",
                          disabled: sn.value,
                          maxlength: "500",
                          class: "feedback-input"
                        }, null, 8, P_), [
                          [Gn, u.feedback]
                        ]),
                        y("div", M_, ee(((oe = u.feedback) == null ? void 0 : oe.length) || 0) + "/500", 1)
                      ]),
                      y("button", {
                        onClick: (I) => yu(u.session_id, nn.value, u.feedback),
                        disabled: sn.value || !nn.value,
                        class: "submit-rating-button",
                        style: be({ backgroundColor: E(s).accent_color || "var(--accent-solid)" })
                      }, ee(sn.value ? "Submitting..." : "Submit Rating"), 13, D_)
                    ])) : te("", !0),
                    u.isSubmitted && u.finalFeedback ? (k(), A("div", F_, [
                      y("div", $_, [
                        y("p", B_, ee(u.finalFeedback), 1)
                      ])
                    ])) : u.isSubmitted ? (k(), A("div", U_, " Thank you for your rating! ")) : te("", !0)
                  ])) : u.message_type === "form" ? (k(), A("div", z_, [
                    (Ne = (Q = u.attributes) == null ? void 0 : Q.form_data) != null && Ne.title || (Le = (Ve = u.attributes) == null ? void 0 : Ve.form_data) != null && Le.description ? (k(), A("div", q_, [
                      (pn = (jn = u.attributes) == null ? void 0 : jn.form_data) != null && pn.title ? (k(), A("h3", H_, ee(u.attributes.form_data.title), 1)) : te("", !0),
                      (ga = (is = u.attributes) == null ? void 0 : is.form_data) != null && ga.description ? (k(), A("p", W_, ee(u.attributes.form_data.description), 1)) : te("", !0)
                    ])) : te("", !0),
                    y("div", j_, [
                      (k(!0), A(Fe, null, kt((_a = (ma = u.attributes) == null ? void 0 : ma.form_data) == null ? void 0 : _a.fields, (I) => {
                        var Jt, Cr;
                        return k(), A("div", {
                          key: I.name,
                          class: "form-field"
                        }, [
                          y("label", {
                            for: `form-${I.name}`,
                            class: "field-label"
                          }, [
                            mn(ee(I.label) + " ", 1),
                            I.required ? (k(), A("span", K_, "*")) : te("", !0)
                          ], 8, V_),
                          I.type === "text" || I.type === "email" || I.type === "tel" ? (k(), A("input", {
                            key: 0,
                            id: `form-${I.name}`,
                            type: I.type,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: vt.value[I.name] || "",
                            onInput: (ze) => Ft(I.name, ze.target.value),
                            onBlur: (ze) => Ft(I.name, ze.target.value),
                            class: De(["form-input", { error: bt.value[I.name] }]),
                            disabled: wt.value,
                            autocomplete: I.type === "email" ? "email" : I.type === "tel" ? "tel" : "off",
                            inputmode: I.type === "tel" ? "tel" : I.type === "email" ? "email" : "text"
                          }, null, 42, G_)) : I.type === "number" ? (k(), A("input", {
                            key: 1,
                            id: `form-${I.name}`,
                            type: "number",
                            placeholder: I.placeholder || "",
                            required: I.required,
                            min: I.min,
                            max: I.max,
                            value: vt.value[I.name] || "",
                            onInput: (ze) => Ft(I.name, ze.target.value),
                            class: De(["form-input", { error: bt.value[I.name] }]),
                            disabled: wt.value
                          }, null, 42, Y_)) : I.type === "textarea" ? (k(), A("textarea", {
                            key: 2,
                            id: `form-${I.name}`,
                            placeholder: I.placeholder || "",
                            required: I.required,
                            minlength: I.minLength,
                            maxlength: I.maxLength,
                            value: vt.value[I.name] || "",
                            onInput: (ze) => Ft(I.name, ze.target.value),
                            class: De(["form-textarea", { error: bt.value[I.name] }]),
                            disabled: wt.value,
                            rows: "3"
                          }, null, 42, X_)) : I.type === "select" ? (k(), A("select", {
                            key: 3,
                            id: `form-${I.name}`,
                            required: I.required,
                            value: vt.value[I.name] || "",
                            onChange: (ze) => Ft(I.name, ze.target.value),
                            class: De(["form-select", { error: bt.value[I.name] }]),
                            disabled: wt.value
                          }, [
                            y("option", J_, ee(I.placeholder || "Select an option"), 1),
                            (k(!0), A(Fe, null, kt((Array.isArray(I.options) ? I.options : ((Jt = I.options) == null ? void 0 : Jt.split(`
`)) || []).filter((ze) => ze.trim()), (ze) => (k(), A("option", {
                              key: ze.trim(),
                              value: ze.trim()
                            }, ee(ze.trim()), 9, Q_))), 128))
                          ], 42, Z_)) : I.type === "checkbox" ? (k(), A("div", ey, [
                            y("input", {
                              id: `form-${I.name}`,
                              type: "checkbox",
                              checked: vt.value[I.name] || !1,
                              onChange: (ze) => Ft(I.name, ze.target.checked),
                              class: "form-checkbox",
                              disabled: wt.value
                            }, null, 40, ty),
                            y("label", {
                              for: `form-${I.name}`,
                              class: "checkbox-label"
                            }, ee(I.placeholder || I.label), 9, ny)
                          ])) : I.type === "radio" ? (k(), A("div", sy, [
                            (k(!0), A(Fe, null, kt((Array.isArray(I.options) ? I.options : ((Cr = I.options) == null ? void 0 : Cr.split(`
`)) || []).filter((ze) => ze.trim()), (ze) => (k(), A("div", {
                              key: ze.trim(),
                              class: "radio-option"
                            }, [
                              y("input", {
                                id: `form-${I.name}-${ze.trim()}`,
                                name: `form-${I.name}`,
                                type: "radio",
                                value: ze.trim(),
                                checked: vt.value[I.name] === ze.trim(),
                                onChange: (Av) => Ft(I.name, ze.trim()),
                                class: "form-radio",
                                disabled: wt.value
                              }, null, 40, iy),
                              y("label", {
                                for: `form-${I.name}-${ze.trim()}`,
                                class: "radio-label"
                              }, ee(ze.trim()), 9, ry)
                            ]))), 128))
                          ])) : te("", !0),
                          bt.value[I.name] ? (k(), A("div", oy, ee(bt.value[I.name]), 1)) : te("", !0)
                        ]);
                      }), 128))
                    ]),
                    y("div", ay, [
                      y("button", {
                        onClick: () => {
                          var I;
                          console.log("Regular form submit button clicked!"), bu((I = u.attributes) == null ? void 0 : I.form_data);
                        },
                        disabled: wt.value,
                        class: "form-submit-button",
                        style: be(E(tt))
                      }, ee(wt.value ? "Submitting..." : ((va = (ya = u.attributes) == null ? void 0 : ya.form_data) == null ? void 0 : va.submit_button_text) || "Submit"), 13, ly)
                    ])
                  ])) : u.message_type === "user_input" ? (k(), A("div", cy, [
                    (ba = u.attributes) != null && ba.prompt_message && u.attributes.prompt_message.trim() ? (k(), A("div", uy, ee(u.attributes.prompt_message), 1)) : te("", !0),
                    u.isSubmitted ? (k(), A("div", py, [
                      p[38] || (p[38] = y("strong", null, "Your input:", -1)),
                      mn(" " + ee(u.submittedValue) + " ", 1),
                      (wa = u.attributes) != null && wa.confirmation_message && u.attributes.confirmation_message.trim() ? (k(), A("div", gy, ee(u.attributes.confirmation_message), 1)) : te("", !0)
                    ])) : (k(), A("div", fy, [
                      Rn(y("textarea", {
                        "onUpdate:modelValue": (I) => u.userInputValue = I,
                        class: "user-input-textarea",
                        placeholder: "Type your message here...",
                        rows: "3",
                        onKeydown: [
                          Pi(Xn((I) => vr(u), ["ctrl"]), ["enter"]),
                          Pi(Xn((I) => vr(u), ["meta"]), ["enter"])
                        ]
                      }, null, 40, hy), [
                        [Gn, u.userInputValue]
                      ]),
                      y("button", {
                        class: "user-input-submit-button",
                        onClick: (I) => vr(u),
                        disabled: !u.userInputValue || !u.userInputValue.trim()
                      }, " Submit ", 8, dy)
                    ]))
                  ])) : u.shopify_output || u.message_type === "product" ? (k(), A("div", my, [
                    u.message ? (k(), A("div", {
                      key: 0,
                      innerHTML: E(Fi)(((xa = (ka = u.shopify_output) == null ? void 0 : ka.products) == null ? void 0 : xa.length) > 0 ? Au(u.message) : u.message),
                      class: "product-message-text"
                    }, null, 8, _y)) : te("", !0),
                    (Aa = u.shopify_output) != null && Aa.products && u.shopify_output.products.length > 0 ? (k(), A("div", yy, [
                      p[40] || (p[40] = y("h3", { class: "carousel-title" }, "Products", -1)),
                      y("div", vy, [
                        (k(!0), A(Fe, null, kt(u.shopify_output.products, (I) => {
                          var Jt;
                          return k(), A("div", {
                            key: I.id,
                            class: "product-card-compact carousel-item"
                          }, [
                            (Jt = I.image) != null && Jt.src ? (k(), A("div", by, [
                              y("img", {
                                src: I.image.src,
                                alt: I.title,
                                class: "product-thumbnail"
                              }, null, 8, wy)
                            ])) : te("", !0),
                            y("div", ky, [
                              y("div", xy, [
                                y("div", Ay, ee(I.title), 1),
                                I.variant_title && I.variant_title !== "Default Title" ? (k(), A("div", Ty, ee(I.variant_title), 1)) : te("", !0),
                                y("div", Sy, ee(I.price_formatted || E(a)(I.price, I.currency)), 1)
                              ]),
                              y("div", Ey, [
                                y("button", {
                                  class: "view-details-button-compact",
                                  onClick: (Cr) => {
                                    var ze;
                                    return xu(I, (ze = u.shopify_output) == null ? void 0 : ze.shop_domain);
                                  }
                                }, p[39] || (p[39] = [
                                  mn(" View product ", -1),
                                  y("span", { class: "external-link-icon" }, "↗", -1)
                                ]), 8, Cy)
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])) : !u.message && ((Ta = u.shopify_output) != null && Ta.products) && u.shopify_output.products.length === 0 ? (k(), A("div", Ry, p[41] || (p[41] = [
                      y("p", null, "No products found.", -1)
                    ]))) : !u.message && u.shopify_output && !u.shopify_output.products ? (k(), A("div", Iy, p[42] || (p[42] = [
                      y("p", null, "No products to display.", -1)
                    ]))) : te("", !0)
                  ])) : (k(), A(Fe, { key: 4 }, [
                    E(ke)(V) ? (k(), A("div", {
                      key: 0,
                      class: "message-streaming",
                      innerHTML: E(Fi)(E(it)(V, u.message))
                    }, null, 8, Ly)) : (k(), A("div", {
                      key: 1,
                      innerHTML: E(Fi)(u.message)
                    }, null, 8, Oy)),
                    u.attachments && u.attachments.length > 0 ? (k(), A("div", Ny, [
                      (k(!0), A(Fe, null, kt(u.attachments, (I) => (k(), A("div", {
                        key: I.id,
                        class: "attachment-item"
                      }, [
                        E(Ht)(I.content_type) ? (k(), A("div", Py, [
                          y("img", {
                            src: E(Zt)(I.file_url),
                            alt: I.filename,
                            class: "attachment-image",
                            onClick: Xn((Jt) => E(ts)({ url: I.file_url, filename: I.filename, type: I.content_type, file_url: E(Zt)(I.file_url), size: void 0 }), ["stop"]),
                            style: { cursor: "pointer" }
                          }, null, 8, My),
                          y("div", Dy, [
                            y("a", {
                              href: E(Zt)(I.file_url),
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
                              mn(" " + ee(I.filename) + " ", 1),
                              y("span", $y, "(" + ee(E(ys)(I.file_size)) + ")", 1)
                            ], 8, Fy)
                          ])
                        ])) : (k(), A("a", {
                          key: 1,
                          href: E(Zt)(I.file_url),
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
                          mn(" " + ee(I.filename) + " ", 1),
                          y("span", Uy, "(" + ee(E(ys)(I.file_size)) + ")", 1)
                        ], 8, By))
                      ]))), 128))
                    ])) : te("", !0)
                  ], 64))
                ], 4),
                vi.value && (u.message_type === "bot" || u.message_type === "agent") && u.sources && u.sources.length ? (k(), A("div", zy, [
                  p[45] || (p[45] = y("span", { class: "citation-label" }, "Sources", -1)),
                  (k(!0), A(Fe, null, kt(u.sources, (I, Jt) => (k(), A("span", {
                    key: Jt,
                    class: "citation-chip",
                    title: ca(I)
                  }, ee(xr(I)), 9, qy))), 128))
                ])) : te("", !0),
                y("div", Hy, [
                  u.message_type === "user" ? (k(), A("span", Wy, " You ")) : te("", !0)
                ])
              ])
            ], 2);
          }), 128)),
          E(d) ? (k(), A("div", {
            key: 1,
            class: De(["typing-indicator", { "reading-indicator": vi.value }])
          }, [
            vi.value ? (k(), A(Fe, { key: 0 }, [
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
              style: be(E(Me))
            }, p[48] || (p[48] = [
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1)
            ]), 4))
          ], 2)) : te("", !0)
        ], 512), [
          [Wh, !Wn.value]
        ]),
        Mu.value ? (k(), A("div", jy, [
          (k(!0), A(Fe, null, kt(wr.value, (u) => (k(), A("button", {
            key: u,
            type: "button",
            class: "cm-quick-action",
            disabled: !b.value,
            onClick: (V) => Xe(u)
          }, ee(u), 9, Vy))), 128))
        ])) : te("", !0),
        !Es.value && !Wn.value ? (k(), A("div", {
          key: 6,
          class: De(["chat-input", { "ask-anything-input": Ut.value }])
        }, [
          y("input", {
            ref_key: "fileInputRef",
            ref: _s,
            type: "file",
            accept: yv,
            multiple: "",
            style: { display: "none" },
            onChange: p[7] || (p[7] = //@ts-ignore
            (...u) => E(bs) && E(bs)(...u))
          }, null, 544),
          E(Dt).length > 0 ? (k(), A("div", Ky, [
            (k(!0), A(Fe, null, kt(E(Dt), (u, V) => (k(), A("div", {
              key: V,
              class: "file-preview-widget"
            }, [
              y("div", Gy, [
                E(ie)(u.type) ? (k(), A("img", {
                  key: 0,
                  src: E(vs)(u),
                  alt: u.filename,
                  class: "file-preview-image-widget",
                  onClick: Xn((oe) => E(ts)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, null, 8, Yy)) : (k(), A("div", {
                  key: 1,
                  class: "file-preview-icon-widget",
                  onClick: Xn((oe) => E(ts)(u), ["stop"]),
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
                ]), 8, Xy))
              ]),
              y("div", Zy, [
                y("div", Jy, ee(u.filename), 1),
                y("div", Qy, ee(E(ys)(u.size)), 1)
              ]),
              y("button", {
                type: "button",
                class: "file-preview-remove-widget",
                onClick: (oe) => E(fi)(V),
                title: "Remove file"
              }, " × ", 8, ev)
            ]))), 128))
          ])) : te("", !0),
          ta.value ? (k(), A("div", tv, p[50] || (p[50] = [
            y("div", { class: "upload-spinner-widget" }, null, -1),
            y("span", { class: "upload-text-widget" }, "Uploading files...", -1)
          ]))) : te("", !0),
          y("div", nv, [
            Rn(y("input", {
              "onUpdate:modelValue": p[8] || (p[8] = (u) => ye.value = u),
              type: "text",
              placeholder: U.value,
              onKeypress: Zo,
              onInput: _t,
              onChange: _t,
              onPaste: p[9] || (p[9] = //@ts-ignore
              (...u) => E(ks) && E(ks)(...u)),
              onDrop: p[10] || (p[10] = //@ts-ignore
              (...u) => E(es) && E(es)(...u)),
              onDragover: p[11] || (p[11] = //@ts-ignore
              (...u) => E(ws) && E(ws)(...u)),
              onDragleave: p[12] || (p[12] = //@ts-ignore
              (...u) => E(Wt) && E(Wt)(...u)),
              disabled: !b.value,
              class: De({ disabled: !b.value, "ask-anything-field": Ut.value })
            }, null, 42, sv), [
              [Gn, ye.value]
            ]),
            Tu.value ? (k(), A("button", {
              key: 0,
              type: "button",
              class: "attach-button",
              disabled: ta.value,
              onClick: p[13] || (p[13] = //@ts-ignore
              (...u) => E(hi) && E(hi)(...u)),
              title: `Attach files (${E(Dt).length}/${Sl} used) or paste screenshots`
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
            ]), 8, iv)) : te("", !0),
            y("button", {
              class: De(["send-button", { "ask-anything-send": Ut.value }]),
              style: be(E(tt)),
              onClick: Z,
              disabled: !ye.value.trim() && E(Dt).length === 0 || !b.value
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
            ]), 14, rv)
          ])
        ], 2)) : Es.value && !Wn.value ? (k(), A("div", ov, [
          y("div", av, [
            p[53] || (p[53] = y("p", { class: "ended-text" }, "This chat has ended.", -1)),
            y("button", {
              class: "start-new-conversation-button",
              style: be(E(tt)),
              onClick: Iu
            }, " Click here to start a new conversation ", 4)
          ])
        ])) : te("", !0),
        la.value ? (k(), A("div", {
          key: 8,
          class: "ai-disclaimer",
          style: be(E(nt))
        }, ee(E(gl)), 5)) : te("", !0),
        y("div", {
          class: "powered-by",
          style: be(E(nt))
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
      Qo.value ? (k(), A("div", lv, [
        y("div", cv, [
          p[55] || (p[55] = y("h3", null, "Rate your conversation", -1)),
          y("div", uv, [
            (k(), A(Fe, null, kt(5, (u) => y("button", {
              key: u,
              onClick: (V) => gi.value = u,
              class: De([{ active: u <= gi.value }, "star-button"])
            }, " ★ ", 10, fv)), 64))
          ]),
          Rn(y("textarea", {
            "onUpdate:modelValue": p[14] || (p[14] = (u) => _r.value = u),
            placeholder: "Additional feedback (optional)",
            class: "rating-feedback"
          }, null, 512), [
            [Gn, _r.value]
          ]),
          y("div", hv, [
            y("button", {
              onClick: p[15] || (p[15] = (u) => c.submitRating(gi.value, _r.value)),
              disabled: !gi.value,
              class: "submit-button",
              style: be(E(tt))
            }, " Submit ", 12, dv),
            y("button", {
              onClick: p[16] || (p[16] = (u) => Qo.value = !1),
              class: "skip-rating"
            }, " Skip ")
          ])
        ])
      ])) : te("", !0),
      E(ui) ? (k(), A("div", {
        key: 9,
        class: "preview-modal-overlay",
        onClick: p[19] || (p[19] = //@ts-ignore
        (...u) => E(Bn) && E(Bn)(...u))
      }, [
        y("div", {
          class: "preview-modal-content",
          onClick: p[18] || (p[18] = Xn(() => {
          }, ["stop"]))
        }, [
          y("button", {
            class: "preview-modal-close",
            onClick: p[17] || (p[17] = //@ts-ignore
            (...u) => E(Bn) && E(Bn)(...u))
          }, "×"),
          E(Sn) && E(ie)(E(Sn).type) ? (k(), A("div", pv, [
            y("img", {
              src: E(vs)(E(Sn)),
              alt: E(Sn).filename,
              class: "preview-modal-image"
            }, null, 8, gv),
            y("div", mv, ee(E(Sn).filename), 1)
          ])) : te("", !0)
        ])
      ])) : te("", !0)
    ], 6)) : (k(), A("div", _v));
  }
}), bv = /* @__PURE__ */ Gc(vv, [["__scopeId", "data-v-e78b0942"]]);
window.process || (window.process = { env: { NODE_ENV: "production" } });
const Vt = window.__INITIAL_DATA__, cu = new URL(window.location.href), uu = cu.searchParams.get("preview") === "true", fu = (e) => {
  const t = cu.searchParams.get(e);
  if (!(!t || t === "undefined" || t.trim() === ""))
    return t;
}, wv = uu ? fu("widget_id") || (Vt == null ? void 0 : Vt.widgetId) || void 0 : (Vt == null ? void 0 : Vt.widgetId) || void 0, kv = uu ? (Vt == null ? void 0 : Vt.initialToken) || fu("token") || void 0 : (Vt == null ? void 0 : Vt.initialToken) || void 0, xv = ud(bv, {
  widgetId: wv,
  token: kv || void 0,
  initialAuthError: null
  // Let backend determine if auth is required
});
xv.mount("#app");
