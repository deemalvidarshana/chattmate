var Ku = Object.defineProperty;
var Gu = (e, t, n) => t in e ? Ku(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Qe = (e, t, n) => Gu(e, typeof t != "symbol" ? t + "" : t, n);
/**
* @vue/shared v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function wo(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const et = {}, ls = [], un = () => {
}, Yu = () => !1, tr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), ko = (e) => e.startsWith("onUpdate:"), Ct = Object.assign, xo = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, Xu = Object.prototype.hasOwnProperty, Ke = (e, t) => Xu.call(e, t), pe = Array.isArray, cs = (e) => nr(e) === "[object Map]", Rl = (e) => nr(e) === "[object Set]", ye = (e) => typeof e == "function", pt = (e) => typeof e == "string", Dn = (e) => typeof e == "symbol", ot = (e) => e !== null && typeof e == "object", Ll = (e) => (ot(e) || ye(e)) && ye(e.then) && ye(e.catch), Il = Object.prototype.toString, nr = (e) => Il.call(e), Zu = (e) => nr(e).slice(8, -1), Ol = (e) => nr(e) === "[object Object]", Ao = (e) => pt(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Vs = /* @__PURE__ */ wo(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), sr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, Ju = /-(\w)/g, Pn = sr(
  (e) => e.replace(Ju, (t, n) => n ? n.toUpperCase() : "")
), Qu = /\B([A-Z])/g, $n = sr(
  (e) => e.replace(Qu, "-$1").toLowerCase()
), Ml = sr((e) => e.charAt(0).toUpperCase() + e.slice(1)), Lr = sr(
  (e) => e ? `on${Ml(e)}` : ""
), On = (e, t) => !Object.is(e, t), Li = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, Zr = (e, t, n, s = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: s,
    value: n
  });
}, Jr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
};
let Ca;
const ir = () => Ca || (Ca = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function ke(e) {
  if (pe(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n], i = pt(s) ? sf(s) : ke(s);
      if (i)
        for (const r in i)
          t[r] = i[r];
    }
    return t;
  } else if (pt(e) || ot(e))
    return e;
}
const ef = /;(?![^(]*\))/g, tf = /:([^]+)/, nf = /\/\*[^]*?\*\//g;
function sf(e) {
  const t = {};
  return e.replace(nf, "").split(ef).forEach((n) => {
    if (n) {
      const s = n.split(tf);
      s.length > 1 && (t[s[0].trim()] = s[1].trim());
    }
  }), t;
}
function Be(e) {
  let t = "";
  if (pt(e))
    t = e;
  else if (pe(e))
    for (let n = 0; n < e.length; n++) {
      const s = Be(e[n]);
      s && (t += s + " ");
    }
  else if (ot(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const rf = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", of = /* @__PURE__ */ wo(rf);
function Pl(e) {
  return !!e || e === "";
}
const Nl = (e) => !!(e && e.__v_isRef === !0), te = (e) => pt(e) ? e : e == null ? "" : pe(e) || ot(e) && (e.toString === Il || !ye(e.toString)) ? Nl(e) ? te(e.value) : JSON.stringify(e, Fl, 2) : String(e), Fl = (e, t) => Nl(t) ? Fl(e, t.value) : cs(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [s, i], r) => (n[Ir(s, r) + " =>"] = i, n),
    {}
  )
} : Rl(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => Ir(n))
} : Dn(t) ? Ir(t) : ot(t) && !pe(t) && !Ol(t) ? String(t) : t, Ir = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    Dn(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Bt;
class af {
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = Bt, !t && Bt && (this.index = (Bt.scopes || (Bt.scopes = [])).push(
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
      const n = Bt;
      try {
        return Bt = this, t();
      } finally {
        Bt = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Bt, Bt = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    this._on > 0 && --this._on === 0 && (Bt = this.prevScope, this.prevScope = void 0);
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
function lf() {
  return Bt;
}
let nt;
const Or = /* @__PURE__ */ new WeakSet();
class Dl {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Bt && Bt.active && Bt.effects.push(this);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Or.has(this) && (Or.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Bl(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, Ra(this), Ul(this);
    const t = nt, n = tn;
    nt = this, tn = !0;
    try {
      return this.fn();
    } finally {
      zl(this), nt = t, tn = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Eo(t);
      this.deps = this.depsTail = void 0, Ra(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Or.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Qr(this) && this.run();
  }
  get dirty() {
    return Qr(this);
  }
}
let $l = 0, Ks, Gs;
function Bl(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Gs, Gs = e;
    return;
  }
  e.next = Ks, Ks = e;
}
function To() {
  $l++;
}
function So() {
  if (--$l > 0)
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
function Ul(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function zl(e) {
  let t, n = e.depsTail, s = n;
  for (; s; ) {
    const i = s.prevDep;
    s.version === -1 ? (s === n && (n = i), Eo(s), cf(s)) : t = s, s.dep.activeLink = s.prevActiveLink, s.prevActiveLink = void 0, s = i;
  }
  e.deps = t, e.depsTail = n;
}
function Qr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ql(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ql(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ei) || (e.globalVersion = ei, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Qr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = nt, s = tn;
  nt = e, tn = !0;
  try {
    Ul(e);
    const i = e.fn(e._value);
    (t.version === 0 || On(i, e._value)) && (e.flags |= 128, e._value = i, t.version++);
  } catch (i) {
    throw t.version++, i;
  } finally {
    nt = n, tn = s, zl(e), e.flags &= -3;
  }
}
function Eo(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: i } = e;
  if (s && (s.nextSub = i, e.prevSub = void 0), i && (i.prevSub = s, e.nextSub = void 0), n.subs === e && (n.subs = s, !s && n.computed)) {
    n.computed.flags &= -5;
    for (let r = n.computed.deps; r; r = r.nextDep)
      Eo(r, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function cf(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let tn = !0;
const Hl = [];
function An() {
  Hl.push(tn), tn = !1;
}
function Tn() {
  const e = Hl.pop();
  tn = e === void 0 ? !0 : e;
}
function Ra(e) {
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
let ei = 0;
class uf {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Co {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!nt || !tn || nt === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== nt)
      n = this.activeLink = new uf(nt, this), nt.deps ? (n.prevDep = nt.depsTail, nt.depsTail.nextDep = n, nt.depsTail = n) : nt.deps = nt.depsTail = n, Wl(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const s = n.nextDep;
      s.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = s), n.prevDep = nt.depsTail, n.nextDep = void 0, nt.depsTail.nextDep = n, nt.depsTail = n, nt.deps === n && (nt.deps = s);
    }
    return n;
  }
  trigger(t) {
    this.version++, ei++, this.notify(t);
  }
  notify(t) {
    To();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      So();
    }
  }
}
function Wl(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep)
        Wl(s);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const eo = /* @__PURE__ */ new WeakMap(), Zn = Symbol(
  ""
), to = Symbol(
  ""
), ti = Symbol(
  ""
);
function St(e, t, n) {
  if (tn && nt) {
    let s = eo.get(e);
    s || eo.set(e, s = /* @__PURE__ */ new Map());
    let i = s.get(n);
    i || (s.set(n, i = new Co()), i.map = s, i.key = n), i.track();
  }
}
function bn(e, t, n, s, i, r) {
  const o = eo.get(e);
  if (!o) {
    ei++;
    return;
  }
  const a = (l) => {
    l && l.trigger();
  };
  if (To(), t === "clear")
    o.forEach(a);
  else {
    const l = pe(e), d = l && Ao(n);
    if (l && n === "length") {
      const f = Number(s);
      o.forEach((w, _) => {
        (_ === "length" || _ === ti || !Dn(_) && _ >= f) && a(w);
      });
    } else
      switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), d && a(o.get(ti)), t) {
        case "add":
          l ? d && a(o.get("length")) : (a(o.get(Zn)), cs(e) && a(o.get(to)));
          break;
        case "delete":
          l || (a(o.get(Zn)), cs(e) && a(o.get(to)));
          break;
        case "set":
          cs(e) && a(o.get(Zn));
          break;
      }
  }
  So();
}
function rs(e) {
  const t = Ve(e);
  return t === e ? t : (St(t, "iterate", ti), Xt(e) ? t : t.map(At));
}
function rr(e) {
  return St(e = Ve(e), "iterate", ti), e;
}
const ff = {
  __proto__: null,
  [Symbol.iterator]() {
    return Mr(this, Symbol.iterator, At);
  },
  concat(...e) {
    return rs(this).concat(
      ...e.map((t) => pe(t) ? rs(t) : t)
    );
  },
  entries() {
    return Mr(this, "entries", (e) => (e[1] = At(e[1]), e));
  },
  every(e, t) {
    return mn(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return mn(this, "filter", e, t, (n) => n.map(At), arguments);
  },
  find(e, t) {
    return mn(this, "find", e, t, At, arguments);
  },
  findIndex(e, t) {
    return mn(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return mn(this, "findLast", e, t, At, arguments);
  },
  findLastIndex(e, t) {
    return mn(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return mn(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return Pr(this, "includes", e);
  },
  indexOf(...e) {
    return Pr(this, "indexOf", e);
  },
  join(e) {
    return rs(this).join(e);
  },
  // keys() iterator only reads `length`, no optimisation required
  lastIndexOf(...e) {
    return Pr(this, "lastIndexOf", e);
  },
  map(e, t) {
    return mn(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Ls(this, "pop");
  },
  push(...e) {
    return Ls(this, "push", e);
  },
  reduce(e, ...t) {
    return La(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return La(this, "reduceRight", e, t);
  },
  shift() {
    return Ls(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return mn(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Ls(this, "splice", e);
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
    return Ls(this, "unshift", e);
  },
  values() {
    return Mr(this, "values", At);
  }
};
function Mr(e, t, n) {
  const s = rr(e), i = s[t]();
  return s !== e && !Xt(e) && (i._next = i.next, i.next = () => {
    const r = i._next();
    return r.value && (r.value = n(r.value)), r;
  }), i;
}
const hf = Array.prototype;
function mn(e, t, n, s, i, r) {
  const o = rr(e), a = o !== e && !Xt(e), l = o[t];
  if (l !== hf[t]) {
    const w = l.apply(e, r);
    return a ? At(w) : w;
  }
  let d = n;
  o !== e && (a ? d = function(w, _) {
    return n.call(this, At(w), _, e);
  } : n.length > 2 && (d = function(w, _) {
    return n.call(this, w, _, e);
  }));
  const f = l.call(o, d, s);
  return a && i ? i(f) : f;
}
function La(e, t, n, s) {
  const i = rr(e);
  let r = n;
  return i !== e && (Xt(e) ? n.length > 3 && (r = function(o, a, l) {
    return n.call(this, o, a, l, e);
  }) : r = function(o, a, l) {
    return n.call(this, o, At(a), l, e);
  }), i[t](r, ...s);
}
function Pr(e, t, n) {
  const s = Ve(e);
  St(s, "iterate", ti);
  const i = s[t](...n);
  return (i === -1 || i === !1) && Io(n[0]) ? (n[0] = Ve(n[0]), s[t](...n)) : i;
}
function Ls(e, t, n = []) {
  An(), To();
  const s = Ve(e)[t].apply(e, n);
  return So(), Tn(), s;
}
const df = /* @__PURE__ */ wo("__proto__,__v_isRef,__isVue"), jl = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(Dn)
);
function pf(e) {
  Dn(e) || (e = String(e));
  const t = Ve(this);
  return St(t, "has", e), t.hasOwnProperty(e);
}
class Vl {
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
      return s === (i ? r ? Af : Xl : r ? Yl : Gl).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(s) ? t : void 0;
    const o = pe(t);
    if (!i) {
      let l;
      if (o && (l = ff[n]))
        return l;
      if (n === "hasOwnProperty")
        return pf;
    }
    const a = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      Et(t) ? t : s
    );
    return (Dn(n) ? jl.has(n) : df(n)) || (i || St(t, "get", n), r) ? a : Et(a) ? o && Ao(n) ? a : a.value : ot(a) ? i ? Zl(a) : or(a) : a;
  }
}
class Kl extends Vl {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, i) {
    let r = t[n];
    if (!this._isShallow) {
      const l = Nn(r);
      if (!Xt(s) && !Nn(s) && (r = Ve(r), s = Ve(s)), !pe(t) && Et(r) && !Et(s))
        return l ? !1 : (r.value = s, !0);
    }
    const o = pe(t) && Ao(n) ? Number(n) < t.length : Ke(t, n), a = Reflect.set(
      t,
      n,
      s,
      Et(t) ? t : i
    );
    return t === Ve(i) && (o ? On(s, r) && bn(t, "set", n, s) : bn(t, "add", n, s)), a;
  }
  deleteProperty(t, n) {
    const s = Ke(t, n);
    t[n];
    const i = Reflect.deleteProperty(t, n);
    return i && s && bn(t, "delete", n, void 0), i;
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return (!Dn(n) || !jl.has(n)) && St(t, "has", n), s;
  }
  ownKeys(t) {
    return St(
      t,
      "iterate",
      pe(t) ? "length" : Zn
    ), Reflect.ownKeys(t);
  }
}
class gf extends Vl {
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
const mf = /* @__PURE__ */ new Kl(), _f = /* @__PURE__ */ new gf(), yf = /* @__PURE__ */ new Kl(!0);
const no = (e) => e, ki = (e) => Reflect.getPrototypeOf(e);
function vf(e, t, n) {
  return function(...s) {
    const i = this.__v_raw, r = Ve(i), o = cs(r), a = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, d = i[e](...s), f = n ? no : t ? Wi : At;
    return !t && St(
      r,
      "iterate",
      l ? to : Zn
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
function bf(e, t) {
  const n = {
    get(i) {
      const r = this.__v_raw, o = Ve(r), a = Ve(i);
      e || (On(i, a) && St(o, "get", i), St(o, "get", a));
      const { has: l } = ki(o), d = t ? no : e ? Wi : At;
      if (l.call(o, i))
        return d(r.get(i));
      if (l.call(o, a))
        return d(r.get(a));
      r !== o && r.get(i);
    },
    get size() {
      const i = this.__v_raw;
      return !e && St(Ve(i), "iterate", Zn), Reflect.get(i, "size", i);
    },
    has(i) {
      const r = this.__v_raw, o = Ve(r), a = Ve(i);
      return e || (On(i, a) && St(o, "has", i), St(o, "has", a)), i === a ? r.has(i) : r.has(i) || r.has(a);
    },
    forEach(i, r) {
      const o = this, a = o.__v_raw, l = Ve(a), d = t ? no : e ? Wi : At;
      return !e && St(l, "iterate", Zn), a.forEach((f, w) => i.call(r, d(f), d(w), o));
    }
  };
  return Ct(
    n,
    e ? {
      add: xi("add"),
      set: xi("set"),
      delete: xi("delete"),
      clear: xi("clear")
    } : {
      add(i) {
        !t && !Xt(i) && !Nn(i) && (i = Ve(i));
        const r = Ve(this);
        return ki(r).has.call(r, i) || (r.add(i), bn(r, "add", i, i)), this;
      },
      set(i, r) {
        !t && !Xt(r) && !Nn(r) && (r = Ve(r));
        const o = Ve(this), { has: a, get: l } = ki(o);
        let d = a.call(o, i);
        d || (i = Ve(i), d = a.call(o, i));
        const f = l.call(o, i);
        return o.set(i, r), d ? On(r, f) && bn(o, "set", i, r) : bn(o, "add", i, r), this;
      },
      delete(i) {
        const r = Ve(this), { has: o, get: a } = ki(r);
        let l = o.call(r, i);
        l || (i = Ve(i), l = o.call(r, i)), a && a.call(r, i);
        const d = r.delete(i);
        return l && bn(r, "delete", i, void 0), d;
      },
      clear() {
        const i = Ve(this), r = i.size !== 0, o = i.clear();
        return r && bn(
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
    n[i] = vf(i, e, t);
  }), n;
}
function Ro(e, t) {
  const n = bf(e, t);
  return (s, i, r) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_raw" ? s : Reflect.get(
    Ke(n, i) && i in s ? n : s,
    i,
    r
  );
}
const wf = {
  get: /* @__PURE__ */ Ro(!1, !1)
}, kf = {
  get: /* @__PURE__ */ Ro(!1, !0)
}, xf = {
  get: /* @__PURE__ */ Ro(!0, !1)
};
const Gl = /* @__PURE__ */ new WeakMap(), Yl = /* @__PURE__ */ new WeakMap(), Xl = /* @__PURE__ */ new WeakMap(), Af = /* @__PURE__ */ new WeakMap();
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
function Sf(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Tf(Zu(e));
}
function or(e) {
  return Nn(e) ? e : Lo(
    e,
    !1,
    mf,
    wf,
    Gl
  );
}
function Ef(e) {
  return Lo(
    e,
    !1,
    yf,
    kf,
    Yl
  );
}
function Zl(e) {
  return Lo(
    e,
    !0,
    _f,
    xf,
    Xl
  );
}
function Lo(e, t, n, s, i) {
  if (!ot(e) || e.__v_raw && !(t && e.__v_isReactive))
    return e;
  const r = Sf(e);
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
  return Nn(e) ? us(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Nn(e) {
  return !!(e && e.__v_isReadonly);
}
function Xt(e) {
  return !!(e && e.__v_isShallow);
}
function Io(e) {
  return e ? !!e.__v_raw : !1;
}
function Ve(e) {
  const t = e && e.__v_raw;
  return t ? Ve(t) : e;
}
function Cf(e) {
  return !Ke(e, "__v_skip") && Object.isExtensible(e) && Zr(e, "__v_skip", !0), e;
}
const At = (e) => ot(e) ? or(e) : e, Wi = (e) => ot(e) ? Zl(e) : e;
function Et(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function oe(e) {
  return Rf(e, !1);
}
function Rf(e, t) {
  return Et(e) ? e : new Lf(e, t);
}
class Lf {
  constructor(t, n) {
    this.dep = new Co(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : Ve(t), this._value = n ? t : At(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, s = this.__v_isShallow || Xt(t) || Nn(t);
    t = s ? t : Ve(t), On(t, n) && (this._rawValue = t, this._value = s ? t : At(t), this.dep.trigger());
  }
}
function E(e) {
  return Et(e) ? e.value : e;
}
const If = {
  get: (e, t, n) => t === "__v_raw" ? e : E(Reflect.get(e, t, n)),
  set: (e, t, n, s) => {
    const i = e[t];
    return Et(i) && !Et(n) ? (i.value = n, !0) : Reflect.set(e, t, n, s);
  }
};
function Jl(e) {
  return us(e) ? e : new Proxy(e, If);
}
class Of {
  constructor(t, n, s) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new Co(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ei - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = s;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    nt !== this)
      return Bl(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ql(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Mf(e, t, n = !1) {
  let s, i;
  return ye(e) ? s = e : (s = e.get, i = e.set), new Of(s, i, n);
}
const Ai = {}, ji = /* @__PURE__ */ new WeakMap();
let Yn;
function Pf(e, t = !1, n = Yn) {
  if (n) {
    let s = ji.get(n);
    s || ji.set(n, s = []), s.push(e);
  }
}
function Nf(e, t, n = et) {
  const { immediate: s, deep: i, once: r, scheduler: o, augmentJob: a, call: l } = n, d = (S) => i ? S : Xt(S) || i === !1 || i === 0 ? wn(S, 1) : wn(S);
  let f, w, _, N, F = !1, G = !1;
  if (Et(e) ? (w = () => e.value, F = Xt(e)) : us(e) ? (w = () => d(e), F = !0) : pe(e) ? (G = !0, F = e.some((S) => us(S) || Xt(S)), w = () => e.map((S) => {
    if (Et(S))
      return S.value;
    if (us(S))
      return d(S);
    if (ye(S))
      return l ? l(S, 2) : S();
  })) : ye(e) ? t ? w = l ? () => l(e, 2) : e : w = () => {
    if (_) {
      An();
      try {
        _();
      } finally {
        Tn();
      }
    }
    const S = Yn;
    Yn = f;
    try {
      return l ? l(e, 3, [N]) : e(N);
    } finally {
      Yn = S;
    }
  } : w = un, t && i) {
    const S = w, R = i === !0 ? 1 / 0 : i;
    w = () => wn(S(), R);
  }
  const $e = lf(), he = () => {
    f.stop(), $e && $e.active && xo($e.effects, f);
  };
  if (r && t) {
    const S = t;
    t = (...R) => {
      S(...R), he();
    };
  }
  let _e = G ? new Array(e.length).fill(Ai) : Ai;
  const xe = (S) => {
    if (!(!(f.flags & 1) || !f.dirty && !S))
      if (t) {
        const R = f.run();
        if (i || F || (G ? R.some((V, Y) => On(V, _e[Y])) : On(R, _e))) {
          _ && _();
          const V = Yn;
          Yn = f;
          try {
            const Y = [
              R,
              // pass undefined as the old value when it's changed for the first time
              _e === Ai ? void 0 : G && _e[0] === Ai ? [] : _e,
              N
            ];
            _e = R, l ? l(t, 3, Y) : (
              // @ts-expect-error
              t(...Y)
            );
          } finally {
            Yn = V;
          }
        }
      } else
        f.run();
  };
  return a && a(xe), f = new Dl(w), f.scheduler = o ? () => o(xe, !1) : xe, N = (S) => Pf(S, !1, f), _ = f.onStop = () => {
    const S = ji.get(f);
    if (S) {
      if (l)
        l(S, 4);
      else
        for (const R of S) R();
      ji.delete(f);
    }
  }, t ? s ? xe(!0) : _e = f.run() : o ? o(xe.bind(null, !0), !0) : f.run(), he.pause = f.pause.bind(f), he.resume = f.resume.bind(f), he.stop = he, he;
}
function wn(e, t = 1 / 0, n) {
  if (t <= 0 || !ot(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Set(), n.has(e)))
    return e;
  if (n.add(e), t--, Et(e))
    wn(e.value, t, n);
  else if (pe(e))
    for (let s = 0; s < e.length; s++)
      wn(e[s], t, n);
  else if (Rl(e) || cs(e))
    e.forEach((s) => {
      wn(s, t, n);
    });
  else if (Ol(e)) {
    for (const s in e)
      wn(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && wn(e[s], t, n);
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
    ar(i, t, n);
  }
}
function dn(e, t, n, s) {
  if (ye(e)) {
    const i = oi(e, t, n, s);
    return i && Ll(i) && i.catch((r) => {
      ar(r, t, n);
    }), i;
  }
  if (pe(e)) {
    const i = [];
    for (let r = 0; r < e.length; r++)
      i.push(dn(e[r], t, n, s));
    return i;
  }
}
function ar(e, t, n, s = !0) {
  const i = t ? t.vnode : null, { errorHandler: r, throwUnhandledErrorInProduction: o } = t && t.appContext.config || et;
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
      An(), oi(r, null, 10, [
        e,
        l,
        d
      ]), Tn();
      return;
    }
  }
  Ff(e, n, i, s, o);
}
function Ff(e, t, n, s = !0, i = !1) {
  if (i)
    throw e;
  console.error(e);
}
const Ot = [];
let ln = -1;
const fs = [];
let Ln = null, os = 0;
const Ql = /* @__PURE__ */ Promise.resolve();
let Vi = null;
function hs(e) {
  const t = Vi || Ql;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Df(e) {
  let t = ln + 1, n = Ot.length;
  for (; t < n; ) {
    const s = t + n >>> 1, i = Ot[s], r = ni(i);
    r < e || r === e && i.flags & 2 ? t = s + 1 : n = s;
  }
  return t;
}
function Oo(e) {
  if (!(e.flags & 1)) {
    const t = ni(e), n = Ot[Ot.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ni(n) ? Ot.push(e) : Ot.splice(Df(t), 0, e), e.flags |= 1, ec();
  }
}
function ec() {
  Vi || (Vi = Ql.then(nc));
}
function $f(e) {
  pe(e) ? fs.push(...e) : Ln && e.id === -1 ? Ln.splice(os + 1, 0, e) : e.flags & 1 || (fs.push(e), e.flags |= 1), ec();
}
function Ia(e, t, n = ln + 1) {
  for (; n < Ot.length; n++) {
    const s = Ot[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid)
        continue;
      Ot.splice(n, 1), n--, s.flags & 4 && (s.flags &= -2), s(), s.flags & 4 || (s.flags &= -2);
    }
  }
}
function tc(e) {
  if (fs.length) {
    const t = [...new Set(fs)].sort(
      (n, s) => ni(n) - ni(s)
    );
    if (fs.length = 0, Ln) {
      Ln.push(...t);
      return;
    }
    for (Ln = t, os = 0; os < Ln.length; os++) {
      const n = Ln[os];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Ln = null, os = 0;
  }
}
const ni = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function nc(e) {
  try {
    for (ln = 0; ln < Ot.length; ln++) {
      const t = Ot[ln];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), oi(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ln < Ot.length; ln++) {
      const t = Ot[ln];
      t && (t.flags &= -2);
    }
    ln = -1, Ot.length = 0, tc(), Vi = null, (Ot.length || fs.length) && nc();
  }
}
let Yt = null, sc = null;
function Ki(e) {
  const t = Yt;
  return Yt = e, sc = e && e.type.__scopeId || null, t;
}
function Bf(e, t = Yt, n) {
  if (!t || e._n)
    return e;
  const s = (...i) => {
    s._d && Ua(-1);
    const r = Ki(t);
    let o;
    try {
      o = e(...i);
    } finally {
      Ki(r), s._d && Ua(1);
    }
    return o;
  };
  return s._n = !0, s._c = !0, s._d = !0, s;
}
function Rn(e, t) {
  if (Yt === null)
    return e;
  const n = hr(Yt), s = e.dirs || (e.dirs = []);
  for (let i = 0; i < t.length; i++) {
    let [r, o, a, l = et] = t[i];
    r && (ye(r) && (r = {
      mounted: r,
      updated: r
    }), r.deep && wn(o), s.push({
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
    l && (An(), dn(l, n, 8, [
      e.el,
      a,
      e,
      t
    ]), Tn());
  }
}
const Uf = Symbol("_vte"), zf = (e) => e.__isTeleport;
function Mo(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Mo(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function ic(e, t) {
  return ye(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Ct({ name: e.name }, t, { setup: e })
  ) : e;
}
function rc(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Ys(e, t, n, s, i = !1) {
  if (pe(e)) {
    e.forEach(
      (F, G) => Ys(
        F,
        t && (pe(t) ? t[G] : t),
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
  const r = s.shapeFlag & 4 ? hr(s.component) : s.el, o = i ? null : r, { i: a, r: l } = e, d = t && t.r, f = a.refs === et ? a.refs = {} : a.refs, w = a.setupState, _ = Ve(w), N = w === et ? () => !1 : (F) => Ke(_, F);
  if (d != null && d !== l && (pt(d) ? (f[d] = null, N(d) && (w[d] = null)) : Et(d) && (d.value = null)), ye(l))
    oi(l, a, 12, [o, f]);
  else {
    const F = pt(l), G = Et(l);
    if (F || G) {
      const $e = () => {
        if (e.f) {
          const he = F ? N(l) ? w[l] : f[l] : l.value;
          i ? pe(he) && xo(he, r) : pe(he) ? he.includes(r) || he.push(r) : F ? (f[l] = [r], N(l) && (w[l] = f[l])) : (l.value = [r], e.k && (f[e.k] = l.value));
        } else F ? (f[l] = o, N(l) && (w[l] = o)) : G && (l.value = o, e.k && (f[e.k] = o));
      };
      o ? ($e.id = -1, qt($e, n)) : $e();
    }
  }
}
ir().requestIdleCallback;
ir().cancelIdleCallback;
const Xs = (e) => !!e.type.__asyncLoader, oc = (e) => e.type.__isKeepAlive;
function qf(e, t) {
  ac(e, "a", t);
}
function Hf(e, t) {
  ac(e, "da", t);
}
function ac(e, t, n = Mt) {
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
      oc(i.parent.vnode) && Wf(s, t, n, i), i = i.parent;
  }
}
function Wf(e, t, n, s) {
  const i = lr(
    t,
    e,
    s,
    !0
    /* prepend */
  );
  ai(() => {
    xo(s[t], i);
  }, n);
}
function lr(e, t, n = Mt, s = !1) {
  if (n) {
    const i = n[e] || (n[e] = []), r = t.__weh || (t.__weh = (...o) => {
      An();
      const a = li(n), l = dn(t, n, e, o);
      return a(), Tn(), l;
    });
    return s ? i.unshift(r) : i.push(r), r;
  }
}
const Sn = (e) => (t, n = Mt) => {
  (!ii || e === "sp") && lr(e, (...s) => t(...s), n);
}, jf = Sn("bm"), cr = Sn("m"), Vf = Sn(
  "bu"
), Kf = Sn("u"), lc = Sn(
  "bum"
), ai = Sn("um"), Gf = Sn(
  "sp"
), Yf = Sn("rtg"), Xf = Sn("rtc");
function Zf(e, t = Mt) {
  lr("ec", e, t);
}
const Jf = Symbol.for("v-ndc");
function xt(e, t, n, s) {
  let i;
  const r = n, o = pe(e);
  if (o || pt(e)) {
    const a = o && us(e);
    let l = !1, d = !1;
    a && (l = !Xt(e), d = Nn(e), e = rr(e)), i = new Array(e.length);
    for (let f = 0, w = e.length; f < w; f++)
      i[f] = t(
        l ? d ? Wi(At(e[f])) : At(e[f]) : e[f],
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
const so = (e) => e ? Lc(e) ? hr(e) : so(e.parent) : null, Zs = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Ct(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => so(e.parent),
    $root: (e) => so(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => uc(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Oo(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = hs.bind(e.proxy)),
    $watch: (e) => bh.bind(e)
  })
), Nr = (e, t) => e !== et && !e.__isScriptSetup && Ke(e, t), Qf = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: s, data: i, props: r, accessCache: o, type: a, appContext: l } = e;
    let d;
    if (t[0] !== "$") {
      const N = o[t];
      if (N !== void 0)
        switch (N) {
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
        if (i !== et && Ke(i, t))
          return o[t] = 2, i[t];
        if (
          // only cache other properties when instance has declared (thus stable)
          // props
          (d = e.propsOptions[0]) && Ke(d, t)
        )
          return o[t] = 3, r[t];
        if (n !== et && Ke(n, t))
          return o[t] = 4, n[t];
        io && (o[t] = 0);
      }
    }
    const f = Zs[t];
    let w, _;
    if (f)
      return t === "$attrs" && St(e.attrs, "get", ""), f(e);
    if (
      // css module (injected by vue-loader)
      (w = a.__cssModules) && (w = w[t])
    )
      return w;
    if (n !== et && Ke(n, t))
      return o[t] = 4, n[t];
    if (
      // global properties
      _ = l.config.globalProperties, Ke(_, t)
    )
      return _[t];
  },
  set({ _: e }, t, n) {
    const { data: s, setupState: i, ctx: r } = e;
    return Nr(i, t) ? (i[t] = n, !0) : s !== et && Ke(s, t) ? (s[t] = n, !0) : Ke(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (r[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: s, appContext: i, propsOptions: r }
  }, o) {
    let a;
    return !!n[o] || e !== et && Ke(e, o) || Nr(t, o) || (a = r[0]) && Ke(a, o) || Ke(s, o) || Ke(Zs, o) || Ke(i.config.globalProperties, o);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Ke(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function Oa(e) {
  return pe(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let io = !0;
function eh(e) {
  const t = uc(e), n = e.proxy, s = e.ctx;
  io = !1, t.beforeCreate && Ma(t.beforeCreate, e, "bc");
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
    beforeUpdate: N,
    updated: F,
    activated: G,
    deactivated: $e,
    beforeDestroy: he,
    beforeUnmount: _e,
    destroyed: xe,
    unmounted: S,
    render: R,
    renderTracked: V,
    renderTriggered: Y,
    errorCaptured: Ee,
    serverPrefetch: qe,
    // public API
    expose: Xe,
    inheritAttrs: Ie,
    // assets
    components: ve,
    directives: Je,
    filters: tt
  } = t;
  if (d && th(d, s, null), o)
    for (const ge in o) {
      const ae = o[ge];
      ye(ae) && (s[ge] = ae.bind(n));
    }
  if (i) {
    const ge = i.call(n, n);
    ot(ge) && (e.data = or(ge));
  }
  if (io = !0, r)
    for (const ge in r) {
      const ae = r[ge], lt = ye(ae) ? ae.bind(n, n) : ye(ae.get) ? ae.get.bind(n, n) : un, st = !ye(ae) && ye(ae.set) ? ae.set.bind(n) : un, Ae = ue({
        get: lt,
        set: st
      });
      Object.defineProperty(s, ge, {
        enumerable: !0,
        configurable: !0,
        get: () => Ae.value,
        set: (be) => Ae.value = be
      });
    }
  if (a)
    for (const ge in a)
      cc(a[ge], s, n, ge);
  if (l) {
    const ge = ye(l) ? l.call(n) : l;
    Reflect.ownKeys(ge).forEach((ae) => {
      ah(ae, ge[ae]);
    });
  }
  f && Ma(f, e, "c");
  function fe(ge, ae) {
    pe(ae) ? ae.forEach((lt) => ge(lt.bind(n))) : ae && ge(ae.bind(n));
  }
  if (fe(jf, w), fe(cr, _), fe(Vf, N), fe(Kf, F), fe(qf, G), fe(Hf, $e), fe(Zf, Ee), fe(Xf, V), fe(Yf, Y), fe(lc, _e), fe(ai, S), fe(Gf, qe), pe(Xe))
    if (Xe.length) {
      const ge = e.exposed || (e.exposed = {});
      Xe.forEach((ae) => {
        Object.defineProperty(ge, ae, {
          get: () => n[ae],
          set: (lt) => n[ae] = lt,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  R && e.render === un && (e.render = R), Ie != null && (e.inheritAttrs = Ie), ve && (e.components = ve), Je && (e.directives = Je), qe && rc(e);
}
function th(e, t, n = un) {
  pe(e) && (e = ro(e));
  for (const s in e) {
    const i = e[s];
    let r;
    ot(i) ? "default" in i ? r = Ii(
      i.from || s,
      i.default,
      !0
    ) : r = Ii(i.from || s) : r = Ii(i), Et(r) ? Object.defineProperty(t, s, {
      enumerable: !0,
      configurable: !0,
      get: () => r.value,
      set: (o) => r.value = o
    }) : t[s] = r;
  }
}
function Ma(e, t, n) {
  dn(
    pe(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function cc(e, t, n, s) {
  let i = s.includes(".") ? xc(n, s) : () => n[s];
  if (pt(e)) {
    const r = t[e];
    ye(r) && Gt(i, r);
  } else if (ye(e))
    Gt(i, e.bind(n));
  else if (ot(e))
    if (pe(e))
      e.forEach((r) => cc(r, t, n, s));
    else {
      const r = ye(e.handler) ? e.handler.bind(n) : t[e.handler];
      ye(r) && Gt(i, r, e);
    }
}
function uc(e) {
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
      const a = nh[o] || n && n[o];
      e[o] = a ? a(e[o], t[o]) : t[o];
    }
  return e;
}
const nh = {
  data: Pa,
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
  watch: ih,
  // provide / inject
  provide: Pa,
  inject: sh
};
function Pa(e, t) {
  return t ? e ? function() {
    return Ct(
      ye(e) ? e.call(this, this) : e,
      ye(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function sh(e, t) {
  return Hs(ro(e), ro(t));
}
function ro(e) {
  if (pe(e)) {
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
  return e ? Ct(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Na(e, t) {
  return e ? pe(e) && pe(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Ct(
    /* @__PURE__ */ Object.create(null),
    Oa(e),
    Oa(t ?? {})
  ) : t;
}
function ih(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ct(/* @__PURE__ */ Object.create(null), e);
  for (const s in t)
    n[s] = It(e[s], t[s]);
  return n;
}
function fc() {
  return {
    app: null,
    config: {
      isNativeTag: Yu,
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
let rh = 0;
function oh(e, t) {
  return function(s, i = null) {
    ye(s) || (s = Ct({}, s)), i != null && !ot(i) && (i = null);
    const r = fc(), o = /* @__PURE__ */ new WeakSet(), a = [];
    let l = !1;
    const d = r.app = {
      _uid: rh++,
      _component: s,
      _props: i,
      _container: null,
      _context: r,
      _instance: null,
      version: zh,
      get config() {
        return r.config;
      },
      set config(f) {
      },
      use(f, ...w) {
        return o.has(f) || (f && ye(f.install) ? (o.add(f), f.install(d, ...w)) : ye(f) && (o.add(f), f(d, ...w))), d;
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
          const N = d._ceVNode || fn(s, i);
          return N.appContext = r, _ === !0 ? _ = "svg" : _ === !1 && (_ = void 0), e(N, f, _), l = !0, d._container = f, f.__vue_app__ = d, hr(N.component);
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
function ah(e, t) {
  if (Mt) {
    let n = Mt.provides;
    const s = Mt.parent && Mt.parent.provides;
    s === n && (n = Mt.provides = Object.create(s)), n[e] = t;
  }
}
function Ii(e, t, n = !1) {
  const s = Nh();
  if (s || ds) {
    let i = ds ? ds._context.provides : s ? s.parent == null || s.ce ? s.vnode.appContext && s.vnode.appContext.provides : s.parent.provides : void 0;
    if (i && e in i)
      return i[e];
    if (arguments.length > 1)
      return n && ye(t) ? t.call(s && s.proxy) : t;
  }
}
const hc = {}, dc = () => Object.create(hc), pc = (e) => Object.getPrototypeOf(e) === hc;
function lh(e, t, n, s = !1) {
  const i = {}, r = dc();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), gc(e, t, i, r);
  for (const o in e.propsOptions[0])
    o in i || (i[o] = void 0);
  n ? e.props = s ? i : Ef(i) : e.type.props ? e.props = i : e.props = r, e.attrs = r;
}
function ch(e, t, n, s) {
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
        const N = t[_];
        if (l)
          if (Ke(r, _))
            N !== r[_] && (r[_] = N, d = !0);
          else {
            const F = Pn(_);
            i[F] = oo(
              l,
              a,
              F,
              N,
              e,
              !1
            );
          }
        else
          N !== r[_] && (r[_] = N, d = !0);
      }
    }
  } else {
    gc(e, t, i, r) && (d = !0);
    let f;
    for (const w in a)
      (!t || // for camelCase
      !Ke(t, w) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((f = $n(w)) === w || !Ke(t, f))) && (l ? n && // for camelCase
      (n[w] !== void 0 || // for kebab-case
      n[f] !== void 0) && (i[w] = oo(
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
  d && bn(e.attrs, "set", "");
}
function gc(e, t, n, s) {
  const [i, r] = e.propsOptions;
  let o = !1, a;
  if (t)
    for (let l in t) {
      if (Vs(l))
        continue;
      const d = t[l];
      let f;
      i && Ke(i, f = Pn(l)) ? !r || !r.includes(f) ? n[f] = d : (a || (a = {}))[f] = d : ur(e.emitsOptions, l) || (!(l in s) || d !== s[l]) && (s[l] = d, o = !0);
    }
  if (r) {
    const l = Ve(n), d = a || et;
    for (let f = 0; f < r.length; f++) {
      const w = r[f];
      n[w] = oo(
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
function oo(e, t, n, s, i, r) {
  const o = e[n];
  if (o != null) {
    const a = Ke(o, "default");
    if (a && s === void 0) {
      const l = o.default;
      if (o.type !== Function && !o.skipFactory && ye(l)) {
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
const uh = /* @__PURE__ */ new WeakMap();
function mc(e, t, n = !1) {
  const s = n ? uh : t.propsCache, i = s.get(e);
  if (i)
    return i;
  const r = e.props, o = {}, a = [];
  let l = !1;
  if (!ye(e)) {
    const f = (w) => {
      l = !0;
      const [_, N] = mc(w, t, !0);
      Ct(o, _), N && a.push(...N);
    };
    !n && t.mixins.length && t.mixins.forEach(f), e.extends && f(e.extends), e.mixins && e.mixins.forEach(f);
  }
  if (!r && !l)
    return ot(e) && s.set(e, ls), ls;
  if (pe(r))
    for (let f = 0; f < r.length; f++) {
      const w = Pn(r[f]);
      Fa(w) && (o[w] = et);
    }
  else if (r)
    for (const f in r) {
      const w = Pn(f);
      if (Fa(w)) {
        const _ = r[f], N = o[w] = pe(_) || ye(_) ? { type: _ } : Ct({}, _), F = N.type;
        let G = !1, $e = !0;
        if (pe(F))
          for (let he = 0; he < F.length; ++he) {
            const _e = F[he], xe = ye(_e) && _e.name;
            if (xe === "Boolean") {
              G = !0;
              break;
            } else xe === "String" && ($e = !1);
          }
        else
          G = ye(F) && F.name === "Boolean";
        N[
          0
          /* shouldCast */
        ] = G, N[
          1
          /* shouldCastTrue */
        ] = $e, (G || Ke(N, "default")) && a.push(w);
      }
    }
  const d = [o, a];
  return ot(e) && s.set(e, d), d;
}
function Fa(e) {
  return e[0] !== "$" && !Vs(e);
}
const Po = (e) => e === "_" || e === "__" || e === "_ctx" || e === "$stable", No = (e) => pe(e) ? e.map(cn) : [cn(e)], fh = (e, t, n) => {
  if (t._n)
    return t;
  const s = Bf((...i) => No(t(...i)), n);
  return s._c = !1, s;
}, _c = (e, t, n) => {
  const s = e._ctx;
  for (const i in e) {
    if (Po(i)) continue;
    const r = e[i];
    if (ye(r))
      t[i] = fh(i, r, s);
    else if (r != null) {
      const o = No(r);
      t[i] = () => o;
    }
  }
}, yc = (e, t) => {
  const n = No(t);
  e.slots.default = () => n;
}, vc = (e, t, n) => {
  for (const s in t)
    (n || !Po(s)) && (e[s] = t[s]);
}, hh = (e, t, n) => {
  const s = e.slots = dc();
  if (e.vnode.shapeFlag & 32) {
    const i = t.__;
    i && Zr(s, "__", i, !0);
    const r = t._;
    r ? (vc(s, t, n), n && Zr(s, "_", r, !0)) : _c(t, s);
  } else t && yc(e, t);
}, dh = (e, t, n) => {
  const { vnode: s, slots: i } = e;
  let r = !0, o = et;
  if (s.shapeFlag & 32) {
    const a = t._;
    a ? n && a === 1 ? r = !1 : vc(i, t, n) : (r = !t.$stable, _c(t, i)), o = t;
  } else t && (yc(e, t), o = { default: 1 });
  if (r)
    for (const a in i)
      !Po(a) && o[a] == null && delete i[a];
}, qt = Eh;
function ph(e) {
  return gh(e);
}
function gh(e, t) {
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
    setScopeId: N = un,
    insertStaticContent: F
  } = e, G = (m, g, x, M = null, I = null, O = null, q = void 0, B = null, $ = !!g.dynamicChildren) => {
    if (m === g)
      return;
    m && !Is(m, g) && (M = ut(m), be(m, I, O, !0), m = null), g.patchFlag === -2 && ($ = !1, g.dynamicChildren = null);
    const { type: P, ref: ie, shapeFlag: H } = g;
    switch (P) {
      case fr:
        $e(m, g, x, M);
        break;
      case Fn:
        he(m, g, x, M);
        break;
      case Oi:
        m == null && _e(g, x, M, q);
        break;
      case Ue:
        ve(
          m,
          g,
          x,
          M,
          I,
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
          M,
          I,
          O,
          q,
          B,
          $
        ) : H & 6 ? Je(
          m,
          g,
          x,
          M,
          I,
          O,
          q,
          B,
          $
        ) : (H & 64 || H & 128) && P.process(
          m,
          g,
          x,
          M,
          I,
          O,
          q,
          B,
          $,
          Ce
        );
    }
    ie != null && I ? Ys(ie, m && m.ref, O, g || m, !g) : ie == null && m && m.ref != null && Ys(m.ref, null, O, m, !0);
  }, $e = (m, g, x, M) => {
    if (m == null)
      s(
        g.el = a(g.children),
        x,
        M
      );
    else {
      const I = g.el = m.el;
      g.children !== m.children && d(I, g.children);
    }
  }, he = (m, g, x, M) => {
    m == null ? s(
      g.el = l(g.children || ""),
      x,
      M
    ) : g.el = m.el;
  }, _e = (m, g, x, M) => {
    [m.el, m.anchor] = F(
      m.children,
      g,
      x,
      M,
      m.el,
      m.anchor
    );
  }, xe = ({ el: m, anchor: g }, x, M) => {
    let I;
    for (; m && m !== g; )
      I = _(m), s(m, x, M), m = I;
    s(g, x, M);
  }, S = ({ el: m, anchor: g }) => {
    let x;
    for (; m && m !== g; )
      x = _(m), i(m), m = x;
    i(g);
  }, R = (m, g, x, M, I, O, q, B, $) => {
    g.type === "svg" ? q = "svg" : g.type === "math" && (q = "mathml"), m == null ? V(
      g,
      x,
      M,
      I,
      O,
      q,
      B,
      $
    ) : qe(
      m,
      g,
      I,
      O,
      q,
      B,
      $
    );
  }, V = (m, g, x, M, I, O, q, B) => {
    let $, P;
    const { props: ie, shapeFlag: H, transition: K, dirs: Q } = m;
    if ($ = m.el = o(
      m.type,
      O,
      ie && ie.is,
      ie
    ), H & 8 ? f($, m.children) : H & 16 && Ee(
      m.children,
      $,
      null,
      M,
      I,
      Fr(m, O),
      q,
      B
    ), Q && Vn(m, null, M, "created"), Y($, m, m.scopeId, q, M), ie) {
      for (const Te in ie)
        Te !== "value" && !Vs(Te) && r($, Te, null, ie[Te], O, M);
      "value" in ie && r($, "value", null, ie.value, O), (P = ie.onVnodeBeforeMount) && on(P, M, m);
    }
    Q && Vn(m, null, M, "beforeMount");
    const ce = mh(I, K);
    ce && K.beforeEnter($), s($, g, x), ((P = ie && ie.onVnodeMounted) || ce || Q) && qt(() => {
      P && on(P, M, m), ce && K.enter($), Q && Vn(m, null, M, "mounted");
    }, I);
  }, Y = (m, g, x, M, I) => {
    if (x && N(m, x), M)
      for (let O = 0; O < M.length; O++)
        N(m, M[O]);
    if (I) {
      let O = I.subTree;
      if (g === O || Tc(O.type) && (O.ssContent === g || O.ssFallback === g)) {
        const q = I.vnode;
        Y(
          m,
          q,
          q.scopeId,
          q.slotScopeIds,
          I.parent
        );
      }
    }
  }, Ee = (m, g, x, M, I, O, q, B, $ = 0) => {
    for (let P = $; P < m.length; P++) {
      const ie = m[P] = B ? In(m[P]) : cn(m[P]);
      G(
        null,
        ie,
        g,
        x,
        M,
        I,
        O,
        q,
        B
      );
    }
  }, qe = (m, g, x, M, I, O, q) => {
    const B = g.el = m.el;
    let { patchFlag: $, dynamicChildren: P, dirs: ie } = g;
    $ |= m.patchFlag & 16;
    const H = m.props || et, K = g.props || et;
    let Q;
    if (x && Kn(x, !1), (Q = K.onVnodeBeforeUpdate) && on(Q, x, g, m), ie && Vn(g, m, x, "beforeUpdate"), x && Kn(x, !0), (H.innerHTML && K.innerHTML == null || H.textContent && K.textContent == null) && f(B, ""), P ? Xe(
      m.dynamicChildren,
      P,
      B,
      x,
      M,
      Fr(g, I),
      O
    ) : q || ae(
      m,
      g,
      B,
      null,
      x,
      M,
      Fr(g, I),
      O,
      !1
    ), $ > 0) {
      if ($ & 16)
        Ie(B, H, K, x, I);
      else if ($ & 2 && H.class !== K.class && r(B, "class", null, K.class, I), $ & 4 && r(B, "style", H.style, K.style, I), $ & 8) {
        const ce = g.dynamicProps;
        for (let Te = 0; Te < ce.length; Te++) {
          const W = ce[Te], We = H[W], Re = K[W];
          (Re !== We || W === "value") && r(B, W, We, Re, I, x);
        }
      }
      $ & 1 && m.children !== g.children && f(B, g.children);
    } else !q && P == null && Ie(B, H, K, x, I);
    ((Q = K.onVnodeUpdated) || ie) && qt(() => {
      Q && on(Q, x, g, m), ie && Vn(g, m, x, "updated");
    }, M);
  }, Xe = (m, g, x, M, I, O, q) => {
    for (let B = 0; B < g.length; B++) {
      const $ = m[B], P = g[B], ie = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        $.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        ($.type === Ue || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Is($, P) || // - In the case of a component, it could contain anything.
        $.shapeFlag & 198) ? w($.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          x
        )
      );
      G(
        $,
        P,
        ie,
        null,
        M,
        I,
        O,
        q,
        !0
      );
    }
  }, Ie = (m, g, x, M, I) => {
    if (g !== x) {
      if (g !== et)
        for (const O in g)
          !Vs(O) && !(O in x) && r(
            m,
            O,
            g[O],
            null,
            I,
            M
          );
      for (const O in x) {
        if (Vs(O)) continue;
        const q = x[O], B = g[O];
        q !== B && O !== "value" && r(m, O, B, q, I, M);
      }
      "value" in x && r(m, "value", g.value, x.value, I);
    }
  }, ve = (m, g, x, M, I, O, q, B, $) => {
    const P = g.el = m ? m.el : a(""), ie = g.anchor = m ? m.anchor : a("");
    let { patchFlag: H, dynamicChildren: K, slotScopeIds: Q } = g;
    Q && (B = B ? B.concat(Q) : Q), m == null ? (s(P, x, M), s(ie, x, M), Ee(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      g.children || [],
      x,
      ie,
      I,
      O,
      q,
      B,
      $
    )) : H > 0 && H & 64 && K && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    m.dynamicChildren ? (Xe(
      m.dynamicChildren,
      K,
      x,
      I,
      O,
      q,
      B
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (g.key != null || I && g === I.subTree) && bc(
      m,
      g,
      !0
      /* shallow */
    )) : ae(
      m,
      g,
      x,
      ie,
      I,
      O,
      q,
      B,
      $
    );
  }, Je = (m, g, x, M, I, O, q, B, $) => {
    g.slotScopeIds = B, m == null ? g.shapeFlag & 512 ? I.ctx.activate(
      g,
      x,
      M,
      q,
      $
    ) : tt(
      g,
      x,
      M,
      I,
      O,
      q,
      $
    ) : at(m, g, $);
  }, tt = (m, g, x, M, I, O, q) => {
    const B = m.component = Ph(
      m,
      M,
      I
    );
    if (oc(m) && (B.ctx.renderer = Ce), Fh(B, !1, q), B.asyncDep) {
      if (I && I.registerDep(B, fe, q), !m.el) {
        const $ = B.subTree = fn(Fn);
        he(null, $, g, x), m.placeholder = $.el;
      }
    } else
      fe(
        B,
        m,
        g,
        x,
        I,
        O,
        q
      );
  }, at = (m, g, x) => {
    const M = g.component = m.component;
    if (Th(m, g, x))
      if (M.asyncDep && !M.asyncResolved) {
        ge(M, g, x);
        return;
      } else
        M.next = g, M.update();
    else
      g.el = m.el, M.vnode = g;
  }, fe = (m, g, x, M, I, O, q) => {
    const B = () => {
      if (m.isMounted) {
        let { next: H, bu: K, u: Q, parent: ce, vnode: Te } = m;
        {
          const h = wc(m);
          if (h) {
            H && (H.el = Te.el, ge(m, H, q)), h.asyncDep.then(() => {
              m.isUnmounted || B();
            });
            return;
          }
        }
        let W = H, We;
        Kn(m, !1), H ? (H.el = Te.el, ge(m, H, q)) : H = Te, K && Li(K), (We = H.props && H.props.onVnodeBeforeUpdate) && on(We, ce, H, Te), Kn(m, !0);
        const Re = $a(m), we = m.subTree;
        m.subTree = Re, G(
          we,
          Re,
          // parent may have changed if it's in a teleport
          w(we.el),
          // anchor may have changed if it's in a fragment
          ut(we),
          m,
          I,
          O
        ), H.el = Re.el, W === null && Sh(m, Re.el), Q && qt(Q, I), (We = H.props && H.props.onVnodeUpdated) && qt(
          () => on(We, ce, H, Te),
          I
        );
      } else {
        let H;
        const { el: K, props: Q } = g, { bm: ce, m: Te, parent: W, root: We, type: Re } = m, we = Xs(g);
        Kn(m, !1), ce && Li(ce), !we && (H = Q && Q.onVnodeBeforeMount) && on(H, W, g), Kn(m, !0);
        {
          We.ce && // @ts-expect-error _def is private
          We.ce._def.shadowRoot !== !1 && We.ce._injectChildStyle(Re);
          const h = m.subTree = $a(m);
          G(
            null,
            h,
            x,
            M,
            m,
            I,
            O
          ), g.el = h.el;
        }
        if (Te && qt(Te, I), !we && (H = Q && Q.onVnodeMounted)) {
          const h = g;
          qt(
            () => on(H, W, h),
            I
          );
        }
        (g.shapeFlag & 256 || W && Xs(W.vnode) && W.vnode.shapeFlag & 256) && m.a && qt(m.a, I), m.isMounted = !0, g = x = M = null;
      }
    };
    m.scope.on();
    const $ = m.effect = new Dl(B);
    m.scope.off();
    const P = m.update = $.run.bind($), ie = m.job = $.runIfDirty.bind($);
    ie.i = m, ie.id = m.uid, $.scheduler = () => Oo(ie), Kn(m, !0), P();
  }, ge = (m, g, x) => {
    g.component = m;
    const M = m.vnode.props;
    m.vnode = g, m.next = null, ch(m, g.props, M, x), dh(m, g.children, x), An(), Ia(m), Tn();
  }, ae = (m, g, x, M, I, O, q, B, $ = !1) => {
    const P = m && m.children, ie = m ? m.shapeFlag : 0, H = g.children, { patchFlag: K, shapeFlag: Q } = g;
    if (K > 0) {
      if (K & 128) {
        st(
          P,
          H,
          x,
          M,
          I,
          O,
          q,
          B,
          $
        );
        return;
      } else if (K & 256) {
        lt(
          P,
          H,
          x,
          M,
          I,
          O,
          q,
          B,
          $
        );
        return;
      }
    }
    Q & 8 ? (ie & 16 && gt(P, I, O), H !== P && f(x, H)) : ie & 16 ? Q & 16 ? st(
      P,
      H,
      x,
      M,
      I,
      O,
      q,
      B,
      $
    ) : gt(P, I, O, !0) : (ie & 8 && f(x, ""), Q & 16 && Ee(
      H,
      x,
      M,
      I,
      O,
      q,
      B,
      $
    ));
  }, lt = (m, g, x, M, I, O, q, B, $) => {
    m = m || ls, g = g || ls;
    const P = m.length, ie = g.length, H = Math.min(P, ie);
    let K;
    for (K = 0; K < H; K++) {
      const Q = g[K] = $ ? In(g[K]) : cn(g[K]);
      G(
        m[K],
        Q,
        x,
        null,
        I,
        O,
        q,
        B,
        $
      );
    }
    P > ie ? gt(
      m,
      I,
      O,
      !0,
      !1,
      H
    ) : Ee(
      g,
      x,
      M,
      I,
      O,
      q,
      B,
      $,
      H
    );
  }, st = (m, g, x, M, I, O, q, B, $) => {
    let P = 0;
    const ie = g.length;
    let H = m.length - 1, K = ie - 1;
    for (; P <= H && P <= K; ) {
      const Q = m[P], ce = g[P] = $ ? In(g[P]) : cn(g[P]);
      if (Is(Q, ce))
        G(
          Q,
          ce,
          x,
          null,
          I,
          O,
          q,
          B,
          $
        );
      else
        break;
      P++;
    }
    for (; P <= H && P <= K; ) {
      const Q = m[H], ce = g[K] = $ ? In(g[K]) : cn(g[K]);
      if (Is(Q, ce))
        G(
          Q,
          ce,
          x,
          null,
          I,
          O,
          q,
          B,
          $
        );
      else
        break;
      H--, K--;
    }
    if (P > H) {
      if (P <= K) {
        const Q = K + 1, ce = Q < ie ? g[Q].el : M;
        for (; P <= K; )
          G(
            null,
            g[P] = $ ? In(g[P]) : cn(g[P]),
            x,
            ce,
            I,
            O,
            q,
            B,
            $
          ), P++;
      }
    } else if (P > K)
      for (; P <= H; )
        be(m[P], I, O, !0), P++;
    else {
      const Q = P, ce = P, Te = /* @__PURE__ */ new Map();
      for (P = ce; P <= K; P++) {
        const A = g[P] = $ ? In(g[P]) : cn(g[P]);
        A.key != null && Te.set(A.key, P);
      }
      let W, We = 0;
      const Re = K - ce + 1;
      let we = !1, h = 0;
      const v = new Array(Re);
      for (P = 0; P < Re; P++) v[P] = 0;
      for (P = Q; P <= H; P++) {
        const A = m[P];
        if (We >= Re) {
          be(A, I, O, !0);
          continue;
        }
        let D;
        if (A.key != null)
          D = Te.get(A.key);
        else
          for (W = ce; W <= K; W++)
            if (v[W - ce] === 0 && Is(A, g[W])) {
              D = W;
              break;
            }
        D === void 0 ? be(A, I, O, !0) : (v[D - ce] = P + 1, D >= h ? h = D : we = !0, G(
          A,
          g[D],
          x,
          null,
          I,
          O,
          q,
          B,
          $
        ), We++);
      }
      const C = we ? _h(v) : ls;
      for (W = C.length - 1, P = Re - 1; P >= 0; P--) {
        const A = ce + P, D = g[A], ee = g[A + 1], J = A + 1 < ie ? (
          // #13559, fallback to el placeholder for unresolved async component
          ee.el || ee.placeholder
        ) : M;
        v[P] === 0 ? G(
          null,
          D,
          x,
          J,
          I,
          O,
          q,
          B,
          $
        ) : we && (W < 0 || P !== C[W] ? Ae(D, x, J, 2) : W--);
      }
    }
  }, Ae = (m, g, x, M, I = null) => {
    const { el: O, type: q, transition: B, children: $, shapeFlag: P } = m;
    if (P & 6) {
      Ae(m.component.subTree, g, x, M);
      return;
    }
    if (P & 128) {
      m.suspense.move(g, x, M);
      return;
    }
    if (P & 64) {
      q.move(m, g, x, Ce);
      return;
    }
    if (q === Ue) {
      s(O, g, x);
      for (let H = 0; H < $.length; H++)
        Ae($[H], g, x, M);
      s(m.anchor, g, x);
      return;
    }
    if (q === Oi) {
      xe(m, g, x);
      return;
    }
    if (M !== 2 && P & 1 && B)
      if (M === 0)
        B.beforeEnter(O), s(O, g, x), qt(() => B.enter(O), I);
      else {
        const { leave: H, delayLeave: K, afterLeave: Q } = B, ce = () => {
          m.ctx.isUnmounted ? i(O) : s(O, g, x);
        }, Te = () => {
          H(O, () => {
            ce(), Q && Q();
          });
        };
        K ? K(O, ce, Te) : Te();
      }
    else
      s(O, g, x);
  }, be = (m, g, x, M = !1, I = !1) => {
    const {
      type: O,
      props: q,
      ref: B,
      children: $,
      dynamicChildren: P,
      shapeFlag: ie,
      patchFlag: H,
      dirs: K,
      cacheIndex: Q
    } = m;
    if (H === -2 && (I = !1), B != null && (An(), Ys(B, null, x, m, !0), Tn()), Q != null && (g.renderCache[Q] = void 0), ie & 256) {
      g.ctx.deactivate(m);
      return;
    }
    const ce = ie & 1 && K, Te = !Xs(m);
    let W;
    if (Te && (W = q && q.onVnodeBeforeUnmount) && on(W, g, m), ie & 6)
      Oe(m.component, x, M);
    else {
      if (ie & 128) {
        m.suspense.unmount(x, M);
        return;
      }
      ce && Vn(m, null, g, "beforeUnmount"), ie & 64 ? m.type.remove(
        m,
        g,
        x,
        Ce,
        M
      ) : P && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !P.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (O !== Ue || H > 0 && H & 64) ? gt(
        P,
        g,
        x,
        !1,
        !0
      ) : (O === Ue && H & 384 || !I && ie & 16) && gt($, g, x), M && He(m);
    }
    (Te && (W = q && q.onVnodeUnmounted) || ce) && qt(() => {
      W && on(W, g, m), ce && Vn(m, null, g, "unmounted");
    }, x);
  }, He = (m) => {
    const { type: g, el: x, anchor: M, transition: I } = m;
    if (g === Ue) {
      rt(x, M);
      return;
    }
    if (g === Oi) {
      S(m);
      return;
    }
    const O = () => {
      i(x), I && !I.persisted && I.afterLeave && I.afterLeave();
    };
    if (m.shapeFlag & 1 && I && !I.persisted) {
      const { leave: q, delayLeave: B } = I, $ = () => q(x, O);
      B ? B(m.el, O, $) : $();
    } else
      O();
  }, rt = (m, g) => {
    let x;
    for (; m !== g; )
      x = _(m), i(m), m = x;
    i(g);
  }, Oe = (m, g, x) => {
    const {
      bum: M,
      scope: I,
      job: O,
      subTree: q,
      um: B,
      m: $,
      a: P,
      parent: ie,
      slots: { __: H }
    } = m;
    Da($), Da(P), M && Li(M), ie && pe(H) && H.forEach((K) => {
      ie.renderCache[K] = void 0;
    }), I.stop(), O && (O.flags |= 8, be(q, m, g, x)), B && qt(B, g), qt(() => {
      m.isUnmounted = !0;
    }, g), g && g.pendingBranch && !g.isUnmounted && m.asyncDep && !m.asyncResolved && m.suspenseId === g.pendingId && (g.deps--, g.deps === 0 && g.resolve());
  }, gt = (m, g, x, M = !1, I = !1, O = 0) => {
    for (let q = O; q < m.length; q++)
      be(m[q], g, x, M, I);
  }, ut = (m) => {
    if (m.shapeFlag & 6)
      return ut(m.component.subTree);
    if (m.shapeFlag & 128)
      return m.suspense.next();
    const g = _(m.anchor || m.el), x = g && g[Uf];
    return x ? _(x) : g;
  };
  let mt = !1;
  const z = (m, g, x) => {
    m == null ? g._vnode && be(g._vnode, null, null, !0) : G(
      g._vnode || null,
      m,
      g,
      null,
      null,
      null,
      x
    ), g._vnode = m, mt || (mt = !0, Ia(), tc(), mt = !1);
  }, Ce = {
    p: G,
    um: be,
    m: Ae,
    r: He,
    mt: tt,
    mc: Ee,
    pc: ae,
    pbc: Xe,
    n: ut,
    o: e
  };
  return {
    render: z,
    hydrate: void 0,
    createApp: oh(z)
  };
}
function Fr({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Kn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function mh(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function bc(e, t, n = !1) {
  const s = e.children, i = t.children;
  if (pe(s) && pe(i))
    for (let r = 0; r < s.length; r++) {
      const o = s[r];
      let a = i[r];
      a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[r] = In(i[r]), a.el = o.el), !n && a.patchFlag !== -2 && bc(o, a)), a.type === fr && (a.el = o.el), a.type === Fn && !a.el && (a.el = o.el);
    }
}
function _h(e) {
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
function wc(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : wc(t);
}
function Da(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
const yh = Symbol.for("v-scx"), vh = () => Ii(yh);
function Gt(e, t, n) {
  return kc(e, t, n);
}
function kc(e, t, n = et) {
  const { immediate: s, deep: i, flush: r, once: o } = n, a = Ct({}, n), l = t && s || !t && r !== "post";
  let d;
  if (ii) {
    if (r === "sync") {
      const N = vh();
      d = N.__watcherHandles || (N.__watcherHandles = []);
    } else if (!l) {
      const N = () => {
      };
      return N.stop = un, N.resume = un, N.pause = un, N;
    }
  }
  const f = Mt;
  a.call = (N, F, G) => dn(N, f, F, G);
  let w = !1;
  r === "post" ? a.scheduler = (N) => {
    qt(N, f && f.suspense);
  } : r !== "sync" && (w = !0, a.scheduler = (N, F) => {
    F ? N() : Oo(N);
  }), a.augmentJob = (N) => {
    t && (N.flags |= 4), w && (N.flags |= 2, f && (N.id = f.uid, N.i = f));
  };
  const _ = Nf(e, t, a);
  return ii && (d ? d.push(_) : l && _()), _;
}
function bh(e, t, n) {
  const s = this.proxy, i = pt(e) ? e.includes(".") ? xc(s, e) : () => s[e] : e.bind(s, s);
  let r;
  ye(t) ? r = t : (r = t.handler, n = t);
  const o = li(this), a = kc(i, r.bind(s), n);
  return o(), a;
}
function xc(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let i = 0; i < n.length && s; i++)
      s = s[n[i]];
    return s;
  };
}
const wh = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Pn(t)}Modifiers`] || e[`${$n(t)}Modifiers`];
function kh(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || et;
  let i = n;
  const r = t.startsWith("update:"), o = r && wh(s, t.slice(7));
  o && (o.trim && (i = n.map((f) => pt(f) ? f.trim() : f)), o.number && (i = n.map(Jr)));
  let a, l = s[a = Lr(t)] || // also try camelCase event handler (#2249)
  s[a = Lr(Pn(t))];
  !l && r && (l = s[a = Lr($n(t))]), l && dn(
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
function Ac(e, t, n = !1) {
  const s = t.emitsCache, i = s.get(e);
  if (i !== void 0)
    return i;
  const r = e.emits;
  let o = {}, a = !1;
  if (!ye(e)) {
    const l = (d) => {
      const f = Ac(d, t, !0);
      f && (a = !0, Ct(o, f));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !r && !a ? (ot(e) && s.set(e, null), null) : (pe(r) ? r.forEach((l) => o[l] = null) : Ct(o, r), ot(e) && s.set(e, o), o);
}
function ur(e, t) {
  return !e || !tr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Ke(e, t[0].toLowerCase() + t.slice(1)) || Ke(e, $n(t)) || Ke(e, t));
}
function $a(e) {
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
    setupState: N,
    ctx: F,
    inheritAttrs: G
  } = e, $e = Ki(e);
  let he, _e;
  try {
    if (n.shapeFlag & 4) {
      const S = i || s, R = S;
      he = cn(
        d.call(
          R,
          S,
          f,
          w,
          N,
          _,
          F
        )
      ), _e = a;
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
      ), _e = t.props ? a : xh(a);
    }
  } catch (S) {
    Js.length = 0, ar(S, e, 1), he = fn(Fn);
  }
  let xe = he;
  if (_e && G !== !1) {
    const S = Object.keys(_e), { shapeFlag: R } = xe;
    S.length && R & 7 && (r && S.some(ko) && (_e = Ah(
      _e,
      r
    )), xe = gs(xe, _e, !1, !0));
  }
  return n.dirs && (xe = gs(xe, null, !1, !0), xe.dirs = xe.dirs ? xe.dirs.concat(n.dirs) : n.dirs), n.transition && Mo(xe, n.transition), he = xe, Ki($e), he;
}
const xh = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || tr(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Ah = (e, t) => {
  const n = {};
  for (const s in e)
    (!ko(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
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
      return s ? Ba(s, o, d) : !!o;
    if (l & 8) {
      const f = t.dynamicProps;
      for (let w = 0; w < f.length; w++) {
        const _ = f[w];
        if (o[_] !== s[_] && !ur(d, _))
          return !0;
      }
    }
  } else
    return (i || a) && (!a || !a.$stable) ? !0 : s === o ? !1 : s ? o ? Ba(s, o, d) : !0 : !!o;
  return !1;
}
function Ba(e, t, n) {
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
function Sh({ vnode: e, parent: t }, n) {
  for (; t; ) {
    const s = t.subTree;
    if (s.suspense && s.suspense.activeBranch === e && (s.el = e.el), s === e)
      (e = t.vnode).el = n, t = t.parent;
    else
      break;
  }
}
const Tc = (e) => e.__isSuspense;
function Eh(e, t) {
  t && t.pendingBranch ? pe(e) ? t.effects.push(...e) : t.effects.push(e) : $f(e);
}
const Ue = Symbol.for("v-fgt"), fr = Symbol.for("v-txt"), Fn = Symbol.for("v-cmt"), Oi = Symbol.for("v-stc"), Js = [];
let Ht = null;
function k(e = !1) {
  Js.push(Ht = e ? null : []);
}
function Ch() {
  Js.pop(), Ht = Js[Js.length - 1] || null;
}
let si = 1;
function Ua(e, t = !1) {
  si += e, e < 0 && Ht && t && (Ht.hasOnce = !0);
}
function Sc(e) {
  return e.dynamicChildren = si > 0 ? Ht || ls : null, Ch(), si > 0 && Ht && Ht.push(e), e;
}
function T(e, t, n, s, i, r) {
  return Sc(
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
function Ec(e, t, n, s, i) {
  return Sc(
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
function Cc(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Is(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Rc = ({ key: e }) => e ?? null, Mi = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? pt(e) || Et(e) || ye(e) ? { i: Yt, r: e, k: t, f: !!n } : e : null);
function y(e, t = null, n = null, s = 0, i = null, r = e === Ue ? 0 : 1, o = !1, a = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Rc(t),
    ref: t && Mi(t),
    scopeId: sc,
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
    ctx: Yt
  };
  return a ? (Fo(l, n), r & 128 && e.normalize(l)) : n && (l.shapeFlag |= pt(n) ? 8 : 16), si > 0 && // avoid a block node from tracking itself
  !o && // has current parent block
  Ht && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || r & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && Ht.push(l), l;
}
const fn = Rh;
function Rh(e, t = null, n = null, s = 0, i = null, r = !1) {
  if ((!e || e === Jf) && (e = Fn), Cc(e)) {
    const a = gs(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Fo(a, n), si > 0 && !r && Ht && (a.shapeFlag & 6 ? Ht[Ht.indexOf(e)] = a : Ht.push(a)), a.patchFlag = -2, a;
  }
  if (Uh(e) && (e = e.__vccOpts), t) {
    t = Lh(t);
    let { class: a, style: l } = t;
    a && !pt(a) && (t.class = Be(a)), ot(l) && (Io(l) && !pe(l) && (l = Ct({}, l)), t.style = ke(l));
  }
  const o = pt(e) ? 1 : Tc(e) ? 128 : zf(e) ? 64 : ot(e) ? 4 : ye(e) ? 2 : 0;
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
function Lh(e) {
  return e ? Io(e) || pc(e) ? Ct({}, e) : e : null;
}
function gs(e, t, n = !1, s = !1) {
  const { props: i, ref: r, patchFlag: o, children: a, transition: l } = e, d = t ? Ih(i || {}, t) : i, f = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: d,
    key: d && Rc(d),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && r ? pe(r) ? r.concat(Mi(t)) : [r, Mi(t)] : Mi(t)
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
    patchFlag: t && e.type !== Ue ? o === -1 ? 16 : o | 16 : o,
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
  return l && s && Mo(
    f,
    l.clone(f)
  ), f;
}
function _n(e = " ", t = 0) {
  return fn(fr, null, e, t);
}
function Dr(e, t) {
  const n = fn(Oi, null, e);
  return n.staticCount = t, n;
}
function se(e = "", t = !1) {
  return t ? (k(), Ec(Fn, null, e)) : fn(Fn, null, e);
}
function cn(e) {
  return e == null || typeof e == "boolean" ? fn(Fn) : pe(e) ? fn(
    Ue,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Cc(e) ? In(e) : fn(fr, null, String(e));
}
function In(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : gs(e);
}
function Fo(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null)
    t = null;
  else if (pe(t))
    n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const i = t.default;
      i && (i._c && (i._d = !1), Fo(e, i()), i._c && (i._d = !0));
      return;
    } else {
      n = 32;
      const i = t._;
      !i && !pc(t) ? t._ctx = Yt : i === 3 && Yt && (Yt.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else ye(t) ? (t = { default: t, _ctx: Yt }, n = 32) : (t = String(t), s & 64 ? (n = 16, t = [_n(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Ih(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const i in s)
      if (i === "class")
        t.class !== s.class && (t.class = Be([t.class, s.class]));
      else if (i === "style")
        t.style = ke([t.style, s.style]);
      else if (tr(i)) {
        const r = t[i], o = s[i];
        o && r !== o && !(pe(r) && r.includes(o)) && (t[i] = r ? [].concat(r, o) : o);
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
const Oh = fc();
let Mh = 0;
function Ph(e, t, n) {
  const s = e.type, i = (t ? t.appContext : e.appContext) || Oh, r = {
    uid: Mh++,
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
    scope: new af(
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
    propsOptions: mc(s, i),
    emitsOptions: Ac(s, i),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: et,
    // inheritAttrs
    inheritAttrs: s.inheritAttrs,
    // state
    ctx: et,
    data: et,
    props: et,
    attrs: et,
    slots: et,
    refs: et,
    setupState: et,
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
  return r.ctx = { _: r }, r.root = t ? t.root : r, r.emit = kh.bind(null, r), e.ce && e.ce(r), r;
}
let Mt = null;
const Nh = () => Mt || Yt;
let Yi, ao;
{
  const e = ir(), t = (n, s) => {
    let i;
    return (i = e[n]) || (i = e[n] = []), i.push(s), (r) => {
      i.length > 1 ? i.forEach((o) => o(r)) : i[0](r);
    };
  };
  Yi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Mt = n
  ), ao = t(
    "__VUE_SSR_SETTERS__",
    (n) => ii = n
  );
}
const li = (e) => {
  const t = Mt;
  return Yi(e), e.scope.on(), () => {
    e.scope.off(), Yi(t);
  };
}, za = () => {
  Mt && Mt.scope.off(), Yi(null);
};
function Lc(e) {
  return e.vnode.shapeFlag & 4;
}
let ii = !1;
function Fh(e, t = !1, n = !1) {
  t && ao(t);
  const { props: s, children: i } = e.vnode, r = Lc(e);
  lh(e, s, r, t), hh(e, i, n || t);
  const o = r ? Dh(e, t) : void 0;
  return t && ao(!1), o;
}
function Dh(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Qf);
  const { setup: s } = n;
  if (s) {
    An();
    const i = e.setupContext = s.length > 1 ? Bh(e) : null, r = li(e), o = oi(
      s,
      e,
      0,
      [
        e.props,
        i
      ]
    ), a = Ll(o);
    if (Tn(), r(), (a || e.sp) && !Xs(e) && rc(e), a) {
      if (o.then(za, za), t)
        return o.then((l) => {
          qa(e, l);
        }).catch((l) => {
          ar(l, e, 0);
        });
      e.asyncDep = o;
    } else
      qa(e, o);
  } else
    Ic(e);
}
function qa(e, t, n) {
  ye(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : ot(t) && (e.setupState = Jl(t)), Ic(e);
}
function Ic(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || un);
  {
    const i = li(e);
    An();
    try {
      eh(e);
    } finally {
      Tn(), i();
    }
  }
}
const $h = {
  get(e, t) {
    return St(e, "get", ""), e[t];
  }
};
function Bh(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, $h),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function hr(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Jl(Cf(e.exposed)), {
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
function Uh(e) {
  return ye(e) && "__vccOpts" in e;
}
const ue = (e, t) => Mf(e, t, ii), zh = "3.5.18";
/**
* @vue/runtime-dom v3.5.18
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let lo;
const Ha = typeof window < "u" && window.trustedTypes;
if (Ha)
  try {
    lo = /* @__PURE__ */ Ha.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Oc = lo ? (e) => lo.createHTML(e) : (e) => e, qh = "http://www.w3.org/2000/svg", Hh = "http://www.w3.org/1998/Math/MathML", vn = typeof document < "u" ? document : null, Wa = vn && /* @__PURE__ */ vn.createElement("template"), Wh = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, s) => {
    const i = t === "svg" ? vn.createElementNS(qh, e) : t === "mathml" ? vn.createElementNS(Hh, e) : n ? vn.createElement(e, { is: n }) : vn.createElement(e);
    return e === "select" && s && s.multiple != null && i.setAttribute("multiple", s.multiple), i;
  },
  createText: (e) => vn.createTextNode(e),
  createComment: (e) => vn.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => vn.querySelector(e),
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
      Wa.innerHTML = Oc(
        s === "svg" ? `<svg>${e}</svg>` : s === "mathml" ? `<math>${e}</math>` : e
      );
      const a = Wa.content;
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
}, jh = Symbol("_vtc");
function Vh(e, t, n) {
  const s = e[jh];
  s && (t = (t ? [t, ...s] : [...s]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const Xi = Symbol("_vod"), Mc = Symbol("_vsh"), Kh = {
  beforeMount(e, { value: t }, { transition: n }) {
    e[Xi] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Os(e, t);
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
  e.style.display = t ? e[Xi] : "none", e[Mc] = !t;
}
const Gh = Symbol(""), Yh = /(^|;)\s*display\s*:/;
function Xh(e, t, n) {
  const s = e.style, i = pt(n);
  let r = !1;
  if (n && !i) {
    if (t)
      if (pt(t))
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
      const o = s[Gh];
      o && (n += ";" + o), s.cssText = n, r = Yh.test(n);
    }
  } else t && e.removeAttribute("style");
  Xi in e && (e[Xi] = r ? s.display : "", e[Mc] && (s.display = "none"));
}
const ja = /\s*!important$/;
function Pi(e, t, n) {
  if (pe(n))
    n.forEach((s) => Pi(e, t, s));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const s = Zh(e, t);
    ja.test(n) ? e.setProperty(
      $n(s),
      n.replace(ja, ""),
      "important"
    ) : e[s] = n;
  }
}
const Va = ["Webkit", "Moz", "ms"], $r = {};
function Zh(e, t) {
  const n = $r[t];
  if (n)
    return n;
  let s = Pn(t);
  if (s !== "filter" && s in e)
    return $r[t] = s;
  s = Ml(s);
  for (let i = 0; i < Va.length; i++) {
    const r = Va[i] + s;
    if (r in e)
      return $r[t] = r;
  }
  return t;
}
const Ka = "http://www.w3.org/1999/xlink";
function Ga(e, t, n, s, i, r = of(t)) {
  s && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ka, t.slice(6, t.length)) : e.setAttributeNS(Ka, t, n) : n == null || r && !Pl(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    r ? "" : Dn(n) ? String(n) : n
  );
}
function Ya(e, t, n, s, i) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Oc(n) : n);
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
    a === "boolean" ? n = Pl(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0);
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
function Jh(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Xa = Symbol("_vei");
function Qh(e, t, n, s, i = null) {
  const r = e[Xa] || (e[Xa] = {}), o = r[t];
  if (s && o)
    o.value = s;
  else {
    const [a, l] = ed(t);
    if (s) {
      const d = r[t] = sd(
        s,
        i
      );
      as(e, a, d, l);
    } else o && (Jh(e, a, o, l), r[t] = void 0);
  }
}
const Za = /(?:Once|Passive|Capture)$/;
function ed(e) {
  let t;
  if (Za.test(e)) {
    t = {};
    let s;
    for (; s = e.match(Za); )
      e = e.slice(0, e.length - s[0].length), t[s[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : $n(e.slice(2)), t];
}
let Br = 0;
const td = /* @__PURE__ */ Promise.resolve(), nd = () => Br || (td.then(() => Br = 0), Br = Date.now());
function sd(e, t) {
  const n = (s) => {
    if (!s._vts)
      s._vts = Date.now();
    else if (s._vts <= n.attached)
      return;
    dn(
      id(s, n.value),
      t,
      5,
      [s]
    );
  };
  return n.value = e, n.attached = nd(), n;
}
function id(e, t) {
  if (pe(t)) {
    const n = e.stopImmediatePropagation;
    return e.stopImmediatePropagation = () => {
      n.call(e), e._stopped = !0;
    }, t.map(
      (s) => (i) => !i._stopped && s && s(i)
    );
  } else
    return t;
}
const Ja = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, rd = (e, t, n, s, i, r) => {
  const o = i === "svg";
  t === "class" ? Vh(e, s, o) : t === "style" ? Xh(e, n, s) : tr(t) ? ko(t) || Qh(e, t, n, s, r) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : od(e, t, s, o)) ? (Ya(e, t, s), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Ga(e, t, s, o, r, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && (/[A-Z]/.test(t) || !pt(s)) ? Ya(e, Pn(t), s, r, t) : (t === "true-value" ? e._trueValue = s : t === "false-value" && (e._falseValue = s), Ga(e, t, s, o));
};
function od(e, t, n, s) {
  if (s)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ja(t) && ye(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const i = e.tagName;
    if (i === "IMG" || i === "VIDEO" || i === "CANVAS" || i === "SOURCE")
      return !1;
  }
  return Ja(t) && pt(n) ? !1 : t in e;
}
const Qa = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return pe(t) ? (n) => Li(t, n) : t;
};
function ad(e) {
  e.target.composing = !0;
}
function el(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const Ur = Symbol("_assign"), Gn = {
  created(e, { modifiers: { lazy: t, trim: n, number: s } }, i) {
    e[Ur] = Qa(i);
    const r = s || i.props && i.props.type === "number";
    as(e, t ? "change" : "input", (o) => {
      if (o.target.composing) return;
      let a = e.value;
      n && (a = a.trim()), r && (a = Jr(a)), e[Ur](a);
    }), n && as(e, "change", () => {
      e.value = e.value.trim();
    }), t || (as(e, "compositionstart", ad), as(e, "compositionend", el), as(e, "change", el));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t }) {
    e.value = t ?? "";
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: s, trim: i, number: r } }, o) {
    if (e[Ur] = Qa(o), e.composing) return;
    const a = (r || e.type === "number") && !/^0\d/.test(e.value) ? Jr(e.value) : e.value, l = t ?? "";
    a !== l && (document.activeElement === e && e.type !== "range" && (s && t === n || i && e.value.trim() === l) || (e.value = l));
  }
}, ld = ["ctrl", "shift", "alt", "meta"], cd = {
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
  exact: (e, t) => ld.some((n) => e[`${n}Key`] && !t.includes(n))
}, Xn = (e, t) => {
  const n = e._withMods || (e._withMods = {}), s = t.join(".");
  return n[s] || (n[s] = (i, ...r) => {
    for (let o = 0; o < t.length; o++) {
      const a = cd[t[o]];
      if (a && a(i, t)) return;
    }
    return e(i, ...r);
  });
}, ud = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, Ni = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), s = t.join(".");
  return n[s] || (n[s] = (i) => {
    if (!("key" in i))
      return;
    const r = $n(i.key);
    if (t.some(
      (o) => o === r || ud[o] === r
    ))
      return e(i);
  });
}, fd = /* @__PURE__ */ Ct({ patchProp: rd }, Wh);
let tl;
function hd() {
  return tl || (tl = ph(fd));
}
const dd = (...e) => {
  const t = hd().createApp(...e), { mount: n } = t;
  return t.mount = (s) => {
    const i = gd(s);
    if (!i) return;
    const r = t._component;
    !ye(r) && !r.render && !r.template && (r.template = i.innerHTML), i.nodeType === 1 && (i.textContent = "");
    const o = n(i, !1, pd(i));
    return i instanceof Element && (i.removeAttribute("v-cloak"), i.setAttribute("data-v-app", "")), o;
  }, t;
};
function pd(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function gd(e) {
  return pt(e) ? document.querySelector(e) : e;
}
const ps = (e) => {
  const t = e.replace("#", ""), n = parseInt(t.substr(0, 2), 16), s = parseInt(t.substr(2, 2), 16), i = parseInt(t.substr(4, 2), 16);
  return (n * 299 + s * 587 + i * 114) / 1e3 < 128;
}, md = (e, t) => {
  const n = e.replace("#", ""), s = parseInt(n.substr(0, 2), 16), i = parseInt(n.substr(2, 2), 16), r = parseInt(n.substr(4, 2), 16), o = ps(e), a = o ? Math.min(255, s + t) : Math.max(0, s - t), l = o ? Math.min(255, i + t) : Math.max(0, i - t), d = o ? Math.min(255, r + t) : Math.max(0, r - t);
  return `#${a.toString(16).padStart(2, "0")}${l.toString(16).padStart(2, "0")}${d.toString(16).padStart(2, "0")}`;
}, Ms = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e), _d = (e) => {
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
function Pc(e) {
  Qn = e;
}
var Qs = { exec: () => null };
function Ge(e, t = "") {
  let n = typeof e == "string" ? e : e.source;
  const s = {
    replace: (i, r) => {
      let o = typeof r == "string" ? r : r.source;
      return o = o.replace(Pt.caret, "$1"), n = n.replace(i, o), s;
    },
    getRegex: () => new RegExp(n, t)
  };
  return s;
}
var Pt = {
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
}, yd = /^(?:[ \t]*(?:\n|$))+/, vd = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/, bd = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/, ci = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/, wd = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/, $o = /(?:[*+-]|\d{1,9}[.)])/, Nc = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/, Fc = Ge(Nc).replace(/bull/g, $o).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex(), kd = Ge(Nc).replace(/bull/g, $o).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(), Bo = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/, xd = /^[^\n]+/, Uo = /(?!\s*\])(?:\\.|[^\[\]\\])+/, Ad = Ge(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", Uo).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(), Td = Ge(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, $o).getRegex(), dr = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul", zo = /<!--(?:-?>|[\s\S]*?(?:-->|$))/, Sd = Ge(
  "^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))",
  "i"
).replace("comment", zo).replace("tag", dr).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(), Dc = Ge(Bo).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex(), Ed = Ge(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", Dc).getRegex(), qo = {
  blockquote: Ed,
  code: vd,
  def: Ad,
  fences: bd,
  heading: wd,
  hr: ci,
  html: Sd,
  lheading: Fc,
  list: Td,
  newline: yd,
  paragraph: Dc,
  table: Qs,
  text: xd
}, nl = Ge(
  "^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)"
).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex(), Cd = {
  ...qo,
  lheading: kd,
  table: nl,
  paragraph: Ge(Bo).replace("hr", ci).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", nl).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)]) ").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", dr).getRegex()
}, Rd = {
  ...qo,
  html: Ge(
    `^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`
  ).replace("comment", zo).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),
  def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,
  heading: /^(#{1,6})(.*)(?:\n+|$)/,
  fences: Qs,
  // fences not supported
  lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,
  paragraph: Ge(Bo).replace("hr", ci).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", Fc).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex()
}, Ld = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/, Id = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/, $c = /^( {2,}|\\)\n(?!\s*$)/, Od = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/, pr = /[\p{P}\p{S}]/u, Ho = /[\s\p{P}\p{S}]/u, Bc = /[^\s\p{P}\p{S}]/u, Md = Ge(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, Ho).getRegex(), Uc = /(?!~)[\p{P}\p{S}]/u, Pd = /(?!~)[\s\p{P}\p{S}]/u, Nd = /(?:[^\s\p{P}\p{S}]|~)/u, Fd = /\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g, zc = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/, Dd = Ge(zc, "u").replace(/punct/g, pr).getRegex(), $d = Ge(zc, "u").replace(/punct/g, Uc).getRegex(), qc = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)", Bd = Ge(qc, "gu").replace(/notPunctSpace/g, Bc).replace(/punctSpace/g, Ho).replace(/punct/g, pr).getRegex(), Ud = Ge(qc, "gu").replace(/notPunctSpace/g, Nd).replace(/punctSpace/g, Pd).replace(/punct/g, Uc).getRegex(), zd = Ge(
  "^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)",
  "gu"
).replace(/notPunctSpace/g, Bc).replace(/punctSpace/g, Ho).replace(/punct/g, pr).getRegex(), qd = Ge(/\\(punct)/, "gu").replace(/punct/g, pr).getRegex(), Hd = Ge(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(), Wd = Ge(zo).replace("(?:-->|$)", "-->").getRegex(), jd = Ge(
  "^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>"
).replace("comment", Wd).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(), Zi = /(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/, Vd = Ge(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label", Zi).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(), Hc = Ge(/^!?\[(label)\]\[(ref)\]/).replace("label", Zi).replace("ref", Uo).getRegex(), Wc = Ge(/^!?\[(ref)\](?:\[\])?/).replace("ref", Uo).getRegex(), Kd = Ge("reflink|nolink(?!\\()", "g").replace("reflink", Hc).replace("nolink", Wc).getRegex(), Wo = {
  _backpedal: Qs,
  // only used for GFM url
  anyPunctuation: qd,
  autolink: Hd,
  blockSkip: Fd,
  br: $c,
  code: Id,
  del: Qs,
  emStrongLDelim: Dd,
  emStrongRDelimAst: Bd,
  emStrongRDelimUnd: zd,
  escape: Ld,
  link: Vd,
  nolink: Wc,
  punctuation: Md,
  reflink: Hc,
  reflinkSearch: Kd,
  tag: jd,
  text: Od,
  url: Qs
}, Gd = {
  ...Wo,
  link: Ge(/^!?\[(label)\]\((.*?)\)/).replace("label", Zi).getRegex(),
  reflink: Ge(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", Zi).getRegex()
}, co = {
  ...Wo,
  emStrongRDelimAst: Ud,
  emStrongLDelim: $d,
  url: Ge(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/, "i").replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),
  _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,
  del: /^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,
  text: /^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/
}, Yd = {
  ...co,
  br: Ge($c).replace("{2,}", "*").getRegex(),
  text: Ge(co.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex()
}, Ti = {
  normal: qo,
  gfm: Cd,
  pedantic: Rd
}, Ps = {
  normal: Wo,
  gfm: co,
  breaks: Yd,
  pedantic: Gd
}, Xd = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, sl = (e) => Xd[e];
function an(e, t) {
  if (t) {
    if (Pt.escapeTest.test(e))
      return e.replace(Pt.escapeReplace, sl);
  } else if (Pt.escapeTestNoEncode.test(e))
    return e.replace(Pt.escapeReplaceNoEncode, sl);
  return e;
}
function il(e) {
  try {
    e = encodeURI(e).replace(Pt.percentDecode, "%");
  } catch {
    return null;
  }
  return e;
}
function rl(e, t) {
  var r;
  const n = e.replace(Pt.findPipe, (o, a, l) => {
    let d = !1, f = a;
    for (; --f >= 0 && l[f] === "\\"; ) d = !d;
    return d ? "|" : " |";
  }), s = n.split(Pt.splitPipe);
  let i = 0;
  if (s[0].trim() || s.shift(), s.length > 0 && !((r = s.at(-1)) != null && r.trim()) && s.pop(), t)
    if (s.length > t)
      s.splice(t);
    else
      for (; s.length < t; ) s.push("");
  for (; i < s.length; i++)
    s[i] = s[i].trim().replace(Pt.slashPipe, "|");
  return s;
}
function Ns(e, t, n) {
  const s = e.length;
  if (s === 0)
    return "";
  let i = 0;
  for (; i < s && e.charAt(s - i - 1) === t; )
    i++;
  return e.slice(0, s - i);
}
function Zd(e, t) {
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
function ol(e, t, n, s, i) {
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
function Jd(e, t, n) {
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
    Qe(this, "options");
    Qe(this, "rules");
    // set by the lexer
    Qe(this, "lexer");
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
        text: this.options.pedantic ? n : Ns(n, `
`)
      };
    }
  }
  fences(e) {
    const t = this.rules.block.fences.exec(e);
    if (t) {
      const n = t[0], s = Jd(n, t[3] || "", this.rules);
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
        const s = Ns(n, "#");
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
        raw: Ns(t[0], `
`)
      };
  }
  blockquote(e) {
    const t = this.rules.block.blockquote.exec(e);
    if (t) {
      let n = Ns(t[0], `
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
          const N = _, F = N.raw + `
` + n.join(`
`), G = this.blockquote(F);
          r[r.length - 1] = G, s = s.substring(0, s.length - N.raw.length) + G.raw, i = i.substring(0, i.length - N.text.length) + G.text;
          break;
        } else if ((_ == null ? void 0 : _.type) === "list") {
          const N = _, F = N.raw + `
` + n.join(`
`), G = this.list(F);
          r[r.length - 1] = G, s = s.substring(0, s.length - _.raw.length) + G.raw, i = i.substring(0, i.length - N.raw.length) + G.raw, n = F.substring(r.at(-1).raw.length).split(`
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
`, 1)[0], N = !w.trim(), F = 0;
        if (this.options.pedantic ? (F = 2, f = w.trimStart()) : N ? F = t[1].length + 1 : (F = t[2].search(this.rules.other.nonSpaceChar), F = F > 4 ? 1 : F, f = w.slice(F), F += t[1].length), N && this.rules.other.blankLine.test(_) && (d += _ + `
`, e = e.substring(_.length + 1), l = !0), !l) {
          const he = this.rules.other.nextBulletRegex(F), _e = this.rules.other.hrRegex(F), xe = this.rules.other.fencesBeginRegex(F), S = this.rules.other.headingBeginRegex(F), R = this.rules.other.htmlBeginRegex(F);
          for (; e; ) {
            const V = e.split(`
`, 1)[0];
            let Y;
            if (_ = V, this.options.pedantic ? (_ = _.replace(this.rules.other.listReplaceNesting, "  "), Y = _) : Y = _.replace(this.rules.other.tabCharGlobal, "    "), xe.test(_) || S.test(_) || R.test(_) || he.test(_) || _e.test(_))
              break;
            if (Y.search(this.rules.other.nonSpaceChar) >= F || !_.trim())
              f += `
` + Y.slice(F);
            else {
              if (N || w.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || xe.test(w) || S.test(w) || _e.test(w))
                break;
              f += `
` + _;
            }
            !N && !_.trim() && (N = !0), d += V + `
`, e = e.substring(V.length + 1), w = Y.slice(F);
          }
        }
        i.loose || (o ? i.loose = !0 : this.rules.other.doubleBlankLine.test(d) && (o = !0));
        let G = null, $e;
        this.options.gfm && (G = this.rules.other.listIsTask.exec(f), G && ($e = G[0] !== "[ ] ", f = f.replace(this.rules.other.listReplaceTask, ""))), i.items.push({
          type: "list_item",
          raw: d,
          task: !!G,
          checked: $e,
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
    const n = rl(t[1]), s = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = (o = t[3]) != null && o.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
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
        r.rows.push(rl(a, r.header.length).map((l, d) => ({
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
        const r = Ns(n.slice(0, -1), "\\");
        if ((n.length - r.length) % 2 === 0)
          return;
      } else {
        const r = Zd(t[2], "()");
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
      return s = s.trim(), this.rules.other.startAngleBracket.test(s) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? s = s.slice(1) : s = s.slice(1, -1)), ol(t, {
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
      return ol(n, i, n[0], this.lexer, this.rules);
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
        const N = _.slice(2, -2);
        return {
          type: "strong",
          raw: _,
          text: N,
          tokens: this.lexer.inlineTokens(N)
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
}, kn = class uo {
  constructor(t) {
    Qe(this, "tokens");
    Qe(this, "options");
    Qe(this, "state");
    Qe(this, "tokenizer");
    Qe(this, "inlineQueue");
    this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = t || Qn, this.options.tokenizer = this.options.tokenizer || new Ji(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = {
      inLink: !1,
      inRawBlock: !1,
      top: !0
    };
    const n = {
      other: Pt,
      block: Ti.normal,
      inline: Ps.normal
    };
    this.options.pedantic ? (n.block = Ti.pedantic, n.inline = Ps.pedantic) : this.options.gfm && (n.block = Ti.gfm, this.options.breaks ? n.inline = Ps.breaks : n.inline = Ps.gfm), this.tokenizer.rules = n;
  }
  /**
   * Expose Rules
   */
  static get rules() {
    return {
      block: Ti,
      inline: Ps
    };
  }
  /**
   * Static Lex Method
   */
  static lex(t, n) {
    return new uo(n).lex(t);
  }
  /**
   * Static Lex Inline Method
   */
  static lexInline(t, n) {
    return new uo(n).inlineTokens(t);
  }
  /**
   * Preprocessing
   */
  lex(t) {
    t = t.replace(Pt.carriageReturn, `
`), this.blockTokens(t, this.tokens);
    for (let n = 0; n < this.inlineQueue.length; n++) {
      const s = this.inlineQueue[n];
      this.inlineTokens(s.src, s.tokens);
    }
    return this.inlineQueue = [], this.tokens;
  }
  blockTokens(t, n = [], s = !1) {
    var i, r, o;
    for (this.options.pedantic && (t = t.replace(Pt.tabCharGlobal, "    ").replace(Pt.spaceLine, "")); t; ) {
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
        const N = t.slice(1);
        let F;
        this.options.extensions.startInline.forEach((G) => {
          F = G.call({ lexer: this }, N), typeof F == "number" && F >= 0 && (_ = Math.min(_, F));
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
    Qe(this, "options");
    Qe(this, "parser");
    this.options = e || Qn;
  }
  space(e) {
    return "";
  }
  code({ text: e, lang: t, escaped: n }) {
    var r;
    const s = (r = (t || "").match(Pt.notSpaceStart)) == null ? void 0 : r[0], i = e.replace(Pt.endingNewline, "") + `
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
    const s = this.parser.parseInline(n), i = il(e);
    if (i === null)
      return s;
    e = i;
    let r = '<a href="' + e + '"';
    return t && (r += ' title="' + an(t) + '"'), r += ">" + s + "</a>", r;
  }
  image({ href: e, title: t, text: n, tokens: s }) {
    s && (n = this.parser.parseInline(s, this.parser.textRenderer));
    const i = il(e);
    if (i === null)
      return an(n);
    e = i;
    let r = `<img src="${e}" alt="${n}"`;
    return t && (r += ` title="${an(t)}"`), r += ">", r;
  }
  text(e) {
    return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : an(e.text);
  }
}, jo = class {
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
}, xn = class fo {
  constructor(t) {
    Qe(this, "options");
    Qe(this, "renderer");
    Qe(this, "textRenderer");
    this.options = t || Qn, this.options.renderer = this.options.renderer || new Qi(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new jo();
  }
  /**
   * Static Parse Method
   */
  static parse(t, n) {
    return new fo(n).parse(t);
  }
  /**
   * Static Parse Inline Method
   */
  static parseInline(t, n) {
    return new fo(n).parseInline(t);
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
}, Xr, Fi = (Xr = class {
  constructor(e) {
    Qe(this, "options");
    Qe(this, "block");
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
    return this.block ? kn.lex : kn.lexInline;
  }
  /**
   * Provide function to parse tokens
   */
  provideParser() {
    return this.block ? xn.parse : xn.parseInline;
  }
}, Qe(Xr, "passThroughHooks", /* @__PURE__ */ new Set([
  "preprocess",
  "postprocess",
  "processAllTokens"
])), Xr), Qd = class {
  constructor(...e) {
    Qe(this, "defaults", Do());
    Qe(this, "options", this.setOptions);
    Qe(this, "parse", this.parseMarkdown(!0));
    Qe(this, "parseInline", this.parseMarkdown(!1));
    Qe(this, "Parser", xn);
    Qe(this, "Renderer", Qi);
    Qe(this, "TextRenderer", jo);
    Qe(this, "Lexer", kn);
    Qe(this, "Tokenizer", Ji);
    Qe(this, "Hooks", Fi);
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
        const i = this.defaults.hooks || new Fi();
        for (const r in n.hooks) {
          if (!(r in i))
            throw new Error(`hook '${r}' does not exist`);
          if (["options", "block"].includes(r))
            continue;
          const o = r, a = n.hooks[o], l = i[o];
          Fi.passThroughHooks.has(r) ? i[o] = (d) => {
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
    return kn.lex(e, t ?? this.defaults);
  }
  parser(e, t) {
    return xn.parse(e, t ?? this.defaults);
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
      const a = r.hooks ? r.hooks.provideLexer() : e ? kn.lex : kn.lexInline, l = r.hooks ? r.hooks.provideParser() : e ? xn.parse : xn.parseInline;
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
}, Jn = new Qd();
function ze(e, t) {
  return Jn.parse(e, t);
}
ze.options = ze.setOptions = function(e) {
  return Jn.setOptions(e), ze.defaults = Jn.defaults, Pc(ze.defaults), ze;
};
ze.getDefaults = Do;
ze.defaults = Qn;
ze.use = function(...e) {
  return Jn.use(...e), ze.defaults = Jn.defaults, Pc(ze.defaults), ze;
};
ze.walkTokens = function(e, t) {
  return Jn.walkTokens(e, t);
};
ze.parseInline = Jn.parseInline;
ze.Parser = xn;
ze.parser = xn.parse;
ze.Renderer = Qi;
ze.TextRenderer = jo;
ze.Lexer = kn;
ze.lexer = kn.lex;
ze.Tokenizer = Ji;
ze.Hooks = Fi;
ze.parse = ze;
ze.options;
ze.setOptions;
ze.use;
ze.walkTokens;
ze.parseInline;
xn.parse;
kn.lex;
/*! @license DOMPurify 3.2.6 | (c) Cure53 and other contributors | Released under the Apache license 2.0 and Mozilla Public License 2.0 | github.com/cure53/DOMPurify/blob/3.2.6/LICENSE */
const {
  entries: jc,
  setPrototypeOf: al,
  isFrozen: ep,
  getPrototypeOf: tp,
  getOwnPropertyDescriptor: np
} = Object;
let {
  freeze: Nt,
  seal: Zt,
  create: Vc
} = Object, {
  apply: ho,
  construct: po
} = typeof Reflect < "u" && Reflect;
Nt || (Nt = function(t) {
  return t;
});
Zt || (Zt = function(t) {
  return t;
});
ho || (ho = function(t, n, s) {
  return t.apply(n, s);
});
po || (po = function(t, n) {
  return new t(...n);
});
const Si = Ft(Array.prototype.forEach), sp = Ft(Array.prototype.lastIndexOf), ll = Ft(Array.prototype.pop), Fs = Ft(Array.prototype.push), ip = Ft(Array.prototype.splice), Di = Ft(String.prototype.toLowerCase), zr = Ft(String.prototype.toString), cl = Ft(String.prototype.match), Ds = Ft(String.prototype.replace), rp = Ft(String.prototype.indexOf), op = Ft(String.prototype.trim), Qt = Ft(Object.prototype.hasOwnProperty), Lt = Ft(RegExp.prototype.test), $s = ap(TypeError);
function Ft(e) {
  return function(t) {
    t instanceof RegExp && (t.lastIndex = 0);
    for (var n = arguments.length, s = new Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++)
      s[i - 1] = arguments[i];
    return ho(e, t, s);
  };
}
function ap(e) {
  return function() {
    for (var t = arguments.length, n = new Array(t), s = 0; s < t; s++)
      n[s] = arguments[s];
    return po(e, n);
  };
}
function Le(e, t) {
  let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Di;
  al && al(e, null);
  let s = t.length;
  for (; s--; ) {
    let i = t[s];
    if (typeof i == "string") {
      const r = n(i);
      r !== i && (ep(t) || (t[s] = r), i = r);
    }
    e[i] = !0;
  }
  return e;
}
function lp(e) {
  for (let t = 0; t < e.length; t++)
    Qt(e, t) || (e[t] = null);
  return e;
}
function yn(e) {
  const t = Vc(null);
  for (const [n, s] of jc(e))
    Qt(e, n) && (Array.isArray(s) ? t[n] = lp(s) : s && typeof s == "object" && s.constructor === Object ? t[n] = yn(s) : t[n] = s);
  return t;
}
function Bs(e, t) {
  for (; e !== null; ) {
    const s = np(e, t);
    if (s) {
      if (s.get)
        return Ft(s.get);
      if (typeof s.value == "function")
        return Ft(s.value);
    }
    e = tp(e);
  }
  function n() {
    return null;
  }
  return n;
}
const ul = Nt(["a", "abbr", "acronym", "address", "area", "article", "aside", "audio", "b", "bdi", "bdo", "big", "blink", "blockquote", "body", "br", "button", "canvas", "caption", "center", "cite", "code", "col", "colgroup", "content", "data", "datalist", "dd", "decorator", "del", "details", "dfn", "dialog", "dir", "div", "dl", "dt", "element", "em", "fieldset", "figcaption", "figure", "font", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hgroup", "hr", "html", "i", "img", "input", "ins", "kbd", "label", "legend", "li", "main", "map", "mark", "marquee", "menu", "menuitem", "meter", "nav", "nobr", "ol", "optgroup", "option", "output", "p", "picture", "pre", "progress", "q", "rp", "rt", "ruby", "s", "samp", "section", "select", "shadow", "small", "source", "spacer", "span", "strike", "strong", "style", "sub", "summary", "sup", "table", "tbody", "td", "template", "textarea", "tfoot", "th", "thead", "time", "tr", "track", "tt", "u", "ul", "var", "video", "wbr"]), qr = Nt(["svg", "a", "altglyph", "altglyphdef", "altglyphitem", "animatecolor", "animatemotion", "animatetransform", "circle", "clippath", "defs", "desc", "ellipse", "filter", "font", "g", "glyph", "glyphref", "hkern", "image", "line", "lineargradient", "marker", "mask", "metadata", "mpath", "path", "pattern", "polygon", "polyline", "radialgradient", "rect", "stop", "style", "switch", "symbol", "text", "textpath", "title", "tref", "tspan", "view", "vkern"]), Hr = Nt(["feBlend", "feColorMatrix", "feComponentTransfer", "feComposite", "feConvolveMatrix", "feDiffuseLighting", "feDisplacementMap", "feDistantLight", "feDropShadow", "feFlood", "feFuncA", "feFuncB", "feFuncG", "feFuncR", "feGaussianBlur", "feImage", "feMerge", "feMergeNode", "feMorphology", "feOffset", "fePointLight", "feSpecularLighting", "feSpotLight", "feTile", "feTurbulence"]), cp = Nt(["animate", "color-profile", "cursor", "discard", "font-face", "font-face-format", "font-face-name", "font-face-src", "font-face-uri", "foreignobject", "hatch", "hatchpath", "mesh", "meshgradient", "meshpatch", "meshrow", "missing-glyph", "script", "set", "solidcolor", "unknown", "use"]), Wr = Nt(["math", "menclose", "merror", "mfenced", "mfrac", "mglyph", "mi", "mlabeledtr", "mmultiscripts", "mn", "mo", "mover", "mpadded", "mphantom", "mroot", "mrow", "ms", "mspace", "msqrt", "mstyle", "msub", "msup", "msubsup", "mtable", "mtd", "mtext", "mtr", "munder", "munderover", "mprescripts"]), up = Nt(["maction", "maligngroup", "malignmark", "mlongdiv", "mscarries", "mscarry", "msgroup", "mstack", "msline", "msrow", "semantics", "annotation", "annotation-xml", "mprescripts", "none"]), fl = Nt(["#text"]), hl = Nt(["accept", "action", "align", "alt", "autocapitalize", "autocomplete", "autopictureinpicture", "autoplay", "background", "bgcolor", "border", "capture", "cellpadding", "cellspacing", "checked", "cite", "class", "clear", "color", "cols", "colspan", "controls", "controlslist", "coords", "crossorigin", "datetime", "decoding", "default", "dir", "disabled", "disablepictureinpicture", "disableremoteplayback", "download", "draggable", "enctype", "enterkeyhint", "face", "for", "headers", "height", "hidden", "high", "href", "hreflang", "id", "inputmode", "integrity", "ismap", "kind", "label", "lang", "list", "loading", "loop", "low", "max", "maxlength", "media", "method", "min", "minlength", "multiple", "muted", "name", "nonce", "noshade", "novalidate", "nowrap", "open", "optimum", "pattern", "placeholder", "playsinline", "popover", "popovertarget", "popovertargetaction", "poster", "preload", "pubdate", "radiogroup", "readonly", "rel", "required", "rev", "reversed", "role", "rows", "rowspan", "spellcheck", "scope", "selected", "shape", "size", "sizes", "span", "srclang", "start", "src", "srcset", "step", "style", "summary", "tabindex", "title", "translate", "type", "usemap", "valign", "value", "width", "wrap", "xmlns", "slot"]), jr = Nt(["accent-height", "accumulate", "additive", "alignment-baseline", "amplitude", "ascent", "attributename", "attributetype", "azimuth", "basefrequency", "baseline-shift", "begin", "bias", "by", "class", "clip", "clippathunits", "clip-path", "clip-rule", "color", "color-interpolation", "color-interpolation-filters", "color-profile", "color-rendering", "cx", "cy", "d", "dx", "dy", "diffuseconstant", "direction", "display", "divisor", "dur", "edgemode", "elevation", "end", "exponent", "fill", "fill-opacity", "fill-rule", "filter", "filterunits", "flood-color", "flood-opacity", "font-family", "font-size", "font-size-adjust", "font-stretch", "font-style", "font-variant", "font-weight", "fx", "fy", "g1", "g2", "glyph-name", "glyphref", "gradientunits", "gradienttransform", "height", "href", "id", "image-rendering", "in", "in2", "intercept", "k", "k1", "k2", "k3", "k4", "kerning", "keypoints", "keysplines", "keytimes", "lang", "lengthadjust", "letter-spacing", "kernelmatrix", "kernelunitlength", "lighting-color", "local", "marker-end", "marker-mid", "marker-start", "markerheight", "markerunits", "markerwidth", "maskcontentunits", "maskunits", "max", "mask", "media", "method", "mode", "min", "name", "numoctaves", "offset", "operator", "opacity", "order", "orient", "orientation", "origin", "overflow", "paint-order", "path", "pathlength", "patterncontentunits", "patterntransform", "patternunits", "points", "preservealpha", "preserveaspectratio", "primitiveunits", "r", "rx", "ry", "radius", "refx", "refy", "repeatcount", "repeatdur", "restart", "result", "rotate", "scale", "seed", "shape-rendering", "slope", "specularconstant", "specularexponent", "spreadmethod", "startoffset", "stddeviation", "stitchtiles", "stop-color", "stop-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "stroke-miterlimit", "stroke-opacity", "stroke", "stroke-width", "style", "surfacescale", "systemlanguage", "tabindex", "tablevalues", "targetx", "targety", "transform", "transform-origin", "text-anchor", "text-decoration", "text-rendering", "textlength", "type", "u1", "u2", "unicode", "values", "viewbox", "visibility", "version", "vert-adv-y", "vert-origin-x", "vert-origin-y", "width", "word-spacing", "wrap", "writing-mode", "xchannelselector", "ychannelselector", "x", "x1", "x2", "xmlns", "y", "y1", "y2", "z", "zoomandpan"]), dl = Nt(["accent", "accentunder", "align", "bevelled", "close", "columnsalign", "columnlines", "columnspan", "denomalign", "depth", "dir", "display", "displaystyle", "encoding", "fence", "frame", "height", "href", "id", "largeop", "length", "linethickness", "lspace", "lquote", "mathbackground", "mathcolor", "mathsize", "mathvariant", "maxsize", "minsize", "movablelimits", "notation", "numalign", "open", "rowalign", "rowlines", "rowspacing", "rowspan", "rspace", "rquote", "scriptlevel", "scriptminsize", "scriptsizemultiplier", "selection", "separator", "separators", "stretchy", "subscriptshift", "supscriptshift", "symmetric", "voffset", "width", "xmlns"]), Ei = Nt(["xlink:href", "xml:id", "xlink:title", "xml:space", "xmlns:xlink"]), fp = Zt(/\{\{[\w\W]*|[\w\W]*\}\}/gm), hp = Zt(/<%[\w\W]*|[\w\W]*%>/gm), dp = Zt(/\$\{[\w\W]*/gm), pp = Zt(/^data-[\-\w.\u00B7-\uFFFF]+$/), gp = Zt(/^aria-[\-\w]+$/), Kc = Zt(
  /^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i
  // eslint-disable-line no-useless-escape
), mp = Zt(/^(?:\w+script|data):/i), _p = Zt(
  /[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g
  // eslint-disable-line no-control-regex
), Gc = Zt(/^html$/i), yp = Zt(/^[a-z][.\w]*(-[.\w]+)+$/i);
var pl = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ARIA_ATTR: gp,
  ATTR_WHITESPACE: _p,
  CUSTOM_ELEMENT: yp,
  DATA_ATTR: pp,
  DOCTYPE_NAME: Gc,
  ERB_EXPR: hp,
  IS_ALLOWED_URI: Kc,
  IS_SCRIPT_OR_DATA: mp,
  MUSTACHE_EXPR: fp,
  TMPLIT_EXPR: dp
});
const Us = {
  element: 1,
  text: 3,
  // Deprecated
  progressingInstruction: 7,
  comment: 8,
  document: 9
}, vp = function() {
  return typeof window > "u" ? null : window;
}, bp = function(t, n) {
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
}, gl = function() {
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
function Yc() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : vp();
  const t = (re) => Yc(re);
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
    trustedTypes: N
  } = e, F = l.prototype, G = Bs(F, "cloneNode"), $e = Bs(F, "remove"), he = Bs(F, "nextSibling"), _e = Bs(F, "childNodes"), xe = Bs(F, "parentNode");
  if (typeof o == "function") {
    const re = n.createElement("template");
    re.content && re.content.ownerDocument && (n = re.content.ownerDocument);
  }
  let S, R = "";
  const {
    implementation: V,
    createNodeIterator: Y,
    createDocumentFragment: Ee,
    getElementsByTagName: qe
  } = n, {
    importNode: Xe
  } = s;
  let Ie = gl();
  t.isSupported = typeof jc == "function" && typeof xe == "function" && V && V.createHTMLDocument !== void 0;
  const {
    MUSTACHE_EXPR: ve,
    ERB_EXPR: Je,
    TMPLIT_EXPR: tt,
    DATA_ATTR: at,
    ARIA_ATTR: fe,
    IS_SCRIPT_OR_DATA: ge,
    ATTR_WHITESPACE: ae,
    CUSTOM_ELEMENT: lt
  } = pl;
  let {
    IS_ALLOWED_URI: st
  } = pl, Ae = null;
  const be = Le({}, [...ul, ...qr, ...Hr, ...Wr, ...fl]);
  let He = null;
  const rt = Le({}, [...hl, ...jr, ...dl, ...Ei]);
  let Oe = Object.seal(Vc(null, {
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
  })), gt = null, ut = null, mt = !0, z = !0, Ce = !1, le = !0, m = !1, g = !0, x = !1, M = !1, I = !1, O = !1, q = !1, B = !1, $ = !0, P = !1;
  const ie = "user-content-";
  let H = !0, K = !1, Q = {}, ce = null;
  const Te = Le({}, ["annotation-xml", "audio", "colgroup", "desc", "foreignobject", "head", "iframe", "math", "mi", "mn", "mo", "ms", "mtext", "noembed", "noframes", "noscript", "plaintext", "script", "style", "svg", "template", "thead", "title", "video", "xmp"]);
  let W = null;
  const We = Le({}, ["audio", "video", "img", "source", "image", "track"]);
  let Re = null;
  const we = Le({}, ["alt", "class", "for", "id", "label", "name", "pattern", "placeholder", "role", "summary", "title", "value", "style", "xmlns"]), h = "http://www.w3.org/1998/Math/MathML", v = "http://www.w3.org/2000/svg", C = "http://www.w3.org/1999/xhtml";
  let A = C, D = !1, ee = null;
  const J = Le({}, [h, v, C], zr);
  let de = Le({}, ["mi", "mo", "mn", "ms", "mtext"]), Se = Le({}, ["annotation-xml"]);
  const Ye = Le({}, ["title", "style", "font", "a", "script"]);
  let Ne = null;
  const _t = ["application/xhtml+xml", "text/html"], wt = "text/html";
  let Fe = null, ft = null;
  const ui = n.createElement("form"), Dt = function(b) {
    return b instanceof RegExp || b instanceof Function;
  }, _s = function() {
    let b = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if (!(ft && ft === b)) {
      if ((!b || typeof b != "object") && (b = {}), b = yn(b), Ne = // eslint-disable-next-line unicorn/prefer-includes
      _t.indexOf(b.PARSER_MEDIA_TYPE) === -1 ? wt : b.PARSER_MEDIA_TYPE, Fe = Ne === "application/xhtml+xml" ? zr : Di, Ae = Qt(b, "ALLOWED_TAGS") ? Le({}, b.ALLOWED_TAGS, Fe) : be, He = Qt(b, "ALLOWED_ATTR") ? Le({}, b.ALLOWED_ATTR, Fe) : rt, ee = Qt(b, "ALLOWED_NAMESPACES") ? Le({}, b.ALLOWED_NAMESPACES, zr) : J, Re = Qt(b, "ADD_URI_SAFE_ATTR") ? Le(yn(we), b.ADD_URI_SAFE_ATTR, Fe) : we, W = Qt(b, "ADD_DATA_URI_TAGS") ? Le(yn(We), b.ADD_DATA_URI_TAGS, Fe) : We, ce = Qt(b, "FORBID_CONTENTS") ? Le({}, b.FORBID_CONTENTS, Fe) : Te, gt = Qt(b, "FORBID_TAGS") ? Le({}, b.FORBID_TAGS, Fe) : yn({}), ut = Qt(b, "FORBID_ATTR") ? Le({}, b.FORBID_ATTR, Fe) : yn({}), Q = Qt(b, "USE_PROFILES") ? b.USE_PROFILES : !1, mt = b.ALLOW_ARIA_ATTR !== !1, z = b.ALLOW_DATA_ATTR !== !1, Ce = b.ALLOW_UNKNOWN_PROTOCOLS || !1, le = b.ALLOW_SELF_CLOSE_IN_ATTR !== !1, m = b.SAFE_FOR_TEMPLATES || !1, g = b.SAFE_FOR_XML !== !1, x = b.WHOLE_DOCUMENT || !1, O = b.RETURN_DOM || !1, q = b.RETURN_DOM_FRAGMENT || !1, B = b.RETURN_TRUSTED_TYPE || !1, I = b.FORCE_BODY || !1, $ = b.SANITIZE_DOM !== !1, P = b.SANITIZE_NAMED_PROPS || !1, H = b.KEEP_CONTENT !== !1, K = b.IN_PLACE || !1, st = b.ALLOWED_URI_REGEXP || Kc, A = b.NAMESPACE || C, de = b.MATHML_TEXT_INTEGRATION_POINTS || de, Se = b.HTML_INTEGRATION_POINTS || Se, Oe = b.CUSTOM_ELEMENT_HANDLING || {}, b.CUSTOM_ELEMENT_HANDLING && Dt(b.CUSTOM_ELEMENT_HANDLING.tagNameCheck) && (Oe.tagNameCheck = b.CUSTOM_ELEMENT_HANDLING.tagNameCheck), b.CUSTOM_ELEMENT_HANDLING && Dt(b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck) && (Oe.attributeNameCheck = b.CUSTOM_ELEMENT_HANDLING.attributeNameCheck), b.CUSTOM_ELEMENT_HANDLING && typeof b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements == "boolean" && (Oe.allowCustomizedBuiltInElements = b.CUSTOM_ELEMENT_HANDLING.allowCustomizedBuiltInElements), m && (z = !1), q && (O = !0), Q && (Ae = Le({}, fl), He = [], Q.html === !0 && (Le(Ae, ul), Le(He, hl)), Q.svg === !0 && (Le(Ae, qr), Le(He, jr), Le(He, Ei)), Q.svgFilters === !0 && (Le(Ae, Hr), Le(He, jr), Le(He, Ei)), Q.mathMl === !0 && (Le(Ae, Wr), Le(He, dl), Le(He, Ei))), b.ADD_TAGS && (Ae === be && (Ae = yn(Ae)), Le(Ae, b.ADD_TAGS, Fe)), b.ADD_ATTR && (He === rt && (He = yn(He)), Le(He, b.ADD_ATTR, Fe)), b.ADD_URI_SAFE_ATTR && Le(Re, b.ADD_URI_SAFE_ATTR, Fe), b.FORBID_CONTENTS && (ce === Te && (ce = yn(ce)), Le(ce, b.FORBID_CONTENTS, Fe)), H && (Ae["#text"] = !0), x && Le(Ae, ["html", "head", "body"]), Ae.table && (Le(Ae, ["tbody"]), delete gt.tbody), b.TRUSTED_TYPES_POLICY) {
        if (typeof b.TRUSTED_TYPES_POLICY.createHTML != "function")
          throw $s('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
        if (typeof b.TRUSTED_TYPES_POLICY.createScriptURL != "function")
          throw $s('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
        S = b.TRUSTED_TYPES_POLICY, R = S.createHTML("");
      } else
        S === void 0 && (S = bp(N, i)), S !== null && typeof R == "string" && (R = S.createHTML(""));
      Nt && Nt(b), ft = b;
    }
  }, ys = Le({}, [...qr, ...Hr, ...cp]), Ut = Le({}, [...Wr, ...up]), _r = function(b) {
    let U = xe(b);
    (!U || !U.tagName) && (U = {
      namespaceURI: A,
      tagName: "template"
    });
    const Z = Di(b.tagName), Ze = Di(U.tagName);
    return ee[b.namespaceURI] ? b.namespaceURI === v ? U.namespaceURI === C ? Z === "svg" : U.namespaceURI === h ? Z === "svg" && (Ze === "annotation-xml" || de[Ze]) : !!ys[Z] : b.namespaceURI === h ? U.namespaceURI === C ? Z === "math" : U.namespaceURI === v ? Z === "math" && Se[Ze] : !!Ut[Z] : b.namespaceURI === C ? U.namespaceURI === v && !Se[Ze] || U.namespaceURI === h && !de[Ze] ? !1 : !Ut[Z] && (Ye[Z] || !ys[Z]) : !!(Ne === "application/xhtml+xml" && ee[b.namespaceURI]) : !1;
  }, Tt = function(b) {
    Fs(t.removed, {
      element: b
    });
    try {
      xe(b).removeChild(b);
    } catch {
      $e(b);
    }
  }, nn = function(b, U) {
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
          Tt(U);
        } catch {
        }
      else
        try {
          U.setAttribute(b, "");
        } catch {
        }
  }, fi = function(b) {
    let U = null, Z = null;
    if (I)
      b = "<remove></remove>" + b;
    else {
      const ct = cl(b, /^[\r\n\t ]+/);
      Z = ct && ct[0];
    }
    Ne === "application/xhtml+xml" && A === C && (b = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + b + "</body></html>");
    const Ze = S ? S.createHTML(b) : b;
    if (A === C)
      try {
        U = new _().parseFromString(Ze, Ne);
      } catch {
      }
    if (!U || !U.documentElement) {
      U = V.createDocument(A, "template", null);
      try {
        U.documentElement.innerHTML = D ? R : Ze;
      } catch {
      }
    }
    const it = U.body || U.documentElement;
    return b && Z && it.insertBefore(n.createTextNode(Z), it.childNodes[0] || null), A === C ? qe.call(U, x ? "html" : "body")[0] : x ? U.documentElement : it;
  }, Bn = function(b) {
    return Y.call(
      b.ownerDocument || b,
      b,
      // eslint-disable-next-line no-bitwise
      d.SHOW_ELEMENT | d.SHOW_COMMENT | d.SHOW_TEXT | d.SHOW_PROCESSING_INSTRUCTION | d.SHOW_CDATA_SECTION,
      null
    );
  }, es = function(b) {
    return b instanceof w && (typeof b.nodeName != "string" || typeof b.textContent != "string" || typeof b.removeChild != "function" || !(b.attributes instanceof f) || typeof b.removeAttribute != "function" || typeof b.setAttribute != "function" || typeof b.namespaceURI != "string" || typeof b.insertBefore != "function" || typeof b.hasChildNodes != "function");
  }, vs = function(b) {
    return typeof a == "function" && b instanceof a;
  };
  function Wt(re, b, U) {
    Si(re, (Z) => {
      Z.call(t, b, U, ft);
    });
  }
  const bs = function(b) {
    let U = null;
    if (Wt(Ie.beforeSanitizeElements, b, null), es(b))
      return Tt(b), !0;
    const Z = Fe(b.nodeName);
    if (Wt(Ie.uponSanitizeElement, b, {
      tagName: Z,
      allowedTags: Ae
    }), g && b.hasChildNodes() && !vs(b.firstElementChild) && Lt(/<[/\w!]/g, b.innerHTML) && Lt(/<[/\w!]/g, b.textContent) || b.nodeType === Us.progressingInstruction || g && b.nodeType === Us.comment && Lt(/<[/\w]/g, b.data))
      return Tt(b), !0;
    if (!Ae[Z] || gt[Z]) {
      if (!gt[Z] && ks(Z) && (Oe.tagNameCheck instanceof RegExp && Lt(Oe.tagNameCheck, Z) || Oe.tagNameCheck instanceof Function && Oe.tagNameCheck(Z)))
        return !1;
      if (H && !ce[Z]) {
        const Ze = xe(b) || b.parentNode, it = _e(b) || b.childNodes;
        if (it && Ze) {
          const ct = it.length;
          for (let yt = ct - 1; yt >= 0; --yt) {
            const jt = G(it[yt], !0);
            jt.__removalCount = (b.__removalCount || 0) + 1, Ze.insertBefore(jt, he(b));
          }
        }
      }
      return Tt(b), !0;
    }
    return b instanceof l && !_r(b) || (Z === "noscript" || Z === "noembed" || Z === "noframes") && Lt(/<\/no(script|embed|frames)/i, b.innerHTML) ? (Tt(b), !0) : (m && b.nodeType === Us.text && (U = b.textContent, Si([ve, Je, tt], (Ze) => {
      U = Ds(U, Ze, " ");
    }), b.textContent !== U && (Fs(t.removed, {
      element: b.cloneNode()
    }), b.textContent = U)), Wt(Ie.afterSanitizeElements, b, null), !1);
  }, ws = function(b, U, Z) {
    if ($ && (U === "id" || U === "name") && (Z in n || Z in ui))
      return !1;
    if (!(z && !ut[U] && Lt(at, U))) {
      if (!(mt && Lt(fe, U))) {
        if (!He[U] || ut[U]) {
          if (
            // First condition does a very basic check if a) it's basically a valid custom element tagname AND
            // b) if the tagName passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            // and c) if the attribute name passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.attributeNameCheck
            !(ks(b) && (Oe.tagNameCheck instanceof RegExp && Lt(Oe.tagNameCheck, b) || Oe.tagNameCheck instanceof Function && Oe.tagNameCheck(b)) && (Oe.attributeNameCheck instanceof RegExp && Lt(Oe.attributeNameCheck, U) || Oe.attributeNameCheck instanceof Function && Oe.attributeNameCheck(U)) || // Alternative, second condition checks if it's an `is`-attribute, AND
            // the value passes whatever the user has configured for CUSTOM_ELEMENT_HANDLING.tagNameCheck
            U === "is" && Oe.allowCustomizedBuiltInElements && (Oe.tagNameCheck instanceof RegExp && Lt(Oe.tagNameCheck, Z) || Oe.tagNameCheck instanceof Function && Oe.tagNameCheck(Z)))
          ) return !1;
        } else if (!Re[U]) {
          if (!Lt(st, Ds(Z, ae, ""))) {
            if (!((U === "src" || U === "xlink:href" || U === "href") && b !== "script" && rp(Z, "data:") === 0 && W[b])) {
              if (!(Ce && !Lt(ge, Ds(Z, ae, "")))) {
                if (Z)
                  return !1;
              }
            }
          }
        }
      }
    }
    return !0;
  }, ks = function(b) {
    return b !== "annotation-xml" && cl(b, lt);
  }, hi = function(b) {
    Wt(Ie.beforeSanitizeAttributes, b, null);
    const {
      attributes: U
    } = b;
    if (!U || es(b))
      return;
    const Z = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: He,
      forceKeepAttr: void 0
    };
    let Ze = U.length;
    for (; Ze--; ) {
      const it = U[Ze], {
        name: ct,
        namespaceURI: yt,
        value: jt
      } = it, Un = Fe(ct), ts = jt;
      let ht = ct === "value" ? ts : op(ts);
      if (Z.attrName = Un, Z.attrValue = ht, Z.keepAttr = !0, Z.forceKeepAttr = void 0, Wt(Ie.uponSanitizeAttribute, b, Z), ht = Z.attrValue, P && (Un === "id" || Un === "name") && (nn(ct, b), ht = ie + ht), g && Lt(/((--!?|])>)|<\/(style|title)/i, ht)) {
        nn(ct, b);
        continue;
      }
      if (Z.forceKeepAttr)
        continue;
      if (!Z.keepAttr) {
        nn(ct, b);
        continue;
      }
      if (!le && Lt(/\/>/i, ht)) {
        nn(ct, b);
        continue;
      }
      m && Si([ve, Je, tt], (pi) => {
        ht = Ds(ht, pi, " ");
      });
      const di = Fe(b.nodeName);
      if (!ws(di, Un, ht)) {
        nn(ct, b);
        continue;
      }
      if (S && typeof N == "object" && typeof N.getAttributeType == "function" && !yt)
        switch (N.getAttributeType(di, Un)) {
          case "TrustedHTML": {
            ht = S.createHTML(ht);
            break;
          }
          case "TrustedScriptURL": {
            ht = S.createScriptURL(ht);
            break;
          }
        }
      if (ht !== ts)
        try {
          yt ? b.setAttributeNS(yt, ct, ht) : b.setAttribute(ct, ht), es(b) ? Tt(b) : ll(t.removed);
        } catch {
          nn(ct, b);
        }
    }
    Wt(Ie.afterSanitizeAttributes, b, null);
  }, xs = function re(b) {
    let U = null;
    const Z = Bn(b);
    for (Wt(Ie.beforeSanitizeShadowDOM, b, null); U = Z.nextNode(); )
      Wt(Ie.uponSanitizeShadowNode, U, null), bs(U), hi(U), U.content instanceof r && re(U.content);
    Wt(Ie.afterSanitizeShadowDOM, b, null);
  };
  return t.sanitize = function(re) {
    let b = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, U = null, Z = null, Ze = null, it = null;
    if (D = !re, D && (re = "<!-->"), typeof re != "string" && !vs(re))
      if (typeof re.toString == "function") {
        if (re = re.toString(), typeof re != "string")
          throw $s("dirty is not a string, aborting");
      } else
        throw $s("toString is not a function");
    if (!t.isSupported)
      return re;
    if (M || _s(b), t.removed = [], typeof re == "string" && (K = !1), K) {
      if (re.nodeName) {
        const jt = Fe(re.nodeName);
        if (!Ae[jt] || gt[jt])
          throw $s("root node is forbidden and cannot be sanitized in-place");
      }
    } else if (re instanceof a)
      U = fi("<!---->"), Z = U.ownerDocument.importNode(re, !0), Z.nodeType === Us.element && Z.nodeName === "BODY" || Z.nodeName === "HTML" ? U = Z : U.appendChild(Z);
    else {
      if (!O && !m && !x && // eslint-disable-next-line unicorn/prefer-includes
      re.indexOf("<") === -1)
        return S && B ? S.createHTML(re) : re;
      if (U = fi(re), !U)
        return O ? null : B ? R : "";
    }
    U && I && Tt(U.firstChild);
    const ct = Bn(K ? re : U);
    for (; Ze = ct.nextNode(); )
      bs(Ze), hi(Ze), Ze.content instanceof r && xs(Ze.content);
    if (K)
      return re;
    if (O) {
      if (q)
        for (it = Ee.call(U.ownerDocument); U.firstChild; )
          it.appendChild(U.firstChild);
      else
        it = U;
      return (He.shadowroot || He.shadowrootmode) && (it = Xe.call(s, it, !0)), it;
    }
    let yt = x ? U.outerHTML : U.innerHTML;
    return x && Ae["!doctype"] && U.ownerDocument && U.ownerDocument.doctype && U.ownerDocument.doctype.name && Lt(Gc, U.ownerDocument.doctype.name) && (yt = "<!DOCTYPE " + U.ownerDocument.doctype.name + `>
` + yt), m && Si([ve, Je, tt], (jt) => {
      yt = Ds(yt, jt, " ");
    }), S && B ? S.createHTML(yt) : yt;
  }, t.setConfig = function() {
    let re = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s(re), M = !0;
  }, t.clearConfig = function() {
    ft = null, M = !1;
  }, t.isValidAttribute = function(re, b, U) {
    ft || _s({});
    const Z = Fe(re), Ze = Fe(b);
    return ws(Z, Ze, U);
  }, t.addHook = function(re, b) {
    typeof b == "function" && Fs(Ie[re], b);
  }, t.removeHook = function(re, b) {
    if (b !== void 0) {
      const U = sp(Ie[re], b);
      return U === -1 ? void 0 : ip(Ie[re], U, 1)[0];
    }
    return ll(Ie[re]);
  }, t.removeHooks = function(re) {
    Ie[re] = [];
  }, t.removeAllHooks = function() {
    Ie = gl();
  }, t;
}
var Vo = Yc();
Vo.addHook("uponSanitizeElement", (e, t) => {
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
Vo.addHook("afterSanitizeAttributes", (e) => {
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
function wp(e) {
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
  return Vo.sanitize(e, t);
}
ze.setOptions({
  renderer: new ze.Renderer(),
  gfm: !0,
  breaks: !0
});
const $i = (e) => wp(ze(e || "")), kp = `// Runs on the audio rendering thread, independently of page/layout work.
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
`, xp = { class: "askai" }, Ap = { class: "askai__bar" }, Tp = ["value", "placeholder", "disabled", "aria-label", "onKeydown"], Sp = ["disabled", "title", "aria-label"], Ep = {
  key: 0,
  class: "askai__new-hint"
}, Cp = { class: "askai__intro" }, Rp = { class: "askai__title" }, Lp = {
  key: 0,
  class: "askai__subtitle"
}, Ip = {
  key: 0,
  class: "askai__suggestions"
}, Op = ["disabled", "onClick"], Mp = ["aria-live"], Pp = {
  key: 0,
  class: "askai__question"
}, Np = {
  key: 1,
  class: "askai__system"
}, Fp = ["innerHTML"], Dp = {
  key: 0,
  class: "askai__sources"
}, $p = ["title"], Bp = {
  key: 0,
  class: "askai__thinking",
  role: "status",
  "aria-live": "polite"
}, Up = { class: "askai__thinking-text" }, zp = { class: "askai__foot" }, qp = { key: 0 }, Hp = /* @__PURE__ */ ic({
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
    const n = e, s = t, i = oe(null), r = oe(null), o = oe(null), a = ["user", "bot", "agent", "system"], l = ue(
      () => n.messages.map((S, R) => ({ message: S, index: R })).filter(({ message: S }) => a.includes(S.message_type))
    ), d = ue(() => l.value.length > 0), f = (S) => {
      s("update:draft", S.target.value);
    }, w = () => {
      !n.inputEnabled || !n.draft.trim() || s("send");
    }, _ = (S) => {
      n.inputEnabled && s("ask", S);
    }, N = typeof navigator < "u" && /Mac|iPod|iPhone|iPad/.test(navigator.platform || ""), F = (S) => {
      if (S.key === "Escape") {
        S.preventDefault(), s("close");
        return;
      }
      const R = N ? S.metaKey && !S.ctrlKey : S.ctrlKey && !S.metaKey;
      n.hotkey && R && !S.altKey && (S.key === "k" || S.key === "K") && (S.preventDefault(), s("close"));
    }, G = () => {
      hs(() => {
        var S;
        return (S = i.value) == null ? void 0 : S.focus();
      });
    };
    let $e = 0;
    const he = () => {
      if (!o.value) return;
      const S = o.value.closest(".askai"), R = r.value;
      if (!S || !R) return;
      const V = S.offsetHeight - R.offsetHeight, Y = getComputedStyle(R), Ee = parseFloat(Y.paddingTop) + parseFloat(Y.paddingBottom), qe = Math.ceil(V + Ee + o.value.getBoundingClientRect().height);
      Math.abs(qe - $e) < 3 || ($e = qe, window.parent.postMessage({ type: "WIDGET_RESIZE", height: qe }, "*"));
    };
    let _e = null;
    const xe = ue(
      () => l.value.reduce((S, { message: R, index: V }) => S + n.displayText(V, R.message || "").length, 0)
    );
    return Gt(
      () => [l.value.length, xe.value, n.loading],
      () => hs(() => {
        r.value && (r.value.scrollTop = r.value.scrollHeight);
      })
    ), Gt(() => n.active, (S) => {
      S && G();
    }), cr(() => {
      n.active && G(), window.addEventListener("keydown", F), o.value && typeof ResizeObserver < "u" && (_e = new ResizeObserver(() => he()), _e.observe(o.value)), he();
    }), lc(() => {
      window.removeEventListener("keydown", F), _e == null || _e.disconnect(), _e = null;
    }), (S, R) => (k(), T("div", xp, [
      y("div", Ap, [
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
          onKeydown: Ni(Xn(w, ["prevent"]), ["enter"])
        }, null, 40, Tp),
        S.canStartNewChat ? (k(), T("button", {
          key: 0,
          type: "button",
          class: Be(["askai__new", { "askai__new--armed": S.newChatArmed }]),
          disabled: S.startingNewChat,
          title: S.newChatArmed ? "This ends the current chat — click again to confirm" : "Start a new chat",
          "aria-label": S.newChatArmed ? "Confirm starting a new chat" : "Start a new chat",
          onClick: R[0] || (R[0] = (V) => s("newChat")),
          onBlur: R[1] || (R[1] = (V) => s("cancelNewChat"))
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
          S.newChatArmed ? (k(), T("span", Ep, "Click again to confirm")) : se("", !0)
        ], 42, Sp)) : se("", !0),
        y("button", {
          type: "button",
          class: "askai__close",
          "aria-label": "Close",
          title: "Close (Esc)",
          onClick: R[2] || (R[2] = (V) => s("close"))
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
          d.value ? (k(), T(Ue, { key: 1 }, [
            (k(!0), T(Ue, null, xt(l.value, ({ message: V, index: Y }) => (k(), T("div", {
              key: Y,
              class: "askai__turn",
              "aria-live": S.isStreaming(Y) ? "off" : "polite"
            }, [
              V.message_type === "user" ? (k(), T("p", Pp, te(V.message), 1)) : V.message_type === "system" ? (k(), T("p", Np, te(V.message), 1)) : (k(), T(Ue, { key: 2 }, [
                y("div", {
                  class: Be(["askai__answer", { "askai__answer--streaming": S.isStreaming(Y) }]),
                  innerHTML: E($i)(S.isStreaming(Y) ? S.displayText(Y, V.message || "") : V.message || "")
                }, null, 10, Fp),
                S.showCitations && !S.isStreaming(Y) && V.sources && V.sources.length ? (k(), T("div", Dp, [
                  R[8] || (R[8] = y("span", { class: "askai__label" }, "Sources", -1)),
                  (k(!0), T(Ue, null, xt(V.sources, (Ee, qe) => (k(), T("span", {
                    key: qe,
                    class: "askai__source",
                    title: S.citationTooltip(Ee)
                  }, te(S.citationLabel(Ee)), 9, $p))), 128))
                ])) : se("", !0)
              ], 64))
            ], 8, Mp))), 128)),
            S.loading ? (k(), T("div", Bp, [
              R[9] || (R[9] = y("span", { class: "askai__dot" }, null, -1)),
              R[10] || (R[10] = y("span", { class: "askai__dot" }, null, -1)),
              R[11] || (R[11] = y("span", { class: "askai__dot" }, null, -1)),
              y("span", Up, te(S.showCitations ? "Searching the knowledge base" : "Thinking"), 1)
            ])) : se("", !0)
          ], 64)) : (k(), T(Ue, { key: 0 }, [
            y("div", Cp, [
              y("h2", Rp, te(S.welcomeTitle || `Ask ${S.agentName}`), 1),
              S.welcomeSubtitle ? (k(), T("p", Lp, te(S.welcomeSubtitle), 1)) : se("", !0)
            ]),
            S.suggestions.length && !S.draft.trim() ? (k(), T("div", Ip, [
              R[7] || (R[7] = y("p", { class: "askai__label" }, "Suggested", -1)),
              (k(!0), T(Ue, null, xt(S.suggestions, (V) => (k(), T("button", {
                key: V,
                type: "button",
                class: "askai__suggestion",
                disabled: !S.inputEnabled,
                onClick: (Y) => _(V)
              }, [
                y("span", null, te(V), 1),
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
              ], 8, Op))), 128))
            ])) : se("", !0)
          ], 64))
        ], 512)
      ], 512),
      y("div", zp, [
        S.disclaimer ? (k(), T("span", qp, te(S.disclaimer), 1)) : se("", !0),
        R[12] || (R[12] = y("a", {
          class: "askai__brand",
          href: "https://chat.growmiq.io/",
          target: "_blank",
          rel: "noopener noreferrer"
        }, "Powered by Scalemiq mini", -1))
      ])
    ]));
  }
}), Xc = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [s, i] of t)
    n[s] = i;
  return n;
}, Wp = /* @__PURE__ */ Xc(Hp, [["__scopeId", "data-v-334104ec"]]), Ws = [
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
], jp = (e) => (e || "").split("").reduce((t, n) => t + n.charCodeAt(0), 0) % Ws.length, Vp = (e) => {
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
}, Kp = (e, t) => {
  const n = typeof t == "number" && Number.isFinite(t) ? t : jp(e);
  return Vp(n);
}, ml = (e) => {
  var t;
  return !!((t = e == null ? void 0 : e.attributes) != null && t.end_chat);
}, _l = "AI can make mistakes. Check important info.";
function Gp(e, t = !1) {
  return e !== !1 && !t;
}
const Zc = (e) => !!e && (/^https?:\/\//i.test(e) || e.startsWith("data:")), Yp = (e, t) => e ? Zc(e) || e.startsWith("blob:") ? e : `${t.replace(/\/api\/v1\/?$/, "")}${e.startsWith("/") ? "" : "/"}${e}` : "";
function yl() {
  return typeof window < "u" && window.APP_CONFIG ? window.APP_CONFIG : {};
}
const ri = {
  get API_URL() {
    return yl().API_URL || "http://localhost:8000/api/v1";
  },
  get WS_URL() {
    return yl().WS_URL || "ws://localhost:8000";
  }
};
function er(e) {
  return Yp(e, ri.API_URL);
}
function Xp(e) {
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
  })), a = ue(() => er(e.value.photo_url)), l = ue(() => {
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
const Zp = /* @__PURE__ */ new Set(["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"]), Jp = /* @__PURE__ */ new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "text/plain",
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);
[...Zp, ...Jp];
function Qp(e, t) {
  const n = oe([]), s = oe(!1), i = oe(null), r = (R) => {
    if (R === 0) return "0 Bytes";
    const V = 1024, Y = ["Bytes", "KB", "MB", "GB"], Ee = Math.floor(Math.log(R) / Math.log(V));
    return parseFloat((R / Math.pow(V, Ee)).toFixed(2)) + " " + Y[Ee];
  }, o = (R) => R.startsWith("image/"), a = (R) => R ? er(R) : "", l = (R) => {
    const V = R.file_url || R.url;
    return V ? er(V) : "";
  }, d = async (R) => {
    const V = R.target;
    V.files && V.files.length > 0 && (await G(Array.from(V.files)), V.value = "");
  }, f = async (R) => {
    var Y;
    R.preventDefault();
    const V = (Y = R.dataTransfer) == null ? void 0 : Y.files;
    V && V.length > 0 && await G(Array.from(V));
  }, w = (R) => {
    R.preventDefault();
  }, _ = (R) => {
    R.preventDefault();
  }, N = async (R) => {
    var Ee;
    const V = (Ee = R.clipboardData) == null ? void 0 : Ee.items;
    if (!V) return;
    const Y = [];
    for (const qe of Array.from(V))
      if (qe.kind === "file") {
        const Xe = qe.getAsFile();
        Xe && Y.push(Xe);
      }
    Y.length > 0 && await G(Y);
  }, F = async (R, V = 500) => new Promise((Y, Ee) => {
    const qe = new FileReader();
    qe.onload = (Xe) => {
      var ve;
      const Ie = new Image();
      Ie.onload = () => {
        const Je = document.createElement("canvas");
        let tt = Ie.width, at = Ie.height;
        const fe = 1920;
        (tt > fe || at > fe) && (tt > at ? (at = at / tt * fe, tt = fe) : (tt = tt / at * fe, at = fe)), Je.width = tt, Je.height = at;
        const ge = Je.getContext("2d");
        if (!ge) {
          Ee(new Error("Failed to get canvas context"));
          return;
        }
        ge.drawImage(Ie, 0, 0, tt, at);
        let ae = 0.9;
        const lt = () => {
          Je.toBlob((st) => {
            if (!st) {
              Ee(new Error("Failed to compress image"));
              return;
            }
            if (st.size / 1024 > V && ae > 0.3)
              ae -= 0.1, lt();
            else {
              const be = new FileReader();
              be.onload = () => {
                const He = be.result.split(",")[1];
                Y({ blob: st, base64: He });
              }, be.readAsDataURL(st);
            }
          }, R.type === "image/png" ? "image/png" : "image/jpeg", ae);
        };
        lt();
      }, Ie.onerror = () => Ee(new Error("Failed to load image")), Ie.src = (ve = Xe.target) == null ? void 0 : ve.result;
    }, qe.onerror = () => Ee(new Error("Failed to read file")), qe.readAsDataURL(R);
  }), G = async (R) => {
    if (n.value.length >= 3) {
      alert("Maximum 3 files allowed per message");
      return;
    }
    const Xe = 3 - n.value.length, Ie = R.slice(0, Xe);
    R.length > Xe && alert(`Only ${Xe} more file(s) can be uploaded. Maximum 3 files per message.`);
    for (const ve of Ie)
      try {
        if (n.value.some((fe) => fe.filename === ve.name)) {
          console.warn(`File ${ve.name} is already selected`), alert(`File "${ve.name}" is already selected`);
          continue;
        }
        const tt = ve.type.startsWith("image/"), at = tt ? 5242880 : 10485760;
        if (ve.size > at) {
          const fe = at / 1048576;
          console.error(`File ${ve.name} is too large. Maximum size is ${fe}MB`), alert(`File "${ve.name}" is too large. Maximum size for ${tt ? "images" : "documents"} is ${fe}MB`);
          continue;
        }
        if (tt)
          try {
            const { blob: fe, base64: ge } = await F(ve, 500), ae = fe.size;
            console.log(`Compressed ${ve.name}: ${(ve.size / 1024).toFixed(2)}KB → ${(ae / 1024).toFixed(2)}KB`), n.value.push({
              content: ge,
              filename: ve.name,
              type: ve.type,
              size: ae,
              url: URL.createObjectURL(fe),
              file_url: URL.createObjectURL(fe)
            });
          } catch (fe) {
            console.error("Image compression failed, uploading original:", fe);
            const ge = new FileReader();
            ge.onload = (ae) => {
              var Ae;
              const st = ((Ae = ae.target) == null ? void 0 : Ae.result).split(",")[1];
              n.value.push({
                content: st,
                filename: ve.name,
                type: ve.type,
                size: ve.size,
                url: URL.createObjectURL(ve),
                file_url: URL.createObjectURL(ve)
              });
            }, ge.readAsDataURL(ve);
          }
        else {
          const fe = new FileReader();
          fe.onload = (ge) => {
            var st;
            const lt = ((st = ge.target) == null ? void 0 : st.result).split(",")[1];
            n.value.push({
              content: lt,
              filename: ve.name,
              type: ve.type || "application/octet-stream",
              size: ve.size,
              url: "",
              file_url: ""
            });
          }, fe.readAsDataURL(ve);
        }
      } catch (Je) {
        console.error("File upload error:", Je);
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
    handlePaste: N,
    uploadFiles: G,
    removeAttachment: async (R) => {
      const V = n.value[R];
      if (V) {
        try {
          let Y = V.url;
          if (Y.startsWith("/uploads/") ? Y = Y.substring(9) : Y.startsWith("/") && (Y = Y.substring(1)), Zc(Y))
            try {
              Y = new URL(Y).pathname.replace(/^\/+/, "");
            } catch {
            }
          const Ee = {};
          e.value && (Ee.Authorization = `Bearer ${e.value}`);
          const qe = await fetch(`${ri.API_URL}/files/upload/${Y}`, {
            method: "DELETE",
            headers: Ee
          });
          if (qe.ok)
            console.log("File deleted successfully from backend.");
          else {
            const Xe = await qe.json();
            console.error("Failed to delete file:", Xe.detail);
          }
        } catch (Y) {
          console.error("Error calling delete API:", Y);
        }
        V.url && V.url.startsWith("blob:") && URL.revokeObjectURL(V.url), V.file_url && V.file_url.startsWith("blob:") && URL.revokeObjectURL(V.file_url), n.value.splice(R, 1);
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
const Bi = /* @__PURE__ */ Object.create(null);
Object.keys(pn).forEach((e) => {
  Bi[pn[e]] = e;
});
const go = { type: "error", data: "parser error" }, Jc = typeof Blob == "function" || typeof Blob < "u" && Object.prototype.toString.call(Blob) === "[object BlobConstructor]", Qc = typeof ArrayBuffer == "function", eu = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e && e.buffer instanceof ArrayBuffer, Ko = ({ type: e, data: t }, n, s) => Jc && t instanceof Blob ? n ? s(t) : vl(t, s) : Qc && (t instanceof ArrayBuffer || eu(t)) ? n ? s(t) : vl(new Blob([t]), s) : s(pn[e] + (t || "")), vl = (e, t) => {
  const n = new FileReader();
  return n.onload = function() {
    const s = n.result.split(",")[1];
    t("b" + (s || ""));
  }, n.readAsDataURL(e);
};
function bl(e) {
  return e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
}
let Vr;
function eg(e, t) {
  if (Jc && e.data instanceof Blob)
    return e.data.arrayBuffer().then(bl).then(t);
  if (Qc && (e.data instanceof ArrayBuffer || eu(e.data)))
    return t(bl(e.data));
  Ko(e, !1, (n) => {
    Vr || (Vr = new TextEncoder()), t(Vr.encode(n));
  });
}
const wl = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", js = typeof Uint8Array > "u" ? [] : new Uint8Array(256);
for (let e = 0; e < wl.length; e++)
  js[wl.charCodeAt(e)] = e;
const tg = (e) => {
  let t = e.length * 0.75, n = e.length, s, i = 0, r, o, a, l;
  e[e.length - 1] === "=" && (t--, e[e.length - 2] === "=" && t--);
  const d = new ArrayBuffer(t), f = new Uint8Array(d);
  for (s = 0; s < n; s += 4)
    r = js[e.charCodeAt(s)], o = js[e.charCodeAt(s + 1)], a = js[e.charCodeAt(s + 2)], l = js[e.charCodeAt(s + 3)], f[i++] = r << 2 | o >> 4, f[i++] = (o & 15) << 4 | a >> 2, f[i++] = (a & 3) << 6 | l & 63;
  return d;
}, ng = typeof ArrayBuffer == "function", Go = (e, t) => {
  if (typeof e != "string")
    return {
      type: "message",
      data: tu(e, t)
    };
  const n = e.charAt(0);
  return n === "b" ? {
    type: "message",
    data: sg(e.substring(1), t)
  } : Bi[n] ? e.length > 1 ? {
    type: Bi[n],
    data: e.substring(1)
  } : {
    type: Bi[n]
  } : go;
}, sg = (e, t) => {
  if (ng) {
    const n = tg(e);
    return tu(n, t);
  } else
    return { base64: !0, data: e };
}, tu = (e, t) => {
  switch (t) {
    case "blob":
      return e instanceof Blob ? e : new Blob([e]);
    case "arraybuffer":
    default:
      return e instanceof ArrayBuffer ? e : e.buffer;
  }
}, nu = "", ig = (e, t) => {
  const n = e.length, s = new Array(n);
  let i = 0;
  e.forEach((r, o) => {
    Ko(r, !1, (a) => {
      s[o] = a, ++i === n && t(s.join(nu));
    });
  });
}, rg = (e, t) => {
  const n = e.split(nu), s = [];
  for (let i = 0; i < n.length; i++) {
    const r = Go(n[i], t);
    if (s.push(r), r.type === "error")
      break;
  }
  return s;
};
function og() {
  return new TransformStream({
    transform(e, t) {
      eg(e, (n) => {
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
let Kr;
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
function ag(e, t) {
  Kr || (Kr = new TextDecoder());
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
            a.enqueue(go);
            break;
          }
          i = f * Math.pow(2, 32) + d.getUint32(4), s = 3;
        } else {
          if (Ci(n) < i)
            break;
          const l = Ri(n, i);
          a.enqueue(Go(r ? l : Kr.decode(l), t)), s = 0;
        }
        if (i === 0 || i > e) {
          a.enqueue(go);
          break;
        }
      }
    }
  });
}
const su = 4;
function dt(e) {
  if (e) return lg(e);
}
function lg(e) {
  for (var t in dt.prototype)
    e[t] = dt.prototype[t];
  return e;
}
dt.prototype.on = dt.prototype.addEventListener = function(e, t) {
  return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e] = this._callbacks["$" + e] || []).push(t), this;
};
dt.prototype.once = function(e, t) {
  function n() {
    this.off(e, n), t.apply(this, arguments);
  }
  return n.fn = t, this.on(e, n), this;
};
dt.prototype.off = dt.prototype.removeListener = dt.prototype.removeAllListeners = dt.prototype.removeEventListener = function(e, t) {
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
dt.prototype.emit = function(e) {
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
dt.prototype.emitReserved = dt.prototype.emit;
dt.prototype.listeners = function(e) {
  return this._callbacks = this._callbacks || {}, this._callbacks["$" + e] || [];
};
dt.prototype.hasListeners = function(e) {
  return !!this.listeners(e).length;
};
const gr = typeof Promise == "function" && typeof Promise.resolve == "function" ? (t) => Promise.resolve().then(t) : (t, n) => n(t, 0), Vt = typeof self < "u" ? self : typeof window < "u" ? window : Function("return this")(), cg = "arraybuffer";
function iu(e, ...t) {
  return t.reduce((n, s) => (e.hasOwnProperty(s) && (n[s] = e[s]), n), {});
}
const ug = Vt.setTimeout, fg = Vt.clearTimeout;
function mr(e, t) {
  t.useNativeTimers ? (e.setTimeoutFn = ug.bind(Vt), e.clearTimeoutFn = fg.bind(Vt)) : (e.setTimeoutFn = Vt.setTimeout.bind(Vt), e.clearTimeoutFn = Vt.clearTimeout.bind(Vt));
}
const hg = 1.33;
function dg(e) {
  return typeof e == "string" ? pg(e) : Math.ceil((e.byteLength || e.size) * hg);
}
function pg(e) {
  let t = 0, n = 0;
  for (let s = 0, i = e.length; s < i; s++)
    t = e.charCodeAt(s), t < 128 ? n += 1 : t < 2048 ? n += 2 : t < 55296 || t >= 57344 ? n += 3 : (s++, n += 4);
  return n;
}
function ru() {
  return Date.now().toString(36).substring(3) + Math.random().toString(36).substring(2, 5);
}
function gg(e) {
  let t = "";
  for (let n in e)
    e.hasOwnProperty(n) && (t.length && (t += "&"), t += encodeURIComponent(n) + "=" + encodeURIComponent(e[n]));
  return t;
}
function mg(e) {
  let t = {}, n = e.split("&");
  for (let s = 0, i = n.length; s < i; s++) {
    let r = n[s].split("=");
    t[decodeURIComponent(r[0])] = decodeURIComponent(r[1]);
  }
  return t;
}
class _g extends Error {
  constructor(t, n, s) {
    super(t), this.description = n, this.context = s, this.type = "TransportError";
  }
}
class Yo extends dt {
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
    return super.emitReserved("error", new _g(t, n, s)), this;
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
    const n = Go(t, this.socket.binaryType);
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
    const n = gg(t);
    return n.length ? "?" + n : "";
  }
}
class yg extends Yo {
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
    rg(t, this.socket.binaryType).forEach(n), this.readyState !== "closed" && (this._polling = !1, this.emitReserved("pollComplete"), this.readyState === "open" && this._poll());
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
    this.writable = !1, ig(t, (n) => {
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
    return this.opts.timestampRequests !== !1 && (n[this.opts.timestampParam] = ru()), !this.supportsBinary && !n.sid && (n.b64 = 1), this.createUri(t, n);
  }
}
let ou = !1;
try {
  ou = typeof XMLHttpRequest < "u" && "withCredentials" in new XMLHttpRequest();
} catch {
}
const vg = ou;
function bg() {
}
class wg extends yg {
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
class hn extends dt {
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
    const n = iu(this._opts, "agent", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "autoUnref");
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
      if (this._xhr.onreadystatechange = bg, t)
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
    attachEvent("onunload", kl);
  else if (typeof addEventListener == "function") {
    const e = "onpagehide" in Vt ? "pagehide" : "unload";
    addEventListener(e, kl, !1);
  }
}
function kl() {
  for (let e in hn.requests)
    hn.requests.hasOwnProperty(e) && hn.requests[e].abort();
}
const kg = function() {
  const e = au({
    xdomain: !1
  });
  return e && e.responseType !== null;
}();
class xg extends wg {
  constructor(t) {
    super(t);
    const n = t && t.forceBase64;
    this.supportsBinary = kg && !n;
  }
  request(t = {}) {
    return Object.assign(t, { xd: this.xd }, this.opts), new hn(au, this.uri(), t);
  }
}
function au(e) {
  const t = e.xdomain;
  try {
    if (typeof XMLHttpRequest < "u" && (!t || vg))
      return new XMLHttpRequest();
  } catch {
  }
  if (!t)
    try {
      return new Vt[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
    } catch {
    }
}
const lu = typeof navigator < "u" && typeof navigator.product == "string" && navigator.product.toLowerCase() === "reactnative";
class Ag extends Yo {
  get name() {
    return "websocket";
  }
  doOpen() {
    const t = this.uri(), n = this.opts.protocols, s = lu ? {} : iu(this.opts, "agent", "perMessageDeflate", "pfx", "key", "passphrase", "cert", "ca", "ciphers", "rejectUnauthorized", "localAddress", "protocolVersion", "origin", "maxPayload", "family", "checkServerIdentity");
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
      Ko(s, this.supportsBinary, (r) => {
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
    return this.opts.timestampRequests && (n[this.opts.timestampParam] = ru()), this.supportsBinary || (n.b64 = 1), this.createUri(t, n);
  }
}
const Gr = Vt.WebSocket || Vt.MozWebSocket;
class Tg extends Ag {
  createSocket(t, n, s) {
    return lu ? new Gr(t, n, s) : n ? new Gr(t, n) : new Gr(t);
  }
  doWrite(t, n) {
    this.ws.send(n);
  }
}
class Sg extends Yo {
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
        const n = ag(Number.MAX_SAFE_INTEGER, this.socket.binaryType), s = t.readable.pipeThrough(n).getReader(), i = og();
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
const Eg = {
  websocket: Tg,
  webtransport: Sg,
  polling: xg
}, Cg = /^(?:(?![^:@\/?#]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@\/?#]*)(?::([^:@\/?#]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, Rg = [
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
function mo(e) {
  if (e.length > 8e3)
    throw "URI too long";
  const t = e, n = e.indexOf("["), s = e.indexOf("]");
  n != -1 && s != -1 && (e = e.substring(0, n) + e.substring(n, s).replace(/:/g, ";") + e.substring(s, e.length));
  let i = Cg.exec(e || ""), r = {}, o = 14;
  for (; o--; )
    r[Rg[o]] = i[o] || "";
  return n != -1 && s != -1 && (r.source = t, r.host = r.host.substring(1, r.host.length - 1).replace(/;/g, ":"), r.authority = r.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), r.ipv6uri = !0), r.pathNames = Lg(r, r.path), r.queryKey = Ig(r, r.query), r;
}
function Lg(e, t) {
  const n = /\/{2,9}/g, s = t.replace(n, "/").split("/");
  return (t.slice(0, 1) == "/" || t.length === 0) && s.splice(0, 1), t.slice(-1) == "/" && s.splice(s.length - 1, 1), s;
}
function Ig(e, t) {
  const n = {};
  return t.replace(/(?:^|&)([^&=]*)=?([^&]*)/g, function(s, i, r) {
    i && (n[i] = r);
  }), n;
}
const _o = typeof addEventListener == "function" && typeof removeEventListener == "function", Ui = [];
_o && addEventListener("offline", () => {
  Ui.forEach((e) => e());
}, !1);
class Mn extends dt {
  /**
   * Socket constructor.
   *
   * @param {String|Object} uri - uri or options
   * @param {Object} opts - options
   */
  constructor(t, n) {
    if (super(), this.binaryType = cg, this.writeBuffer = [], this._prevBufferLen = 0, this._pingInterval = -1, this._pingTimeout = -1, this._maxPayload = -1, this._pingTimeoutTime = 1 / 0, t && typeof t == "object" && (n = t, t = null), t) {
      const s = mo(t);
      n.hostname = s.host, n.secure = s.protocol === "https" || s.protocol === "wss", n.port = s.port, s.query && (n.query = s.query);
    } else n.host && (n.hostname = mo(n.host).host);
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
    }, n), this.opts.path = this.opts.path.replace(/\/$/, "") + (this.opts.addTrailingSlash ? "/" : ""), typeof this.opts.query == "string" && (this.opts.query = mg(this.opts.query)), _o && (this.opts.closeOnBeforeunload && (this._beforeunloadEventListener = () => {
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
    n.EIO = su, n.transport = t, this.id && (n.sid = this.id);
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
      if (i && (n += dg(i)), s > 0 && n > this._maxPayload)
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
      if (this.clearTimeoutFn(this._pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), _o && (this._beforeunloadEventListener && removeEventListener("beforeunload", this._beforeunloadEventListener, !1), this._offlineEventListener)) {
        const s = Ui.indexOf(this._offlineEventListener);
        s !== -1 && Ui.splice(s, 1);
      }
      this.readyState = "closed", this.id = null, this.emitReserved("close", t, n), this.writeBuffer = [], this._prevBufferLen = 0;
    }
  }
}
Mn.protocol = su;
class Og extends Mn {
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
let Mg = class extends Og {
  constructor(t, n = {}) {
    const s = typeof t == "object" ? t : n;
    (!s.transports || s.transports && typeof s.transports[0] == "string") && (s.transports = (s.transports || ["polling", "websocket", "webtransport"]).map((i) => Eg[i]).filter((i) => !!i)), super(t, s);
  }
};
function Pg(e, t = "", n) {
  let s = e;
  n = n || typeof location < "u" && location, e == null && (e = n.protocol + "//" + n.host), typeof e == "string" && (e.charAt(0) === "/" && (e.charAt(1) === "/" ? e = n.protocol + e : e = n.host + e), /^(https?|wss?):\/\//.test(e) || (typeof n < "u" ? e = n.protocol + "//" + e : e = "https://" + e), s = mo(e)), s.port || (/^(http|ws)$/.test(s.protocol) ? s.port = "80" : /^(http|ws)s$/.test(s.protocol) && (s.port = "443")), s.path = s.path || "/";
  const r = s.host.indexOf(":") !== -1 ? "[" + s.host + "]" : s.host;
  return s.id = s.protocol + "://" + r + ":" + s.port + t, s.href = s.protocol + "://" + r + (n && n.port === s.port ? "" : ":" + s.port), s;
}
const Ng = typeof ArrayBuffer == "function", Fg = (e) => typeof ArrayBuffer.isView == "function" ? ArrayBuffer.isView(e) : e.buffer instanceof ArrayBuffer, cu = Object.prototype.toString, Dg = typeof Blob == "function" || typeof Blob < "u" && cu.call(Blob) === "[object BlobConstructor]", $g = typeof File == "function" || typeof File < "u" && cu.call(File) === "[object FileConstructor]";
function Xo(e) {
  return Ng && (e instanceof ArrayBuffer || Fg(e)) || Dg && e instanceof Blob || $g && e instanceof File;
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
  if (Xo(e))
    return !0;
  if (e.toJSON && typeof e.toJSON == "function" && arguments.length === 1)
    return zi(e.toJSON(), !0);
  for (const n in e)
    if (Object.prototype.hasOwnProperty.call(e, n) && zi(e[n]))
      return !0;
  return !1;
}
function Bg(e) {
  const t = [], n = e.data, s = e;
  return s.data = yo(n, t), s.attachments = t.length, { packet: s, buffers: t };
}
function yo(e, t) {
  if (!e)
    return e;
  if (Xo(e)) {
    const n = { _placeholder: !0, num: t.length };
    return t.push(e), n;
  } else if (Array.isArray(e)) {
    const n = new Array(e.length);
    for (let s = 0; s < e.length; s++)
      n[s] = yo(e[s], t);
    return n;
  } else if (typeof e == "object" && !(e instanceof Date)) {
    const n = {};
    for (const s in e)
      Object.prototype.hasOwnProperty.call(e, s) && (n[s] = yo(e[s], t));
    return n;
  }
  return e;
}
function Ug(e, t) {
  return e.data = vo(e.data, t), delete e.attachments, e;
}
function vo(e, t) {
  if (!e)
    return e;
  if (e && e._placeholder === !0) {
    if (typeof e.num == "number" && e.num >= 0 && e.num < t.length)
      return t[e.num];
    throw new Error("illegal attachments");
  } else if (Array.isArray(e))
    for (let n = 0; n < e.length; n++)
      e[n] = vo(e[n], t);
  else if (typeof e == "object")
    for (const n in e)
      Object.prototype.hasOwnProperty.call(e, n) && (e[n] = vo(e[n], t));
  return e;
}
const zg = [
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
class qg {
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
    const n = Bg(t), s = this.encodeAsString(n.packet), i = n.buffers;
    return i.unshift(s), i;
  }
}
function xl(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
class Zo extends dt {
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
      s || n.type === Pe.BINARY_ACK ? (n.type = s ? Pe.EVENT : Pe.ACK, this.reconstructor = new Hg(n), n.attachments === 0 && super.emitReserved("decoded", n)) : super.emitReserved("decoded", n);
    } else if (Xo(t) || t.base64)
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
      if (Zo.isPayloadValid(s.type, r))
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
        return xl(n);
      case Pe.DISCONNECT:
        return n === void 0;
      case Pe.CONNECT_ERROR:
        return typeof n == "string" || xl(n);
      case Pe.EVENT:
      case Pe.BINARY_EVENT:
        return Array.isArray(n) && (typeof n[0] == "number" || typeof n[0] == "string" && zg.indexOf(n[0]) === -1);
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
class Hg {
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
      const n = Ug(this.reconPack, this.buffers);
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
const Wg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  Decoder: Zo,
  Encoder: qg,
  get PacketType() {
    return Pe;
  }
}, Symbol.toStringTag, { value: "Module" }));
function en(e, t, n) {
  return e.on(t, n), function() {
    e.off(t, n);
  };
}
const jg = Object.freeze({
  connect: 1,
  connect_error: 1,
  disconnect: 1,
  disconnecting: 1,
  // EventEmitter reserved events: https://nodejs.org/api/events.html#events_event_newlistener
  newListener: 1,
  removeListener: 1
});
class uu extends dt {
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
    if (jg.hasOwnProperty(t))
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
class bo extends dt {
  constructor(t, n) {
    var s;
    super(), this.nsps = {}, this.subs = [], t && typeof t == "object" && (n = t, t = void 0), n = n || {}, n.path = n.path || "/socket.io", this.opts = n, mr(this, n), this.reconnection(n.reconnection !== !1), this.reconnectionAttempts(n.reconnectionAttempts || 1 / 0), this.reconnectionDelay(n.reconnectionDelay || 1e3), this.reconnectionDelayMax(n.reconnectionDelayMax || 5e3), this.randomizationFactor((s = n.randomizationFactor) !== null && s !== void 0 ? s : 0.5), this.backoff = new ms({
      min: this.reconnectionDelay(),
      max: this.reconnectionDelayMax(),
      jitter: this.randomizationFactor()
    }), this.timeout(n.timeout == null ? 2e4 : n.timeout), this._readyState = "closed", this.uri = t;
    const i = n.parser || Wg;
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
    this.engine = new Mg(this.uri, this.opts);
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
    return s ? this._autoConnect && !s.active && s.connect() : (s = new uu(this, t, n), this.nsps[t] = s), s;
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
function qi(e, t) {
  typeof e == "object" && (t = e, e = void 0), t = t || {};
  const n = Pg(e, t.path || "/socket.io"), s = n.source, i = n.id, r = n.path, o = zs[i] && r in zs[i].nsps, a = t.forceNew || t["force new connection"] || t.multiplex === !1 || o;
  let l;
  return a ? l = new bo(s, t) : (zs[i] || (zs[i] = new bo(s, t)), l = zs[i]), n.query && !t.query && (t.query = n.queryKey), l.socket(n.path, t);
}
Object.assign(qi, {
  Manager: bo,
  Socket: uu,
  io: qi,
  connect: qi
});
function Vg() {
  const e = oe([]), t = oe(!1), n = oe(""), s = oe(!1), i = oe(!1), r = oe(!1), o = oe("connecting"), a = oe(0), l = 5, d = oe({}), f = oe(null), w = oe("");
  let _ = null, N = null, F = null, G = null, $e, he;
  const _e = (z) => {
    $e = z, z && localStorage.setItem("ctid", z);
  }, xe = (z) => {
    he = z;
  }, S = (z) => {
    var m;
    const Ce = $e || localStorage.getItem("ctid"), le = {};
    Ce && (le.conversation_token = Ce), he && (le.widget_id = he);
    try {
      le.page_url = window.parent !== window && ((m = window.parent.location) != null && m.href) ? window.parent.location.href : document.referrer || window.location.href;
    } catch {
      le.page_url = document.referrer || "";
    }
    return _ = qi(`${ri.WS_URL}/widget`, {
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
        g.attachments && Array.isArray(g.attachments) && (x.id = g.message_id, x.attachments = g.attachments.map((M, I) => ({
          id: g.message_id * 1e3 + I,
          filename: M.filename,
          file_url: M.file_url,
          content_type: M.content_type,
          file_size: M.file_size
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
      }, N && N(g);
    }), _.on("session_initialized", (g) => {
      g.session_id && (console.log("Initialized session_id from session_initialized:", g.session_id), w.value = g.session_id);
    }), _.on("error", Xe), _.on("chat_history", Ie), _.on("rating_submitted", ve), _.on("display_form", Je), _.on("form_submitted", tt), _.on("workflow_state", at), _.on("workflow_proceeded", fe), _;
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
  }, V = () => (_ && _.disconnect(), R()), Y = (z) => {
    N = z;
  }, Ee = (z) => {
    F = z;
  }, qe = (z) => {
    G = z;
  }, Xe = (z) => {
    t.value = !1, n.value = _d(z), s.value = !0, setTimeout(() => {
      s.value = !1, n.value = "";
    }, 5e3);
  }, Ie = (z) => {
    if (z.type === "chat_history" && Array.isArray(z.messages)) {
      const Ce = z.messages.map((le) => {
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
        ...Ce.filter(
          (le) => !e.value.some(
            (m) => m.message === le.message && m.created_at === le.created_at
          )
        ),
        ...e.value
      ];
    }
  }, ve = (z) => {
    z.success && e.value.push({
      message: "Thank you for your feedback!",
      message_type: "system",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    });
  }, Je = (z) => {
    var Ce;
    console.log("Form display handler in composable:", z), t.value = !1, f.value = z.form_data, console.log("Set currentForm in handleDisplayForm:", f.value), ((Ce = z.form_data) == null ? void 0 : Ce.form_full_screen) === !0 ? (console.log("Full screen form detected, triggering workflow state callback"), F && F({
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
  }, tt = (z) => {
    console.log("Form submitted confirmation received, clearing currentForm"), f.value = null, z.success && console.log("Form submitted successfully");
  }, at = (z) => {
    console.log("Workflow state received in composable:", z), (z.type === "form" || z.type === "display_form") && (console.log("Setting currentForm from workflow state:", z.form_data), f.value = z.form_data), F && F(z);
  }, fe = (z) => {
    console.log("Workflow proceeded in composable:", z), G && G(z);
  }, ge = async (z, Ce) => {
    !_ || !z || _.emit("submit_rating", {
      rating: z,
      feedback: Ce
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
  }, lt = async () => {
    _ && (console.log("Getting workflow state 12"), _.emit("get_workflow_state"));
  }, st = async () => {
    _ && _.emit("proceed_workflow", {});
  }, Ae = async (z, Ce, le = []) => {
    if (!_ || !z.trim() && le.length === 0) return;
    d.value.human_agent_name || (t.value = !0);
    const m = {
      message: z,
      message_type: "user",
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      session_id: ""
    };
    le.length > 0 && (m.attachments = le.map((g, x) => {
      let M = "";
      if (g.content_type.startsWith("image/")) {
        const I = atob(g.content), O = new Array(I.length);
        for (let $ = 0; $ < I.length; $++)
          O[$] = I.charCodeAt($);
        const q = new Uint8Array(O), B = new Blob([q], { type: g.content_type });
        M = URL.createObjectURL(B);
      }
      return {
        id: Date.now() * 1e3 + x,
        // Temporary ID
        filename: g.filename,
        file_url: M,
        // Temporary blob URL, will be replaced
        content_type: g.content_type,
        file_size: g.size,
        _isTemporary: !0
        // Flag to identify temporary attachments
      };
    })), e.value.push(m), _.emit("chat", {
      message: z,
      email: Ce,
      files: le
      // Send files with base64 content
    }), r.value = !0;
  }, be = () => {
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
    sendMessage: Ae,
    endChat: (z = "CUSTOMER_REQUEST") => new Promise((Ce) => {
      if (!_ || !_.connected) {
        be(), Ce();
        return;
      }
      let le = !1;
      const m = () => {
        le || (le = !0, clearTimeout(g), _ == null || _.off("chat_ended", m), be(), Ce());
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
    reconnect: V,
    cleanup: () => {
      _ && (_.removeAllListeners(), _.disconnect(), _ = null), N = null, F = null, G = null;
    },
    humanAgent: d,
    onTakeover: Y,
    submitRating: ge,
    currentForm: f,
    submitForm: ae,
    getWorkflowState: lt,
    proceedWorkflow: st,
    onWorkflowState: Ee,
    onWorkflowProceeded: qe,
    currentSessionId: w,
    setToken: _e,
    setWidgetId: xe,
    startVoice: (z) => {
      if (!(_ != null && _.connected)) throw new Error("Chat connection is not ready");
      Object.entries(z).forEach(([Ce, le]) => {
        _ == null || _.off(Ce, le), _ == null || _.on(Ce, le);
      }), _.emit("voice_start");
    },
    sendVoiceAudio: (z) => {
      _ != null && _.connected && _.emit("voice_audio", z);
    },
    stopVoice: (z) => {
      _ != null && _.connected && _.emit("voice_end"), z && Object.entries(z).forEach(([Ce, le]) => _ == null ? void 0 : _.off(Ce, le));
    }
  };
}
function Kg(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Yr = { exports: {} }, Al;
function Gg() {
  return Al || (Al = 1, function(e) {
    (function() {
      function t(h, v, C) {
        return h.call.apply(h.bind, arguments);
      }
      function n(h, v, C) {
        if (!h) throw Error();
        if (2 < arguments.length) {
          var A = Array.prototype.slice.call(arguments, 2);
          return function() {
            var D = Array.prototype.slice.call(arguments);
            return Array.prototype.unshift.apply(D, A), h.apply(v, D);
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
        if (v = h.c.createElement(v), C) for (var D in C) C.hasOwnProperty(D) && (D == "style" ? v.style.cssText = C[D] : v.setAttribute(D, C[D]));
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
        for (var A = h.className.split(/\s+/), D = 0; D < v.length; D += 1) {
          for (var ee = !1, J = 0; J < A.length; J += 1) if (v[D] === A[J]) {
            ee = !0;
            break;
          }
          ee || A.push(v[D]);
        }
        for (v = [], D = 0; D < A.length; D += 1) {
          for (ee = !1, J = 0; J < C.length; J += 1) if (A[D] === C[J]) {
            ee = !0;
            break;
          }
          ee || v.push(A[D]);
        }
        h.className = v.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
      }
      function w(h, v) {
        for (var C = h.className.split(/\s+/), A = 0, D = C.length; A < D; A++) if (C[A] == v) return !0;
        return !1;
      }
      function _(h) {
        return h.o.location.hostname || h.a.location.hostname;
      }
      function N(h, v, C) {
        function A() {
          de && D && ee && (de(J), de = null);
        }
        v = a(h, "link", { rel: "stylesheet", href: v, media: "all" });
        var D = !1, ee = !0, J = null, de = C || null;
        o ? (v.onload = function() {
          D = !0, A();
        }, v.onerror = function() {
          D = !0, J = Error("Stylesheet failed to load"), A();
        }) : setTimeout(function() {
          D = !0, A();
        }, 0), l(h, "head", v);
      }
      function F(h, v, C, A) {
        var D = h.c.getElementsByTagName("head")[0];
        if (D) {
          var ee = a(h, "script", { src: v }), J = !1;
          return ee.onload = ee.onreadystatechange = function() {
            J || this.readyState && this.readyState != "loaded" && this.readyState != "complete" || (J = !0, C && C(null), ee.onload = ee.onreadystatechange = null, ee.parentNode.tagName == "HEAD" && D.removeChild(ee));
          }, D.appendChild(ee), setTimeout(function() {
            J || (J = !0, C && C(Error("Script load timeout")));
          }, A || 5e3), ee;
        }
        return null;
      }
      function G() {
        this.a = 0, this.c = null;
      }
      function $e(h) {
        return h.a++, function() {
          h.a--, _e(h);
        };
      }
      function he(h, v) {
        h.c = v, _e(h);
      }
      function _e(h) {
        h.a == 0 && h.c && (h.c(), h.c = null);
      }
      function xe(h) {
        this.a = h || "-";
      }
      xe.prototype.c = function(h) {
        for (var v = [], C = 0; C < arguments.length; C++) v.push(arguments[C].replace(/[\W_]+/g, "").toLowerCase());
        return v.join(this.a);
      };
      function S(h, v) {
        this.c = h, this.f = 4, this.a = "n";
        var C = (v || "n4").match(/^([nio])([1-9])$/i);
        C && (this.a = C[1], this.f = parseInt(C[2], 10));
      }
      function R(h) {
        return Ee(h) + " " + (h.f + "00") + " 300px " + V(h.c);
      }
      function V(h) {
        var v = [];
        h = h.split(/,\s*/);
        for (var C = 0; C < h.length; C++) {
          var A = h[C].replace(/['"]/g, "");
          A.indexOf(" ") != -1 || /^\d/.test(A) ? v.push("'" + A + "'") : v.push(A);
        }
        return v.join(",");
      }
      function Y(h) {
        return h.a + h.f;
      }
      function Ee(h) {
        var v = "normal";
        return h.a === "o" ? v = "oblique" : h.a === "i" && (v = "italic"), v;
      }
      function qe(h) {
        var v = 4, C = "n", A = null;
        return h && ((A = h.match(/(normal|oblique|italic)/i)) && A[1] && (C = A[1].substr(0, 1).toLowerCase()), (A = h.match(/([1-9]00|normal|bold)/i)) && A[1] && (/bold/i.test(A[1]) ? v = 7 : /[1-9]00/.test(A[1]) && (v = parseInt(A[1].substr(0, 1), 10)))), C + v;
      }
      function Xe(h, v) {
        this.c = h, this.f = h.o.document.documentElement, this.h = v, this.a = new xe("-"), this.j = v.events !== !1, this.g = v.classes !== !1;
      }
      function Ie(h) {
        h.g && f(h.f, [h.a.c("wf", "loading")]), Je(h, "loading");
      }
      function ve(h) {
        if (h.g) {
          var v = w(h.f, h.a.c("wf", "active")), C = [], A = [h.a.c("wf", "loading")];
          v || C.push(h.a.c("wf", "inactive")), f(h.f, C, A);
        }
        Je(h, "inactive");
      }
      function Je(h, v, C) {
        h.j && h.h[v] && (C ? h.h[v](C.c, Y(C)) : h.h[v]());
      }
      function tt() {
        this.c = {};
      }
      function at(h, v, C) {
        var A = [], D;
        for (D in v) if (v.hasOwnProperty(D)) {
          var ee = h.c[D];
          ee && A.push(ee(v[D], C));
        }
        return A;
      }
      function fe(h, v) {
        this.c = h, this.f = v, this.a = a(this.c, "span", { "aria-hidden": "true" }, this.f);
      }
      function ge(h) {
        l(h.c, "body", h.a);
      }
      function ae(h) {
        return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + V(h.c) + ";" + ("font-style:" + Ee(h) + ";font-weight:" + (h.f + "00") + ";");
      }
      function lt(h, v, C, A, D, ee) {
        this.g = h, this.j = v, this.a = A, this.c = C, this.f = D || 3e3, this.h = ee || void 0;
      }
      lt.prototype.start = function() {
        var h = this.c.o.document, v = this, C = i(), A = new Promise(function(J, de) {
          function Se() {
            i() - C >= v.f ? de() : h.fonts.load(R(v.a), v.h).then(function(Ye) {
              1 <= Ye.length ? J() : setTimeout(Se, 25);
            }, function() {
              de();
            });
          }
          Se();
        }), D = null, ee = new Promise(function(J, de) {
          D = setTimeout(de, v.f);
        });
        Promise.race([ee, A]).then(function() {
          D && (clearTimeout(D), D = null), v.g(v.a);
        }, function() {
          v.j(v.a);
        });
      };
      function st(h, v, C, A, D, ee, J) {
        this.v = h, this.B = v, this.c = C, this.a = A, this.s = J || "BESbswy", this.f = {}, this.w = D || 3e3, this.u = ee || null, this.m = this.j = this.h = this.g = null, this.g = new fe(this.c, this.s), this.h = new fe(this.c, this.s), this.j = new fe(this.c, this.s), this.m = new fe(this.c, this.s), h = new S(this.a.c + ",serif", Y(this.a)), h = ae(h), this.g.a.style.cssText = h, h = new S(this.a.c + ",sans-serif", Y(this.a)), h = ae(h), this.h.a.style.cssText = h, h = new S("serif", Y(this.a)), h = ae(h), this.j.a.style.cssText = h, h = new S("sans-serif", Y(this.a)), h = ae(h), this.m.a.style.cssText = h, ge(this.g), ge(this.h), ge(this.j), ge(this.m);
      }
      var Ae = { D: "serif", C: "sans-serif" }, be = null;
      function He() {
        if (be === null) {
          var h = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
          be = !!h && (536 > parseInt(h[1], 10) || parseInt(h[1], 10) === 536 && 11 >= parseInt(h[2], 10));
        }
        return be;
      }
      st.prototype.start = function() {
        this.f.serif = this.j.a.offsetWidth, this.f["sans-serif"] = this.m.a.offsetWidth, this.A = i(), Oe(this);
      };
      function rt(h, v, C) {
        for (var A in Ae) if (Ae.hasOwnProperty(A) && v === h.f[Ae[A]] && C === h.f[Ae[A]]) return !0;
        return !1;
      }
      function Oe(h) {
        var v = h.g.a.offsetWidth, C = h.h.a.offsetWidth, A;
        (A = v === h.f.serif && C === h.f["sans-serif"]) || (A = He() && rt(h, v, C)), A ? i() - h.A >= h.w ? He() && rt(h, v, C) && (h.u === null || h.u.hasOwnProperty(h.a.c)) ? ut(h, h.v) : ut(h, h.B) : gt(h) : ut(h, h.v);
      }
      function gt(h) {
        setTimeout(s(function() {
          Oe(this);
        }, h), 50);
      }
      function ut(h, v) {
        setTimeout(s(function() {
          d(this.g.a), d(this.h.a), d(this.j.a), d(this.m.a), v(this.a);
        }, h), 0);
      }
      function mt(h, v, C) {
        this.c = h, this.a = v, this.f = 0, this.m = this.j = !1, this.s = C;
      }
      var z = null;
      mt.prototype.g = function(h) {
        var v = this.a;
        v.g && f(v.f, [v.a.c("wf", h.c, Y(h).toString(), "active")], [v.a.c("wf", h.c, Y(h).toString(), "loading"), v.a.c("wf", h.c, Y(h).toString(), "inactive")]), Je(v, "fontactive", h), this.m = !0, Ce(this);
      }, mt.prototype.h = function(h) {
        var v = this.a;
        if (v.g) {
          var C = w(v.f, v.a.c("wf", h.c, Y(h).toString(), "active")), A = [], D = [v.a.c("wf", h.c, Y(h).toString(), "loading")];
          C || A.push(v.a.c("wf", h.c, Y(h).toString(), "inactive")), f(v.f, A, D);
        }
        Je(v, "fontinactive", h), Ce(this);
      };
      function Ce(h) {
        --h.f == 0 && h.j && (h.m ? (h = h.a, h.g && f(h.f, [h.a.c("wf", "active")], [h.a.c("wf", "loading"), h.a.c("wf", "inactive")]), Je(h, "active")) : ve(h.a));
      }
      function le(h) {
        this.j = h, this.a = new tt(), this.h = 0, this.f = this.g = !0;
      }
      le.prototype.load = function(h) {
        this.c = new r(this.j, h.context || this.j), this.g = h.events !== !1, this.f = h.classes !== !1, g(this, new Xe(this.c, h), h);
      };
      function m(h, v, C, A, D) {
        var ee = --h.h == 0;
        (h.f || h.g) && setTimeout(function() {
          var J = D || null, de = A || null || {};
          if (C.length === 0 && ee) ve(v.a);
          else {
            v.f += C.length, ee && (v.j = ee);
            var Se, Ye = [];
            for (Se = 0; Se < C.length; Se++) {
              var Ne = C[Se], _t = de[Ne.c], wt = v.a, Fe = Ne;
              if (wt.g && f(wt.f, [wt.a.c("wf", Fe.c, Y(Fe).toString(), "loading")]), Je(wt, "fontloading", Fe), wt = null, z === null) if (window.FontFace) {
                var Fe = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent), ft = /OS X.*Version\/10\..*Safari/.exec(window.navigator.userAgent) && /Apple/.exec(window.navigator.vendor);
                z = Fe ? 42 < parseInt(Fe[1], 10) : !ft;
              } else z = !1;
              z ? wt = new lt(s(v.g, v), s(v.h, v), v.c, Ne, v.s, _t) : wt = new st(s(v.g, v), s(v.h, v), v.c, Ne, v.s, J, _t), Ye.push(wt);
            }
            for (Se = 0; Se < Ye.length; Se++) Ye[Se].start();
          }
        }, 0);
      }
      function g(h, v, C) {
        var D = [], A = C.timeout;
        Ie(v);
        var D = at(h.a, C, h.c), ee = new mt(h.c, v, A);
        for (h.h = D.length, v = 0, C = D.length; v < C; v++) D[v].load(function(J, de, Se) {
          m(h, ee, J, de, Se);
        });
      }
      function x(h, v) {
        this.c = h, this.a = v;
      }
      x.prototype.load = function(h) {
        function v() {
          if (ee["__mti_fntLst" + A]) {
            var J = ee["__mti_fntLst" + A](), de = [], Se;
            if (J) for (var Ye = 0; Ye < J.length; Ye++) {
              var Ne = J[Ye].fontfamily;
              J[Ye].fontStyle != null && J[Ye].fontWeight != null ? (Se = J[Ye].fontStyle + J[Ye].fontWeight, de.push(new S(Ne, Se))) : de.push(new S(Ne));
            }
            h(de);
          } else setTimeout(function() {
            v();
          }, 50);
        }
        var C = this, A = C.a.projectId, D = C.a.version;
        if (A) {
          var ee = C.c.o;
          F(this.c, (C.a.api || "https://fast.fonts.net/jsapi") + "/" + A + ".js" + (D ? "?v=" + D : ""), function(J) {
            J ? h([]) : (ee["__MonotypeConfiguration__" + A] = function() {
              return C.a;
            }, v());
          }).id = "__MonotypeAPIScript__" + A;
        } else h([]);
      };
      function M(h, v) {
        this.c = h, this.a = v;
      }
      M.prototype.load = function(h) {
        var v, C, A = this.a.urls || [], D = this.a.families || [], ee = this.a.testStrings || {}, J = new G();
        for (v = 0, C = A.length; v < C; v++) N(this.c, A[v], $e(J));
        var de = [];
        for (v = 0, C = D.length; v < C; v++) if (A = D[v].split(":"), A[1]) for (var Se = A[1].split(","), Ye = 0; Ye < Se.length; Ye += 1) de.push(new S(A[0], Se[Ye]));
        else de.push(new S(A[0]));
        he(J, function() {
          h(de, ee);
        });
      };
      function I(h, v) {
        h ? this.c = h : this.c = O, this.a = [], this.f = [], this.g = v || "";
      }
      var O = "https://fonts.googleapis.com/css";
      function q(h, v) {
        for (var C = v.length, A = 0; A < C; A++) {
          var D = v[A].split(":");
          D.length == 3 && h.f.push(D.pop());
          var ee = "";
          D.length == 2 && D[1] != "" && (ee = ":"), h.a.push(D.join(ee));
        }
      }
      function B(h) {
        if (h.a.length == 0) throw Error("No fonts to load!");
        if (h.c.indexOf("kit=") != -1) return h.c;
        for (var v = h.a.length, C = [], A = 0; A < v; A++) C.push(h.a[A].replace(/ /g, "+"));
        return v = h.c + "?family=" + C.join("%7C"), 0 < h.f.length && (v += "&subset=" + h.f.join(",")), 0 < h.g.length && (v += "&text=" + encodeURIComponent(h.g)), v;
      }
      function $(h) {
        this.f = h, this.a = [], this.c = {};
      }
      var P = { latin: "BESbswy", "latin-ext": "çöüğş", cyrillic: "йяЖ", greek: "αβΣ", khmer: "កខគ", Hanuman: "កខគ" }, ie = { thin: "1", extralight: "2", "extra-light": "2", ultralight: "2", "ultra-light": "2", light: "3", regular: "4", book: "4", medium: "5", "semi-bold": "6", semibold: "6", "demi-bold": "6", demibold: "6", bold: "7", "extra-bold": "8", extrabold: "8", "ultra-bold": "8", ultrabold: "8", black: "9", heavy: "9", l: "3", r: "4", b: "7" }, H = { i: "i", italic: "i", n: "n", normal: "n" }, K = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
      function Q(h) {
        for (var v = h.f.length, C = 0; C < v; C++) {
          var A = h.f[C].split(":"), D = A[0].replace(/\+/g, " "), ee = ["n4"];
          if (2 <= A.length) {
            var J, de = A[1];
            if (J = [], de) for (var de = de.split(","), Se = de.length, Ye = 0; Ye < Se; Ye++) {
              var Ne;
              if (Ne = de[Ye], Ne.match(/^[\w-]+$/)) {
                var _t = K.exec(Ne.toLowerCase());
                if (_t == null) Ne = "";
                else {
                  if (Ne = _t[2], Ne = Ne == null || Ne == "" ? "n" : H[Ne], _t = _t[1], _t == null || _t == "") _t = "4";
                  else var wt = ie[_t], _t = wt || (isNaN(_t) ? "4" : _t.substr(0, 1));
                  Ne = [Ne, _t].join("");
                }
              } else Ne = "";
              Ne && J.push(Ne);
            }
            0 < J.length && (ee = J), A.length == 3 && (A = A[2], J = [], A = A ? A.split(",") : J, 0 < A.length && (A = P[A[0]]) && (h.c[D] = A));
          }
          for (h.c[D] || (A = P[D]) && (h.c[D] = A), A = 0; A < ee.length; A += 1) h.a.push(new S(D, ee[A]));
        }
      }
      function ce(h, v) {
        this.c = h, this.a = v;
      }
      var Te = { Arimo: !0, Cousine: !0, Tinos: !0 };
      ce.prototype.load = function(h) {
        var v = new G(), C = this.c, A = new I(this.a.api, this.a.text), D = this.a.families;
        q(A, D);
        var ee = new $(D);
        Q(ee), N(C, B(A), $e(v)), he(v, function() {
          h(ee.a, ee.c, Te);
        });
      };
      function W(h, v) {
        this.c = h, this.a = v;
      }
      W.prototype.load = function(h) {
        var v = this.a.id, C = this.c.o;
        v ? F(this.c, (this.a.api || "https://use.typekit.net") + "/" + v + ".js", function(A) {
          if (A) h([]);
          else if (C.Typekit && C.Typekit.config && C.Typekit.config.fn) {
            A = C.Typekit.config.fn;
            for (var D = [], ee = 0; ee < A.length; ee += 2) for (var J = A[ee], de = A[ee + 1], Se = 0; Se < de.length; Se++) D.push(new S(J, de[Se]));
            try {
              C.Typekit.load({ events: !1, classes: !1, async: !0 });
            } catch {
            }
            h(D);
          }
        }, 2e3) : h([]);
      };
      function We(h, v) {
        this.c = h, this.f = v, this.a = [];
      }
      We.prototype.load = function(h) {
        var v = this.f.id, C = this.c.o, A = this;
        v ? (C.__webfontfontdeckmodule__ || (C.__webfontfontdeckmodule__ = {}), C.__webfontfontdeckmodule__[v] = function(D, ee) {
          for (var J = 0, de = ee.fonts.length; J < de; ++J) {
            var Se = ee.fonts[J];
            A.a.push(new S(Se.name, qe("font-weight:" + Se.weight + ";font-style:" + Se.style)));
          }
          h(A.a);
        }, F(this.c, (this.f.api || "https://f.fontdeck.com/s/css/js/") + _(this.c) + "/" + v + ".js", function(D) {
          D && h([]);
        })) : h([]);
      };
      var Re = new le(window);
      Re.a.c.custom = function(h, v) {
        return new M(v, h);
      }, Re.a.c.fontdeck = function(h, v) {
        return new We(v, h);
      }, Re.a.c.monotype = function(h, v) {
        return new x(v, h);
      }, Re.a.c.typekit = function(h, v) {
        return new W(v, h);
      }, Re.a.c.google = function(h, v) {
        return new ce(v, h);
      };
      var we = { load: s(Re.load, Re) };
      e.exports ? e.exports = we : (window.WebFont = we, window.WebFontConfig && Re.load(window.WebFontConfig));
    })();
  }(Yr)), Yr.exports;
}
var Yg = Gg();
const Xg = /* @__PURE__ */ Kg(Yg), Tl = [
  "Space Grotesk:400,500,600,700",
  "Instrument Sans:400,500,600",
  "JetBrains Mono:400,500,600"
], Zg = (e) => {
  const t = [...Tl], n = (e == null ? void 0 : e.split(",")[0].trim().replace(/['"]/g, "")) || "", s = Tl.some(
    (i) => i.toLowerCase().startsWith(n.toLowerCase())
  );
  n && !s && t.push(n), Xg.load({
    google: { families: t },
    active: () => {
      if (!e) return;
      const i = document.querySelector(".chat-container");
      i && (i.style.fontFamily = e.includes(",") ? e : `"${e}", system-ui, sans-serif`);
    }
  });
};
function Jg() {
  const e = oe({}), t = oe(""), n = (i) => {
    var r;
    e.value = i, i.photo_url && (e.value.photo_url = i.photo_url), Zg(i.font_family), window.parent.postMessage({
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
const Qg = 13, em = 24;
function tm(e, t) {
  const n = or({}), s = [];
  let i = null;
  const r = typeof window < "u" && typeof window.matchMedia == "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, o = (f) => {
    i || s.length === 0 || (i = setTimeout(a, f));
  }, a = () => {
    i = null;
    const f = s[0];
    if (f === void 0) return;
    const w = e.value[f], _ = n[f], N = (w == null ? void 0 : w.message) ?? "";
    if (!_ || !w) {
      s.shift(), o(0);
      return;
    }
    if (_.shown >= N.length) {
      _.done = !0, s.shift(), o(0);
      return;
    }
    _.shown += 1;
    const F = N[_.shown - 1];
    t == null || t(), o(F === " " ? em : Qg);
  };
  Gt(() => e.value.length, (f, w) => {
    w !== void 0 && f < w && (Object.keys(n).forEach((_) => {
      delete n[Number(_)];
    }), s.length = 0);
    for (let _ = w ?? 0; _ < f; _++) {
      const N = e.value[_];
      if (!N || !N.stream || _ in n) continue;
      const F = N.message ?? "";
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
function nm(e) {
  const t = oe(!0);
  let n = 0;
  const s = () => {
    window.parent.postMessage({ type: "UNREAD_COUNT", count: n }, "*");
  }, i = (r) => {
    var o;
    ((o = r == null ? void 0 : r.data) == null ? void 0 : o.type) === "WIDGET_VISIBILITY" && (t.value = !!r.data.open, t.value && n !== 0 && (n = 0, s()));
  };
  Gt(() => e.value.length, (r, o) => {
    if (r <= (o ?? 0) || t.value) return;
    const a = e.value[r - 1];
    a && (a.message_type === "bot" || a.message_type === "agent") && (n += 1, s());
  }), cr(() => window.addEventListener("message", i)), ai(() => window.removeEventListener("message", i));
}
const sm = {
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
}, im = {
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
}, rm = {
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
}, om = {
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
}, am = {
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
}, lm = {
  GLASS: sm,
  AURORA: im,
  TERMINAL: rm,
  CALM_MINT: om,
  PLAYFUL: am,
  SUNRISE: Hi,
  CHATBOT: Hi,
  ASK_ANYTHING: Hi
}, cm = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace", Sl = "'Instrument Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
function um(e) {
  return Math.max(4, Math.round(e * 0.3));
}
function El(e) {
  const t = (e || "").replace("#", "");
  if (t.length < 6) return "#0B0C10";
  const n = parseInt(t.slice(0, 2), 16), s = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
  return (0.299 * n + 0.587 * s + 0.114 * i) / 255 > 0.62 ? "#0B0C10" : "#FFFFFF";
}
function fm(e) {
  return lm[e || ""] || Hi;
}
const hm = "#212529";
function dm(e, t) {
  const n = fm(e), s = (t == null ? void 0 : t.chat_background_color) || "", i = /^#[0-9a-fA-F]{6}$/.test(s), r = s || n.card, o = (t == null ? void 0 : t.chat_text_color) || "", l = /^#[0-9a-fA-F]{6}$/.test(o) && o.toLowerCase() !== hm ? o : i ? ps(s) ? "#FFFFFF" : "#111111" : n.text, d = i ? ps(s) ? "rgba(255,255,255,0.55)" : "rgba(0,0,0,0.5)" : n.muted, f = i ? md(s, 20) : n.agentBg, w = (t == null ? void 0 : t.accent_color) || n.accent, _ = i ? !ps(s) : n.light, N = El(w) === "#0B0C10", F = _ === N ? d : w, G = n.mono ? cm : t != null && t.font_family ? `${t.font_family}, ${Sl}` : Sl;
  return {
    "--cm-card": r,
    "--cm-text": l,
    "--cm-muted": d,
    "--cm-agent-bg": f,
    "--cm-accent": w,
    "--cm-on-accent": El(w),
    "--cm-presence": F,
    "--cm-border": n.border,
    "--cm-glow": n.glow,
    "--cm-radius": `${n.radius}px`,
    "--cm-bubble": `${n.bubble}px`,
    "--cm-bubble-tail": `${um(n.bubble)}px`,
    "--cm-field-radius": n.mono ? "7px" : "12px",
    "--cm-avatar-radius": n.mono ? "28%" : "50%",
    "--cm-hairline": n.light ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.08)",
    "--cm-body-font": G
  };
}
function pm() {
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
const gm = {
  key: 0,
  class: "widget-unavailable-overlay"
}, mm = {
  key: 1,
  class: "auth-error-overlay"
}, _m = { class: "auth-error-card" }, ym = { class: "auth-error-message" }, vm = {
  key: 0,
  class: "initializing-overlay"
}, bm = {
  key: 0,
  class: "connecting-message"
}, wm = {
  key: 1,
  class: "failed-message"
}, km = { class: "welcome-content" }, xm = { class: "welcome-header" }, Am = ["src", "alt"], Tm = { class: "welcome-title" }, Sm = { class: "welcome-subtitle" }, Em = { class: "welcome-input-container" }, Cm = {
  key: 0,
  class: "email-input"
}, Rm = ["disabled"], Lm = { class: "welcome-message-input" }, Im = ["placeholder", "disabled"], Om = ["disabled"], Mm = {
  key: 0,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Pm = {
  key: 1,
  width: "20",
  height: "20",
  viewBox: "0 0 24 24",
  fill: "none",
  xmlns: "http://www.w3.org/2000/svg"
}, Nm = { class: "landing-page-content" }, Fm = { class: "landing-page-header" }, Dm = { class: "landing-page-heading" }, $m = { class: "landing-page-text" }, Bm = { class: "landing-page-actions" }, Um = { class: "form-fullscreen-content" }, zm = {
  key: 0,
  class: "form-header"
}, qm = {
  key: 0,
  class: "form-title"
}, Hm = {
  key: 1,
  class: "form-description"
}, Wm = { class: "form-fields" }, jm = ["for"], Vm = {
  key: 0,
  class: "required-indicator"
}, Km = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "autocomplete", "inputmode"], Gm = ["id", "placeholder", "required", "min", "max", "value", "onInput"], Ym = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput"], Xm = ["id", "required", "value", "onChange"], Zm = { value: "" }, Jm = ["value"], Qm = {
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
}, __ = { key: 0 }, y_ = { class: "ask-anything-header" }, v_ = ["src", "alt"], b_ = { class: "header-info" }, w_ = {
  key: 3,
  class: "loading-history"
}, k_ = { class: "cm-email-gate-title" }, x_ = ["disabled"], A_ = {
  key: 0,
  class: "cm-email-gate-error"
}, T_ = ["disabled"], S_ = {
  key: 0,
  class: "cm-welcome-block"
}, E_ = { class: "message agent-message cm-welcome-row" }, C_ = ["src", "alt"], R_ = {
  key: 0,
  class: "cm-msg-avatar",
  "aria-hidden": "true"
}, L_ = ["src"], I_ = ["src"], O_ = { class: "message-col" }, M_ = {
  key: 0,
  class: "rating-content"
}, P_ = { class: "rating-prompt" }, N_ = ["onMouseover", "onMouseleave", "onClick", "disabled"], F_ = {
  key: 0,
  class: "feedback-wrapper"
}, D_ = { class: "feedback-section" }, $_ = ["onUpdate:modelValue", "disabled"], B_ = { class: "feedback-counter" }, U_ = ["onClick", "disabled"], z_ = {
  key: 1,
  class: "submitted-feedback-wrapper"
}, q_ = { class: "submitted-feedback" }, H_ = { class: "submitted-feedback-text" }, W_ = {
  key: 2,
  class: "submitted-message"
}, j_ = {
  key: 1,
  class: "form-content"
}, V_ = {
  key: 0,
  class: "form-header"
}, K_ = {
  key: 0,
  class: "form-title"
}, G_ = {
  key: 1,
  class: "form-description"
}, Y_ = { class: "form-fields" }, X_ = ["for"], Z_ = {
  key: 0,
  class: "required-indicator"
}, J_ = ["id", "type", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "onBlur", "disabled", "autocomplete", "inputmode"], Q_ = ["id", "placeholder", "required", "min", "max", "value", "onInput", "disabled"], ey = ["id", "placeholder", "required", "minlength", "maxlength", "value", "onInput", "disabled"], ty = ["id", "required", "value", "onChange", "disabled"], ny = { value: "" }, sy = ["value"], iy = {
  key: 4,
  class: "checkbox-field"
}, ry = ["id", "checked", "onChange", "disabled"], oy = ["for"], ay = {
  key: 5,
  class: "radio-field"
}, ly = ["id", "name", "value", "checked", "onChange", "disabled"], cy = ["for"], uy = {
  key: 6,
  class: "field-error"
}, fy = { class: "form-actions" }, hy = ["onClick", "disabled"], dy = {
  key: 2,
  class: "user-input-content"
}, py = {
  key: 0,
  class: "user-input-prompt"
}, gy = {
  key: 1,
  class: "user-input-form"
}, my = ["onUpdate:modelValue", "onKeydown"], _y = ["onClick", "disabled"], yy = {
  key: 2,
  class: "user-input-submitted"
}, vy = {
  key: 0,
  class: "user-input-confirmation"
}, by = {
  key: 3,
  class: "product-message-container"
}, wy = ["innerHTML"], ky = {
  key: 1,
  class: "products-carousel"
}, xy = { class: "carousel-items" }, Ay = {
  key: 0,
  class: "product-image-compact"
}, Ty = ["src", "alt"], Sy = { class: "product-info-compact" }, Ey = { class: "product-text-area" }, Cy = { class: "product-title-compact" }, Ry = {
  key: 0,
  class: "product-variant-compact"
}, Ly = { class: "product-price-compact" }, Iy = { class: "product-actions-compact" }, Oy = ["onClick"], My = {
  key: 2,
  class: "no-products-message"
}, Py = {
  key: 3,
  class: "no-products-message"
}, Ny = ["innerHTML"], Fy = ["innerHTML"], Dy = {
  key: 2,
  class: "message-attachments"
}, $y = {
  key: 0,
  class: "attachment-image-container"
}, By = ["src", "alt", "onClick"], Uy = { class: "attachment-image-info" }, zy = ["href"], qy = { class: "attachment-size" }, Hy = ["href"], Wy = { class: "attachment-size" }, jy = {
  key: 0,
  class: "citation-chips"
}, Vy = ["title"], Ky = { class: "message-info" }, Gy = {
  key: 0,
  class: "agent-name"
}, Yy = {
  key: 5,
  class: "cm-quick-actions-bar"
}, Xy = ["disabled", "onClick"], Zy = {
  key: 0,
  class: "file-previews-widget"
}, Jy = {
  class: "file-preview-content-widget",
  style: { cursor: "pointer" }
}, Qy = ["src", "alt", "onClick"], ev = ["onClick"], tv = { class: "file-preview-info-widget" }, nv = { class: "file-preview-name-widget" }, sv = { class: "file-preview-size-widget" }, iv = ["onClick"], rv = {
  key: 1,
  class: "upload-progress-widget"
}, ov = { class: "message-input" }, av = ["placeholder", "disabled"], lv = ["disabled", "title"], cv = ["disabled"], uv = {
  key: 7,
  class: "new-conversation-section"
}, fv = { class: "conversation-ended-message" }, hv = {
  key: 8,
  class: "rating-dialog"
}, dv = { class: "rating-content" }, pv = { class: "star-rating" }, gv = ["onClick"], mv = { class: "rating-actions" }, _v = ["disabled"], yv = {
  key: 0,
  class: "preview-modal-image-container"
}, vv = ["src", "alt"], bv = { class: "preview-modal-filename" }, wv = {
  key: 3,
  class: "widget-loading"
}, qs = "ctid", Cl = 3, kv = "image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls", xv = /* @__PURE__ */ ic({
  __name: "WidgetBuilder",
  props: {
    widgetId: {},
    token: {},
    initialAuthError: {}
  },
  setup(e) {
    var ma;
    const t = e, n = ue(() => {
      var c;
      return t.widgetId || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.widgetId);
    }), {
      customization: s,
      agentName: i,
      applyCustomization: r,
      initializeFromData: o
    } = Jg(), { formatCurrency: a } = pm(), {
      messages: l,
      loading: d,
      errorMessage: f,
      showError: w,
      loadingHistory: _,
      hasStartedChat: N,
      connectionStatus: F,
      sendMessage: G,
      endChat: $e,
      loadChatHistory: he,
      connect: _e,
      reconnect: xe,
      cleanup: S,
      humanAgent: R,
      onTakeover: V,
      submitRating: Y,
      submitForm: Ee,
      currentForm: qe,
      getWorkflowState: Xe,
      proceedWorkflow: Ie,
      onWorkflowState: ve,
      onWorkflowProceeded: Je,
      currentSessionId: tt,
      setToken: at,
      setWidgetId: fe,
      startVoice: ge,
      sendVoiceAudio: ae,
      stopVoice: lt
    } = Vg(), { displayText: st, isStreaming: Ae } = tm(l, () => hs(() => gi()));
    nm(l);
    const be = oe(""), He = oe(!0), rt = oe(""), Oe = oe(!1), gt = (c) => {
      const p = c.target;
      be.value = p.value;
    };
    let ut = null;
    const mt = () => {
      ut && ut.disconnect(), ut = new MutationObserver((p) => {
        let u = !1, j = !1;
        p.forEach((ne) => {
          if (ne.type === "childList") {
            const X = Array.from(ne.addedNodes).some(
              (De) => {
                var Me;
                return De.nodeType === Node.ELEMENT_NODE && (De.matches("input, textarea") || ((Me = De.querySelector) == null ? void 0 : Me.call(De, "input, textarea")));
              }
            ), me = Array.from(ne.removedNodes).some(
              (De) => {
                var Me;
                return De.nodeType === Node.ELEMENT_NODE && (De.matches("input, textarea") || ((Me = De.querySelector) == null ? void 0 : Me.call(De, "input, textarea")));
              }
            );
            X && (j = !0, u = !0), me && (u = !0);
          }
        }), u && (clearTimeout(mt.timeoutId), mt.timeoutId = setTimeout(() => {
          Ce();
        }, j ? 50 : 100));
      });
      const c = document.querySelector(".widget-container") || document.body;
      ut.observe(c, {
        childList: !0,
        subtree: !0
      });
    };
    mt.timeoutId = null;
    let z = [];
    const Ce = () => {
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
        u.addEventListener("input", g, !0), u.addEventListener("keyup", g, !0), u.addEventListener("change", g, !0), u.addEventListener("keypress", x, !0), u.addEventListener("keydown", M, !0);
      }));
    }, le = () => {
      z.forEach((c) => {
        c.removeEventListener("input", g), c.removeEventListener("keyup", g), c.removeEventListener("change", g), c.removeEventListener("keypress", x), c.removeEventListener("keydown", M);
      }), z = [];
    }, m = (c) => !!(c && c.closest && c.closest(".form-message, .form-fullscreen, .cm-email-gate")), g = (c) => {
      if (m(c.target)) return;
      const p = c.target;
      be.value = p.value;
    }, x = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), it());
    }, M = (c) => {
      m(c.target) || c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), it());
    }, I = (c) => {
      const p = c.target, u = document.querySelector(".header-menu-container");
      document.querySelector(".header-menu-btn");
      const j = document.querySelector(".header-dropdown-menu");
      j && !(u != null && u.contains(p)) && (j.style.display = "none");
    }, O = oe(!0), q = (c) => !c || c === "undefined" || c === "null" || typeof c == "string" && c.trim() === "" ? null : c, B = oe(q(((ma = window.__INITIAL_DATA__) == null ? void 0 : ma.initialToken) || localStorage.getItem(qs)));
    ue(() => !!B.value);
    const $ = oe(null), P = oe(!1), ie = oe(!1), H = oe(!1), K = oe(!1), Q = oe("Ready to talk"), ce = oe("");
    let Te = null, W = null, We = null, Re = null, we = null, h = null, v = 0;
    const C = /* @__PURE__ */ new Set();
    let A = 0, D = !1, ee = [], J = null;
    t.initialAuthError && ($.value = t.initialAuthError, P.value = !0, O.value = !1), o();
    const de = window.__INITIAL_DATA__;
    if (de != null && de.initialToken) {
      const c = q(de.initialToken);
      c && (B.value = c, window.parent.postMessage({
        type: "TOKEN_UPDATE",
        token: c
      }, "*"), Oe.value = !0);
    }
    const Se = oe(!1);
    (de == null ? void 0 : de.allowAttachments) !== void 0 && (Se.value = de.allowAttachments);
    const Ye = oe(null), {
      chatStyles: Ne,
      chatIconStyles: _t,
      agentBubbleStyles: wt,
      userBubbleStyles: Fe,
      messageNameStyles: ft,
      headerBorderStyles: ui,
      photoUrl: Dt,
      shadowStyle: _s
    } = Xp(s), ys = oe(null), {
      uploadedAttachments: Ut,
      previewModal: _r,
      previewFile: Tt,
      formatFileSize: nn,
      isImageAttachment: fi,
      getDownloadUrl: Bn,
      getPreviewUrl: es,
      handleFileSelect: vs,
      handleDrop: Wt,
      handleDragOver: bs,
      handleDragLeave: ws,
      handlePaste: ks,
      removeAttachment: hi,
      openPreview: xs,
      closePreview: re,
      openFilePicker: b,
      isImage: U
    } = Qp(B, ys);
    ue(() => l.value.some(
      (c) => c.message_type === "form" && (!c.isSubmitted || c.isSubmitted === !1)
    ));
    const Z = ue(() => {
      var c;
      return N.value && Oe.value || !Tr.value ? F.value === "connected" && !d.value : Ms(rt.value.trim()) && F.value === "connected" && !d.value || ((c = window.__INITIAL_DATA__) == null ? void 0 : c.workflow);
    }), Ze = ue(() => F.value === "connected" ? zt.value ? "Ask me anything..." : "Type a message..." : "Connecting..."), it = async () => {
      if (!be.value.trim() && Ut.value.length === 0) return;
      !N.value && rt.value && await Ts();
      const c = Ut.value.map((u) => ({
        content: u.content,
        // base64 content
        filename: u.filename,
        content_type: u.type,
        size: u.size
      }));
      await G(be.value, rt.value, c), Ut.value.forEach((u) => {
        u.url && u.url.startsWith("blob:") && URL.revokeObjectURL(u.url), u.file_url && u.file_url.startsWith("blob:") && URL.revokeObjectURL(u.file_url);
      }), be.value = "", Ut.value = [];
      const p = document.querySelector('input[placeholder*="Type a message"]');
      p && (p.value = ""), setTimeout(() => {
        Ce();
      }, 500);
    }, ct = (c) => {
      Z.value && (be.value = c, it());
    }, yt = () => {
      window.parent.postMessage({ type: "WIDGET_MINIMIZE" }, "*");
    }, jt = (c, p, u = 16e3) => {
      const j = p / u, ne = new Int16Array(Math.max(1, Math.floor(c.length / j)));
      for (let X = 0; X < ne.length; X++) {
        const me = Math.floor(X * j), De = Math.min(c.length, Math.floor((X + 1) * j));
        let Me = 0;
        for (let gn = me; gn < De; gn++) Me += c[gn];
        const jn = Math.max(-1, Math.min(1, Me / Math.max(1, De - me)));
        ne[X] = jn < 0 ? jn * 32768 : jn * 32767;
      }
      return ne.buffer;
    }, Un = async (c) => {
      if (!W || !K.value) return;
      if (we) {
        const X = new DataView(c), me = new Float32Array(Math.floor(c.byteLength / 2));
        for (let De = 0; De < me.length; De++) me[De] = X.getInt16(De * 2, !0) / 32768;
        we.port.postMessage({ type: "audio", samples: me }, [me.buffer]);
        return;
      }
      const p = new Int16Array(c), u = W.createBuffer(1, p.length, 24e3), j = u.getChannelData(0);
      for (let X = 0; X < p.length; X++) j[X] = p[X] / 32768;
      const ne = W.createBufferSource();
      ne.buffer = u, ne.connect(We || W.destination), C.add(ne), ne.onended = () => {
        C.delete(ne), ne.disconnect();
      }, v <= W.currentTime && (v = W.currentTime + 0.12), ne.start(v), v += u.duration;
    }, ts = () => {
      we == null || we.port.postMessage({ type: "clear" }), C.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), C.clear(), v = (W == null ? void 0 : W.currentTime) || 0;
    }, ht = () => {
      ee.forEach((c) => {
        try {
          c.stop();
        } catch {
        }
        c.disconnect();
      }), J == null || J.disconnect(), ee = [], J = null;
    }, di = () => {
      if (!W) return;
      ht(), J = W.createGain();
      const c = W.currentTime;
      J.gain.setValueAtTime(1e-4, c);
      for (let p = 0.05; p < 30; p += 3)
        for (const u of [p, p + 0.66])
          J.gain.setValueAtTime(1e-4, c + u), J.gain.linearRampToValueAtTime(0.18, c + u + 0.012), J.gain.setValueAtTime(0.18, c + u + 0.4), J.gain.linearRampToValueAtTime(1e-4, c + u + 0.42);
      ee = [440, 480].map((p) => {
        const u = W.createOscillator();
        return u.frequency.value = p, u.connect(J), u.start(), u;
      }), J.connect(W.destination);
    }, pi = () => {
      if (!W) return;
      const c = W.currentTime, p = (u, j, ne) => {
        const X = W.createOscillator(), me = W.createGain();
        X.frequency.value = u, me.gain.setValueAtTime(1e-4, c + j), me.gain.linearRampToValueAtTime(0.18, c + j + 0.01), me.gain.setValueAtTime(0.18, c + j + ne - 0.02), me.gain.linearRampToValueAtTime(1e-4, c + j + ne), X.connect(me), me.connect(W.destination), X.start(c + j), X.stop(c + j + ne + 0.01), X.addEventListener("ended", () => {
          X.disconnect(), me.disconnect();
        }, { once: !0 });
      };
      p(880, 0, 0.15), p(660, 0.16, 0.26), v = Math.max(v, c + 0.44), we == null || we.port.postMessage({ type: "hold", seconds: 0.44 });
    }, As = () => {
      A++, D = !1, lt(Jo), ht(), ts(), we && (we.port.onmessage = null, we.disconnect(), we.port.close(), we = null), Re && (Re.onaudioprocess = null), Re == null || Re.disconnect(), h == null || h.disconnect(), We == null || We.disconnect(), Te == null || Te.getTracks().forEach((c) => c.stop()), W == null || W.close(), Re = null, h = null, Te = null, W = null, We = null, v = 0, D = !1, K.value = !1, Q.value = "Ready to talk";
    }, Jo = {
      voice_ready: () => {
        !K.value || D || (ht(), pi(), D = !0, we == null || we.port.postMessage({ type: "capture", enabled: !0 }), Q.value = "Listening…");
      },
      voice_listening: () => {
        we == null || we.port.postMessage({ type: "flush" }), D = !0, Q.value = "Listening…";
      },
      voice_transcript: (c) => {
        ce.value = (c == null ? void 0 : c.text) || "", (c == null ? void 0 : c.role) === "assistant" ? (Q.value = c != null && c.finished ? "Listening…" : "Speaking…", c != null && c.finished && (D = !0)) : Q.value = "Thinking…";
      },
      voice_interrupted: () => {
        ts(), Q.value = "Listening…";
      },
      voice_audio: async (c) => {
        const p = c instanceof ArrayBuffer ? c : c.buffer.slice(c.byteOffset, c.byteOffset + c.byteLength);
        await Un(p);
      },
      voice_error: (c) => {
        Q.value = (c == null ? void 0 : c.message) || "Voice call ended unexpectedly";
      },
      voice_ended: () => {
        (Te || W) && As();
      }
    }, pu = async () => {
      if (K.value) {
        As();
        return;
      }
      if (!n.value || !B.value) {
        Q.value = "Open the chat first, then try again.";
        return;
      }
      K.value = !0;
      const c = ++A;
      try {
        W = new AudioContext({ latencyHint: "interactive" });
        const p = W.resume(), u = W.createBufferSource();
        if (u.buffer = W.createBuffer(1, 1, W.sampleRate), u.connect(W.destination), u.onended = () => u.disconnect(), u.start(), await p, c !== A) return;
        if (We = W.createGain(), We.gain.value = 0.95, We.connect(W.destination), W.audioWorklet) {
          const ne = W, X = URL.createObjectURL(new Blob([kp], { type: "text/javascript" }));
          try {
            if (await ne.audioWorklet.addModule(X), c !== A) return;
            we = new AudioWorkletNode(ne, "growmiq-voice-audio", {
              numberOfInputs: 1,
              numberOfOutputs: 1,
              outputChannelCount: [1]
            }), we.connect(We), we.port.onmessage = ({ data: me }) => {
              c !== A || !D || me.type === "microphone" && ae(jt(me.samples, ne.sampleRate));
            };
          } catch (me) {
            if (c !== A) return;
            console.warn("Audio worklet unavailable; using compatibility audio", me);
          } finally {
            URL.revokeObjectURL(X);
          }
        }
        Q.value = "Requesting microphone…";
        const j = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: !0, noiseSuppression: !0 } });
        if (c !== A) {
          j.getTracks().forEach((ne) => ne.stop());
          return;
        }
        if (Te = j, await W.resume(), c !== A) return;
        v = W.currentTime, D = !1, K.value = !0, Q.value = "Ringing…", di(), h = W.createMediaStreamSource(Te), we ? h.connect(we) : (Re = W.createScriptProcessor(4096, 1, 1), Re.onaudioprocess = (ne) => {
          !W || !D || ae(jt(ne.inputBuffer.getChannelData(0), W.sampleRate));
        }, h.connect(Re), Re.connect(W.destination)), ge(Jo);
      } catch (p) {
        if (c !== A) return;
        console.error("Unable to start voice call", p), As(), Q.value = "Microphone or voice connection unavailable.";
      }
    }, Qo = (c) => {
      c.key === "Enter" && !c.shiftKey && (c.preventDefault(), c.stopPropagation(), it());
    }, Ts = async () => {
      var c, p, u, j, ne;
      try {
        if (!n.value)
          return console.error("Widget ID is not available"), $.value = "Widget ID is not available. Please refresh and try again.", P.value = !0, !1;
        const X = new URL(`${ri.API_URL}/widgets/${n.value}`);
        rt.value.trim() && Ms(rt.value.trim()) && X.searchParams.append("email", rt.value.trim());
        const me = {
          Accept: "application/json",
          "Content-Type": "application/json"
        };
        B.value && (me.Authorization = `Bearer ${B.value}`);
        const De = await fetch(X, {
          headers: me
        });
        if (De.status === 401) {
          Oe.value = !1;
          try {
            const is = (await De.json()).detail || "";
            (is.includes("generate-token") || is.includes("API key") || is.includes("Token required")) && (ie.value = !0, $.value = "Widget authentication not configured. Please contact the website administrator.", P.value = !0, localStorage.removeItem(qs), B.value = null);
          } catch {
            $.value = "Authentication required. Your token has expired or is invalid. Please refresh the page.", P.value = !0, localStorage.removeItem(qs), B.value = null;
          }
          return !1;
        }
        if (!De.ok) {
          try {
            const gn = await De.json();
            $.value = gn.detail || `Error: ${De.statusText}`;
          } catch {
            $.value = `Error: ${De.statusText}. Please try again.`;
          }
          return P.value = !0, !1;
        }
        const Me = await De.json();
        return Me.token && (B.value = Me.token, localStorage.setItem(qs, Me.token), window.parent.postMessage({ type: "TOKEN_UPDATE", token: Me.token }, "*")), Oe.value = !0, $.value = null, P.value = !1, at(B.value || void 0), await _e() ? (await gu(), (c = Me.agent) != null && c.customization && r(Me.agent.customization), Me.agent && !(Me != null && Me.human_agent) && (i.value = Me.agent.name), Me != null && Me.human_agent && (R.value = Me.human_agent), ((p = Me.agent) == null ? void 0 : p.allow_attachments) !== void 0 && (Se.value = Me.agent.allow_attachments), H.value = !!((u = Me.agent) != null && u.voice_enabled), ((j = Me.agent) == null ? void 0 : j.workflow) !== void 0 && (window.__INITIAL_DATA__ = window.__INITIAL_DATA__ || {}, window.__INITIAL_DATA__.workflow = Me.agent.workflow), (ne = Me.agent) != null && ne.workflow && await Xe(), !0) : (console.error("Failed to connect to chat service"), $.value = "Failed to connect to chat service. Please try again.", P.value = !0, !1);
      } catch (X) {
        return console.error("Error checking authorization:", X), $.value = "An unexpected error occurred. Please try again.", P.value = !0, Oe.value = !1, !1;
      } finally {
        O.value = !1;
      }
    }, gu = async () => {
      !N.value && Oe.value && (N.value = !0, await he());
    }, gi = () => {
      Ye.value && (Ye.value.scrollTop = Ye.value.scrollHeight);
    };
    Gt(() => l.value, (c) => {
      hs(() => {
        gi();
      });
    }, { deep: !0 }), Gt(F, (c, p) => {
      c === "connected" && p !== "connected" && setTimeout(Ce, 100);
    }), Gt(() => l.value.length, (c, p) => {
      c > 0 && p === 0 && setTimeout(Ce, 100);
    });
    let ea = null;
    Gt(() => l.value, (c) => {
      const p = c[c.length - 1];
      !ml(p) || p === ea || (ea = p, _u(p));
    }, { deep: !0 });
    const mu = async () => {
      await xe() && await Ts();
    }, ta = oe(!1), mi = oe(0), yr = oe(""), sn = oe(0), rn = oe(!1), vt = oe({}), kt = oe(!1), bt = oe({}), zn = oe(!1), Ss = oe(null), na = oe("Start Chat"), qn = oe(!1), Rt = oe(null);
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
      () => er(R.value.human_agent_profile_pic)
    ), _u = async (c) => {
      var p, u, j, ne, X;
      if (ml(c)) {
        try {
          if (c.session_id && B.value && n.value) {
            const me = new URL(`${ri.API_URL}/widgets/${n.value}/end-chat`);
            me.searchParams.append("session_id", c.session_id), (p = c.attributes) != null && p.end_chat_reason && me.searchParams.append("reason", c.attributes.end_chat_reason), (u = c.attributes) != null && u.end_chat_description && me.searchParams.append("description", c.attributes.end_chat_description);
            const De = await fetch(me, {
              method: "POST",
              headers: {
                Authorization: `Bearer ${B.value}`,
                "Content-Type": "application/json"
              }
            });
            if (De.ok) {
              const Me = await De.json();
              console.info(`✓ Chat session closed on backend: ${Me.session_id}`);
            } else
              console.warn(`Failed to close session on backend: ${De.status}`);
          }
        } catch (me) {
          console.error("Error calling end-chat API:", me);
        }
        if ((j = c.attributes) != null && j.end_chat && ((ne = c.attributes) != null && ne.request_rating)) {
          const me = c.agent_name || ((X = R.value) == null ? void 0 : X.human_agent_name) || i.value || "our agent";
          l.value.push({
            message: `Rate the chat session that you had with ${me}`,
            message_type: "rating",
            created_at: (/* @__PURE__ */ new Date()).toISOString(),
            session_id: c.session_id,
            agent_name: me,
            showFeedback: !1
          }), tt.value = c.session_id;
        }
      }
    }, yu = (c) => {
      rn.value || (sn.value = c);
    }, vu = () => {
      if (!rn.value) {
        const c = l.value[l.value.length - 1];
        sn.value = (c == null ? void 0 : c.selectedRating) || 0;
      }
    }, bu = async (c) => {
      if (!rn.value) {
        sn.value = c;
        const p = l.value[l.value.length - 1];
        p && p.message_type === "rating" && (p.showFeedback = !0, p.selectedRating = c);
      }
    }, wu = async (c, p, u = null) => {
      try {
        rn.value = !0, await Y(p, u);
        const j = l.value.find((ne) => ne.message_type === "rating");
        j && (j.isSubmitted = !0, j.finalRating = p, j.finalFeedback = u);
      } catch (j) {
        console.error("Failed to submit rating:", j);
      } finally {
        rn.value = !1;
      }
    }, ku = (c) => {
      const p = {};
      for (const u of c.fields) {
        const j = vt.value[u.name], ne = vr(u, j);
        ne && (p[u.name] = ne);
      }
      return bt.value = p, Object.keys(p).length === 0;
    }, xu = async (c) => {
      if (!(kt.value || !ku(c)))
        try {
          kt.value = !0, await Ee(vt.value);
          const u = l.value.findIndex(
            (j) => j.message_type === "form" && (!j.isSubmitted || j.isSubmitted === !1)
          );
          u !== -1 && l.value.splice(u, 1), vt.value = {}, bt.value = {};
        } catch (u) {
          console.error("Failed to submit form:", u);
        } finally {
          kt.value = !1;
        }
    }, $t = (c, p) => {
      var u, j;
      if (vt.value[c] = p, p && p.toString().trim() !== "") {
        let ne = null;
        if ((u = Rt.value) != null && u.fields && (ne = Rt.value.fields.find((X) => X.name === c)), !ne && ((j = qe.value) != null && j.fields) && (ne = qe.value.fields.find((X) => X.name === c)), ne) {
          const X = vr(ne, p);
          X ? (bt.value[c] = X, console.log(`Validation error for ${c}:`, X)) : delete bt.value[c];
        }
      } else
        delete bt.value[c], console.log(`Cleared error for ${c}`);
    }, Au = (c) => {
      const p = c.replace(/\D/g, "");
      return p.length >= 7 && p.length <= 15;
    }, vr = (c, p) => {
      if (c.required && (!p || p.toString().trim() === ""))
        return `${c.label} is required`;
      if (!p || p.toString().trim() === "")
        return null;
      if (c.type === "email" && !Ms(p))
        return "Please enter a valid email address";
      if (c.type === "tel" && !Au(p))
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
      if (!(kt.value || !Rt.value))
        try {
          kt.value = !0, bt.value = {};
          let c = !1;
          for (const p of Rt.value.fields || []) {
            const u = vt.value[p.name], j = vr(p, u);
            j && (bt.value[p.name] = j, c = !0, console.log(`Validation error for field ${p.name}:`, j));
          }
          if (c) {
            kt.value = !1, console.log("Validation failed, not submitting");
            return;
          }
          await Ee(vt.value), qn.value = !1, Rt.value = null, vt.value = {};
        } catch (c) {
          console.error("Failed to submit full screen form:", c);
        } finally {
          kt.value = !1, console.log("Full screen form submission completed");
        }
    }, Su = (c, p) => {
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
    }, Eu = (c) => {
      if (!c) return "";
      let p = c.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, "");
      const u = [];
      return p = p.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (j, ne, X) => {
        const me = `__MARKDOWN_LINK_${u.length}__`;
        return console.log("Found markdown link:", j, "-> placeholder:", me), u.push(j), me;
      }), console.log("After replacing markdown links with placeholders:", p), console.log("Markdown links array:", u), p = p.replace(/https?:\/\/[^\s\)]+/g, "[link removed]"), console.log("After removing standalone URLs:", p), u.forEach((j, ne) => {
        p = p.replace(`__MARKDOWN_LINK_${ne}__`, j), console.log(`Restored markdown link ${ne}:`, j);
      }), p = p.replace(/\n\s*\n\s*\n/g, `

`).trim(), p;
    }, sa = oe(!1);
    oe(!1);
    const ia = ue(() => {
      var c;
      return !!((c = R.value) != null && c.human_agent_name);
    }), Cu = ue(() => Se.value && ia.value && Ut.value.length < Cl), Ru = async () => {
      try {
        zn.value = !1, Ss.value = null, await Ie();
      } catch (c) {
        console.error("Failed to proceed workflow:", c);
      }
    }, br = async (c) => {
      try {
        if (!c.userInputValue || !c.userInputValue.trim())
          return;
        const p = c.userInputValue.trim();
        c.isSubmitted = !0, c.submittedValue = p, await G(p, rt.value);
      } catch (p) {
        console.error("Failed to submit user input:", p), c.isSubmitted = !1, c.submittedValue = null;
      }
    }, wr = async () => {
      var c, p, u;
      try {
        let j = 0;
        const ne = 50;
        for (; !((c = window.__INITIAL_DATA__) != null && c.widgetId) && j < ne; )
          await new Promise((me) => setTimeout(me, 100)), j++;
        return (p = window.__INITIAL_DATA__) != null && p.widgetId ? (fe(window.__INITIAL_DATA__.widgetId), await Ts() ? ((u = window.__INITIAL_DATA__) != null && u.workflow && Oe.value && await Xe(), !0) : (F.value = "connected", !1)) : (console.error("Widget data not available after waiting"), !1);
      } catch (j) {
        return console.error("Failed to initialize widget:", j), !1;
      }
    };
    window.addEventListener("message", (c) => {
      c.source === window.parent && (!c.data || typeof c.data.type != "string" || (c.data.type === "SCROLL_TO_BOTTOM" && gi(), c.data.type === "TOKEN_RECEIVED" && localStorage.setItem(qs, c.data.token), c.data.type === "WIDGET_VISIBILITY" && (pa.value = !!c.data.open), c.data.type === "WIDGET_DISPLAY" && (Sr.value = {
        mode: c.data.mode,
        width: c.data.width,
        height: c.data.height,
        hotkey: c.data.hotkey
      }), c.data.type === "PREFILL_MESSAGE" && typeof c.data.text == "string" && (be.value = c.data.text.slice(0, 2e3), hs(() => {
        const p = document.querySelector(
          ".message-input input, .welcome-message-field"
        );
        p == null || p.focus();
      }))));
    });
    const Lu = () => {
      V(async () => {
        await Ts();
      }), ve((c) => {
        var p;
        if (na.value = c.button_text || "Start Chat", c.type === "landing_page")
          Ss.value = c.landing_page_data, zn.value = !0, qn.value = !1;
        else if (c.type === "form" || c.type === "display_form")
          if (((p = c.form_data) == null ? void 0 : p.form_full_screen) === !0)
            Rt.value = c.form_data, qn.value = !0, zn.value = !1;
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
              (ne) => ne.message_type === "form" && !ne.isSubmitted
            ) === -1 && l.value.push(u), zn.value = !1, qn.value = !1;
          }
        else
          zn.value = !1, qn.value = !1;
      }), Je((c) => {
        console.log("Workflow proceeded:", c);
      });
    }, Iu = async () => {
      try {
        await wr(), await Xe();
      } catch (c) {
        throw console.error("Failed to start new conversation:", c), c;
      }
    }, ra = ue(
      () => {
        var c;
        return s.value.allow_new_chat === !0 && l.value.length > 0 && !((c = R.value) != null && c.human_agent_name) && !Wn.value;
      }
    ), ns = oe(!1), En = oe(!1);
    let _i = null;
    const yi = () => {
      En.value = !1, _i && (clearTimeout(_i), _i = null);
    }, oa = () => {
      if (!ns.value) {
        if (!En.value) {
          En.value = !0, _i = setTimeout(yi, 8e3);
          return;
        }
        yi(), Ou();
      }
    }, Ou = async () => {
      if (!ns.value) {
        ns.value = !0;
        try {
          await $e(), R.value = {}, be.value = "", Ut.value = [], await wr();
        } catch (c) {
          console.error("Failed to start a new chat:", c);
        } finally {
          ns.value = !1;
        }
      }
    }, Mu = async () => {
      Es.value = !1, l.value = [], R.value = {}, await Iu();
    };
    cr(async () => {
      await wr(), Lu(), mt(), document.addEventListener("click", I), (() => {
        const p = l.value.length > 0, u = F.value === "connected", j = document.querySelector('input[type="text"], textarea') !== null;
        return p || u || j;
      })() && setTimeout(Ce, 100);
    }), ai(() => {
      As(), window.removeEventListener("message", (c) => {
        c.data.type === "SCROLL_TO_BOTTOM" && gi();
      }), document.removeEventListener("click", I), ut && (ut.disconnect(), ut = null), mt.timeoutId && (clearTimeout(mt.timeoutId), mt.timeoutId = null), le(), S();
    });
    const ss = ue(() => s.value.chat_style === "AURORA"), zt = ue(() => s.value.chat_style === "ASK_ANYTHING" || ss.value), aa = ue(() => s.value.customization_metadata), vi = ue(() => {
      var p;
      const c = (p = aa.value) == null ? void 0 : p.avatar_style;
      return c === "orb" ? !0 : c === "photo" ? !1 : ss.value && !s.value.photo_url;
    }), Cs = ue(() => {
      var c;
      return Kp(i.value || "", (c = aa.value) == null ? void 0 : c.orb_variant);
    }), Pu = {
      GLASS: "theme-glass",
      TERMINAL: "theme-terminal",
      PLAYFUL: "theme-playful",
      CALM_MINT: "theme-calm",
      SUNRISE: "theme-sunrise"
    }, Nu = ue(() => Pu[s.value.chat_style] || ""), Fu = ue(() => dm(s.value.chat_style, {
      chat_background_color: s.value.chat_background_color,
      chat_text_color: s.value.chat_text_color,
      accent_color: s.value.accent_color,
      font_family: s.value.font_family
    })), kr = ue(
      () => Array.isArray(s.value.quick_actions) ? s.value.quick_actions.filter((c) => !!c && c.trim().length > 0) : []
    ), la = ue(() => (s.value.welcome_message || "").trim()), ca = ue(
      () => !zt.value && l.value.length === 0 && !_.value && !Wn.value
    ), Du = ue(
      () => ca.value && la.value.length > 0
    ), $u = ue(
      () => ca.value && !Es.value && kr.value.length > 0
    ), bi = ue(() => s.value.show_citations === !0), ua = ue(() => Gp(s.value.show_ai_disclaimer, ia.value)), Bu = (c) => /^[0-9a-f]{16,}$/i.test(c) || /^[0-9a-f-]{32,}$/i.test(c), xr = (c) => {
      const p = (c || "").trim().toLowerCase();
      return !p || p === "unknown" ? "Knowledge base" : p.charAt(0).toUpperCase() + p.slice(1);
    }, Ar = (c) => {
      let p = ((c == null ? void 0 : c.name) || "").trim();
      return !p || (p = p.replace(/^[0-9a-f]{16,}[_-]/i, "").replace(/\.(pdf|txt|md|html?|docx?|csv|json)$/i, ""), !p || Bu(p)) ? xr(c == null ? void 0 : c.type) : p;
    }, fa = (c) => {
      const p = Ar(c), u = xr(c == null ? void 0 : c.type);
      return p === u ? u : `${p} · ${u}`;
    }, Tr = ue(() => s.value.collect_email === !0 && !zt.value), ha = oe(!1), Cn = oe(""), Rs = oe(!1), Wn = ue(() => !N.value && Tr.value && !ha.value), da = async () => {
      const c = rt.value.trim();
      if (!c) {
        Cn.value = "Please enter your email address.";
        return;
      }
      if (!Ms(c)) {
        Cn.value = "Please enter a valid email address.";
        return;
      }
      Cn.value = "", Rs.value = !0;
      try {
        await Ts(), ha.value = !0;
      } catch {
        Cn.value = "Something went wrong. Please try again.";
      } finally {
        Rs.value = !1;
      }
    }, Sr = oe(null), pa = oe(!0), Er = { mode: "floating", width: 400, height: 560 }, wi = ue(
      () => {
        var c;
        return Sr.value || ((c = s.value.customization_metadata) == null ? void 0 : c.widget_display) || null;
      }
    ), Uu = ue(() => {
      const c = wi.value;
      return c ? typeof c.mode == "string" && c.mode !== Er.mode || typeof c.width == "number" && c.width !== Er.width || typeof c.height == "number" && c.height !== Er.height : !1;
    }), zu = ue(() => {
      var p;
      const c = {
        width: "100%",
        height: "100%",
        borderRadius: "var(--radius-lg)"
      };
      if (Uu.value) {
        const u = (p = wi.value) == null ? void 0 : p.mode;
        return u === "sidebar-left" || u === "sidebar-right" ? { ...c, borderRadius: "0" } : c;
      }
      return zt.value ? window.innerWidth <= 768 ? {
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
    }), ga = ue(() => zt.value && l.value.length === 0), qu = ["form", "user_input", "rating", "product", "shopify_output"], Hu = ue(
      () => l.value.some(
        (c) => qu.includes(c.message_type) || Array.isArray(c.attachments) && c.attachments.length > 0
      )
    ), Wu = ue(() => {
      var p, u;
      return zt.value ? !0 : (((p = wi.value) == null ? void 0 : p.mode) === "ask-ai" || ((u = wi.value) == null ? void 0 : u.mode) === "search-bar") && !Se.value;
    }), Cr = ue(
      () => Wu.value && He.value && !zn.value && !qn.value && !Wn.value && !Es.value && !Hu.value
    );
    Gt(Cr, (c) => {
      window.parent.postMessage({ type: "WIDGET_SURFACE", palette: c }, "*");
    }, { immediate: !0 });
    const ju = ue(
      () => s.value.welcome_subtitle || `Ask a question — ${i.value || "the assistant"} answers from what it knows.`
    ), Vu = ue(() => {
      var c;
      return ((c = Sr.value) == null ? void 0 : c.hotkey) !== !1;
    });
    return (c, p) => P.value && ie.value ? (k(), T("div", gm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: yt
      }, "×"),
      p[20] || (p[20] = Dr('<div class="widget-unavailable-card" data-v-25547196><div class="widget-unavailable-icon-wrapper" data-v-25547196><svg class="widget-unavailable-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" data-v-25547196><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" data-v-25547196></path><path d="M9 12l2 2 4-4" data-v-25547196></path></svg></div><h2 class="widget-unavailable-title" data-v-25547196>Chat Unavailable</h2><p class="widget-unavailable-message" data-v-25547196> This chat widget is not currently configured. Please contact the website administrator to enable chat support. </p><div class="widget-unavailable-footer" data-v-25547196><a class="cm-powered-link" href="https://chat.growmiq.io/" target="_blank" rel="noopener" data-v-25547196><span class="cm-powered-prefix" data-v-25547196>Powered by </span><strong class="cm-brand" data-v-25547196>Scalemiq mini</strong></a></div></div>', 1))
    ])) : P.value ? (k(), T("div", mm, [
      y("button", {
        type: "button",
        class: "cm-error-close",
        "aria-label": "Close chat",
        title: "Close",
        onClick: yt
      }, "×"),
      y("div", _m, [
        p[21] || (p[21] = Dr('<div class="auth-error-header" data-v-25547196><svg class="auth-error-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-v-25547196><circle cx="12" cy="12" r="10" data-v-25547196></circle><line x1="12" y1="8" x2="12" y2="12" data-v-25547196></line><line x1="12" y1="16" x2="12.01" y2="16" data-v-25547196></line></svg><h2 data-v-25547196>Authentication Error</h2></div>', 1)),
        y("p", ym, te($.value), 1),
        y("button", {
          class: "auth-error-refresh-btn",
          onClick: p[0] || (p[0] = () => c.window.location.reload())
        }, " Refresh Page ")
      ])
    ])) : n.value && !P.value ? (k(), T("div", {
      key: 2,
      class: Be(["chat-container cm-surface", [{ collapsed: !He.value, "ask-anything-style": zt.value, aurora: ss.value }, Nu.value]]),
      style: ke({ ...E(_s), ...zu.value, ...Fu.value })
    }, [
      O.value ? (k(), T("div", vm, p[22] || (p[22] = [
        Dr('<div class="loading-spinner" data-v-25547196><div class="dot" data-v-25547196></div><div class="dot" data-v-25547196></div><div class="dot" data-v-25547196></div></div><div class="loading-text" data-v-25547196>Initializing chat...</div>', 2)
      ]))) : se("", !0),
      !O.value && E(F) !== "connected" ? (k(), T("div", {
        key: 1,
        class: Be(["connection-status", E(F)])
      }, [
        E(F) === "connecting" ? (k(), T("div", bm, p[23] || (p[23] = [
          _n(" Connecting to chat service... ", -1),
          y("div", { class: "loading-dots" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : E(F) === "failed" ? (k(), T("div", wm, [
          p[24] || (p[24] = _n(" Connection failed. ", -1)),
          y("button", {
            onClick: mu,
            class: "reconnect-button"
          }, " Click here to reconnect ")
        ])) : se("", !0)
      ], 2)) : se("", !0),
      E(w) ? (k(), T("div", {
        key: 2,
        class: "error-alert",
        style: ke(E(_t))
      }, te(E(f)), 5)) : se("", !0),
      Cr.value ? (k(), Ec(Wp, {
        key: 3,
        messages: E(l),
        draft: be.value,
        "agent-name": E(i),
        suggestions: kr.value,
        "welcome-title": E(s).welcome_title,
        "welcome-subtitle": ju.value,
        placeholder: Ze.value,
        "input-enabled": Z.value,
        loading: E(d),
        "show-citations": bi.value,
        disclaimer: ua.value ? E(_l) : "",
        active: pa.value,
        hotkey: Vu.value,
        "can-start-new-chat": ra.value,
        "starting-new-chat": ns.value,
        "new-chat-armed": En.value,
        onNewChat: oa,
        onCancelNewChat: yi,
        "citation-label": Ar,
        "citation-tooltip": fa,
        "display-text": E(st),
        "is-streaming": E(Ae),
        "onUpdate:draft": p[1] || (p[1] = (u) => be.value = u),
        onSend: it,
        onAsk: ct,
        onClose: yt
      }, null, 8, ["messages", "draft", "agent-name", "suggestions", "welcome-title", "welcome-subtitle", "placeholder", "input-enabled", "loading", "show-citations", "disclaimer", "active", "hotkey", "can-start-new-chat", "starting-new-chat", "new-chat-armed", "display-text", "is-streaming"])) : ga.value ? (k(), T("div", {
        key: 4,
        class: Be(["welcome-message-section", { aurora: ss.value }]),
        style: ke(E(Ne))
      }, [
        y("div", km, [
          y("div", xm, [
            vi.value ? (k(), T("div", {
              key: 0,
              class: "welcome-orb",
              style: ke(Cs.value)
            }, null, 4)) : E(Dt) ? (k(), T("img", {
              key: 1,
              src: E(Dt),
              alt: E(i),
              class: "welcome-avatar"
            }, null, 8, Am)) : se("", !0),
            y("h1", Tm, te(E(s).welcome_title || `Welcome to ${E(i)}`), 1),
            y("p", Sm, te(E(s).welcome_subtitle || "I'm here to help you with anything you need. What can I assist you with today?"), 1)
          ])
        ]),
        y("div", Em, [
          !E(N) && !Oe.value && Tr.value ? (k(), T("div", Cm, [
            Rn(y("input", {
              "onUpdate:modelValue": p[2] || (p[2] = (u) => rt.value = u),
              type: "email",
              placeholder: "Enter your email address",
              disabled: E(d) || E(F) !== "connected",
              class: Be([{
                invalid: rt.value.trim() && !E(Ms)(rt.value.trim()),
                disabled: E(F) !== "connected"
              }, "welcome-email-input"])
            }, null, 10, Rm), [
              [Gn, rt.value]
            ])
          ])) : se("", !0),
          y("div", Lm, [
            Rn(y("input", {
              "onUpdate:modelValue": p[3] || (p[3] = (u) => be.value = u),
              type: "text",
              placeholder: Ze.value,
              onKeypress: Qo,
              onInput: gt,
              onChange: gt,
              disabled: !Z.value,
              class: Be([{ disabled: !Z.value }, "welcome-message-field"])
            }, null, 42, Im), [
              [Gn, be.value]
            ]),
            y("button", {
              class: Be(["welcome-send-button", { "aurora-send": ss.value }]),
              style: ke(E(Fe)),
              onClick: it,
              disabled: !be.value.trim() || !Z.value
            }, [
              ss.value ? (k(), T("svg", Mm, p[25] || (p[25] = [
                y("path", {
                  d: "M12 19V5M12 5L5 12M12 5L19 12",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                }, null, -1)
              ]))) : (k(), T("svg", Pm, p[26] || (p[26] = [
                y("path", {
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
        y("div", {
          class: "powered-by-welcome",
          style: ke(E(ft))
        }, p[27] || (p[27] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Scalemiq mini")
          ], -1)
        ]), 4)
      ], 6)) : se("", !0),
      zn.value && Ss.value ? (k(), T("div", {
        key: 5,
        class: "landing-page-fullscreen",
        style: ke(E(Ne))
      }, [
        y("div", Nm, [
          y("div", Fm, [
            y("h2", Dm, te(Ss.value.heading), 1),
            y("div", $m, te(Ss.value.content), 1)
          ]),
          y("div", Bm, [
            y("button", {
              class: "landing-page-button",
              onClick: Ru
            }, te(na.value), 1)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: ke(E(ft))
        }, p[28] || (p[28] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Scalemiq mini")
          ], -1)
        ]), 4)
      ], 4)) : qn.value && Rt.value ? (k(), T("div", {
        key: 6,
        class: "form-fullscreen",
        style: ke(E(Ne))
      }, [
        y("div", Um, [
          Rt.value.title || Rt.value.description ? (k(), T("div", zm, [
            Rt.value.title ? (k(), T("h2", qm, te(Rt.value.title), 1)) : se("", !0),
            Rt.value.description ? (k(), T("p", Hm, te(Rt.value.description), 1)) : se("", !0)
          ])) : se("", !0),
          y("div", Wm, [
            (k(!0), T(Ue, null, xt(Rt.value.fields, (u) => {
              var j, ne;
              return k(), T("div", {
                key: u.name,
                class: "form-field"
              }, [
                y("label", {
                  for: `fullscreen-form-${u.name}`,
                  class: "field-label"
                }, [
                  _n(te(u.label) + " ", 1),
                  u.required ? (k(), T("span", Vm, "*")) : se("", !0)
                ], 8, jm),
                u.type === "text" || u.type === "email" || u.type === "tel" ? (k(), T("input", {
                  key: 0,
                  id: `fullscreen-form-${u.name}`,
                  type: u.type,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (X) => $t(u.name, X.target.value),
                  onBlur: (X) => $t(u.name, X.target.value),
                  class: Be(["form-input", { error: bt.value[u.name] }]),
                  autocomplete: u.type === "email" ? "email" : u.type === "tel" ? "tel" : "off",
                  inputmode: u.type === "tel" ? "tel" : u.type === "email" ? "email" : "text"
                }, null, 42, Km)) : u.type === "number" ? (k(), T("input", {
                  key: 1,
                  id: `fullscreen-form-${u.name}`,
                  type: "number",
                  placeholder: u.placeholder || "",
                  required: u.required,
                  min: u.minLength,
                  max: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (X) => $t(u.name, X.target.value),
                  class: Be(["form-input", { error: bt.value[u.name] }])
                }, null, 42, Gm)) : u.type === "textarea" ? (k(), T("textarea", {
                  key: 2,
                  id: `fullscreen-form-${u.name}`,
                  placeholder: u.placeholder || "",
                  required: u.required,
                  minlength: u.minLength,
                  maxlength: u.maxLength,
                  value: vt.value[u.name] || "",
                  onInput: (X) => $t(u.name, X.target.value),
                  class: Be(["form-textarea", { error: bt.value[u.name] }]),
                  rows: "4"
                }, null, 42, Ym)) : u.type === "select" ? (k(), T("select", {
                  key: 3,
                  id: `fullscreen-form-${u.name}`,
                  required: u.required,
                  value: vt.value[u.name] || "",
                  onChange: (X) => $t(u.name, X.target.value),
                  class: Be(["form-select", { error: bt.value[u.name] }])
                }, [
                  y("option", Zm, te(u.placeholder || "Please select..."), 1),
                  (k(!0), T(Ue, null, xt((Array.isArray(u.options) ? u.options : ((j = u.options) == null ? void 0 : j.split(`
`)) || []).filter((X) => X.trim()), (X) => (k(), T("option", {
                    key: X,
                    value: X.trim()
                  }, te(X.trim()), 9, Jm))), 128))
                ], 42, Xm)) : u.type === "checkbox" ? (k(), T("label", Qm, [
                  y("input", {
                    id: `fullscreen-form-${u.name}`,
                    type: "checkbox",
                    required: u.required,
                    checked: vt.value[u.name] || !1,
                    onChange: (X) => $t(u.name, X.target.checked),
                    class: "form-checkbox"
                  }, null, 40, e_),
                  y("span", t_, te(u.label), 1)
                ])) : u.type === "radio" ? (k(), T("div", n_, [
                  (k(!0), T(Ue, null, xt((Array.isArray(u.options) ? u.options : ((ne = u.options) == null ? void 0 : ne.split(`
`)) || []).filter((X) => X.trim()), (X) => (k(), T("label", {
                    key: X,
                    class: "radio-field"
                  }, [
                    y("input", {
                      type: "radio",
                      name: `fullscreen-form-${u.name}`,
                      value: X.trim(),
                      required: u.required,
                      checked: vt.value[u.name] === X.trim(),
                      onChange: (me) => $t(u.name, X.trim()),
                      class: "form-radio"
                    }, null, 40, s_),
                    y("span", i_, te(X.trim()), 1)
                  ]))), 128))
                ])) : se("", !0),
                bt.value[u.name] ? (k(), T("div", r_, te(bt.value[u.name]), 1)) : se("", !0)
              ]);
            }), 128))
          ]),
          y("div", o_, [
            y("button", {
              onClick: p[4] || (p[4] = () => {
                console.log("Submit button clicked!"), Tu();
              }),
              disabled: kt.value,
              class: "submit-form-button",
              style: ke(E(Fe))
            }, [
              kt.value ? (k(), T("span", l_, p[29] || (p[29] = [
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1),
                y("div", { class: "dot" }, null, -1)
              ]))) : (k(), T("span", c_, te(Rt.value.submit_button_text || "Submit"), 1))
            ], 12, a_)
          ])
        ]),
        y("div", {
          class: "powered-by-landing",
          style: ke(E(ft))
        }, p[30] || (p[30] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Scalemiq mini")
          ], -1)
        ]), 4)
      ], 4)) : !ga.value && He.value && !Cr.value ? (k(), T("div", {
        key: 7,
        class: Be(["chat-panel", { "ask-anything-chat": zt.value }]),
        style: ke(E(Ne))
      }, [
        zt.value ? se("", !0) : (k(), T("div", {
          key: 0,
          class: "chat-header",
          style: ke(E(ui))
        }, [
          y("div", {
            class: "cm-header-sheen",
            style: ke({ background: "linear-gradient(90deg, transparent, " + (E(s).accent_color || "#C9F24E") + ", transparent)" })
          }, null, 4),
          y("div", u_, [
            !Hn.value && (vi.value || !E(Dt)) ? (k(), T("div", {
              key: 0,
              class: "header-orb",
              style: ke(Cs.value)
            }, null, 4)) : Hn.value || E(Dt) ? (k(), T("img", {
              key: 1,
              src: Hn.value || E(Dt),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, f_)) : se("", !0),
            y("div", h_, [
              y("h3", {
                style: ke(E(ft))
              }, te(E(R).human_agent_name || E(i)), 5),
              p[31] || (p[31] = y("div", { class: "status" }, [
                y("span", { class: "status-indicator online" }),
                y("span", { class: "status-text cm-presence" }, "Online · replies instantly")
              ], -1))
            ])
          ]),
          y("div", d_, [
            H.value ? (k(), T("button", {
              key: 0,
              type: "button",
              class: Be(["header-call", { active: K.value }]),
              style: ke(E(ft)),
              title: K.value ? "End voice call" : "Start voice call",
              "aria-label": K.value ? "End voice call" : "Start voice call",
              onClick: pu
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
            ]), 14, p_)) : se("", !0),
            ra.value ? (k(), T("button", {
              key: 1,
              type: "button",
              class: Be(["header-new-chat", { armed: En.value }]),
              style: ke(E(ft)),
              disabled: ns.value,
              title: En.value ? "This ends the current chat — click again to confirm" : "Start a new chat",
              "aria-label": En.value ? "Confirm starting a new chat" : "Start a new chat",
              onClick: oa,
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
              En.value ? (k(), T("span", m_, "Click again to start a new chat")) : se("", !0)
            ], 46, g_)) : se("", !0),
            y("button", {
              type: "button",
              class: "header-minimize",
              style: ke(E(ft)),
              title: "Minimize",
              "aria-label": "Minimize chat",
              onClick: yt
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
        K.value ? (k(), T("div", {
          key: 1,
          class: "voice-call-strip",
          style: ke(E(ft))
        }, [
          p[35] || (p[35] = y("span", { class: "voice-pulse" }, null, -1)),
          y("div", null, [
            y("strong", null, te(Q.value), 1),
            ce.value ? (k(), T("small", __, te(ce.value), 1)) : se("", !0)
          ]),
          y("button", {
            type: "button",
            onClick: As,
            "aria-label": "End voice call"
          }, "End")
        ], 4)) : se("", !0),
        zt.value ? (k(), T("div", {
          key: 2,
          class: "ask-anything-top",
          style: ke(E(ui))
        }, [
          y("div", y_, [
            Hn.value || E(Dt) ? (k(), T("img", {
              key: 0,
              src: Hn.value || E(Dt),
              alt: E(R).human_agent_name || E(i),
              class: "header-avatar"
            }, null, 8, v_)) : se("", !0),
            y("div", b_, [
              y("h3", {
                style: ke(E(ft))
              }, te(E(i)), 5),
              y("p", {
                class: "ask-anything-subtitle",
                style: ke(E(ft))
              }, te(E(s).welcome_subtitle || "Ask me anything. I'm here to help."), 5)
            ])
          ])
        ], 4)) : se("", !0),
        E(_) ? (k(), T("div", w_, p[36] || (p[36] = [
          y("div", { class: "loading-spinner" }, [
            y("div", { class: "dot" }),
            y("div", { class: "dot" }),
            y("div", { class: "dot" })
          ], -1)
        ]))) : se("", !0),
        Wn.value ? (k(), T("div", {
          key: 4,
          class: "cm-email-gate",
          style: ke(E(Ne))
        }, [
          y("div", {
            class: "cm-email-gate-orb",
            style: ke(Cs.value)
          }, null, 4),
          y("h3", k_, te(E(s).welcome_title || "Before we start"), 1),
          p[37] || (p[37] = y("p", { class: "cm-email-gate-text" }, "Enter your email and we'll continue the chat.", -1)),
          Rn(y("input", {
            "onUpdate:modelValue": p[5] || (p[5] = (u) => rt.value = u),
            type: "email",
            inputmode: "email",
            autocomplete: "email",
            placeholder: "you@example.com",
            class: Be(["cm-email-gate-input", { invalid: !!Cn.value }]),
            disabled: Rs.value,
            onKeyup: Ni(da, ["enter"]),
            onInput: p[6] || (p[6] = (u) => Cn.value = "")
          }, null, 42, x_), [
            [Gn, rt.value]
          ]),
          Cn.value ? (k(), T("p", A_, te(Cn.value), 1)) : se("", !0),
          y("button", {
            type: "button",
            class: "cm-email-gate-btn",
            style: ke(E(Fe)),
            disabled: Rs.value,
            onClick: da
          }, te(Rs.value ? "Please wait…" : "Continue to chat"), 13, T_)
        ], 4)) : se("", !0),
        Rn(y("div", {
          class: "chat-messages",
          ref_key: "messagesContainer",
          ref: Ye
        }, [
          Du.value ? (k(), T("div", S_, [
            y("div", E_, [
              vi.value || !E(Dt) ? (k(), T("div", {
                key: 0,
                class: "cm-welcome-orb",
                style: ke(Cs.value)
              }, null, 4)) : (k(), T("img", {
                key: 1,
                src: E(Dt),
                alt: E(i),
                class: "cm-welcome-avatar"
              }, null, 8, C_)),
              y("div", {
                class: "message-bubble cm-welcome-bubble",
                style: ke(E(wt))
              }, te(la.value), 5)
            ])
          ])) : se("", !0),
          (k(!0), T(Ue, null, xt(E(l), (u, j) => {
            var ne, X, me, De, Me, jn, gn, is, _a, ya, va, ba, wa, ka, xa, Aa, Ta, Sa, Ea;
            return k(), T("div", {
              key: j,
              class: Be([
                "message",
                u.message_type === "bot" || u.message_type === "agent" ? "agent-message" : u.message_type === "system" ? "system-message" : u.message_type === "rating" ? "rating-message" : u.message_type === "form" ? "form-message" : u.message_type === "product" || u.shopify_output ? "product-message" : "user-message"
              ])
            }, [
              u.message_type === "bot" || u.message_type === "agent" ? (k(), T("div", R_, [
                Hn.value ? (k(), T("img", {
                  key: 0,
                  src: Hn.value,
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, L_)) : !vi.value && E(Dt) ? (k(), T("img", {
                  key: 1,
                  src: E(Dt),
                  class: "cm-msg-avatar-img",
                  alt: ""
                }, null, 8, I_)) : (k(), T("div", {
                  key: 2,
                  class: "cm-msg-avatar-orb",
                  style: ke(Cs.value)
                }, null, 4))
              ])) : se("", !0),
              y("div", O_, [
                y("div", {
                  class: "message-bubble",
                  style: ke(u.message_type === "system" || u.message_type === "rating" || u.message_type === "form" || u.message_type === "product" || u.shopify_output ? {} : u.message_type === "user" ? E(Fe) : E(wt))
                }, [
                  u.message_type === "rating" ? (k(), T("div", M_, [
                    y("p", P_, "Rate the chat session that you had with " + te(u.agent_name || E(R).human_agent_name || E(i) || "our agent"), 1),
                    y("div", {
                      class: Be(["star-rating", { submitted: rn.value || u.isSubmitted }])
                    }, [
                      (k(), T(Ue, null, xt(5, (L) => y("button", {
                        key: L,
                        class: Be(["star-button", {
                          warning: L <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) <= 3,
                          success: L <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) && (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating) > 3,
                          selected: L <= (u.isSubmitted ? u.finalRating : sn.value || u.selectedRating)
                        }]),
                        onMouseover: (Jt) => !u.isSubmitted && yu(L),
                        onMouseleave: (Jt) => !u.isSubmitted && vu,
                        onClick: (Jt) => !u.isSubmitted && bu(L),
                        disabled: rn.value || u.isSubmitted
                      }, " ★ ", 42, N_)), 64))
                    ], 2),
                    u.showFeedback && !u.isSubmitted ? (k(), T("div", F_, [
                      y("div", D_, [
                        Rn(y("input", {
                          "onUpdate:modelValue": (L) => u.feedback = L,
                          placeholder: "Please share your feedback (optional)",
                          disabled: rn.value,
                          maxlength: "500",
                          class: "feedback-input"
                        }, null, 8, $_), [
                          [Gn, u.feedback]
                        ]),
                        y("div", B_, te(((ne = u.feedback) == null ? void 0 : ne.length) || 0) + "/500", 1)
                      ]),
                      y("button", {
                        onClick: (L) => wu(u.session_id, sn.value, u.feedback),
                        disabled: rn.value || !sn.value,
                        class: "submit-rating-button",
                        style: ke({ backgroundColor: E(s).accent_color || "var(--accent-solid)" })
                      }, te(rn.value ? "Submitting..." : "Submit Rating"), 13, U_)
                    ])) : se("", !0),
                    u.isSubmitted && u.finalFeedback ? (k(), T("div", z_, [
                      y("div", q_, [
                        y("p", H_, te(u.finalFeedback), 1)
                      ])
                    ])) : u.isSubmitted ? (k(), T("div", W_, " Thank you for your rating! ")) : se("", !0)
                  ])) : u.message_type === "form" ? (k(), T("div", j_, [
                    (me = (X = u.attributes) == null ? void 0 : X.form_data) != null && me.title || (Me = (De = u.attributes) == null ? void 0 : De.form_data) != null && Me.description ? (k(), T("div", V_, [
                      (gn = (jn = u.attributes) == null ? void 0 : jn.form_data) != null && gn.title ? (k(), T("h3", K_, te(u.attributes.form_data.title), 1)) : se("", !0),
                      (_a = (is = u.attributes) == null ? void 0 : is.form_data) != null && _a.description ? (k(), T("p", G_, te(u.attributes.form_data.description), 1)) : se("", !0)
                    ])) : se("", !0),
                    y("div", Y_, [
                      (k(!0), T(Ue, null, xt((va = (ya = u.attributes) == null ? void 0 : ya.form_data) == null ? void 0 : va.fields, (L) => {
                        var Jt, Rr;
                        return k(), T("div", {
                          key: L.name,
                          class: "form-field"
                        }, [
                          y("label", {
                            for: `form-${L.name}`,
                            class: "field-label"
                          }, [
                            _n(te(L.label) + " ", 1),
                            L.required ? (k(), T("span", Z_, "*")) : se("", !0)
                          ], 8, X_),
                          L.type === "text" || L.type === "email" || L.type === "tel" ? (k(), T("input", {
                            key: 0,
                            id: `form-${L.name}`,
                            type: L.type,
                            placeholder: L.placeholder || "",
                            required: L.required,
                            minlength: L.minLength,
                            maxlength: L.maxLength,
                            value: vt.value[L.name] || "",
                            onInput: (je) => $t(L.name, je.target.value),
                            onBlur: (je) => $t(L.name, je.target.value),
                            class: Be(["form-input", { error: bt.value[L.name] }]),
                            disabled: kt.value,
                            autocomplete: L.type === "email" ? "email" : L.type === "tel" ? "tel" : "off",
                            inputmode: L.type === "tel" ? "tel" : L.type === "email" ? "email" : "text"
                          }, null, 42, J_)) : L.type === "number" ? (k(), T("input", {
                            key: 1,
                            id: `form-${L.name}`,
                            type: "number",
                            placeholder: L.placeholder || "",
                            required: L.required,
                            min: L.min,
                            max: L.max,
                            value: vt.value[L.name] || "",
                            onInput: (je) => $t(L.name, je.target.value),
                            class: Be(["form-input", { error: bt.value[L.name] }]),
                            disabled: kt.value
                          }, null, 42, Q_)) : L.type === "textarea" ? (k(), T("textarea", {
                            key: 2,
                            id: `form-${L.name}`,
                            placeholder: L.placeholder || "",
                            required: L.required,
                            minlength: L.minLength,
                            maxlength: L.maxLength,
                            value: vt.value[L.name] || "",
                            onInput: (je) => $t(L.name, je.target.value),
                            class: Be(["form-textarea", { error: bt.value[L.name] }]),
                            disabled: kt.value,
                            rows: "3"
                          }, null, 42, ey)) : L.type === "select" ? (k(), T("select", {
                            key: 3,
                            id: `form-${L.name}`,
                            required: L.required,
                            value: vt.value[L.name] || "",
                            onChange: (je) => $t(L.name, je.target.value),
                            class: Be(["form-select", { error: bt.value[L.name] }]),
                            disabled: kt.value
                          }, [
                            y("option", ny, te(L.placeholder || "Select an option"), 1),
                            (k(!0), T(Ue, null, xt((Array.isArray(L.options) ? L.options : ((Jt = L.options) == null ? void 0 : Jt.split(`
`)) || []).filter((je) => je.trim()), (je) => (k(), T("option", {
                              key: je.trim(),
                              value: je.trim()
                            }, te(je.trim()), 9, sy))), 128))
                          ], 42, ty)) : L.type === "checkbox" ? (k(), T("div", iy, [
                            y("input", {
                              id: `form-${L.name}`,
                              type: "checkbox",
                              checked: vt.value[L.name] || !1,
                              onChange: (je) => $t(L.name, je.target.checked),
                              class: "form-checkbox",
                              disabled: kt.value
                            }, null, 40, ry),
                            y("label", {
                              for: `form-${L.name}`,
                              class: "checkbox-label"
                            }, te(L.placeholder || L.label), 9, oy)
                          ])) : L.type === "radio" ? (k(), T("div", ay, [
                            (k(!0), T(Ue, null, xt((Array.isArray(L.options) ? L.options : ((Rr = L.options) == null ? void 0 : Rr.split(`
`)) || []).filter((je) => je.trim()), (je) => (k(), T("div", {
                              key: je.trim(),
                              class: "radio-option"
                            }, [
                              y("input", {
                                id: `form-${L.name}-${je.trim()}`,
                                name: `form-${L.name}`,
                                type: "radio",
                                value: je.trim(),
                                checked: vt.value[L.name] === je.trim(),
                                onChange: (Cv) => $t(L.name, je.trim()),
                                class: "form-radio",
                                disabled: kt.value
                              }, null, 40, ly),
                              y("label", {
                                for: `form-${L.name}-${je.trim()}`,
                                class: "radio-label"
                              }, te(je.trim()), 9, cy)
                            ]))), 128))
                          ])) : se("", !0),
                          bt.value[L.name] ? (k(), T("div", uy, te(bt.value[L.name]), 1)) : se("", !0)
                        ]);
                      }), 128))
                    ]),
                    y("div", fy, [
                      y("button", {
                        onClick: () => {
                          var L;
                          console.log("Regular form submit button clicked!"), xu((L = u.attributes) == null ? void 0 : L.form_data);
                        },
                        disabled: kt.value,
                        class: "form-submit-button",
                        style: ke(E(Fe))
                      }, te(kt.value ? "Submitting..." : ((wa = (ba = u.attributes) == null ? void 0 : ba.form_data) == null ? void 0 : wa.submit_button_text) || "Submit"), 13, hy)
                    ])
                  ])) : u.message_type === "user_input" ? (k(), T("div", dy, [
                    (ka = u.attributes) != null && ka.prompt_message && u.attributes.prompt_message.trim() ? (k(), T("div", py, te(u.attributes.prompt_message), 1)) : se("", !0),
                    u.isSubmitted ? (k(), T("div", yy, [
                      p[38] || (p[38] = y("strong", null, "Your input:", -1)),
                      _n(" " + te(u.submittedValue) + " ", 1),
                      (xa = u.attributes) != null && xa.confirmation_message && u.attributes.confirmation_message.trim() ? (k(), T("div", vy, te(u.attributes.confirmation_message), 1)) : se("", !0)
                    ])) : (k(), T("div", gy, [
                      Rn(y("textarea", {
                        "onUpdate:modelValue": (L) => u.userInputValue = L,
                        class: "user-input-textarea",
                        placeholder: "Type your message here...",
                        rows: "3",
                        onKeydown: [
                          Ni(Xn((L) => br(u), ["ctrl"]), ["enter"]),
                          Ni(Xn((L) => br(u), ["meta"]), ["enter"])
                        ]
                      }, null, 40, my), [
                        [Gn, u.userInputValue]
                      ]),
                      y("button", {
                        class: "user-input-submit-button",
                        onClick: (L) => br(u),
                        disabled: !u.userInputValue || !u.userInputValue.trim()
                      }, " Submit ", 8, _y)
                    ]))
                  ])) : u.shopify_output || u.message_type === "product" ? (k(), T("div", by, [
                    u.message ? (k(), T("div", {
                      key: 0,
                      innerHTML: E($i)(((Ta = (Aa = u.shopify_output) == null ? void 0 : Aa.products) == null ? void 0 : Ta.length) > 0 ? Eu(u.message) : u.message),
                      class: "product-message-text"
                    }, null, 8, wy)) : se("", !0),
                    (Sa = u.shopify_output) != null && Sa.products && u.shopify_output.products.length > 0 ? (k(), T("div", ky, [
                      p[40] || (p[40] = y("h3", { class: "carousel-title" }, "Products", -1)),
                      y("div", xy, [
                        (k(!0), T(Ue, null, xt(u.shopify_output.products, (L) => {
                          var Jt;
                          return k(), T("div", {
                            key: L.id,
                            class: "product-card-compact carousel-item"
                          }, [
                            (Jt = L.image) != null && Jt.src ? (k(), T("div", Ay, [
                              y("img", {
                                src: L.image.src,
                                alt: L.title,
                                class: "product-thumbnail"
                              }, null, 8, Ty)
                            ])) : se("", !0),
                            y("div", Sy, [
                              y("div", Ey, [
                                y("div", Cy, te(L.title), 1),
                                L.variant_title && L.variant_title !== "Default Title" ? (k(), T("div", Ry, te(L.variant_title), 1)) : se("", !0),
                                y("div", Ly, te(L.price_formatted || E(a)(L.price, L.currency)), 1)
                              ]),
                              y("div", Iy, [
                                y("button", {
                                  class: "view-details-button-compact",
                                  onClick: (Rr) => {
                                    var je;
                                    return Su(L, (je = u.shopify_output) == null ? void 0 : je.shop_domain);
                                  }
                                }, p[39] || (p[39] = [
                                  _n(" View product ", -1),
                                  y("span", { class: "external-link-icon" }, "↗", -1)
                                ]), 8, Oy)
                              ])
                            ])
                          ]);
                        }), 128))
                      ])
                    ])) : !u.message && ((Ea = u.shopify_output) != null && Ea.products) && u.shopify_output.products.length === 0 ? (k(), T("div", My, p[41] || (p[41] = [
                      y("p", null, "No products found.", -1)
                    ]))) : !u.message && u.shopify_output && !u.shopify_output.products ? (k(), T("div", Py, p[42] || (p[42] = [
                      y("p", null, "No products to display.", -1)
                    ]))) : se("", !0)
                  ])) : (k(), T(Ue, { key: 4 }, [
                    E(Ae)(j) ? (k(), T("div", {
                      key: 0,
                      class: "message-streaming",
                      innerHTML: E($i)(E(st)(j, u.message))
                    }, null, 8, Ny)) : (k(), T("div", {
                      key: 1,
                      innerHTML: E($i)(u.message)
                    }, null, 8, Fy)),
                    u.attachments && u.attachments.length > 0 ? (k(), T("div", Dy, [
                      (k(!0), T(Ue, null, xt(u.attachments, (L) => (k(), T("div", {
                        key: L.id,
                        class: "attachment-item"
                      }, [
                        E(fi)(L.content_type) ? (k(), T("div", $y, [
                          y("img", {
                            src: E(Bn)(L.file_url),
                            alt: L.filename,
                            class: "attachment-image",
                            onClick: Xn((Jt) => E(xs)({ url: L.file_url, filename: L.filename, type: L.content_type, file_url: E(Bn)(L.file_url), size: void 0 }), ["stop"]),
                            style: { cursor: "pointer" }
                          }, null, 8, By),
                          y("div", Uy, [
                            y("a", {
                              href: E(Bn)(L.file_url),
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
                              _n(" " + te(L.filename) + " ", 1),
                              y("span", qy, "(" + te(E(nn)(L.file_size)) + ")", 1)
                            ], 8, zy)
                          ])
                        ])) : (k(), T("a", {
                          key: 1,
                          href: E(Bn)(L.file_url),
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
                          _n(" " + te(L.filename) + " ", 1),
                          y("span", Wy, "(" + te(E(nn)(L.file_size)) + ")", 1)
                        ], 8, Hy))
                      ]))), 128))
                    ])) : se("", !0)
                  ], 64))
                ], 4),
                bi.value && (u.message_type === "bot" || u.message_type === "agent") && u.sources && u.sources.length ? (k(), T("div", jy, [
                  p[45] || (p[45] = y("span", { class: "citation-label" }, "Sources", -1)),
                  (k(!0), T(Ue, null, xt(u.sources, (L, Jt) => (k(), T("span", {
                    key: Jt,
                    class: "citation-chip",
                    title: fa(L)
                  }, te(Ar(L)), 9, Vy))), 128))
                ])) : se("", !0),
                y("div", Ky, [
                  u.message_type === "user" ? (k(), T("span", Gy, " You ")) : se("", !0)
                ])
              ])
            ], 2);
          }), 128)),
          E(d) ? (k(), T("div", {
            key: 1,
            class: Be(["typing-indicator", { "reading-indicator": bi.value }])
          }, [
            bi.value ? (k(), T(Ue, { key: 0 }, [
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
              style: ke(E(wt))
            }, p[48] || (p[48] = [
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1),
              y("span", { class: "cm-typing-dot" }, null, -1)
            ]), 4))
          ], 2)) : se("", !0)
        ], 512), [
          [Kh, !Wn.value]
        ]),
        $u.value ? (k(), T("div", Yy, [
          (k(!0), T(Ue, null, xt(kr.value, (u) => (k(), T("button", {
            key: u,
            type: "button",
            class: "cm-quick-action",
            disabled: !Z.value,
            onClick: (j) => ct(u)
          }, te(u), 9, Xy))), 128))
        ])) : se("", !0),
        !Es.value && !Wn.value ? (k(), T("div", {
          key: 6,
          class: Be(["chat-input", { "ask-anything-input": zt.value }])
        }, [
          y("input", {
            ref_key: "fileInputRef",
            ref: ys,
            type: "file",
            accept: kv,
            multiple: "",
            style: { display: "none" },
            onChange: p[7] || (p[7] = //@ts-ignore
            (...u) => E(vs) && E(vs)(...u))
          }, null, 544),
          E(Ut).length > 0 ? (k(), T("div", Zy, [
            (k(!0), T(Ue, null, xt(E(Ut), (u, j) => (k(), T("div", {
              key: j,
              class: "file-preview-widget"
            }, [
              y("div", Jy, [
                E(U)(u.type) ? (k(), T("img", {
                  key: 0,
                  src: E(es)(u),
                  alt: u.filename,
                  class: "file-preview-image-widget",
                  onClick: Xn((ne) => E(xs)(u), ["stop"]),
                  style: { cursor: "pointer" }
                }, null, 8, Qy)) : (k(), T("div", {
                  key: 1,
                  class: "file-preview-icon-widget",
                  onClick: Xn((ne) => E(xs)(u), ["stop"]),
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
                ]), 8, ev))
              ]),
              y("div", tv, [
                y("div", nv, te(u.filename), 1),
                y("div", sv, te(E(nn)(u.size)), 1)
              ]),
              y("button", {
                type: "button",
                class: "file-preview-remove-widget",
                onClick: (ne) => E(hi)(j),
                title: "Remove file"
              }, " × ", 8, iv)
            ]))), 128))
          ])) : se("", !0),
          sa.value ? (k(), T("div", rv, p[50] || (p[50] = [
            y("div", { class: "upload-spinner-widget" }, null, -1),
            y("span", { class: "upload-text-widget" }, "Uploading files...", -1)
          ]))) : se("", !0),
          y("div", ov, [
            Rn(y("input", {
              "onUpdate:modelValue": p[8] || (p[8] = (u) => be.value = u),
              type: "text",
              placeholder: Ze.value,
              onKeypress: Qo,
              onInput: gt,
              onChange: gt,
              onPaste: p[9] || (p[9] = //@ts-ignore
              (...u) => E(ks) && E(ks)(...u)),
              onDrop: p[10] || (p[10] = //@ts-ignore
              (...u) => E(Wt) && E(Wt)(...u)),
              onDragover: p[11] || (p[11] = //@ts-ignore
              (...u) => E(bs) && E(bs)(...u)),
              onDragleave: p[12] || (p[12] = //@ts-ignore
              (...u) => E(ws) && E(ws)(...u)),
              disabled: !Z.value,
              class: Be({ disabled: !Z.value, "ask-anything-field": zt.value })
            }, null, 42, av), [
              [Gn, be.value]
            ]),
            Cu.value ? (k(), T("button", {
              key: 0,
              type: "button",
              class: "attach-button",
              disabled: sa.value,
              onClick: p[13] || (p[13] = //@ts-ignore
              (...u) => E(b) && E(b)(...u)),
              title: `Attach files (${E(Ut).length}/${Cl} used) or paste screenshots`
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
            ]), 8, lv)) : se("", !0),
            y("button", {
              class: Be(["send-button", { "ask-anything-send": zt.value }]),
              style: ke(E(Fe)),
              onClick: it,
              disabled: !be.value.trim() && E(Ut).length === 0 || !Z.value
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
            ]), 14, cv)
          ])
        ], 2)) : Es.value && !Wn.value ? (k(), T("div", uv, [
          y("div", fv, [
            p[53] || (p[53] = y("p", { class: "ended-text" }, "This chat has ended.", -1)),
            y("button", {
              class: "start-new-conversation-button",
              style: ke(E(Fe)),
              onClick: Mu
            }, " Click here to start a new conversation ", 4)
          ])
        ])) : se("", !0),
        ua.value ? (k(), T("div", {
          key: 8,
          class: "ai-disclaimer",
          style: ke(E(ft))
        }, te(E(_l)), 5)) : se("", !0),
        y("div", {
          class: "powered-by",
          style: ke(E(ft))
        }, p[54] || (p[54] = [
          y("a", {
            class: "cm-powered-link",
            href: "https://chat.growmiq.io/",
            target: "_blank",
            rel: "noopener"
          }, [
            y("span", { class: "cm-powered-prefix" }, "Powered by "),
            y("strong", { class: "cm-brand" }, "Scalemiq mini")
          ], -1)
        ]), 4)
      ], 6)) : se("", !0),
      ta.value ? (k(), T("div", hv, [
        y("div", dv, [
          p[55] || (p[55] = y("h3", null, "Rate your conversation", -1)),
          y("div", pv, [
            (k(), T(Ue, null, xt(5, (u) => y("button", {
              key: u,
              onClick: (j) => mi.value = u,
              class: Be([{ active: u <= mi.value }, "star-button"])
            }, " ★ ", 10, gv)), 64))
          ]),
          Rn(y("textarea", {
            "onUpdate:modelValue": p[14] || (p[14] = (u) => yr.value = u),
            placeholder: "Additional feedback (optional)",
            class: "rating-feedback"
          }, null, 512), [
            [Gn, yr.value]
          ]),
          y("div", mv, [
            y("button", {
              onClick: p[15] || (p[15] = (u) => c.submitRating(mi.value, yr.value)),
              disabled: !mi.value,
              class: "submit-button",
              style: ke(E(Fe))
            }, " Submit ", 12, _v),
            y("button", {
              onClick: p[16] || (p[16] = (u) => ta.value = !1),
              class: "skip-rating"
            }, " Skip ")
          ])
        ])
      ])) : se("", !0),
      E(_r) ? (k(), T("div", {
        key: 9,
        class: "preview-modal-overlay",
        onClick: p[19] || (p[19] = //@ts-ignore
        (...u) => E(re) && E(re)(...u))
      }, [
        y("div", {
          class: "preview-modal-content",
          onClick: p[18] || (p[18] = Xn(() => {
          }, ["stop"]))
        }, [
          y("button", {
            class: "preview-modal-close",
            onClick: p[17] || (p[17] = //@ts-ignore
            (...u) => E(re) && E(re)(...u))
          }, "×"),
          E(Tt) && E(U)(E(Tt).type) ? (k(), T("div", yv, [
            y("img", {
              src: E(es)(E(Tt)),
              alt: E(Tt).filename,
              class: "preview-modal-image"
            }, null, 8, vv),
            y("div", bv, te(E(Tt).filename), 1)
          ])) : se("", !0)
        ])
      ])) : se("", !0)
    ], 6)) : (k(), T("div", wv));
  }
}), Av = /* @__PURE__ */ Xc(xv, [["__scopeId", "data-v-25547196"]]);
window.process || (window.process = { env: { NODE_ENV: "production" } });
const Kt = window.__INITIAL_DATA__, fu = new URL(window.location.href), hu = fu.searchParams.get("preview") === "true", du = (e) => {
  const t = fu.searchParams.get(e);
  if (!(!t || t === "undefined" || t.trim() === ""))
    return t;
}, Tv = hu ? du("widget_id") || (Kt == null ? void 0 : Kt.widgetId) || void 0 : (Kt == null ? void 0 : Kt.widgetId) || void 0, Sv = hu ? (Kt == null ? void 0 : Kt.initialToken) || du("token") || void 0 : (Kt == null ? void 0 : Kt.initialToken) || void 0, Ev = dd(Av, {
  widgetId: Tv,
  token: Sv || void 0,
  initialAuthError: null
  // Let backend determine if auth is required
});
Ev.mount("#app");
